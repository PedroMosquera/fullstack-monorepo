import axios from "axios";
import type { Product } from "@shop/types";

const client = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export async function getProducts() {
  const res = await client.get<Product[]>("/products");
  return res.data;
}
