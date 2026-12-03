import { hasWork } from "./work";

/**
 * Where addresses on the old WordPress site go on the new one. Inventory taken
 * from the old site's navigation and sitemaps on 1 December 2026.
 *
 * `permanent: true` is used only where the new page is a real replacement.
 * The old portfolio goes to the Work page only once it has films to show, and
 * the old blog's one article was not carried over, so those are temporary.
 */
export type SiteRedirect = {
  source: string;
  destination: string;
  permanent: boolean;
  note?: string;
};

export const redirects: SiteRedirect[] = [
  { source: "/home", destination: "/", permanent: true },
  {
    source: "/about-us",
    destination: "/animation-studio-houston",
    permanent: true,
  },
  { source: "/contact-us", destination: "/start-a-project", permanent: true },
  {
    source: "/services/2d-animation",
    destination: "/2d-animation",
    permanent: true,
  },
  {
    source: "/services/3d-animation",
    destination: "/3d-animation",
    permanent: true,
  },
  {
    source: "/services/motion-graphic",
    destination: "/motion-graphics",
    permanent: true,
  },
  {
    source: "/portfolio",
    destination: hasWork ? "/work" : "/",
    permanent: hasWork,
    note: "Permanent once the Work page has films to show.",
  },
  { source: "/blogs", destination: "/journal", permanent: true },
  {
    source: "/31-best-animation-ads-you-need-to-see-in-2025",
    destination: "/journal",
    permanent: false,
    note: "The old site's only article, not carried over. Make permanent once the client confirms it is retired.",
  },
  {
    source: "/31-best-animation-ads-you-need-to-see-in-2025-duplicate-4082",
    destination: "/journal",
    permanent: false,
    note: "Duplicate of the article above.",
  },
  {
    source: "/31-best-animation-ads-you-need-to-see-in-2025-duplicate-4082-2",
    destination: "/journal",
    permanent: false,
    note: "Duplicate of the article above.",
  },
  { source: "/category/:slug*", destination: "/journal", permanent: true },
  { source: "/author/:slug*", destination: "/journal", permanent: true },
];
