import type { ReactNode } from "react";
import Link from "next/link";
import { money, type Example, type PackageRow } from "@/lib/price-content";

/** A plain, accessible table that scrolls sideways inside its own box on narrow screens. */
export function PriceTable({ caption, head, rows, note }: { caption: string; head: string[]; rows: ReactNode[][]; note?: ReactNode }) {
  return <div className="price-table-wrap">
    <div className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
      <table className="price-table">
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
    {note && <p className="price-note">{note}</p>}
  </div>;
}

export function PackageTable({ rows, caption }: { rows: PackageRow[]; caption: string }) {
  return <PriceTable caption={caption} head={["Package", "Type", "Size", "Supply only", "Supplied and installed"]}
    rows={rows.map((r) => [<Link key="n" href={r.url}>{r.name}</Link>, r.category, r.size, money(r.supply), money(r.installed)])}
    note="Prices include GST. Supply only means the board, rails and small fixings. The installed price adds our standard installation, with metro Melbourne delivery included." />;
}

export function ExampleCards({ items }: { items: Example[] }) {
  return <div className="example-grid">{items.map((e) => <article key={e.title} className="example-card">
    <h3>{e.title}</h3><p>{e.text}</p>
    <dl>{e.lines.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{money(v)}</dd></div>)}<div className="total"><dt>Total, including GST</dt><dd>{money(e.total)}</dd></div></dl>
  </article>)}</div>;
}
