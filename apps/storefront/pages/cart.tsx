import Link from "next/link";
import { useCart } from "../components/CartContext";
import { formatPrice } from "../components/ProductCard";

export default function CartPage() {
  const { items, remove } = useCart();
  const total = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);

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
        {items.map((item) => (
          <li key={item.productId}>
            {item.name} x {item.quantity} = {formatPrice(item.priceCents * item.quantity)}{" "}
            <button onClick={() => remove(item.productId)}>remove</button>
          </li>
        ))}
      </ul>
      <p>Total: {formatPrice(total)}</p>
      <Link href="/checkout">Checkout</Link>
    </main>
  );
}
