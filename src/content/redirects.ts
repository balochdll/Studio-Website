/**
 * Where addresses on the old WordPress site go on the new one. Inventory taken
 * from the old site's navigation and sitemaps on 1 December 2026.
 *
 * `permanent: true` is used only where the new page is a real replacement.
 * The old portfolio and blog have no replacement yet (the Work page and the
 * journal are not built), so those are temporary and should be revisited.
 */
export type SiteRedirect = { source: string; destination: string; permanent: boolean; note?: string };

export const redirects: SiteRedirect[] = [
  { source: "/home", destination: "/", permanent: true },
  { source: "/about-us", destination: "/animation-studio-houston", permanent: true },
  { source: "/contact-us", destination: "/start-a-project", permanent: true },
  { source: "/services/2d-animation", destination: "/2d-animation", permanent: true },
  { source: "/services/3d-animation", destination: "/3d-animation", permanent: true },
  { source: "/services/motion-graphic", destination: "/motion-graphics", permanent: true },
  { source: "/portfolio", destination: "/", permanent: false, note: "Point at the Work page once it exists." },
  { source: "/blogs", destination: "/", permanent: false, note: "Point at the journal once it exists." },
  { source: "/31-best-animation-ads-you-need-to-see-in-2025", destination: "/", permanent: false, note: "The old site's only article. Migrate or retire it when the journal is built." },
  { source: "/31-best-animation-ads-you-need-to-see-in-2025-duplicate-4082", destination: "/", permanent: false, note: "Duplicate of the article above." },
  { source: "/31-best-animation-ads-you-need-to-see-in-2025-duplicate-4082-2", destination: "/", permanent: false, note: "Duplicate of the article above." },
  { source: "/category/:slug*", destination: "/", permanent: false },
  { source: "/author/:slug*", destination: "/", permanent: false },
];
