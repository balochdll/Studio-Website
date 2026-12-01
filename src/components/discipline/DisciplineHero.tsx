"use client";

import { useRef, type ReactNode } from "react";
import { PalmMark } from "@/components/Logo";
import { scene } from "@/lib/scene";
import { useStage } from "@/lib/useStage";

type Props = { medium: number; kinetic: number; explode: number; children: ReactNode };

/** Opening screen of a discipline page: the palm burst drawn the way that discipline makes things. */
export function DisciplineHero({ medium, kinetic, explode, children }: Props) {
  const section = useRef<HTMLElement>(null);

  useStage("hero", {
    section,
    stage: section,
    onFrame: () => {
      scene.hero.progress = medium;
      scene.burst.side = 1;
      scene.burst.kinetic = kinetic;
      scene.burst.explode = explode;
    },
  });

  return (
    <section ref={section} className="relative flex min-h-[100svh] flex-col justify-end bg-paper">
      <div className="static-burst absolute right-[6vw] top-[14svh] text-ink max-md:right-[2vw] max-md:top-[12svh]">
        <PalmMark size={300} className="h-auto w-[44vw] max-w-[420px] md:w-[30vw]" />
      </div>
      {/* The top padding leaves room for the burst; the panel starts where the copy does. */}
      <div className="above pt-[42svh] md:max-w-[58%] md:pt-32">
        <div className="burst-copy wrap pb-10 md:pb-14">{children}</div>
      </div>
    </section>
  );
}
