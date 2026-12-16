import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { JsonLd } from "@/components/json-ld";
import { business } from "@/lib/site-data";
import { breadcrumb, pageMetadata, webPageJsonLd } from "@/lib/seo";

const description = "Made-to-measure wardrobes: how approval, cancellation and refunds work, and our 5-year warranty on faults that are ours. Your consumer rights apply.";
export const metadata = pageMetadata("Returns, Refunds & Warranty", description, "/returns-and-refunds");

export default function ReturnsPage() {
  return <DocPage eyebrow="Returns and warranty" title="Returns, refunds and warranty" lead="Every order is made to your measurements. Here is what that means for changes, cancellation, refunds and our warranty." updated="16 December 2026">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Returns, refunds and warranty", path: "/returns-and-refunds" }])} />
    <JsonLd data={webPageJsonLd("Returns, refunds and warranty", description, "/returns-and-refunds")} />
    <section>
      <h2>No returns for made-to-measure orders</h2>
      <p>We do not accept returns or exchanges for change of mind. Before anything is made, your design and sizes are agreed with you, so you see exactly what you are buying. Once the design is approved, paid for and made by the factory, it cannot be returned.</p>
    </section>
    <section>
      <h2>Before we make it</h2>
      <p>If we have got something wrong in the design or the measurements, tell us before production and we correct it. Please check your design and sizes carefully when we send them for approval.</p>
    </section>
    <section>
      <h2>Cancelling an order</h2>
      <p>You can cancel an order until the factory has finished making it. Contact us as early as you can: <a href={business.emailHref}>{business.email}</a> or <a href={business.phoneHref}>{business.phone}</a>. After the factory has finished making the order, it can no longer be cancelled.</p>
    </section>
    <section>
      <h2>Refunds</h2>
      <p>When a refund is due, for example after a cancellation in time, we check the order and then pay the refund back through Stripe, the same system that took your payment. Checking and processing take us up to 3 to 5 days. Your bank or card provider may need extra time to show it. A repair or replacement of a fault that is ours costs you nothing, including any freight.</p>
    </section>
    <section id="warranty">
      <h2>5-year warranty</h2>
      <p>If there is a quality problem and it is our fault, we replace or repair it at no cost to you, for 5 years. We do not cover damage that you or someone else caused, such as a broken door, drawer or shelf.</p>
      <p>To make a claim, contact us on the email or phone number below.</p>
    </section>
    <section>
      <h2>Your consumer rights</h2>
      <p>Nothing on this page limits your rights under the Australian Consumer Law, including the consumer guarantees. Where those guarantees apply, you are entitled to a repair, replacement or refund, whatever this page says.</p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>Questions about an order: <a href={business.emailHref}>{business.email}</a> or <a href={business.phoneHref}>{business.phone}</a>. See also <Link href="/shipping-and-delivery">delivery and installation</Link> and our <Link href="/terms">terms</Link>.</p>
    </section>
  </DocPage>;
}
