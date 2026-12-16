import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { JsonLd } from "@/components/json-ld";
import { regions } from "@/lib/areas";
import { DELIVERY, money } from "@/lib/price-content";
import { business } from "@/lib/site-data";
import { breadcrumb, pageMetadata, webPageJsonLd } from "@/lib/seo";

const description = `Delivery and installation across metropolitan Melbourne. Flat ${money(DELIVERY)} delivery without installation, included with installation. No pick-up.`;
export const metadata = pageMetadata("Delivery & Installation Melbourne", description, "/shipping-and-delivery");

export default function ShippingPage() {
  return <DocPage eyebrow="Delivery" title="Delivery and installation" lead="Where we deliver, what it costs and what happens after your order is made. All prices are in Australian dollars and include GST." updated="16 December 2026">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Delivery and installation", path: "/shipping-and-delivery" }])} />
    <JsonLd data={webPageJsonLd("Delivery and installation", description, "/shipping-and-delivery")} />
    <section>
      <h2>Where we deliver</h2>
      <p>We deliver and install within metropolitan Melbourne only. We do not deliver outside it. That includes {regions.map((r, i) => <span key={r.slug}>{i > 0 ? (i === regions.length - 1 ? " and " : ", ") : ""}<Link href={"/areas/" + r.slug}>{r.longName}</Link></span>)}.</p>
      <p>If you are not sure that your address is covered, ask before you order: <a href={business.phoneHref}>{business.phone}</a> or <a href={business.emailHref}>{business.email}</a>.</p>
    </section>
    <section>
      <h2>What delivery costs</h2>
      <ul>
        <li><b>Without installation:</b> a flat {money(DELIVERY)} per order, including GST.</li>
        <li><b>With installation:</b> delivery is included.</li>
      </ul>
      <p>The cart shows the delivery amount before you pay. There is no other delivery charge and no free-delivery threshold.</p>
    </section>
    <section>
      <h2>How it is delivered</h2>
      <p>We deliver in our own vehicle. We do not use couriers, and we do not offer pick-up, so you cannot collect an order from us.</p>
    </section>
    <section>
      <h2>How long it takes</h2>
      <p>Every order is made to measure. The steps are:</p>
      <ul>
        <li><b>Design and measure.</b> Your sizes and design are agreed with you before anything is made.</li>
        <li><b>Production.</b> We give the production time in your written quote.</li>
        <li><b>Delivery.</b> About 2 to 3 days after your order has been made.</li>
        <li><b>Installation.</b> If you chose installation, we book it with you personally, usually 2 to 3 days after the order is ready to install.</li>
      </ul>
    </section>
    <section>
      <h2>Before delivery or installation</h2>
      <p>Tell us about stairs, lifts, narrow doors and parking. They affect how the order reaches the room. We check access and the readiness of the opening before installing. Removal of an existing wardrobe and any site preparation are assessed separately and agreed with you first.</p>
    </section>
    <section>
      <h2>If something is wrong on delivery</h2>
      <p>Tell us as soon as you notice a problem. If we made a mistake, we put it right at no cost to you. See <Link href="/returns-and-refunds">returns, refunds and warranty</Link>.</p>
    </section>
  </DocPage>;
}
