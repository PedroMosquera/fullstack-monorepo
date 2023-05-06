import Head from "next/head";
import type { GetServerSideProps } from "next";
import type { Product } from "@shop/types";
import ProductCard from "../components/ProductCard";

type Props = { products: Product[] };

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const res = await fetch(`${process.env.API_URL}/products`);
  const { items: products } = await res.json();
  return { props: { products } };
};

export default function Home({ products }: Props) {
  return (
    <>
      <Head>
        <title>Tiny Shop</title>
      </Head>
      <main>
        <h1>Tiny Shop</h1>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>
    </>
  );
}
