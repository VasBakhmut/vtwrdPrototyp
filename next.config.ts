import type { NextConfig } from "next";
import { areas } from "./lib/areas";

const nextConfig: NextConfig = {
  // Allow verification builds without overwriting a running dev server's cache.
  distDir: process.env.VT_BUILD_DIR || ".next",
  // WebP avoids the slower first-request AVIF encode; keep responsive Next images.
  images: { formats: ["image/webp"], minimumCacheTTL: 86400 },
  async redirects() {
    return [
      { source: "/shop", destination: "/ready-layouts", permanent: true },
      // Old /areas/<suburb> links go to the suburb's page under its region.
      ...areas.map((a) => ({ source: `/areas/${a.slug}`, destination: `/areas/${a.regionSlug}/${a.slug}`, permanent: true })),
    ];
  },
};

export default nextConfig;
