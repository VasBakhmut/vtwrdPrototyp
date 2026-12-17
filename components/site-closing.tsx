import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "@phosphor-icons/react/dist/ssr";
import { areas, areaHref } from "@/lib/areas";

// Shared closing blocks (quote banner + service area). Rendered once in the root layout, right above the footer, so every page ends identically.
export function SiteClosing() {
  return <div className="site-closing">
    <section className="final-cta quote-banner" aria-labelledby="quote-banner-title"><div className="quote-banner-copy"><p className="eyebrow light">Free measure <span/></p><h2 id="quote-banner-title">Start with a free measure and a clear plan.</h2><p>Our team will guide you through the options and provide a detailed quote for your space.</p></div><ul className="quote-banner-points"><li><Check aria-hidden/>Custom to your space</li><li><Check aria-hidden/>Free measure &amp; quote</li><li><Check aria-hidden/>Design, manufacture &amp; installation</li></ul><div className="quote-banner-action"><Link className="button light-button" href="/free-quote">Get a free measure &amp; quote <ArrowRight aria-hidden/></Link></div></section>
    <section className="section service-region-band service-region-reference" aria-labelledby="service-area-title"><div className="service-region-photo"><Image src="/images/melbourne-service-area.webp" alt="Melbourne skyline and Flinders Street Station beside the Yarra River" fill sizes="(max-width:700px) 100vw, 40vw"/></div><div className="band-heading"><div><p className="eyebrow">Our service area</p><h2 id="service-area-title">Across metropolitan Melbourne.</h2></div><p>We design, manufacture and install, with a focus on Bayside, the South-East and the Mornington Peninsula. Your measure and quote are free. Tell us your suburb when you enquire.</p></div><div className="region-columns">{["Bayside","South-East"].map(region=><article key={region}><h3><MapPin/>{region==="South-East"?"South-East Melbourne":region}</h3><div>{areas.filter(a=>a.region===region).map(a=><Link key={a.slug} href={areaHref(a)}>{a.name}<span aria-hidden>↗</span></Link>)}</div></article>)}</div></section>
  </div>;
}
