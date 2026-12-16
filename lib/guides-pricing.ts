import type { Guide } from "./guides";
import { DELIVERY, OFFER_FROM, cheapestDoorSet, cheapestPackage, doorSets, installPriceFor, money, packageInstallPrice, packagesIn } from "./price-content";

// Pricing guides. Every number is read from the shop data through price-content.ts, so the guides never drift from the prices.

const from = (category: string) => { const rows = packagesIn(category); return rows.length ? rows[0] : null; };
const walkIn = packagesIn("Walk-in");
const doorInstall2 = money(installPriceFor("white-sliding-doors", 1200));
const doorInstall3 = money(installPriceFor("white-sliding-doors", 3000));
const dateNew = { datePublished: "2026-12-16", dateModified: "2026-12-16" };

const startRows = (["Built-in", "Walk-in", "Pantry", "Garage"] as const).flatMap((c) => { const r = from(c); return r ? [[`${c} storage layout`, r.name, money(r.supply), money(r.installed)]] : []; });

export const costGuide: Guide = {
  slug: "wardrobe-cost-melbourne", metaTitle: "Custom Wardrobe Cost in Melbourne", datePublished: "2026-10-24", dateModified: "2026-12-16",
  cardImage: "/images/starter-mirrored-v2.webp", cardAlt: "White wardrobe storage with mirrored sliding doors, design inspiration",
  cardText: "A practical guide to prices, options and what affects the cost.",
  title: "How much does a custom wardrobe cost in Melbourne?",
  description: "What a custom wardrobe costs in Melbourne, with our published starting prices, what changes the price, and why a price per metre can mislead.",
  image: "/images/project-built-in.jpg", imageAlt: "White built-in wardrobe interior with open shelves, a four-drawer tower and a hanging rail",
  sections: [
    { h: "The short answer", p: `A built-in wardrobe supplied and installed starts from $${OFFER_FROM} including GST for an opening up to 1800 mm wide, with a white interior, hanging, shelving, four drawers and two mirrored sliding doors. If you want only the storage, our ready layouts start at ${money(cheapestPackage.supply)} supply only. The final price depends on size, layout, doors and your room, and is confirmed after a free measure.` },
    { h: "Where our prices start", p: "These are the lowest-priced layouts in each category, from our published price list. Every price includes GST.", table: { caption: "Starting prices by type of storage", head: ["Type", "Lowest-priced layout", "Supply only", "Supplied and installed"], rows: startRows, note: "Installation includes metro Melbourne delivery. See all prices on the wardrobe prices page." } },
    { h: "What changes the price?", p: "The main variables are the overall size, the internal layout, the number of drawers, the door system, the board finish, removal work and access to the room.", bullets: ["Drawer sections cost more than hanging space or shelves.", "Sliding doors are a separate door set priced by the width of your opening.", "Classic White is standard. Special-order colours and timber-look boards can change price and availability.", "Bulkheads, uneven walls and difficult access can add work, which we list in the quote."] },
    { h: "Why we do not quote per metre", p: "Two wardrobes of the same width can be a single rail and a shelf, or a full set of drawers. The cost differs a great deal, so a per-metre figure tells you little. We price the layout you choose instead, and show the price before you commit." },
    { h: "A useful starting package", p: `A standard supplied-and-installed wardrobe can start from $${OFFER_FROM} including GST for an opening up to 1800 mm wide, with white internals, hanging, shelving, four drawers and two mirrored sliding doors. Site conditions and selections can change the final price.` },
    { h: "Why the online estimate is indicative", p: "The planner helps describe your intended layout, but it cannot confirm walls, skirting, cornices, access or removal work. These are checked during the free measure before a final quote." },
  ],
  faqs: [
    { q: "How much does a built-in wardrobe cost in Melbourne?", a: `Our supplied and installed offer starts from $${OFFER_FROM} including GST for an opening up to 1800 mm wide. Supply-only layouts start at ${money(cheapestPackage.supply)}. The final price is confirmed after a free measure.` },
    { q: "Is the measure free?", a: "Yes. The measure and the quote are free, and nothing is made until you approve the written quote." },
    { q: "Do your prices include GST?", a: "Yes. Every price on our site includes GST." },
    { q: "Is there a cheaper way to start?", a: "Yes. Several layouts are under $500 supply only, and you can add doors and installation later." },
  ],
  related: [{ href: "/wardrobe-prices", label: "All wardrobe prices" }, { href: "/wardrobes-under-500", label: "Wardrobes under $500" }, { href: "/guides/walk-in-wardrobe-cost-melbourne", label: "Walk-in wardrobe cost" }, { href: "/guides/sliding-door-wardrobe-cost-melbourne", label: "Sliding door cost" }, { href: "/wardrobe-planner", label: "Plan it in 3D" }],
};

