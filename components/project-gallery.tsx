"use client";
import { FilterOptions } from './filter-options';
import {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {projectCases} from '@/lib/project-cases';
const filters=[['All projects',''],['Walk-in wardrobes','walk-in-wardrobes'],['Built-in interiors','built-in-wardrobes'],['Pantry','walk-in-pantries'],['Linen','linen-cupboards'],['Garage','garage-storage'],['Kids','kids-wardrobes']];
export function ProjectGallery(){const [filter,setFilter]=useState('');const visible=projectCases.filter(p=>!filter||p.service==='/services/'+filter);return <section id="installations" className="project-gallery"><div className="catalog-heading"><div><p className="eyebrow">Our projects</p><h2>Storage in real homes.</h2></div><FilterOptions className="filter-pills" label="Filter projects by space" value={filter} onChange={setFilter} options={filters.map(([label,value])=>({label,value}))}/></div><p className="catalog-count" role="status">{visible.length} real {visible.length===1?'installation':'installations'}</p><div className="project-editorial-list">{visible.map(p=><article key={p.slug}><Link className="editorial-photo" href={'/projects/'+p.slug}><Image src={p.image} alt={p.alt} fill sizes="(max-width:700px) 100vw,55vw"/></Link><div className="editorial-copy"><p className="eyebrow">{p.type}</p><h3><Link href={'/projects/'+p.slug}>{p.title}</Link></h3><p>{p.summary}</p><small>{p.finish} · {p.stage}</small><Link className="text-link" href={'/projects/'+p.slug}>View project →</Link></div></article>)}</div></section>}
