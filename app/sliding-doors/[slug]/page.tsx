import Link from 'next/link';
import { notFound } from 'next/navigation';
import { doorOptions, findDoorOption } from '@/lib/door-options';
import { doorContent } from '@/lib/door-content';
import { findProduct, products } from '@/lib/commerce';
import { itemFor } from '@/lib/catalog-items';
import { productJsonLd } from '@/lib/product-seo';
import { breadcrumb, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ProductView } from '@/components/product-view';
import { DoorDiagram, ProductSections } from '@/components/product-sections';
import '../../ready-layouts/templates.css';
import '../../shop.css';
import '../../catalog.css';

export function generateStaticParams() { return doorOptions.map((d) => ({ slug: d.id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const d = findDoorOption(slug);
  return d ? pageMetadata(d.name + ' | Sliding Wardrobe Doors Melbourne', d.description + ' Made to measure, installed across metropolitan Melbourne.', '/sliding-doors/' + d.id, d.image) : {};
}

export default async function DoorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const d = findDoorOption(slug); const c = doorContent[slug]; const product = findProduct('door:' + slug);
  if (!d || !c || !product) notFound();
  const related = products.filter((p) => p.kind === 'door' && p.id !== product.id);
  return <main id="main" className="product-page pv-page">
    <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Sliding doors', path: '/sliding-doors' }, { name: d.name, path: '/sliding-doors/' + d.id }])} />
    <JsonLd data={productJsonLd(product, d.description + ' ' + c.overview[0], { additionalProperty: [{ '@type': 'PropertyValue', name: 'Finish', value: d.finish }] })} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
    <nav className="catalog-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><Link href="/sliding-doors">Sliding doors</Link><span aria-hidden>/</span><span>{d.name}</span></nav>
    <ProductView productId={product.id} quoteHref={'/free-quote?door=' + d.id} included={['Doors', 'Top and bottom tracks', 'Fixings', 'Instructions']} highlights={['Smooth sliding operation', 'Five standard widths, 1200 to 3500 mm', '2400 mm high', 'Supply only, with optional installation']} crossSell={{ title: 'Need the inside as well?', text: 'Add a ready layout for the inside of the wardrobe. Order both together and you pay one delivery, and standard installation can be added to each item.', href: '/ready-layouts', label: 'Browse ready layouts →' }} />
    <ProductSections headline={c.headline} description={c.overview} idealFor={c.idealFor}
      diagram={<DoorDiagram panels={d.panels} />} diagramCaption={`Example: ${d.panels} doors`}
      specs={[['Height', '2400 mm'], ['Widths', '1200, 1800, 2400, 2600, 3500 mm'], ['Doors', '2 up to 2400 mm, 3 from 2600 mm'], ['Track system', 'Top & bottom'], ['Finish', d.finish], ['Supply', 'Supply only; optional standard installation']]}
      delivery={[{ title: 'Delivery', text: 'Metro Melbourne delivery is $99 per order without installation, or included when installation is selected.' }, { title: 'Measure first', text: 'We confirm your opening at a free on-site measure before the doors are made, so they fit your wardrobe.' }, { title: 'Installation', text: 'Standard installation is $100 for a 2-door set or $200 for a 3-door set, including GST and metro delivery. We check access and readiness; removal and site preparation are assessed separately.' }]}
      faqs={c.faqs} related={related.map(itemFor)} relatedTitle="You may also like" />
  </main>;
}
