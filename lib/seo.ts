import type { Metadata } from 'next';
export const siteUrl='https://vtwardrobes.com.au';
export function pageMetadata(title:string,description:string,path:string,image?:string):Metadata {
 return {title,description,alternates:{canonical:path},openGraph:{title,description,url:path,type:'website',locale:'en_AU',...(image?{images:[{url:image,alt:title}]}:{})},twitter:{card:'summary_large_image',title,description,...(image?{images:[image]}:{})}};
}
export function breadcrumb(items:{name:string;path:string}[]){return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:siteUrl+item.path}))};}
