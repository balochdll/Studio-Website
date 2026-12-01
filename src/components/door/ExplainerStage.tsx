"use client";

import { useRef } from "react";
import { DemoLabel } from "@/components/ui/DemoLabel";
import { gsap, prefersReducedMotion, registerMotion, useGSAP } from "@/lib/motion";

const LINES = [
  "Booking one meeting takes a pile of messages.",
  "The app gathers them into one calendar.",
  "Everyone sees the same free times, and the meeting is booked.",
];

const CELL = 60;
const GRID = { x: 150, y: 110, cols: 5, rows: 3 };
/** Each message: where it ends up in the calendar, and where it starts, scattered. */
const MESSAGES = [
  { col: 0, row: 0, color: "var(--orange)", from: { x: -120, y: -70, r: -18 } },
  { col: 2, row: 0, color: "var(--teal)", from: { x: 250, y: -85, r: 14 } },
  { col: 4, row: 1, color: "var(--magenta)", from: { x: 110, y: 150, r: 22 } },
  { col: 1, row: 1, color: "var(--blue)", from: { x: -150, y: 120, r: -10 } },
  { col: 3, row: 2, color: "var(--lime)", from: { x: 130, y: -190, r: -24 } },
  { col: 0, row: 2, color: "var(--olive)", from: { x: -40, y: 95, r: 16 } },
];

/**
 * A three-line explainer for a made-up scheduling app, played by scrolling.
 * The markup is the finished picture; motion only ever adds the journey to it,
 * so with motion reduced or scripts off the visitor sees the end result.
 */
export function ExplainerStage() {
  const section = useRef<HTMLElement>(null);
  const lines = useRef<(HTMLLIElement | null)[]>([]);

  useGSAP(
    () => {
      registerMotion();
      if (prefersReducedMotion()) return;
      const mark = (index: number) => lines.current.forEach((el, i) => el?.setAttribute("data-current", String(i === index)));
      mark(0);
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => mark(self.progress < 0.3 ? 0 : self.progress < 0.78 ? 1 : 2),
        },
      });
      tl.from("[data-grid]", { opacity: 0, duration: 0.25 }, 0.2);
      MESSAGES.forEach((m, i) => {
        tl.from(`[data-message="${i}"]`, { x: m.from.x, y: m.from.y, rotation: m.from.r, transformOrigin: "50% 50%", duration: 0.4 }, 0.28 + i * 0.05);
      });
      tl.from("[data-tick-ring]", { scale: 0, transformOrigin: "50% 50%", duration: 0.12, ease: "back.out(2)" }, 0.8);
      tl.from("[data-tick]", { strokeDashoffset: 60, duration: 0.14 }, 0.86);
      tl.to({}, { duration: 0.02 }, 0.98);
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative bg-paper-2 motion-safe:h-[320svh]" aria-labelledby="explainer-title">
      <div className="sticky top-0 z-10 flex min-h-[100svh] items-center">
        <div className="wrap grid w-full items-center gap-10 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="grid gap-5">
            <DemoLabel className="w-fit" />
            <h2 id="explainer-title" className="display display-lg">
              Scroll through a three-line explainer
            </h2>
            <ol className="grid gap-3">
              {LINES.map((line, i) => (
                <li
                  key={line}
                  ref={(el) => {
                    lines.current[i] = el;
                  }}
                  data-current={false}
                  className="border-l-[3px] border-ink/20 pl-4 text-[1.25rem] leading-snug opacity-60 transition-[opacity,border-color] duration-300 data-[current=true]:border-ink data-[current=true]:opacity-100 motion-reduce:opacity-100"
                >
                  {line}
                </li>
              ))}
            </ol>
            <p className="small max-w-[44ch]">The scheduling app in this sequence is made up. A real explainer starts from your script and your product.</p>
          </div>

          <svg viewBox="0 0 600 400" className="h-auto w-full overflow-visible" role="img" aria-label="Scattered messages slide into the squares of a calendar, and a tick appears">
            <g data-grid>
              <rect x={GRID.x - 14} y={GRID.y - 44} width={GRID.cols * CELL + 28} height={GRID.rows * CELL + 58} rx="14" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
              {Array.from({ length: GRID.cols }, (_, c) => (
                <circle key={c} cx={GRID.x + c * CELL + CELL / 2} cy={GRID.y - 22} r="5" fill="var(--ink)" />
              ))}
              {Array.from({ length: GRID.cols * GRID.rows }, (_, i) => (
                <rect key={i} x={GRID.x + (i % GRID.cols) * CELL + 3} y={GRID.y + Math.floor(i / GRID.cols) * CELL + 3} width={CELL - 6} height={CELL - 6} rx="6" fill="var(--paper-2)" />
              ))}
            </g>
            {MESSAGES.map((m, i) => {
              const x = GRID.x + m.col * CELL + 3;
              const y = GRID.y + m.row * CELL + 3;
              return (
                <g key={i} data-message={i}>
                  <rect x={x} y={y} width={CELL - 6} height={CELL - 6} rx="6" fill={m.color} stroke="var(--ink)" strokeWidth="2.5" />
                  <path d={`M${x + 10} ${y + 20} h34 M${x + 10} ${y + 32} h22`} stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
                </g>
              );
            })}
            <g>
              <circle data-tick-ring cx="486" cy="318" r="30" fill="var(--ink)" />
              <path data-tick d="M472 318 l10 10 l20 -22" fill="none" stroke="var(--lime)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset="0" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
