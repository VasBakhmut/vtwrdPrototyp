import { areaHref, areas, regions } from "@/lib/areas";
import { findSuburbPage } from "@/lib/suburb-pages";
import { DELIVERY_FLAT, findProduct, formatPrice, startingPrice } from "@/lib/commerce";
import { doorOptions } from "@/lib/door-options";
import { guides } from "@/lib/guides";
import { projectCases } from "@/lib/project-cases";
import { readyProducts } from "@/lib/ready-products";
import { serviceContent } from "@/lib/service-content";
import { business } from "@/lib/site-data";
import { siteUrl } from "@/lib/seo";

// Plain-text summary of the business for AI assistants (llms.txt). Built from the same data as the pages,
// so prices and links cannot drift from the site.
export const dynamic = "force-static";

const link = (title: string, path: string, note?: string) => `- [${title}](${siteUrl}${path})${note ? ": " + note : ""}`;
const from = (id: string) => { const p = findProduct(id); const c = p ? startingPrice(p) : null; return c === null || c === undefined ? "" : `from ${formatPrice(c)} incl. GST, supply only`; };

export function GET() {
  const body = [
    `# ${business.name}`,
    "",
    `> Custom wardrobe design, manufacture and installation across metropolitan Melbourne, Victoria, Australia. Free measure and quote. ${business.yearsExperience} years of experience and ${business.projectsCompleted} completed projects.`,
    "",
    "## About",
    `- Business: ${business.name}, ABN ${business.abn}, ${business.locality}, Victoria. One team handles design, manufacture and installation.`,
    `- Contact: phone ${business.phone}, email ${business.email}.`,
    `- Service area: all of metropolitan Melbourne, with a focus on ${regions.map((r) => r.longName).join(", ").replace(/, ([^,]*)$/, " and $1")}.`,
    "- Standard finish is Classic White 16 mm board. Other solid colours and timber-look boards are special order.",
    "- Every project starts with a free on-site measure. The written quote follows the measure, and nothing is made before it is approved.",
    "",
    "## Prices (AUD, including GST)",
    `- Full price list with installation and delivery costs: ${siteUrl}/wardrobe-prices`,
    `- Layouts under $500 (supply only): ${siteUrl}/wardrobes-under-500`,
    `- Built-in wardrobe supplied and installed from $999 for an opening up to 1800 mm wide: white interior with hanging, shelves and four drawers, plus two mirrored sliding doors. ${siteUrl}/wardrobes-from-999`,
    ...readyProducts.map((p) => { const f = from("pkg:" + p.id); return f ? `- ${p.name} (${p.category.toLowerCase()} package): ${f}. ${siteUrl}/ready-layouts/${p.id}` : null; }).filter(Boolean) as string[],
    ...doorOptions.map((d) => `- ${d.name}: ${from("door:" + d.id)}. ${siteUrl}/sliding-doors/${d.id}`),
    `- Delivery within metropolitan Melbourne is a flat ${formatPrice(DELIVERY_FLAT)} per order without installation, and included when installation is selected.`,
    "- Final prices are confirmed in a written quote after the free measure.",
    "",
    "## Services",
    ...serviceContent.map((s) => link(s.title, "/services/" + s.slug, s.text)),
    "",
    "## Plan and compare",
    link("3D wardrobe planner", "/wardrobe-planner", "set wall sizes, sections and doors, then request a quote"),
    link("Ready layouts", "/ready-layouts", `${readyProducts.length} editable starting layouts`),
    link("Sliding door options", "/sliding-doors"),
    link("Materials and finishes", "/materials"),
    link("How it works", "/how-it-works"),
    link("Free measure and quote", "/free-quote"),
    "",
    "## Guides",
    ...guides.map((g) => link(g.title, "/guides/" + g.slug, g.description)),
    "",
    "## Projects",
    link("Real installation photographs", "/projects", `${projectCases.length} projects, locations not published`),
    "",
    "## Service areas",
    ...regions.map((r) => link(r.longName, "/areas/" + r.slug, areas.filter((a) => a.regionSlug === r.slug).map((a) => a.name).join(", "))),
    ...areas.map((a) => link("Custom wardrobes in " + a.name, areaHref(a), findSuburbPage(a.slug)?.metaDescription ?? "")),
    "",
    "## Company",
    link("About", "/about"),
    link("Contact", "/contact"),
    link("Privacy policy", "/privacy"),
    link("Delivery and installation", "/shipping-and-delivery", "metropolitan Melbourne only, flat $99 without installation, no pick-up"),
    link("Returns, refunds and warranty", "/returns-and-refunds", "made to measure, no change-of-mind returns, 5-year warranty on faults that are ours"),
    link("Terms and conditions", "/terms"),
    link("Cookie policy", "/cookies"),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
