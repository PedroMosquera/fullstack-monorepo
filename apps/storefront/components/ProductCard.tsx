import Link from "next/link";
import type { Product } from "@shop/types";

export function formatPrice(cents: number | null | undefined) {
  if (cents == null) return "-";
  return `$${(cents / 100).toFixed(2)}`;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-img">
        {product.imageUrl ? <img src={product.imageUrl} alt={product.name} /> : <span>no image</span>}
      </div>
      <h3>{product.name}</h3>
      <p>{formatPrice(product.priceCents)}</p>
    </Link>
  );
}
