import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { FaqItem } from "@/components/faq-item";
import { JsonLd } from "@/components/json-ld";
import { ExampleCards, PackageTable, PriceTable } from "@/components/price-table";
import { business } from "@/lib/site-data";
import { DELIVERY, OFFER_FROM, cheapestDoorSet, cheapestPackage, doorSets, example, installPriceFor, money, packageInstallPrice, packageRows, packagesIn, packagesUnder } from "@/lib/price-content";
import { breadcrumb, faqJsonLd, orgRef, pageMetadata, siteUrl, webPageJsonLd } from "@/lib/seo";

const description = "Published wardrobe prices for Melbourne: layouts from " + money(cheapestPackage.supply) + ", sliding doors from " + money(cheapestDoorSet()) + ", installation costs and worked examples. Prices include GST.";
export const metadata = pageMetadata("Wardrobe Prices Melbourne 2026", description, "/wardrobe-prices", "/images/starter-mirrored-v2.webp");

const walkIn = packagesIn("Walk-in");
const pantry = packagesIn("Pantry");
const from = (rows: { supply: number }[]) => money(Math.min(...rows.map((r) => r.supply)));
const doorInstall2 = money(installPriceFor("white-sliding-doors", 1200));
const doorInstall3 = money(installPriceFor("white-sliding-doors", 3000));

const examples = [
  example("A compact bedroom wardrobe", "The 1500 mm compact layout with a white sliding door set, supplied and installed.", "builtin-compact", { id: "white-sliding-doors", openingMm: 1500 }),
  example("A walk-in robe on two walls", "The L-shaped walk-in, an open layout without doors, supplied and installed.", "walkin-l"),
  example("Shared wardrobe for two", "The 3000 mm shared layout with mirror sliding doors across the opening, supplied and installed.", "builtin-shared", { id: "mirror-sliding-doors", openingMm: 3000 }),
];

const faqs = [
  { q: "How much does a built-in wardrobe cost in Melbourne?", a: `Our published prices start at ${money(cheapestPackage.supply)} for a supply-only interior. A built-in wardrobe supplied and installed starts from $${OFFER_FROM} including GST for an opening up to 1800 mm wide, with a white interior, hanging, shelving, four drawers and two mirrored sliding doors. Larger or more detailed designs cost more, and the final price is confirmed after a free measure.` },
  { q: "How much does a walk-in robe cost?", a: `Our walk-in layouts start at ${from(walkIn)} supply only for a one-wall layout, with L-shaped and U-shaped layouts priced higher. Adding installation is ${money(packageInstallPrice())}. The right size and detail for your room is confirmed at the free measure.` },
  { q: "Do these prices include GST?", a: "Yes. Every price on this page includes GST." },
  { q: "Is installation included?", a: `Not in the supply-only price. Installation of a package is ${money(packageInstallPrice())} with metro Melbourne delivery included. Door installation is ${doorInstall2} for two doors and ${doorInstall3} for three. The $${OFFER_FROM} offer is supplied and installed.` },
  { q: "How much is delivery?", a: `Delivery inside metropolitan Melbourne is a flat ${money(DELIVERY)} per order without installation, and it is included when installation is selected.` },
  { q: "Why do you not quote a price per metre?", a: "Because it would mislead. A metre of open shelves and a metre of drawers cost very different amounts to make, so two wardrobes of the same width can have very different prices. We price the layout you choose instead." },
  { q: "Is the planner estimate a final price?", a: "No. The 3D planner shows an indicative range for the layout you build. The final price is written down after the free measure, and nothing is made until you approve it." },
  { q: "Can I get a price for a size that is not listed?", a: "Yes. Adjust the layout in the 3D planner or send us your approximate sizes. We confirm dimensions on site and send a written quote." },
];

