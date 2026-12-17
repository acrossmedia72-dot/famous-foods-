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
      ...Object.fromEntries(["paneer-butter-masala", "kadai-paneer-masala", "chole-masala", "rajma-masala", "pav-bhaji-masala", "veg-biryani-masala", "dal-tadka-masala", "sambhar-masala",
        "the-biryani-kit", "curry-night-box", "build-your-own-masala-box", "chai-and-achaar-gift-hamper", "festive-hamper"].map((s) => [s, "/shop"])),
    };
    return [
      ...Object.entries(moved).map(([s, destination]) => ({ source: `/product/${s}`, destination, permanent: true })),
      { source: "/combos", destination: "/shop", permanent: true },
      { source: "/shop/veg-masalas", destination: "/shop/non-veg-masalas", permanent: false },
      { source: "/shop/combos", destination: "/shop", permanent: true },
      ...["paneer-butter-masala", "punjabi-chole", "veg-dum-biryani"].map((s) => ({ source: `/recipes/${s}`, destination: "/recipes", permanent: true })),
    ];
  },
};

export default nextConfig;
