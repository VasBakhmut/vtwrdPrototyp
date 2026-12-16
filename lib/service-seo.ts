// Long-form, answer-first content for each service page (SEO + GEO).
// Rules: no invented prices, lead times, load ratings or customer claims. Only facts that already exist elsewhere on the site
// (free measure, White standard finish, special-order finishes, Melbourne design/manufacture/install) or general, clearly hedged guidance.

export type ServiceSeo = {
  answer: string; // direct 40-60 word answer, written to be quoted by search and AI assistants
  facts: [string, string][]; // quick facts panel
  sections: { title: string; paragraphs: string[]; points?: string[] }[];
  chooseIf: string[];
  notIf: string[];
  faqs: { q: string; a: string }[];
  related: string[]; // other service slugs
  guides: string[]; // guide slugs
};

export const serviceSeo: Record<string, ServiceSeo> = {
  'built-in-wardrobes': {
    answer: 'A built-in wardrobe is storage fitted wall to wall inside a bedroom opening or along a bedroom wall, so there are no gaps for dust or lost space. VT Wardrobes measures your room, plans hanging, shelves and drawers together with the doors, then manufactures and installs the wardrobe across metropolitan Melbourne.',
    facts: [['Best for', 'Bedrooms, recesses and wall-to-wall openings'], ['Storage', 'Single and double hanging, shelves, four-drawer towers, shoe shelves'], ['Doors', 'Mirrored or white sliding doors, hinged doors, or open fronts'], ['Standard finish', 'Classic White (other finishes by special order)'], ['Service', 'Free measure, design, manufacture and installation']],
    sections: [
      { title: 'Why a built-in wardrobe suits most bedrooms', paragraphs: ['A freestanding wardrobe stops at its own cabinet size. A built-in wardrobe is designed around the room, so it can use the full width of a recess, rise to the ceiling or bulkhead, and sit tight against walls. That usually means more usable storage in the same floor area and a cleaner finish, because the doors and the interior are planned as one system.', 'Because the interior is custom, you decide how much of the wardrobe is hanging, shelving and drawers. A couple sharing a wardrobe often wants two separate zones; a single person with long coats may want one tall hanging section. The layout follows what you actually keep.'] },
      { title: 'Planning the interior before the doors', paragraphs: ['We plan the inside first because it decides which doors will work. Sliding doors never swing into the room, but they only open part of the width at a time, so a drawer tower should not sit behind the point where two panels overlap. Hinged doors give full access but need clear floor space to open.'], points: ['Long hanging for coats and dresses, double hanging for shirts and trousers', 'Four-drawer towers with shelving above for folded clothes and small items', 'Low shoe shelves beneath hanging space to keep the floor clear', 'Top shelves for bags, luggage and seasonal items'] },
      { title: 'What we check at the free measure', paragraphs: ['Walls and ceilings are rarely perfectly straight, so we build from site measurements, not assumptions. At the free measure we check wall alignment, floor level, skirting boards, cornices and bulkheads, power points and switches, and how the room door and windows sit relative to the wardrobe.', 'We also confirm whether an old wardrobe needs removing. Removal and any repair work are identified separately in your quote, so you see what is included before you decide.'] },
      { title: 'Doors, finishes and materials', paragraphs: ['Classic White is our standard finish: bright, calm and easy to coordinate with most bedrooms. Other solid colours and timber-look boards can be arranged as special orders, subject to availability. The standard board thickness in our layouts is 16 mm. Mirrored sliding doors add a full-length mirror and reflect light, which can make a smaller bedroom feel larger.'] },
    ],
    chooseIf: ['You have a recess, alcove or a full bedroom wall you want to use completely', 'You want hanging, shelves and drawers planned together', 'You want sliding doors so nothing swings into the room'],
    notIf: ['You have a separate dressing room, where an open walk-in layout is usually a better fit', 'You only need to refit the inside of an existing wardrobe, where a wardrobe interior upgrade may be simpler'],
    faqs: [
      { q: 'What is the difference between a built-in wardrobe and a freestanding wardrobe?', a: 'A built-in wardrobe is made to fit your specific opening or wall and is fixed in place, so it can use the whole width and height and leave no gaps. A freestanding wardrobe is a standalone piece of furniture in a fixed size, which can leave unused space around it.' },
      { q: 'Should I choose sliding or hinged doors for a built-in wardrobe?', a: 'Sliding doors save floor space because they do not swing open, but only part of the width is open at once. Hinged doors give full access to the interior but need clearance to open. We recommend a door type after checking your opening and room layout. Our guide on sliding versus hinged doors explains the trade-offs.' },
      { q: 'Can you build around bulkheads, skirting boards and uneven walls?', a: 'Yes. These are checked at the measure so the wardrobe is designed around the actual room. Where walls are out of square, the design allows for it rather than forcing a standard size.' },
      { q: 'Do you remove my old wardrobe?', a: 'Tell us at the enquiry what is staying and what needs removing. Removal and any making-good work are identified separately in the quote so the scope is clear.' },
      { q: 'How do I get a price for a built-in wardrobe?', a: 'Pricing depends on dimensions, storage layout, doors, finish and site conditions. Request a free measure and quote, or start with a ready layout or the 3D planner and send us your design.' },
      { q: 'Do you install built-in wardrobes across Melbourne?', a: 'Yes. VT Wardrobes designs, manufactures and installs across metropolitan Melbourne, with a focus on Bayside, the South-East and the Mornington Peninsula.' },
    ],
    related: ['wardrobe-interiors', 'sliding-doors', 'walk-in-wardrobes'], guides: ['sliding-vs-hinged-wardrobe-doors', 'how-to-measure-wardrobe-opening', 'wardrobe-cost-melbourne'],
  },
  'walk-in-wardrobes': {
    answer: 'A walk-in wardrobe is a dedicated dressing room fitted with open storage along one, two or three walls. VT Wardrobes plans straight, L-shaped and U-shaped layouts around your room, keeping a clear central walkway and reachable drawers, then manufactures and installs them across metropolitan Melbourne.',
    facts: [['Best for', 'Dedicated dressing rooms and large robes'], ['Layouts', 'Straight, L-shaped and U-shaped'], ['Storage', 'Hanging, drawers, shoe shelves and open shelving'], ['Fronts', 'Open interior, without sliding doors across the room'], ['Service', 'Free measure, design, manufacture and installation']],
    sections: [
      { title: 'Choosing between straight, L-shaped and U-shaped layouts', paragraphs: ['The shape of your room decides the layout. A straight run along one wall suits a narrow room and leaves the most floor space. An L-shaped layout uses two adjoining walls and adds a return for extra hanging or drawers. A U-shaped layout uses three walls and offers the most storage, but only works if the room is wide enough to keep a comfortable walkway between the two side runs.', 'More shelving is not always better. A smaller walk-in with a U-shape can feel cramped, and an L-shape often gives better access. We help you weigh storage against movement before the layout is confirmed.'] },
      { title: 'Planning access, drawers and corners', paragraphs: ['In a walk-in, the central floor space is part of the design. Drawer fronts need room to open fully with a person standing in front of them, and corner shelves must stay reachable. We check the position of the entrance, any window, light fittings and the door swing so the storage does not block movement or daylight.'], points: ['Independent dimensions for each wall, so the room does not have to be symmetrical', 'Double hanging for shirts and trousers, long hanging for dresses and coats', 'Four-drawer towers and open shelves for folded items', 'Low shoe shelves and a continuous upper shelf'] },
      { title: 'Why walk-in layouts stay open', paragraphs: ['Our walk-in layouts are open room interiors, without doors across each run. This keeps the room bright and easy to use, and avoids doors competing for space in a small room. If you want enclosed storage, a built-in wardrobe with sliding or hinged doors is the better fit.'] },
      { title: 'Using the planner and ready layouts', paragraphs: ['You can start from a ready walk-in layout and adjust it in the 3D planner: change wall lengths, the number of shelves, drawers and hanging sections. The planner gives an indicative design; the final specification, clearances and fixing details are confirmed at your free measure.'] },
    ],
    chooseIf: ['You have a spare room, a large ensuite robe or a dedicated dressing area', 'You want drawers, hanging and shoe storage in one easy-to-use space', 'You prefer open storage you can see at a glance'],
    notIf: ['You want doors that close off the storage, where a built-in wardrobe is better', 'Your room is very narrow, where a straight layout may leave better access than L or U shapes'],
    faqs: [
      { q: 'How big does a room need to be for a walk-in wardrobe?', a: 'It depends on the layout. A straight run needs the least width. L- and U-shaped layouts need enough floor space to leave a comfortable central walkway and let drawers open fully. We check this at the measure rather than relying on a single minimum size.' },
      { q: 'Does a walk-in wardrobe have doors?', a: 'Our walk-in layouts are open interiors. Sliding wardrobe doors are planned for a built-in opening rather than across every run in a room.' },
      { q: 'Can the two sides of a U-shaped walk-in be different lengths?', a: 'Yes. Each wall has its own dimensions, so the layout follows the room even when it is not symmetrical.' },
      { q: 'Can I plan a walk-in wardrobe online first?', a: 'Yes. Open a ready walk-in layout in the 3D planner, adjust it, and send it with your quote request. The design is reviewed and confirmed at the free measure.' },
      { q: 'Is a walk-in wardrobe worth it for a small room?', a: 'Often a straight or L-shaped layout works well in a compact room. The aim is to add storage without losing movement space, which we assess at the measure.' },
      { q: 'Do you install walk-in wardrobes across Melbourne?', a: 'Yes, across metropolitan Melbourne, including Bayside, the South-East and the Mornington Peninsula.' },
    ],
    related: ['built-in-wardrobes', 'wardrobe-interiors', 'walk-in-pantries'], guides: ['wardrobe-cost-melbourne', 'how-to-measure-wardrobe-opening', 'sliding-vs-hinged-wardrobe-doors'],
  },
  'wardrobe-interiors': {
    answer: 'A wardrobe interior upgrade keeps your existing opening and replaces what is inside with storage planned around your routine: separate zones for hanging, shoes, drawers and shelves. VT Wardrobes measures the opening, checks door access and bulkheads, then manufactures and installs the new interior across metropolitan Melbourne.',
    facts: [['Best for', 'Existing recesses and niches that waste space'], ['Storage', 'Hanging zones, shoe shelves, four-drawer units, shelving towers'], ['Keeps', 'Your existing opening, and often existing doors'], ['Standard finish', 'Classic White (other finishes by special order)'], ['Service', 'Free measure, design, manufacture and installation']],
    sections: [
      { title: 'When an interior upgrade makes sense', paragraphs: ['Many wardrobes are the right size but poorly organised: a single long rail, a few fixed shelves and a pile of items on the floor. If the opening and doors are fine, rebuilding only the interior is often the most direct way to gain storage. The result is a wardrobe that suits the clothes you own, rather than the standard layout it was built with.'] },
      { title: 'Zoning the space', paragraphs: ['The most effective interiors divide the opening into zones sized to what is stored in each. We position drawers and shelves where they are easy to reach, and keep long garments in full-height sections.'], points: ['Separate hanging heights for long and short garments', 'Low shoe shelves beneath hanging space', 'Four-drawer towers with adjustable shelves above', 'Shelf spacing set for folded clothes, bags and boxes'] },
      { title: 'Checking door access and bulkheads', paragraphs: ['A drawer unit only works if its drawers can open fully. With existing sliding doors, the clear opening must line up with the drawer position, so we check door travel and handles at the measure. We also review bulkheads and ceiling height so the top shelf and uprights sit correctly.', 'Horizontal shelves provide the storage surfaces, and narrower supports are used where the design allows, which helps keep the interior light and easy to see into.'] },
      { title: 'Shelf and depth details', paragraphs: ['Our standard layouts use 16 mm board, a 445 mm shelf depth and a recommended clear depth for hanging. Niche storage can also include extra shelves and low shoe levels. Final dimensions always depend on the actual opening, confirmed at your free measure.'] },
    ],
    chooseIf: ['Your opening and doors are fine but the inside does not work', 'You want drawers behind existing sliding doors', 'You want to add shoe storage and dedicated zones without rebuilding the whole wardrobe'],
    notIf: ['The doors or opening also need replacing, where a full built-in wardrobe may be better value', 'You are building a new dressing room, where an open walk-in layout is a better fit'],
    faqs: [
      { q: 'Can I keep my existing sliding doors and just replace the inside?', a: 'Often yes. We check that the clear opening lines up with the drawers and that the doors can be re-hung or kept. This is confirmed at the free measure.' },
      { q: 'What can I fit in a standard wardrobe niche?', a: 'Typically a combination of hanging, shelves, low shoe storage and a four-drawer unit. The exact mix depends on the width and height of your opening.' },
      { q: 'Do wardrobe interiors need drawers?', a: 'No. Drawers suit folded clothes and small items, but you can use hanging and shelves only. We plan the mix around what you store.' },
      { q: 'How is an interior upgrade quoted?', a: 'It is quoted after we review the opening, layout, finish and any removal of the old fit-out. Request a free measure and quote to start.' },
      { q: 'Can I try layouts first?', a: 'Yes. Open the niche layout in the 3D planner, adjust it, and send it with your request. The design is confirmed at the measure.' },
    ],
    related: ['built-in-wardrobes', 'sliding-doors', 'linen-cupboards'], guides: ['how-to-measure-wardrobe-opening', 'wardrobe-cost-melbourne', 'sliding-vs-hinged-wardrobe-doors'],
  },
  'sliding-doors': {
    answer: 'Sliding wardrobe doors run on a track instead of swinging open, which saves floor space in bedrooms. VT Wardrobes offers mirror and white sliding door sets for built-in wardrobe openings, made to measure and installed after a free measure across metropolitan Melbourne.',
    facts: [['Best for', 'Built-in wardrobes and recesses with limited floor space'], ['Options', 'Mirror or white vinyl doors'], ['Panels', 'Two or three panels, depending on the opening'], ['Made to', 'Your measured opening, with track and overlap confirmed'], ['Service', 'Free measure, manufacture and installation']],
    sections: [
      { title: 'How sliding doors work', paragraphs: ['Sliding doors hang from, or run along, a track at the top and bottom of the opening. Panels overlap and slide past each other, so nothing swings into the room. This is why they suit bedrooms where a hinged door would hit a bed or walkway.', 'The trade-off is access: with two panels, you can only open about half the wardrobe at a time. That is why interior layout and door choice should be planned together.'] },
      { title: 'Mirror or white', paragraphs: ['A full-length mirror reflects light and replaces a separate dressing mirror, which helps in smaller rooms. White panels give a quiet, minimal frontage that keeps the wardrobe visually calm. Choose the one that suits the room. Panel widths and track configuration are confirmed for your opening.'], points: ['Mirror sliding door set', 'White sliding door set', 'Two doors up to 2400 mm wide, three doors from 2600 mm'] },
      { title: 'Why the opening matters', paragraphs: ['Door overlap, track depth and the clear opening decide how much of the wardrobe you can reach at once. We measure the opening in several places because floors, ceilings and walls are rarely perfectly level. A well-fitted door glides smoothly and sits flush; a poorly measured one rubs or leaves gaps.'] },
      { title: 'Sliding doors and walk-in wardrobes', paragraphs: ['Sliding doors are planned for a built-in opening, not placed across every run in a walk-in room. If you have a dressing room, an open walk-in layout is usually a better fit. Browse the sliding door options and request a quote for the design that suits your opening.'] },
    ],
    chooseIf: ['You have a built-in opening and limited floor space', 'You want a mirror without buying a separate one', 'You prefer a clean, flat frontage'],
    notIf: ['You need full access to the whole interior at once, where hinged doors may suit better', 'You have a walk-in room, where open storage is usually preferable'],
    faqs: [
      { q: 'Are sliding doors better than hinged doors?', a: 'Sliding doors save floor space and suit bedrooms where hinged doors would collide with furniture. Hinged doors give full access to the interior. The right choice depends on your room. See our guide on sliding versus hinged wardrobe doors.' },
      { q: 'Can I get mirrored sliding doors?', a: 'Yes. We offer a mirror sliding door set and a white sliding door set.' },
      { q: 'How many panels will my wardrobe have?', a: 'Two or three panels, depending on the width of the opening. Panel widths and tracks are confirmed at your measure.' },
      { q: 'Can sliding doors be added to an existing wardrobe?', a: 'Often, depending on the opening and structure. We check this at the free measure.' },
      { q: 'How do I order sliding doors?', a: 'Choose a design on the sliding doors page, then request a quote. We measure your opening and confirm the specification before manufacture.' },
    ],
    related: ['built-in-wardrobes', 'wardrobe-interiors', 'kids-wardrobes'], guides: ['sliding-vs-hinged-wardrobe-doors', 'how-to-measure-wardrobe-opening', 'wardrobe-cost-melbourne'],
  },
  'kids-wardrobes': {
    answer: 'A kids’ wardrobe is bedroom storage planned for a child’s height and habits today, with space to change as they grow. VT Wardrobes combines low shelves and drawers a child can reach with higher storage for seasonal items, and manufactures and installs across metropolitan Melbourne.',
    facts: [['Best for', 'Children’s bedrooms and shared rooms'], ['Storage', 'Low shelves, drawers, hanging and shoe or basket space'], ['Doors', 'Sliding, hinged or open, depending on the room'], ['Standard finish', 'Classic White (other finishes by special order)'], ['Service', 'Free measure, design, manufacture and installation']],
    sections: [
      { title: 'Plan for today and the next stage', paragraphs: ['Children grow quickly, so the best kids’ wardrobes separate what a child can reach from what an adult manages. Everyday clothes sit low where a child can help themselves; less-used items go higher. We discuss which shelf positions and hanging sections need flexibility, because not every fitted component can be moved after installation.'] },
      { title: 'A practical mix of storage', paragraphs: ['Short hanging suits children’s clothes and leaves room beneath for baskets or shoes. Drawers keep folded clothes together, and open shelves work for toys and books.'], points: ['Lower everyday storage zones', 'Separate hanging and folded-clothes sections', 'Space for shoes, baskets and seasonal items'] },
      { title: 'Safety and doors', paragraphs: ['Sliding doors avoid swing space in a small bedroom. Handles, soft-close options and fixing points should be discussed with your installer, and we check the wardrobe will be properly fixed to the wall. We do not make blanket safety claims; tell us about your child’s age and needs so we can plan sensibly.'] },
    ],
    chooseIf: ['You want storage children can use independently', 'You are fitting out a shared or small bedroom', 'You want a wardrobe that can change as needs change'],
    notIf: ['You only need a freestanding unit, where furniture may be enough', 'You need a full walk-in dressing space'],
    faqs: [
      { q: 'Can a kids’ wardrobe be adapted as the child grows?', a: 'The layout can be planned with change in mind. Discuss which shelf positions and hanging sections need flexibility before manufacture, as not every fitted component is adjustable afterwards.' },
      { q: 'What storage works best for young children?', a: 'Low drawers and shelves they can reach, short hanging, and baskets for toys or shoes. Higher shelves can hold seasonal items.' },
      { q: 'Do kids’ wardrobes need doors?', a: 'Not always. Open shelves are easy for children; sliding doors can hide clutter and save space.' },
      { q: 'Can you fit a wardrobe into a small kids’ room?', a: 'Often yes. A compact built-in or niche layout can add a lot of storage. We confirm the design at the measure.' },
      { q: 'How is it priced?', a: 'It is quoted after we review the room, layout, finish and any removal. Request a free measure and quote.' },
    ],
    related: ['built-in-wardrobes', 'sliding-doors', 'wardrobe-interiors'], guides: ['wardrobe-cost-melbourne', 'sliding-vs-hinged-wardrobe-doors', 'how-to-measure-wardrobe-opening'],
  },
  'linen-cupboards': {
    answer: 'A linen cupboard or hallway storage unit uses shelves sized for towels, bedding and household items. VT Wardrobes measures the opening, plans shelf spacing and access, and manufactures and installs custom shelving across metropolitan Melbourne.',
    facts: [['Best for', 'Hallways, bathrooms and existing cupboards'], ['Storage', 'Open shelves with spacing set for folded linen and baskets'], ['Access', 'Hinged or sliding doors, or open shelving'], ['Standard finish', 'Classic White (other finishes by special order)'], ['Service', 'Free measure, design, manufacture and installation']],
    sections: [
      { title: 'Shelf spacing that suits what you store', paragraphs: ['A linen cupboard works best when the spacing matches folded towels, bedding and baskets. Too much space between shelves wastes height; too little makes items hard to remove. We set shelf positions around what you actually store.'] },
      { title: 'Depth and access', paragraphs: ['Deep shelves can hide items at the back, so depth and access matter as much as the number of shelves. We measure the opening and check door swing or sliding access so the cupboard is easy to use.'], points: ['Open shelf layouts within existing cupboards', 'Shelf spacing for towels and bulky linen', 'White standard or special-order finishes'] },
      { title: 'Replacing only the shelves', paragraphs: ['If the cupboard itself is fine, we can replace only the shelving. Tell us what stays and what needs removing so the quote covers the actual work.'] },
    ],
    chooseIf: ['You have a hallway or bathroom cupboard that is hard to use', 'You want shelves matched to towels and bedding', 'You want better use of an awkward recess'],
    notIf: ['You need hanging space for clothes, where a wardrobe interior is a better fit'],
    faqs: [
      { q: 'Can you replace only the shelves in a linen cupboard?', a: 'Yes, subject to the existing opening and fixing conditions. Tell us what stays and what needs removing.' },
      { q: 'What shelf spacing is best for towels?', a: 'It depends on how you fold and stack them. We plan spacing around your items and discuss options at the measure.' },
      { q: 'Can linen storage have doors?', a: 'Yes, hinged or sliding, depending on the opening. Open shelving is also possible.' },
      { q: 'Do you do hallway storage?', a: 'Yes. We design custom shelving and cupboards for hallways across metropolitan Melbourne.' },
      { q: 'How is it quoted?', a: 'After we review the opening, shelving layout and finish. Request a free measure and quote.' },
    ],
    related: ['walk-in-pantries', 'wardrobe-interiors', 'garage-storage'], guides: ['how-to-measure-wardrobe-opening', 'wardrobe-cost-melbourne', 'sliding-vs-hinged-wardrobe-doors'],
  },
  'walk-in-pantries': {
    answer: 'Walk-in pantry shelving is open shelving fitted to the walls of a dedicated pantry room, planned around jars, baskets and appliances. VT Wardrobes designs straight, L-shaped and U-shaped pantry shelving, then manufactures and installs it across metropolitan Melbourne.',
    facts: [['Best for', 'Walk-in pantries and butler’s pantries'], ['Layouts', 'Straight, L-shaped and U-shaped'], ['Storage', 'Open shelves with set spacing, plus optional drawer towers'], ['Fronts', 'Open shelving rather than wardrobe doors'], ['Service', 'Free measure, design, manufacture and installation']],
    sections: [
      { title: 'Planning shelves around what you store', paragraphs: ['A good pantry shows you what you have. We plan shelf heights around jars, tins, baskets and bulky items, and keep the central access clear so you can reach everything without moving things.'] },
      { title: 'Layouts for different rooms', paragraphs: ['A straight run suits a narrow pantry. L-shaped and U-shaped layouts use two or three walls for more storage, and corners are planned so items remain reachable.'], points: ['Open shelving rather than wardrobe doors', 'Shelf spacing for containers, baskets and supplies', 'Recessed supports beneath horizontal shelves'] },
      { title: 'Loads, appliances and fixings', paragraphs: ['Pantry shelves may carry heavy jars and appliances. Tell us what you plan to store so shelf spans, supports and wall fixings can be assessed for that use. A generic layout is not a load rating, and appliance clearances are reviewed at the measure. These are pantry storage interiors, not laundry fit-outs.'] },
    ],
    chooseIf: ['You have a walk-in pantry or want to convert a small room', 'You want open shelves you can see at a glance', 'You want storage planned around your actual items'],
    notIf: ['You need enclosed cabinetry with doors, which is a different kind of project'],
    faqs: [
      { q: 'Can pantry shelves hold heavy appliances?', a: 'Tell us the items and their weights before quoting. Shelf spans, supports, wall fixings and clearances need to be assessed for that use; a generic layout is not a load rating.' },
      { q: 'Do pantries have doors?', a: 'Our pantry layouts are open shelving. The pantry room itself can have its own door.' },
      { q: 'Can I plan a pantry in the 3D planner?', a: 'Yes. Start from a pantry layout, adjust each wall and shelf spacing, and send it with your quote request.' },
      { q: 'Straight, L- or U-shaped?', a: 'It depends on the room size and doorway. We check clearances at the measure.' },
      { q: 'Do you install pantry shelving across Melbourne?', a: 'Yes, across metropolitan Melbourne, including Bayside, the South-East and the Mornington Peninsula.' },
    ],
    related: ['linen-cupboards', 'garage-storage', 'walk-in-wardrobes'], guides: ['wardrobe-cost-melbourne', 'how-to-measure-wardrobe-opening', 'sliding-vs-hinged-wardrobe-doors'],
  },
  'garage-storage': {
    answer: 'Garage storage is open shelving fitted to a garage wall to hold boxes, tubs and household equipment off the floor. VT Wardrobes plans shelf heights and spans around your garage door, tracks and access, then manufactures and installs across metropolitan Melbourne.',
    facts: [['Best for', 'Garage walls and utility areas'], ['Storage', 'Open shelving bays with taller spaces for tubs'], ['Planning', 'Checked against garage door equipment and access'], ['Loads', 'Reviewed per installation; no blanket rating'], ['Service', 'Free measure, design, manufacture and installation']],
    sections: [
      { title: 'Using the wall without blocking the garage', paragraphs: ['Garage shelving must fit around door tracks, door travel, switches and everyday access. We measure the wall and plan the shelving so doors open, cars can park and items remain easy to reach.'] },
      { title: 'Shelf heights and spans', paragraphs: ['Taller spaces suit storage tubs, while divided bays keep spans manageable. We match shelf heights to the tubs and equipment you want to store.'], points: ['Open shelving bays for boxes and household items', 'Shelf heights matched to your storage tubs', 'Layouts checked against garage door equipment'] },
      { title: 'Loads and fixings', paragraphs: ['No blanket weight capacity is advertised. The intended load, shelf span, supports and fixing surface must be reviewed for your installation, and wall construction is confirmed before manufacture.'] },
    ],
    chooseIf: ['You want to clear the garage floor', 'You want shelves matched to your storage tubs', 'You have a straight wall available'],
    notIf: ['You need heavy-duty industrial racking, which needs separate engineering'],
    faqs: [
      { q: 'Is there a standard weight capacity?', a: 'No blanket load rating is advertised. The intended load, shelf span, supports and fixing surface must be reviewed for your installation.' },
      { q: 'Will shelving block my garage door?', a: 'We check door tracks, travel and switches so shelving sits clear of equipment.' },
      { q: 'Can I choose shelf heights?', a: 'Yes. We match them to the tubs and items you want to store.' },
      { q: 'What are garage shelves made from?', a: 'Our layouts use 16 mm board in a standard White finish; other finishes are special order.' },
      { q: 'Do you install garage storage across Melbourne?', a: 'Yes, across metropolitan Melbourne, including Bayside, the South-East and the Mornington Peninsula.' },
    ],
    related: ['walk-in-pantries', 'linen-cupboards', 'wardrobe-interiors'], guides: ['how-to-measure-wardrobe-opening', 'wardrobe-cost-melbourne', 'sliding-vs-hinged-wardrobe-doors'],
  },
  'dressing-tables-bedroom-cabinetry': {
    answer: 'A custom dressing table and bedroom cabinetry combine a seated dressing area with drawers and storage fitted to your bedroom wall. VT Wardrobes designs each project individually around seating space, mirror position and the items you want within reach, then manufactures and installs across metropolitan Melbourne.',
    facts: [['Best for', 'Bedrooms with space for a dressing area'], ['Includes', 'Dressing table, drawers and cabinetry, designed together'], ['Design', 'Individual, not a standard package'], ['Standard finish', 'Classic White (other finishes by special order)'], ['Service', 'Free measure, design, manufacture and installation']],
    sections: [
      { title: 'Designing a place to get ready', paragraphs: ['A dressing table works best when seating, knee space, lighting and mirror position are planned with the storage around it. We discuss how you use the space: make-up, hair, jewellery or accessories, and design drawers and shelves to keep these items within reach.'] },
      { title: 'Combining dressing storage with bedroom cabinetry', paragraphs: ['The dressing table can sit within a bedroom cabinetry run or occupy a separate wall. Matching finishes and drawer fronts make it feel part of the room rather than an add-on.'], points: ['Drawer storage alongside a seated dressing area', 'Cabinetry fitted to an available bedroom wall', 'White and special-order board finishes'] },
      { title: 'A custom quote, not a package', paragraphs: ['Because every room is different, dressing tables are measured and quoted individually. The 3D planner is for wardrobe and shelving layouts, so send a photo, approximate dimensions and a description of what you want through the quote form.'] },
    ],
    chooseIf: ['You want a dedicated dressing area in your bedroom', 'You want drawers and cabinetry that match your wardrobe', 'You have a spare wall or alcove'],
    notIf: ['You only need a standard freestanding dressing table'],
    faqs: [
      { q: 'Can I design a dressing table in the wardrobe planner?', a: 'The planner is for wardrobe and shelving layouts. For a dressing table, send a photo, approximate dimensions and your requirements through the quote form.' },
      { q: 'Can the dressing table match my wardrobe?', a: 'Yes. We can match board finishes so it fits with the wardrobe and cabinetry.' },
      { q: 'What should I include in my enquiry?', a: 'A photo of the wall, approximate dimensions, your suburb and what you want to store.' },
      { q: 'How is it priced?', a: 'It is quoted individually after we review your requirements and measure the space.' },
      { q: 'Do you install in Melbourne?', a: 'Yes, across metropolitan Melbourne, including Bayside, the South-East and the Mornington Peninsula.' },
    ],
    related: ['built-in-wardrobes', 'wardrobe-interiors', 'kids-wardrobes'], guides: ['wardrobe-cost-melbourne', 'how-to-measure-wardrobe-opening', 'sliding-vs-hinged-wardrobe-doors'],
  },
};
