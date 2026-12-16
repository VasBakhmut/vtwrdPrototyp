import Image from 'next/image';
import Link from 'next/link';
import { spaces } from '@/lib/spaces';
import { CollectionHero } from '@/components/collection-hero';
import { JsonLd } from '@/components/json-ld';
import { serviceContent } from '@/lib/service-content';
import { breadcrumb,pageMetadata,siteUrl,webPageJsonLd } from '@/lib/seo';
export const metadata=pageMetadata('Wardrobe & Storage Services Melbourne','Built-in wardrobes, walk-in rooms, pantry shelving, garage storage and bedroom cabinetry. Design, manufacture and installation across Melbourne.','/services');
const description='Built-in wardrobes, walk-in rooms, pantry shelving, garage storage and bedroom cabinetry. Design, manufacture and installation across Melbourne.';
export default function Services(){return <main id="main" className="services-index">
<JsonLd data={breadcrumb([{name:'Home',path:'/'},{name:'Services',path:'/services'}])}/><JsonLd data={{...webPageJsonLd('Wardrobe and storage services',description,'/services','CollectionPage'),mainEntity:{'@type':'ItemList',itemListElement:serviceContent.map((s,i)=>({'@type':'ListItem',position:i+1,name:s.title,url:siteUrl+'/services/'+s.slug}))}}}/>
<CollectionHero eyebrow="Our services · Melbourne" title="Storage for the spaces you live in." description="From bedroom wardrobes to pantry shelves, we design, manufacture and install storage around your room." image="/images/hero-wardrobe-v2.webp" alt="Bedroom wardrobe design inspiration" label="Design inspiration" href="#our-spaces" action="Find your space" facts={['Design + manufacture + installation','Metropolitan Melbourne','Free measure & quote']}/>
<section id="our-spaces" className="section spaces-section"><div className="section-heading"><div><p className="eyebrow">Our spaces</p><h2>Choose your room.</h2></div><p>Find storage for your bedroom, pantry or garage.<br/>Explore the options and the details we check at your measure.</p></div><div className="spaces-grid">{spaces.map(([title,image,label,slug])=><Link href={'/services/'+slug} className="space-card" key={slug}><div><Image src={image} alt={title+' storage'} fill sizes="(max-width:700px) 50vw,25vw"/></div><h3>{title}<span aria-hidden>↗</span></h3><small>{label}</small></Link>)}</div><div className="service-extra"><p>Updating an existing wardrobe frontage?</p><Link className="text-link" href="/services/sliding-doors">Explore sliding wardrobe doors →</Link></div></section></main>}
