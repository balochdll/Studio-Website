"use client";

import { useRef } from "react";
import { processIntro, processSteps, type ProcessLook, type ProcessStep } from "@/content/process";
import { gsap, prefersReducedMotion, registerMotion, ScrollTrigger, useGSAP } from "@/lib/motion";
import { ProcessVisual } from "./ProcessVisual";

/** Builds one drawing's loop from its data-a / data-at marks. */
export function buildLoop(svg: SVGSVGElement) {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true });
  for (const el of svg.querySelectorAll<SVGElement>("[data-a]")) {
    const at = Number(el.dataset.at ?? 0);
    const dur = Number(el.dataset.dur ?? 0);
    switch (el.dataset.a) {
      case "draw":
        // Hidden until its turn: a round line cap would otherwise leave a dot where the stroke starts.
        tl.set(el, { opacity: 0 }, 0);
        tl.set(el, { opacity: 1 }, at);
        tl.fromTo(el, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: dur || 0.6, ease: "power2.out" }, at);
        break;
      case "pop":
        tl.fromTo(el, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: dur || 0.45, ease: "back.out(1.8)" }, at);
        break;
      case "grow":
        tl.fromTo(el, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: dur || 0.4, ease: "power2.out" }, at);
        break;
      case "fade":
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: dur || 0.4 }, at);
        break;
      case "out":
        tl.to(el, { opacity: 0, duration: 0.3 }, at);
        break;
      case "move":
        tl.fromTo(el, { x: 0 }, { x: Number(el.dataset.x), duration: dur || 2, ease: "none" }, at);
        break;
    }
  }
  return tl;
}

/** The homepage version: every style side by side. */
export function Process() {
  return <ProcessSection title="How a project runs" intro={processIntro} steps={processSteps} look="all" />;
}

type Props = { title: string; intro: string; steps: ProcessStep[]; look: ProcessLook };

/** Six steps, each with a drawing that plays while it is on screen. */
export function ProcessSection({ title, intro, steps, look }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerMotion();
      if (prefersReducedMotion()) {
        // No motion: jump each drawing to its finished state.
        for (const svg of gsap.utils.toArray<SVGSVGElement>("[data-pv]")) buildLoop(svg).repeat(0).progress(1);
        return;
      }
      root.current?.setAttribute("data-animated", "");
      gsap.fromTo(
        "[data-rule]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-rule]", start: "top 85%", end: "top 35%", scrub: true } },
      );
      for (const svg of gsap.utils.toArray<SVGSVGElement>("[data-pv]")) {
        const tl = buildLoop(svg);
        ScrollTrigger.create({ trigger: svg, start: "top 90%", end: "bottom 5%", onToggle: (self) => (self.isActive ? tl.play() : tl.pause()) });
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} className="above bg-paper-2" aria-labelledby="process-title">
      <div className="wrap py-24 md:py-32">
        <div className="grid gap-6 md:grid-cols-2">
          <h2 id="process-title" className="display display-lg max-w-[12ch]">
            {title}
          </h2>
          <p className="lede self-end">{intro}</p>
        </div>
        <div data-rule className="mt-14 h-[3px] origin-left bg-ink" />
        <ol className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.key} data-step={s.key} className="flex flex-col">
              <ProcessVisual step={s.key} look={look} />
              <div className="mt-6 flex items-baseline gap-4">
                <span className="display tabular text-[3.5rem] leading-none text-magenta" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="display display-md">{s.title}</h3>
              </div>
              <p className="mt-4 max-w-[40ch] pb-5">{s.body}</p>
              {s.differs.length > 0 && (
                <dl className="small -mt-1 grid gap-2 pb-5">
                  {s.differs.map(([style, what]) => (
                    <div key={style}>
                      <dt className="inline font-semibold">{style}: </dt>
                      <dd className="inline">{what}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {/* Pinned to the bottom of the step, so the labels in a row line up whatever the text length. */}
              <p className="small mt-auto inline-flex items-center gap-2 self-start rounded-full bg-ink px-3.5 py-1.5 font-semibold text-paper">
                <span className="size-2 rounded-full bg-lime" aria-hidden />
                You approve: {s.approve.charAt(0).toLowerCase() + s.approve.slice(1)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
