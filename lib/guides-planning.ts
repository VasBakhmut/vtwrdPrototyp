import type { Guide } from "./guides";
import { DELIVERY, OFFER_FROM, cheapestPackage, money, packageInstallPrice } from "./price-content";

// Planning guides: small rooms, bulkheads and the steps of a project. No lead times or warranty terms are stated here;
// the business has not confirmed them yet. When it does, add them to the project-stages guide.

const dateNew = { datePublished: "2026-12-16", dateModified: "2026-12-16" };

export const smallBedroomGuide: Guide = {
  slug: "small-bedroom-wardrobe-ideas-melbourne", metaTitle: "Small Bedroom Wardrobe Ideas Melbourne", ...dateNew,
  cardImage: "/images/projects/compact-corner-hanging.jpg", cardAlt: "Compact white corner wardrobe with hanging space on two levels",
  cardText: "How to fit real storage into a small Melbourne bedroom.",
  title: "Small bedroom wardrobe ideas for Melbourne homes",
  description: "Ideas for a small bedroom wardrobe: corner layouts, double hanging, sliding doors and where to put drawers when floor space is short.",
  image: "/images/projects/compact-corner-hanging.jpg", imageAlt: "Compact white corner wardrobe with hanging space on two levels",
  sections: [
    { h: "Start with the wall, not the wardrobe", p: "In a small bedroom the question is not which wardrobe you like but which wall you can give up. Measure the free wall between the door, the window and the bed, and note where the door swings. That one wall decides what is possible." },
    { h: "Hang on two levels", p: "Shirts, skirts, folded trousers and kids' clothes are short. Hanging them one above the other roughly doubles the rail length on the same wall. Keep one full-length bay only for coats and dresses, if you own them.", bullets: ["Two rails, one above the other, for short garments.", "One full-height bay for long clothes.", "Shelves above the top rail for out-of-season things."] },
    { h: "Use the corner", p: "A corner is often the most wasted part of a small room. An L-shaped run turns it into hanging space along two walls, while a straight run would only use one. It needs two free walls that meet, and we check the door and window first so the corner stays reachable." },
    { h: "Choose doors for the room, not the style", p: `If the bed sits close to the wardrobe, a swinging door will hit it. Sliding doors need no floor space to open. Our door sets are priced by opening width, from ${money(OFFER_FROM)} for a supplied and installed wardrobe with two mirrored sliding doors. A mirrored door also makes a small room feel larger.` },
    { h: "Put drawers where you can reach them", p: "A four-drawer tower takes a lot of floor depth. Place it in the middle of the opening or at the end furthest from the door, so it can open fully. Where depth is short, shelves and baskets can replace some of the drawers, and they cost less." },
    { h: "Use the height", p: "Wardrobe doors can run to about 2400 mm, so the storage uses the wall to the top instead of stopping at head height. The top shelf holds suitcases and boxes you only reach for a few times a year." },
    { h: "Keep the floor clear", p: "Wardrobes with no floor-standing furniture in front of them make a small room read as larger. Shoe shelves at the bottom of the wardrobe do more than a separate shoe rack beside it." },
    { h: "Try it before you buy it", p: `Set the wall length in the 3D planner and try a straight run, then an L-shape. Layouts start from ${money(cheapestPackage.supply)} supply only, and installation adds ${money(packageInstallPrice())}. We confirm the sizes at a free measure before anything is made.` },
  ],
  faqs: [
    { q: "How wide does a wardrobe need to be in a small bedroom?", a: "It depends on the wall you can spare. A supplied and installed offer starts from $" + OFFER_FROM + " for an opening up to 1800 mm wide with two sliding doors, and we confirm the real size at the measure." },
    { q: "Are sliding doors better in a small room?", a: "Usually. They need no space to swing, so the bed and the walkway can sit close to the wardrobe." },
    { q: "Can I get drawers into a small wardrobe?", a: "Yes, if the opening is deep enough to pull them out. A short wardrobe can use a smaller drawer set plus shelves. The planner shows what fits." },
    { q: "What if my room is too small for a wardrobe?", a: "Send us the size and a photo. Sometimes a short wall, a corner or a niche is enough, and we say honestly if nothing fits." },
  ],
  related: [{ href: "/wardrobes-under-500", label: "Wardrobes under $500" }, { href: "/wardrobe-planner", label: "Plan it in 3D" }, { href: "/guides/how-to-measure-wardrobe-opening", label: "How to measure an opening" }, { href: "/free-quote", label: "Free measure and quote" }],
};

