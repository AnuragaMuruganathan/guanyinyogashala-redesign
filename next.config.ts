import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
  // Serve the pre-sized WebP files in /public/img as-is, so the Vercel
  // Image Optimization quota is never used.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
