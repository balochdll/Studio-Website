import { describe, expect, it } from "vitest";
import { buildFronds, frondOutline, frondPath, FROND_COLORS } from "@/lib/fronds";

describe("buildFronds", () => {
  it("returns the ten fronds of the logo by default", () => {
    expect(buildFronds()).toHaveLength(10);
  });
  it("is deterministic", () => {
    expect(buildFronds()).toEqual(buildFronds());
  });
  it("returns fresh objects so callers cannot mutate the source", () => {
    const a = buildFronds();
    a[0].length = 99;
    expect(buildFronds()[0].length).not.toBe(99);
  });
  it("keeps every frond inside the logo's fan", () => {
    for (const f of buildFronds()) {
      expect(f.angle).toBeGreaterThanOrEqual(-90);
      expect(f.angle).toBeLessThanOrEqual(200);
      expect(f.length).toBeGreaterThan(0);
    }
  });
  it("only uses palette colour names", () => {
    for (const f of buildFronds()) expect(FROND_COLORS).toContain(f.color);
  });
  it("clamps the count", () => {
    expect(buildFronds(3)).toHaveLength(3);
    expect(buildFronds(0)).toHaveLength(0);
    expect(buildFronds(50)).toHaveLength(10);
  });
});

describe("frondPath", () => {
  it("returns segments + 1 points starting at the origin", () => {
    const pts = frondPath(buildFronds()[0], 16);
    expect(pts).toHaveLength(17);
    expect(pts[0]).toEqual([0, 0]);
  });
  it("ends at the frond's length from the origin", () => {
    const f = buildFronds()[0];
    const [x, y] = frondPath(f, 16)[16];
    expect(Math.hypot(x, y)).toBeCloseTo(f.length, 5);
  });
});

describe("frondOutline", () => {
  it("returns a closed blade with finite points", () => {
    const pts = frondOutline(buildFronds()[2], 12);
    expect(pts.length).toBe(26);
    for (const [x, y] of pts) {
      expect(Number.isFinite(x)).toBe(true);
      expect(Number.isFinite(y)).toBe(true);
    }
  });
});
