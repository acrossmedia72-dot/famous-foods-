import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Add your image CDN here if product photos are hosted elsewhere, e.g. { protocol: "https", hostname: "images.unsplash.com" }
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  poweredByHeader: false,
  serverExternalPackages: ["@electric-sql/pglite"],
};

export default nextConfig;
