import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { JsonLd } from "@/components/json-ld";
import { business } from "@/lib/site-data";
import { breadcrumb, pageMetadata, webPageJsonLd } from "@/lib/seo";

const description = "How VT Wardrobes collects, uses and protects personal information from quote requests, the 3D planner and online orders.";
export const metadata = pageMetadata("Privacy policy", description, "/privacy");

export default function PrivacyPage() {
  return <DocPage eyebrow="Legal" title="Privacy policy" lead={`How ${business.name} handles personal information collected through this website.`} updated="16 December 2026">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Privacy policy", path: "/privacy" }])} />
    <JsonLd data={webPageJsonLd("Privacy policy", description, "/privacy")} />
    <section>
      <h2>Who we are</h2>
      <p>{business.name} (ABN {business.abn}) designs, manufactures and installs custom wardrobes and storage in Melbourne, Victoria. We aim to handle personal information in line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles. You can reach us at <a href={business.emailHref}>{business.email}</a> or on <a href={business.phoneHref}>{business.phone}</a>.</p>
    </section>
    <section>
      <h2>What we collect</h2>
      <ul>
        <li><strong>Quote requests:</strong> your name, phone, email, suburb or postcode, property type, room dimensions, site notes, storage preferences, preferred contact method and measure times, and any photos you attach.</li>
        <li><strong>Planner designs:</strong> the layout you build in the 3D planner is saved in your browser on your device. It is sent to us only if you request a quote with it.</li>
        <li><strong>Cart and saved items:</strong> held in your browser on your device.</li>
        <li><strong>Online orders:</strong> name, billing and delivery address, phone and email, collected at checkout. Card details are entered with our payment provider, Stripe, and are not stored by us.</li>
        <li><strong>Technical data:</strong> like most websites, our hosting provider may log your IP address, browser type and the pages requested.</li>
      </ul>
    </section>
    <section>
      <h2>Why we use it</h2>
      <p>We use your information to reply to your enquiry, arrange and carry out the free measure, prepare your quote, manufacture and install your project, process and deliver orders, keep the records the law requires, and keep the website working and secure.</p>
    </section>
    <section>
      <h2>Who we share it with</h2>
      <p>We do not sell personal information. We share it with Stripe to take payment, and with providers that host this website, store quote requests or deliver email and messages for us, only so they can provide those services. We may also disclose information where the law requires it.</p>
    </section>
    <section>
      <h2>Overseas processing</h2>
      <p>Some of these providers, including Stripe, may store or process information outside Australia.</p>
    </section>
    <section>
      <h2>Cookies and local storage</h2>
      <p>See our <Link href="/cookies">cookie policy</Link>.</p>
    </section>
    <section>
      <h2>Keeping information safe</h2>
      <p>We take reasonable steps to protect personal information from misuse, loss and unauthorised access. We keep enquiry and project details only as long as we need them for the purposes above and for records we are required to keep.</p>
    </section>
    <section>
      <h2>Access, corrections and complaints</h2>
      <p>You can ask to see or correct the personal information we hold about you by emailing <a href={business.emailHref}>{business.email}</a>. If you have a complaint, write to us first and we will respond. If you are not satisfied, you can contact the Office of the Australian Information Commissioner at oaic.gov.au.</p>
    </section>
    <section>
      <h2>Changes to this policy</h2>
      <p>We will update this page when our practices change, for example when we add analytics. The date at the top shows the latest version.</p>
    </section>
  </DocPage>;
}
