import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/doc-page";
import { FaqItem } from "@/components/faq-item";
import { JsonLd } from "@/components/json-ld";
import { areaHref, areas, findArea, findRegion } from "@/lib/areas";
import { findProjectCase } from "@/lib/project-cases";
import { serviceContent } from "@/lib/service-content";
import { findSuburbPage } from "@/lib/suburb-pages";
import { breadcrumb, faqJsonLd, orgRef, pageMetadata, siteUrl, webPageJsonLd } from "@/lib/seo";
import "../areas.css";

type Params = { params: Promise<{ region: string; suburb: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return areas.map((a) => ({ region: a.regionSlug, suburb: a.slug })); }

const lookup = async (params: Params["params"]) => {
  const { region, suburb } = await params;
  const area = findArea(suburb);
  const copy = findSuburbPage(suburb);
  if (!area || !copy || area.regionSlug !== region) return null;
  return { area, copy, region: findRegion(region)! };
};

export async function generateMetadata({ params }: Params) {
  const found = await lookup(params);
  if (!found) return {};
  const { area, copy } = found;
  return pageMetadata(`${area.name} Wardrobes & Walk-in Robes`, copy.metaDescription, areaHref(area), findProjectCase(area.project)?.image);
}

export default async function SuburbPage({ params }: Params) {
  const found = await lookup(params);
  if (!found) notFound();
  const { area, copy, region } = found;
  const project = findProjectCase(area.project)!;
  const path = areaHref(area);
  const services = copy.services.map((s) => serviceContent.find((x) => x.slug === s)).filter((s): s is (typeof serviceContent)[number] => !!s);
  const nearby = copy.nearby.map((n) => findArea(n)).filter((n): n is NonNullable<ReturnType<typeof findArea>> => !!n);

  return <DocPage wide eyebrow={`${region.longName} · ${area.name}`} title={`Custom wardrobes in ${area.name}`} lead={copy.lead}>
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: region.longName, path: "/areas/" + region.slug }, { name: area.name, path }])} />
    <JsonLd data={webPageJsonLd(`Custom wardrobes in ${area.name}`, copy.metaDescription, path)} />
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Service", name: `Custom wardrobes in ${area.name}`,
      serviceType: "Custom wardrobe design, manufacture and installation", url: siteUrl + path, provider: orgRef,
      areaServed: { "@type": "Place", name: `${area.name}, Victoria, Australia` },
    }} />
    <JsonLd data={faqJsonLd(copy.faqs)} />

    <div className="doc-actions"><Link className="button" href="/free-quote">Free measure in {area.name} →</Link><Link className="text-link" href="/wardrobe-planner">Design yours in 3D →</Link></div>

    <section>
      <h2>Storage for {area.name} homes</h2>
      {copy.local.map((p) => <p key={p}>{p}</p>)}
    </section>

    <section>
      <h2>Three ideas that suit {area.name}</h2>
      <ul>{copy.ideas.map((i) => <li key={i.title}><b>{i.title}.</b> {i.text}</li>)}</ul>
    </section>

    <section className="suburb-example">
      <figure><Image src={project.image} alt={project.alt} fill sizes="(max-width:700px) 90vw, 420px" /></figure>
      <div>
        <h2>A portfolio example</h2>
        <p>{copy.projectNote}</p>
        <Link className="text-link" href={"/projects/" + project.slug}>See the project: {project.title} →</Link>
        <p className="price-note">Portfolio example. Location not published.</p>
      </div>
    </section>

    <section>
      <h2>Services in {area.name}</h2>
      <ul>{services.map((s) => <li key={s.slug}><Link href={"/services/" + s.slug}>{s.title}</Link></li>)}<li><Link href="/wardrobe-prices">Published wardrobe prices</Link></li></ul>
    </section>

    <section>
      <h2>Questions from {area.name} homes</h2>
      {copy.faqs.map((f) => <FaqItem key={f.q} question={<>{f.q}</>}>{f.a}</FaqItem>)}
    </section>

    <section>
      <h2>Nearby suburbs</h2>
      <ul>{nearby.map((n) => <li key={n.slug}><Link href={areaHref(n)}>Wardrobes in {n.name}</Link></li>)}<li><Link href={"/areas/" + region.slug}>All {region.longName} suburbs</Link></li></ul>
    </section>
  </DocPage>;
}
