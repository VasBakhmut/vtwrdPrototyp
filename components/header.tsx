"use client";

import Link from "next/link";
import { List, ShoppingBag, X } from "@phosphor-icons/react";
import { useCart } from "./cart-provider";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["Home", "/"], ["Services", "/services"], ["Ready layouts", "/ready-layouts"],
  ["Sliding doors", "/sliding-doors"], ["Projects", "/projects"], ["3D Planner", "/wardrobe-planner"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnScroll = () => setOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const closeOnDesktop = () => { if (window.innerWidth > 900) setOpen(false); };
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", closeOnScroll);
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 24); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  // Header tone (white over a dark hero, dark on light pages) is decided in CSS with :has(), so there is no flash on load.
  return <header className="site-header" data-scrolled={scrolled || open}>
    <Link className="wordmark" href="/" aria-label="VT Wardrobes home">VT Wardrobes</Link>
    <nav className="desktop-nav" aria-label="Primary">{links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname===href?"page":undefined}>{label}</Link>)}</nav>
    <div className="header-actions">
      <Link className="header-cart" href="/cart" aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}><ShoppingBag size={22} aria-hidden />{count > 0 && <b>{count}</b>}</Link>
      <Link className="button button-small header-cta" href="/free-quote">Free measure & quote <span aria-hidden>→</span></Link>
    </div>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X size={24}/> : <List size={24}/>}</button>
    {open && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile">{links.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href} aria-current={pathname===href?"page":undefined}>{label}</Link>)}<Link onClick={() => setOpen(false)} href="/free-quote">Free measure & quote</Link></nav>}
  </header>;
}
