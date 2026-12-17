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
  // Products and pages removed in the Dec 2026 catalogue update → closest current page.
  async redirects() {
    const moved: Record<string, string> = {
      "chicken-dum-biryani-masala": "/product/mutton-chicken-biryani-masala",
      "mutton-biryani-masala": "/product/mutton-chicken-biryani-masala",
      "chicken-curry-masala": "/product/mutton-chicken-gravy-masala",
      "fish-curry-masala": "/product/fish-prawn-curry-masala",
      "tikka-kebab-masala": "/product/kabab-masala",
      "mutton-korma-masala": "/shop/non-veg-masalas",
      "chicken-65-masala": "/shop/non-veg-masalas",
      "lemon-pickle": "/product/fresh-lemon-pickle",
      "green-chilli-pickle": "/product/chilli-pickle",
      "mixed-veg-pickle": "/product/vegetable-pickle",
      "garlic-pickle": "/shop/pickles",
      "masala-chai-blend": "/product/strong-ctc-chai-patti",
    };
    return [
      ...Object.entries(moved).map(([s, destination]) => ({ source: `/product/${s}`, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
