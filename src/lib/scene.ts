/**
 * Shared, mutable animation state. DOM components write to it from scroll
 * and pointer handlers; canvas components read it every frame. Plain object
 * on purpose: values change every frame and must not trigger React renders.
 */
type Stage = {
  /** True while the stage's section is mounted and near the viewport. */
  active: boolean;
  progress: number;
  /** How far the stage has scrolled from its pinned position, in viewport heights. */
  offset: number;
};

/** Extra controls for the palm burst, set by whichever section is showing it. */
type Burst = {
  /** 1 draws it right of centre, -1 left of centre. */
  side: number;
  /** 0 to 1: fronds pulse and swing in sequence, like a motion-graphics loop. */
  kinetic: number;
  /** 0 to 1: fronds pull away from the centre, like an exploded product view. */
  explode: number;
};

export const scene: { pointer: { x: number; y: number }; hero: Stage; machine: Stage; scenario: Stage; burst: Burst; reducedMotion: boolean } = {
  pointer: { x: 0, y: 0 },
  burst: { side: 1, kinetic: 0, explode: 0 },
  hero: { active: false, progress: 0, offset: 0 },
  machine: { active: false, progress: 0, offset: 0 },
  scenario: { active: false, progress: 0, offset: 0 },
  reducedMotion: false,
};

const listeners = new Set<() => void>();

export type StageKey = "hero" | "machine" | "scenario";

export function setStageActive(key: StageKey, active: boolean) {
  if (scene[key].active === active) return;
  scene[key].active = active;
  listeners.forEach((fn) => fn());
}

export function onStageChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function anyStageActive(): boolean {
  return scene.hero.active || scene.machine.active || scene.scenario.active;
}

export const MEDIA = ["Pencil test", "Ink and paint", "Vector", "3D"] as const;
