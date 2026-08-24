import { siteConfig } from "@/config/site";
import { getProductById } from "@/lib/data/catalog";
import { paymentGateway } from "./gateway";
import type { CheckoutResult } from "./types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

export async function createOrder(request: unknown): Promise<CheckoutResult> {
  const payload = isRecord(request) ? request : {};
  const customer = isRecord(payload.customer) ? payload.customer : {};
  const fields: Record<string, string> = {};

  const email = typeof customer.email === "string" ? customer.email : "";
  if (!emailPattern.test(email)) {
    fields.email = "Enter a valid email address.";
  }

  for (const key of [
    "firstName",
    "lastName",
    "address",
    "city",
    "state",
    "postalCode",
  ] as const) {
    const value = customer[key];
    if (typeof value !== "string" || !value.trim()) {
      fields[key] = "This field is required.";
    }
  }

  if (customer.country !== "US") {
    fields.country = "Select a supported country.";
  }

  if (Object.keys(fields).length > 0) {
    return {
      ok: false,
      code: "INVALID_CUSTOMER",
      message: "Check the highlighted fields.",
      fields,
    };
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    return {
      ok: false,
      code: "EMPTY_CART",
      message: "Your cart is empty.",
    };
  }

  if (payload.items.length > 100) {
    return {
      ok: false,
      code: "INVALID_ITEM",
      message: "One or more cart items are invalid.",
    };
  }

  let subtotal = 0;
  let itemCount = 0;

  for (const value of payload.items) {
    if (!isRecord(value)) {
      return {
        ok: false,
        code: "INVALID_ITEM",
        message: "One or more cart items are invalid.",
      };
    }

    const productId =
      typeof value.productId === "string" ? value.productId : "";
    const variantId =
      typeof value.variantId === "string" ? value.variantId : "";
    const inputQuantity =
      typeof value.quantity === "number" ? value.quantity : Number.NaN;
    const product = getProductById(productId);
    const variant = product?.variants.find(
      (entry) => entry.id === variantId,
    );
    const quantity = Math.trunc(inputQuantity);

    if (
      !product ||
      !variant ||
      !Number.isFinite(inputQuantity) ||
      quantity !== inputQuantity ||
      quantity < 1 ||
      quantity > 99
    ) {
      return {
        ok: false,
        code: "INVALID_ITEM",
        message: "One or more cart items are invalid.",
      };
    }

    if (!variant.available) {
      return {
        ok: false,
        code: "UNAVAILABLE_ITEM",
        message: `${product.title} is unavailable.`,
      };
    }

    subtotal += variant.price * quantity;
    itemCount += quantity;
  }

  const roundedSubtotal = Number(subtotal.toFixed(2));
  const shipping =
    roundedSubtotal >= siteConfig.shipping.freeThreshold
      ? 0
      : siteConfig.shipping.standardRate;
  const total = Number((roundedSubtotal + shipping).toFixed(2));
  const gateway = await paymentGateway.createOrder({
    subtotal: roundedSubtotal,
    shipping,
    itemCount,
  });

  return {
    ok: true,
    orderId: gateway.orderId,
    subtotal: roundedSubtotal,
    shipping,
    total,
    itemCount,
  };
}
