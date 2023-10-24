import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api";
import CartSummary, { type Line } from "../components/CartSummary";

export default function NewOrderPage() {
  const { data } = useQuery({ queryKey: ["products", 1], queryFn: () => getProducts(1) });
  const [lines, setLines] = useState<Line[]>([]);
  const [email, setEmail] = useState("");

  function add(id: number) {
    const p = data?.items.find((x) => x.id === id);
    if (!p) return;
    setLines((prev) => {
      const found = prev.find((l) => l.productId === id);
      if (found) return prev.map((l) => (l.productId === id ? { ...l, quantity: l.quantity + 1 } : l));
      return [...prev, { productId: p.id, name: p.name, priceCents: p.priceCents, quantity: 1 }];
    });
  }

  return (
    <div>
      <h2>New order</h2>
      <input placeholder="customer email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <select onChange={(e) => add(Number(e.target.value))} value="">
        <option value="">add product...</option>
        {data?.items.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
      <CartSummary lines={lines} onRemove={(id) => setLines((prev) => prev.filter((l) => l.productId !== id))} />
      {/* TODO: submit to orders service */}
      <button disabled>Create order</button>
    </div>
  );
}
