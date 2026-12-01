"use client";

import { useRef } from "react";
import { DemoLabel } from "@/components/ui/DemoLabel";
import {
  BRAKE_TIME,
  CONTACT_TIME,
  feet,
  mph,
  ROAD_HALF_LENGTH,
  ROAD_WIDTH,
  stateAt,
  VEHICLE_LENGTH,
  VEHICLE_WIDTH,
} from "@/lib/scenario";
import { phaseAt, timeAt } from "@/lib/scenarioTimeline";
import { scene } from "@/lib/scene";
import { useStage } from "@/lib/useStage";

const STEPS = [
  {
    title: "Approach",
    body: "Seen from above. Each vehicle's path so far is drawn behind it, at the speed set for this demonstration.",
  },
  {
    title: "Braking",
    body: "Vehicle A's brake lights come on and its speed falls. The readout shows the figures behind each frame.",
  },
  {
    title: "Point of contact",
    body: "The frame holds, and the view moves from plan to three-quarter so the positions can be read.",
  },
];

const L = ROAD_HALF_LENGTH;

/** A plan drawing of the same scenario, for browsers that cannot run the 3D view. */
function ScenarioStill() {
  const ghosts = [0, BRAKE_TIME, CONTACT_TIME].map((t) => stateAt(t));
  return (
    <svg
      viewBox={`${-L} ${-L} ${L * 2} ${L * 2}`}
      className="h-auto w-full max-w-[26rem]"
      role="img"
      aria-label="Plan drawing of two vehicles approaching a junction at right angles and meeting in it"
    >
      <rect x={-L} y={-L} width={L * 2} height={L * 2} fill="#161b30" />
      <rect
        x={-L}
        y={-ROAD_WIDTH / 2}
        width={L * 2}
        height={ROAD_WIDTH}
        fill="#2b3145"
      />
      <rect
        x={-ROAD_WIDTH / 2}
        y={-L}
        width={ROAD_WIDTH}
        height={L * 2}
        fill="#2b3145"
      />
      {ghosts.map((s, i) => (
        <g key={i} opacity={0.35 + i * 0.32}>
          {/* SVG y runs down the page, so north is drawn as negative y. */}
          <rect
            x={s.a.x - VEHICLE_LENGTH / 2}
            y={-VEHICLE_WIDTH / 2}
            width={VEHICLE_LENGTH}
            height={VEHICLE_WIDTH}
            rx="0.4"
            fill="#2b8fcb"
          />
          <rect
            x={-VEHICLE_WIDTH / 2}
            y={-s.b.y - VEHICLE_LENGTH / 2}
            width={VEHICLE_WIDTH}
            height={VEHICLE_LENGTH}
            rx="0.4"
            fill="#ff6f2c"
          />
        </g>
      ))}
      <circle
        cx={-VEHICLE_WIDTH / 2}
        cy="0"
        r="3.4"
        fill="none"
        stroke="#8ccb2a"
        strokeWidth="0.4"
      />
    </svg>
  );
}

/**
 * Scroll-driven scenario for the legal page. The vehicles are drawn by the
 * shared 3D canvas; this component provides the runway, the captions and a
 * live readout of the figures behind each frame.
 */
