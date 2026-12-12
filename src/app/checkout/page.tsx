import type { Metadata } from "next";
import { CheckoutForm } from "./CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function Checkout() {
  return (
    <div className="checkout">
      <header className="page-head">
        <h1>Order request</h1>
        <p>No payment now — we confirm stock, size and price first.</p>
      </header>
      <CheckoutForm />
    </div>
  );
}
