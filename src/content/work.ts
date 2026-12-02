import type { DisciplineSlug } from "./disciplines";

/**
 * Films shown on the Work page, the homepage strip and the discipline pages.
 *
 * A film appears on the site only when `cleared` is true: the studio has confirmed
 * that it made the film and that the client allows it to be shown. Until then it is
 * visible only in a local preview (NEXT_PUBLIC_WORK_PREVIEW=1).
 *
 * To add one: run `node scripts/work-media.mjs <source file> <slug>`, which writes
 * public/work/<slug>/ and prints the aspect and duration to copy in here.
 */
export type WorkItem = {
  slug: string;
  title: string;
  discipline: DisciplineSlug;
  /** Shown only if the client has agreed to be named. */
  client?: string;
  /** Width divided by height of the film. */
  aspect: number;
  /** Length in seconds. */
  duration: number;
  cleared: boolean;
  /** File name in the studio's "Animation Portfolio" Drive folder. */
  source: string;
};

export const work: WorkItem[] = [
  { slug: "gaming-mouse-film", title: "Gaming mouse product film", discipline: "product-animation", aspect: 1.778, duration: 16, cleared: false, source: "product.mp4" },
  { slug: "ai-assistant-launch", title: "AI assistant launch film", discipline: "motion-graphics", aspect: 1.778, duration: 29, cleared: false, source: "Motion Graphics Promo Video_1080p.mp4" },
  { slug: "audio-controller-unboxing", title: "Audio controller reveal", discipline: "product-animation", aspect: 1, duration: 5, cleared: false, source: "box animation.mp4" },
  { slug: "character-walk", title: "Character animation test", discipline: "3d-animation", aspect: 1.778, duration: 13, cleared: false, source: "Ralphy_s Unusual Stroll (Cartoon 3D Animation)_1080p.mp4" },
  { slug: "insight-platform-promo", title: "Insight platform promo", discipline: "motion-graphics", aspect: 1.778, duration: 103, cleared: false, source: "Motion Graphic.mp4" },
  { slug: "headphones-exploded", title: "Headphones, taken apart", discipline: "product-animation", aspect: 1.778, duration: 10, cleared: false, source: "d265df8b7a815064a8f15ff9bccbd734.mov" },
];

/** Local preview of films that are not cleared yet. Never set this on the live site. */
export const WORK_PREVIEW = process.env.NEXT_PUBLIC_WORK_PREVIEW === "1";

export function visibleWork(items: WorkItem[], preview: boolean): WorkItem[] {
  return items.filter((w) => w.cleared || preview);
}

export const shownWork = visibleWork(work, WORK_PREVIEW);
export const hasWork = shownWork.length > 0;

export function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
