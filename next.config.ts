import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Optimize production bundle */
  reactStrictMode: true,
  poweredByHeader: false,

  /** Image optimization defaults */
  images: {
    formats: ["image/avif", "image/webp"],
  },

  /** Transpile Three.js for compatibility */
  transpilePackages: ["three"],
};

export default nextConfig;
