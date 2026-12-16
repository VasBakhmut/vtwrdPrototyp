"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main id="main" className="doc-page">
    <header><p className="eyebrow">Something went wrong</p><h1>This page did not load</h1><p className="doc-lead">Try again in a moment. If it keeps happening, call or email us and we will help.</p></header>
    <div className="doc-actions"><button type="button" className="button" onClick={reset}>Try again</button><Link className="text-link" href="/">Go to the home page →</Link><Link className="text-link" href="/contact">Contact us →</Link></div>
  </main>;
}