export const walkInGuide: Guide = {
  slug: "walk-in-wardrobe-cost-melbourne", metaTitle: "Walk-In Wardrobe Cost in Melbourne", ...dateNew,
  cardImage: "/images/project-room.jpg", cardAlt: "White walk-in wardrobe with hanging rails on both sides",
  cardText: "Walk-in robe prices by layout, room size guidance and what changes the cost.",
  title: "How much does a walk-in wardrobe cost in Melbourne?",
  description: `Walk-in robe layouts from ${money(walkIn[0].supply)} supply only, with one-wall, L-shaped and U-shaped prices, installation costs and the room size you need.`,
  image: "/images/project-room.jpg", imageAlt: "White walk-in wardrobe with hanging rails on both sides",
  sections: [
    { h: "The short answer", p: `Our walk-in layouts start at ${money(walkIn[0].supply)} supply only for a one-wall layout. The L-shaped walk-in is ${money(walkIn[1]?.supply ?? walkIn[0].supply)} and the three-wall layout ${money(walkIn[walkIn.length - 1].supply)}. Installation adds ${money(packageInstallPrice())} with metro Melbourne delivery included.` },
    { h: "Walk-in layout prices", p: "A walk-in robe is open storage in its own room, so there are no doors to buy. These prices come from our published price list and include GST.", table: { caption: "Walk-in layouts, including GST", head: ["Layout", "Size", "Supply only", "Supplied and installed"], rows: walkIn.map((r) => [r.name, r.size, money(r.supply), money(r.installed)]), note: "Sizes are starting sizes. Change any layout in the 3D planner and the price follows." } },
    { h: "What changes the cost of a walk-in robe", p: "The room and what you put in it decide the price.", bullets: ["The number of walls. One wall, an L and a U use progressively more board.", "Drawers against hanging. Drawer sections cost more than hanging space or shelves.", "The number of shelves in each section.", "The finish. Classic White is standard, and other boards are special order.", "Your room. Skirting, cornices and uneven walls are checked at the free measure."] },
    { h: "How big does a walk-in wardrobe need to be?", p: "Our standard interior is 445 mm deep. As a rule of thumb, leave about 900 mm of clear walkway. That puts a walk-in with storage along one wall at about 1.35 m wide, and one with storage on two facing walls at about 1.8 m wide. It is a starting guide. We check the real room, the door position and the drawer pull-out space at the measure." },
    { h: "What is not in these prices", p: "The prices cover the wardrobe storage itself. Work outside the wardrobe, such as painting, flooring, lighting or electrical, is not part of them. Removing an existing wardrobe is quoted after we see the room." },
    { h: "Walk-in or built-in?", p: "A walk-in needs a dedicated room or a large alcove. A built-in wardrobe uses a wall of a bedroom and can be closed with sliding doors. If your room is small, a built-in is usually the better fit, and our supplied and installed offer starts from $" + OFFER_FROM + "." },
  ],
  faqs: [
    { q: "How much does a walk-in robe cost?", a: `Our layouts start at ${money(walkIn[0].supply)} supply only for a one-wall walk-in, ${money(walkIn[1]?.supply ?? walkIn[0].supply)} for the L-shaped walk-in and ${money(walkIn[walkIn.length - 1].supply)} for the three-wall layout. All prices include GST.` },
    { q: "How big does a walk-in robe need to be?", a: "As a guide, about 1.35 m wide for storage along one wall and about 1.8 m wide for storage on two facing walls, which leaves about 900 mm to walk. We check the real room at the measure." },
    { q: "Does a walk-in robe have doors?", a: "No. Our walk-in layouts are open storage inside a room. You can add a door to the room itself separately." },
    { q: "Is installation extra?", a: `Yes. Installation is ${money(packageInstallPrice())} for a package, with metro Melbourne delivery included. Delivery alone is ${money(DELIVERY)}.` },
  ],
  related: [{ href: "/wardrobe-prices", label: "All wardrobe prices" }, { href: "/services/walk-in-wardrobes", label: "Walk-in wardrobes service" }, { href: "/wardrobe-planner", label: "Plan a walk-in in 3D" }, { href: "/guides/how-to-measure-wardrobe-opening", label: "How to measure your space" }],
};

