import { money } from "../format";

export type Line = { productId: number; name: string; priceCents: number; quantity: number };

export default function CartSummary({ lines, onRemove }: { lines: Line[]; onRemove: (id: number) => void }) {
  const total = lines.reduce((sum, l) => sum + l.priceCents * l.quantity, 0);
  if (lines.length === 0) return <p>no items yet</p>;
  return (
    <div>
      <ul>
        {lines.map((l) => (
          <li key={l.productId}>
            {l.quantity} x {l.name} <button onClick={() => onRemove(l.productId)}>x</button>
          </li>
        ))}
      </ul>
      <strong data-testid="total">{money(total)}</strong>
    </div>
  );
}
