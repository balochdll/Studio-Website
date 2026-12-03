"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  prefersReducedMotion,
  registerMotion,
  useGSAP,
} from "@/lib/motion";

/**
 * Entrance motion for a page's sections. Inside it, every element marked data-rise-group
 * brings its data-rise children up into place, one after another, the first time it
 * scrolls into view. With motion reduced, or without JavaScript, nothing is hidden.
 */
export function RiseGroups({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerMotion();
      if (prefersReducedMotion()) return;
      for (const group of gsap.utils.toArray<HTMLElement>(
        "[data-rise-group]",
      )) {
        gsap.from(group.querySelectorAll("[data-rise]"), {
          y: 44,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: group, start: "top 80%", once: true },
        });
      }
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
