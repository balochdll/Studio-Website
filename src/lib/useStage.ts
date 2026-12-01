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
};

/** Stages currently near the viewport, per scene. Two sections may share one scene. */
const near: Record<StageKey, Map<symbol, number>> = { hero: new Map(), machine: new Map(), scenario: new Map() };

/**
 * Connects a sticky DOM stage to its 3D scene: scroll progress, position and
 * visibility. Several stages can drive the same scene; the one with most of
 * itself on screen writes to it.
 */
export function useStage(key: StageKey, { section, stage, onFrame }: Options) {
  useEffect(() => {
    registerMotion();
    const sectionEl = section.current;
    const stageEl = stage.current;
    if (!sectionEl || !stageEl) return;

    scene.reducedMotion = prefersReducedMotion();
    const id = Symbol(key);
    let scroll = 0;
    const trigger = scene.reducedMotion
      ? null
      : ScrollTrigger.create({
          trigger: sectionEl,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            scroll = self.progress;
          },
        });

    const tick = () => {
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
      trigger?.kill();
      near[key].delete(id);
      if (near[key].size === 0) scene[key].progress = 0;
      setStageActive(key, near[key].size > 0);
    };
    // Refs and the callback are stable for the life of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
