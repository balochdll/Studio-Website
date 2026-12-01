import { describe, expect, it } from "vitest";
import { CONTACT_TIME, BRAKE_TIME, feet, mph, stateAt, VEHICLE_LENGTH } from "@/lib/scenario";

describe("stateAt", () => {
  it("starts with vehicle A at 35 mph heading east and vehicle B at 25 mph heading north", () => {
    const s = stateAt(0);
    expect(mph(s.a.speed)).toBeCloseTo(35, 1);
    expect(mph(s.b.speed)).toBeCloseTo(25, 1);
    expect(s.a.x).toBeLessThan(0);
    expect(s.a.y).toBe(0);
    expect(s.b.y).toBeLessThan(0);
    expect(s.b.x).toBe(0);
  });

  it("keeps vehicle A at a steady speed until it brakes, then slows it without stopping or reversing", () => {
    expect(stateAt(BRAKE_TIME * 0.5).a.speed).toBeCloseTo(stateAt(0).a.speed, 6);
    let last = Infinity;
    for (let t = BRAKE_TIME; t <= CONTACT_TIME + 1e-9; t += 0.05) {
      const v = stateAt(t).a.speed;
      expect(v).toBeLessThanOrEqual(last + 1e-9);
      expect(v).toBeGreaterThan(0);
      last = v;
    }
    expect(stateAt(CONTACT_TIME).a.speed).toBeLessThan(stateAt(0).a.speed);
  });

  it("keeps vehicle B at a steady speed throughout", () => {
    expect(stateAt(CONTACT_TIME).b.speed).toBeCloseTo(stateAt(0).b.speed, 6);
  });

  it("only ever moves the vehicles forward", () => {
    let ax = -Infinity;
    let by = -Infinity;
    for (let t = 0; t <= CONTACT_TIME + 1e-9; t += 0.05) {
      const s = stateAt(t);
      expect(s.a.x).toBeGreaterThanOrEqual(ax);
      expect(s.b.y).toBeGreaterThanOrEqual(by);
      ax = s.a.x;
      by = s.b.y;
    }
  });

  it("brings the two vehicles together at the contact time, and the gap only closes", () => {
    let last = Infinity;
    for (let t = 0; t <= CONTACT_TIME + 1e-9; t += 0.05) {
      const g = stateAt(t).gap;
      expect(g).toBeLessThanOrEqual(last + 1e-9);
      last = g;
    }
    expect(stateAt(CONTACT_TIME).gap).toBeLessThan(VEHICLE_LENGTH);
    expect(stateAt(0).gap).toBeGreaterThan(VEHICLE_LENGTH * 5);
  });

  it("clamps time outside the scenario and treats a non-number as the start", () => {
    expect(stateAt(-3)).toEqual(stateAt(0));
    expect(stateAt(99)).toEqual(stateAt(CONTACT_TIME));
    expect(stateAt(Number.NaN)).toEqual(stateAt(0));
  });

  it("reports whether vehicle A is braking", () => {
    expect(stateAt(BRAKE_TIME - 0.1).a.braking).toBe(false);
    expect(stateAt(BRAKE_TIME + 0.1).a.braking).toBe(true);
  });
});

describe("unit helpers", () => {
  it("converts metres per second to miles per hour and metres to feet", () => {
    expect(mph(10)).toBeCloseTo(22.369, 2);
    expect(feet(1)).toBeCloseTo(3.2808, 3);
  });
});

import { holdAt, phaseAt, PLAY_SHARE, timeAt } from "@/lib/scenarioTimeline";

describe("scenario timeline", () => {
  it("plays the scenario across the first part of the runway and then holds", () => {
    expect(timeAt(0)).toBe(0);
    expect(timeAt(PLAY_SHARE)).toBeCloseTo(CONTACT_TIME, 6);
    expect(timeAt(1)).toBeCloseTo(CONTACT_TIME, 6);
    expect(holdAt(PLAY_SHARE / 2)).toBe(0);
    expect(holdAt(1)).toBeCloseTo(1, 6);
  });
  it("names the phase", () => {
    expect(phaseAt(0)).toBe(0);
    expect(phaseAt((BRAKE_TIME / CONTACT_TIME) * PLAY_SHARE + 0.01)).toBe(1);
    expect(phaseAt(0.9)).toBe(2);
  });
  it("survives bad input", () => {
    expect(timeAt(Number.NaN)).toBe(0);
    expect(timeAt(-1)).toBe(0);
    expect(holdAt(5)).toBeCloseTo(1, 6);
  });
});
