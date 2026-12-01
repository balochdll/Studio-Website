/**
 * Geometry for the palm burst from the Keach Studio logo.
 * Angles are degrees, counter-clockwise from the +x axis, with y pointing up.
 * Lengths are relative: the longest frond is 1.
 */
export const FROND_COLORS = [
  "teal",
  "jade",
  "orange",
  "olive",
  "coral",
  "magenta",
  "blue",
  "lime",
  "sky",
  "green",
] as const;

export type FrondColor = (typeof FROND_COLORS)[number];

export type Frond = {
  angle: number;
  length: number;
  /** Sideways bend of the blade as a fraction of its length. Positive bends left of travel. */
  curl: number;
  /** Widest point of the blade as a fraction of its length. */
  width: number;
  color: FrondColor;
};

export const FROND_HEX: Record<FrondColor, string> = {
  teal: "#12b0b3",
  jade: "#21b89b",
  orange: "#ff6f2c",
  olive: "#c6c916",
  coral: "#ff5547",
  magenta: "#d2367c",
  blue: "#2b8fcb",
  lime: "#8ccb2a",
  sky: "#2e9cc4",
  green: "#3db54a",
};

// Read from the logo: tips measured from the point where the fronds meet.
const LOGO_FRONDS: readonly Frond[] = [
  { angle: 158, length: 0.9, curl: -0.16, width: 0.2, color: "blue" },
  { angle: 128, length: 0.96, curl: -0.14, width: 0.22, color: "teal" },
  { angle: 72, length: 0.9, curl: 0.12, width: 0.2, color: "jade" },
  { angle: 42, length: 1, curl: 0.12, width: 0.2, color: "orange" },
  { angle: 50, length: 0.7, curl: 0.16, width: 0.2, color: "olive" },
  { angle: 14, length: 0.78, curl: 0.16, width: 0.2, color: "coral" },
  { angle: 4, length: 0.94, curl: 0.2, width: 0.17, color: "magenta" },
  { angle: 196, length: 0.8, curl: -0.2, width: 0.2, color: "lime" },
  { angle: -36, length: 0.7, curl: 0.18, width: 0.2, color: "sky" },
  { angle: -76, length: 0.6, curl: -0.14, width: 0.2, color: "green" },
];

export function buildFronds(count: number = LOGO_FRONDS.length): Frond[] {
  const n = Math.max(0, Math.min(LOGO_FRONDS.length, Math.floor(Number.isFinite(count) ? count : 0)));
  return LOGO_FRONDS.slice(0, n).map((f) => ({ ...f }));
}

type Point = [number, number];

function centre(f: Frond, t: number): Point {
  const a = (f.angle * Math.PI) / 180;
  const tx = Math.cos(a) * f.length;
  const ty = Math.sin(a) * f.length;
  // Control point: midpoint pushed sideways by the curl.
  const cx = tx / 2 - Math.sin(a) * f.curl * f.length;
  const cy = ty / 2 + Math.cos(a) * f.curl * f.length;
  const u = 1 - t;
  return [2 * u * t * cx + t * t * tx, 2 * u * t * cy + t * t * ty];
}

/** Centre line of a frond: `segments + 1` points from the origin to the tip. */
export function frondPath(f: Frond, segments: number): Point[] {
  const n = Math.max(1, Math.floor(segments));
  const pts: Point[] = [];
  for (let i = 0; i <= n; i++) pts.push(i === 0 ? [0, 0] : centre(f, i / n));
  return pts;
}

/** Blade width profile: pointed at both ends, fullest a little before the middle. */
function profile(t: number): number {
  return Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.9);
}

/** Closed outline of the blade: up one edge to the tip and back down the other. */
export function frondOutline(f: Frond, segments: number): Point[] {
  const mid = frondPath(f, segments);
  const n = mid.length - 1;
  const left: Point[] = [];
  const right: Point[] = [];
  for (let i = 0; i <= n; i++) {
    const [x, y] = mid[i];
    const [ax, ay] = mid[Math.max(0, i - 1)];
    const [bx, by] = mid[Math.min(n, i + 1)];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const nx = -(by - ay) / len;
    const ny = (bx - ax) / len;
    const w = (f.width * f.length * profile(i / n)) / 2;
    left.push([x + nx * w, y + ny * w]);
    right.push([x - nx * w, y - ny * w]);
  }
  return [...left, ...right.reverse()];
}

/** SVG path data for a frond outline, with y flipped for screen space. */
export function frondSvgPath(f: Frond, scale: number, segments = 14): string {
  return (
    frondOutline(f, segments)
      .map(([x, y], i) => `${i === 0 ? "M" : "L"}${(x * scale).toFixed(1)} ${(-y * scale).toFixed(1)}`)
      .join(" ") + " Z"
  );
}
