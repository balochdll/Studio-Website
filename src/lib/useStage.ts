"use client";

import { useEffect, type RefObject } from "react";
import { gsap, prefersReducedMotion, registerMotion, ScrollTrigger } from "@/lib/motion";
import { scene, setStageActive, type StageKey } from "@/lib/scene";

type Options = {
  /** Scroll runway: progress goes 0 to 1 as this element scrolls through the viewport. */
  section: RefObject<HTMLElement | null>;
  /** The element pinned with `position: sticky` that the 3D scene is drawn behind. */
  stage: RefObject<HTMLElement | null>;
  /** Called every frame with the current progress, for DOM that follows the scene. */
  onFrame?: (progress: number) => void;
  /** The progress to hold when the stage cannot be pinned because its content does not fit one screen. */
  unpinnedProgress?: number;
};

/** Stages currently near the viewport, per scene. Two sections may share one scene. */
const near: Record<StageKey, Map<symbol, number>> = { hero: new Map(), machine: new Map(), scenario: new Map() };

/**
 * Connects a sticky DOM stage to its 3D scene: scroll progress, position and
 * visibility. Several stages can drive the same scene; the one with most of
 * itself on screen writes to it.
 */
/** On a wide screen, the room a stage's content needs above it to clear the fixed header, unless the stage says otherwise. */
const HEADER_CLEARANCE = 84;

export function useStage(key: StageKey, { section, stage, onFrame, unpinnedProgress = 0 }: Options) {
  useEffect(() => {
    registerMotion();
    const sectionEl = section.current;
    const stageEl = stage.current;
    if (!sectionEl || !stageEl) return;

    scene.reducedMotion = prefersReducedMotion();
    const id = Symbol(key);
    let scroll = 0;
    // Declared before the scroll trigger: its first update can arrive while it is being created.
    let unpinned = false;
    const trigger = scene.reducedMotion
      ? null
      : ScrollTrigger.create({
          trigger: sectionEl,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            if (!unpinned) scroll = self.progress;
          },
        });

    // Pinning only works if everything fits on one screen. Measure the copy in its pinned form;
    // if it is too tall for this window, un-pin the section (see [data-unpinned] in globals.css).
    const copy = stageEl.querySelector<HTMLElement>("[data-stage-copy]");
    const measure = () => {
      if (!copy || scene.reducedMotion) return;
      sectionEl.removeAttribute("data-unpinned");
      const wide = window.innerWidth >= 768;
      // Measure the tallest the pinned copy can get. In compact layouts only the current step's
      // description shows, and at this moment none may be current: show them all, then count
      // only the longest (see [data-measuring] in globals.css).
      sectionEl.setAttribute("data-measuring", "true");
      const bodies = [...copy.querySelectorAll<HTMLElement>(".stage-step p, .machine-step p")].map((p) => p.offsetHeight);
      const all = copy.offsetHeight;
      sectionEl.removeAttribute("data-measuring");
      const compact = bodies.length > 0 && copy.offsetHeight < all;
      const tallest = compact ? all - bodies.reduce((a, b) => a + b, 0) + Math.max(...bodies) : all;
      // Room needed around the copy: on wide screens, what the stage declares (data-stage-clear) or
      // just the header; on narrow ones, the room the picture needs above it (data-stage-copy).
      const around = wide ? Number(copy.dataset.stageClear) || HEADER_CLEARANCE : Number(copy.dataset.stageCopy) || 0;
      const next = tallest + around > window.innerHeight + 1;
      if (next) sectionEl.setAttribute("data-unpinned", "true");
      if (next !== unpinned) {
        unpinned = next;
        ScrollTrigger.refresh();
      }
    };
    let queued = 0;
    const onResize = () => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("resize", onResize);
    // Text can grow when the web fonts arrive.
    document.fonts?.ready.then(measure).catch(() => {});

    const tick = () => {
      if (unpinned) scroll = unpinnedProgress;
      const rect = stageEl.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom > -vh * 0.25 && rect.top < vh * 1.25) {
        const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
        near[key].set(id, visible);
        let most = 0;
        for (const v of near[key].values()) most = Math.max(most, v);
        if (visible >= most) {
          scene[key].offset = rect.top / vh;
          scene[key].progress = scroll;
          onFrame?.(scroll);
        }
      } else {
        near[key].delete(id);
      }
      setStageActive(key, near[key].size > 0);
    };
    gsap.ticker.add(tick);
    tick();

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(queued);
      sectionEl.removeAttribute("data-unpinned");
      trigger?.kill();
      near[key].delete(id);
      if (near[key].size === 0) scene[key].progress = 0;
      setStageActive(key, near[key].size > 0);
    };
    // Refs and the callback are stable for the life of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
