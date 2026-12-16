// Service areas. Three region pages (/areas/bayside, /areas/south-east, /areas/mornington-peninsula) list every suburb we cover.
// Each suburb has its own page (lib/suburb-pages*.ts), a short note for the region page and a portfolio project to look at. The projects are real installation photographs,
// but their locations are not published, so the page never claims they are in the suburb they are listed under.

export type RegionSlug = 'bayside' | 'south-east' | 'mornington-peninsula';

export const regions = [
  {
    slug: 'bayside' as RegionSlug,
    name: 'Bayside',
    longName: 'Bayside Melbourne',
    answer: 'VT Wardrobes designs, manufactures and installs custom wardrobes, walk-in robes, pantry and garage storage in Bayside Melbourne, including Brighton, Hampton, Sandringham, Black Rock and Beaumaris. The measure and quote are free, and one team handles design, manufacture and installation.',
    intro: [
      'Bayside homes range from period houses with original features to newer townhouses and renovated family homes. That range is why we start from the opening you have rather than a fixed catalogue size.',
      'In older rooms we check bulkheads, cornices and skirting before settling door heights. In newer builds we check depth against the room so shelves do not crowd the walkway.',
    ],
    faqs: [
      { q: 'Which Bayside suburbs do you cover?', a: 'We cover Brighton, Hampton, Sandringham, Black Rock and Beaumaris, and the rest of metropolitan Melbourne. Include your suburb when you request a measure.' },
      { q: 'Can you work around bulkheads and cornices?', a: 'Yes. We record bulkheads, cornices and skirting at the free measure and plan the top shelf and doors around them. Any removal or repair work is listed separately in your quote.' },
      { q: 'How do I choose between sliding and hinged doors?', a: 'Sliding doors suit rooms where a bed or walkway sits close to the wardrobe. Hinged doors give wider access but need clear swing space. We compare both against your room at the measure.' },
    ],
    metaDescription: 'Custom wardrobes, walk-in robes and storage in Brighton, Hampton, Sandringham, Black Rock and Beaumaris. Free measure and quote from one Melbourne team.',
    heroProject: 'built-in-beneath-bulkhead',
  },
  {
    slug: 'south-east' as RegionSlug,
    name: 'South-East',
    longName: 'South-East Melbourne',
    answer: 'We design, manufacture and install custom wardrobes, pantry shelving, garage storage and sliding doors across Melbourne’s south-east, from Cheltenham and Mentone to Glen Waverley, Dandenong, Berwick and Pakenham. Your free measure confirms the sizes before anything is made.',
    intro: [
      'The south-east covers a long stretch, from established suburbs such as Cheltenham and Mentone to newer growth areas like Clyde North and Pakenham. Room sizes differ across that distance, so we plan each wardrobe from your measurements.',
      'Newer estates often have larger bedrooms and room for a walk-in or pantry, so those layouts are worth comparing early. In established suburbs, a built-in wardrobe in an existing recess is usually the simpler starting point.',
    ],
    faqs: [
      { q: 'Do you service Dandenong, Berwick and Pakenham?', a: 'Yes. These and the other South-East suburbs listed on this page are within our metropolitan Melbourne service area.' },
      { q: 'Can I plan a walk-in or pantry before the measure?', a: 'Yes. Use the 3D planner to set wall sizes and sections, then request a free measure. We confirm the dimensions on site and send a quote before manufacture.' },
      { q: 'Do you also build garage shelving?', a: 'Yes. We design open garage shelving around door tracks, switches and access. Loads and wall fixings are confirmed before manufacture.' },
    ],
    metaDescription: 'Custom wardrobes, pantry and garage storage across South-East Melbourne, from Cheltenham to Pakenham. Free measure and quote, installed by one team.',
    heroProject: 'walk-in-with-facing-drawer-towers',
  },
  {
    slug: 'mornington-peninsula' as RegionSlug,
    name: 'Mornington Peninsula',
    longName: 'Mornington Peninsula',
    answer: 'We design, manufacture and install custom wardrobes, linen and entry cupboards, garage storage and sliding doors on the Mornington Peninsula, from Mount Eliza and Mornington to Rosebud, Rye and Sorrento. Your free measure confirms the sizes, and the access to the room, before anything is made.',
    intro: [
      'The Peninsula mixes permanent homes with holiday houses, and the two want different things. A family home needs storage that copes with every day. A holiday house needs rooms that suit changing guests, and beds and bedding that are easy to find.',
      'Houses here also range from older cottages and thick-walled period homes to newer estates, and many sit on slopes. We check walls, floors and the way into the room at the measure, so the layout is planned for the house you actually have.',
    ],
    faqs: [
      { q: 'Which Mornington Peninsula suburbs do you cover?', a: 'The suburbs listed on this page, from Mount Eliza to Sorrento and across to Hastings and Somerville. If yours is not listed, ask when you request a measure.' },
      { q: 'Do you work in holiday homes?', a: 'Yes. Tell us when the house is free and who can let us in, and we arrange the measure and the installation around it.' },
      { q: 'Can you plan around steps and sloping sites?', a: 'Yes. Tell us about stairs, narrow doors and parking when you enquire. Access affects how the pieces reach the room, so we plan for it.' },
    ],
    metaDescription: 'Custom wardrobes, linen cupboards and garage storage across the Mornington Peninsula, from Mount Eliza to Sorrento. Free measure and quote from one team.',
    heroProject: 'timber-look-walk-in',
  },
];

