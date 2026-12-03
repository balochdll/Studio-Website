import type { ProcessLook, ProcessStep } from "@/content/process";

/**
 * The drawings for the six process steps. Each is the same palm at a different point in
 * its making. Elements marked data-a are brought in by Process.tsx in the order of data-at
 * (seconds); with motion reduced, or without JavaScript, the finished drawing simply shows.
 */
const P = "var(--paper)";
const FRONDS: [number, string][] = [
  [-165, "var(--teal)"],
  [-128, "var(--lime)"],
  [-92, "var(--orange)"],
  [-56, "var(--magenta)"],
  [-20, "var(--blue)"],
  [14, "var(--jade)"],
];
const FROND = "M0 0 Q14 -11 36 0 Q14 7 0 0Z";
const TRUNK = "M0 0 C-4 26 -10 50 -6 74";

type Mode = "flat" | "sketch" | "wire" | "cel";
type PalmProps = { x: number; y: number; s?: number; mode: Mode; at?: number; step?: number };

const is3d = (look: ProcessLook) => look === "3d-animation" || look === "product-animation";

export function Palm({ x, y, s = 1, mode, at, step = 0.12 }: PalmProps) {
  const anim = (i: number, a: string) => (at === undefined ? {} : { "data-a": a, "data-at": (at + i * step).toFixed(2) });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={TRUNK} fill="none" stroke={P} strokeWidth={mode === "flat" ? 5 : 2} strokeLinecap="round" pathLength={1} {...anim(0, "draw")} />
      {FRONDS.map(([angle, color], i) => (
        <g key={angle} transform={`rotate(${angle})`}>
          {mode === "flat" && <path d={FROND} fill={color} {...anim(i + 1, "pop")} />}
          {mode === "sketch" && <path d={FROND} fill="none" stroke={P} strokeWidth={1.6} strokeLinejoin="round" pathLength={1} {...anim(i + 1, "draw")} />}
          {mode === "cel" && (
            <>
              <path d={FROND} fill={color} {...(at === undefined ? {} : { "data-a": "fade", "data-at": (at + 1.6 + i * step).toFixed(2) })} />
              <path d={FROND} fill="none" stroke={P} strokeWidth={1.6} strokeLinejoin="round" pathLength={1} {...anim(i + 1, "draw")} />
            </>
          )}
          {mode === "wire" && (
            <>
              <path d={FROND} fill={color} fillOpacity={0.85} {...(at === undefined ? {} : { "data-a": "fade", "data-at": (at + 1.4 + i * step).toFixed(2) })} />
              <path d={`${FROND} M0 0 L36 0 M12 -7 L12 5 M24 -6 L24 4`} fill="none" stroke={P} strokeWidth={1} pathLength={1} {...anim(i + 1, "draw")} />
            </>
          )}
        </g>
      ))}
    </g>
  );
}

const line = (x: number, y: number, w: number, at: number, color = P, key?: string) => (
  <rect key={key ?? `${x}-${y}`} x={x} y={y} width={w} height={5} rx={2.5} fill={color} data-a="grow" data-at={at} />
);
const label = (x: number, y: number, text: string, at?: number) => (
  <text x={x} y={y} textAnchor="middle" fontSize={11} fontWeight={600} fill={P} {...(at === undefined ? {} : { "data-a": "fade", "data-at": at })}>
    {text}
  </text>
);

function Brief({ look }: { look: ProcessLook }) {
  return (
    <>
      <rect x={58} y={34} width={140} height={172} rx={10} fill="none" stroke={P} strokeWidth={2} />
      {line(74, 54, 64, 0.2, "var(--teal)")}
      {[78, 96, 114, 132, 150].map((y, i) => line(74, y, [108, 96, 104, 80, 100][i], 0.5 + i * 0.25))}
      {(look === "all" || is3d(look)) && (
        <g transform="translate(250 96)" data-a="fade" data-at={2}>
          <circle r={30} fill="none" stroke="var(--blue)" strokeWidth={1.5} strokeDasharray="4 4" />
          <path d="M-40 0H40M0 -40V40" stroke="var(--blue)" strokeWidth={1} />
          <circle r={12} fill="none" stroke="var(--blue)" strokeWidth={1.5} />
        </g>
      )}
      <g transform="translate(176 186) rotate(-8)">
        <g data-a="pop" data-at={2.6}>
          <rect x={-58} y={-17} width={116} height={34} rx={17} fill="var(--orange)" />
          <text y={5} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--ink)">
            Fixed price
          </text>
        </g>
      </g>
    </>
  );
}

