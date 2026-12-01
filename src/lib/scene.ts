/**
 * Shared, mutable animation state. DOM components write to it from scroll
 * and pointer handlers; canvas components read it every frame. Plain object
 * on purpose: values change every frame and must not trigger React renders.
 */
export const scene = {
  pointer: { x: 0, y: 0 },
  hero: { active: false, progress: 0 },
  machine: { active: false, progress: 0 },
  reducedMotion: false,
};

export const MEDIA = ["Pencil test", "Ink and paint", "Vector", "3D"] as const;