export function ScenarioStage() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  const shown = useRef(-2);
  const time = useRef<HTMLElement>(null);
  const speedA = useRef<HTMLElement>(null);
  const speedB = useRef<HTMLElement>(null);
  const gap = useRef<HTMLElement>(null);

  useStage("scenario", {
    unpinnedProgress: 0.8, // held at the point of contact
    section,
    stage,
    onFrame: (p) => {
      const still = scene.reducedMotion;
      const s = stateAt(still ? CONTACT_TIME : timeAt(p));
      // Only touch the page when a figure actually changes.
      const put = (el: HTMLElement | null, text: string) => {
        if (el && el.textContent !== text) el.textContent = text;
      };
      put(time.current, s.t.toFixed(1));
      put(speedA.current, String(Math.round(mph(s.a.speed))));
      put(speedB.current, String(Math.round(mph(s.b.speed))));
      put(gap.current, String(Math.round(feet(s.gap))));
      const index = still ? -1 : phaseAt(p);
      if (index === shown.current) return;
      shown.current = index;
      steps.current.forEach((el, i) =>
        el?.setAttribute("data-current", String(i === index)),
      );
    },
  });

  const first = stateAt(0);

  return (
    <section
      ref={section}
      data-demo="scenario"
      className="stage-runway on-ink relative bg-ink text-paper motion-safe:h-[380svh]"
      aria-labelledby="scenario-title"
    >
      <div
        ref={stage}
        className="sticky top-0 z-10 flex min-h-[100svh] flex-col justify-end overflow-hidden md:justify-center md:pt-24 md:pb-6"
      >
        <div
          data-scenario-still
          className="stage-still wrap pt-28 md:absolute md:right-0 md:top-1/2 md:flex md:w-1/2 md:-translate-y-1/2 md:justify-center md:pt-0"
        >
          <ScenarioStill />
        </div>
        {/* On narrow screens the copy's background fades in over the scene just above the label, as the desktop one does beside it; ScenarioScene keeps the vehicles above the fade. */}
        <div
          data-stage-copy="0" data-stage-clear="120"
          className="stage-copy wrap above grid gap-5 max-md:gap-3 short:gap-3 pb-8 max-md:pb-5 pt-[42svh] max-md:bg-[linear-gradient(to_bottom,transparent_calc(42svh_-_5rem),var(--ink)_calc(42svh_-_1.25rem))] md:max-w-[50%] md:bg-[linear-gradient(to_right,var(--ink)_82%,transparent)] md:py-10 short:!py-3 md:pr-[6vw]"
        >
          <DemoLabel className="w-fit text-lime" />
          <h2
            id="scenario-title"
            className="display display-lg max-md:!text-[1.75rem] short:!text-[2.25rem]"
          >
            Scroll through a collision, frame by frame
          </h2>
          <ol className="grid gap-4 max-md:gap-2 short:gap-2">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  steps.current[i] = el;
                }}
                data-current={false}
                className="stage-step border-l-2 border-paper/25 pl-4 opacity-70 transition-[opacity,border-color] duration-300 data-[current=true]:border-lime data-[current=true]:opacity-100 motion-reduce:opacity-100"
              >
                <h3 className="font-semibold">{s.title}</h3>
                <p className="small max-w-[40ch] max-md:hidden max-md:[[data-current=true]>&]:block short:hidden short:[[data-current=true]>&]:block motion-reduce:!block">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
          <dl className="tabular grid max-w-[26rem] grid-cols-4 gap-x-3 gap-y-3 border-t-2 border-paper/25 pt-3 sm:gap-x-6 sm:pt-4">
            <div>
              <dt className="small opacity-80">Time</dt>
              <dd className="display display-md max-sm:!text-[1.25rem] short:!text-[1.5rem]">
                <span ref={time}>{first.t.toFixed(1)}</span>{" "}
                <span className="small font-normal">s</span>
              </dd>
            </div>
            <div>
              <dt className="small opacity-80">Vehicle A</dt>
              <dd
                className="display display-md max-sm:!text-[1.25rem] short:!text-[1.5rem]"
                style={{ color: "var(--blue)" }}
              >
                <span ref={speedA}>{Math.round(mph(first.a.speed))}</span>{" "}
                <span className="small font-normal">mph</span>
              </dd>
            </div>
            <div>
              <dt className="small opacity-80">Vehicle B</dt>
              <dd
                className="display display-md max-sm:!text-[1.25rem] short:!text-[1.5rem]"
                style={{ color: "var(--orange)" }}
              >
                <span ref={speedB}>{Math.round(mph(first.b.speed))}</span>{" "}
                <span className="small font-normal">mph</span>
              </dd>
            </div>
            <div>
              <dt className="small opacity-80">Apart</dt>
              <dd className="display display-md max-sm:!text-[1.25rem] short:!text-[1.5rem]">
                <span ref={gap}>{Math.round(feet(first.gap))}</span>{" "}
                <span className="small font-normal">ft</span>
              </dd>
            </div>
          </dl>
          <p className="small max-w-[46ch] opacity-80">
            {/* Phones get the same statement in fewer words, so it fits the pinned screen. */}
            <span className="md:hidden">
              Invented for this page and not based on any case. An illustration,
              not an engineering analysis.
            </span>
            <span className="max-md:hidden">
              This scenario is invented for this page and is not based on any
              case. The speeds and distances are made up to show the format. It
              is an illustration, not an engineering analysis.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
