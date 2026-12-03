import type { DisciplineSlug } from "./disciplines";

/**
 * Films shown on the Work page, the homepage strip and the discipline pages.
 *
 * A film appears on the site only when `cleared` is true: the studio has confirmed
 * that it made the film and may show it. An uncleared film is visible only in a
 * local preview (NEXT_PUBLIC_WORK_PREVIEW=1).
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
  /** ISO date the film was first published, if the studio has given one. Otherwise WORK_PUBLISHED is used. */
  published?: string;
  /** File name in the studio's "Animation Portfolio" Drive folder. */
  source: string;
};

/**
 * Cleared by the studio on 2 December 2026: every film in the Drive folder that carries no
 * other studio's mark. Three were left out because they do: "LUSH The Lord of Misrule"
 * (credited to Feral Child), "Cataract Surgery Explained in 3D" (VOKA end card) and
 * "Fred the fish" (production credits). Clients are not named: none has been asked.
 */
export const work: WorkItem[] = [
  {
    slug: "character-showreel",
    title: "Character animation showreel",
    discipline: "character-and-cel-animation",
    aspect: 1.778,
    duration: 60,
    cleared: true,
    source: "Showreel.mp4",
  },
  {
    slug: "running-shoe-film",
    title: "Running shoe product film",
    discipline: "product-animation",
    aspect: 1.778,
    duration: 45,
    cleared: true,
    source: "product anmation.mp4",
  },
  {
    slug: "finance-platform-campaign-1",
    title: "Finance platform campaign, part one",
    discipline: "2d-animation",
    aspect: 1.778,
    duration: 80,
    cleared: true,
    source: "- Campaign Animation (1 of 2)_1080p.mp4",
  },
  {
    slug: "medical-device-film",
    title: "Medical device film",
    discipline: "3d-animation",
    aspect: 1.778,
    duration: 117,
    cleared: true,
    source: "POWERSHAPE3 _ Medical Device 3D Animation_1080p.mp4",
  },
  {
    slug: "ai-assistant-launch",
    title: "AI assistant launch film",
    discipline: "motion-graphics",
    aspect: 1.778,
    duration: 29,
    cleared: true,
    source: "Motion Graphics Promo Video_1080p.mp4",
  },
  {
    slug: "game-launch-trailer",
    title: "Game launch trailer",
    discipline: "character-and-cel-animation",
    aspect: 2,
    duration: 119,
    cleared: true,
    source: "Star Renegades - Resist, Reclaim, Revive, Repeat_1920p.mp4",
  },
  {
    slug: "ad-analytics-campaign",
    title: "Ad analytics campaign film",
    discipline: "2d-animation",
    aspect: 1.778,
    duration: 63,
    cleared: true,
    source: "Spotify Ad Analytics - Campaign Animation_1080p.mp4",
  },
  {
    slug: "keyboard-film",
    title: "Mechanical keyboard film",
    discipline: "product-animation",
    aspect: 1.778,
    duration: 36,
    cleared: true,
    source: "dffd6d168fc03ee0933327f9fbfdf5c2.mp4",
  },
  {
    slug: "jelly-commercial",
    title: "Jelly dessert commercial",
    discipline: "3d-animation",
    aspect: 1.778,
    duration: 38,
    cleared: true,
    source: "3D Animation Commercial.mp4",
  },
  {
    slug: "flexible-office-explainer",
    title: "Flexible office space explainer",
    discipline: "character-and-cel-animation",
    aspect: 1.778,
    duration: 93,
    cleared: true,
    source: "WeWork Explainer _ Flexible Office Space_1080p.mp4",
  },
  {
    slug: "lending-promo",
    title: "Lending platform promo",
    discipline: "motion-graphics",
    aspect: 1.778,
    duration: 27,
    cleared: true,
    source: "Crypto Promo Ad with Motion Graphics.mp4",
  },
  {
    slug: "meeting-assistant-campaign",
    title: "Meeting assistant campaign film",
    discipline: "2d-animation",
    aspect: 1.778,
    duration: 50,
    cleared: true,
    source: "Smarty Meet – Campaign Animation_1080p.mp4",
  },
  {
    slug: "gaming-mouse-film",
    title: "Gaming mouse product film",
    discipline: "product-animation",
    aspect: 1.778,
    duration: 16,
    cleared: true,
    source: "product.mp4",
  },
  {
    slug: "pellet-stove-explainer",
    title: "Pellet stove explainer",
    discipline: "3d-animation",
    aspect: 1.778,
    duration: 62,
    cleared: true,
    source: "3D explainer video Mocek pellet stove_1080p.mp4",
  },
  {
    slug: "animated-music-video",
    title: "Animated music video",
    discipline: "character-and-cel-animation",
    aspect: 1.778,
    duration: 245,
    cleared: true,
    source: "AV-828 083578.mp4",
  },
  {
    slug: "smart-meter-explainer",
    title: "Smart meter explainer",
    discipline: "2d-animation",
    aspect: 1.778,
    duration: 48,
    cleared: true,
    source: "Smart Meters Animation - For Bristol Energy_1080p.mp4",
  },
  {
    slug: "cybersecurity-platform-film",
    title: "Cybersecurity training platform film",
    discipline: "motion-graphics",
    aspect: 1.778,
    duration: 72,
    cleared: true,
    source: "SaaS - Motion Graphics.mp4",
  },
  {
    slug: "audio-controller-unboxing",
    title: "Audio controller reveal",
    discipline: "product-animation",
    aspect: 1,
    duration: 5,
    cleared: true,
    source: "box animation.mp4",
  },
  {
    slug: "surgical-instrument-film",
    title: "Surgical instrument film",
    discipline: "3d-animation",
    aspect: 1.778,
    duration: 133,
    cleared: true,
    source: "Mellon Medical 3D Animation Switch_720p (1).mp4",
  },
  {
    slug: "finance-platform-campaign-2",
    title: "Finance platform campaign, part two",
    discipline: "2d-animation",
    aspect: 1.778,
    duration: 65,
    cleared: true,
    source: "Juni - Campaign Animation (2 of 2)_1080p.mp4",
  },
  {
    slug: "frame-by-frame-explainer",
    title: "Frame-by-frame explainer",
    discipline: "character-and-cel-animation",
    aspect: 1.778,
    duration: 56,
    cleared: true,
    source: "Liveclicker Explainer Video - Frame-by-Frame Animation_1080p.mp4",
  },
  {
    slug: "property-platform-explainer",
    title: "Property platform explainer",
    discipline: "motion-graphics",
    aspect: 1.778,
    duration: 64,
    cleared: true,
    source: "Motion Graphics explainer Video_1080p60.mp4",
  },
  {
    slug: "smartwatch-billboard-spot",
    title: "Smartwatch billboard spot",
    discipline: "product-animation",
    aspect: 1.778,
    duration: 8,
    cleared: true,
    source: "watch animation.mp4",
  },
  {
    slug: "erp-explainer",
    title: "ERP system explainer",
    discipline: "2d-animation",
    aspect: 1.778,
    duration: 74,
    cleared: true,
    source: "Explainer video ERP system_1080p.mp4",
  },
  {
    slug: "character-walk",
    title: "Character animation test",
    discipline: "3d-animation",
    aspect: 1.778,
    duration: 13,
    cleared: true,
    source: "Ralphy_s Unusual Stroll (Cartoon 3D Animation)_1080p.mp4",
  },
  {
    slug: "insight-platform-promo",
    title: "Insight platform promo",
    discipline: "motion-graphics",
    aspect: 1.778,
    duration: 103,
    cleared: true,
    source: "Motion Graphic.mp4",
  },
  {
    slug: "headphones-exploded",
    title: "Headphones, taken apart",
    discipline: "product-animation",
    aspect: 1.778,
    duration: 10,
    cleared: true,
    source: "d265df8b7a815064a8f15ff9bccbd734.mov",
  },
];

/** Local preview of films that are not cleared yet. Never set this on the live site. */
/**
 * The day these films first went up on this site. Search engines require a publication
 * date for a video; this is the true one for these pages. Where the studio knows when a
 * film was first released, put that date on the film as `published` instead.
 */
export const WORK_PUBLISHED = "2026-12-02";

export const WORK_PREVIEW = process.env.NEXT_PUBLIC_WORK_PREVIEW === "1";

export function visibleWork(items: WorkItem[], preview: boolean): WorkItem[] {
  return items.filter((w) => w.cleared || preview);
}

export const shownWork = visibleWork(work, WORK_PREVIEW);
export const hasWork = shownWork.length > 0;

export function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
