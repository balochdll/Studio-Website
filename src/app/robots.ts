import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** AI search and AI training crawlers, named so the studio's position is explicit. */
const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  // Before launch, crawlers are allowed to fetch pages so that they can see the
  // "noindex" instruction each one carries. Blocking them here would hide that
  // instruction and could leave bare addresses in search results.
  if (!site.launched) return { rules: { userAgent: "*", allow: "/" } };
  // After launch every crawler is welcome: the pages may be read, quoted and learned from.
  // A crawler that finds its own name ignores the "*" group, so the named group repeats the rules.
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: "/api/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
