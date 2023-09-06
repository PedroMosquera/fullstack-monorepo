import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getOrders, setOrderStatus } from "../api";
import type { OrderStatus } from "../types";
import { money } from "../format";

export default function OrdersPage() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState("");
  const { data, isLoading } = useQuery({ queryKey: ["orders", filter], queryFn: () => getOrders(filter) });
  const status = useMutation({
    mutationFn: ({ id, value }: { id: number; value: OrderStatus }) => setOrderStatus(id, value),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["orders"] }),
  });

  if (isLoading) return <p>loading...</p>;

  return (
    <>
    <select value={filter} onChange={(e) => setFilter(e.target.value)}>
      <option value="">all</option>
      <option>PENDING</option>
      <option>PAID</option>
      <option>SHIPPED</option>
    </select>
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>email</th>
          <th>items</th>
          <th>total</th>
          <th>date</th>
          <th>status</th>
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
            <td>
              <select
                value={o.status}
                onChange={(e) => status.mutate({ id: o.id, value: e.target.value as OrderStatus })}
              >
                {["PENDING", "PAID", "SHIPPED", "CANCELLED"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
  );
}
