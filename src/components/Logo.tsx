import { buildFronds, FROND_HEX, frondSvgPath } from "@/lib/fronds";

const TRUNK = "M0 0 C -26 38, -50 104, -52 188 L -37 188 C -39 118, -22 46, 0 0 Z";

/** The palm mark redrawn as vector from the studio's logo. Replace with the official file before launch. */
export function PalmMark({ size = 100, trunk = true, className }: { size?: number; trunk?: boolean; className?: string }) {
  const fronds = buildFronds();
  return (
    <svg
      viewBox={trunk ? "-110 -110 220 305" : "-110 -110 220 220"}
      width={size}
      height={trunk ? size * (305 / 220) : size}
      className={className}
      aria-hidden
    >
      {trunk && <path d={TRUNK} fill="currentColor" />}
      {fronds.map((f, i) => (
        <path key={i} d={frondSvgPath(f, 100)} fill={FROND_HEX[f.color]} />
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-end gap-1 leading-none">
      <PalmMark size={30} />
      <span className="flex flex-col pb-[2px]">
        <span className="text-[1.45rem] font-semibold tracking-[-0.02em]">Keach</span>
        <span className="text-[0.6rem] font-semibold tracking-[0.34em]">STUDIO</span>
      </span>
    </span>
  );
}
