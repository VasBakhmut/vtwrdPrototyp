import { CollectionHero } from '@/components/collection-hero';
import { PhotoComparison } from '@/components/photo-comparison';
import { ProjectGallery } from '@/components/project-gallery';
import { Ruler, House, Stack, CheckCircle } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import { projectCases } from '@/lib/project-cases';
import { JsonLd } from '@/components/json-ld';
import { breadcrumb,pageMetadata,siteUrl } from '@/lib/seo';
import './projects.css';
import '../design-polish.css';
export const metadata=pageMetadata('Real Wardrobe & Storage Installations','Explore real installation photographs from the VT Wardrobes portfolio: white and timber-look walk-ins, fitted interiors, corner shelves and garage storage.','/projects','/images/projects/central-drawer-built-in.jpg');
export default function ProjectsPage(){return <main id="main" className="real-projects projects-index collection-page editorial-projects">
<JsonLd data={breadcrumb([{name:'Home',path:'/'},{name:'Projects',path:'/projects'}])}/><JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:'Wardrobe and storage installation portfolio',url:siteUrl+'/projects',mainEntity:{'@type':'ItemList',itemListElement:projectCases.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,url:siteUrl+'/projects/'+p.slug}))}}}/>
<CollectionHero eyebrow="Real projects" title="See the storage in real homes." description="Explore wardrobe interiors and shelving, with real photographs and the details behind each layout." image="/images/projects/timber-look-corner-drawer-storage.jpg" alt="Real timber-look walk-in wardrobe installation" label="Real installation" href="#installations" action="Browse all projects" facts={['12 years’ experience','500+ completed projects','Real client photographs']}/>
<div className="service-assurances">{[[House,'Real homes','Photographs from the work'],[Ruler,'Custom to each space','Planned around the opening'],[Stack,'A variety of layouts','Walk-ins, niches and shelving'],[CheckCircle,'Installation details','See how each layout works']].map(([Icon,title,description])=>{const I=Icon as typeof House;return <div key={title as string}><I weight="light"/><div><b>{title as string}</b><span>{description as string}</span></div></div>})}</div>
<section className="editorial-feature"><div><p className="eyebrow">Featured project</p><h2>From an empty room to a useful walk-in.</h2><p>White shelves, hanging and drawer storage on two walls, with the window and central walkway kept clear.</p><Link className="text-link" href="/projects/window-end-walk-in">View full project →</Link></div><div><PhotoComparison title="A walk-in with a clear window wall" before="/images/projects/transformation-before.webp" after="/images/projects/transformation-interior.webp" beforeAlt="Empty walk-in room before installation" afterAlt="The same room with white shelving and drawer towers"/><small className="editorial-photo-note">Real installation photographs · camera viewpoints differ slightly.</small></div></section>
<ProjectGallery/><aside className="editorial-note"><p>Real installation photography, including work photographed before other building finishes were complete. Unconfirmed locations, dimensions and budgets are not published.</p></aside>
</main>;}
