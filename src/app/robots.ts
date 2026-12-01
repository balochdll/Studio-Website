import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // Before launch, crawlers are allowed to fetch pages so that they can see the
  // "noindex" instruction each one carries. Blocking them here would hide that
  // instruction and could leave bare addresses in search results.
  if (!site.launched) return { rules: { userAgent: "*", allow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${site.url}/sitemap.xml` };
}
