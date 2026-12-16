// Server-side checks for the quote form. Pure functions, so they can be tested without a request.

export type QuoteCheck = { ok: true } | { ok: false; error: string };

const MAX_PHOTOS = 6;
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const text = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

export function checkQuote(data: FormData): QuoteCheck {
  // Hidden field that people never see. Bots fill it in.
  if (text(data, "website")) return { ok: false, error: "Invalid request." };
  const name = text(data, "name"), phone = text(data, "phone"), email = text(data, "email"), suburb = text(data, "suburb");
  if (!name || name.length > 100) return { ok: false, error: "Please enter your name." };
  if (!/^[0-9+()\-\s]{8,20}$/.test(phone)) return { ok: false, error: "Please enter a valid phone number." };
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email address." };
  if (!suburb || suburb.length > 100) return { ok: false, error: "Please enter your suburb or postcode." };
  if (text(data, "notes").length > 2000 || text(data, "measureTime").length > 200) return { ok: false, error: "One of your answers is too long." };
  if (!data.get("consent")) return { ok: false, error: "Please confirm that we may contact you." };
  const photos = data.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (photos.length > MAX_PHOTOS) return { ok: false, error: `Please attach up to ${MAX_PHOTOS} photos.` };
  if (photos.some((f) => !f.type.startsWith("image/") || f.size > MAX_PHOTO_BYTES)) return { ok: false, error: "Photos must be images under 8 MB each." };
  const planner = text(data, "planner");
  if (planner.length > 200_000) return { ok: false, error: "The attached design is too large." };
  return { ok: true };
}

export const newReference = () => "VT-" + crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
