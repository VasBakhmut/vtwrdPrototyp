import { NextResponse } from "next/server";
import { checkQuote, newReference } from "@/lib/quote-request";

// Receives the free-measure request from /free-quote.
// Delivery is a single step below: set QUOTE_WEBHOOK_URL (see .env.example) to forward every request, as multipart
// form data with the photos attached, to your backend. Replace deliver() if you would rather call a database or email service.
// With no webhook the request is not stored anywhere, so production answers 503 instead of pretending it was received.
async function deliver(data: FormData): Promise<boolean> {
  const url = process.env.QUOTE_WEBHOOK_URL;
  if (!url) return process.env.NODE_ENV !== "production";
  const res = await fetch(url, { method: "POST", body: data });
  return res.ok;
}

export async function POST(req: Request) {
  let data: FormData;
  try { data = await req.formData(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const check = checkQuote(data);
  if (!check.ok) return NextResponse.json({ error: check.error }, { status: 400 });

  const reference = newReference();
  data.set("reference", reference);
  data.set("receivedAt", new Date().toISOString());
  let delivered = false;
  try { delivered = await deliver(data); } catch { delivered = false; }
  if (!delivered) return NextResponse.json({ error: "We could not send your request just now. Please call or email us and we will take it from there." }, { status: 503 });
  return NextResponse.json({ ok: true, reference });
}
