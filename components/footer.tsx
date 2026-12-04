import Link from 'next/link';
import { serviceContent } from '@/lib/service-content';
import { areas } from '@/lib/areas';
export function Footer(){return <footer className="footer footer-directory">
 <div className="footer-brand"><Link className="footer-mark" href="/">VT Wardrobes</Link><p>Designed and made in Melbourne.<br/>Storage for the way you live.</p><Link className="text-link" href="/free-quote">Get a free measure &amp; quote →</Link></div>
 <nav aria-label="Storage solutions"><h2>Services</h2>{serviceContent.map(s=><Link key={s.slug} href={'/services/'+s.slug}>{s.title}</Link>)}<Link href="/sliding-doors">Browse sliding door options</Link></nav>
 <nav aria-label="Planning resources"><h2>Plan your project</h2>{[['Home','/'],['Ready layouts','/ready-layouts'],['3D wardrobe planner','/wardrobe-planner'],['Real installations','/projects'],['Wardrobes from $999','/wardrobes-from-999'],['How it works','/how-it-works'],['Materials & finishes','/materials'],['Wardrobe cost guide','/guides/wardrobe-cost-melbourne'],['Measuring your opening','/guides/how-to-measure-wardrobe-opening'],['Sliding vs hinged doors','/guides/sliding-vs-hinged-wardrobe-doors']].map(([name,url])=><Link key={url} href={url}>{name}</Link>)}</nav>
 <nav aria-label="Melbourne service areas"><h2>Melbourne service areas</h2>{areas.slice(0,8).map(a=><Link key={a.slug} href={'/areas/'+a.slug}>{a.name}</Link>)}<p>Servicing all metropolitan Melbourne, including Bayside and the South-East.</p></nav>
 <div className="footer-bottom"><span>© {new Date().getFullYear()} VT Wardrobes.</span><span>Design · Manufacture · Installation</span></div>
 </footer>}
