import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // as URLs do site terminam com "/" (ex.: /pla/velvet/)
  trailingSlash: true,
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
