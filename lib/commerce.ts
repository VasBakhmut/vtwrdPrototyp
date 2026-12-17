import { readyProducts } from './ready-products';
import { doorOptions } from './door-options';

// ---------------------------------------------------------------------------------------------
// SINGLE SOURCE OF TRUTH FOR THE SHOP (products, options, add-ons, prices).
// All money values are AUD CENTS including GST (e.g. 189000 = $1,890.00).
//
// Retail prices approved on a 50% markup basis, 28 Nov 2026. Package prices cover
// white interiors, rails and small fixings; installation and delivery are separate.
// Delivery and lead time remain prototype settings; confirm before launch.
// Add a new product by adding an entry to `products` (or to ready-products / door-options) and filling its prices.
// ---------------------------------------------------------------------------------------------

/** Placeholder production + delivery estimate shown on product pages. */
export const LEAD_TIME = '10–15 business days';
/** Share of the order charged online when the customer picks "Pay deposit". null = full payment only. */
export const DEPOSIT_PERCENT: number | null = null;

export type Choice = { id: string; label: string; delta: number; swatch?: string };
export type Option = { id: string; label: string; kind: "select" | "segmented" | "swatch"; choices: Choice[] };
/** price === null means "quote": the customer can request it, nothing is charged online, and we confirm a fixed price before any work starts. */
export type Addon = { id: string; label: string; price: number | null; hint?: string };
export type Product = {
  id: string; kind: "package" | "door"; slug: string; url: string; sku: string; name: string; category: string;
  image: string; gallery: { src: string; alt: string }[]; summary: string;
  base: number | null; options: Option[]; addons: Addon[]; measure?: Measure;
};
/** Doors are priced from the customer's own opening size, not from a dropdown. Limits are placeholders to confirm. */
export type Measure = { minW: number; maxW: number; minH: number; maxH: number; tiers: { w: number; doors: number; price: number }[] };
export type Selection = { options: Record<string, string>; addons: string[] };

const $ = (dollars: number) => dollars * 100;

/** Flat delivery per order inside metropolitan Melbourne (cents). Suburb list to be added. */
export const DELIVERY_FLAT = $(99);

// ---------------- Sliding doors (price list: supply only, 2400 high, plus GST) ----------------
const DOOR_WIDTHS = [1200, 1800, 2400, 2600, 3500];
const doorsFor = (w: number) => (w <= 2400 ? 2 : 3);
// Public retail amounts in cents incl. GST. Do not embed supplier cost tables in browser modules.
const DOOR_PRICES_INC: Record<string, number[] | null> = {
  "mirror-sliding-doors": [67155, 72600, 89100, 108900, 133980],
  "white-sliding-doors": [47850, 59400, 64350, 89430, 96855],
  "frameless-mirror-sliding-doors": [74250, 81510, 99825, 122100, 149820],
};
/** Opening limits in mm (placeholders to confirm). Price list is for 2400 mm high doors. */
const DOOR_LIMITS = { minW: 800, maxW: 3500, minH: 400, maxH: 2400 };
const measureFor = (id: string): Measure | undefined => { const prices = DOOR_PRICES_INC[id]; return prices ? { ...DOOR_LIMITS, tiers: DOOR_WIDTHS.map((w, i) => ({ w, doors: doorsFor(w), price: prices[i] })) } : undefined; };
const SERVICE_ADDONS = (what: string): Addon[] => [
  { id: "install", label: "Installation", price: what === 'doors' ? 10000 : 50000, hint: "Standard installation in a ready opening. Metro Melbourne delivery included. Access and site preparation are checked before the visit." },
  { id: "removal", label: "Removal of existing " + what, price: null, hint: "Tell us what needs removing. We review photos and site conditions and agree any extra cost before work starts." },
];
const DOOR_GALLERY = (id: string) => [
  ...doorOptions.filter((d) => d.id === id).map((d) => ({ src: d.image, alt: d.name })),
];
// Only approved alternate views of the same construction belong in a product gallery.
const PACKAGE_EXTRA_IMAGES: Record<string, {src:string;alt:string}[]> = {
  'builtin-hanging': [{src:'/images/layouts/builtin-hanging-angle-v5.webp',alt:'More room to hang — alternate view of the same three sections and five rails'}],
};

