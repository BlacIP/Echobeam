import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server build for the Echobeam VM (see docs/site-architecture.md §7).
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
