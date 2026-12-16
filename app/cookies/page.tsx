import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { JsonLd } from "@/components/json-ld";
import { business } from "@/lib/site-data";
import { breadcrumb, pageMetadata, webPageJsonLd } from "@/lib/seo";

const description = "What the VT Wardrobes website stores in your browser, and which third parties set cookies during checkout.";
export const metadata = pageMetadata("Cookie policy", description, "/cookies");

export default function CookiesPage() {
  return <DocPage eyebrow="Legal" title="Cookie policy" lead={`What ${business.name} stores in your browser, and why.`} updated="16 December 2026">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Cookie policy", path: "/cookies" }])} />
    <JsonLd data={webPageJsonLd("Cookie policy", description, "/cookies")} />
    <section>
      <h2>Advertising and analytics</h2>
      <p>At the time of writing this website does not set advertising or analytics cookies. If we add analytics, we will update this page and ask for your consent where the law requires it.</p>
    </section>
    <section>
      <h2>What the site stores on your device</h2>
      <p>The site uses your browser&rsquo;s local storage, not cookies, to remember things you chose. This information stays on your device and is not sent to us unless you submit a form.</p>
      <ul>
        <li>Your cart, so it is still there when you return.</li>
        <li>Your latest 3D planner design, so you can continue where you stopped.</li>
        <li>Items you have saved on product pages.</li>
      </ul>
      <p>You can remove this information at any time by clearing site data in your browser settings.</p>
    </section>
    <section>
      <h2>Checkout</h2>
      <p>Online payment is handled on pages hosted by Stripe. Stripe may set its own cookies there, under its own policies.</p>
    </section>
    <section>
      <h2>More information</h2>
      <p>See our <Link href="/privacy">privacy policy</Link>, or email <a href={business.emailHref}>{business.email}</a>.</p>
    </section>
  </DocPage>;
}
