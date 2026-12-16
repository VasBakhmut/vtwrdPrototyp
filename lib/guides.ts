import { costGuide, doorCostGuide, flatPackGuide, walkInGuide } from "./guides-pricing";
import { bulkheadGuide, projectStagesGuide, smallBedroomGuide } from "./guides-planning";

export type GuideTable = { caption: string; head: string[]; rows: string[][]; note?: string };
export type GuideSection = { h: string; p: string; bullets?: string[]; table?: GuideTable };
export type Guide = {
  slug: string; metaTitle?: string; datePublished: string; dateModified: string;
  cardImage: string; cardAlt: string; cardText: string; title: string; description: string; image: string; imageAlt: string;
  sections: GuideSection[]; faqs?: { q: string; a: string }[]; related?: { href: string; label: string }[];
};

// The pricing guides live in guides-pricing.ts because their numbers come from the shop price list.
export const guides: Guide[] = [
  costGuide,
  {slug:"how-to-measure-wardrobe-opening",datePublished:"2026-10-24",dateModified:"2026-12-04",cardImage:"/images/project-room.jpg",cardAlt:"White walk-in wardrobe with hanging rails on both sides",cardText:"Step-by-step instructions to help you prepare for your free measure.",title:"How to measure a wardrobe opening",description:"Learn which width, height and depth measurements help when planning a built-in or walk-in wardrobe.",image:"/images/space-hallway-v2.webp",imageAlt:"Hallway lined with white built-in cupboards and open shelves holding folded towels, design inspiration",sections:[{h:"Measure in more than one place",p:"Walls and ceilings are not always perfectly straight. Record width at the top, middle and bottom, and height at the left, centre and right."},{h:"Note everything inside the opening",p:"Photograph and mark skirting, cornices, power points, vents, bulkheads and anything else that could affect the design or installation."},{h:"Approximate dimensions are enough to begin",p:"You do not need perfect measurements for a quote request or initial 3D concept. VT Wardrobes confirms final dimensions during the free measure."}]},
  {slug:"sliding-vs-hinged-wardrobe-doors",datePublished:"2026-10-24",dateModified:"2026-12-04",cardImage:"/images/space-hallway-v2.webp",cardAlt:"Hallway lined with white built-in cupboards, design inspiration",cardText:"Compare the pros and cons to find the right solution for your space.",title:"Sliding vs hinged wardrobe doors",description:"Compare sliding and hinged wardrobe doors for access, room space, appearance and everyday use.",image:"/images/project-room.jpg",imageAlt:"White walk-in wardrobe with hanging rails on both sides",sections:[{h:"Sliding doors",p:"Sliding doors do not project into the room, making them useful where a bed, walkway or other furniture sits close to the wardrobe. Mirror and white door sets are available."},{h:"Hinged doors",p:"Hinged doors can provide access to a wider portion of the wardrobe at once, but they need clear swing space in front."},{h:"Choose around the room",p:"The best option depends on the opening width, surrounding furniture, preferred appearance and how you use the wardrobe. The free measure is the right time to compare both."}]},
  walkInGuide,
  doorCostGuide,
  flatPackGuide,
  smallBedroomGuide,
  bulkheadGuide,
  projectStagesGuide,
];