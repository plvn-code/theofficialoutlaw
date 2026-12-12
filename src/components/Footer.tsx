import Link from "next/link";
import { ig, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="ftr">
      <Link href="/" className="ftr__logo" aria-label="OUTLAW — home">
        <Logo />
      </Link>
      <p className="ftr__tag">{site.tagline}</p>
      <nav className="ftr__nav" aria-label="Footer">
        <Link href="/shop">Shop</Link>
        <Link href="/lookbook">Lookbook</Link>
        <Link href="/story">Story</Link>
        <Link href="/story#dj">DJ bookings</Link>
        <Link href="/story#stockists">Stockists</Link>
        <Link href="/how-to-order">How to order</Link>
      </nav>
      <div className="ftr__contact">
        <a href={ig()} target="_blank" rel="noreferrer">
          Instagram @{site.instagram}
        </a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
      </div>
      <p className="ftr__copy">
        © {new Date().getFullYear()} {site.full} · {site.city}
      </p>
    </footer>
  );
}
