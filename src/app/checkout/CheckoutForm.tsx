"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { bySlug, money } from "@/lib/catalog";
import { igDm, site } from "@/lib/site";
import { type Contact, useStore } from "@/lib/store";

type Done = { id: string; direct: boolean; text?: string };

const EMPTY: Contact = { name: "", phone: "", email: "", ig: "", address: "", city: "", state: "", zip: "" };

export function CheckoutForm() {
  const { bag, ready, total, unpriced, contact, saveContact, clearBag } = useStore();
  const [delivery, setDelivery] = useState<"ship" | "pickup">("ship");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [copied, setCopied] = useState(false);
  const c = contact ?? EMPTY;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Contact = { name: f.name, phone: f.phone, email: f.email, ig: f.ig, address: f.address ?? "", city: f.city ?? "", state: f.state ?? "", zip: f.zip ?? "" };
    saveContact(next);
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { ...next, notes: f.notes },
          delivery,
          website: f.website,
          lines: bag.map((l) => ({ slug: l.slug, size: l.size, color: l.color, qty: l.qty })),
        }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "Something went wrong");
      setDone({ id: j.id, direct: Boolean(j.direct), text: j.text });
      clearBag();
      window.scrollTo({ top: 0 });
    } catch (x) {
      setErr((x as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    const body = encodeURIComponent(done.text ?? "");
    return (
      <div className="done">
        <p className="goth done__big">Locked in</p>
        <p>
          Request <b>{done.id}</b>
        </p>
        {done.direct ? (
          <>
            <p>Last step — send it to OUTLAW. Pick whatever is easiest:</p>
            <div className="done__btns">
              <a className="btn" href={`sms:${site.phoneRaw}?&body=${body}`}>
                Send by text
              </a>
              <a className="btn btn--ghost" href={`mailto:${site.email}?subject=${encodeURIComponent(`Order request ${done.id}`)}&body=${body}`}>
                Send by email
              </a>
              <button
                className="btn btn--ghost"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(done.text ?? "");
                    setCopied(true);
                  } catch {
                    /* ignore */
                  }
                  window.open(igDm(), "_blank", "noopener");
                }}
              >
                {copied ? "Copied — paste in DM" : "Copy & DM on Instagram"}
              </button>
            </div>
            <pre className="done__text">{done.text}</pre>
          </>
        ) : (
          <p>We got it. Expect a text or DM to confirm size, stock and payment ({site.pay.join(" · ")}).</p>
        )}
        <Link href="/shop" className="link-u">
          Keep shopping
        </Link>
      </div>
    );
  }

  if (ready && bag.length === 0)
    return (
      <div className="done">
        <p>Your bag is empty.</p>
        <Link href="/shop" className="btn">
          Shop now
        </Link>
      </div>
    );

  return (
    <div className="co">
      <form className="co__form" onSubmit={submit}>
        <fieldset>
          <legend>Contact</legend>
          <label>
            Full name
            <input name="name" required minLength={2} defaultValue={c.name} autoComplete="name" />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" required defaultValue={c.phone} autoComplete="tel" placeholder="(201) 555-0123" />
          </label>
          <label>
            Email <small>optional</small>
            <input name="email" type="email" defaultValue={c.email} autoComplete="email" />
          </label>
          <label>
            Instagram <small>optional</small>
            <input name="ig" defaultValue={c.ig} placeholder="@" />
          </label>
        </fieldset>

        <fieldset>
          <legend>Delivery</legend>
          <div className="seg">
            <button type="button" className={delivery === "ship" ? "is-on" : ""} onClick={() => setDelivery("ship")}>
              Ship to me
            </button>
            <button type="button" className={delivery === "pickup" ? "is-on" : ""} onClick={() => setDelivery("pickup")}>
              Pickup / local delivery
            </button>
          </div>
          {delivery === "ship" ? (
            <>
              <label>
                Street address
                <input name="address" required defaultValue={c.address} autoComplete="street-address" />
              </label>
              <div className="co__3">
                <label>
                  City
                  <input name="city" required defaultValue={c.city} autoComplete="address-level2" />
                </label>
                <label>
                  State
                  <input name="state" required defaultValue={c.state} autoComplete="address-level1" maxLength={20} />
                </label>
                <label>
                  ZIP
                  <input name="zip" required defaultValue={c.zip} autoComplete="postal-code" inputMode="numeric" maxLength={10} />
                </label>
              </div>
            </>
          ) : (
            <p className="mute">Jersey City area — we’ll text you to set the time and place.</p>
          )}
          <label>
            Notes <small>optional</small>
            <textarea name="notes" rows={3} placeholder="Fit, colour, anything we should know" />
          </label>
          <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden />
        </fieldset>

        {err && <p className="form-err">{err}</p>}
        <button className="btn btn--block btn--lg" disabled={busy || !ready}>
          {busy ? "Sending…" : "Send order request"}
        </button>
        <p className="mute small">Pay after confirmation with {site.pay.join(", ")}. No holds.</p>
      </form>

      <aside className="co__sum">
        <h2>Your bag</h2>
        <ul>
          {bag.map((l) => {
            const p = bySlug(l.slug);
            if (!p) return null;
            return (
              <li key={l.key} className="line line--sm">
                <span className="line__img">
                  <Image src={p.images[0]} alt="" width={120} height={150} sizes="64px" />
                  <b className="line__q">{l.qty}</b>
                </span>
                <div className="line__body">
                  <span className="line__name">{p.name}</span>
                  <span className="line__meta">{[l.color || p.color, l.size !== "One size" && `Size ${l.size}`].filter(Boolean).join(" · ")}</span>
                </div>
                <span className="line__price">{l.price === null ? "TBC" : money(l.price * l.qty)}</span>
              </li>
            );
          })}
        </ul>
        <div className="drawer__total">
          <span>Subtotal</span>
          <span>{total > 0 ? money(total) : "—"}</span>
        </div>
        {unpriced && <p className="mute small">+ pieces priced by DM</p>}
      </aside>
    </div>
  );
}
