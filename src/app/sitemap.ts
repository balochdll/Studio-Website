import type { MetadataRoute } from "next";
import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { articles } from "@/content/journal";
import { site } from "@/content/site";
import { hasWork } from "@/content/work";
import { sitePaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...sitePaths(doors, disciplines, articles), ...(hasWork ? ["/work"] : [])].map((path) => {
    // Only articles carry a real date; other pages give none rather than a made-up one.
    const article = articles.find((a) => `/journal/${a.slug}` === path);
    return { url: `${site.url}${path === "/" ? "" : path}`, ...(article ? { lastModified: article.published } : {}) };
  });
}