const suburbs: [slug: string, name: string, region: RegionSlug, project: string, note: string][] = [
  ['brighton', 'Brighton', 'bayside', 'built-in-beneath-bulkhead', 'If your Brighton bedroom has a bulkhead, deep skirting or period cornices, we measure those first. Hanging and drawers can then sit beneath the bulkhead without the doors or top shelf fouling it.'],
  ['hampton', 'Hampton', 'bayside', 'central-drawer-built-in', 'Where a Hampton bedroom has a single recess for storage, a central drawer tower between two hanging zones makes use of the full opening. The free measure confirms how deep the shelves can go.'],
  ['sandringham', 'Sandringham', 'bayside', 'kids-niche-wardrobe', 'For a Sandringham child’s room, a niche wardrobe with low shelves and a drawer tower keeps everyday clothes within reach. The layout can be adjusted later as the room’s use changes.'],
  ['black-rock', 'Black Rock', 'bayside', 'linen-behind-hinged-doors', 'A crowded hallway or linen cupboard in Black Rock needs shelves spaced for towels and bedding. We also check the hallway width before choosing hinged or sliding doors.'],
  ['beaumaris', 'Beaumaris', 'bayside', 'window-end-walk-in', 'If your Beaumaris walk-in has a window at the far end, we keep that wall clear and run storage along the two side walls, with the walkway left open in the middle.'],
  ['cheltenham', 'Cheltenham', 'south-east', 'compact-corner-hanging', 'If a Cheltenham bedroom is short on wall space, an L-shaped run uses the corner for two levels of hanging. We check the door swing and window position so the corner stays reachable.'],
  ['mentone', 'Mentone', 'south-east', 'recessed-linen-shelves', 'Linen cupboards and hallway recesses in Mentone suit full-width shelves with recessed supports. We space the levels for towels and bedding and allow for the depth of the opening.'],
  ['parkdale', 'Parkdale', 'south-east', 'timber-look-corner-drawer-storage', 'For a Parkdale walk-in that needs plenty of drawers, towers on two adjoining walls sit beside full-height and split hanging. The timber-look finish shown is a special-order option.'],
  ['mordialloc', 'Mordialloc', 'south-east', 'garage-wall-shelving', 'A Mordialloc garage wall can be divided into shelving bays below the door tracks. We confirm the wall construction and intended loads before manufacture.'],
  ['bentleigh', 'Bentleigh', 'south-east', 'white-walk-in-drawer-tower', 'A small Bentleigh walk-in works well with double hanging on one wall, and longer hanging plus a four-drawer tower on the other, with the entrance kept open.'],
  ['bentleigh-east', 'Bentleigh East', 'south-east', 'walk-in-double-hanging', 'If your Bentleigh East wardrobe is mostly hanging clothes, a layout with two rail heights and no drawer towers uses the wall height and keeps the floor clear.'],
  ['glen-waverley', 'Glen Waverley', 'south-east', 'walk-in-with-facing-drawer-towers', 'In a narrow Glen Waverley walk-in, drawer towers can face each other across the walkway, with shelving above and hanging on the back wall. We check the clear width between them.'],
  ['mount-waverley', 'Mount Waverley', 'south-east', 'timber-look-walk-in', 'A Mount Waverley dressing room can take a timber-look finish against painted walls, with a central four-drawer tower and open shelves. Exact boards and availability are confirmed before manufacture.'],
  ['dandenong', 'Dandenong', 'south-east', 'three-bay-linen-storage', 'A wide Dandenong storage cupboard can be split into vertical bays to keep shelf spans manageable. Shelf positions can be adjusted to suit what you store.'],
  ['narre-warren', 'Narre Warren', 'south-east', 'corner-pantry-shelving', 'For a corner pantry in Narre Warren, long shelves can turn the corner on recessed supports, so baskets and containers stay reachable. Shelf heights follow the items you use.'],
  ['berwick', 'Berwick', 'south-east', 'three-wall-pantry-shelves', 'A compact Berwick pantry can have shelves on all three walls with the centre left open. Recessed supports keep the front edges accessible, and we confirm appliance space and loads at the measure.'],
  ['clyde-north', 'Clyde North', 'south-east', 'kids-niche-wardrobe', 'For a child’s room in Clyde North, one rail, low shoe shelves and four drawers fit in a compact opening. The low shelves are easy for a child to reach.'],
  ['cranbourne', 'Cranbourne', 'south-east', 'central-drawer-built-in', 'In a Cranbourne bedroom, long coats and shorter shirts need different rail heights. This layout puts four drawers and shelves between a full-length hanging bay and a double-hanging bay.'],
  ['pakenham', 'Pakenham', 'south-east', 'window-end-walk-in', 'A Pakenham spare room with a rear window suits two storage runs facing a central walkway. The window stays unobstructed, and the walkway sets how deep the shelves can be.'],
  ['frankston', 'Frankston', 'south-east', 'built-in-beneath-bulkhead', 'Frankston bedrooms with a bulkhead over the wardrobe opening need the interior planned to fit beneath it. Hanging, a drawer tower and shelves can share the one framed opening.'],
  ['mornington', 'Mornington', 'mornington-peninsula', 'white-walk-in-drawer-tower', 'In a Mornington main bedroom, a walk-through robe can fill the passage to the ensuite, with hanging on one side and drawers on the other. We check which way the bathroom door swings first.'],
  ['mount-eliza', 'Mount Eliza', 'mornington-peninsula', 'timber-look-corner-drawer-storage', 'A Mount Eliza house with several bedrooms is best measured in one visit, so the wardrobes share a finish and each room still gets a layout that suits whoever sleeps there.'],
  ['mount-martha', 'Mount Martha', 'mornington-peninsula', 'compact-corner-hanging', 'A Mount Martha wardrobe can be planned for easy reach, with everyday clothes between knee and shoulder height and drawers in the middle, so nothing you use often is too high or too low.'],
  ['safety-beach', 'Safety Beach', 'mornington-peninsula', 'central-drawer-built-in', 'Two people sharing a Safety Beach wardrobe can have equal halves: a central drawer tower with a hanging bay either side, adjusted if one of you needs more rail.'],
  ['dromana', 'Dromana', 'mornington-peninsula', 'walk-in-double-hanging', 'Dromana homes on a slope can have steps, split levels and narrow ways in. We ask about access at the start, so the layout can be made in pieces that fit the route.'],
  ['rosebud', 'Rosebud', 'mornington-peninsula', 'recessed-linen-shelves', 'A Rosebud hall cupboard can take shelves spaced for towels and bedding, with a tall bottom bay for beach bags. In older timber-framed walls we check the lining before choosing fixings.'],
  ['rye', 'Rye', 'mornington-peninsula', 'kids-niche-wardrobe', 'For a Rye bunk room or guest room, open shelves, a short rail and a deep section for bedding suit guests who change every week. Sliding doors save the floor space beside the bunks.'],
  ['sorrento', 'Sorrento', 'mornington-peninsula', 'timber-look-walk-in', 'In a Sorrento house with thick walls we record the depth and reveal of every opening, so a dressing room or wardrobe is made to the walls as they are, not as drawn.'],
  ['hastings', 'Hastings', 'mornington-peninsula', 'garage-wall-shelving', 'A Hastings garage that doubles as a workshop needs shelving planned for weight: heavy tools and paint low, lighter camping and boating gear higher, and the bench area left clear.'],
  ['somerville', 'Somerville', 'mornington-peninsula', 'linen-behind-hinged-doors', 'A Somerville entry cupboard can split the space by use: coats on a rail, boots on an open low shelf, hats and bags up high, all behind doors that close when visitors arrive.'],
];

export const areas = suburbs.map(([slug, name, regionSlug, project, note]) => ({
  slug, name, regionSlug, project, note,
  /** Display name of the region, used by the footer and service-area blocks. */
  region: regions.find((r) => r.slug === regionSlug)!.name,
}));

export const findRegion = (slug: string) => regions.find((r) => r.slug === slug);
export const findArea = (slug: string) => areas.find((a) => a.slug === slug);
/** Link to a suburb's own page. */
export const areaHref = (a: { regionSlug: string; slug: string }) => `/areas/${a.regionSlug}/${a.slug}`;