export default function WardrobePricesPage() {
  return <DocPage wide eyebrow="Prices · Melbourne" title="Wardrobe prices in Melbourne" lead="Most wardrobe companies ask you to book a visit before they mention a number. We publish ours. Every price here is in Australian dollars, includes GST, and comes from the same price list as our online shop." updated="16 December 2026">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Wardrobe prices", path: "/wardrobe-prices" }])} />
    <JsonLd data={webPageJsonLd("Wardrobe prices in Melbourne", description, "/wardrobe-prices")} />
    <JsonLd data={faqJsonLd(faqs)} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "VT Wardrobes storage packages with prices", itemListElement: packageRows.map((r, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Product", name: r.name, url: siteUrl + r.url, offers: { "@type": "Offer", priceCurrency: "AUD", price: (r.supply / 100).toFixed(2), seller: orgRef } } })) }} />

    <section className="quick-answer"><p><b>The short answer.</b> Ready storage layouts start at <b>{money(cheapestPackage.supply)}</b> supply only. A built-in wardrobe supplied and installed starts from <b>${OFFER_FROM}</b> for an opening up to 1800 mm wide. Walk-in layouts start at <b>{from(walkIn)}</b>, pantry layouts at <b>{from(pantry)}</b> and sliding door sets at <b>{money(cheapestDoorSet())}</b>, all supply only and including GST.</p></section>

    <section>
      <h2>Storage package prices</h2>
      <p>Each package is a complete interior at the listed size: white board, hanging rails where shown and small fixings. You can adjust any package in the 3D planner, and the final price follows the measure. Packages under $500 are collected on our <Link href="/wardrobes-under-500">wardrobes under $500</Link> page.</p>
      <PackageTable rows={packageRows} caption="Storage package prices, including GST" />
    </section>

    <section>
      <h2>Sliding door prices by opening width</h2>
      <p>Door sets are priced from the width of your opening and are made for openings up to 2400 mm high. Openings up to 2400 mm wide use two doors, wider openings use three.</p>
      <PriceTable caption="Sliding door sets, supply only, including GST" head={["Opening width up to", "Doors", ...doorSets.map((d) => d.name.replace(" Sliding Door Set", ""))]}
        rows={doorSets[0].tiers.map((t, i) => [`${t.widthMm} mm`, String(t.doors), ...doorSets.map((d) => money(d.tiers[i].supply))])}
        note={<>Door installation adds {doorInstall2} for two doors or {doorInstall3} for three. See the <Link href="/guides/sliding-door-wardrobe-cost-melbourne">sliding door cost guide</Link> and the <Link href="/sliding-doors">door sets</Link>.</>} />
    </section>

    <section>
      <h2>Installation and delivery</h2>
      <ul>
        <li><b>Package installation:</b> {money(packageInstallPrice())}, with metro Melbourne delivery included.</li>
        <li><b>Door installation:</b> {doorInstall2} for two doors, {doorInstall3} for three.</li>
        <li><b>Delivery without installation:</b> {money(DELIVERY)} flat per order inside metropolitan Melbourne.</li>
        <li><b>Taking out an old wardrobe or doors:</b> quoted after we see photos or measure on site, and agreed before work starts.</li>
        <li><b>Supplied and installed offer:</b> a built-in wardrobe from ${OFFER_FROM} for an opening up to 1800 mm wide. <Link href="/wardrobes-from-999">See what is included</Link>.</li>
      </ul>
    </section>

    <section>
      <h2>Three worked examples</h2>
      <p>These add up real prices from the tables above. They are examples, not quotes. A measure can change the sizes and the final price.</p>
      <ExampleCards items={examples} />
    </section>

    <section>
      <h2>What changes the price</h2>
      <ul>
        <li><b>Size.</b> A wider opening needs more board and, for doors, a larger door set.</li>
        <li><b>What is inside.</b> Drawers cost more than hanging space or shelves. The 3D planner shows how each section moves the estimate.</li>
        <li><b>Doors.</b> Sliding doors add a separate door set. Walk-in and pantry layouts stay open, so they have no doors to price.</li>
        <li><b>Finish.</b> Classic White is standard. Other colours and timber-look boards are special order and can change price and availability.</li>
        <li><b>Your room.</b> Bulkheads, uneven walls and access can add work. We check these at the measure and list any extra cost in the quote.</li>
      </ul>
      <p>Why no price per metre? Two wardrobes of the same width can be a rail and one shelf, or a full set of drawers. The cost differs, so a per-metre figure would not tell you much. That is why we price the layout.</p>
    </section>

    <section>
      <h2>From estimate to final price</h2>
      <p>Build a layout in the <Link href="/wardrobe-planner">3D planner</Link> for an indicative range. Request a <Link href="/free-quote">free measure and quote</Link> and we confirm the sizes in your room. You receive a written price, and nothing is made until you approve it. Call {business.phone} or email {business.email} if you would rather talk it through.</p>
    </section>

    <section>
      <h2>Wardrobe price questions</h2>
      {faqs.map((f) => <FaqItem key={f.q} question={<>{f.q}</>}>{f.a}</FaqItem>)}
    </section>

    <section className="quick-answer"><p><b>Under $500?</b> {packagesUnder(500).length} of our layouts are under $500 supply only. <Link href="/wardrobes-under-500">See them here</Link>.</p></section>
  </DocPage>;
}
