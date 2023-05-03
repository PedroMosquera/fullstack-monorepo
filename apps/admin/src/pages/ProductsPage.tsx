import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api";
import { money } from "../format";

export default function ProductsPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["products"], queryFn: getProducts });

  if (isLoading) return <p>loading...</p>;
  if (error) return <p>failed to load products</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>id</th>
          <th>name</th>
          <th>price</th>
          <th>stock</th>
        </tr>
      </thead>
      <tbody>
        {data?.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{money(p.priceCents)}</td>
            <td>{p.stock}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
