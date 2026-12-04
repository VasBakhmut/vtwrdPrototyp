import { HomePage } from "@/components/home-page";
import { pageMetadata,siteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
export const metadata=pageMetadata('Custom Wardrobes Melbourne | Design, Manufacture & Installation','Custom built-in wardrobes, walk-in robes, pantry and garage storage across metropolitan Melbourne. Explore ready layouts and request a free measure and quote.','/','/images/hero-wardrobe-v2.webp');
export default function Page() { return <><JsonLd data={{'@context':'https://schema.org','@type':'Organization','@id':siteUrl+'/#organization',name:'VT Wardrobes',url:siteUrl,logo:{'@type':'ImageObject',url:siteUrl+'/brand/vt-logo-512.png',contentUrl:siteUrl+'/brand/vt-logo-512.png',width:512,height:512},description:'Custom wardrobe design, manufacture and installation across metropolitan Melbourne.',areaServed:{'@type':'Place',name:'Metropolitan Melbourne, Victoria, Australia'}}}/><HomePage /></>; }
