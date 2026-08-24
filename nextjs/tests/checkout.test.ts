import { describe, expect, it } from "vitest";
import { createOrder } from "@/lib/checkout/service";

const customer = {
  email: "parent@example.org",
  firstName: "Morgan",
  lastName: "Lee",
  address: "10 Market Street",
  city: "Berkeley",
  state: "CA",
  postalCode: "94704",
  country: "US" as const,
};

describe("checkout service", () => {
  it("uses server catalog prices and creates an order reference", async () => {
    const result = await createOrder({
      customer,
      items: [
        {
          productId: "sticker-wow-activity-pad-set-dinosaur",
          variantId: "sticker-wow-activity-pad-set-dinosaur-v1",
          quantity: 1,
        },
      ],
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.orderId).toMatch(/^SP-\d{8}-[A-Z0-9]{6}$/);
      expect(result.subtotal).toBeGreaterThan(5);
    }
  });

  it("rejects an unavailable variant", async () => {
    const result = await createOrder({
      customer,
      items: [
        {
          productId: "princess-role-play-costume-set",
          variantId: "princess-role-play-costume-set-v1",
          quantity: 1,
        },
      ],
    });

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.code).toBe("UNAVAILABLE_ITEM");
  });

  it("applies free shipping only at the configured threshold", async () => {
    const result = await createOrder({
      customer,
      items: [
        {
          productId: "sticker-wow-activity-pad-set-dinosaur",
          variantId: "sticker-wow-activity-pad-set-dinosaur-v1",
          quantity: 1,
        },
      ],
    });

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.shipping).toBe(7.95);
  });

  it("rejects an empty cart", async () => {
    const result = await createOrder({ customer, items: [] });

    expect(result).toEqual(
      expect.objectContaining({ ok: false, code: "EMPTY_CART" }),
    );
  });

  it("rejects invalid customer fields", async () => {
    const result = await createOrder({
      customer: { ...customer, email: "invalid" },
      items: [
        {
          productId: "sticker-wow-activity-pad-set-dinosaur",
          variantId: "sticker-wow-activity-pad-set-dinosaur-v1",
          quantity: 1,
        },
      ],
    });

    expect(result).toEqual(
      expect.objectContaining({ ok: false, code: "INVALID_CUSTOMER" }),
    );
  });

  it("does not trust malformed request shapes or fractional quantities", async () => {
    const malformed = await createOrder(null);
    expect(malformed).toEqual(
      expect.objectContaining({ ok: false, code: "INVALID_CUSTOMER" }),
    );

    const fractional = await createOrder({
      customer,
      items: [
        {
          productId: "sticker-wow-activity-pad-set-dinosaur",
          variantId: "sticker-wow-activity-pad-set-dinosaur-v1",
          quantity: 1.5,
        },
      ],
    });
    expect(fractional).toEqual(
      expect.objectContaining({ ok: false, code: "INVALID_ITEM" }),
    );
  });
});
