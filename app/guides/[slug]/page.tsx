import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/lib/guides";
import { JsonLd } from "@/components/json-ld";
import { FaqItem } from "@/components/faq-item";
import { PriceTable } from "@/components/price-table";
import { breadcrumb, faqJsonLd, orgRef, pageMetadata, siteUrl } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return guides.map((g) => ({ slug: g.slug })); }

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  return guide ? pageMetadata(guide.metaTitle ?? guide.title, guide.description, "/guides/" + guide.slug, guide.image) : {};
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();
  const path = "/guides/" + guide.slug;
  return <main id="main" className="guide-page">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: guide.title, path }])} />
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description,
      image: siteUrl + guide.image, datePublished: guide.datePublished, dateModified: guide.dateModified, inLanguage: "en-AU",
      author: orgRef, publisher: orgRef, mainEntityOfPage: siteUrl + path,
    }} />
    {guide.faqs && <JsonLd data={faqJsonLd(guide.faqs)} />}
    <header>
      <div><p className="eyebrow">VT wardrobe guide <span /></p><h1>{guide.title}</h1><p>{guide.description}</p><p className="doc-meta">Updated <time dateTime={guide.dateModified}>{new Date(guide.dateModified).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}</time></p></div>
      <figure><Image src={guide.image} alt={guide.imageAlt} fill priority sizes="45vw" /></figure>
    </header>
    <article>
      {guide.sections.map((s, i) => <section key={s.h}><b>{String(i + 1).padStart(2, "0")}</b><div><h2>{s.h}</h2><p>{s.p}</p>{s.bullets && <ul className="guide-bullets">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}{s.table && <div className="guide-table"><PriceTable caption={s.table.caption} head={s.table.head} rows={s.table.rows} note={s.table.note} /></div>}</div></section>)}
      {guide.faqs && <section className="guide-faq"><h2>Questions about this topic</h2>{guide.faqs.map((f) => <FaqItem key={f.q} question={<>{f.q}</>}>{f.a}</FaqItem>)}</section>}
      {guide.related && <nav className="guide-related" aria-label="Related pages"><h2>Related</h2><ul>{guide.related.map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}</ul></nav>}
      <aside><p>Every home and opening is different.</p><h2>Get the final details confirmed in your room.</h2><Link className="button" href="/free-quote">Request a free measure →</Link></aside>
    </article>
  </main>;
}
