import type { MetadataRoute } from "next";
import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { articles } from "@/content/journal";
import { site } from "@/content/site";
import { hasWork } from "@/content/work";
import { sitePaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...sitePaths(doors, disciplines, articles), ...(hasWork ? ["/work"] : [])].map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}
