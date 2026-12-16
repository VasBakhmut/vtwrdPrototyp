import type { SuburbPage } from "./suburb-types";

// Bayside suburbs. Write for the homes and the storage people actually need there. Keep claims general and true.
export const baysidePages: SuburbPage[] = [
  {
    slug: "brighton",
    metaDescription: "Built-in wardrobes and walk-in robes for Brighton homes, planned around high ceilings, cornices and bulkheads. Free measure and quote.",
    lead: "Brighton bedrooms often have tall ceilings, deep skirting and decorative cornices. A wardrobe that ignores them looks like an afterthought, so we start by measuring every detail of the wall.",
    local: [
      "Many Brighton homes are period houses with high ceilings, and many others have been renovated or extended. A renovated room can have a bulkhead where a wall was removed, or a ceiling that no longer meets the wall at a square corner.",
      "That is where made-to-measure storage earns its price. Doors can be tall, the top shelf can sit just under the cornice, and the interior can be arranged for long dresses, coats and folded knitwear rather than a standard module."
    ],
    ideas: [
      { title: "Tall doors", text: "Sliding door sets are made for openings up to 2400 mm high, so the wardrobe reads as part of the wall, not a piece of furniture." },
      { title: "Work around the cornice", text: "We record the cornice profile and plan the top shelf below it, so nothing is cut back or left with a gap." },
      { title: "Two heights of hanging", text: "A tall room allows a double-hanging section above a drawer tower. Long coats get their own full-length bay." }
    ],
    projectNote: "The photo below shows storage planned beneath a bulkhead. It is a portfolio example, not a Brighton job, but the problem it solves is a common one in renovated rooms.",
    services: ["built-in-wardrobes", "sliding-doors", "wardrobe-interiors"],
    faqs: [
      { q: "Can a wardrobe be built beneath a bulkhead in a Brighton bedroom?", a: "Yes. We measure the bulkhead depth and height at the free measure, then plan the shelves and hanging to sit beneath it. The doors are sized to the opening that remains." },
      { q: "Do you cover the whole of Brighton?", a: "Yes. Tell us your street or postcode when you request a measure and we confirm a time." }
    ],
    nearby: ["hampton", "sandringham", "black-rock"]
  },
  {
    slug: "hampton",
    metaDescription: "Wardrobe storage for Hampton bungalows and townhouses, from small recesses to dressing rooms. Free measure and quote across Bayside.",
    lead: "Hampton has a lot of older single-storey homes whose bedrooms were not built for the wardrobes we use now. A shallow recess and a single rail were once enough. Today they rarely are.",
    local: [
      "Homes of the early twentieth century often have one modest recess per bedroom, sometimes with a door that no longer suits the room. Many have since been extended at the back, and the new main bedroom has far more wall to use.",
      "Townhouses built on subdivided blocks tend to have the opposite problem. Rooms are compact, so every centimetre of depth counts. In both cases we start from the wall you have and work out how to fit hanging, drawers and shelves into it."
    ],
    ideas: [
      { title: "Drawers in the middle", text: "A four-drawer tower between two hanging bays uses the centre of a wide recess and keeps shirts and trousers at eye level." },
      { title: "Shelves where a rail will not fit", text: "A recess that is too shallow for hanging can still take drawers and shelves, and the hanging goes where there is depth for it." },
      { title: "Shoes off the floor", text: "Low shelves under the hanging space keep shoes out of the way and give a bedroom floor back." }
    ],
    projectNote: "The example here puts drawers between two hanging zones in a single opening. It is a portfolio photograph, not a Hampton installation.",
    services: ["built-in-wardrobes", "wardrobe-interiors", "kids-wardrobes"],
    faqs: [
      { q: "My Hampton bedroom has only a small recess. Is a built-in still worth it?", a: "Often yes. A rebuilt interior with the right rail heights and a drawer tower can hold much more than the original rail and shelf. The free measure confirms what fits." },
      { q: "Can you work with an extension that is newer than the rest of the house?", a: "Yes. We measure each wall separately, because older and newer rooms are rarely built to the same tolerances." }
    ],
    nearby: ["brighton", "sandringham", "black-rock"]
  },
  {
    slug: "sandringham",
    metaDescription: "Kids' wardrobes and niche storage for Sandringham family homes that grow with the children. Free measure and quote on the bayside.",
    lead: "Sandringham is a suburb of family homes, and a child's room changes faster than any other. A wardrobe that works for a toddler is wrong at ten. We plan storage with the next stage in mind.",
    local: [
      "Families here often live in the same house for years, so a bedroom may be a nursery, then a school-age room, then a teenager's retreat. Hanging space at toddler height needs to rise, and drawers need to hold more as clothes get bigger.",
      "We talk through what the child needs now and what is likely to change, then keep the sections simple so the same opening can be planned again for an older child."
    ],
    ideas: [
      { title: "Low shelves first", text: "Start with shoe shelves and low drawers a small child can reach, and keep the upper space for out-of-season clothes." },
      { title: "Think one stage ahead", text: "We discuss which sections to keep simple, so the layout can be planned again for an older child without starting over." },
      { title: "A niche, used properly", text: "A shallow alcove can take a full set of drawers and hanging. We use the depth that is there." }
    ],
    projectNote: "The photograph is of a child-sized niche wardrobe from our portfolio. It is an example of the approach, not a Sandringham job.",
    services: ["kids-wardrobes", "wardrobe-interiors", "built-in-wardrobes"],
    faqs: [
      { q: "How do you plan a child's wardrobe in Sandringham so it lasts?", a: "We keep sections simple and talk through the next stage with you. A low rail and low shelves suit a young child, and the same opening can be planned again with higher rails as the child grows." },
      { q: "Can I plan it myself before the visit?", a: "Yes. The 3D planner lets you set the opening and sections and shows an indicative price. We then confirm the sizes on site." }
    ],
    nearby: ["hampton", "black-rock", "brighton"]
  },
  {
    slug: "black-rock",
    metaDescription: "Linen cupboards and hallway storage for Black Rock homes, with shelves spaced for towels and bedding. Free measure and quote across Bayside.",
    lead: "In Black Rock the storage that gets forgotten is often the hallway cupboard. It is where the towels, bedding and beach things end up, and it is rarely planned well.",
    local: [
      "Many homes here are mid-century brick or have been rebuilt, and the hallway is usually the one place with spare wall. A recessed cupboard or a run of shelves there does more for a household than another bedroom wardrobe.",
      "The trick is the spacing. Folded towels, king-size sheets and spare pillows need different heights, so we plan the levels around what you actually keep. We also check how wide the hallway is, so the doors and the people walking past each other still fit."
    ],
    ideas: [
      { title: "Shelves sized to the stack", text: "Set the gaps to your towels and sheets, not to an average, so nothing is crushed and nothing is wasted." },
      { title: "A deep bottom shelf", text: "Taller space at the base holds baskets and the bulky things, with shallower shelves above." },
      { title: "Doors that suit the hallway", text: "In a narrow hallway the door type matters as much as the shelves. We check the clearance at the measure." }
    ],
    projectNote: "The example below is a linen cupboard from our portfolio. It shows the shelf spacing we describe here. It is not a Black Rock installation.",
    services: ["linen-cupboards", "wardrobe-interiors", "built-in-wardrobes"],
    faqs: [
      { q: "Can you fit shelves into an existing hallway cupboard in Black Rock?", a: "Yes. We measure the recess, plan the shelf levels to your linen and fit new shelving into the existing opening." },
      { q: "How wide does a hallway need to be?", a: "It depends on the door type and how often the cupboard is used. We check the clearance at the free measure and recommend what suits your space." }
    ],
    nearby: ["sandringham", "beaumaris", "brighton"]
  },
  {
    slug: "beaumaris",
    metaDescription: "Walk-in robes and dressing rooms for Beaumaris homes, including rooms with windows and mid-century layouts. Free measure across Bayside.",
    lead: "Beaumaris is known for mid-century homes, and those homes often have a main bedroom with a dressing space and a window to protect. A walk-in robe here has to leave light and views alone.",
    local: [
      "Mid-century houses have generous rooms and a particular character, with large windows and simple lines. Storage added later should be quiet and respect them, with the same flat panels and a restrained finish.",
      "When a walk-in has a window at the far end, the storage belongs on the two side walls. The window stays clear, the middle of the room stays open for walking, and the layout still holds drawers, hanging and shelves in useful amounts."
    ],
    ideas: [
      { title: "Keep the window clear", text: "Run storage along the side walls and stop short of the window, so light reaches the whole room." },
      { title: "Plain, flat panels", text: "A white, flat-fronted finish suits a mid-century interior and does not compete with the architecture." },
      { title: "A clear middle", text: "Leave the centre open so you can move through the room and reach every drawer without squeezing past." }
    ],
    projectNote: "The portfolio photo shows a walk-in with the window end left open. It is an example of the layout, not a Beaumaris installation.",
    services: ["walk-in-wardrobes", "built-in-wardrobes", "wardrobe-interiors"],
    faqs: [
      { q: "Can a walk-in robe in Beaumaris keep a window?", a: "Yes. We plan the storage along the side walls and leave the window end free. Tell us where the window sits and we plan around it." },
      { q: "Do you plan walk-in robes for a converted bedroom?", a: "Yes. Send the room size and, if you can, a photo. We confirm the sizes on site and check the walkway before anything is made." }
    ],
    nearby: ["black-rock", "sandringham", "cheltenham"]
  }
];
