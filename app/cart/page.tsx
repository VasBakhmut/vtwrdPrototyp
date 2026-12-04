import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = { title: "Your cart", robots: { index: false, follow: false } };

export default function CartPage() {
  return <main id="main" className="shop-page"><header className="shop-heading"><p className="eyebrow">Secure checkout <span /></p><h1>Your cart.</h1></header><CartView /></main>;
}
