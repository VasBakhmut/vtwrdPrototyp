import { Suspense } from 'react';
import Link from "next/link";
import { PlannerStudio } from "@/components/planner-studio";
import { FaqItem } from "@/components/faq-item";
import { JsonLd } from "@/components/json-ld";
import { breadcrumb, faqJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const description = "Visualise a custom wardrobe in 3D, see an indicative estimate and request a free professional measure across Melbourne.";
export const metadata = pageMetadata("3D Wardrobe Planner Melbourne", description, "/wardrobe-planner", "/images/planner-walkin-v2.webp");

const faqs = [
  { q: "Is the 3D wardrobe planner free?", a: "Yes. The planner is free to use and you do not need to create an account." },
  { q: "What can I plan?", a: "Built-in wardrobes, reach-in and niche wardrobes, walk-in robes, walk-in pantries, build-outs and garage storage. You choose the room size, the shape, the sections and the door style." },
  { q: "How accurate is the price estimate?", a: "It is an indicative range for the storage you build. It does not include installation or delivery, and it cannot see your walls, skirting or access. The final price is confirmed after a free measure." },
  { q: "Is my design saved?", a: "Your design is kept in your browser on this device, so you can come back to it. Clear your browser data and it is gone." },
  { q: "Can I send you my design?", a: "Yes. When you request a free measure and quote, your design summary can go with your request so we start from what you planned." },
];

export default function PlannerPage() {
  return <>
    <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: '3D wardrobe planner', path: '/wardrobe-planner' }])} />
    <JsonLd data={webPageJsonLd('3D wardrobe planner', description, '/wardrobe-planner')} />
    <JsonLd data={faqJsonLd(faqs)} />
    <Suspense fallback={<main><p role="status">Loading your design…</p></main>}><PlannerStudio /></Suspense>
    <section className="planner-about" aria-labelledby="planner-about-title">
      <div>
        <h2 id="planner-about-title">About the 3D wardrobe planner</h2>
        <p>Plan a built-in robe, walk-in wardrobe, pantry or garage shelving in 3D before you ask for a quote. Pick a room, set the wall sizes, then choose what goes in each section: hanging, shelves or drawers. The planner shows an indicative price as you go.</p>
        <p>It is a starting point, not a final quote. A free measure confirms your sizes, and nothing is made until you approve a written price. See the <Link href="/wardrobe-prices">published wardrobe prices</Link> or the layouts <Link href="/wardrobes-under-500">under $500</Link>.</p>
      </div>
      <div>
        <h2>Planner questions</h2>
        {faqs.map((f) => <FaqItem key={f.q} question={<>{f.q}</>}>{f.a}</FaqItem>)}
      </div>
    </section>
  </>;
}
