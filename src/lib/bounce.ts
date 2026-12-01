/**
 * The bouncing ball: the first exercise an animator draws. One arc, drawn as
 * twelve frames: eleven in the air, then the landing.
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
  const airborne = FRAME_COUNT - 1;
  for (let i = 0; i < FRAME_COUNT; i++) {
    const x = LEFT + (RIGHT - LEFT) * ((i + 0.5) / FRAME_COUNT);
    if (i === airborne) {
      // The landing: squashed flat and wide, sitting on the ground. The loop then starts
      // again with the ball just leaving the ground, so its height never jumps.
      const scaleY = 0.68;
      frames.push({ x, y: GROUND - RADIUS * scaleY, radius: RADIUS, scaleX: 1 / scaleY, scaleY, contact: true });
      continue;
    }
    // A parabola: up from the ground, over the peak, and back down.
    const u = 2 * ((i + 0.5) / airborne) - 1; // -1 to 1 across the arc
    const y = PEAK + (rest - PEAK) * u * u;
    // The ball is fastest near the ground, where it is moving mostly up or down,
    // so it is stretched vertically there and round at the top.
    const scaleY = 1 + 0.32 * u * u;
    frames.push({ x, y, radius: RADIUS, scaleX: 1 / scaleY, scaleY, contact: false });
  }
  return frames;
}
