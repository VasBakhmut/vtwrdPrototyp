import Image from 'next/image';
import Link from 'next/link';
type Props={eyebrow:string;title:string;description:string;image:string;alt:string;label:string;href:string;action:string;facts:string[]};
export function CollectionHero(p:Props){return <header className="collection-hero"><Image src={p.image} alt={p.alt} fill priority sizes="100vw"/><div className="collection-hero-shade"/><div className="collection-hero-copy"><p className="eyebrow">{p.eyebrow}</p><h1>{p.title}</h1><p>{p.description}</p><Link className="button light-button" href={p.href}>{p.action} <span aria-hidden>→</span></Link></div><div className="collection-hero-base"><div>{p.facts.map(f=><span key={f}>{f}</span>)}</div><small>{p.label}</small></div></header>}
