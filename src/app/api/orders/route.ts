import { NextResponse } from "next/server";
import { bySlug, buyable, money } from "@/lib/catalog";
import { site } from "@/lib/site";
import { notifyManagers, tgConfigured } from "@/lib/telegram";

/**
 * Order requests. With TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID the request goes to that chat;
 * otherwise the text comes back with `direct: true` and the customer sends it by text / email / DM
 * (how OUTLAW takes orders today) — nothing is lost silently. Prices come from the catalogue only.
 */

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
}

const str = (v: unknown, n = 120) => String(v ?? "").trim().slice(0, n);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many attempts — try again in a few minutes." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
  if (str(body.website)) return NextResponse.json({ ok: true, id: "OL-0" }); // honeypot

  const c = (body.customer ?? {}) as Record<string, unknown>;
  const name = str(c.name, 80);
  const phone = str(c.phone, 24);
  const email = str(c.email, 120);
  const igName = str(c.ig, 40).replace(/^@/, "");
  const pickup = body.delivery === "pickup";
  const address = str(c.address, 160);
  const city = str(c.city, 60);
  const state = str(c.state, 30);
  const zip = str(c.zip, 12);
  const notes = str(c.notes, 600);

  const raw = Array.isArray(body.lines) ? body.lines.slice(0, 30) : [];
  const lines = raw
    .map((l: Record<string, unknown>) => {
      const p = bySlug(str(l.slug, 80));
      if (!p || !buyable(p)) return null;
      const size = p.sizes.includes(str(l.size, 20)) ? str(l.size, 20) : "";
      const color = p.colors.find((x) => x.name === str(l.color, 60))?.name ?? "";
      const qty = Math.min(9, Math.max(1, Math.floor(Number(l.qty)) || 1));
      return { p, size, color, qty };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const errors: string[] = [];
  if (name.length < 2) errors.push("name");
  if (phone.replace(/\D/g, "").length < 10) errors.push("phone");
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.push("email");
  if (!pickup && (address.length < 3 || city.length < 2 || state.length < 2 || zip.length < 5)) errors.push("shipping address");
  if (!lines.length) errors.push("items");
  if (errors.length) return NextResponse.json({ ok: false, error: `Check: ${errors.join(", ")}` }, { status: 422 });

  const id = `OL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + (l.p.price ?? 0) * l.qty, 0);
  const unpriced = lines.some((l) => l.p.price === null);

  const text = [
    `OUTLAW order request ${id}`,
    "",
    ...lines.map(
      (l) =>
        `• ${l.p.name} (${l.p.color})${l.color ? ` — ${l.color}` : ""}${l.size && l.p.sizes.length > 1 ? ` — size ${l.size}` : ""} × ${l.qty} — ${l.p.price === null ? "price TBC" : money(l.p.price * l.qty)}`,
    ),
    "",
    `Items: ${count}${total ? ` · ${money(total)}` : ""}${unpriced ? " + prices to confirm" : ""}`,
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    igName ? `Instagram: @${igName}` : null,
    pickup ? "Pickup / local delivery (Jersey City)" : `Ship to: ${address}, ${city}, ${state} ${zip}`,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter((x) => x !== null)
    .join("\n");

  if (!tgConfigured()) return NextResponse.json({ ok: true, direct: true, id, count, text });

  try {
    await notifyManagers(`🛍 <b>New order ${id}</b> · ${esc(site.name)}\n\n${esc(text.split("\n").slice(2).join("\n"))}`, {
      parse_mode: "HTML",
      disable_web_page_preview: true,
    });
  } catch (e) {
    console.error("[orders] telegram failed", e);
    return NextResponse.json({ ok: true, direct: true, id, count, text });
  }
  return NextResponse.json({ ok: true, id, count });
}
