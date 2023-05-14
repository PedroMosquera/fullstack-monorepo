import type { Paginated, Product } from "@shop/types";
import ProductCard from "../components/ProductCard";

export default async function Home() {
  const res = await fetch(`${process.env.API_URL}/products`, { cache: "no-store" });
  const { items } = (await res.json()) as Paginated<Product>;
  return (
    <main>
      <h1>Tiny Shop</h1>
      <div className="grid">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
