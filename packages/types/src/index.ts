export interface Product {
  id: number;
  name: string;
  slug: string;
  priceCents: number;
  stock: number;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}
