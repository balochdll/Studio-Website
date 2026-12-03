import type { ReactNode } from "react";
import { Palm } from "@/components/home/ProcessVisual";

/**
 * Small looping drawings used beside text across the site. Each is drawn in code, in the
 * same hand as the process drawings: elements marked data-a come in at data-at seconds
 * (see buildLoop in home/Process.tsx). RiseGroups plays them while they are on screen;
 * with motion reduced, or without JavaScript, the finished drawing simply shows.
 */
const P = "var(--paper)";
const C = { teal: "var(--teal)", lime: "var(--lime)", orange: "var(--orange)", magenta: "var(--magenta)", blue: "var(--blue)", jade: "var(--jade)" };
const S = { fill: "none", stroke: P, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const draw = (d: string, at: number, color: string = P, w = 2, dur?: number) => (
  <path key={d + at} d={d} {...S} stroke={color} strokeWidth={w} pathLength={1} data-a="draw" data-at={at} data-dur={dur} />
);
const pop = (x: number, y: number, at: number, children: ReactNode, key?: string | number) => (
  <g key={key ?? `${x}-${y}-${at}`} transform={`translate(${x} ${y})`}>
    <g data-a="pop" data-at={at}>
      {children}
    </g>
  </g>
);
const bar = (x: number, y: number, w: number, at: number, color: string = P, h = 5) => (
  <rect key={`${x}-${y}-${at}`} x={x} y={y} width={w} height={h} rx={h / 2} fill={color} data-a="grow" data-at={at} />
);
/** A bar that grows upward from a baseline. */
const column = (x: number, base: number, w: number, h: number, at: number, color: string) => (
  <g key={`${x}-${at}`} transform={`translate(${x} ${base}) rotate(-90)`}>
    <rect x={0} y={0} width={h} height={w} rx={3} fill={color} data-a="grow" data-at={at} />
  </g>
);
const txt = (x: number, y: number, text: string, at?: number, size = 12, color: string = P) => (
  <text key={`${x}-${y}-${text}`} x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={700} fill={color} {...(at === undefined ? {} : { "data-a": "fade", "data-at": at })}>
    {text}
  </text>
);
const box = (x: number, y: number, w: number, h: number, rx = 8, color: string = P) => <rect key={`${x}-${y}-${w}`} x={x} y={y} width={w} height={h} rx={rx} fill="none" stroke={color} strokeWidth={2} />;
const tick = "M-8 1l5 6 11-13";
const cube = "M0 -44L40 -22V22L0 44L-40 22V-22ZM-40 -22L0 0L40 -22M0 0V44";

type Entry = { w?: number; art: ReactNode };

const ART: Record<string, Entry> = {
  /* ---------- 2D animation ---------- */
  explainer: {
    art: (
      <>
        {box(50, 34, 220, 132)}
        {pop(160, 100, 0.3, <><circle r={26} fill={C.orange} /><path d="M-8 -12L14 0L-8 12Z" fill="var(--ink)" /></>)}
        {bar(50, 186, 220, 0.2, "rgb(255 255 255 / 0.25)")}
        <rect x={50} y={186} width={220} height={5} rx={2.5} fill={C.lime} data-a="grow" data-at={1} data-dur={3} />
        {bar(50, 206, 120, 1.2)}
      </>
    ),
  },
  feature: {
    art: (
      <>
        {box(46, 32, 228, 176, 12)}
        <path d="M46 60H274" stroke={P} strokeWidth={2} />
        {[62, 78, 94].map((x, i) => <circle key={x} cx={x} cy={46} r={4} fill={[C.magenta, C.orange, C.lime][i]} />)}
        {pop(100, 112, 0.4, <rect x={-38} y={-32} width={76} height={64} rx={8} fill={C.teal} />)}
        {bar(154, 86, 100, 0.8)}
        {bar(154, 104, 80, 1)}
        {bar(154, 122, 92, 1.2)}
        {pop(204, 172, 1.8, <><rect x={-50} y={-15} width={100} height={30} rx={15} fill={C.orange} /><path d={tick} transform="scale(0.8)" {...S} stroke="var(--ink)" strokeWidth={3.5} /></>)}
        {pop(248, 190, 2.3, <path d="M0 0L0 22L6 16L11 26L15 24L10 14L18 14Z" fill={P} stroke="var(--ink)" strokeWidth={1.5} />)}
      </>
    ),
  },
  campaign: {
    art: (
      <>
        {pop(112, 104, 0.2, <><rect x={-84} y={-48} width={168} height={96} rx={8} {...S} /><circle cx={-30} r={24} fill={C.magenta} /><rect x={10} y={-16} width={52} height={8} rx={4} fill={P} /><rect x={10} y={4} width={36} height={8} rx={4} fill={P} /></>)}
        <path d="M112 152V206M84 206H140" {...S} />
        {pop(256, 120, 1, <><rect x={-36} y={-66} width={72} height={132} rx={12} {...S} /><circle cy={-18} r={20} fill={C.magenta} /><rect x={-22} y={18} width={44} height={8} rx={4} fill={P} /><rect x={-22} y={34} width={30} height={8} rx={4} fill={P} /></>)}
        {draw("M204 104H214", 1.6, C.lime, 3)}
      </>
    ),
  },
  training: {
    art: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 58})`}>
            {box(58, 40, 36, 36, 8)}
            <g transform="translate(76 58)">{draw(tick, 0.5 + i * 0.9, C.lime, 4)}</g>
            {bar(112, 48, [140, 120, 150][i], 0.2 + i * 0.9)}
            {bar(112, 64, [96, 132, 84][i], 0.35 + i * 0.9, "rgb(255 255 255 / 0.45)")}
          </g>
        ))}
      </>
    ),
  },
  /* ---------- 3D animation ---------- */
  object: {
    art: (
      <>
        <g transform="translate(160 118) scale(1.6)">
          <path d="M0 -44L40 -22L0 0L-40 -22Z" fill={C.teal} data-a="fade" data-at={1.6} />
          <path d="M-40 -22L0 0V44L-40 22Z" fill={C.blue} data-a="fade" data-at={1.9} />
          <path d="M40 -22L0 0V44L40 22Z" fill={C.jade} data-a="fade" data-at={2.2} />
          {draw(cube, 0.2, P, 1.6, 1.2)}
        </g>
        <ellipse cx={160} cy={206} rx={86} ry={10} fill="rgb(255 255 255 / 0.12)" />
      </>
    ),
  },
  mechanism: {
    art: (
      <>
        <g transform="translate(122 126)">
          <g className="pv-spin">
            <circle r={50} fill="none" stroke={C.orange} strokeWidth={14} strokeDasharray="13.1 13.1" />
            <circle r={40} fill="none" stroke={C.orange} strokeWidth={6} />
            <path d="M-40 0H40M0 -40V40" stroke={C.orange} strokeWidth={5} />
          </g>
          <circle r={9} fill={P} />
        </g>
        <g transform="translate(216 86)">
          <g className="pv-spin pv-reverse">
            <circle r={30} fill="none" stroke={C.teal} strokeWidth={12} strokeDasharray="11.8 11.8" />
            <circle r={22} fill="none" stroke={C.teal} strokeWidth={5} />
            <path d="M-22 0H22M0 -22V22" stroke={C.teal} strokeWidth={4} />
          </g>
          <circle r={6} fill={P} />
        </g>
        {draw("M40 206H280", 0.2)}
      </>
    ),
  },
  environment: {
    art: (
      <>
        {pop(248, 62, 0.2, <circle r={20} fill={C.orange} />)}
        {draw("M30 196H290", 0.2)}
        {draw("M56 196V110H104V196M68 126H92M68 144H92M68 162H92", 0.6)}
        {draw("M120 196V70H168V196M132 88H156M132 108H156M132 128H156M132 148H156", 1)}
        {draw("M190 196V136A26 12 0 0 1 242 136V196M190 136A26 12 0 0 0 242 136", 1.4, C.teal)}
        {draw("M256 196V160H282V196", 1.8)}
        <Palm x={36} y={150} s={0.5} mode="flat" at={2.2} step={0.06} />
      </>
    ),
  },
  rig: {
    art: (
      <>
        {draw("M160 76V140M160 92L118 120M160 92L204 70M160 140L134 196M160 140L190 196", 0.2, P, 3, 1)}
        {pop(160, 54, 0.2, <circle r={22} fill="none" stroke={P} strokeWidth={3} />)}
        {[[160, 92], [118, 120], [204, 70], [160, 140], [134, 196], [190, 196]].map(([x, y], i) => pop(x, y, 1.2 + i * 0.15, <circle r={7} fill={[C.magenta, C.lime, C.lime, C.magenta, C.teal, C.teal][i]} />, i))}
        <g className="pv-sway" style={{ transformOrigin: "204px 70px" }}>{draw("M204 70L236 44", 2.2, C.orange, 3)}</g>
      </>
    ),
  },
  /* ---------- Motion graphics ---------- */
  titles: {
    art: (
      <>
        {pop(138, 108, 0.2, <text textAnchor="middle" y={34} fontSize={112} fontWeight={800} fill={P}>Aa</text>)}
        {bar(62, 164, 196, 0.8, C.magenta, 10)}
        {bar(62, 188, 120, 1.2)}
        {pop(252, 70, 1.6, <circle r={22} fill={C.lime} />)}
        {pop(252, 70, 2, <circle r={9} fill="var(--ink)" />)}
      </>
    ),
  },
  interface: {
    art: (
      <>
        {box(40, 34, 240, 172, 12)}
        <path d="M108 34V206" stroke={P} strokeWidth={2} />
        {[58, 82, 106].map((y, i) => bar(56, y, 36, 0.2 + i * 0.15, i === 1 ? C.teal : P, 8))}
        {bar(126, 58, 110, 0.7)}
        {pop(160, 110, 1, <rect x={-34} y={-22} width={68} height={44} rx={8} fill={C.blue} />)}
        {pop(236, 110, 1.2, <rect x={-28} y={-22} width={56} height={44} rx={8} fill={C.magenta} />)}
        <rect x={126} y={156} width={52} height={26} rx={13} fill="rgb(255 255 255 / 0.25)" />
        <rect x={126} y={156} width={52} height={26} rx={13} fill={C.lime} data-a="fade" data-at={2.4} />
        <circle cx={139} cy={169} r={9} fill={P} data-a="move" data-at={2.2} data-x={26} data-dur={0.4} />
      </>
    ),
  },
  charts: {
    art: (
      <>
        {draw("M52 40V198H280", 0.1)}
        {[0, 1, 2, 3, 4].map((i) => column(74 + i * 40, 196, 26, [50, 84, 66, 118, 144][i], 0.5 + i * 0.3, [C.teal, C.blue, C.jade, C.orange, C.magenta][i]))}
        {draw("M70 150L112 112L150 128L192 76L246 44", 2.4, P, 3, 1)}
        {pop(246, 44, 3.3, <circle r={8} fill={C.lime} />)}
      </>
    ),
  },
  cutdowns: {
    art: (
      <>
        {box(40, 34, 240, 62, 8)}
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={76 + i * 56} cy={65} r={14} fill={[C.orange, C.magenta, C.teal, C.lime][i]} />)}
        {draw("M124 24V106M196 24V106", 0.4, C.lime, 2.5)}
        {draw("M88 108V132M160 108V132M232 108V132", 1, P, 2)}
        {pop(88, 174, 1.5, <><rect x={-40} y={-24} width={80} height={48} rx={6} {...S} /><circle r={12} fill={C.orange} /></>)}
        {pop(160, 174, 1.8, <><rect x={-28} y={-28} width={56} height={56} rx={6} {...S} /><circle r={12} fill={C.magenta} /></>)}
        {pop(232, 174, 2.1, <><rect x={-20} y={-34} width={40} height={68} rx={6} {...S} /><circle r={12} fill={C.teal} /></>)}
      </>
    ),
  },
  /* ---------- Character and cel ---------- */
  mascot: {
    art: (
      <g className="pv-sway" style={{ transformOrigin: "160px 210px" }}>
        <circle cx={160} cy={112} r={66} fill={C.orange} data-a="fade" data-at={2.2} />
        {draw("M160 46A66 66 0 1 1 159.9 46", 0.2, P, 3, 1)}
        {draw("M112 62L96 30L132 50M208 62L224 30L188 50", 0.9, P, 3)}
        {pop(136, 100, 1.4, <circle r={9} fill={P} />)}
        {pop(184, 100, 1.5, <circle r={9} fill={P} />)}
        {draw("M132 132Q160 160 188 132", 1.8, P, 4)}
        {draw("M160 178V214", 0.6, P, 3)}
      </g>
    ),
  },
  handdrawn: {
    art: (
      <>
        {draw("M40 170C70 90 100 210 130 130S190 60 214 118", 0.2, C.lime, 4, 2.2)}
        {draw("M232 36L242 62L270 64L248 82L256 110L232 94L208 110L216 82L194 64L222 62Z", 2, C.magenta, 3, 1)}
        <g transform="translate(214 118) rotate(40)" data-a="fade" data-at={0.2}>
          <path d="M0 0L10 -8H70V8H10Z" fill={C.orange} stroke={P} strokeWidth={2} strokeLinejoin="round" />
          <path d="M0 0L10 -8V8Z" fill={P} />
        </g>
        {pop(70, 60, 3, <path d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill={P} />)}
      </>
    ),
  },
  sequence: {
    art: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${32 + i * 88} 60)`}>
            <rect width={80} height={96} rx={6} fill={i === 1 ? "none" : "rgb(255 255 255 / 0.14)"} stroke={i === 1 ? C.magenta : P} strokeWidth={i === 1 ? 3 : 2} />
          </g>
        ))}
        <Palm x={162} y={96} s={0.6} mode="cel" at={0.6} step={0.08} />
        <rect x={32} y={182} width={256} height={6} rx={3} fill="rgb(255 255 255 / 0.25)" />
        <rect x={120} y={182} width={80} height={6} rx={3} fill={C.magenta} data-a="grow" data-at={0.4} data-dur={2.4} />
        {txt(60, 208, "film", undefined, 11)}
        {txt(160, 208, "drawn", 0.4, 11)}
        {txt(260, 208, "film", undefined, 11)}
      </>
    ),
  },
  boards: {
    art: (
      <>
        {[0, 1, 2, 3].map((i) => {
          const x = 48 + (i % 2) * 120;
          const y = 30 + Math.floor(i / 2) * 84;
          return (
            <g key={i}>
              {pop(x + 52, y + 36, 0.1 + i * 0.15, <rect x={-52} y={-36} width={104} height={72} rx={6} {...S} />)}
              <g transform={`translate(${x} ${y})`}>{draw(["M12 56H92M30 56l14-24 14 24M62 56V34h18v22", "M10 50Q52 8 94 50M38 38a8 8 0 1 0 .1 0", "M14 60H90M52 60V16M32 30h40", "M16 22h72v32H16ZM30 38h44"][i], 0.9 + i * 0.4, P, 1.8)}</g>
            </g>
          );
        })}
        <rect x={48} y={206} width={224} height={5} rx={2.5} fill="rgb(255 255 255 / 0.25)" />
        <rect x={48} y={206} width={224} height={5} rx={2.5} fill={C.magenta} data-a="grow" data-at={2.6} data-dur={1.6} />
      </>
    ),
  },
  /* ---------- Product animation ---------- */
  exploded: {
    art: (
      <>
        <path d="M160 24V216" stroke={P} strokeWidth={1.5} strokeDasharray="5 6" opacity={0.6} />
        {[0, 1, 2, 3].map((i) =>
          pop(160, 58 + i * 42, 0.3 + i * 0.4, <path d="M0 -18L78 0L0 18L-78 0Z" fill={[C.lime, C.teal, C.orange, C.magenta][i]} stroke="var(--ink)" strokeWidth={2} />, i),
        )}
        {draw("M246 58H276M246 142H276", 2.2, P, 1.5)}
        {pop(284, 58, 2.5, <circle r={5} fill={P} />)}
        {pop(284, 142, 2.7, <circle r={5} fill={P} />)}
      </>
    ),
  },
  cutaway: {
    art: (
      <>
        <g transform="translate(160 120)">
          <path d="M0 0L84 0A84 84 0 0 0 0 -84Z" fill={C.blue} data-a="fade" data-at={1.4} />
          <path d="M0 0L56 0A56 56 0 0 0 0 -56Z" fill={C.orange} data-a="fade" data-at={1.8} />
          <path d="M0 0L28 0A28 28 0 0 0 0 -28Z" fill={C.lime} data-a="fade" data-at={2.2} />
          {draw("M0 -84A84 84 0 1 0 84 0", 0.2, P, 4, 1.1)}
          {draw("M0 -84V0H84", 1.1, P, 2)}
        </g>
        {draw("M206 70L262 40", 2.6, P, 1.5)}
        {pop(268, 37, 2.9, <circle r={5} fill={P} />)}
      </>
    ),
  },
  assembly: {
    art: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {pop(64 + i * 96, 60, 0.2 + i * 0.9, <><circle r={20} fill={[C.lime, C.orange, C.magenta][i]} /><text textAnchor="middle" y={6} fontSize={18} fontWeight={800} fill="var(--ink)">{i + 1}</text></>)}
            {i < 2 && draw(`M${92 + i * 96} 60H${132 + i * 96}`, 0.6 + i * 0.9, P, 2)}
          </g>
        ))}
        {pop(64, 152, 0.5, <rect x={-30} y={-22} width={60} height={44} rx={6} {...S} />)}
        {pop(160, 152, 1.4, <><rect x={-30} y={-22} width={60} height={44} rx={6} {...S} /><rect x={-14} y={-36} width={28} height={14} rx={3} fill={C.orange} /></>)}
        {pop(256, 152, 2.3, <><rect x={-30} y={-22} width={60} height={44} rx={6} fill={C.teal} stroke={P} strokeWidth={2} /><rect x={-14} y={-36} width={28} height={14} rx={3} fill={C.orange} /><path d={tick} {...S} stroke="var(--ink)" strokeWidth={4} /></>)}
      </>
    ),
  },
  launch: {
    art: (
      <>
        <path d="M60 20L128 196H192Z" fill={C.orange} opacity={0.3} data-a="fade" data-at={0.2} />
        <path d="M260 20L128 196H192Z" fill={C.orange} opacity={0.3} data-a="fade" data-at={0.5} />
        <ellipse cx={160} cy={200} rx={70} ry={12} fill="rgb(255 255 255 / 0.2)" />
        {pop(160, 138, 0.9, <><rect x={-26} y={-50} width={52} height={100} rx={12} fill={C.lime} /><rect x={-12} y={-66} width={24} height={18} rx={4} fill={P} /><rect x={-16} y={-14} width={32} height={8} rx={4} fill="var(--ink)" /></>)}
        {[[92, 84], [232, 104], [214, 54]].map(([x, y], i) => pop(x, y, 1.6 + i * 0.3, <path d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" fill={P} />, i))}
      </>
    ),
  },
  /* ---------- Beside the "In brief" statement: what each kind of animation is ---------- */
  "2d-animation": {
    art: (
      <>
        {pop(238, 64, 0.2, <circle r={26} fill={C.orange} />)}
        <path d="M20 200Q90 140 170 190T300 176V240H20Z" fill={C.jade} data-a="fade" data-at={0.5} />
        <path d="M20 214Q120 176 210 208T300 200V240H20Z" fill={C.teal} data-a="fade" data-at={0.8} />
        <Palm x={118} y={104} s={1.25} mode="flat" at={1.1} step={0.1} />
        {pop(238, 150, 2.2, <><rect x={-44} y={-26} width={88} height={52} rx={10} fill={P} /><rect x={-30} y={-12} width={40} height={7} rx={3.5} fill="var(--ink)" /><rect x={-30} y={4} width={58} height={7} rx={3.5} fill={C.magenta} /></>)}
      </>
    ),
  },
  "3d-animation": {
    art: (
      <>
        <ellipse cx={160} cy={198} rx={110} ry={20} fill="none" stroke={C.blue} strokeWidth={1.5} strokeDasharray="5 6" />
        <Palm x={160} y={104} s={1.3} mode="wire" at={0.3} step={0.14} />
        <g transform="translate(52 56)">
          {draw("M0 0V-30", 2.4, C.lime, 2.5)}
          {draw("M0 0L26 14", 2.6, C.magenta, 2.5)}
          {draw("M0 0L-24 14", 2.8, C.blue, 2.5)}
        </g>
        {pop(264, 196, 3, <circle r={7} fill={C.orange} />)}
      </>
    ),
  },
  "motion-graphics": {
    art: (
      <>
        {pop(100, 86, 0.2, <text textAnchor="middle" y={26} fontSize={84} fontWeight={800} fill={P}>Aa</text>)}
        {bar(40, 128, 128, 0.7, C.magenta, 9)}
        {[0, 1, 2, 3].map((i) => column(196 + i * 26, 132, 18, [34, 58, 46, 84][i], 1 + i * 0.25, [C.teal, C.blue, C.lime, C.orange][i]))}
        {draw("M40 190Q110 150 160 190T280 190", 2, P, 2, 1)}
        <circle cx={40} cy={190} r={9} fill={C.lime} data-a="move" data-at={2.2} data-x={240} data-dur={2} />
      </>
    ),
  },
  "character-and-cel-animation": {
    art: (
      <>
        {[2, 1, 0].map((i) => (
          <rect key={i} x={70 + i * 14} y={30 + i * 12} width={170} height={150} rx={8} fill="var(--ink)" stroke={P} strokeWidth={2} opacity={i ? 0.45 : 1} />
        ))}
        <Palm x={156} y={88} s={1.05} mode="cel" at={0.4} step={0.14} />
        {txt(160, 218, "12 drawings = 1 second", 2.8, 13)}
      </>
    ),
  },
  "product-animation": {
    art: (
      <>
        <path d="M130 20V224" stroke={P} strokeWidth={1.5} strokeDasharray="5 6" opacity={0.6} />
        {[0, 1, 2, 3].map((i) =>
          pop(130, 52 + i * 46, 0.3 + i * 0.4, <path d="M0 -20L86 0L0 20L-86 0Z" fill={[C.lime, C.teal, C.orange, C.magenta][i]} stroke="var(--ink)" strokeWidth={2} />, i),
        )}
        {[0, 2, 3].map((i, n) => (
          <g key={i}>
            {draw(`M222 ${52 + i * 46}H250`, 2.2 + n * 0.3, P, 1.5)}
            {bar(256, 49 + i * 46, [44, 34, 40][n], 2.4 + n * 0.3)}
          </g>
        ))}
      </>
    ),
  },
  "explainer-videos": {
    art: (
      <>
        {pop(80, 84, 0.2, <><path d="M-52 -40H52V20H-10L-30 42V20H-52Z" {...S} /><rect x={-36} y={-24} width={72} height={6} rx={3} fill={P} /><rect x={-36} y={-8} width={52} height={6} rx={3} fill={P} /></>)}
        {draw("M140 110Q160 96 178 118", 0.9, C.lime, 3)}
        {pop(232, 138, 1.3, <><rect x={-64} y={-44} width={128} height={88} rx={8} {...S} /><circle r={22} fill={C.orange} /><path d="M-7 -10L12 0L-7 10Z" fill="var(--ink)" /></>)}
        <rect x={168} y={196} width={128} height={5} rx={2.5} fill="rgb(255 255 255 / 0.25)" />
        <rect x={168} y={196} width={128} height={5} rx={2.5} fill={C.lime} data-a="grow" data-at={1.8} data-dur={2.4} />
      </>
    ),
  },
  "agency-partners": {
    art: (
      <>
        {[0, 1, 2].map((i) => pop(64, 56 + i * 64, 0.2 + i * 0.2, <><rect x={-36} y={-24} width={72} height={48} rx={5} {...S} strokeWidth={1.6} /><path d={["M-22 12L-6 -8L8 12", "M-20 6Q0 -18 20 6", "M-18 -8H18V10H-18Z"][i]} {...S} strokeWidth={1.4} /></>, i))}
        {draw("M116 120H164M152 108L164 120L152 132", 1, C.lime, 3)}
        {pop(232, 120, 1.5, <rect x={-60} y={-56} width={120} height={112} rx={10} {...S} />)}
        <Palm x={234} y={100} s={0.8} mode="flat" at={1.9} step={0.08} />
      </>
    ),
  },
  "industrial-3d-animation": {
    art: (
      <>
        {draw("M20 96H100M20 144H100M220 96H300M220 144H300", 0.2, P, 2.5)}
        <circle cx={160} cy={120} r={66} fill="none" stroke={P} strokeWidth={3} />
        <path d="M160 120L226 120A66 66 0 0 0 160 54Z" fill={C.blue} data-a="fade" data-at={0.8} />
        <g transform="translate(160 120)">
          <g className="pv-spin">
            {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 0Q22 -14 44 0" transform={`rotate(${a})`} fill="none" stroke={C.orange} strokeWidth={6} strokeLinecap="round" />)}
          </g>
          <circle r={10} fill={P} />
        </g>
        {[0, 1, 2].map((i) => <rect key={i} x={24} y={117} width={16} height={6} rx={3} fill={C.lime} data-a="move" data-at={0.4 + i * 0.7} data-x={62} data-dur={1.4} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={226} y={117} width={16} height={6} rx={3} fill={C.lime} data-a="move" data-at={1.2 + i * 0.7} data-x={60} data-dur={1.4} />)}
      </>
    ),
  },
  "legal-animation": {
    art: (
      <>
        <path d="M20 70H200M20 150H200" stroke={P} strokeWidth={2} />
        <path d="M20 110H200" stroke={P} strokeWidth={1.5} strokeDasharray="12 10" opacity={0.6} />
        {pop(64, 130, 0.3, <><rect x={-24} y={-13} width={48} height={26} rx={6} fill={C.teal} /><text textAnchor="middle" y={5} fontSize={13} fontWeight={800} fill="var(--ink)">A</text></>)}
        {pop(156, 130, 0.6, <><rect x={-24} y={-13} width={48} height={26} rx={6} fill={C.orange} /><text textAnchor="middle" y={5} fontSize={13} fontWeight={800} fill="var(--ink)">B</text></>)}
        {draw("M88 178H132M88 172V184M132 172V184", 1.2, C.lime, 2)}
        {txt(110, 202, "from the record", 1.6, 10)}
        {box(222, 44, 78, 140, 8)}
        {bar(234, 60, 40, 2, C.lime)}
        {[80, 98, 116, 134, 152].map((y, i) => bar(234, y, [54, 46, 52, 38, 50][i], 2.3 + i * 0.2))}
        {txt(261, 204, "source list", 3.4, 10)}
      </>
    ),
  },
  /* ---------- Beside any "Questions" heading (see QuestionsArt) ---------- */
  questions: {
    art: (
      <>
        {pop(104, 84, 0.2, <><path d="M-70 -52H70V32H-22L-46 58V32H-70Z" fill={C.orange} /><text textAnchor="middle" y={12} fontSize={64} fontWeight={800} fill="var(--ink)">?</text></>)}
        {pop(214, 152, 1.6, <path d="M-78 -50H78V34H46L22 60V34H-78Z" {...S} fill="var(--ink)" strokeWidth={2.5} />)}
        {bar(152, 122, 96, 2)}
        {bar(152, 142, 124, 2.25)}
        {bar(152, 162, 78, 2.5)}
        {pop(274, 100, 3, <><circle r={20} fill={C.lime} /><path d={tick} {...S} stroke="var(--ink)" strokeWidth={4} /></>)}
        {pop(238, 44, 0.7, <text textAnchor="middle" y={10} fontSize={30} fontWeight={800} fill={C.teal}>?</text>)}
        {pop(46, 178, 0.9, <text textAnchor="middle" y={10} fontSize={24} fontWeight={800} fill={C.magenta}>?</text>)}
      </>
    ),
  },
  /* ---------- Journal: 2D or 3D ---------- */
  "compare-2d-3d": {
    w: 640,
    art: (
      <>
        <path d="M320 20V220" stroke={P} strokeWidth={1.5} strokeDasharray="5 6" opacity={0.6} />
        <path d="M30 196Q110 150 180 188T300 180V224H30Z" fill={C.teal} data-a="fade" data-at={0.3} />
        {pop(250, 62, 0.2, <circle r={22} fill={C.orange} />)}
        <Palm x={150} y={96} s={1.2} mode="flat" at={0.6} step={0.1} />
        {txt(62, 46, "2D", 0.2, 26)}
        {txt(92, 214, "drawn flat, designed", 1.8, 11, "var(--ink)")}
        <ellipse cx={480} cy={196} rx={110} ry={18} fill="none" stroke={C.blue} strokeWidth={1.5} strokeDasharray="5 6" />
        <Palm x={480} y={96} s={1.2} mode="wire" at={1.2} step={0.14} />
        <g transform="translate(580 62)">
          {draw("M0 0V-28", 3, C.lime, 2.5)}
          {draw("M0 0L24 13", 3.2, C.magenta, 2.5)}
          {draw("M0 0L-22 13", 3.4, C.blue, 2.5)}
        </g>
        {txt(382, 46, "3D", 1.2, 26)}
        {txt(480, 232, "built as a model, lit, turned", 3.4, 11)}
      </>
    ),
  },
  idea: {
    art: (
      <>
        {draw("M92 80L150 120M92 168L150 128M190 124H232", 0.9, P, 2)}
        {pop(72, 70, 0.2, <><circle r={26} fill={C.lime} /><text textAnchor="middle" y={8} fontSize={24} fontWeight={800} fill="var(--ink)">$</text></>)}
        {pop(72, 178, 0.4, <><circle r={26} fill={C.teal} />{[-10, 0, 10].map((x, i) => <rect key={x} x={x - 3} y={8 - [12, 22, 16][i]} width={6} height={[12, 22, 16][i]} fill="var(--ink)" />)}</>)}
        {pop(170, 124, 1.3, <rect x={-20} y={-20} width={40} height={40} rx={8} fill={C.magenta} />)}
        {pop(262, 124, 1.9, <><circle r={30} fill={C.orange} /><path d={tick} transform="scale(1.3)" {...S} stroke="var(--ink)" strokeWidth={3.5} /></>)}
      </>
    ),
  },
  "three-questions": {
    art: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 62})`}>
            {pop(66, 58, 0.2 + i * 0.9, <><circle r={22} fill={[C.blue, C.orange, C.magenta][i]} /><text textAnchor="middle" y={9} fontSize={26} fontWeight={800} fill="var(--ink)">?</text></>)}
            {bar(104, 48, [130, 150, 116][i], 0.4 + i * 0.9)}
            {bar(104, 64, [90, 70, 100][i], 0.5 + i * 0.9, "rgb(255 255 255 / 0.45)")}
            {pop(270, 58, 0.8 + i * 0.9, <text textAnchor="middle" y={7} fontSize={18} fontWeight={800} fill={C.lime}>{["3D", "3D", "2D"][i]}</text>)}
          </g>
        ))}
      </>
    ),
  },
  mix: {
    art: (
      <>
        <g transform="translate(128 124) scale(1.5)">
          <path d="M0 -44L40 -22L0 0L-40 -22Z" fill={C.teal} />
          <path d="M-40 -22L0 0V44L-40 22Z" fill={C.blue} />
          <path d="M40 -22L0 0V44L40 22Z" fill={C.jade} />
        </g>
        {draw("M170 80L214 52", 0.5, P, 1.5)}
        {pop(256, 46, 0.9, <><rect x={-40} y={-16} width={80} height={32} rx={16} fill={C.orange} /><rect x={-24} y={-3} width={48} height={6} rx={3} fill="var(--ink)" /></>)}
        {draw("M176 160L218 176", 1.4, P, 1.5)}
        {pop(258, 182, 1.8, <><rect x={-38} y={-16} width={76} height={32} rx={16} fill={C.lime} /><rect x={-22} y={-3} width={44} height={6} rx={3} fill="var(--ink)" /></>)}
        {draw("M52 206H204", 2.3, C.magenta, 3)}
      </>
    ),
  },
};

export type DrawingName = keyof typeof ART;

export function Drawing({ name, className = "" }: { name: string; className?: string }) {
  const entry = ART[name];
  if (!entry) return null;
  return (
    <svg data-loop={name} viewBox={`0 0 ${entry.w ?? 320} 240`} className={`block w-full rounded-2xl bg-ink ${className}`} aria-hidden="true" focusable="false">
      {entry.art}
    </svg>
  );
}
