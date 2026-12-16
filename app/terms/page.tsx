import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { JsonLd } from "@/components/json-ld";
import { business } from "@/lib/site-data";
import { breadcrumb, pageMetadata, webPageJsonLd } from "@/lib/seo";

const description = "Terms for using the VT Wardrobes website, requesting a free measure and quote, and placing online orders.";
export const metadata = pageMetadata("Terms and conditions", description, "/terms");

export default function TermsPage() {
  return <DocPage eyebrow="Legal" title="Terms and conditions" lead={`The terms that apply when you use this website, request a quote or order from ${business.name}.`} updated="16 December 2026">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Terms and conditions", path: "/terms" }])} />
    <JsonLd data={webPageJsonLd("Terms and conditions", description, "/terms")} />
    <section>
      <h2>About these terms</h2>
      <p>This website is operated by {business.name}, ABN {business.abn}, Melbourne, Victoria. By using it you agree to these terms. Your written quote or order confirmation may add terms for your project.</p>
    </section>
    <section>
      <h2>Layouts, the 3D planner and estimates</h2>
      <p>Ready layouts, the 3D planner and any estimate it shows are a guide to what is possible. They are not an offer. Final dimensions, materials, specification and price are confirmed in a written quote after the free measure. Images marked &ldquo;Design inspiration&rdquo; include computer-generated concepts and are not completed client projects.</p>
    </section>
    <section>
      <h2>The free measure and quote</h2>
      <p>The measure and the quote are free and carry no obligation. Your quote is based on the measurements and site conditions we record. Access, wall condition, removal of an existing wardrobe and changes to skirting or cornices can change the scope, and we list them separately.</p>
    </section>
    <section>
      <h2>Prices</h2>
      <p>Prices are in Australian dollars and include GST unless stated. VT Wardrobes has been registered for GST since 1 October 2025. The price in your written quote or order confirmation is the price that applies to your project.</p>
    </section>
    <section>
      <h2>Online orders, delivery and installation</h2>
      <p>Online payments are taken by Stripe. Delivery within metropolitan Melbourne is a flat $99 per order without installation, and is included when installation is selected. We do not deliver outside metropolitan Melbourne, and there is no pick-up. See <Link href="/shipping-and-delivery">delivery and installation</Link>. Standard installation is priced per item as shown on the product page. We check access and readiness of the opening before installing, and removal or site preparation is assessed separately.</p>
    </section>
    <section>
      <h2>Changes and cancellations</h2>
      <p>Items are made to measure once your dimensions are confirmed. You can cancel an order until the factory has finished making it. After that, and once a design is approved and paid for, it cannot be returned or exchanged for change of mind. Refunds, where due, are paid through Stripe after we check the order. Faults that are ours are repaired or replaced at no cost under our 5-year warranty. See <Link href="/returns-and-refunds">returns, refunds and warranty</Link>. Nothing in these terms limits your rights under the Australian Consumer Law, including the consumer guarantees.</p>
    </section>
    <section>
      <h2>Using the website</h2>
      <p>Content on this site, including text, photographs and drawings, belongs to {business.name} or its licensors. You may use it to plan your own project and to contact us, but not to copy or resell it. We take care to keep the site accurate and available, but to the extent the law allows we are not liable for loss that results from relying on general information on it.</p>
    </section>
    <section>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Victoria, Australia.</p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={business.emailHref}>{business.email}</a>. See also our <Link href="/privacy">privacy policy</Link>.</p>
    </section>
  </DocPage>;
}
