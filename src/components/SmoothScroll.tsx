"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, prefersReducedMotion, registerMotion, ScrollTrigger } from "@/lib/motion";
import { scene } from "@/lib/scene";

let lenis: Lenis | null = null;

/** Stops the page behind an open menu from scrolling. */
export function setScrollLocked(locked: boolean) {
  // Set on the page itself as well: with motion reduced there is no Lenis to stop.
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) lenis?.stop();
  else lenis?.start();
}

/** Smooth scrolling driven by GSAP's clock, plus pointer tracking for the canvas. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    registerMotion();
    scene.reducedMotion = prefersReducedMotion();

    const onPointer = (e: PointerEvent) => {
      scene.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      scene.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    if (scene.reducedMotion) return () => window.removeEventListener("pointermove", onPointer);

    lenis = new Lenis({ lerp: 0.11, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // After a route change the document is a different height: re-measure.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      lenis?.resize();
      lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <>{children}</>;
}
