import type { Metadata } from "next";
import Link from "next/link";
import { ClearCart } from "@/components/clear-cart";

export const metadata: Metadata = { title: "Order received", robots: { index: false, follow: false } };

export default function CheckoutSuccess() {
  return <main id="main" className="shop-page"><ClearCart /><header className="shop-heading"><p className="eyebrow">Payment received <span /></p><h1>Thank you for your order.</h1></header>
    <section className="cart-empty"><p>VT Wardrobes will contact you to arrange your free measure, confirm final dimensions and agree an installation time.</p><div><Link className="button" href="/">Return home</Link><Link className="button secondary" href="/projects">See recent projects</Link></div></section></main>;
}
