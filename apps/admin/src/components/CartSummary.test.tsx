import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import CartSummary from "./CartSummary";

const lines = [
  { productId: 1, name: "Blue mug", priceCents: 1200, quantity: 2 },
  { productId: 2, name: "Sticker pack", priceCents: 500, quantity: 1 },
];

afterEach(cleanup);

describe("CartSummary", () => {
  it("shows the total", () => {
    render(<CartSummary lines={lines} onRemove={() => {}} />);
    expect(screen.getByTestId("total").textContent).toContain("29.00");
  });

  it("calls onRemove with the product id", () => {
    const onRemove = vi.fn();
    render(<CartSummary lines={lines} onRemove={onRemove} />);
    fireEvent.click(screen.getAllByText("x")[1]);
    expect(onRemove).toHaveBeenCalledWith(2);
  });
});
