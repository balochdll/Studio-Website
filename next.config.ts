import type { NextConfig } from "next";
import { redirects } from "./src/content/redirects";
import { site } from "./src/content/site";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Old WordPress addresses, so links and search results for the previous site still land somewhere.
  // Until the launch switch is on, every response also carries "noindex" as a header,
  // which covers files that have no page markup, such as the sharing image.
  // The other headers are standing security settings and stay after launch.
  headers: async () => [
    // Films and their stills: a film keeps its address for good, so browsers may keep it for a month.
    { source: "/work/:slug/:file", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(site.launched ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
      ],
    },
  ],
  redirects: async () => redirects.map(({ source, destination, permanent }) => ({ source, destination, permanent })),
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
