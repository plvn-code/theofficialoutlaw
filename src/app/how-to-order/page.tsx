import type { Metadata } from "next";
import Link from "next/link";
import { igDm, site } from "@/lib/site";

export const metadata: Metadata = { title: "How to order" };

const STEPS = [
  ["Pick your pieces", "Add them to the bag with your size. Pieces without a price are limited runs — the price is confirmed with you directly."],
  ["Send the request", "Check out with your name, phone and shipping address (or pick up / local delivery in Jersey City). Send it to us by text, email or Instagram DM."],
  ["We confirm", "We reply with stock, size and the total. No holds — first confirmed, first served."],
  ["Pay & receive", `Pay with ${site.pay.join(", ")}. We ship it out or hand it over.`],
] as const;

export default function HowToOrder() {
  return (
    <div className="info">
      <header className="page-head">
        <h1>How to order</h1>
        <p>Every drop is limited. This is how it works.</p>
      </header>
      <ol className="steps">
        {STEPS.map(([t, d], i) => (
          <li key={t}>
            <span className="steps__n">{i + 1}</span>
            <h2>{t}</h2>
            <p>{d}</p>
          </li>
        ))}
      </ol>
      <div className="info__contact">
        <a className="btn" href={igDm()} target="_blank" rel="noreferrer">
          DM @{site.instagram}
        </a>
        <a className="btn btn--ghost" href={`sms:${site.phoneRaw}`}>
          Text {site.phone}
        </a>
        <a className="btn btn--ghost" href={`mailto:${site.email}`}>
          Email us
        </a>
      </div>
      <p className="mute center">
        <Link href="/shop" className="link-u">
          Back to the shop
        </Link>
      </p>
    </div>
  );
}
