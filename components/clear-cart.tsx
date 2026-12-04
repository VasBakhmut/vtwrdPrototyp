"use client";
import { useEffect } from "react";
import { useCart } from "./cart-provider";

// Rendered on the checkout success page: the order is paid, so the saved cart is emptied.
export function ClearCart() {
  const { clear, ready } = useCart();
  useEffect(() => { if (ready) clear(); }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
