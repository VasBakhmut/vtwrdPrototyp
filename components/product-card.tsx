import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { formatPrice } from "@/lib/commerce";

export type CatalogItem = {
  id: string;
  url: string;
  image: string;
  name: string;
  summary: string;
  group: string; // filter bucket, e.g. "Walk-in" or "Mirror"
  kicker: string; // small label above the title
  code: string;
  badge?: string; // top-left tag on the image
  chips: string[];
  price: number | null; // starting price in cents
};

/** The one product card: same layout for layouts, doors and related products. */
export function ProductCard({ p, priority = false }: { p: CatalogItem; priority?: boolean }) {
  return <article className="pc">
    <Link href={p.url} className="pc-media" aria-label={"View " + p.name} tabIndex={-1}>
      <Image src={p.image} alt={p.name + ", design inspiration"} fill priority={priority} sizes="(max-width:640px) 100vw,(max-width:1050px) 50vw,33vw" />
      {p.badge && <span className="pc-badge">{p.badge}</span>}
      <span className="pc-tag">Design inspiration</span>
    </Link>
    <div className="pc-body">
      <p className="pc-kicker">{p.kicker}<span>{p.code}</span></p>
      <h3><Link href={p.url}>{p.name}</Link></h3>
      <p className="pc-desc">{p.summary}</p>
      <ul className="pc-chips">{p.chips.map((c) => <li key={c}>{c}</li>)}</ul>
      <div className="pc-foot">
        <div className="pc-price">{p.price === null ? <strong>Request a quote</strong> : <><small>From</small><strong>{formatPrice(p.price)}</strong><span>incl. GST · supply only</span></>}</div>
        <Link className="pc-cta" href={p.url}>{p.price === null ? 'Explore layout' : 'View & order'} <ArrowRight aria-hidden /></Link>
      </div>
    </div>
  </article>;
}
