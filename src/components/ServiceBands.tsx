"use client";

import { useRef } from "react";
import { disciplines } from "@/content/disciplines";
import type { WorkItem } from "@/content/work";
import { gsap, prefersReducedMotion, registerMotion, ScrollTrigger, useGSAP } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { buildLoop } from "@/components/home/Process";
import { ProcessVisual } from "@/components/home/ProcessVisual";
import { WorkGallery } from "@/components/work/WorkGallery";

/**
 * The services page: one band per service, with a looping drawing of how it is made and
 * two films from the portfolio that play while the band is on screen.
 */
export function ServiceBands({ films }: { films: Record<string, WorkItem[]> }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerMotion();
      if (prefersReducedMotion()) {
        for (const svg of gsap.utils.toArray<SVGSVGElement>("[data-pv]")) buildLoop(svg).repeat(0).progress(1);
        return;
      }
      root.current?.setAttribute("data-animated", "");
      for (const band of gsap.utils.toArray<HTMLElement>("[data-band]")) {
        const svg = band.querySelector<SVGSVGElement>("[data-pv]");
        const loop = svg ? buildLoop(svg) : null;
        ScrollTrigger.create({ trigger: band, start: "top 85%", end: "bottom 10%", onToggle: (self) => (self.isActive ? loop?.play() : loop?.pause()) });
        // The band's contents rise into place as it arrives: text first, then the drawing, then the films.
        gsap.from(band.querySelectorAll("[data-rise]"), {
          y: 48,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: band, start: "top 78%", once: true },
        });
      }
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      {disciplines.map((d) => {
        const own = films[d.slug] ?? [];
        return (
          <section
            key={d.slug}
            data-band={d.slug}
            className={`above overflow-hidden ${d.on === "paper" ? "on-ink" : ""}`}
            style={{ background: d.color, color: d.on === "ink" ? "var(--ink)" : "var(--paper)" }}
            aria-labelledby={`band-${d.slug}`}
          >
            <div className="wrap grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
              <div>
                <h2 id={`band-${d.slug}`} data-rise className="display display-lg">
                  {d.name}
                </h2>
                <p data-rise className="lede mt-5">
                  {d.summary}
                </p>
                <div data-rise className="mt-7 flex flex-wrap gap-3">
                  <Button href={`/${d.slug}`}>About {/^\dD/.test(d.name) ? d.name : d.name.toLowerCase()}</Button>
                </div>
              </div>
              <div className="grid gap-5">
                {own.length > 0 && (
                  <div data-rise>
                    <WorkGallery items={own} pair autoplay />
                  </div>
                )}
                <div data-rise className="grid items-center gap-5 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
                  <ProcessVisual step="assets" look={d.slug} />
                  <p className="small max-w-[36ch] font-semibold">How it gets made: {MADE[d.slug]}</p>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

const MADE: Record<string, string> = {
  "2d-animation": "styleframes set the look, then every character and background is illustrated and moved.",
  "3d-animation": "everything is modelled, given its materials, rigged and lit before it is animated.",
  "motion-graphics": "type, shapes, charts and screens are designed as layers, then animated to the voice or music.",
  "character-and-cel-animation": "characters are designed on sheets, then drawn frame by frame, inked and painted.",
  "product-animation": "your product is modelled from CAD or photographs, then lit and animated.",
};
