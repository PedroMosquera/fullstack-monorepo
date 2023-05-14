"use client";

import type { Product } from "@shop/types";
import { useCart } from "./CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <button
      disabled={product.stock <= 0}
      onClick={() => add({ productId: product.id, name: product.name, priceCents: product.priceCents })}
    >
      Add to cart
    </button>
  );
}
