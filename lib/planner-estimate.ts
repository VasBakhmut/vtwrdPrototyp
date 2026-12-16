import { Design, activeWalls, getRun, hasDrawers, drawerOuterWidth, storageStyle, type BayKind } from "./planner-layouts";
import { doorSetPrice } from "./commerce";

// ---------------------------------------------------------------------------------------------
// INDICATIVE ESTIMATE FOR THE PLANNER. Every rate below is a PLACEHOLDER (AUD, incl. GST) so the interface can
// show an approximate price. Replace with the approved price list before launch. Installation and delivery are
// not included; the final price is always confirmed after the free measure.
// ---------------------------------------------------------------------------------------------
const SECTION: Record<BayKind, number> = { double: 420, long: 380, drawers: 560, shelves: 340, shoes: 320, "hanging-shoes": 520, "hanging-drawers": 600, "low-shoes": 300 };
const PER_SHELF = 30;
const CORNER = { "L-shaped": 150, "U-shaped": 300 } as Record<string, number>;
const STYLE_FACTOR = { wardrobe: 1, pantry: 0.9, garage: 0.85 };
const SIDE_PANELS = 320; // Build-out end panels and top
const HINGED_PER_SECTION = 190;
const RANGE = 0.08; // shown as a range around the estimate

export type PriceEstimate = { low: number; high: number; mid: number };
const round = (n: number, step: number) => Math.round(n / step) * step;

/** Price of one front option for this design (AUD incl. GST), 0 when it needs no doors. */
export function frontPrice(design: Design, front: string): number {
  if (storageStyle(design.room) !== "wardrobe" || design.room === "Walk-in robe") return 0;
  if (front === "Mirrored sliding") return doorSetPrice("door:mirror-sliding-doors", design.width) ?? 0;
  if (front === "Hinged") return getRun(design, "back").length * HINGED_PER_SECTION;
  return 0;
}

export function estimatePrice(design: Design): PriceEstimate {
  const style = storageStyle(design.room);
  const heightFactor = 1; // Room height does not stretch the standard interior.
  let total = 0;
  for (const wall of activeWalls(design.shape)) {
    for (const bay of getRun(design, wall)) {
      total += (SECTION[bay.kind] + (hasDrawers(bay.kind)?({458:-13.2,508:0,608:23.1}[drawerOuterWidth(bay)]):0) + (hasDrawers(bay.kind) ? 0 : bay.shelves * PER_SHELF)) * heightFactor * STYLE_FACTOR[style];
    }
  }
  total += CORNER[design.shape] ?? 0;
  if(design.height>=2200)total+=(design.upperShelves??0)*activeWalls(design.shape).reduce((n,w)=>n+getRun(design,w).length,0)*PER_SHELF;
  if (design.room === "Build-out") total += SIDE_PANELS;
  total += frontPrice(design, design.doors);
  const mid = round(total, 10);
  return { mid, low: round(total * (1 - RANGE), 50), high: round(total * (1 + RANGE), 50) };
}

const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });
export const formatEstimate = (e: PriceEstimate) => `${money.format(e.low)} – ${money.format(e.high)}`;
