import Link from "next/link";

export default function NotFound() {
  return (
    <div className="done">
      <p className="goth done__big">Lost?</p>
      <p>This page sold out — or never dropped.</p>
      <Link href="/shop" className="btn">
        Shop now
      </Link>
    </div>
  );
}
