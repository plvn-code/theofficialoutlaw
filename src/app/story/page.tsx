import type { Metadata } from "next";
import Image from "next/image";
import { look } from "@/lib/catalog";
import { ig, site } from "@/lib/site";

export const metadata: Metadata = { title: "Story", description: "Amira Outlaw — DJ, educator, designer. The story of OUTLAW Apparel 1988, Jersey City." };

const TIMELINE = [
  ["Mar 2019", "Four shirts. The first OUTLAW release."],
  ["Dec 2019", "Stack Season hoodies — “playing chess, not checkers.”"],
  ["Jul 2022", "Showroom opening at 351 MLK Dr, Jersey City — raffles, guest DJ, limited releases."],
  ["Nov 2022", "Windbreaker TrapSuits, S – XXXL."],
  ["Mar 2024", "Five-year anniversary — Stacked Sweatsuits."],
  ["Feb 2025", "OUTLAW x HYDO Picasso — reversed-stitched sweatsuits."],
  ["Aug 2025", "Racks at AYO Boutique, Hagerstown Premium Outlets, MD."],
  ["Sep 2025", "New York Fashion Week."],
  ["Oct 2025", "Varsity Edition rhinestone zips — sold out."],
  ["Apr 2026", "Lil Yachty grabs three beanies. Invite-only night at the Purple Brand flagship, NYC."],
  ["Jun 2026", "Vendor at Spread A Little Love, Jersey Dispensary."],
  ["Oct 2026", "Varsity Collection and the new website."],
  ["Nov 2026", "On the runway at the Made in Bodega fashion show."],
] as const;

export default function Story() {
  const hero = look("racing");
  return (
    <div className="story">
      <section className="story__hero">
        <figure className="story__ph">
          <Image src={hero.src} alt="Amira Outlaw" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
        </figure>
        <div className="story__txt">
          <p className="eyebrow">{site.city}</p>
          <h1>
            <span className="goth">Amira Outlaw</span>
          </h1>
          <p className="story__lead">DJ. Educator. Designer. OUTLAW 1988.</p>
          <p>
            “This that started from the bottom. This that motivation.” OUTLAW began with four shirts in March 2019 and grew drop by drop — sweatsuits, distressed hoodies, 1 of
            1 hats, hand-painted collabs — all designed by Amira and sold straight to the people, by DM, at pop-ups and on boutique racks.
          </p>
          <p>Original style. Independent energy. A clothing brand built for the ones who move different.</p>
        </div>
      </section>

      <section className="timeline">
        <h2 className="row__title">The run</h2>
        <ol>
          {TIMELINE.map(([d, t]) => (
            <li key={d}>
              <span>{d}</span>
              <p>{t}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="duo" id="dj">
        <figure className="duo__ph">
          <Image src={look("nyfw").src} alt="DJ Outlaw" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </figure>
        <div className="duo__txt">
          <p className="eyebrow">Bookings</p>
          <h2>DJ Outlaw</h2>
          <p>Parties, launches, pop-ups and fashion shows. DM or email for dates and rates.</p>
          <div className="duo__links">
            <a className="btn" href={`mailto:${site.djEmail}?subject=DJ%20Outlaw%20booking`}>
              {site.djEmail}
            </a>
            <a className="btn btn--ghost" href={ig(site.djInstagram)} target="_blank" rel="noreferrer">
              @{site.djInstagram}
            </a>
          </div>
        </div>
      </section>

      <section className="duo duo--flip" id="stockists">
        <figure className="duo__ph">
          <Image src={look("ayo").src} alt="OUTLAW on a boutique rack" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </figure>
        <div className="duo__txt">
          <p className="eyebrow">Shop in person</p>
          <h2>Stockists</h2>
          {site.stockists.map((s) => (
            <div key={s.name} className="stockist">
              <b>{s.name}</b>
              <span>{s.note}</span>
              <span>{s.address}</span>
              <a className="link-u" href={ig(s.ig)} target="_blank" rel="noreferrer">
                @{s.ig}
              </a>
            </div>
          ))}
          <p className="mute">Pop-up dates drop on Instagram first — follow @{site.instagram}.</p>
        </div>
      </section>
    </div>
  );
}
