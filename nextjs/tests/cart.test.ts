import { describe, expect, it } from "vitest";
import { normalizeCartItems, normalizeQuantity } from "@/lib/cart/cart-utils";

describe("cart rules", () => {
  it("normalizes quantities to positive bounded integers", () => {
    expect(normalizeQuantity(2.8)).toBe(2);
    expect(normalizeQuantity(0)).toBe(1);
    expect(normalizeQuantity(200)).toBe(99);
  });

  it("drops malformed persisted cart entries", () => {
    const result = normalizeCartItems([
      {
        productId: "valid",
        variantId: "v1",
        title: "Valid",
        price: 12,
        image: "https://cdn.shopify.com/a.jpg",
        qty: 2,
        variant: "Default",
      },
      {
        productId: "",
        variantId: "",
        title: "",
        price: -1,
        image: "",
        qty: 0,
        variant: "",
      },
    ]);

    expect(result).toHaveLength(1);
    expect(result[0].qty).toBe(2);
  });
});
