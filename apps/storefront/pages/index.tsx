import Head from "next/head";
import type { GetServerSideProps } from "next";
import type { Product } from "@shop/types";
import ProductCard from "../components/ProductCard";

type Props = { products: Product[]; q: string };

export const getServerSideProps: GetServerSideProps<Props> = async ({ query }) => {
  const q = typeof query.q === "string" ? query.q : "";
  const res = await fetch(`${process.env.API_URL}/products?q=${encodeURIComponent(q)}`);
  const { items: products } = await res.json();
  return { props: { products, q } };
};

export default function Home({ products, q }: Props) {
  return (
    <>
      <Head>
        <title>Tiny Shop</title>
      </Head>
      <main>
        <form method="get" className="search">
          <input name="q" defaultValue={q} placeholder="search" />
        </form>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {products.length === 0 && <p>nothing found</p>}
      </main>
    </>
  );
}
