// Every suburb page must carry its own copy. Near-identical pages across suburbs are what search engines penalise,
// so this test fails the build when two suburbs share text, a description, or when a suburb has no page at all.
const test = require("node:test");
const assert = require("node:assert/strict");
const { areas } = require("../lib/areas.ts");
const { baysidePages } = require("../lib/suburb-pages-bayside.ts");
const { southEastPagesOne } = require("../lib/suburb-pages-south-east-1.ts");
const { southEastPagesTwo } = require("../lib/suburb-pages-south-east-2.ts");

const { morningtonPages } = require("../lib/suburb-pages-mornington.ts");
const pages = [...baysidePages, ...southEastPagesOne, ...southEastPagesTwo, ...morningtonPages];
const textOf = (p) => [p.lead, ...p.local, ...p.ideas.flatMap((i) => [i.title, i.text]), p.projectNote, ...p.faqs.flatMap((f) => [f.q, f.a])].join(" ");
const words = (t) => t.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
const shingles = (t, n = 5) => { const w = words(t); const s = new Set(); for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(" ")); return s; };

test("every suburb has exactly one page, and every page has a suburb", () => {
  assert.deepEqual(pages.map((p) => p.slug).sort(), areas.map((a) => a.slug).sort());
});

test("each page is long enough, local and complete", () => {
  for (const p of pages) {
    const a = areas.find((x) => x.slug === p.slug);
    const text = textOf(p);
    assert.ok(words(text).length >= 230, `${p.slug} has only ${words(text).length} words`);
    assert.ok(text.toLowerCase().split(a.name.toLowerCase()).length - 1 >= 2, `${p.slug} barely mentions ${a.name}`);
    assert.equal(p.ideas.length, 3, `${p.slug} needs three ideas`);
    assert.equal(p.faqs.length, 2, `${p.slug} needs two questions`);
    assert.ok(p.metaDescription.length >= 90 && p.metaDescription.length <= 155, `${p.slug} description is ${p.metaDescription.length} characters`);
    assert.ok(p.services.length >= 2 && p.nearby.length >= 2, `${p.slug} needs related services and nearby suburbs`);
    for (const n of p.nearby) assert.ok(areas.some((x) => x.slug === n && x.slug !== p.slug), `${p.slug} links to unknown suburb ${n}`);
  }
});

test("no two suburbs share a description, a lead or a question", () => {
  for (const key of ["metaDescription", "lead", "projectNote"]) assert.equal(new Set(pages.map((p) => p[key])).size, pages.length, `${key} repeats`);
  assert.equal(new Set(pages.flatMap((p) => p.faqs.map((f) => f.q))).size, pages.length * 2, "a question repeats");
  assert.equal(new Set(pages.flatMap((p) => p.ideas.map((i) => i.title))).size, pages.length * 3, "an idea title repeats");
});

test("no two suburb pages overlap in wording", () => {
  const sets = pages.map((p) => ({ slug: p.slug, s: shingles(textOf(p)) }));
  let worst = { score: 0, pair: "" };
  for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++) {
    let shared = 0; for (const x of sets[i].s) if (sets[j].s.has(x)) shared++;
    const score = shared / Math.min(sets[i].s.size, sets[j].s.size);
    if (score > worst.score) worst = { score, pair: `${sets[i].slug} / ${sets[j].slug}` };
  }
  assert.ok(worst.score < 0.06, `${worst.pair} share ${(worst.score * 100).toFixed(1)}% of their five-word phrases`);
});
