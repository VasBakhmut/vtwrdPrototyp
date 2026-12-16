import Image from "next/image";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { FaqItem } from "@/components/faq-item";
import { JsonLd } from "@/components/json-ld";
import { DELIVERY, cheapestDoorSet, cheapestPackage, money, packageInstallPrice, packagesUnder } from "@/lib/price-content";
import { breadcrumb, faqJsonLd, orgRef, pageMetadata, siteUrl, webPageJsonLd } from "@/lib/seo";

const rows = packagesUnder(500);
const description = `${rows.length} wardrobe, pantry and garage storage layouts under $500, from ${money(cheapestPackage.supply)}. Made to measure in Melbourne, supply only with optional installation.`;
export const metadata = pageMetadata("Wardrobes Under $500 Melbourne", description, "/wardrobes-under-500", cheapestPackage.image);

const faqs = [
  { q: "Are these prices for supply only?", a: `Yes. The price covers the board, hanging rails where shown and small fixings for the standard white interior at the listed size. Doors, delivery, installation and removal are separate. Installation is ${money(packageInstallPrice())} with metro Melbourne delivery included.` },
  { q: "Is a wardrobe under $500 really made to measure?", a: "Every layout starts from a set size, but you can change it. Open the layout in the 3D planner to adjust the width and the storage, then request a free measure so we confirm the sizes in your room." },
  { q: "Do I need doors?", a: `No. Every layout works as an open wardrobe. If you want doors, a sliding door set starts at ${money(cheapestDoorSet())} supply only and can be added to the same order.` },
  { q: "Can you deliver to my suburb?", a: `We deliver across metropolitan Melbourne. Delivery is ${money(DELIVERY)} flat per order without installation, and included when you add installation.` },
  { q: "Is the board thinner or lower quality on cheaper layouts?", a: "No. Every layout is made from 16 mm Classic White board. The price differs because these layouts are smaller or simpler, for example fewer drawers." },
  { q: "What if my wardrobe is bigger than the layout?", a: "Tell us the size. A wider or taller wardrobe is priced from the layout you choose, and we confirm the final price after the free measure." },
];

export default function UnderFiveHundredPage() {
  return <DocPage wide eyebrow="Affordable storage · Melbourne" title="Wardrobes under $500 in Melbourne" lead={`If you want cheap built-in wardrobes in Melbourne without a surprise at the end, start here. These ${rows.length} layouts cost under $500, supply only, and every price includes GST.`} updated="16 December 2026">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Wardrobe prices", path: "/wardrobe-prices" }, { name: "Wardrobes under $500", path: "/wardrobes-under-500" }])} />
    <JsonLd data={webPageJsonLd("Wardrobes under $500 in Melbourne", description, "/wardrobes-under-500")} />
    <JsonLd data={faqJsonLd(faqs)} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Storage layouts under $500", itemListElement: rows.map((r, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Product", name: r.name, url: siteUrl + r.url, image: siteUrl + r.image, offers: { "@type": "Offer", priceCurrency: "AUD", price: (r.supply / 100).toFixed(2), seller: orgRef } } })) }} />

    <section className="quick-answer"><p><b>The short answer.</b> Our lowest-priced layout is {cheapestPackage.name} at <b>{money(cheapestPackage.supply)}</b>, and {rows.length} layouts are under $500. Add installation for {money(packageInstallPrice())}, or delivery for {money(DELIVERY)}.</p></section>

    <section>
      <h2>The layouts under $500</h2>
      <div className="price-cards">
        {rows.map((r) => <article key={r.id} className="price-card">
          <figure><Image src={r.image} alt={`${r.name}, ${r.category.toLowerCase()} storage layout`} fill sizes="(max-width:700px) 90vw, 320px" /></figure>
          <div>
            <h3>{r.name}</h3>
            <p>{r.category} · {r.size}</p>
            <p>{r.facts}</p>
            <p className="from">{money(r.supply)}</p><p className="from-note">Supply only, including GST</p>
            <Link className="text-link" href={r.url}>View layout →</Link>
          </div>
        </article>)}
      </div>
    </section>

    <section>
      <h2>What you get for the price</h2>
      <p>Each price is for a standard white interior at the listed size, with hanging rails where shown and small fixings. Doors, delivery, installation, removal and upgrades are separate, so you only pay for what you choose.</p>
      <ul>
        <li><b>Made to measure, not a fixed catalogue size.</b> Change the layout in the 3D planner, then we confirm sizes at the free measure.</li>
        <li><b>The same board.</b> Every layout uses 16 mm Classic White board.</li>
        <li><b>Install it, or not.</b> Order supply only, or add installation for {money(packageInstallPrice())} with delivery included.</li>
      </ul>
    </section>

    <section>
      <h2>Cheap built-in wardrobes in Melbourne: how to keep the total low</h2>
      <ul>
        <li><b>Start with the interior.</b> Order the storage first and add sliding doors later, from {money(cheapestDoorSet())}.</li>
        <li><b>Choose hanging over drawers.</b> Drawers cost more to make. {cheapestPackage.name} is mostly rails.</li>
        <li><b>Keep to the standard white.</b> Other colours and timber-look boards are special order and can add cost.</li>
        <li><b>Bundle delivery.</b> Add installation and delivery is included. Without it, delivery is {money(DELIVERY)} per order.</li>
        <li><b>Plan before you order.</b> The <Link href="/wardrobe-planner">3D planner</Link> shows an indicative price as you change a layout, so you can stop where the budget stops.</li>
      </ul>
      <p>A full bedroom wardrobe with drawers, doors and installation costs more than $500. For the whole picture, see our <Link href="/wardrobe-prices">wardrobe prices</Link>, or our supplied and installed offer <Link href="/wardrobes-from-999">from $999</Link>.</p>
    </section>

    <section>
      <h2>Questions about low-cost wardrobes</h2>
      {faqs.map((f) => <FaqItem key={f.q} question={<>{f.q}</>}>{f.a}</FaqItem>)}
    </section>

    <section className="quick-answer"><p><b>Not sure which layout fits?</b> <Link href="/free-quote">Request a free measure and quote</Link> and tell us the room. We will point you to the right one.</p></section>
  </DocPage>;
}
