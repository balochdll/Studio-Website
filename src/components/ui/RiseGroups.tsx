"use client";

import { useRef, type ReactNode } from "react";
import { buildLoop } from "@/components/home/Process";
import { gsap, prefersReducedMotion, registerMotion, ScrollTrigger, useGSAP } from "@/lib/motion";

/**
 * Motion for a page's sections. Inside it, every element marked data-rise-group brings its
 * data-rise children up into place the first time it scrolls into view, and every drawing
 * (svg[data-loop], see components/Drawing.tsx) plays while it is on screen. With motion
 * reduced, or without JavaScript, nothing is hidden and each drawing shows finished.
 */
export function RiseGroups({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerMotion();
      const drawings = gsap.utils.toArray<SVGSVGElement>("svg[data-loop]");
      if (prefersReducedMotion()) {
        for (const svg of drawings) buildLoop(svg).repeat(0).progress(1);
        return;
      }
      root.current?.setAttribute("data-animated", "");
      for (const svg of drawings) {
        // The finished drawing holds for a few seconds before it starts again.
        const loop = buildLoop(svg).repeatDelay(4);
        ScrollTrigger.create({ trigger: svg, start: "top 92%", end: "bottom 5%", onToggle: (self) => (self.isActive ? loop.play() : loop.pause()) });
      }
      for (const group of gsap.utils.toArray<HTMLElement>("[data-rise-group]")) {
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
