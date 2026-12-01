import { describe, expect, it } from "vitest";
import { createLimiter } from "@/lib/rateLimit";

const MIN = 60_000;

describe("createLimiter", () => {
  it("allows the limit, then refuses, per key", () => {
    const l = createLimiter({ limit: 5, windowMs: 10 * MIN, maxTracked: 100 });
    const results = Array.from({ length: 7 }, (_, i) => l.allowed("a", i));
    expect(results).toEqual([true, true, true, true, true, false, false]);
    expect(l.allowed("b", 8)).toBe(true);
  });

  it("lets a key through again once its window has passed", () => {
    const l = createLimiter({ limit: 2, windowMs: 10 * MIN, maxTracked: 100 });
    expect([l.allowed("a", 0), l.allowed("a", 1), l.allowed("a", 2)]).toEqual([true, true, false]);
    expect(l.allowed("a", 10 * MIN + 2)).toBe(true);
  });

  it("does not let refused attempts extend the block", () => {
    const l = createLimiter({ limit: 1, windowMs: 10 * MIN, maxTracked: 100 });
    l.allowed("a", 0);
    for (let t = 1; t < 9 * MIN; t += MIN) expect(l.allowed("a", t)).toBe(false);
    expect(l.allowed("a", 10 * MIN)).toBe(true);
  });

  it("never tracks more keys than its cap, however many addresses arrive", () => {
    const l = createLimiter({ limit: 5, windowMs: 10 * MIN, maxTracked: 50 });
    for (let i = 0; i < 1000; i++) l.allowed(`key-${i}`, i);
    expect(l.size()).toBeLessThanOrEqual(50);
    // The most recent key is still tracked and still limited.
    for (let i = 0; i < 4; i++) l.allowed("key-999", 1000 + i);
    expect(l.allowed("key-999", 1005)).toBe(false);
  });
});
