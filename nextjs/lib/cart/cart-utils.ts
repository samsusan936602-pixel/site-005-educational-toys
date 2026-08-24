import type { CartItem } from "@/lib/store/cart";

export function normalizeQuantity(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(Math.max(Math.trunc(value), 1), 99);
}

export function normalizeCartItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is CartItem => {
      if (!item || typeof item !== "object") return false;
      const entry = item as Partial<CartItem>;

      return Boolean(
        typeof entry.productId === "string" &&
          entry.productId &&
          typeof entry.variantId === "string" &&
          entry.variantId &&
          typeof entry.title === "string" &&
          entry.title &&
          typeof entry.variant === "string" &&
          entry.variant &&
          typeof entry.price === "number" &&
          Number.isFinite(entry.price) &&
          entry.price > 0 &&
          typeof entry.image === "string" &&
          entry.image &&
          typeof entry.qty === "number" &&
          Number.isFinite(entry.qty) &&
          entry.qty > 0,
      );
    })
    .map((item) => ({ ...item, qty: normalizeQuantity(item.qty) }));
}
