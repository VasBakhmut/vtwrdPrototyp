import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Search and AI crawlers are allowed on purpose, so the site can be found and cited.
// Service routes, the cart and checkout pages are kept out of the index.
const disallow = ["/api/", "/cart", "/checkout/", "/shop"];
const crawlers = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: crawlers, allow: "/", disallow },
    ],
    sitemap: siteUrl + "/sitemap.xml",
  };
}