const tierRows = doorSets[0].tiers.map((t, i) => [`Up to ${t.widthMm} mm`, String(t.doors), ...doorSets.map((d) => money(d.tiers[i].supply))]);

export const doorCostGuide: Guide = {
  slug: "sliding-door-wardrobe-cost-melbourne", metaTitle: "Sliding Wardrobe Door Cost in Melbourne", ...dateNew,
  cardImage: "/images/starter-mirrored-v2.webp", cardAlt: "White wardrobe storage with mirrored sliding doors, design inspiration",
  cardText: "Sliding door prices by opening width, with installation costs.",
  title: "How much do sliding wardrobe doors cost in Melbourne?",
  description: `Sliding wardrobe door sets from ${money(cheapestDoorSet())} supply only, priced by opening width, with installation costs and how to choose between mirror, white and frameless.`,
  image: "/images/starter-mirrored-v2.webp", imageAlt: "White wardrobe storage with mirrored sliding doors, design inspiration",
  sections: [
    { h: "The short answer", p: `Our sliding door sets start at ${money(cheapestDoorSet())} supply only for a narrow opening, and the price rises with the width of the opening. Installation adds ${doorInstall2} for two doors and ${doorInstall3} for three.` },
    { h: "Prices by opening width", p: "Door sets are priced for openings up to 2400 mm high. Openings up to 2400 mm wide use two doors, and wider openings use three. All prices include GST.", table: { caption: "Sliding door sets, supply only, including GST", head: ["Opening width", "Doors", ...doorSets.map((d) => d.name.replace(" Sliding Door Set", ""))], rows: tierRows, note: `Door installation: ${doorInstall2} for two doors, ${doorInstall3} for three.` } },
    { h: "Mirror, white or frameless?", p: "The three sets differ in look and price, not in how they slide.", bullets: ["Mirror: framed full-length mirror doors. They make a bedroom feel larger and add a dressing mirror.", "White: framed white vinyl doors that keep the wardrobe visually quiet.", "Frameless mirror: full-length mirror panels without a visible frame, with a top and bottom sliding track. The cleanest look and the highest price."] },
    { h: "How to measure for the price", p: "Use the wider of the top and bottom width of your opening and pick the next size up. Measure the height in more than one place. Our measuring guide explains what to note. Final sizes are confirmed at the free measure." },
    { h: "Replacing existing doors", p: "Send a photo of the opening and the existing tracks. We check that the new set is compatible and whether new tracks or other preparation are needed. Removal of existing doors is quoted after we see the opening and agreed before work starts." },
  ],
  faqs: [
    { q: "How much do two sliding wardrobe doors cost?", a: `A two-door set for an opening up to 1200 mm wide starts at ${money(cheapestDoorSet())} supply only. Wider openings cost more, up to three doors for openings over 2400 mm wide.` },
    { q: "Is installation included?", a: `No. The price is supply only. Installation is ${doorInstall2} for two doors and ${doorInstall3} for three.` },
    { q: "Does the height change the price?", a: "Door sets are priced for openings up to 2400 mm high. If your opening is lower, the price is still set by the width. We confirm the size at the measure." },
    { q: "Can you fit doors to an existing wardrobe?", a: "Yes. Send a photo of your opening and we check whether the set suits it and whether any preparation is needed." },
  ],
  related: [{ href: "/sliding-doors", label: "Sliding door sets" }, { href: "/wardrobe-prices", label: "All wardrobe prices" }, { href: "/guides/sliding-vs-hinged-wardrobe-doors", label: "Sliding vs hinged doors" }, { href: "/guides/how-to-measure-wardrobe-opening", label: "How to measure an opening" }],
};

