"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, prefersReducedMotion, registerMotion, SplitText, useGSAP } from "@/lib/motion";

type Props = {
  as?: "h1" | "h2" | "p";
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Headline that rises line by line from behind a mask. Plain text if motion is reduced. */
export function RevealText({ as = "h2", children, className, delay = 0 }: Props) {
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerMotion();
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      // If we arrived through a page wipe, wait for it to start clearing.
      const covered = document.documentElement.dataset.transition === "covering";
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 0.95,
            stagger: 0.09,
            delay: delay + (covered ? 0.35 : 0),
            ease: "expo.out",
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
