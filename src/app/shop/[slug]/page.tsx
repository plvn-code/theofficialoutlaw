import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { bySlug, buyable, products } from "@/lib/catalog";
import { ProductView } from "./ProductView";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return {};
  return { title: `${p.name} (${p.color})`, description: p.desc, openGraph: { images: [{ url: p.images[0], width: 1200, height: 1500 }] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const more = products
    .filter((x) => x.slug !== p.slug && buyable(x))
    .sort((a, b) => Number(b.cat === p.cat) - Number(a.cat === p.cat) || b.date.localeCompare(a.date))
    .slice(0, 4);
  return (
    <>
      <ProductView p={p} />
      <section className="row row--4">
        <h2 className="row__title">You may also like</h2>
        <div className="row__grid">
          {more.map((x) => (
            <ProductCard key={x.slug} p={x} />
          ))}
        </div>
      </section>
    </>
  );
}
