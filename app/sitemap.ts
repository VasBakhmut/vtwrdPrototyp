import type { MetadataRoute } from "next";
import { areaHref, areas, regions } from "@/lib/areas";
import { readyProducts } from "@/lib/ready-products";
import { projectCases } from "@/lib/project-cases";
import { serviceContent } from "@/lib/service-content";
import { guides } from "@/lib/guides";
import { doorOptions } from "@/lib/door-options";
import { siteUrl } from "@/lib/seo";

// lastModified is only set where a real date exists (guides). The other pages are left without one
// on purpose: a date that changes on every build tells search engines nothing true.
const routes = [
  "",
  "/free-quote",
  "/projects",
  "/materials",
  "/how-it-works",
  "/services",
  "/wardrobes-from-999",
  "/wardrobe-prices",
  "/wardrobes-under-500",
  "/guides",
  ...serviceContent.map((s) => "/services/" + s.slug),
  "/wardrobe-planner",
  "/ready-layouts",
  "/sliding-doors",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/shipping-and-delivery",
  "/returns-and-refunds",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = routes.map((route) => ({
    url: siteUrl + route,
    changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
    priority: route === "" ? 1 : route === "/free-quote" ? 0.9 : 0.7,
  }));
  const areaRoutes = [...regions.map((r) => ({ url: `${siteUrl}/areas/${r.slug}`, changeFrequency: "monthly" as const, priority: 0.75 })), ...areas.map((a) => ({ url: siteUrl + areaHref(a), changeFrequency: "monthly" as const, priority: 0.65 }))];
  const guideRoutes = guides.map((g) => ({ url: `${siteUrl}/guides/${g.slug}`, lastModified: g.dateModified, changeFrequency: "monthly" as const, priority: 0.72 }));
  const detailRoutes = [...readyProducts.map((p) => "/ready-layouts/" + p.id), ...projectCases.map((p) => "/projects/" + p.slug), ...doorOptions.map((d) => "/sliding-doors/" + d.id)]
    .map((path) => ({ url: siteUrl + path, changeFrequency: "monthly" as const, priority: 0.7 }));
  return [...staticRoutes, ...areaRoutes, ...guideRoutes, ...detailRoutes];
}
