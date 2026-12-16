import type { Metadata } from 'next';
import { business } from './site-data';
import { areas } from './areas';

export const siteUrl='https://vtwardrobes.com.au';
/** Fallback social preview for pages that have no photograph of their own. */
export const defaultOgImage='/images/og-home.png';
export const orgId=siteUrl+'/#organization';
export const orgRef={'@id':orgId};

export function pageMetadata(title:string,description:string,path:string,image:string=defaultOgImage):Metadata {
 return {title,description,alternates:{canonical:path},openGraph:{title,description,url:path,siteName:business.name,type:'website',locale:'en_AU',images:[{url:image,alt:title}]},twitter:{card:'summary_large_image',title,description,images:[image]}};
}
export function breadcrumb(items:{name:string;path:string}[]){return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:siteUrl+item.path}))};}

/** FAQPage markup. Only use it for questions that are also visible on the page. */
export function faqJsonLd(items:{q:string;a:string}[]){return {'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))};}

/** Plain page node that points at the business through @id. */
export function webPageJsonLd(name:string,description:string,path:string,type:'WebPage'|'AboutPage'|'ContactPage'|'CollectionPage'='WebPage'){
 return {'@context':'https://schema.org','@type':type,'@id':siteUrl+path+'#webpage',name,description,url:siteUrl+path,inLanguage:'en-AU',isPartOf:{'@id':siteUrl+'/#website'},about:orgRef};
}

/** The business and the website, linked by @id. Other pages refer to them with `orgRef`. */
export function organizationJsonLd(){
 return {'@context':'https://schema.org','@graph':[
  {'@type':['LocalBusiness','HomeAndConstructionBusiness'],'@id':orgId,name:business.name,url:siteUrl,
   logo:{'@type':'ImageObject',url:siteUrl+'/brand/vt-logo-512.png',contentUrl:siteUrl+'/brand/vt-logo-512.png',width:512,height:512},
   image:siteUrl+'/images/hero-wardrobe-v2.webp',
   description:'Custom wardrobe design, manufacture and installation across metropolitan Melbourne.',
   telephone:business.phoneE164,email:business.email,
   address:{'@type':'PostalAddress',addressLocality:business.locality,addressRegion:business.region,addressCountry:business.country},
   identifier:{'@type':'PropertyValue',propertyID:'ABN',value:business.abn},
   priceRange:'From $999 AUD',
   areaServed:[{'@type':'AdministrativeArea',name:'Metropolitan Melbourne, Victoria, Australia'},...areas.map(a=>({'@type':'Place',name:`${a.name}, Victoria`}))]},
  {'@type':'WebSite','@id':siteUrl+'/#website',url:siteUrl,name:business.name,inLanguage:'en-AU',publisher:orgRef},
 ]};
}
