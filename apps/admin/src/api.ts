import type { NewProductInput, Order, OrderStatus, Paginated, Product } from "./types";

const API_URL = import.meta.env.VITE_API_URL;
const ORDERS_URL = import.meta.env.VITE_ORDERS_URL;
// FIXME: token ends up in the bundle, fine for local only
const ADMIN_TOKEN = import.meta.env.VITE_ADMIN_TOKEN;

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export async function getProducts(page = 1) {
  return json<Paginated<Product>>(await fetch(`${API_URL}/products?page=${page}`));
}

export async function createProduct(input: NewProductInput) {
  return json<Product>(
    await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${ADMIN_TOKEN}` },
      body: JSON.stringify(input),
    }),
  );
}

export async function getOrders(status = "") {
  return json<Order[]>(await fetch(`${ORDERS_URL}/orders${status ? `?status=${status}` : ""}`));
}

export async function setOrderStatus(id: number, status: OrderStatus) {
  return json<Order>(
    await fetch(`${ORDERS_URL}/orders/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }),
  );
}

export async function createOrder(input: { email: string; items: { productId: number; quantity: number; priceCents: number }[] }) {
  return json<Order>(
    await fetch(`${ORDERS_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }),
  );
}
