export type Part = {
  id: string;
  label: string;
  /** Position in the assembly along the shaft: 0 stays put, higher moves further. May be negative. */
  axisOrder: number;
  note?: string;
};

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return v > 0 ? 1 : 0;
  return Math.min(1, Math.max(0, v));
}

/** Smooth start and stop so parts ease apart instead of sliding linearly. */
function ease(t: number): number {
  return t * t * (3 - 2 * t);
}

/** Distance a part has travelled along the shaft for a given scroll progress. */
export function partOffset(part: Part, progress: number, spread: number): number {
  if (Number.isNaN(progress)) return 0;
  return part.axisOrder * spread * ease(clamp01(progress));
}

export const PUMP_PARTS: Part[] = [
  { id: "suction", label: "Suction flange", axisOrder: -2, note: "Where fluid enters the pump." },
  { id: "casing", label: "Volute casing", axisOrder: -1, note: "Collects flow from the impeller and slows it to build pressure." },
  { id: "impeller", label: "Impeller", axisOrder: 0, note: "Spins to throw fluid outward." },
  { id: "seal", label: "Mechanical seal", axisOrder: 1, note: "Keeps fluid from following the shaft out of the casing." },
  { id: "bearing", label: "Bearing housing", axisOrder: 2, note: "Carries the shaft and its loads." },
  { id: "coupling", label: "Motor coupling", axisOrder: 3, note: "Connects the shaft to the drive." },
];
