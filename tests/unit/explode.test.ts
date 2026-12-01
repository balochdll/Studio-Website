import { describe, expect, it } from "vitest";
import { partOffset, type Part } from "@/lib/explode";

const part: Part = { id: "impeller", label: "Impeller", axisOrder: 3 };

describe("partOffset", () => {
  it("is zero when assembled", () => {
    expect(partOffset(part, 0, 0.5)).toBe(0);
  });
  it("reaches axisOrder * spread when fully exploded", () => {
    expect(partOffset(part, 1, 0.5)).toBeCloseTo(1.5, 6);
  });
  it("never moves backwards as progress grows", () => {
    let last = -Infinity;
    for (let p = 0; p <= 1.0001; p += 0.05) {
      const v = partOffset(part, p, 0.5);
      expect(v).toBeGreaterThanOrEqual(last);
      last = v;
    }
  });
  it("clamps progress outside 0 to 1", () => {
    expect(partOffset(part, -2, 0.5)).toBe(0);
    expect(partOffset(part, 7, 0.5)).toBeCloseTo(1.5, 6);
  });
  it("treats a non-number progress as assembled", () => {
    expect(partOffset(part, Number.NaN, 0.5)).toBe(0);
  });
  it("supports parts on the negative side of the axis", () => {
    expect(partOffset({ ...part, axisOrder: -2 }, 1, 0.5)).toBeCloseTo(-1, 6);
  });
});
