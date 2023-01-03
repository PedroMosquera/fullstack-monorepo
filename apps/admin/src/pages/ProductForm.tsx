import { useState } from "react";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");

  // TODO: actually submit
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Price (cents)
        <input value={price} onChange={(e) => setPrice(e.target.value)} />
      </label>
      <label>
        Stock
        <input value={stock} onChange={(e) => setStock(e.target.value)} />
      </label>
      <button type="submit">Save</button>
    </form>
  );
}
