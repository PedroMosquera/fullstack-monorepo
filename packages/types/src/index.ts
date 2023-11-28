export interface Product {
  id: number;
  name: string;
  slug: string;
  sku: string | null;
  priceCents: number;
  stock: number;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: number;
  quantity: number;
  priceCents: number;
}

export type OrderStatus = "PENDING" | "PAID" | "SHIPPED" | "CANCELLED";

export interface Order {
  id: number;
  status: OrderStatus;
  email: string;
  items: OrderItem[];
  totalCents: number;
  createdAt: string;
}

export type CreateOrderInput = Pick<Order, "email" | "items">;

export interface Paginated<Item> {
  items: Item[];
  total: number;
  page: number;
  pageSize: number;
}
