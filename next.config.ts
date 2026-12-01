import type { NextConfig } from "next";
import { redirects } from "./src/content/redirects";
import { site } from "./src/content/site";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Old WordPress addresses, so links and search results for the previous site still land somewhere.
  // Until the launch switch is on, every response also carries "noindex" as a header,
  // which covers files that have no page markup, such as the sharing image.
  headers: async () => (site.launched ? [] : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]),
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
