import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow verification builds without overwriting a running dev server's cache.
  distDir: process.env.VT_BUILD_DIR || ".next",
  // WebP avoids the slower first-request AVIF encode; keep responsive Next images.
  images: { formats: ["image/webp"], minimumCacheTTL: 86400 },
};

export default nextConfig;
