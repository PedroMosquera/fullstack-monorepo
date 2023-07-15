export type { Order, OrderStatus, Paginated, Product } from "@shop/types";
import type { Product } from "@shop/types";

export type NewProductInput = Pick<Product, "name" | "slug" | "priceCents" | "stock"> & { sku?: string };
