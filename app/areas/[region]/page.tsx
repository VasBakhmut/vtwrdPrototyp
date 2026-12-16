import { FaqItem } from "@/components/faq-item";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { areaHref, areas, findRegion, regions } from "@/lib/areas";
import { findProjectCase } from "@/lib/project-cases";
import { business } from "@/lib/site-data";
import { JsonLd } from "@/components/json-ld";
import { breadcrumb, faqJsonLd, orgRef, pageMetadata, siteUrl, webPageJsonLd } from "@/lib/seo";
import "./areas.css";

type Params = { params: Promise<{ region: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return regions.map((r) => ({ region: r.slug })); }

export async function generateMetadata({ params }: Params) {
  const { region } = await params;
  const r = findRegion(region);
  if (!r) return {};
  return pageMetadata(`Custom Wardrobes ${r.longName}`, r.metaDescription, "/areas/" + r.slug, findProjectCase(r.heroProject)?.image);
}

export default async function AreaPage({ params }: Params) {
  const { region } = await params;
  const r = findRegion(region);
  if (!r) notFound();
  const hero = findProjectCase(r.heroProject)!;
  const suburbs = areas.filter((a) => a.regionSlug === r.slug);
  const others = regions.filter((x) => x.slug !== r.slug);
  const path = "/areas/" + r.slug;

  return <main id="main" className="area-page">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: r.longName, path }])} />
    <JsonLd data={webPageJsonLd(`Custom wardrobes in ${r.longName}`, r.metaDescription, path)} />
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Service", name: `Custom wardrobes in ${r.longName}`,
      serviceType: "Custom wardrobe design, manufacture and installation", url: siteUrl + path, provider: orgRef,
      areaServed: suburbs.map((a) => ({ "@type": "Place", name: `${a.name}, Victoria` })),
    }} />
    <JsonLd data={faqJsonLd(r.faqs)} />

    <header className="area-hero">
      <div>
        <p className="eyebrow">{r.longName} <span /></p>
        <h1>Custom wardrobes<br />in {r.longName}.</h1>
        <p>{r.answer}</p>
        <div><Link className="button" href="/free-quote">Get a free measure &amp; quote →</Link><Link className="text-link" href="/wardrobe-planner">Design yours in 3D →</Link></div>
      </div>
      <figure><Image src={hero.image} alt={hero.alt} fill priority sizes="50vw" /><figcaption>Real installation · portfolio example</figcaption></figure>
    </header>

    <section className="service-proof" aria-label="About VT Wardrobes">
      <div><strong>{business.yearsExperience} years&rsquo;</strong><span>experience</span></div>
      <div><strong>{business.projectsCompleted}</strong><span>completed projects</span></div>
      <div><strong>Free</strong><span>measure and quote</span></div>
    </section>

    <section className="section area-guide">
      <div><p className="eyebrow">Local wardrobe guide <span /></p><h2>Planning storage in {r.longName}.</h2></div>
      <div>
        {r.intro.map((p) => <p key={p}>{p}</p>)}
        <h3>Popular options</h3>
        <ul><li>Built-in wardrobes with sliding or hinged doors</li><li>Walk-in wardrobes in straight, L-shaped and U-shaped layouts</li><li>Wardrobe interiors with shelves, hanging and four-drawer units</li><li>Pantry, linen, garage and bedroom cabinetry</li></ul>
      </div>
    </section>

    <section className="section area-suburbs" aria-labelledby="suburbs-title">
      <p className="eyebrow">Suburbs we cover <span /></p>
      <h2 id="suburbs-title">{suburbs.length} suburbs in {r.longName}.</h2>
      <p className="area-suburbs-note">Each suburb has its own page. The photographs are real installations from our portfolio; their locations are not published, so they are examples of the approach, not jobs in that suburb.</p>
      <ul className="area-chips" aria-label={`${r.longName} suburbs`}>{suburbs.map((a) => <li key={a.slug}><Link href={areaHref(a)}>{a.name}</Link></li>)}</ul>
      <div className="area-suburb-grid">{suburbs.map((a) => {
        const project = findProjectCase(a.project)!;
        return <article className="area-suburb" id={a.slug} key={a.slug}>
          <figure><Image src={project.image} alt={project.alt} fill sizes="(max-width:560px) 90vw, (max-width:1000px) 30vw, 18vw" /></figure>
          <div>
            <h3>Custom wardrobes in {a.name}</h3>
            <p>{a.note}</p>
            <Link className="text-link" href={areaHref(a)}>Wardrobes in {a.name} →</Link>
            <small>Portfolio example. Location not published.</small>
          </div>
        </article>;
      })}</div>
    </section>

    <section className="section faq-final">
      <div><p className="eyebrow">Wardrobes in {r.longName} <span /></p><h2>Before requesting a measure.</h2></div>
      <div>
        {r.faqs.map((f) => <FaqItem key={f.q} question={<>{f.q}</>}>{f.a}</FaqItem>)}
        <FaqItem question={<>Do you also work in {others.map((o) => o.longName).join(" and ")}?</>}>Yes. See the suburbs in {others.map((o, i) => <span key={o.slug}>{i > 0 ? " and " : ""}<Link className="text-link" href={"/areas/" + o.slug}>{o.longName}</Link></span>)}, or tell us your suburb when you request a measure.</FaqItem>
      </div>
    </section>
  </main>;
}
