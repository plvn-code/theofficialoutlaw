import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Newsletter } from "@/components/Newsletter";
import { ProductCard, Row } from "@/components/ProductCard";
import { WordWall } from "@/components/WordWall";
import { look, pick } from "@/lib/catalog";
import { site } from "@/lib/site";

const SEEN = [
  { k: "yachty", t: "Lil Yachty", s: "Snatched 3 beanies" },
  { k: "nyfw", t: "NYFW", s: "New York Fashion Week" },
  { k: "purple", t: "Purple Brand", s: "SS26 launch · 50 Howard St, NYC" },
  { k: "bodega", t: "Made in Bodega", s: "Runway · fashion show" },
];

export default function Home() {
  const beanie = pick("outlaw-jacquard-beanie")[0];
  return (
    <>
      <section className="hero">
        <WordWall />
        <div className="hero__in">
          <h1 className="sr">OUTLAW Apparel 1988 — official store</h1>
          <Logo big />
          <p className="hero__kicker">Varsity Collection out now</p>
          <Link href="/shop?c=new" className="btn">
            Shop now
          </Link>
        </div>
      </section>

      <Row title="Varsity Collection" items={pick("varsity-collection-tee-black", "against-all-odds-tee-red", "varsity-collection-tee-navy")} />
      <Row items={pick("cheerleader-varsity-set", "varsity-sweatsuit-tri-color")} />

      <section className="editorial">
        <div className="editorial__grid">
          {(["sacrifice", "night", "chinese"] as const).map((k, i) => {
            const l = look(k);
            return (
              <figure key={k} className={`editorial__ph editorial__ph--${i}`}>
                <Image src={l.src} alt={l.caption} fill sizes="(max-width: 700px) 100vw, 33vw" />
              </figure>
            );
          })}
        </div>
        <div className="editorial__txt">
          <p className="goth">Against all odds</p>
          <p>Sacrifice Ln / History Rd. Shot after dark in New York and Jersey.</p>
          <Link href="/lookbook" className="link-u">
            View lookbook
          </Link>
        </div>
      </section>

      <Row title="Just dropped" items={pick("outlaw-sweatsuit-grey", "against-all-odds-crop-tee", "alumni-flame-track-set")} />

      <section className="row row--1 feature">
        <h2 className="row__title">Beanie SZN</h2>
        <div className="feature__in">
          <ProductCard p={beanie} big />
          <figure className="feature__ph">
            <Image src={look("yachty").src} alt="Lil Yachty with OUTLAW beanies" width={look("yachty").w} height={look("yachty").h} sizes="(max-width: 700px) 92vw, 420px" />
            <figcaption>“Shoutout @lilyachty snatched 3 beanies 🤝”</figcaption>
          </figure>
        </div>
      </section>

      <Row title="Headwear & shades" href="/shop?c=headwear" cta="Shop all headwear" items={pick("outlaw-shades", "camo-trucker-one-of-one", "hand-painted-dad-hat", "rhinestone-cap-lavender")} />

      <section className="seen">
        <h2 className="row__title">Seen on</h2>
        <div className="seen__grid">
          {SEEN.map((s) => {
            const l = look(s.k);
            return (
              <figure key={s.k} className="seen__item">
                <span className="seen__ph">
                  <Image src={l.src} alt={`${s.t} — ${s.s}`} fill sizes="(max-width: 700px) 70vw, 25vw" />
                </span>
                <figcaption>
                  <b>{s.t}</b>
                  <span>{s.s}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <Row title="Hoodie SZN" items={pick("skull-rose-hoodie-pink", "distressed-skull-hoodie-black", "distressed-heartbreak-hoodie-grey", "dont-shoot-the-messenger-crewneck")} />

      <section className="story-teaser">
        <figure className="story-teaser__ph">
          <Image src={look("racing").src} alt="Amira Outlaw" fill sizes="(max-width: 700px) 100vw, 50vw" />
        </figure>
        <div className="story-teaser__txt">
          <p className="eyebrow">{site.city}</p>
          <h2>Started from the bottom</h2>
          <p>
            In March 2019 {site.owner} released four shirts. Since then: a showroom in Jersey City, sold-out hoodie runs, a collab with HYDO Picasso, racks at
            outlet boutiques, NYFW runways and invite-only rooms in New York. DJ, educator, designer — all hustle, no luck.
          </p>
          <div className="story-teaser__links">
            <Link href="/story" className="btn">
              Our story
            </Link>
            <Link href="/story#dj" className="btn btn--ghost">
              Book DJ Outlaw
            </Link>
          </div>
        </div>
      </section>

      <Row items={pick("varsity-edition-zip-hoodie-blue", "varsity-edition-zip-hoodie-yellow", "club-outlaw-88-beanie")} title="Sold out fast" />
      <Row items={pick("club-outlaw-2-panel-tee", "club-outlaw-tee-cream", "project-souls-tee", "varsity-sweatsuit-black-tan")} title="Club Outlaw" href="/shop" cta="Shop everything" />

      <Newsletter />
    </>
  );
}
