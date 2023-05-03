import { useQuery } from "@tanstack/react-query";
import { getOrders } from "../api";
import { money } from "../format";

export default function OrdersPage() {
  const { data, isLoading } = useQuery({ queryKey: ["orders"], queryFn: getOrders });

  if (isLoading) return <p>loading...</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>email</th>
          <th>items</th>
          <th>total</th>
          <th>date</th>
        </tr>
      </thead>
      <tbody>
        {data?.map((o) => (
          <tr key={o.id}>
            <td>{o.id}</td>
            <td>{o.email}</td>
            <td>{o.items.length}</td>
            <td>{money(o.totalCents)}</td>
            <td>{new Date(o.createdAt).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
