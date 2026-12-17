import Link from 'next/link';
import { serviceContent } from '@/lib/service-content';
import { areas, areaHref, regions } from '@/lib/areas';
import { business } from '@/lib/site-data';

const planLinks=[['Home','/'],['Ready layouts','/ready-layouts'],['3D wardrobe planner','/wardrobe-planner'],['Real installations','/projects'],['Wardrobes from $999','/wardrobes-from-999'],['How it works','/how-it-works'],['Materials & finishes','/materials'],['Wardrobe prices','/wardrobe-prices'],['Wardrobes under $500','/wardrobes-under-500'],['Wardrobe guides','/guides'],['Measuring your opening','/guides/how-to-measure-wardrobe-opening'],['About VT Wardrobes','/about'],['Contact','/contact']];
const legalLinks=[['Delivery','/shipping-and-delivery'],['Returns & warranty','/returns-and-refunds'],['Privacy policy','/privacy'],['Terms','/terms'],['Cookie policy','/cookies']];

export function Footer(){return <footer className="footer footer-directory">
 <div className="footer-brand"><Link className="footer-mark" href="/">VT Wardrobes</Link><p>Designed and made in Melbourne.<br/>Storage for the way you live.</p>
  <address className="footer-contact"><a href={business.phoneHref}>{business.phone}</a><a href={business.emailHref}>{business.email}</a><span>{business.locality}, Victoria</span></address>
  <Link className="text-link" href="/free-quote">Get a free measure &amp; quote →</Link></div>
 <nav aria-label="Storage solutions"><h2>Services</h2>{serviceContent.map(s=><Link key={s.slug} href={'/services/'+s.slug}>{s.title}</Link>)}<Link href="/sliding-doors">Browse sliding door options</Link></nav>
 <nav aria-label="Planning resources"><h2>Plan your project</h2>{planLinks.map(([name,url])=><Link key={url} href={url}>{name}</Link>)}</nav>
 <nav aria-label="Melbourne service areas"><h2>Melbourne service areas</h2>{regions.map(r=><Link key={r.slug} href={'/areas/'+r.slug}>{r.longName}</Link>)}{areas.slice(0,6).map(a=><Link key={a.slug} href={areaHref(a)}>{a.name}</Link>)}<p>Servicing all metropolitan Melbourne, including Bayside, the South-East and the Mornington Peninsula.</p></nav>
 <div className="footer-base">
 <div className="footer-bottom"><span>© {new Date().getFullYear()} {business.name} · ABN {business.abn}</span><nav aria-label="Legal">{legalLinks.map(([name,url])=><Link key={url} href={url}>{name}</Link>)}</nav></div>
 <div className="footer-credit"><span>Design · Manufacture · Installation</span><p>Website by <a href="https://www.vasdev.au/" target="_blank" rel="noopener">VasDev</a></p></div>
 </div>
 </footer>}
