"use client";
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import type { Design } from '@/lib/planner-layouts';
const Preview=dynamic(()=>import('./wardrobe-preview').then(m=>m.WardrobePreview),{ssr:false,loading:()=> <p role="status">Loading your 3D view…</p>});
export function ProductPreview({design,image,name}:{design:Design;image:string;name:string}){
 const [live,setLive]=useState(false);
 const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);
 return <div className="product-visual"><div className="product-render">{live?<Preview {...design} productView showDoors={false} view="Orbit"/>:<Image src={image} alt={name+' — design inspiration'} fill priority sizes="(max-width:800px) 100vw, 60vw"/>}</div><div className="product-render-caption"><span>{live?'Interactive layout · interior shown':'Design inspiration · AI visualisation; check the 3D layout for configuration'}</span><button type="button" disabled={!ready} onClick={()=>setLive(!live)} aria-pressed={live}>{live?'Show still image':'Explore in 3D'} ↗</button></div></div>;
}
