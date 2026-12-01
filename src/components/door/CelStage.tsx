"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { DemoLabel } from "@/components/ui/DemoLabel";
import { bounceFrames, FRAME_COUNT, GROUND } from "@/lib/bounce";

const FRAMES = bounceFrames();
/** Twelve drawings a second: each drawing is held for two frames of film, "on twos". */
const DRAWINGS_PER_SECOND = 12;

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (fn: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", fn);
  return () => mq.removeEventListener("change", fn);
};

/**
 * A bouncing ball drawn as twelve separate frames and flipped through like a
 * pencil test. The line is redrawn with a slight wobble on every frame, the
 * way a traced drawing never lands in quite the same place twice.
 */
export function CelStage() {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [frame, setFrame] = useState(0);
  const [onion, setOnion] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const root = useRef<HTMLElement>(null);
  // Next keeps the previous page in the document, hidden. Fixed ids would then exist twice,
  // and the visible drawing would pick up the hidden copy's filter.
  const uid = useId();
  const filterId = `${uid}-boil`;
  const titleId = `${uid}-title`;
  // Plays by default, unless the visitor has asked for reduced motion. Their own choice always wins.
  const playing = choice ?? !reduced;

  // Only run while the drawing can be seen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !onScreen) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % FRAME_COUNT), 1000 / DRAWINGS_PER_SECOND);
    return () => clearInterval(id);
  }, [playing, onScreen]);

  const current = FRAMES[frame];

  return (
    <section ref={root} data-demo="cel" className="above bg-paper-2" aria-labelledby={titleId}>
      <div className="wrap grid items-center gap-10 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:py-32">
        <div className="grid gap-5">
          <DemoLabel className="w-fit" />
          <h2 id={titleId} className="display display-lg">
            Twelve drawings, one second
          </h2>
          <p className="lede">
            The bouncing ball is the first thing an animator learns to draw. It squashes when it lands and stretches
            when it is moving fast, and those two changes are what make it feel like it has weight.
          </p>
          <p>
            Each position here is a separate drawing. Play it and they are shown one after another, twelve to the
            second, with the line redrawn slightly differently each time.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-primary" onClick={() => setChoice(!playing)}>
              {playing ? "Pause" : "Play"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setOnion((v) => !v)}>
              {onion ? "Hide the other drawings" : "Show all twelve drawings"}
            </button>
          </div>
          <p className="small tabular" aria-live="off">
            Drawing <span data-cel-frame>{frame + 1}</span> of {FRAME_COUNT}
          </p>
          <p className="small max-w-[44ch]">This loop was made for this page and is drawn by code, not by hand. It shows the principle, not our character work.</p>
        </div>

        <div className="rounded-[1.25rem] bg-white p-4 md:p-6" style={{ boxShadow: "inset 0 0 0 2px var(--ink)" }}>
          <svg viewBox="0 0 600 300" className="h-auto w-full" role="img" aria-label="A ball bouncing in an arc from left to right, drawn as twelve separate frames">
            <defs>
              {/* Sized in drawing units: a filter sized relative to a flat line has no height and hides it. */}
              <filter id={filterId} filterUnits="userSpaceOnUse" x="0" y="0" width="600" height="300">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="1" seed={frame + 1} result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" />
              </filter>
            </defs>
            {/* Peg holes: animation paper is punched so every drawing sits in the same place. */}
            <g fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="1.5">
              <rect x="226" y="280" width="28" height="10" rx="5" />
              <circle cx="300" cy="285" r="6" />
              <rect x="346" y="280" width="28" height="10" rx="5" />
            </g>
            <g filter={`url(#${filterId})`}>
              <path d={`M30 ${GROUND} H570`} fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
            </g>
            {onion &&
              FRAMES.map((f, i) =>
                i === frame ? null : (
                  <ellipse key={i} cx={f.x} cy={f.y} rx={f.radius * f.scaleX} ry={f.radius * f.scaleY} fill="none" stroke="var(--blue-pencil)" strokeWidth="1.5" />
                ),
              )}
            <g filter={`url(#${filterId})`}>
              <ellipse
                data-cel-ball
                cx={current.x}
                cy={current.y}
                rx={current.radius * current.scaleX}
                ry={current.radius * current.scaleY}
                fill="var(--magenta)"
                stroke="var(--ink)"
                strokeWidth="3.5"
              />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
