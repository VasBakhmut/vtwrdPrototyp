import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return <main id="main" className="doc-page">
    <header><p className="eyebrow">Error 404</p><h1>Page not found</h1><p className="doc-lead">This page has moved or does not exist. These pages may help.</p></header>
    <div className="doc-actions"><Link className="button" href="/">Go to the home page</Link><Link className="text-link" href="/services">Browse services →</Link><Link className="text-link" href="/ready-layouts">Ready layouts →</Link><Link className="text-link" href="/free-quote">Free measure &amp; quote →</Link></div>
  </main>;
}
