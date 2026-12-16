import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Phone on http://192.168.x.x:3000 needs this or dev assets/HMR stay blocked (stale JS).
  allowedDevOrigins: ["192.168.1.57"],
  cacheComponents: true,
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
