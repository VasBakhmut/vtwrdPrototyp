import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { DocPage } from "@/components/doc-page";
import { guides } from "@/lib/guides";
import { breadcrumb, pageMetadata, siteUrl, webPageJsonLd } from "@/lib/seo";

const description = "Wardrobe guides for Melbourne homes: prices, walk-in sizes, sliding doors, custom against flat-pack and how to measure your opening.";
export const metadata = pageMetadata("Wardrobe Guides Melbourne", description, "/guides", "/images/project-built-in.jpg");

export default function GuidesIndex() {
  return <DocPage wide eyebrow="Guides" title="Wardrobe guides for Melbourne homes" lead="Plain answers on prices, sizes, doors and planning, written by the team that designs and installs the wardrobes.">
    <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }])} />
    <JsonLd data={{ ...webPageJsonLd("Wardrobe guides", description, "/guides", "CollectionPage"), mainEntity: { "@type": "ItemList", itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.title, url: siteUrl + "/guides/" + g.slug })) } }} />
    <div className="price-cards">
      {guides.map((g) => <article key={g.slug} className="price-card">
        <figure><Image src={g.cardImage} alt={g.cardAlt} fill sizes="(max-width:700px) 90vw, 320px" /></figure>
        <div><h2 className="guide-card-title">{g.title}</h2><p>{g.cardText}</p><Link className="text-link" href={"/guides/" + g.slug}>Read guide →</Link></div>
      </article>)}
    </div>
  </DocPage>;
}
