import Link from 'next/link';
import { notFound } from 'next/navigation';
import { readyProducts, findReadyProduct, packageQuestions } from '@/lib/ready-products';
import { findProduct, products } from '@/lib/commerce';
import { itemFor } from '@/lib/catalog-items';
import { productJsonLd } from '@/lib/product-seo';
import { pageMetadata, breadcrumb } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ProductView } from '@/components/product-view';
import { ProductSections } from '@/components/product-sections';
import { ProductDiagram } from '@/components/product-diagram';
import { getRun } from '@/lib/planner-layouts';
import './../templates.css';
import '../../shop.css';
import '../../catalog.css';

export function generateStaticParams() { return readyProducts.map((p) => ({ slug: p.id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = findReadyProduct(slug); return p ? pageMetadata(p.name + ' Storage Package', p.description, '/ready-layouts/' + p.id, p.image) : {}; }

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, p = findReadyProduct(slug); if (!p) notFound();
  const cabinet = p.category === 'Freestanding';
  const d = p.design; const product = findProduct('pkg:' + p.id)!;
  const walls = d.shape === 'U-shaped' ? 'three walls' : d.shape === 'L-shaped' ? 'two walls' : 'one wall';
  const specs: [string, string][] = [['Wall A', d.width + ' mm'], ...(d.shape !== 'Straight' ? [['Left wall B', d.wallB + ' mm'] as [string, string]] : []), ...(d.shape === 'U-shaped' ? [['Right wall C', d.wallC + ' mm'] as [string, string]] : []), ['Opening height', d.height + ' mm'], ['Recommended clear depth', d.depth + ' mm'], [cabinet ? 'Cabinet depth' : 'Shelf depth', cabinet ? '600 mm' : '445 mm'], ...(cabinet ? [['Cabinet top height', '1800 mm'], ['Hinged doors', '3 nominal 600 mm leaves'], ['Plinth', '100 mm']] as [string,string][] : []), ['Board', '16 mm, Classic White standard'], ['Sections', String(p.counts.sections)]];
  const highlights = [`${p.counts.sections} storage sections across ${walls}`, ...(p.counts.rails ? [`${p.counts.rails} hanging rails`] : []), ...(p.counts.drawers ? [`${p.counts.drawers} drawers in four-drawer units`] : p.counts.shelves ? [`${p.counts.shelves} internal shelves`] : []), 'Adjustable in the 3D planner'];
  const related = products.filter((x) => x.kind === 'package' && x.id !== product.id && x.category === product.category).concat(products.filter((x) => x.kind === 'package' && x.id !== product.id && x.category !== product.category)).slice(0, 3);
  return <main id="main" className="product-page pv-page">
    <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Ready layouts', path: '/ready-layouts' }, { name: p.name, path: '/ready-layouts/' + p.id }])} />
    <JsonLd data={productJsonLd(product, p.body, { additionalProperty: [{ '@type': 'PropertyValue', name: 'Configuration', value: d.shape }, { '@type': 'PropertyValue', name: 'Starting finish', value: d.finish }] })} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: packageQuestions.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }} />
    <nav className="catalog-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><Link href="/ready-layouts">Ready layouts</Link><span aria-hidden>/</span><span>{p.name}</span></nav>
<ProductView productId={product.id} design={d} quoteHref={'/free-quote?package=' + p.id} planHref={'/wardrobe-planner?template=' + p.id} highlights={highlights} crossSell={p.category === 'Built-in' ? { title: 'Add sliding doors to finish it', text: 'Add these cabinets to your cart, then choose your doors on the Sliding doors page. Order both together and you pay one delivery, and standard installation can be added to each item.', href: '/sliding-doors', label: 'Choose sliding doors →' } : undefined} included={['Free measure', 'Storage in 16 mm board', ...(cabinet ? ['Full carcass, back, base and plinth', 'Three hinged fronts in the quoted scope'] : []), ...(p.counts.rails ? ['Hanging rails'] : []), 'Standard small fixings']} />
    <ProductSections headline="What this layout includes." description={[p.body, cabinet ? 'The complete cabinet and selected facade are priced together after confirmation. No interior-only price is presented as the cost of the whole cabinet.' : 'The displayed price is for the standard white interior at the listed dimensions, including GST, hanging rails where shown and standard small fixings. Doors, delivery, installation, removal and upgrades are separate. Changes made in the 3D planner are quoted separately.', 'Dimensions describe this starting design, not a guaranteed fit. We check clearances, walls, supports and door access at your measure, then manufacture to the confirmed layout.']}
      idealFor={[`${p.category} spaces laid out across ${walls}`, 'Starting from a proven layout and adjusting it in 3D', 'Having measuring, making and installing handled by one team']}
      diagram={<ProductDiagram design={d}/>} diagramCaption="All active walls of this layout"
      specs={specs}
      delivery={[{ title: 'Delivery', text: 'A flat $99 per order within metropolitan Melbourne without installation. Delivery is included when installation is selected.' }, { title: 'Measure first', text: 'A free on-site measure confirms your dimensions before anything is made. Changes to the layout are agreed at the measure.' }, { title: 'Installation', text: 'Add standard installation for $500 per package including GST. We check access and whether the opening is ready. Removal, repairs and other preparation are assessed separately before work.' }]}
      faqs={packageQuestions.map((f) => ({ q: f.question, a: f.answer }))} related={related.map(itemFor)} relatedTitle="More layouts you may like" />
  </main>;
}
