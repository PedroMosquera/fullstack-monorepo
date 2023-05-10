import { useState } from "react";
import { useRouter } from "next/router";
import { useCart } from "../components/CartContext";
import { formatPrice } from "../components/ProductCard";

export default function Checkout() {
  const router = useRouter();
  const { items, clear } = useCart();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const total = items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_ORDERS_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, priceCents: i.priceCents })),
      }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setError(body?.message ?? "something went wrong, try again");
      return;
    }
    const order = await res.json();
    clear();
    router.push(`/thanks?order=${order.id}`);
  }

  return (
    <main>
      <h1>Checkout</h1>
      <p>Total: {formatPrice(total)}</p>
      {error && <p className="error">{error}</p>}
      <form onSubmit={submit}>
        <input
          type="email"
          required
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Place order</button>
      </form>
    </main>
  );
}
