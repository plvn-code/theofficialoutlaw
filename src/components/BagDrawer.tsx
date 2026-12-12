"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { bySlug, money } from "@/lib/catalog";
import { useStore } from "@/lib/store";

export function BagDrawer() {
  const { bag, bagOpen, closeBag, setQty, total, unpriced, count } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeBag]);

  return (
    <div className={`drawer${bagOpen ? " is-open" : ""}`} aria-hidden={!bagOpen} inert={!bagOpen}>
      <button className="drawer__veil" aria-label="Close bag" onClick={closeBag} tabIndex={-1} />
      <aside className="drawer__panel" role="dialog" aria-label="Bag">
        <div className="drawer__head">
          <h2>Bag {count > 0 && <span>({count})</span>}</h2>
          <button className="icon-btn" onClick={closeBag} aria-label="Close">
            <span className="burger is-x" aria-hidden>
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>

        {bag.length === 0 ? (
          <div className="drawer__empty">
            <p>Your bag is empty.</p>
            <Link href="/shop" className="btn" onClick={closeBag}>
              Shop now
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer__lines">
              {bag.map((l) => {
                const p = bySlug(l.slug);
                if (!p) return null;
                return (
                  <li key={l.key} className="line">
                    <Link href={`/shop/${p.slug}`} onClick={closeBag} className="line__img">
                      <Image src={p.images[0]} alt="" width={120} height={150} sizes="90px" />
                    </Link>
                    <div className="line__body">
                      <Link href={`/shop/${p.slug}`} onClick={closeBag} className="line__name">
                        {p.name}
                      </Link>
                      <span className="line__meta">
                        {[l.color || p.color, l.size !== "One size" && `Size ${l.size}`].filter(Boolean).join(" · ")}
                      </span>
                      <span className="line__price">{l.price === null ? "Price confirmed by DM" : money(l.price * l.qty)}</span>
                      <div className="qty">
                        <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="Less">
                          −
                        </button>
                        <span>{l.qty}</span>
                        <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="More">
                          +
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="drawer__foot">
              <div className="drawer__total">
                <span>Subtotal</span>
                <span>{total > 0 ? money(total) : "—"}</span>
              </div>
              {unpriced && <p className="drawer__note">Some pieces are priced by DM — we confirm price, size and stock before you pay.</p>}
              <Link href="/checkout" className="btn btn--block" onClick={closeBag}>
                Send order request
              </Link>
              <p className="drawer__note">Pay after confirmation · Cash App · Venmo · Zelle</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
