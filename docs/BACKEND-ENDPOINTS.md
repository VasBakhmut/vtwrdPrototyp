# Backend endpoints for VT Wardrobes

Everything the website calls, everything the backend still has to provide, and every environment variable.
Updated 2026-12-16. The front end is Next.js 15; its own route handlers live in `app/api/`.

## 1. Endpoints that already exist in the front end

| Method | Path | Called from | What it does |
|---|---|---|---|
| POST | `/api/quote` | `components/quote-form.tsx` (page `/free-quote`) | Validates the free-measure request, adds `reference` and `receivedAt`, forwards it to `QUOTE_WEBHOOK_URL` |
| POST | `/api/checkout` | `components/cart-view.tsx` (page `/cart`) | Re-prices the cart on the server from `lib/commerce.ts` and creates a Stripe Checkout Session |
| GET | `/checkout/success` | Stripe redirect after payment | Page only. Clears the cart. It does not read the session or the order |

### POST /api/quote

Request: `multipart/form-data`.

| Field | Required | Notes |
|---|---|---|
| `name` | yes | up to 100 characters |
| `phone` | yes | digits, `+ ( ) -` and spaces, 8 to 20 characters |
| `email` | yes | valid address, up to 200 characters |
| `suburb` | yes | suburb or postcode, up to 100 characters |
| `consent` | yes | the person agreed to be contacted |
| `notes` | no | up to 2000 characters |
| `measureTime`, `callTime`, `contactMethod` | no | preferred times and contact method |
| `service`, `project`, `propertyType`, `needs`, `finish`, `wallShape` | no | what the person wants |
| `width`, `height`, `depth`, `count` | no | rough sizes in mm and number of items |
| `photos` | no | up to 6 images, each under 8 MB (`image/*`) |
| `planner` | no | JSON string with the design from the 3D planner (up to 200 kB) |
| `context` | no | the page the request started from |
| `website` | trap | hidden field, bots fill it. Must be empty |

The front end adds `reference` (`VT-` plus 8 characters) and `receivedAt` (ISO time) before forwarding.

Responses: `200 { ok: true, reference }`, `400 { error }` for invalid data, `503 { error }` when delivery fails.

### POST /api/checkout

Request: JSON `{ items: [{ productId, options, addons, qty }], mode: "full" | "deposit" }`, where `options` is a map of option id to choice id and `addons` is a list of add-on ids (see `CartLine` in `lib/commerce.ts`).
The server ignores any price the browser sends and re-reads prices from `lib/commerce.ts`.
Responses: `200 { url }` (redirect to Stripe), `400`, `502`, `503` when `STRIPE_SECRET_KEY` is empty.
Stripe collects billing address, phone and an Australian shipping address.

## 2. What the backend still has to build

1. **Receiver for `QUOTE_WEBHOOK_URL`.**
   - Accepts the multipart request above and answers any `2xx` when it has stored it. Anything else makes the website show an error and the customer is told to call.
   - Stores the request and the photos, sends it to the business email, and sends the customer an automatic confirmation that quotes the `reference`.
   - Must be idempotent on `reference` and reject files that are not images.
2. **Stripe webhook** `POST /api/stripe/webhook` (not written yet).
   - Listens for `checkout.session.completed`, verifies the signature with `STRIPE_WEBHOOK_SECRET`, and saves the order. `metadata.payment` is `full` or `deposit_<n>pct`.
   - Sends the customer a receipt-style confirmation and notifies the business.
   - Without it, paid orders exist only in the Stripe dashboard.
3. **Order record** (database table). Suggested fields: Stripe session id, customer, shipping address, items with SKU and options, amount paid, mode, status, `createdAt`.
4. **Product feed for Google Merchant Center** `GET /merchant-feed.xml` (or `.tsv`), generated from `lib/commerce.ts`. It needs the product data listed in `docs/MERCHANT-CENTER-CHECKLIST.md`. It can be built in the front end once that data is confirmed.
5. **Basic protection** on both POST routes: rate limit per IP, request size limit, spam check, logging of failures.

## 3. Environment variables

| Name | Used by | Notes |
|---|---|---|
| `STRIPE_SECRET_KEY` | `/api/checkout` | use `sk_test_` while building, then the live key |
| `SITE_URL` | `/api/checkout` | `https://vtwardrobes.com.au` in production. Used for the success and cancel links |
| `QUOTE_WEBHOOK_URL` | `/api/quote` | the backend receiver from point 1. Empty in production means the quote form answers 503 |
| `STRIPE_WEBHOOK_SECRET` | backend webhook | not used by the front end yet |
| `VT_BUILD_DIR` | `next.config.ts` | optional, a separate build folder |

Never commit real keys. Copy `.env.example` to `.env.local`.
