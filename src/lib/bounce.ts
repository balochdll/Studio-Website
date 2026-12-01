/**
 * The bouncing ball: the first exercise an animator draws. One arc, drawn as
 * twelve frames, with squash on contact and stretch at speed.
 * Coordinates suit an SVG viewBox of 0 0 600 300, with y running down.
 */
export const FRAME_COUNT = 12;
export const GROUND = 250;
const RADIUS = 30;
const PEAK = 70; // y of the ball's centre at the top of the arc
const LEFT = 60;
const RIGHT = 540;

export type BounceFrame = {
  x: number;
  y: number;
  radius: number;
  scaleX: number;
  scaleY: number;
  /** True on the one frame where the ball is on the ground. */
  contact: boolean;
};

export function bounceFrames(): BounceFrame[] {
  const frames: BounceFrame[] = [];
  const rest = GROUND - RADIUS; // centre height when a round ball touches the ground
  for (let i = 0; i < FRAME_COUNT; i++) {
    const t = i / FRAME_COUNT; // 0 is the contact frame; the arc follows
    const x = LEFT + (RIGHT - LEFT) * ((i + 0.5) / FRAME_COUNT);
    if (i === 0) {
      const scaleY = 0.68;
      frames.push({ x, y: GROUND - RADIUS * scaleY, radius: RADIUS, scaleX: 1 / scaleY, scaleY, contact: true });
      continue;
    }
    // A parabola from the ground, up to the peak, and back down.
    const u = 2 * t - 1; // -1 to 1 across the arc
    const y = PEAK + (rest - PEAK) * u * u;
    // Speed is greatest near the ground: stretch along the direction of travel there.
    const speed = Math.abs(u);
    const scaleY = Math.min(1 + 0.32 * speed * speed, (GROUND - y) / RADIUS);
    frames.push({ x, y, radius: RADIUS, scaleX: 1 / scaleY, scaleY, contact: false });
  }
  return frames;
}
