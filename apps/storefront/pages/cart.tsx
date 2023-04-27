import Link from "next/link";
import { useCart } from "../components/CartContext";
import { formatPrice } from "../components/ProductCard";

export default function CartPage() {
  const { items, remove } = useCart();
  const total = items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);

  if (items.length === 0) {
    return (
      <main>
        <h1>Cart</h1>
        <p>
          Empty. <Link href="/">Keep shopping</Link>
        </p>
      </main>
    );
  }

  return (
    <main>
      <h1>Cart</h1>
      <ul>
        {items.map((i) => (
          <li key={i.productId}>
            {i.name} x {i.quantity} = {formatPrice(i.priceCents * i.quantity)}{" "}
            <button onClick={() => remove(i.productId)}>remove</button>
          </li>
        ))}
      </ul>
      <p>Total: {formatPrice(total)}</p>
      <Link href="/checkout">Checkout</Link>
    </main>
  );
}
