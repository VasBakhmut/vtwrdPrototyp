// Shape of the copy for one suburb page. Every field is written by hand for that suburb: no template text,
// because near-identical pages across suburbs are the thing search engines penalise. tests/suburb-uniqueness.test.cjs enforces it.
export type SuburbPage = {
  /** Same slug as in lib/areas.ts. */
  slug: string;
  /** Under 156 characters, and different on every page. */
  metaDescription: string;
  /** The opening paragraph under the heading. */
  lead: string;
  /** Two paragraphs about the homes and the storage they need. Hedged: "often", "many", never a claim about a specific street. */
  local: [string, string];
  /** Three storage ideas that fit this suburb's typical homes. */
  ideas: { title: string; text: string }[];
  /** One sentence tying the portfolio photo to this suburb. The photo is an example, not a job in this suburb. */
  projectNote: string;
  /** Slugs from lib/service-content.ts that are relevant here. */
  services: string[];
  /** Two questions that nobody else's page asks. */
  faqs: { q: string; a: string }[];
  /** Slugs of neighbouring suburbs in lib/areas.ts. */
  nearby: string[];
};
