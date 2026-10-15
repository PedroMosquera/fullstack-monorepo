import { notFound } from "next/navigation";
import type { Product } from "@shop/types";
import { formatPrice } from "../../../components/ProductCard";
import AddToCartButton from "../../../components/AddToCartButton";

async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`${process.env.API_URL}/products/${id}`, { next: { revalidate: 60 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("failed to load product");
  return res.json();
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  return { title: product ? `${product.name} | Tiny Shop` : "Not found" };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <main>
      <h1>{product.name}</h1>
      <p className="price">{formatPrice(product.priceCents)}</p>
      <p>{product.stock > 0 ? `${product.stock} in stock` : "out of stock"}</p>
      <AddToCartButton product={product} />
    </main>
  );
}
