import { FaqItem } from "@/components/faq-item";
import Image from 'next/image';
import { CollectionHero } from '@/components/collection-hero';
import Link from 'next/link';
import { ProductCatalog } from '@/components/product-catalog';
import { packageItems } from '@/lib/catalog-items';
import '../catalog.css';
import { JsonLd } from '@/components/json-ld';
import { packageQuestions,readyProducts } from '@/lib/ready-products';
import { pageMetadata,siteUrl,breadcrumb,faqJsonLd } from '@/lib/seo';
import './templates.css';
export const metadata=pageMetadata('Wardrobe & Storage Packages Melbourne','Explore pre-designed built-in wardrobes, walk-ins, pantry and garage storage. View each package, customise in 3D and request a free Melbourne measure.','/ready-layouts','/images/layouts/walkin-u-photo-v2.webp');
export default function ReadyLayouts(){return <main id="main" className="catalog-page collection-page">
<JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:'Wardrobe & storage packages',url:siteUrl+'/ready-layouts',mainEntity:{'@type':'ItemList',itemListElement:readyProducts.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:siteUrl+'/ready-layouts/'+p.id}))}}}/>
<JsonLd data={breadcrumb([{name:'Home',path:'/'},{name:'Ready layouts',path:'/ready-layouts'}])}/>
<JsonLd data={faqJsonLd(packageQuestions.map(q=>({q:q.question,a:q.answer})))}/>
<CollectionHero eyebrow="Ready layouts · made to measure" title="Find a layout. Make it yours." description="Start with a complete wardrobe, pantry or garage layout. Adjust it in 3D, then let us measure and confirm the fit." image="/images/layouts/walkin-u-photo-v2.webp" alt="Open U-shaped walk-in wardrobe design inspiration" label="Design inspiration" href="#packages" action="Browse the layouts" facts={[readyProducts.length+' editable starting layouts','Made and installed in Melbourne','Free measure & quote']}/>
<ProductCatalog id="packages" label="Storage packages" noun="packages" groups={['Built-in','Walk-in','Pantry','Garage','Freestanding']} items={packageItems()}/>
<section className="catalog-how"><div className="catalog-how-image"><Image src="/images/layouts/niche-shoes-construction-v3.webp" alt="Niche wardrobe layout with shoe shelves and drawers" fill sizes="(max-width:800px) 100vw,40vw"/><span>Design inspiration</span></div><div className="catalog-how-copy"><p className="eyebrow">Your layout. Your way.</p><h2>Keep the idea.<br/>Change the details.</h2><ol><li><b>01</b><div><h3>Choose a layout</h3><p>Compare storage combinations and starting dimensions.</p></div></li><li><b>02</b><div><h3>Adjust it in 3D</h3><p>Set your wall sizes and change the sections to suit what you store.</p></div></li><li><b>03</b><div><h3>Confirm it with us</h3><p>Request a free measure. We check the fit and send your quote before manufacture.</p></div></li></ol><Link className="text-link" href="/wardrobe-planner">Open the 3D planner →</Link></div></section>
<section className="catalog-faq"><div><p className="eyebrow">Before you choose</p><h2>A few useful answers.</h2><Link href="/guides/wardrobe-cost-melbourne" className="text-link">Read our wardrobe cost guide →</Link></div><div>{packageQuestions.map(q=><FaqItem key={q.question} question={<>{q.question}</>}>{q.answer}</FaqItem>)}</div></section>
</main>;}
