import axios from "axios";
import type { Product } from "@shop/types";

const client = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export async function getProducts() {
  const res = await client.get<Product[]>("/products");
  return res.data;
}

export type NewProduct = Pick<Product, "name" | "slug" | "priceCents" | "stock">;

export async function createProduct(input: NewProduct) {
  const res = await client.post<Product>("/products", input);
  return res.data;
}