function Script() {
  return (
    <>
      <rect x={70} y={26} width={180} height={188} rx={10} fill="none" stroke={P} strokeWidth={2} />
      {[52, 74, 118, 140, 162].map((y, i) => line(90, y, [120, 140, 132, 110, 136][i], 0.2 + i * 0.3))}
      <g data-a="out" data-at={2.6}>
        {line(90, 96, 128, 0.8, P, "old")}
        <path d="M86 98.5H222" stroke="var(--magenta)" strokeWidth={3} strokeLinecap="round" pathLength={1} data-a="draw" data-at={2} />
      </g>
      {line(90, 96, 112, 3, "var(--teal)", "new")}
      <g transform="translate(232 196)">
        <g data-a="pop" data-at={3.7}>
          <circle r={22} fill="var(--lime)" />
          <path d="M-9 1l6 6 12-13" fill="none" stroke="var(--ink)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </>
  );
}

function Storyboard() {
  const cells = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 28 + (i % 3) * 92, y: 30 + Math.floor(i / 3) * 82 }));
  return (
    <>
      {cells.map((c, i) => (
        <g key={i} transform={`translate(${c.x + 40} ${c.y + 30})`}>
          <rect x={-40} y={-30} width={80} height={60} rx={5} fill="none" stroke={P} strokeWidth={1.8} data-a="pop" data-at={0.1 + i * 0.12} />
        </g>
      ))}
      {cells.map((c, i) =>
        i % 3 === 0 ? (
          <Palm key={i} x={c.x + 42} y={c.y + 22} s={0.42 + (i ? 0.2 : 0)} mode="sketch" at={1 + i * 0.25} step={0.05} />
        ) : (
          <path
            key={i}
            d={[`M8 44H72M20 44l10-18 10 18M48 44V26h14v18`, `M8 40Q40 12 72 40M30 30a6 6 0 1 0 .1 0`, ``, `M10 46H70M40 46V14M26 24h28`, `M12 20h56v24H12ZM22 32h36`][i - 1]}
            transform={`translate(${c.x} ${c.y})`}
            fill="none"
            stroke={P}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            data-a="draw"
            data-at={1 + i * 0.25}
          />
        ),
      )}
      <rect x={28} y={204} width={264} height={5} rx={2.5} fill={P} opacity={0.25} />
      <rect x={28} y={204} width={264} height={5} rx={2.5} fill="var(--magenta)" data-a="grow" data-at={2.8} data-dur={1.8} />
    </>
  );
}

function Assets({ look }: { look: ProcessLook }) {
  if (look === "all") {
    return (
      <>
        <Palm x={64} y={92} s={1.05} mode="flat" at={0.2} />
        <Palm x={164} y={92} s={1.05} mode="sketch" at={1.3} />
        <path d="M124 196H204M164 40V182" stroke={P} strokeWidth={1} strokeDasharray="3 5" opacity={0.5} data-a="fade" data-at={1.3} />
        <Palm x={262} y={92} s={1.05} mode="wire" at={2.4} />
        {label(60, 222, "2D", 0.2)}
        {label(164, 222, "Cel", 1.3)}
        {label(260, 222, "3D", 2.4)}
      </>
    );
  }
  if (is3d(look)) {
    // A model: wireframe, then its surface, on a turntable.
    return (
      <>
        <ellipse cx={160} cy={196} rx={86} ry={14} fill="none" stroke={P} strokeWidth={1.5} strokeDasharray="4 5" opacity={0.6} data-a="fade" data-at={0.1} />
        <Palm x={164} y={84} s={1.5} mode="wire" at={0.3} />
        <g data-a="fade" data-at={3}>
          <path d="M52 40L130 62L100 112Z" fill="var(--orange)" opacity={0.16} />
          <circle cx={52} cy={40} r={8} fill="var(--orange)" />
        </g>
      </>
    );
  }
  if (look === "character-and-cel-animation") {
    // A character sheet: drawn in line, then inked and painted.
    return (
      <>
        <path d="M40 196H280M160 30V196" stroke={P} strokeWidth={1} strokeDasharray="3 5" opacity={0.4} />
        <Palm x={100} y={88} s={1.25} mode="sketch" at={0.2} />
        <Palm x={226} y={88} s={1.25} mode="cel" at={1.2} />
      </>
    );
  }
  // 2D and motion graphics: a styleframe and its palette.
  return (
    <>
      <rect x={52} y={24} width={216} height={150} rx={8} fill="none" stroke={P} strokeWidth={2} />
      <Palm x={164} y={78} s={1.15} mode="flat" at={0.3} />
      {["var(--teal)", "var(--lime)", "var(--orange)", "var(--magenta)", "var(--blue)"].map((c, i) => (
        <g key={c} transform={`translate(${96 + i * 32} 204)`}>
          <circle r={11} fill={c} data-a="pop" data-at={1.6 + i * 0.14} />
        </g>
      ))}
    </>
  );
}

