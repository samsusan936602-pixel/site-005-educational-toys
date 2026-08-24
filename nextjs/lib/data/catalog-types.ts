import type { Product } from "./products";

export type CatalogSort = "featured" | "price-low" | "price-high";

export interface CatalogQuery {
  category?: string;
  sort?: CatalogSort;
  page?: number;
  pageSize?: number;
}

export interface CatalogPage {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
}
