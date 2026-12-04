import type { MetadataRoute } from "next";
import { areas } from "@/lib/areas";
import { readyProducts } from "@/lib/ready-products";
import { projectCases } from "@/lib/project-cases";
import { serviceContent } from "@/lib/service-content";
import { guides } from "@/lib/guides";
import { doorOptions } from "@/lib/door-options";

const routes = [
  "",
  "/free-quote",
  "/projects",
  "/materials",
  "/how-it-works",
  "/services",
  "/wardrobes-from-999",
  ...serviceContent.map(s=>"/services/"+s.slug),
  "/wardrobe-planner",
  "/ready-layouts",
  "/sliding-doors",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const modified = new Date();
  const staticRoutes: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `https://vtwardrobes.com.au${route}`,
    lastModified: modified,
    changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
    priority: route === "" ? 1 : route === "/free-quote" ? 0.9 : 0.7,
  }));
  const areaRoutes = areas.map((area) => ({url:`https://vtwardrobes.com.au/areas/${area.slug}`,lastModified:modified,changeFrequency:"monthly" as const,priority:0.75}));
  const guideRoutes = guides.map((guide) => ({url:`https://vtwardrobes.com.au/guides/${guide.slug}`,lastModified:modified,changeFrequency:"monthly" as const,priority:0.72}));
  const detailRoutes=[...readyProducts.map(p=>"/ready-layouts/"+p.id),...projectCases.map(p=>"/projects/"+p.slug),...doorOptions.map(d=>"/sliding-doors/"+d.id)].map(path=>({url:`https://vtwardrobes.com.au${path}`,changeFrequency:"monthly" as const,priority:0.7}));
  return [...staticRoutes,...areaRoutes,...guideRoutes,...detailRoutes];
}
