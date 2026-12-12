"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { ig, site } from "@/lib/site";
import { Logo } from "./Logo";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?c=new", label: "New drops" },
  { href: "/shop?c=headwear", label: "Headwear" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/story", label: "Story" },
  { href: "/story#dj", label: "DJ Outlaw" },
  { href: "/shop?c=archive", label: "Archive" },
];

export function Header() {
  const { count, openBag, ready } = useStore();
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("is-menu", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="hdr">
        <div className="hdr__side">
          <button className="icon-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className={`burger${open ? " is-x" : ""}`} aria-hidden>
              <i />
              <i />
              <i />
            </span>
          </button>
          <nav className="hdr__nav" aria-label="Main">
            <Link href="/shop">Shop</Link>
            <Link href="/lookbook">Lookbook</Link>
            <Link href="/story">Story</Link>
          </nav>
        </div>
        <Link href="/" className="hdr__logo" aria-label="OUTLAW — home">
          <Logo />
        </Link>
        <div className="hdr__side hdr__side--r">
          <a className="hdr__ig" href={ig()} target="_blank" rel="noreferrer">
            @{site.instagram}
          </a>
          <button className="icon-btn bag-btn" aria-label={`Bag, ${count} items`} onClick={openBag}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {ready && count > 0 && <span className="bag-btn__n">{count}</span>}
          </button>
        </div>
      </header>

      <div className={`menu${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav className="menu__nav" aria-label="Menu">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={ig()} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
        </div>
      </div>
    </>
  );
}