function Animation({ look }: { look: ProcessLook }) {
  return (
    <>
      {(look === "all" || is3d(look)) && (
        <g data-a="fade" data-at={1.6}>
          <path d="M40 30L150 44L112 104ZM280 30L172 44L210 104Z" fill="var(--orange)" opacity={0.16} />
          <circle cx={40} cy={30} r={9} fill="var(--orange)" />
          <circle cx={280} cy={30} r={9} fill="var(--orange)" />
        </g>
      )}
      {look === "character-and-cel-animation" && (
        // Earlier and later drawings showing through, as on an animator's light box.
        <g opacity={0.3} data-a="fade" data-at={0.6}>
          <g transform="rotate(-9 156 170)">
            <Palm x={162} y={78} s={1.25} mode="sketch" />
          </g>
          <g transform="rotate(9 156 170)">
            <Palm x={162} y={78} s={1.25} mode="sketch" />
          </g>
        </g>
      )}
      <g className="pv-sway">
        <Palm x={162} y={78} s={1.25} mode={is3d(look) ? "wire" : "flat"} />
      </g>
      <rect x={30} y={198} width={260} height={4} rx={2} fill={P} opacity={0.3} />
      {[40, 96, 150, 214, 276].map((x, i) => (
        <g key={x} transform={`translate(${x} 200)`}>
          <rect x={-6} y={-6} width={12} height={12} transform="rotate(45)" fill="var(--teal)" data-a="pop" data-at={0.2 + i * 0.15} />
        </g>
      ))}
      <g data-a="move" data-x={236} data-at={1} data-dur={3.4}>
        <path d="M40 180V218" stroke="var(--magenta)" strokeWidth={3} strokeLinecap="round" />
        <path d="M33 176h14l-7 9Z" fill="var(--magenta)" />
      </g>
    </>
  );
}

function Delivery() {
  const bars = Array.from({ length: 22 }, (_, i) => 8 + Math.round(Math.abs(Math.sin(i * 1.7) * 26) + (i % 3) * 5));
  return (
    <>
      {bars.map((h, i) => (
        <rect key={i} className="pv-bar" style={{ animationDelay: `${-i * 0.13}s` }} x={30 + i * 12} y={62 - h / 2} width={6} height={h} rx={3} fill="var(--teal)" data-a="fade" data-at={0.1 + i * 0.04} />
      ))}
      {[
        { x: 82, w: 108, h: 62 },
        { x: 190, w: 62, h: 62 },
        { x: 262, w: 40, h: 72 },
      ].map((s, i) => (
        <g key={s.x} transform={`translate(${s.x} 162)`}>
          <g data-a="pop" data-at={1.4 + i * 0.35}>
            <rect x={-s.w / 2} y={-s.h / 2} width={s.w} height={s.h} rx={6} fill="none" stroke={P} strokeWidth={2} />
            <Palm x={2} y={-8} s={0.36} mode="flat" />
          </g>
        </g>
      ))}
    </>
  );
}

const DRAWINGS = { brief: Brief, script: Script, storyboard: Storyboard, assets: Assets, animation: Animation, delivery: Delivery };

export function ProcessVisual({ step, look }: { step: ProcessStep["key"]; look: ProcessLook }) {
  const Drawing: (props: { look: ProcessLook }) => React.ReactNode = DRAWINGS[step];
  return (
    <svg data-pv={step} viewBox="0 0 320 240" className="block w-full rounded-2xl bg-ink" aria-hidden="true" focusable="false">
      <Drawing look={look} />
    </svg>
  );
}
