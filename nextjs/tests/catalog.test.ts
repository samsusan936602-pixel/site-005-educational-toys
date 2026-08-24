import { describe, expect, it } from "vitest";
import { categories } from "@/config/site";
import { products } from "@/lib/data/products";

describe("catalog invariants", () => {
  it("has unique products and Shopify images", () => {
    const ids = products.map((product) => product.id);
    const slugs = products.map((product) => product.slug);
    const images = products.flatMap((product) => product.images);

    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(images).size).toBe(images.length);
    expect(images.every((image) => new URL(image).hostname === "cdn.shopify.com")).toBe(true);
  });

  it("contains complete purchasable records", () => {
    for (const product of products) {
      expect(product.title.trim().length).toBeGreaterThan(0);
      expect(product.price).toBeGreaterThan(5);
      expect(product.images.length).toBeGreaterThan(0);
      expect(product.variants.length).toBeGreaterThan(0);
    }
  });

  it("has at least 20 records per configured category", () => {
    for (const category of categories) {
      const count = products.filter((product) => product.categorySlug === category.slug).length;
      expect(count, category.slug).toBeGreaterThanOrEqual(20);
    }
  });

  it("does not expose unverified aggregate review data", () => {
    expect(products.every((product) => product.rating === 0 && product.reviewCount === 0)).toBe(true);
    expect(products.every((product) => product.reviews.length === 0)).toBe(true);
  });

  it("uses the configured seven-day return language for every product", () => {
    expect(
      products.every((product) => product.returnsInfo === "7-day returns."),
    ).toBe(true);
  });
});