export const bulkheadGuide: Guide = {
  slug: "wardrobe-under-bulkhead-melbourne", metaTitle: "Wardrobe Under a Bulkhead Melbourne", ...dateNew,
  cardImage: "/images/projects/built-in-beneath-bulkhead.jpg", cardAlt: "White built-in wardrobe with a drawer tower and hanging, the top shelf sitting beneath a bulkhead",
  cardText: "What to do about a bulkhead, a cornice or a lowered ceiling over the wardrobe.",
  title: "Building a wardrobe under a bulkhead in Melbourne",
  description: "How a bulkhead above the wardrobe changes the plan: measuring the clear height, sizing the doors, and whether removing it is worth it.",
  image: "/images/projects/built-in-beneath-bulkhead.jpg", imageAlt: "White built-in wardrobe with a drawer tower and hanging, the top shelf sitting beneath a bulkhead",
  sections: [
    { h: "What a bulkhead is, and why it matters", p: "A bulkhead is a lowered section of ceiling, usually built to hide ducts, wiring, a beam or a change in the roof. When one sits above a wardrobe opening, it cuts the height available and sometimes steps the opening in at the sides. Many Melbourne bedrooms have one." },
    { h: "Measure the clear height, not the room height", p: "The number that counts is the clear height beneath the bulkhead. It is worth taking it in several places, because bulkheads are not always level and floors may slope. We measure it at the free measure, and so can you.", bullets: ["Measure from the floor to the underside of the bulkhead on the left, in the middle and on the right.", "Note how deep the bulkhead projects into the room.", "Write down any step at the sides of the opening.", "Take a photo with a tape measure in frame."] },
    { h: "How the interior is planned", p: "The top shelf sits beneath the bulkhead rather than running into it. Hanging rails are set from the clear height, so long clothes still hang freely. A drawer tower and shelves can share the same framed opening as the hanging." },
    { h: "How the doors are sized", p: "Sliding doors are fitted to the opening that remains beneath the bulkhead, so there is no gap and nothing catches. Our door sets are priced by opening width, and we confirm the door height at the measure, because a lower opening may need a different door size." },
    { h: "Should you remove the bulkhead?", p: "Not usually. Removal is a building job: it may involve ducts, wiring or structure, and it can cost far more than it saves. We design around the bulkhead, and we tell you at the measure if removing it would clearly help. Any removal is arranged and quoted separately from the wardrobe." },
    { h: "Cornices and skirting", p: "The same approach applies to a deep cornice or skirting board. We record the profile and plan the top shelf below it and the side panels against it, so nothing is cut back and no gap is left." },
    { h: "What it does to the price", p: `Our published prices are for standard sizes: layouts start from ${money(cheapestPackage.supply)} supply only, and installation adds ${money(packageInstallPrice())}. We confirm any change for a lower opening in your written quote. Work to remove or alter a bulkhead would be extra.` },
  ],
  faqs: [
    { q: "Can a built-in wardrobe fit under a bulkhead?", a: "Yes. We measure the clear height beneath it and plan the interior and doors to suit." },
    { q: "Does a bulkhead make a wardrobe more expensive?", a: "Any difference is confirmed in your written quote. Removing the bulkhead would be separate building work." },
    { q: "Is a bulkhead a problem for sliding doors?", a: "No. The doors are made to the height of the opening beneath it." },
    { q: "Can I see an example?", a: "Yes. Our portfolio includes a wardrobe with the top shelf sitting beneath an existing bulkhead. Its location is not published." },
  ],
  related: [{ href: "/projects/built-in-beneath-bulkhead", label: "Wardrobe beneath a bulkhead" }, { href: "/guides/how-to-measure-wardrobe-opening", label: "How to measure an opening" }, { href: "/wardrobe-prices", label: "All wardrobe prices" }, { href: "/free-quote", label: "Free measure and quote" }],
};

export const projectStagesGuide: Guide = {
  slug: "wardrobe-project-steps-melbourne", metaTitle: "How a Wardrobe Project Works Melbourne", ...dateNew,
  cardImage: "/images/process/measure.webp", cardAlt: "A tape measure being used to measure a wardrobe opening",
  cardText: "The steps from first enquiry to installed wardrobe.",
  title: "How a wardrobe project works, step by step",
  description: "The stages of a custom wardrobe project in Melbourne: planning, free measure, written quote, manufacture, delivery and installation.",
  image: "/images/process/measure.webp", imageAlt: "A tape measure being used to measure a wardrobe opening",
  sections: [
    { h: "Overview", p: "A wardrobe project has six stages. We explain each so you know what happens next and what we need from you. We confirm the timeline for your project in writing, because it depends on the design, the finish and the schedule at the time." },
    { h: "1. Plan it", p: "Use the 3D planner to try the room size, the layout and the sections. It gives an indicative price as you go. You do not need to finish it. A rough idea and a few photos are enough to start." },
    { h: "2. Free measure", p: "We measure the opening, the walls, the ceiling, any bulkhead or cornice and the access to the room. This is the point where the design becomes exact. The measure is free." },
    { h: "3. Written quote", p: "You receive a written quote that shows what is included and what is not. Wall fixings, removal of an old wardrobe and any repair work are named in it. Nothing is made until you approve it." },
    { h: "4. Approve the design", p: "You confirm the layout, the finish and the doors. A special-order finish, such as a timber-look board, is confirmed for colour and availability at this stage, because it can change the price and the wait." },
    { h: "5. Manufacture and delivery", p: `Your wardrobe is made to the approved sizes. For supply-only orders a flat metro delivery fee of ${money(DELIVERY)} applies. Your quote shows how delivery is handled when installation is added.` },
    { h: "6. Installation", p: `If you chose installation, we fit the interior and doors. The install price for a layout is ${money(packageInstallPrice())}, with door installation priced by the number of doors.` },
    { h: "What we need from you", p: "A few things make the process smoother.", bullets: ["Clear the wardrobe or the wall before the measure, if you can.", "Tell us about access: stairs, lifts, parking and narrow hallways.", "Decide on the finish before you approve the design.", "Tell us early if you are renting or need landlord approval."] },
  ],
  faqs: [
    { q: "How long does a wardrobe project take?", a: "It depends on the design, the finish and our schedule. We give you the timeline in writing with your quote, so you do not have to rely on a general figure." },
    { q: "Do I pay before the measure?", a: "No. The measure and quote are free." },
    { q: "What if the measurements differ from the plan?", a: "That is why we measure on site before the design is fixed. If something changes, we tell you before anything is made." },
    { q: "Can I order without installation?", a: "Yes. Layouts and door sets can be ordered supply only, and installation can be added." },
  ],
  related: [{ href: "/wardrobe-planner", label: "Plan it in 3D" }, { href: "/guides/how-to-measure-wardrobe-opening", label: "How to measure an opening" }, { href: "/wardrobe-prices", label: "All wardrobe prices" }, { href: "/free-quote", label: "Free measure and quote" }],
};
