import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { CATS, products } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop", description: "All OUTLAW Apparel 1988 drops — tees, hoodies, sets, headwear, shades and the archive." };

const order = { new: 0, low: 1, limited: 1, oneofone: 2, soldout: 3, archive: 4 } as const;

export default async function Shop({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const cat = CATS.find((x) => x.id === c) ?? CATS[0];
  const list = products
    .filter(cat.test)
    .sort((a, b) => order[a.status] - order[b.status] || b.date.localeCompare(a.date));

  return (
    <div className="shop">
      <header className="page-head">
        <h1>{cat.id === "all" ? "Shop all" : cat.label}</h1>
        <p>
          {cat.id === "archive"
            ? "Past drops, 2020 – 2024. Want one back? Hit the DM."
            : "Limited runs — when it’s gone, it’s gone. Pieces without a price are confirmed by DM."}
        </p>
      </header>
      <nav className="chips" aria-label="Categories">
        {CATS.map((x) => (
          <Link key={x.id} href={x.id === "all" ? "/shop" : `/shop?c=${x.id}`} className={`chip${x.id === cat.id ? " is-on" : ""}`} scroll={false}>
            {x.label}
          </Link>
        ))}
      </nav>
      <div className="grid">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}
