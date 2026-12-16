import { DELIVERY_FLAT, findProduct, formatPrice, priceFor, startingPrice, type Selection } from "./commerce";
import { readyProducts } from "./ready-products";

// Everything the price pages show is read from the shop data (lib/commerce.ts), so a price changes in one place only.
// Amounts are cents including GST. Never type a price into page copy: use these helpers.

export const money = formatPrice;
export const DELIVERY = DELIVERY_FLAT;
/** The headline offer on /wardrobes-from-999, in dollars. */
export const OFFER_FROM = 999;

const withInstall: Selection = { options: {}, addons: ["install"] };

export type PackageRow = {
  id: string; name: string; category: string; size: string; supply: number; installed: number;
  image: string; url: string; summary: string; facts: string;
};

const sizeOf = (p: (typeof readyProducts)[number]) =>
  p.design.shape === "Straight" ? `${p.design.width} mm wide` : `${p.design.shape}, ${p.design.width} mm main wall`;
const factsOf = (p: (typeof readyProducts)[number]) =>
  [p.counts.drawers ? `${p.counts.drawers} drawers` : "", p.counts.rails ? `${p.counts.rails} hanging rails` : "", p.counts.shelves ? `${p.counts.shelves} shelves` : ""].filter(Boolean).join(", ");

/** Every package that has an online price (freestanding cabinets are still "price to be confirmed"). */
export const packageRows: PackageRow[] = readyProducts.flatMap((p) => {
  const product = findProduct("pkg:" + p.id);
  const supply = product ? startingPrice(product) : null;
  const installed = product ? priceFor(product, withInstall) : null;
  if (!product || supply === null || installed === null) return [];
  return [{ id: p.id, name: p.name, category: p.category, size: sizeOf(p), supply, installed, image: p.image, url: "/ready-layouts/" + p.id, summary: p.description, facts: factsOf(p) }];
}).sort((a, b) => a.supply - b.supply);

export const packagesUnder = (dollars: number) => packageRows.filter((r) => r.supply < dollars * 100);
export const packagesIn = (category: string) => packageRows.filter((r) => r.category === category);
export const cheapestPackage = packageRows[0];
export const packageRow = (id: string) => packageRows.find((r) => r.id === id)!;

export type DoorTier = { widthMm: number; doors: number; supply: number; installed: number };
export type DoorSet = { id: string; name: string; finish: string; tiers: DoorTier[] };

/** Sliding door sets: supply price and supply + installation price for each width tier (all priced for 2400 mm high doors). */
export const doorSets: DoorSet[] = ["mirror-sliding-doors", "white-sliding-doors", "frameless-mirror-sliding-doors"].flatMap((slug) => {
  const product = findProduct("door:" + slug);
  if (!product?.measure) return [];
  const tiers = product.measure.tiers.flatMap((t) => {
    const size = String(t.w);
    const installed = priceFor(product, { options: { leftH: "2400", rightH: "2400", topW: size, bottomW: size }, addons: ["install"] });
    return installed === null ? [] : [{ widthMm: t.w, doors: t.doors, supply: t.price, installed }];
  });
  return [{ id: slug, name: product.name, finish: slug.startsWith("white") ? "White" : slug.startsWith("frameless") ? "Frameless mirror" : "Mirror", tiers }];
});
export const doorSet = (id: string) => doorSets.find((d) => d.id === id)!;
export const cheapestDoorSet = () => doorSets.map((d) => d.tiers[0].supply).reduce((a, b) => Math.min(a, b));
/** The tier an opening of this width falls into. */
export const tierFor = (set: DoorSet, openingMm: number) => set.tiers.find((t) => t.widthMm >= openingMm) ?? set.tiers[set.tiers.length - 1];
export const installPriceFor = (id: string, openingMm: number) => { const t = tierFor(doorSet(id), openingMm); return t.installed - t.supply; };
export const packageInstallPrice = () => { const r = packageRows[0]; return r.installed - r.supply; };

export type Example = { title: string; text: string; lines: [string, number][]; total: number };
/** A priced example: one package, optionally with a door set for an opening of the given width, supplied and installed. */
export function example(title: string, text: string, pkgId: string, door?: { id: string; openingMm: number }): Example {
  const p = packageRow(pkgId);
  const lines: [string, number][] = [[`${p.name} (supply)`, p.supply], ["Installation, with metro delivery", p.installed - p.supply]];
  if (door) {
    const set = doorSet(door.id); const t = tierFor(set, door.openingMm);
    lines.push([`${set.name}, ${t.doors} doors (supply)`, t.supply], [`Door installation`, t.installed - t.supply]);
  }
  return { title, text, lines, total: lines.reduce((n, [, v]) => n + v, 0) };
}
