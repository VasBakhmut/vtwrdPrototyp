"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DEPOSIT_PERCENT, depositOf, formatPrice, lineKey, orderTotals, resolveLine } from "@/lib/commerce";
import { useCart } from "./cart-provider";

export function CartView() {
  const { lines, ready, setQty, remove } = useCart();
  const [mode, setMode] = useState<"full" | "deposit">(DEPOSIT_PERCENT ? "deposit" : "full");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const resolved = lines.map((l) => ({ line: l, r: resolveLine(l), key: lineKey(l) })).filter((x): x is { line: typeof x.line; r: NonNullable<typeof x.r>; key: string } => !!x.r);
  const totals = orderTotals(resolved.map((x) => x.r));
  const subtotal = totals.total;
  const due = mode === "deposit" ? depositOf(subtotal) : subtotal;

  const checkout = async () => {
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: lines, mode }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) { window.location.href = data.url; return; }
      setError(data.error || "We could not start checkout. Please try again or request a quote.");
    } catch { setError("We could not reach the checkout. Check your connection and try again."); }
    setBusy(false);
  };

  if (!ready) return <p className="cart-status" role="status">Loading your cart…</p>;
  if (!resolved.length) return <div className="cart-empty"><h2>Your cart is empty.</h2><p>Browse ready layouts and sliding doors, or start with a free measure and quote.</p><div><Link className="button" href="/ready-layouts">Browse ready layouts</Link><Link className="button secondary" href="/sliding-doors">Sliding doors</Link></div></div>;

  return <div className="cart-layout">
    <ul className="cart-lines" aria-label="Items in your cart">{resolved.map(({ r, key }) => <li key={key}>
      <Link className="cart-thumb" href={r.product.url}><Image src={r.product.image} alt={r.product.name} fill sizes="140px" /></Link>
      <div className="cart-info"><p className="eyebrow">{r.product.category} · {r.product.sku}</p><h2><Link href={r.product.url}>{r.product.name}</Link></h2><ul className="cart-spec">{r.summary.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="cart-controls"><label>Qty<select value={r.qty} onChange={(e) => setQty(key, Number(e.target.value))}>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => <option key={n}>{n}</option>)}</select></label><button type="button" className="text-link" onClick={() => remove(key)}>Remove</button></div></div>
      <strong className="cart-line-total">{formatPrice(r.total)}</strong>
    </li>)}
      {totals.suggestDoors && <li className="cart-suggest-row"><div className="cart-suggest"><div><h2>Add sliding doors to finish your wardrobe</h2><p>Add doors to the same order. Metro delivery is $99, or included when installation is selected.</p></div><Link className="button" href="/sliding-doors">Choose sliding doors →</Link></div></li>}</ul>
    <aside className="cart-summary" aria-label="Order summary"><h2>Order summary</h2>
      <dl><div><dt>Items (incl. GST)</dt><dd>{formatPrice(totals.items)}</dd></div><div><dt>Delivery · metro Melbourne</dt><dd>{totals.installationIncluded ? 'Included with installation' : formatPrice(totals.delivery)}</dd></div>
        {DEPOSIT_PERCENT ? <div className="cart-modes" role="radiogroup" aria-label="Payment amount"><label className={mode === "deposit" ? "selected" : ""}><input type="radio" name="mode" checked={mode === "deposit"} onChange={() => setMode("deposit")} /><span>Pay {DEPOSIT_PERCENT}% deposit now<small>Balance confirmed after your free measure</small></span><em>{formatPrice(depositOf(subtotal))}</em></label><label className={mode === "full" ? "selected" : ""}><input type="radio" name="mode" checked={mode === "full"} onChange={() => setMode("full")} /><span>Pay in full</span><em>{formatPrice(subtotal)}</em></label></div> : null}
        <div className="cart-due"><dt>Due today</dt><dd>{formatPrice(due)}</dd></div></dl>
      {totals.bundle && <p className="cart-note"><b>Wardrobe and doors in one order</b>Standard installation charges are included for selected items. Metro delivery is included if installation is selected.</p>}
      {totals.quoteServices.length > 0 && <div className="cart-note"><b>Site preparation · assessed separately</b><ul className="cart-services">{totals.quoteServices.map((q) => <li key={q.product + q.service}>{q.service} · {q.product}</li>)}</ul>We review access, existing units and any preparation needed, then agree extra costs before work starts.</div>}
      <p className="cart-note">Made to measure: you can cancel until the factory has finished making your order, but not after. No change-of-mind returns. <Link className="text-link" href="/returns-and-refunds">Returns, refunds and warranty</Link></p>
      <button type="button" className="button" onClick={checkout} disabled={busy}>{busy ? "Starting checkout…" : "Checkout"} <span aria-hidden>→</span></button>
      {error && <p className="cart-error" role="alert">{error} <Link href="/free-quote">Request a quote →</Link></p>}
      <ul><li>Secure online payment</li><li>Free measure confirms final dimensions before manufacture</li><li>Classic White standard · other finishes by special order</li></ul>
    </aside>
  </div>;
}
