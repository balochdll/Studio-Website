"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, prefersReducedMotion, registerMotion } from "@/lib/motion";

export type TransitionState = "idle" | "covering" | "revealing";

type Ctx = { go: (href: string, color?: string) => void };

const TransitionContext = createContext<Ctx>({ go: () => {} });

export function useTransition() {
  return useContext(TransitionContext);
}

const PANEL_COLORS = ["var(--lime)", "var(--teal)", "var(--orange)", "var(--magenta)"];
const SAFETY_MS = 4000;

function setState(state: TransitionState) {
  document.documentElement.dataset.transition = state;
}

function getState(): TransitionState {
  return (document.documentElement.dataset.transition as TransitionState) || "idle";
}

/**
 * Page wipe: arched colour panels sweep up like fronds, the route changes
 * underneath, then they carry on off the top. A click during a wipe replaces
 * the destination instead of queueing a second wipe.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const pending = useRef<{ href: string; color?: string } | null>(null);
  const waitingFor = useRef<string | null>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);

  const panels = () => Array.from(overlay.current?.children ?? []) as HTMLElement[];

  const reveal = useCallback(() => {
    if (safety.current) clearTimeout(safety.current);
    waitingFor.current = null;
    setState("revealing");
    timeline.current?.kill();
    timeline.current = gsap
      .timeline({
        onComplete: () => {
          gsap.set(panels(), { yPercent: 105 });
          setState("idle");
        },
      })
      .to(panels().reverse(), { yPercent: -105, duration: 0.6, ease: "power3.inOut", stagger: 0.06 });
  }, []);

  /** Last resort if a page never arrives: clear the wipe, and leave a mark that tests can see. */
  const rescue = useCallback(() => {
    document.documentElement.dataset.transitionRescued = "true";
    reveal();
  }, [reveal]);

  const cover = useCallback(() => {
    registerMotion();
    setState("covering");
    if (safety.current) clearTimeout(safety.current);
    waitingFor.current = null;
    timeline.current?.kill();
    const all = panels();
    const last = all[all.length - 1];
    if (last && pending.current?.color) last.style.background = pending.current.color;
    gsap.set(all, { yPercent: 105 });
    timeline.current = gsap
      .timeline({
        onComplete: () => {
          const target = pending.current;
          pending.current = null;
          if (!target) return reveal();
          waitingFor.current = target.href;
          router.push(target.href);
          safety.current = setTimeout(rescue, SAFETY_MS);
        },
      })
      .to(all, { yPercent: 0, duration: 0.55, ease: "power3.inOut", stagger: 0.07 });
  }, [rescue, reveal, router]);

  const go = useCallback(
    (href: string, color?: string) => {
      if (href === window.location.pathname) return;
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      const state = getState();
      if (state === "covering" && waitingFor.current !== null) {
        // Fully covered and waiting for a page: go to the new one instead.
        waitingFor.current = href;
        router.push(href);
        if (safety.current) clearTimeout(safety.current);
        safety.current = setTimeout(rescue, SAFETY_MS);
        return;
      }
      pending.current = { href, color };
      if (state === "covering") {
        // Still sweeping up: just swap the destination and its colour.
        const all = panels();
        const last = all[all.length - 1];
        if (last && color) last.style.background = color;
        return;
      }
      cover();
    },
    [cover, rescue, router],
  );

  // The new route has rendered: clear the wipe.
  useEffect(() => {
    if (waitingFor.current !== null) reveal();
  }, [pathname, reveal]);

  useEffect(() => {
    registerMotion();
    gsap.set(panels(), { yPercent: 105, visibility: "visible" });
    setState("idle");
    return () => {
      timeline.current?.kill();
      if (safety.current) clearTimeout(safety.current);
    };
  }, []);

  return (
    <TransitionContext.Provider value={{ go }}>
      {children}
      <div ref={overlay} data-wipe aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
        {[...PANEL_COLORS, "var(--ink)"].map((c, i) => (
          <div
            key={i}
            className="absolute left-[-10vw] w-[120vw]"
            style={{
              top: "-15vh",
              height: "130vh",
              background: c,
              borderRadius: "50% / 12vh",
              // Parked below the screen by GSAP on mount. An inline transform here would be
              // read by GSAP as a fixed pixel offset and the panels would never arrive.
              visibility: "hidden",
            }}
          />
        ))}
      </div>
    </TransitionContext.Provider>
  );
}
