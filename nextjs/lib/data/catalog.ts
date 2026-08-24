import { categories } from "@/config/site";
import {
  products,
  type Product,
  type ProductVariant,
} from "./products";
import type {
  CatalogPage,
  CatalogQuery,
  CatalogSort,
} from "./catalog-types";

const DEFAULT_PAGE_SIZE = 24;
const MAX_PAGE_SIZE = 48;

export function getAllProducts(): Product[] {
  return products;
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function findFirstAvailableVariant(product: Product): ProductVariant | undefined {
  return product.variants.find((variant) => variant.available);
}

export function isProductPurchasable(product: Product): boolean {
  return Boolean(findFirstAvailableVariant(product));
}

export function normalizeSort(value: string | undefined): CatalogSort {
  return value === "price-low" || value === "price-high" ? value : "featured";
}

export function listProducts(query: CatalogQuery = {}): CatalogPage {
  const pageSize = Math.min(
    Math.max(Math.trunc(query.pageSize ?? DEFAULT_PAGE_SIZE), 1),
    MAX_PAGE_SIZE,
  );
  const requestedPage = Math.max(Math.trunc(query.page ?? 1), 1);
  const category = categories.some((item) => item.slug === query.category)
    ? query.category
    : undefined;
  const sort = normalizeSort(query.sort);
  const filtered = category
    ? products.filter((product) => product.categorySlug === category)
    : [...products];

  if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);

  const total = filtered.length;
  const pageCount = Math.max(Math.ceil(total / pageSize), 1);
  const page = Math.min(requestedPage, pageCount);
  const start = (page - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page,
    pageSize,
    pageCount,
  };
}

export function getCategoryCounts(): Record<string, number> {
  return Object.fromEntries(
    categories.map((category) => [
      category.slug,
      products.filter((product) => product.categorySlug === category.slug).length,
    ]),
  );
}
