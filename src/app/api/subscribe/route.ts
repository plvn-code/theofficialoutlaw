import { NextResponse } from "next/server";
import { notifyManagers } from "@/lib/telegram";

/** Drop alerts sign-up → the managers' Telegram chat (logged in demo mode). */
const str = (v: unknown, n = 120) => String(v ?? "").trim().slice(0, n);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (str(body.website)) return NextResponse.json({ ok: true });
  const email = str(body.email);
  const phone = str(body.phone, 24);
  if (!/^\S+@\S+\.\S+$/.test(email) && phone.replace(/\D/g, "").length < 10)
    return NextResponse.json({ ok: false, error: "Enter an email or a phone number" }, { status: 422 });
  try {
    await notifyManagers(`📬 Drop alerts sign-up\n${email ? `Email: ${email}\n` : ""}${phone ? `Phone: ${phone}` : ""}`);
  } catch (e) {
    console.error("[subscribe]", e);
  }
  return NextResponse.json({ ok: true });
}
