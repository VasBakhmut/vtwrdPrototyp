import { FaqItem } from "@/components/faq-item";
import { ProductCard, type CatalogItem } from "./product-card";
import { LEAD_TIME } from "@/lib/commerce";

type Props = {
  headline: string;
  description: string[];
  idealFor: string[];
  diagram: React.ReactNode;
  diagramCaption: string;
  specs: [string, string][];
  delivery: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: CatalogItem[];
  relatedTitle: string;
};

/** Elevation sketch of a sliding door set: N overlapping panels on a top and bottom track. */
export function DoorDiagram({ panels }: { panels: number }) {
  const W = 300, H = 190, x0 = 20, x1 = 280, top = 14, bottom = 172, overlap = 8;
  const pw = (x1 - x0 + overlap * (panels - 1)) / panels;
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Elevation of ${panels} sliding doors`} className="ps-svg">
    <rect x={x0 - 6} y={top - 6} width={x1 - x0 + 12} height={bottom - top + 12} fill="none" stroke="currentColor" strokeWidth="1.2" />
    {Array.from({ length: panels }, (_, i) => <g key={i}><rect x={x0 + i * (pw - overlap)} y={top} width={pw} height={bottom - top} fill={i % 2 ? "#ffffff" : "#f3f1ec"} stroke="currentColor" strokeWidth="1" /><rect x={x0 + i * (pw - overlap) + (i % 2 ? 8 : pw - 12)} y={top + 74} width="4" height="26" fill="none" stroke="currentColor" strokeWidth=".9" /></g>)}
    <line x1={x0 - 6} x2={x1 + 6} y1={top - 6} y2={top - 6} stroke="currentColor" strokeWidth="3" /><line x1={x0 - 6} x2={x1 + 6} y1={bottom + 6} y2={bottom + 6} stroke="currentColor" strokeWidth="3" />
  </svg>;
}

export function ProductSections(p: Props) {
  const tabs = [["description", "Description"], ["specifications", "Specifications"], ["delivery", "Delivery"], ["faqs", "FAQs"]];
  return <>
    <nav className="ps-tabs" aria-label="Product information">{tabs.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}</nav>
    <section className="ps-description" id="description"><h2>{p.headline}</h2><div>{p.description.map((t) => <p key={t}>{t}</p>)}<h3>Ideal for</h3><ul>{p.idealFor.map((t) => <li key={t}>{t}</li>)}</ul></div>
      <aside className="ps-details" id="specifications"><h2>Product details</h2><div className="ps-details-grid"><figure>{p.diagram}<figcaption>{p.diagramCaption}</figcaption></figure><dl>{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></aside></section>
    <section className="ps-delivery" id="delivery"><h2>Delivery &amp; installation</h2><div>{p.delivery.map((d) => <article key={d.title}><h3>{d.title}</h3><p>{d.text}</p></article>)}<article><h3>Lead time</h3><p>Made to order in {LEAD_TIME}, from the date your measure is confirmed.</p></article></div></section>
    <section className="ps-faq" id="faqs"><h2>Frequently asked questions</h2><div>{p.faqs.map((f) => <FaqItem key={f.q} question={<>{f.q}</>}>{f.a}</FaqItem>)}</div></section>
    <section className="ps-related"><h2>{p.relatedTitle}</h2><div className="ps-related-grid">{p.related.map((r) => <ProductCard key={r.id} p={r} />)}</div></section>
  </>;
}