export const flatPackGuide: Guide = {
  slug: "custom-vs-flat-pack-wardrobes-melbourne", metaTitle: "Custom vs Flat-Pack Wardrobes Melbourne", ...dateNew,
  cardImage: "/images/project-built-in.jpg", cardAlt: "White built-in wardrobe interior with open shelves, a four-drawer tower and a hanging rail",
  cardText: "When flat-pack is enough, and when made to measure is worth it.",
  title: "Custom vs flat-pack wardrobes in Melbourne",
  description: "Flat-pack wardrobes against made-to-measure ones for Melbourne homes: fit, price, installation and which suits a standard room or an awkward one.",
  image: "/images/project-built-in.jpg", imageAlt: "White built-in wardrobe interior with open shelves, a four-drawer tower and a hanging rail",
  sections: [
    { h: "The short answer", p: "Flat-pack systems, such as IKEA PAX, are usually the lowest cost for a standard, square wall, and they suit renters and anyone happy to assemble them. A made-to-measure wardrobe is worth it when the space is not standard: a bulkhead, uneven walls, an alcove, or a wall-to-wall, floor-to-ceiling look with no gaps." },
    { h: "Side by side", p: "A general comparison. Individual products and prices vary.", table: { caption: "Flat-pack against made to measure", head: ["", "Flat-pack", "Made to measure"], rows: [["Fit", "Fixed module widths and heights", "Cut to your opening"], ["Gaps at walls and ceiling", "Often filled with panels or left", "Planned to the walls and ceiling"], ["Assembly", "You, or an installer you hire", "Optional installation by us"], ["Price", "Often lowest for a plain, standard wall", `Published from ${money(cheapestPackage.supply)} supply only, and from $${OFFER_FROM} installed`], ["Changing it later", "Add or swap standard parts", "Adjust the layout in the 3D planner before you order"], ["Best for", "Renters, tight budgets, standard rooms", "Awkward spaces and a built-in look"]] } },
    { h: "When flat-pack is the right call", p: "Choose flat-pack if you rent, expect to move, have a plain rectangular wall and are comfortable building it yourself. It is a fair choice, and we would rather you buy the right thing." },
    { h: "When made to measure is worth it", p: "Choose made to measure if the wall is not square, there is a bulkhead or a sloping ceiling, the opening is an unusual size, or you want the wardrobe to look built into the room. You also avoid the assembly and the gaps." },
    { h: "Where VT Wardrobes sits in between", p: `Our ready layouts are made to measure but start from a set design, so you are not paying for a blank page. Layouts start at ${money(cheapestPackage.supply)} supply only, and you can adjust each one in the 3D planner. Add installation for ${money(packageInstallPrice())}, or choose our supplied and installed offer from $${OFFER_FROM}.` },
    { h: "Questions to ask any supplier", p: "Whoever you buy from, ask these before you pay.", bullets: ["Is the price supply only, or does it include installation?", "What board and what thickness is used?", "Who measures, and is the measure free?", "What is the written scope, and what is not included?", "What happens if the measurements turn out different on site?"] },
  ],
  faqs: [
    { q: "Is a custom wardrobe more expensive than flat-pack?", a: "For a plain, standard wall, flat-pack is often lower in price. A made-to-measure wardrobe costs more where the room is awkward and flat-pack would need filler or alterations. Our published layouts start at " + money(cheapestPackage.supply) + " supply only." },
    { q: "Can a flat-pack wardrobe fit around a bulkhead?", a: "Usually only with filler pieces or a gap. A made-to-measure interior can be planned under the bulkhead from measurements we take at the free measure." },
    { q: "Can I install a made-to-measure wardrobe myself?", a: "Our layouts and door sets can be ordered supply only, and you can add installation if you prefer. Wall fixings and access are checked before manufacture." },
    { q: "Where can I see the price before I commit?", a: "On our wardrobe prices page, which lists each layout and door set, with installation and delivery shown separately." },
  ],
  related: [{ href: "/wardrobe-prices", label: "All wardrobe prices" }, { href: "/wardrobes-under-500", label: "Wardrobes under $500" }, { href: "/wardrobe-planner", label: "Plan it in 3D" }, { href: "/free-quote", label: "Free measure and quote" }],
};

export const pricingGuides = { costGuide, walkInGuide, doorCostGuide, flatPackGuide };
