import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { JsonLd } from "@/components/json-ld";
import { business } from "@/lib/site-data";
import { breadcrumb, orgRef, pageMetadata, siteUrl, webPageJsonLd } from "@/lib/seo";

const description = `Call ${business.phone} or email ${business.email} to book a free wardrobe measure and quote anywhere in metropolitan Melbourne.`;
export const metadata = pageMetadata("Contact Us in Melbourne", description, "/contact");

export default function ContactPage() {
  return <DocPage eyebrow="Contact" title="Contact VT Wardrobes" lead="Call or email to book your free measure, or send the details through the quote form.">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    <JsonLd data={{ ...webPageJsonLd("Contact VT Wardrobes", description, "/contact", "ContactPage"), mainEntity: orgRef, url: siteUrl + "/contact" }} />
    <dl className="contact-grid">
      <div><dt>Phone</dt><dd><a href={business.phoneHref}>{business.phone}</a></dd></div>
      <div><dt>Email</dt><dd><a href={business.emailHref}>{business.email}</a></dd></div>
      <div><dt>Service area</dt><dd>{business.serviceArea}, Victoria</dd></div>
      <div><dt>ABN</dt><dd>{business.abn}</dd></div>
    </dl>
    <section>
      <h2>Prefer to send the details?</h2>
      <p>The quote form takes your suburb, a rough description of the space and the days that suit you for a measure. Photos and exact sizes are optional. A person from {business.name} confirms the visit.</p>
      <div className="doc-actions"><Link className="button" href="/free-quote">Request a free measure &amp; quote →</Link><Link className="text-link" href="/wardrobe-planner">Plan it in 3D first →</Link></div>
    </section>
  </DocPage>;
}
