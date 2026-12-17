import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { spaces } from "@/lib/spaces";

/** The "Where do you need more space?" cards. One component for the home page and the Services index, so a change is made once. */
export function SpacesGrid({ arrow }: { arrow: ReactNode }) {
  return <div className="spaces-grid">{spaces.map(([title, image, slug, alt]) =>
    <Link href={"/services/" + slug} className="space-card" key={slug}>
      <div><Image src={image} alt={alt} fill sizes="(max-width:700px) 50vw,25vw" /></div>
      <h3>{title}{arrow}</h3>
    </Link>)}</div>;
}
