import Image from "next/image";
import Link from "next/link";
import { type Product, STATUS_LABEL, priceText } from "@/lib/catalog";

export function ProductCard({ p, big = false, sizes }: { p: Product; big?: boolean; sizes?: string }) {
  const out = p.status === "soldout";
  const archive = p.status === "archive";
  const badge = !out && !archive ? STATUS_LABEL[p.status] : null;
  return (
    <Link href={`/shop/${p.slug}`} className={`card${big ? " card--big" : ""}`}>
      <span className="card__img">
        <Image
          src={p.images[0]}
          alt={`${p.name} — ${p.color}`}
          width={1200}
          height={1500}
          sizes={sizes ?? (big ? "(max-width: 700px) 92vw, 560px" : "(max-width: 700px) 46vw, 360px")}
        />
        {p.images[1] && <Image className="card__alt" src={p.images[1]} alt="" width={1200} height={1500} sizes={sizes ?? "(max-width: 700px) 46vw, 360px"} />}
        {badge && <span className="card__badge">{badge}</span>}
      </span>
      <span className="card__name">
        {p.name} <span>({p.color})</span>
      </span>
      {out ? (
        <span className="card__price card__price--out">Sold out</span>
      ) : archive ? (
        <span className="card__price card__price--mute">Archive · {p.date.slice(0, 4)}</span>
      ) : (
        <span className="card__price">{priceText(p)}</span>
      )}
    </Link>
  );
}

/** Centred row like a merch drop page: 1–4 cards, centred. */
export function Row({ items, title, href, cta }: { items: Product[]; title?: string; href?: string; cta?: string }) {
  return (
    <section className={`row row--${items.length}`}>
      {title && (
        <h2 className="row__title">
          {href ? <Link href={href}>{title}</Link> : title}
        </h2>
      )}
      <div className="row__grid">
        {items.map((p) => (
          <ProductCard key={p.slug} p={p} big={items.length === 1} />
        ))}
      </div>
      {href && cta && (
        <Link href={href} className="link-u row__cta">
          {cta}
        </Link>
      )}
    </section>
  );
}
