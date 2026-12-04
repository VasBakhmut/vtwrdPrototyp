import { NextResponse } from "next/server";
import { DEPOSIT_PERCENT, CartLine, depositOf, resolveLine, orderTotals } from "@/lib/commerce";

// Creates a Stripe Checkout Session. Prices are ALWAYS re-read from lib/commerce.ts on the server;
// the browser only sends product ids, variant ids and quantities.
// Needs STRIPE_SECRET_KEY (and optionally SITE_URL) in the environment, see .env.example.
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Online checkout is not switched on yet. Please request a quote and we will take it from there." }, { status: 503 });

  let body: { items?: CartLine[]; mode?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const items = Array.isArray(body.items) ? body.items.slice(0, 20) : [];
  const lines = items.map((l) => resolveLine(l)).filter((x): x is NonNullable<ReturnType<typeof resolveLine>> => !!x);
  if (!lines.length || lines.length !== items.length) return NextResponse.json({ error: "Your cart has items that are no longer available." }, { status: 400 });

  const deposit = body.mode === "deposit" && !!DEPOSIT_PERCENT;
  const origin = process.env.SITE_URL || req.headers.get("origin") || new URL(req.url).origin;
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("success_url", origin + "/checkout/success?session_id={CHECKOUT_SESSION_ID}");
  form.set("cancel_url", origin + "/cart");
  form.set("billing_address_collection", "required");
  form.set("phone_number_collection[enabled]", "true");
  form.set("shipping_address_collection[allowed_countries][0]", "AU");
  form.set("metadata[payment]", deposit ? `deposit_${DEPOSIT_PERCENT}pct` : "full");
  lines.forEach((l, i) => {
    const full = l.unit;
    form.set(`line_items[${i}][quantity]`, String(l.qty));
    form.set(`line_items[${i}][price_data][currency]`, "aud");
    form.set(`line_items[${i}][price_data][unit_amount]`, String(deposit ? depositOf(full) : full));
    form.set(`line_items[${i}][price_data][product_data][name]`, (deposit ? `Deposit (${DEPOSIT_PERCENT}%): ` : "") + l.product.name);
    form.set(`line_items[${i}][price_data][product_data][description]`, `${l.product.sku} · ${l.summary.join("; ")}`.slice(0, 300));
  });

  const n = lines.length;
  const delivery=orderTotals(lines).delivery;
  if(delivery > 0){
  form.set(`line_items[${n}][quantity]`, "1");
  form.set(`line_items[${n}][price_data][currency]`, "aud");
  form.set(`line_items[${n}][price_data][unit_amount]`, String(delivery));
  form.set(`line_items[${n}][price_data][product_data][name]`, "Delivery, metropolitan Melbourne (flat rate)");
  }
  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" }, body: form });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) return NextResponse.json({ error: "We could not start checkout. Please try again or request a quote." }, { status: 502 });
  return NextResponse.json({ url: data.url });
}
