"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { type Product, STATUS_LABEL, buyable, priceText } from "@/lib/catalog";
import { igDm, site } from "@/lib/site";
import { useStore } from "@/lib/store";

export function ProductView({ p }: { p: Product }) {
  const { add } = useStore();
  const one = p.sizes.length === 1;
  const [size, setSize] = useState(one ? p.sizes[0] : "");
  const colors = p.colors.filter((c) => c.note !== "Sold out");
  const [color, setColor] = useState(colors[0]?.name ?? "");
  const [warn, setWarn] = useState(false);
  const [idx, setIdx] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const can = buyable(p);

  function onScroll() {
    const t = track.current;
    if (t) setIdx(Math.round(t.scrollLeft / t.clientWidth));
  }

  function addToBag() {
    if (!size) {
      setWarn(true);
      return;
    }
    add({ slug: p.slug, size, color, price: p.price });
  }

  return (
    <article className="pdp">
      <div className="pdp__gallery">
        <div className="pdp__track" ref={track} onScroll={onScroll}>
          {p.images.map((src, i) => (
            <figure key={src} className="pdp__ph">
              <Image src={src} alt={`${p.name} — ${p.color}, photo ${i + 1}`} width={1200} height={1500} sizes="(max-width: 900px) 100vw, 40vw" priority={i === 0} />
            </figure>
          ))}
        </div>
        {p.images.length > 1 && (
          <div className="pdp__dots" aria-hidden>
            {p.images.map((s, i) => (
              <i key={s} className={i === idx ? "is-on" : ""} />
            ))}
          </div>
        )}
      </div>

      <div className="pdp__info">
        <div className="pdp__sticky">
          <p className="eyebrow">
            {p.drop} · {new Date(p.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
          </p>
          <h1 className="pdp__name">{p.name}</h1>
          <p className="pdp__color">{p.color}</p>
          <p className="pdp__price">
            {p.status === "soldout" ? <span className="red">Sold out</span> : p.status === "archive" ? <span className="mute">Archive{p.price ? ` · was $${p.price}` : ""}</span> : priceText(p)}
            {can && <span className="pdp__status">{STATUS_LABEL[p.status]}</span>}
          </p>

          {can && p.colors.length > 0 && (
            <fieldset className="opt">
              <legend>
                Colour <b>{color}</b>
              </legend>
              <div className="opt__list">
                {p.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`pill${c.name === color ? " is-on" : ""}`}
                    disabled={c.note === "Sold out"}
                    onClick={() => setColor(c.name)}
                  >
                    {c.name}
                    {c.note && <small>{c.note}</small>}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {can && !one && (
            <fieldset className={`opt${warn && !size ? " is-warn" : ""}`}>
              <legend>{warn && !size ? "Pick a size" : "Size"}</legend>
              <div className="opt__list">
                {p.sizes.map((s) => (
                  <button key={s} type="button" className={`pill pill--sq${s === size ? " is-on" : ""}`} onClick={() => setSize(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {can ? (
            <button className="btn btn--block btn--lg" onClick={addToBag}>
              Add to bag
            </button>
          ) : (
            <a className="btn btn--block btn--lg btn--ghost" href={igDm()} target="_blank" rel="noreferrer">
              {p.status === "soldout" ? "Sold out — DM for a restock" : "Ask about this piece"}
            </a>
          )}
          {can && (
            <p className="pdp__note">
              {p.price === null ? "Price confirmed by DM / text. " : ""}We confirm size and stock, then you pay with {site.pay.join(", ")}.{" "}
              <Link href="/how-to-order" className="link-u">
                How it works
              </Link>
            </p>
          )}

          <div className="pdp__desc">
            <p>{p.desc}</p>
            <ul>
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
