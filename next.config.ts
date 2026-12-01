import type { NextConfig } from "next";
import { redirects } from "./src/content/redirects";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Old WordPress addresses, so links and search results for the previous site still land somewhere.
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
