import type { Metadata } from "next";
import Image from "next/image";
import { looks } from "@/lib/catalog";

export const metadata: Metadata = { title: "Lookbook", description: "OUTLAW Apparel 1988 in the streets — New York, Jersey City, Atlanta, NYFW." };

export default function Lookbook() {
  return (
    <div className="lookbook">
      <header className="page-head">
        <h1>Lookbook</h1>
        <p>Jersey City · New York · Atlanta · Hagerstown. The people who wear it.</p>
      </header>
      <div className="masonry">
        {looks.map((l, i) => (
          <figure key={l.key} className="masonry__item">
            <Image src={l.src} alt={l.caption} width={l.w} height={l.h} sizes="(max-width: 700px) 50vw, 25vw" priority={i < 4} />
            <figcaption>{l.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
