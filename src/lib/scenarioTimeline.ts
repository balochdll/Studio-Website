import { BRAKE_TIME, CONTACT_TIME } from "./scenario";

/** Share of the scroll runway spent playing the scenario; the rest holds on the contact. */
export const PLAY_SHARE = 0.8;

/** Scroll progress (0 to 1) to seconds into the scenario. */
export function timeAt(progress: number): number {
  const p = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  return Math.min(1, p / PLAY_SHARE) * CONTACT_TIME;
}

/** 0 while the scenario plays, rising to 1 across the final hold. Drives the change of view. */
export function holdAt(progress: number): number {
  const p = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  return Math.max(0, (p - PLAY_SHARE) / (1 - PLAY_SHARE));
}

/** Which of the three captions applies: 0 approach, 1 braking, 2 point of contact. */
export function phaseAt(progress: number): 0 | 1 | 2 {
  const t = timeAt(progress);
  if (t >= CONTACT_TIME) return 2;
  return t >= BRAKE_TIME ? 1 : 0;
}
