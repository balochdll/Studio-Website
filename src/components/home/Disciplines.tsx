"use client";

import { useRef } from "react";
import { PalmMark } from "@/components/Logo";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { scene } from "@/lib/scene";
import { useStage } from "@/lib/useStage";

/** What the studio makes. Each entry also says how the palm burst should look while it is current. */
const DISCIPLINES = [
  {
    href: "/2d-animation",
    name: "2D animation",
    body: "Flat, designed motion for explainers, product stories and campaigns.",
    medium: 2,
    kinetic: 0,
    explode: 0,
  },
  {
    href: "/character-and-cel-animation",
    name: "Character and cel animation",
    body: "Drawn frame by frame, for characters that have to act.",
    medium: 1,
    kinetic: 0,
    explode: 0,
  },
  {
    href: "/motion-graphics",
    name: "Motion graphics",
    body: "Type, shape and data in motion, for titles, interfaces and social cut-downs.",
    medium: 2,
    kinetic: 1,
    explode: 0,
  },
  {
    href: "/3d-animation",
    name: "3D animation",
    body: "Modelled, lit and rendered, for anything that needs depth or realism.",
    medium: 3,
    kinetic: 0,
    explode: 0,
  },
  {
    href: "/product-animation",
    name: "Product animation",
    body: "Products taken apart, cut open and shown working.",
    medium: 3,
    kinetic: 0,
    explode: 1,
  },
];

/**
 * The five disciplines. As the visitor scrolls, the same palm burst from the
 * hero is redrawn the way each discipline would make it.
 */
export function Disciplines() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const shown = useRef({ index: -1, medium: 2 });

  useStage("hero", {
    section,
    stage,
    onFrame: (progress) => {
      const still = scene.reducedMotion;
      const index = Math.min(
        DISCIPLINES.length - 1,
        Math.floor(progress * DISCIPLINES.length),
      );
      const d = DISCIPLINES[still ? 0 : index];
      // Ease between media so the burst is repainted, not swapped.
      shown.current.medium +=
        (d.medium - shown.current.medium) * (still ? 1 : 0.12);
      scene.hero.progress = shown.current.medium;
      scene.burst.side = -1;
      scene.burst.kinetic = d.kinetic;
      scene.burst.explode = d.explode;
      const current = still ? -1 : index;
      if (current !== shown.current.index) {
        shown.current.index = current;
        items.current.forEach((el, i) =>
          el?.setAttribute("data-current", String(i === current)),
        );
      }
    },
  });

  return (
    <section
      ref={section}
      className="stage-runway relative bg-paper motion-safe:h-[460svh]"
      aria-labelledby="disciplines-title"
    >
      <div
        ref={stage}
        className="sticky top-0 z-10 flex min-h-[100svh] flex-col justify-end overflow-hidden md:justify-center md:pt-24 md:pb-6"
      >
        <div className="stage-still wrap pt-28 md:absolute md:left-0 md:top-1/2 md:w-1/2 md:-translate-y-1/2 md:pt-0">
          <PalmMark
            size={300}
            trunk={false}
            className="mx-auto h-auto w-[50vw] max-w-[380px]"
          />
        </div>
        <div data-stage-copy="0" data-stage-clear="120" className="stage-copy above pt-[36svh] md:ml-auto md:w-[52%] md:pt-0">
          <div className="burst-copy wrap grid gap-6 pb-8 md:pb-0 short:gap-3">
            <h2
              id="disciplines-title"
              className="display display-lg max-w-[14ch] short:!max-w-none short:!text-[2.25rem]"
            >
              One subject, five ways to make it
            </h2>
            <ol className="grid gap-4 short:gap-2">
              {DISCIPLINES.map((d, i) => (
                <li
                  key={d.name}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  data-current={false}
                  className="stage-step border-l-[3px] border-ink/20 pl-4 opacity-60 transition-[opacity,border-color] duration-300 data-[current=true]:border-ink data-[current=true]:opacity-100 motion-reduce:opacity-100"
                >
                  <h3 className="display display-md short:!text-[1.5rem]">
                    <TransitionLink href={d.href} className="hover:underline">
                      {d.name}
                    </TransitionLink>
                  </h3>
                  <p className="mt-1 max-w-[40ch] max-md:hidden max-md:[[data-current=true]>&]:block short:hidden short:[[data-current=true]>&]:block motion-reduce:!block">
                    {d.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