// Supply-only public retail cents, GST included. Recalculate offline with scripts/catalog-costing.cjs
// whenever a template changes. Supplier inputs and the private breakdown stay outside frontend.
const PACKAGE_BASE: Record<string, number> = {
  'builtin-everyday':41094, 'niche-shoes':44101, 'walkin-straight':56728,
  'walkin-l':86321, 'walkin-u':132176, 'pantry-l':86129, 'pantry-u':125034,
  garage:39795, 'builtin-compact':37656, 'builtin-shared':77001,
  'builtin-hanging':18929, 'pantry-straight':38465,
};

export const products: Product[] = [
  ...readyProducts.map<Product>((p) => ({
    id: "pkg:" + p.id, kind: "package", slug: p.id, url: "/ready-layouts/" + p.id, sku: p.code, name: p.name, category: p.category + " storage package",
    image: p.image, summary: p.description,
    gallery: [{ src: p.image, alt: p.name }, ...(PACKAGE_EXTRA_IMAGES[p.id] ?? [])],
    base: PACKAGE_BASE[p.id] ?? null, options: [], addons: SERVICE_ADDONS("wardrobe"),
  })),
  ...doorOptions.map<Product>((d, i) => ({
    id: "door:" + d.id, kind: "door", slug: d.id, url: "/sliding-doors/" + d.id, sku: "VT-SD-" + String(i + 1).padStart(2, "0"), name: d.name, category: "Sliding wardrobe doors",
    image: d.image, summary: d.description, gallery: DOOR_GALLERY(d.id),
    base: null, options: [], measure: measureFor(d.id), addons: SERVICE_ADDONS("doors"),
  })),
];

export const findProduct = (id: string) => products.find((p) => p.id === id);

/** Starting selection: first choice of every option; for doors the panel finish matches the product, and the door count its default. */
export function defaultSelection(p: Product): Selection {
  const options: Record<string, string> = {};
  for (const o of p.options) options[o.id] = o.choices[0].id;
  return { options, addons: [] };
}

/** Unit price in cents, or null if the product has no price or the selection is invalid. */
export const MEASURE_FIELDS = [
  { id: "leftH", label: "Left height (mm)", axis: "h" },
  { id: "rightH", label: "Right height (mm)", axis: "h" },
  { id: "topW", label: "Top width (mm)", axis: "w" },
  { id: "bottomW", label: "Bottom width (mm)", axis: "w" },
] as const;
/** Check a customer's opening size. Returns per-field errors, and the price tier when everything is valid. */
export function checkMeasure(m: Measure, values: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const f of MEASURE_FIELDS) {
    const raw = (values[f.id] ?? "").trim(); const n = Number(raw);
    const [lo, hi] = f.axis === "h" ? [m.minH, m.maxH] : [m.minW, m.maxW];
    if (!raw) errors[f.id] = "Enter a size"; else if (!Number.isFinite(n) || !Number.isInteger(n)) errors[f.id] = "Whole millimetres only"; else if (n < lo || n > hi) errors[f.id] = `Between ${lo} and ${hi} mm`;
  }
  if (Object.keys(errors).length) return { errors, tier: null };
  const width = Math.max(Number(values.topW), Number(values.bottomW));
  return { errors, tier: m.tiers.find((t) => t.w >= width) ?? null };
}

export function installationPrice(p: Product, sel: Selection): number {
  if(p.kind === 'package') return 50000;
  const tier=p.measure ? checkMeasure(p.measure,sel.options).tier : null;
  return tier && tier.doors >= 3 ? 20000 : 10000;
}
export function priceFor(p: Product, sel: Selection): number | null {
  let total: number;
  if (p.measure) { const { tier } = checkMeasure(p.measure, sel.options); if (!tier) return null; total = tier.price; }
  else { if (p.base === null) return null; total = p.base; }
  for (const o of p.options) { const c = o.choices.find((x) => x.id === sel.options[o.id]); if (!c) return null; total += c.delta; }
  for (const a of new Set(sel.addons)) { const ad = p.addons.find((x) => x.id === a); if (!ad) return null; total += a === 'install' ? installationPrice(p,sel) : ad.price ?? 0; }
  return total;
}
export const startingPrice = (p: Product) => (p.measure ? p.measure.tiers[0].price : priceFor(p, defaultSelection(p)));

