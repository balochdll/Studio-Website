"use client";

import { useId, useRef } from "react";
import { DemoLabel } from "@/components/ui/DemoLabel";
import {
  gsap,
  prefersReducedMotion,
  registerMotion,
  useGSAP,
} from "@/lib/motion";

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
 * The markup is the finished picture. The scroll runway, the dimmed lines and
 * the journey are added only once the animation starts, so with motion reduced
 * or scripts off the visitor gets one ordinary section showing the end result.
 */
export function ExplainerStage() {
  const section = useRef<HTMLElement>(null);
  const lines = useRef<(HTMLLIElement | null)[]>([]);
  const titleId = `${useId()}-title`;

  useGSAP(
    () => {
      registerMotion();
      if (prefersReducedMotion()) return;
      const el = section.current;
      const content = el?.querySelector<HTMLElement>("[data-explainer-content]");
      if (!el || !content) return;

      /** Builds the scroll-driven sequence. Everything it sets up is undone by reverting its context. */
      const build = () => {
        const mark = (index: number) =>
          lines.current.forEach((el, i) =>
            el?.setAttribute("data-current", String(i === index)),
          );
        mark(0);
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) =>
              mark(self.progress < 0.3 ? 0 : self.progress < 0.78 ? 1 : 2),
          },
        });
        tl.from("[data-grid]", { opacity: 0, duration: 0.25 }, 0.2);
        MESSAGES.forEach((m, i) => {
          tl.from(
            `[data-message="${i}"]`,
            {
              x: m.from.x,
              y: m.from.y,
              rotation: m.from.r,
              transformOrigin: "50% 50%",
              duration: 0.4,
            },
            0.28 + i * 0.05,
          );
        });
        tl.from(
          "[data-tick-ring]",
          {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.12,
            ease: "back.out(2)",
          },
          0.8,
        );
        tl.from("[data-tick]", { strokeDashoffset: 60, duration: 0.14 }, 0.86);
        tl.to({}, { duration: 0.02 }, 0.98);
      };

      // Pinning needs everything on one screen. Whenever the window or the text size changes,
      // check again: if the content fits, run the sequence; if not, take it away and leave the
      // finished picture with all three lines, as an ordinary section.
      // (The content's own top padding already keeps it clear of the header.)
      let running: gsap.Context | null = null;
      const apply = () => {
        const fits = content.offsetHeight <= window.innerHeight + 1;
        if (fits && !running) {
          el.setAttribute("data-animated", "true");
          running = gsap.context(build, el);
        } else if (!fits && running) {
          running.revert();
          running = null;
          el.removeAttribute("data-animated");
          lines.current.forEach((line) => line?.setAttribute("data-current", "false"));
        }
      };
      let queued = 0;
      const onResize = () => {
        cancelAnimationFrame(queued);
        queued = requestAnimationFrame(apply);
      };
      apply();
      window.addEventListener("resize", onResize);
      document.fonts?.ready.then(apply).catch(() => {});
      return () => {
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(queued);
        running?.revert();
        el.removeAttribute("data-animated");
      };
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      data-demo="explainer"
      className="group relative bg-paper-2 data-[animated=true]:h-[320svh]"
      aria-labelledby={titleId}
    >
      <div className="sticky top-0 z-10 flex min-h-[100svh] items-center">
        {/* On phones the picture comes first and the copy is tightened, so both fit one screen while pinned. */}
        <div
          data-explainer-content
          className="wrap grid w-full items-center gap-5 pt-20 pb-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10 md:py-24 short:!pt-24 short:!pb-6"
        >
          <div className="grid gap-4 max-md:order-2 md:gap-5">
            <DemoLabel className="w-fit" />
            <h2
              id={titleId}
              className="display display-md md:text-[clamp(2.4rem,5.6vw,5.25rem)] md:leading-[0.92] short:!text-[2.25rem]"
            >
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
                  className="border-l-[3px] border-ink/20 pl-4 text-[1.0625rem] leading-snug transition-[opacity,border-color] duration-300 group-data-[animated=true]:opacity-60 data-[current=true]:border-ink data-[current=true]:!opacity-100 md:text-[1.25rem]"
                >
                  {line}
                </li>
              ))}
            </ol>
            <p className="small max-w-[44ch] max-md:text-[0.8125rem]">
              The scheduling app in this sequence is made up.
              <span className="max-md:hidden">
                {" "}
                A real explainer starts from your script and your product.
              </span>
            </p>
          </div>

          <svg
            viewBox="0 0 600 400"
            className="mx-auto h-auto max-h-[30svh] w-full overflow-visible max-md:order-1 md:max-h-none short:!max-h-[58svh]"
            role="img"
            aria-label="Scattered messages slide into the squares of a calendar, and a tick appears"
          >
            <g data-grid>
              <rect
                x={GRID.x - 14}
                y={GRID.y - 44}
                width={GRID.cols * CELL + 28}
                height={GRID.rows * CELL + 58}
                rx="14"
                fill="#fff"
                stroke="var(--ink)"
                strokeWidth="3"
              />
              {Array.from({ length: GRID.cols }, (_, c) => (
                <circle
                  key={c}
                  cx={GRID.x + c * CELL + CELL / 2}
                  cy={GRID.y - 22}
                  r="5"
                  fill="var(--ink)"
                />
              ))}
              {Array.from({ length: GRID.cols * GRID.rows }, (_, i) => (
                <rect
                  key={i}
                  x={GRID.x + (i % GRID.cols) * CELL + 3}
                  y={GRID.y + Math.floor(i / GRID.cols) * CELL + 3}
                  width={CELL - 6}
                  height={CELL - 6}
                  rx="6"
                  fill="var(--paper-2)"
                />
              ))}
            </g>
            {MESSAGES.map((m, i) => {
              const x = GRID.x + m.col * CELL + 3;
              const y = GRID.y + m.row * CELL + 3;
              return (
                <g key={i} data-message={i}>
                  <rect
                    x={x}
                    y={y}
                    width={CELL - 6}
                    height={CELL - 6}
                    rx="6"
                    fill={m.color}
                    stroke="var(--ink)"
                    strokeWidth="2.5"
                  />
                  <path
                    d={`M${x + 10} ${y + 20} h34 M${x + 10} ${y + 32} h22`}
                    stroke="var(--ink)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
            <g>
              <circle
                data-tick-ring
                cx="486"
                cy="318"
                r="30"
                fill="var(--ink)"
              />
              <path
                data-tick
                d="M472 318 l10 10 l20 -22"
                fill="none"
                stroke="var(--lime)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="60"
                strokeDashoffset="0"
              />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
