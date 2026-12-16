// Product-page copy for each sliding door option. Facts only: nothing here states a price, lead time or performance figure.
export type DoorContent = {
  headline: string;
  overview: string[];
  idealFor: string[];
  specs: [string, string][];
  included: string[];
  faqs: { q: string; a: string }[];
};

const shared = {
  included: ['Free on-site measure of your opening', 'Doors manufactured to your measured size', 'Top and bottom track system suited to your opening', 'Professional installation across metropolitan Melbourne', 'Final check that doors slide smoothly and sit flush'],
  specsBase: [['Door type', 'Sliding wardrobe doors on a track'], ['Made to', 'Your measured opening, confirmed after a free measure'], ['Service area', 'Metropolitan Melbourne, including Bayside, the South-East and the Mornington Peninsula']] as [string, string][],
};

export const doorContent: Record<string, DoorContent> = {
  'frameless-mirror-sliding-doors': {
    headline: 'More mirror. Less visible framing.',
    overview: ['Frameless mirror panels give an existing wardrobe opening a continuous mirrored frontage, without the prominent vertical framing of a framed set. Top and bottom tracks remain part of the sliding system.', 'Choose the set around your measured opening. Panel overlap and access to internal drawers must be checked together; this is a door set, not a complete wardrobe interior.'],
    idealFor: ['Bedrooms where a full-length dressing mirror is useful', 'Built-in openings with limited door swing space', 'A quieter alternative to visibly framed mirror doors'],
    specs: [['Finish', 'Frameless mirror'], ['Doors', 'Two or three according to opening width'], ...shared.specsBase],
    included: ['Mirror door panels', 'Top and bottom sliding tracks'],
    faqs: [
      {q:'Does frameless mean there are no tracks?',a:'No. The mirror faces have less visible framing, but the doors still run in a top and bottom track system. Hardware details are confirmed before manufacture.'},
      {q:'Which widths are available?',a:'The listed sets cover 1200, 1800 and 2400 mm with two panels, and 2600 and 3500 mm with three panels, at 2400 mm high. Enter your opening measurements for review.'},
      {q:'Is installation included?',a:'The displayed price is supply only including GST. Standard installation is $100 for two doors or $200 for three doors, including GST and metro delivery. Removal and site preparation are assessed separately.'},
      {q:'Will my existing drawers remain accessible?',a:'We check drawer position against the clear opening and panel travel before confirming the door arrangement.'},
    ],
  },
  'mirror-sliding-doors': {
    headline: 'Full-length mirror, no swing space.',
    overview: ['Full-length mirrored panels slide past each other on a track, so nothing swings into the room. It is a practical choice for bedrooms where a hinged door would hit a bed or walkway, and the mirror doubles as a dressing mirror.', 'Mirrored fronts reflect daylight and can make a smaller bedroom feel more open. Because only one panel opens at a time, we plan the interior with your drawers and hanging sections in mind, so everything is reachable.'],
    idealFor: ['Bedrooms with limited floor space', 'Built-in wardrobes where you want a built-in dressing mirror', 'Openings from 1.2 m to 3.0 m wide'],
    specs: [['Doors', '2 doors up to 2400 mm, 3 doors from 2600 mm'], ['Finish', 'Mirror'], ...shared.specsBase],
    included: shared.included,
    faqs: [
      { q: 'How much of the wardrobe can I open at once?', a: 'With two panels, about half the width opens at a time. This is why we plan the interior and the doors together.' },
      { q: 'Are the mirrors safe?', a: 'Tell us about your household when you enquire. We confirm the mirror specification and fixing with your quote rather than relying on a generic description.' },
      { q: 'Can these doors fit an existing opening?', a: 'Often, depending on the opening and structure. We confirm at the free measure.' },
      { q: 'How do I order?', a: 'Choose your opening width, add the doors to your cart and complete checkout. We then arrange your free measure and confirm final dimensions before manufacture.' },
    ],
  },
  'white-sliding-doors': {
    headline: 'A quiet white frontage.',
    overview: ['White sliding panels give a clean, minimal frontage that keeps the wardrobe visually calm and the storage out of sight. White suits most bedrooms and coordinates easily with Classic White interiors.', 'Like all sliding doors, they save floor space compared with hinged doors. We check the track depth, overlap and clear opening at your measure so the doors glide smoothly and sit flush.'],
    idealFor: ['Minimal, light-coloured bedrooms', 'Wardrobes where you do not want a mirror', 'Openings from 1200 mm to 3500 mm wide'],
    specs: [['Doors', '2 doors up to 2400 mm, 3 doors from 2600 mm'], ['Finish', 'White vinyl'], ...shared.specsBase],
    included: shared.included,
    faqs: [
      { q: 'Can I add a mirror later?', a: 'Mirror doors are a separate set with their own sizes and prices. See the Mirror Sliding Door Set.' },
      { q: 'Do white doors match my wardrobe interior?', a: 'White is our standard finish, so these doors pair naturally with a Classic White interior. Other finishes are special order.' },
      { q: 'Will the doors scratch or mark easily?', a: 'Finish details are confirmed with your quote. Ask us about care and cleaning when we measure.' },
      { q: 'How do I order?', a: 'Choose your opening width, add the doors to your cart and complete checkout. We then arrange your free measure and confirm final dimensions before manufacture.' },
    ],
  },
};
