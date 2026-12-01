import { describe, expect, it } from "vitest";
import { bounceFrames, FRAME_COUNT, GROUND } from "@/lib/bounce";

describe("bounceFrames", () => {
  const frames = bounceFrames();

  it("draws a fixed number of frames, the same every time", () => {
    expect(frames).toHaveLength(FRAME_COUNT);
    expect(bounceFrames()).toEqual(frames);
  });

  it("touches the ground exactly once per loop, squashed", () => {
    const touching = frames.filter((f) => f.contact);
    expect(touching).toHaveLength(1);
    expect(touching[0].scaleY).toBeLessThan(0.8);
    expect(touching[0].scaleX).toBeGreaterThan(1.1);
    // The bottom of the squashed ball sits on the ground line.
    expect(touching[0].y + touching[0].radius * touching[0].scaleY).toBeCloseTo(GROUND, 5);
  });

  it("stretches while moving fast and is round at the top of the arc", () => {
    const highest = frames.reduce((a, b) => (b.y < a.y ? b : a));
    expect(highest.scaleY).toBeCloseTo(1, 1);
    const fastest = frames.filter((f) => !f.contact).reduce((a, b) => (b.scaleY > a.scaleY ? b : a));
    expect(fastest.scaleY).toBeGreaterThan(1.1);
    expect(fastest.y).toBeGreaterThan(highest.y);
  });

  it("keeps the ball's volume roughly constant", () => {
    for (const f of frames) expect(f.scaleX * f.scaleY).toBeCloseTo(1, 1);
  });

  it("never draws the ball through the ground", () => {
    for (const f of frames) expect(f.y + f.radius * f.scaleY).toBeLessThanOrEqual(GROUND + 1e-6);
  });

  it("travels left to right across the frame", () => {
    for (let i = 1; i < frames.length; i++) expect(frames[i].x).toBeGreaterThan(frames[i - 1].x);
  });
});
