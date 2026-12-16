import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { JsonLd } from "@/components/json-ld";
import { regions } from "@/lib/areas";
import { serviceContent } from "@/lib/service-content";
import { business } from "@/lib/site-data";
import { breadcrumb, pageMetadata, webPageJsonLd } from "@/lib/seo";

const description = `${business.name} designs, manufactures and installs custom wardrobes and storage across metropolitan Melbourne. ${business.yearsExperience} years of experience and ${business.projectsCompleted} completed projects.`;
export const metadata = pageMetadata("About Our Melbourne Wardrobe Team", description, "/about");

export default function AboutPage() {
  return <DocPage eyebrow="About us" title="About VT Wardrobes" lead={`${business.name} designs, manufactures and installs custom wardrobes and storage across metropolitan Melbourne, with a focus on Bayside, the South-East and the Mornington Peninsula.`}>
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    <JsonLd data={webPageJsonLd("About VT Wardrobes", description, "/about", "AboutPage")} />
    <section>
      <h2>What we do</h2>
      <p>We work on the storage in your home, from bedroom wardrobes to pantries and garages. One team handles the free measure, design, manufacture and installation.</p>
      <ul>{serviceContent.map((s) => <li key={s.slug}><Link href={"/services/" + s.slug}>{s.title}</Link></li>)}</ul>
    </section>
    <section>
      <h2>Experience</h2>
      <p>{business.name} has been designing and fitting wardrobes in Melbourne for {business.yearsExperience} years, with {business.projectsCompleted} projects completed across bedrooms, walk-ins and practical storage. Real installation photographs are on the <Link href="/projects">projects page</Link>.</p>
    </section>
    <section>
      <h2>How a project runs</h2>
      <p>We start with a free measure at your home, confirm the layout, finish and price in a written quote, then manufacture and install to the agreed design. The full sequence is on the <Link href="/how-it-works">how it works</Link> page.</p>
    </section>
    <section>
      <h2>Where we work</h2>
      <p>We service all of metropolitan Melbourne. Suburb lists are on our <Link href={"/areas/" + regions[0].slug}>{regions[0].longName}</Link> and <Link href={"/areas/" + regions[1].slug}>{regions[1].longName}</Link> pages.</p>
    </section>
    <section>
      <h2>Business details</h2>
      <p>{business.name}, ABN {business.abn}. Phone <a href={business.phoneHref}>{business.phone}</a>, email <a href={business.emailHref}>{business.email}</a>.</p>
      <div className="doc-actions"><Link className="button" href="/free-quote">Request a free measure &amp; quote →</Link><Link className="text-link" href="/contact">Contact us →</Link></div>
    </section>
  </DocPage>;
}
