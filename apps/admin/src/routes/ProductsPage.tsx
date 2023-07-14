import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api";
import { money } from "../format";

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useQuery({
    queryKey: ["products", page],
    queryFn: () => getProducts(page),
    keepPreviousData: true,
  });

  if (isLoading) return <p>loading...</p>;
  if (error) return <p>failed to load products</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>id</th>
          <th></th>
          <th>name</th>
          <th>price</th>
          <th>stock</th>
        </tr>
      </thead>
      <tbody>
        {data?.items.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.imageUrl && <img src={p.imageUrl} alt="" width={32} height={32} />}</td>
            <td>{p.name}</td>
            <td>{money(p.priceCents)}</td>
            <td>{p.stock}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={5}>
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
              prev
            </button>{" "}
            page {page}{" "}
            <button disabled={!data || page * data.pageSize > data.total} onClick={() => setPage((p) => p + 1)}>
              next
            </button>
          </td>
        </tr>
      </tfoot>
    </table>
  );
}
