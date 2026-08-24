import { describe, expect, it } from "vitest";
import { navLinks } from "@/config/site";
import {
  findFirstAvailableVariant,
  getProductById,
  isProductPurchasable,
  listProducts,
} from "@/lib/data/catalog";

describe("catalog queries", () => {
  it("selects the first available variant instead of index zero", () => {
    const product = getProductById("miniland-newborn-baby-doll-boy-multiple-styles");
    expect(product).toBeDefined();

    const variant = findFirstAvailableVariant(product!);

    expect(variant?.available).toBe(true);
    expect(variant?.id).not.toBe(product?.variants[0].id);
  });

  it("marks products with no available variants as not purchasable", () => {
    const product = getProductById("princess-role-play-costume-set");
    expect(product).toBeDefined();

    expect(isProductPurchasable(product!)).toBe(false);
  });

  it("publishes the Reading category in primary navigation", () => {
    expect(navLinks).toContainEqual({
      label: "Reading",
      href: "/shop?cat=reading",
      mega: false,
    });
  });

  it("paginates without returning the entire catalog", () => {
    const result = listProducts({ page: 1, pageSize: 24, sort: "featured" });

    expect(result.items).toHaveLength(24);
    expect(result.total).toBeGreaterThanOrEqual(120);
    expect(result.pageCount).toBe(Math.ceil(result.total / 24));
  });
});
