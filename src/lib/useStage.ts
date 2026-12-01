"use client";

import { useEffect, type RefObject } from "react";
import { gsap, prefersReducedMotion, registerMotion, ScrollTrigger } from "@/lib/motion";
import { scene, setStageActive } from "@/lib/scene";

type Options = {
  /** Scroll runway: progress goes 0 to 1 as this element scrolls through the viewport. */
  section: RefObject<HTMLElement | null>;
  /** The element pinned with `position: sticky` that the 3D scene is drawn behind. */
  stage: RefObject<HTMLElement | null>;
  /** Called every frame with the current progress, for DOM that follows the scene. */
  onFrame?: (progress: number) => void;
};

/** Connects a sticky DOM stage to its 3D scene: scroll progress, position and visibility. */
export function useStage(key: "hero" | "machine", { section, stage, onFrame }: Options) {
  useEffect(() => {
    registerMotion();
    const sectionEl = section.current;
    const stageEl = stage.current;
    if (!sectionEl || !stageEl) return;

    scene.reducedMotion = prefersReducedMotion();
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
      scene[key].offset = rect.top / vh;
      scene[key].progress = scroll;
      setStageActive(key, rect.bottom > -vh * 0.25 && rect.top < vh * 1.25);
      onFrame?.(scroll);
    };
    gsap.ticker.add(tick);
    tick();

    return () => {
      gsap.ticker.remove(tick);
      trigger?.kill();
      scene[key].progress = 0;
      setStageActive(key, false);
    };
    // Refs and the callback are stable for the life of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
