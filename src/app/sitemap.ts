import type { MetadataRoute } from "next";
import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { site } from "@/content/site";
import { sitePaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePaths(doors, disciplines).map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}
