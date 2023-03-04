import Head from "next/head";
import type { GetServerSideProps } from "next";
import type { Product } from "@shop/types";
import { formatPrice } from "../../components/ProductCard";
import AddToCartButton from "../../components/AddToCartButton";

type Props = { product: Product };

export const getServerSideProps: GetServerSideProps<Props> = async ({ params }) => {
  const res = await fetch(`${process.env.API_URL}/products/${params?.id}`);
  if (res.status === 404) {
    return { notFound: true };
  }
  const product = await res.json();
  return { props: { product } };
};

export default function ProductPage({ product }: Props) {
  return (
    <main>
      <Head>
        <title>{product.name} | Tiny Shop</title>
      </Head>
      <h1>{product.name}</h1>
      <p className="price">{formatPrice(product.priceCents)}</p>
      <p>{product.stock > 0 ? `${product.stock} in stock` : "out of stock"}</p>
      <AddToCartButton product={product} />
    </main>
  );
}
