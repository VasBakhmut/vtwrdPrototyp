"use client";
import { useMemo, useState } from "react";
import { ProductCard, type CatalogItem } from "./product-card";

type Sort = "featured" | "low" | "high";

/** One catalogue used by Ready layouts and Sliding doors: same toolbar, same card, same grid. */
export function ProductCatalog({ id, items, groups, noun, label }: { id: string; items: CatalogItem[]; groups: string[]; noun: string; label: string }) {
  const [group, setGroup] = useState("All");
  const [sort, setSort] = useState<Sort>("featured");
  const shown = useMemo(() => {
    const list = items.filter((i) => group === "All" || i.group === group);
    if (sort === "featured") return list;
    return [...list].sort((a, b) => ((a.price ?? Infinity) - (b.price ?? Infinity)) * (sort === "low" ? 1 : -1));
  }, [items, group, sort]);

  return <section className="pcat" id={id} aria-label={label}>
    <div className="pcat-toolbar">
      <div className="pcat-filters" role="group" aria-label={"Filter " + noun}>
        {["All", ...groups].map((g) => <button type="button" key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>{g === "All" ? "All " + noun : g}<span>{g === "All" ? items.length : items.filter((i) => i.group === g).length}</span></button>)}
      </div>
      <label className="pcat-sort">Sort<select value={sort} onChange={(e) => setSort(e.target.value as Sort)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
    </div>
    <p className="pcat-count" role="status" aria-live="polite">{shown.length} {shown.length === 1 ? noun.replace(/s$/, "") : noun}</p>
    <ul className="pcat-grid">
      {shown.map((p, i) => <li key={p.id}><ProductCard p={p} priority={i < 3} /></li>)}
    </ul>
  </section>;
}