/** Human-readable summary lines for a selection (cart, emails, order notes). */
export function describeSelection(p: Product, sel: Selection): string[] {
  const measureLines = p.measure ? (() => { const { tier } = checkMeasure(p.measure, sel.options); const o = sel.options; return [`Opening width: top ${o.topW} mm, bottom ${o.bottomW} mm`, `Opening height: left ${o.leftH} mm, right ${o.rightH} mm`, ...(tier ? [`Priced as: ${tier.w} mm wide, ${tier.doors} doors`] : [])]; })() : [];
  const lines = [...measureLines, ...p.options.map((o) => `${o.label}: ${o.choices.find((c) => c.id === sel.options[o.id])?.label ?? '—'}`)];
  const add = [...new Set(sel.addons)].map((a) => { const ad = p.addons.find((x) => x.id === a); return ad ? ad.label + (a==='install' ? ' ('+formatPrice(installationPrice(p,sel))+' incl. GST; metro delivery included)' : ad.price === null ? ' (site assessment; extra cost agreed before work)' : '') : ''; }).filter(Boolean);
  return add.length ? [...lines, ...add.map((t) => 'Service: ' + t)] : lines;
}

const audWhole = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 0, maximumFractionDigits: 0 });
const audCents = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatPrice = (cents: number) => (cents % 100 === 0 ? audWhole : audCents).format(cents / 100);
export const formatDelta = (cents: number) => (cents === 0 ? 'Included' : (cents > 0 ? '+ ' : '− ') + formatPrice(Math.abs(cents)));
export const depositOf = (cents: number) => (DEPOSIT_PERCENT ? Math.round((cents * DEPOSIT_PERCENT) / 100) : cents);

export type CartLine = { productId: string; options: Record<string, string>; addons: string[]; qty: number };
export const lineKey = (l: CartLine) => l.productId + '|' + JSON.stringify(l.options) + '|' + [...l.addons].sort().join(',');
/** Resolve a raw cart line against the catalogue. Returns null if unknown, invalid or unpriced. */
export function resolveLine(line: CartLine) {
  const product = findProduct(line.productId);
  if (!product) return null;
  const sel: Selection = { options: line.options ?? {}, addons: Array.isArray(line.addons) ? line.addons : [] };
  const unit = priceFor(product, sel);
  if (unit === null) return null;
  const qty = Math.min(Math.max(Math.floor(line.qty) || 1, 1), 10);
  const services = sel.addons.map((a) => product.addons.find((x) => x.id === a)).filter((a): a is Addon => !!a && a.price === null).map((a) => a.label);
  return { product, qty, unit, total: unit * qty, installation:sel.addons.includes('install'), summary: describeSelection(product, sel), services };
}

export type ResolvedLine = NonNullable<ReturnType<typeof resolveLine>>;
/** Order maths in one place: items, flat delivery, services still to be quoted, and wardrobe + doors bundling. */
export function orderTotals(lines: ResolvedLine[]) {
  const items = lines.reduce((n, l) => n + l.total, 0);
  const installationIncluded=lines.some(l=>l.installation);
  const delivery = lines.length && !installationIncluded ? DELIVERY_FLAT : 0;
  const hasDoors = lines.some((l) => l.product.kind === "door");
  const hasBuiltIn = lines.some((l) => l.product.kind === "package" && l.product.category.startsWith("Built-in"));
  const hasPackage = lines.some((l) => l.product.kind === "package");
  return {
    items, delivery, installationIncluded, total: items + delivery,
    quoteServices: lines.flatMap((l) => l.services.map((s) => ({ product: l.product.name, service: s }))),
    bundle: hasDoors && hasPackage, // one delivery, and installation can be quoted together
    suggestDoors: hasBuiltIn && !hasDoors,
  };
}

/** Supply price in whole dollars (incl. GST) of a sliding door set for an opening of this width. Used by the planner estimate. */
export function doorSetPrice(productId: string, widthMm: number): number | null {
  const m = findProduct(productId)?.measure;
  if (!m) return null;
  const tier = m.tiers.find((t) => t.w >= widthMm) ?? m.tiers[m.tiers.length - 1];
  return tier.price / 100;
}
