"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export default function Header() {
  const { items } = useCart();
  const count = items.reduce((n, i) => n + i.quantity, 0);
  return (
    <header className="header">
      <Link href="/">Tiny Shop</Link>
      <Link href="/cart">Cart ({count})</Link>
    </header>
  );
}
