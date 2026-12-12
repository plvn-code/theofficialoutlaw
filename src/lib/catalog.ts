import data from "@/data/catalog.json";

export type Status = "new" | "limited" | "low" | "oneofone" | "soldout" | "archive";
export type Cat = "tees" | "hoodies" | "sets" | "bottoms" | "headwear" | "accessories";

export interface Product {
  slug: string;
  name: string;
  color: string;
  cat: Cat;
  drop: string;
  date: string;
  status: Status;
  /** USD; null — not published, the brand confirms it by DM / text */
  price: number | null;
  sizes: string[];
  colors: { name: string; note: string }[];
  desc: string;
  bullets: string[];
  images: string[];
}

export interface Look {
  key: string;
  src: string;
  w: number;
  h: number;
  caption: string;
}

export const products = data.products as Product[];
export const looks = data.looks as Look[];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const pick = (...slugs: string[]) => slugs.map((s) => bySlug(s)).filter((p): p is Product => Boolean(p));
export const look = (key: string) => looks.find((l) => l.key === key)!;

export const buyable = (p: Product) => p.status !== "soldout" && p.status !== "archive";

export const CATS: { id: string; label: string; test: (p: Product) => boolean }[] = [
  { id: "all", label: "All", test: (p) => p.status !== "archive" },
  { id: "new", label: "New", test: (p) => p.status === "new" },
  { id: "tees", label: "Tees", test: (p) => p.cat === "tees" && p.status !== "archive" },
  { id: "hoodies", label: "Hoodies", test: (p) => p.cat === "hoodies" && p.status !== "archive" },
  { id: "sets", label: "Sets", test: (p) => (p.cat === "sets" || p.cat === "bottoms") && p.status !== "archive" },
  { id: "headwear", label: "Headwear", test: (p) => p.cat === "headwear" || p.cat === "accessories" },
  { id: "archive", label: "Archive", test: (p) => p.status === "archive" },
];

export const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  limited: "Limited",
  low: "Almost gone",
  oneofone: "1 of 1",
  soldout: "Sold out",
  archive: "Archive",
};

export const money = (n: number) => `$${n.toFixed(2)} USD`;
export const priceText = (p: Pick<Product, "price">) => (p.price === null ? "DM to order" : money(p.price));
export const fullName = (p: Product) => `${p.name} (${p.color})`;
