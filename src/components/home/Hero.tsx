"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { PalmMark } from "@/components/Logo";
import { MEDIA, scene } from "@/lib/scene";
import { useStage } from "@/lib/useStage";

/** Seconds the pencil test is held on load, then the time taken to ink and paint it. */
const INTRO_HOLD = 1.6;
const INTRO_LENGTH = 1.8;

/**
 * First screen. The palm burst from the logo starts as a pencil test and is
 * taken through ink and paint, vector and 3D as the visitor scrolls.
 */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const medium = useRef<HTMLSpanElement>(null);
  const frame = useRef<HTMLSpanElement>(null);
  const intro = useRef({ age: 0, last: 0 });
  const shown = useRef(-1);
  const shownFrame = useRef(-1);

  useStage("hero", {
    section,
    stage,
    onFrame: (scroll) => {
      // Without any scrolling the burst still gets inked and painted, like the logo.
      // Time is counted in small steps so a slow first frame cannot skip the pencil test.
      const now = performance.now();
      const i = intro.current;
      i.age += Math.min(0.1, i.last ? (now - i.last) / 1000 : 0);
      i.last = now;
      const t = scene.reducedMotion ? 1 : Math.min(1, Math.max(0, (i.age - INTRO_HOLD) / INTRO_LENGTH));
      const p = Math.max(t * t * (3 - 2 * t), scroll * 3);
      scene.hero.progress = p;
      scene.burst.side = 1;
      scene.burst.kinetic = 0;
      scene.burst.explode = 0;
      const index = Math.min(MEDIA.length - 1, Math.round(p));
      if (index !== shown.current) {
        shown.current = index;
        if (medium.current) medium.current.textContent = MEDIA[index];
      }
      const count = Math.round(p * 24) + 1;
      if (count !== shownFrame.current && frame.current) {
        shownFrame.current = count;
        frame.current.textContent = String(count).padStart(3, "0");
      }
    },
  });

  return (
    <section ref={section} className="stage-runway relative h-[100svh] motion-safe:h-[240svh]">
      <div ref={stage} className="hero-stage sticky top-0 z-10 flex h-[100svh] flex-col justify-end overflow-hidden">
        <div className="static-burst absolute right-[6vw] top-[14svh] text-ink max-md:right-[2vw] max-md:top-[12svh]">
          <PalmMark size={300} className="h-auto w-[44vw] max-w-[420px] md:w-[30vw]" />
        </div>

        <div data-stage-copy="230" className="burst-copy wrap above grid gap-8 pb-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:pb-14">
          <div>
            {/* On phones the headline runs the full width, so it takes fewer lines and leaves room for the tree. */}
            <RevealText as="h1" className="hero-title display display-xl md:max-w-[11ch]">
              An animation studio for things that need explaining
            </RevealText>
            <p className="lede mt-6">
              Keach Studio makes 2D, 3D, hand-drawn and motion graphics animation for product teams, agencies,
              manufacturers and law firms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton>
                <Button href="/start-a-project">Start a project</Button>
              </MagneticButton>
              <Button href="#what-we-make" variant="secondary">
                See what we make
              </Button>
            </div>
          </div>

          <dl className="small tabular hidden max-w-[17rem] self-end justify-self-end md:grid md:grid-cols-[auto_1fr] md:gap-x-5 md:gap-y-1">
            <dt className="opacity-60">Medium</dt>
            <dd className="font-semibold">
              <span ref={medium}>{MEDIA[0]}</span>
            </dd>
            <dt className="opacity-60">Frame</dt>
            <dd className="font-semibold">
              <span ref={frame}>001</span>
            </dd>
            <dt className="opacity-60">Next</dt>
            <dd className="font-semibold">Scroll to take it through the pipeline</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
