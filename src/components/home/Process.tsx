"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, registerMotion, useGSAP } from "@/lib/motion";

const STAGES = [
  { title: "Brief and script", body: "We agree what the film has to do, then write it. You approve the words before anything is drawn.", tasks: ["Consultation", "Script", "References"] },
  { title: "Storyboard and style", body: "Every shot sketched in order, with finished frames that show the look.", tasks: ["Storyboard", "Styleframes", "Animatic"] },
  { title: "Animation", body: "The film is built in agreed stages, with a review at each.", tasks: ["Layout and blocking", "Modelling and rigging", "Animation", "Lighting and rendering"] },
  { title: "Sound and delivery", body: "Voice, music and sound, then files sized for wherever the film will run.", tasks: ["Voice-over", "Music and sound design", "Edit and grade", "Final files"] },
];

/** How a project runs. A rule draws across the four stages as they scroll into view. */
export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerMotion();
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-rule]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-rule]", start: "top 85%", end: "top 35%", scrub: true } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="above bg-paper-2" aria-labelledby="process-title">
      <div className="wrap py-24 md:py-32">
        <div className="grid gap-6 md:grid-cols-2">
          <h2 id="process-title" className="display display-lg max-w-[12ch]">
            How a project runs
          </h2>
          <p className="lede self-end">
            Four stages, each ending with something you approve. Most projects take {site.typicalTimeline}, depending
            on length and style.
          </p>
        </div>
        <div data-rule className="mt-14 h-[3px] origin-left bg-ink" />
        <ol className="mt-8 grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-4">
          {STAGES.map((s, i) => (
            <li key={s.title}>
              <span className="display tabular block text-[3.5rem] text-magenta" aria-hidden>
                {i + 1}
              </span>
              <h3 className="display display-md mt-2">{s.title}</h3>
              <p className="mt-3 max-w-[34ch]">{s.body}</p>
              <ul className="small mt-4 grid gap-1">
                {s.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
