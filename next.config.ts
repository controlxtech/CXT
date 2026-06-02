import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: process.env.NODE_ENV === "development",
    remotePatterns: [
      { protocol: "https", hostname: "pub-84052cf4219a416594275a7673b2d234.r2.dev" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  experimental: {
    // Tell webpack to tree-shake only the parts of these packages that are
    // actually imported — cuts the amount of JS the compiler has to hold in
    // memory per page, meaningfully reducing dev-server heap size.
    optimizePackageImports: ["gsap", "lenis", "remixicon"],
  },
};

export default nextConfig;
