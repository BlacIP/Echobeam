import type { NextConfig } from "next";

// Deployed on Aeroplane (Echobeam VM): it runs `npm run build` then `npm start`.
// See docs/site-architecture.md §7.
const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/about", destination: "/studio", permanent: true }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
