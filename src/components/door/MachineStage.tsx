"use client";

import { useRef } from "react";
import { DemoLabel } from "@/components/ui/DemoLabel";
import { PUMP_PARTS } from "@/lib/explode";
import { useStage } from "@/lib/useStage";
import { scene } from "@/lib/scene";
import { DoorGlyph } from "@/components/home/DoorGlyph";

const STEPS = [
  { until: 0.08, title: "Assembled", body: "A centrifugal pump as it sits on the skid: nothing to see from outside." },
  { until: 0.66, title: "Taken apart along the shaft", body: "Each part moves out in the order it is assembled, so the build sequence reads at a glance." },
  { until: 1.01, title: "Casing cut open", body: "The parts close back up and the volute is cut in half, so the impeller can be seen turning inside it." },
];

/**
 * Scroll-driven exploded view. The pump is drawn by the shared 3D canvas;
 * this component provides the runway, the copy and the parts list.
 */
export function MachineStage() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shown = useRef(-1);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useStage("machine", {
    unpinnedProgress: 0.62, // held taken apart
    section,
    stage,
    onFrame: (p) => {
      // With motion reduced nothing advances, so no step is singled out.
      const index = scene.reducedMotion ? -1 : STEPS.findIndex((s) => p < s.until);
      if (index === shown.current) return;
      shown.current = index;
      steps.current.forEach((el, i) => el?.setAttribute("data-current", String(i === index)));
    },
  });

  return (
    <section ref={section} data-demo="machine" className="machine on-ink relative bg-ink text-paper motion-safe:h-[380svh]" aria-labelledby="machine-title">
      <div ref={stage} className="sticky top-0 z-10 flex min-h-[100svh] flex-col justify-end overflow-hidden md:justify-center md:pt-24 md:pb-6">
        <div data-machine-still className="machine-still wrap pt-28 text-teal md:absolute md:right-0 md:top-1/2 md:w-1/2 md:-translate-y-1/2 md:pt-0">
          <DoorGlyph slug="industrial-3d-animation" />
        </div>
        <div data-stage-copy="0" data-stage-clear="120" className="machine-copy wrap above grid gap-6 max-md:gap-4 short:gap-3 pb-8 pt-[42svh] md:max-w-[46%] md:pb-0 md:pt-0">
          <DemoLabel className="w-fit text-lime" />
          <h2 id="machine-title" className="display display-lg short:!text-[2.25rem]">
            Scroll to take a pump apart
          </h2>
          <ol className="grid gap-4 short:gap-2">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  steps.current[i] = el;
                }}
                data-current={false}
                className="machine-step border-l-2 border-paper/25 pl-4 opacity-70 transition-[opacity,border-color] duration-300 data-[current=true]:border-lime data-[current=true]:opacity-100 motion-reduce:opacity-100"
              >
                <h3 className="font-semibold">{s.title}</h3>
                <p className="small max-w-[38ch] max-md:hidden max-md:[[data-current=true]>&]:block short:hidden short:[[data-current=true]>&]:block motion-reduce:!block">{s.body}</p>
              </li>
            ))}
          </ol>
          {/* Left out in a short window, where the pinned screen has no room for it. */}
          <div className="max-md:hidden short:hidden">
            <h3 className="small font-semibold opacity-70">Parts, in assembly order</h3>
            <ul className="small mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {PUMP_PARTS.map((p) => (
                <li key={p.id}>{p.label}</li>
              ))}
            </ul>
          </div>
          <p className="small max-w-[44ch] opacity-80">
            This pump is a generic model made for this page, not a client project.{" "}
            <span className="machine-live max-md:hidden">It is drawn live in your browser.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
