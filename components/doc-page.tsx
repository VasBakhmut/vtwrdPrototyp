import type { ReactNode } from "react";

/** Shared shell for About, Contact, the legal pages and the price pages. Content stays in plain HTML for search and AI readers. */
export function DocPage({ eyebrow, title, lead, updated, wide, children }: { eyebrow: string; title: string; lead?: string; updated?: string; wide?: boolean; children: ReactNode }) {
  return <main id="main" className={wide ? "doc-page doc-page-wide" : "doc-page"}>
    <header><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{lead && <p className="doc-lead">{lead}</p>}{updated && <p className="doc-meta">Last updated <time dateTime="2026-12-16">{updated}</time></p>}</header>
    <div className="doc-body">{children}</div>
  </main>;
}
