# Sprout Batch 1 Transaction and Data Integrity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make catalog availability, category data, cart persistence, checkout validation, and public trust copy reliable without activating a real payment processor.

**Architecture:** A server-safe catalog module becomes the single source for product lookup, availability, sorting, pagination, and checkout validation. Checkout calls an internal simulated gateway through a replaceable interface, while the client submits only product IDs, variant IDs, quantities, and labeled shipping/contact fields. Product data remains a TypeScript module sourced from the two approved Shopify stores.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Zustand 5 persist middleware, Vitest, Shopify `/products.json`, existing Tailwind v4 design tokens.

---

## Scope and Version-Control Note

This plan implements Batch 1 only. SEO/RSC/image work and the final visual/accessibility pass remain in separate plans.

The project directory has no `.git` directory. Commit steps are replaced with explicit verification checkpoints; no commit command may be claimed successful.

## File Responsibility Map

- `lib/data/products.ts`: canonical real product records and product types.
- `lib/data/catalog.ts`: server-safe catalog querying and availability rules.
- `lib/data/catalog-types.ts`: catalog query/result types shared by server code.
- `lib/cart/cart-utils.ts`: cart normalization and serialization-safe rules.
- `lib/store/cart.ts`: persisted Zustand cart state.
- `lib/checkout/types.ts`: request, response, and field-error contracts.
- `lib/checkout/gateway.ts`: replaceable payment gateway interface and simulated adapter.
- `lib/checkout/service.ts`: server-owned cart validation and total calculation.
- `app/api/checkout/route.ts`: HTTP validation boundary.
- `app/checkout/page.tsx`: checkout form and submission UI.
- `app/order-confirmation/page.tsx`: order reference and summary UI.
- `components/product/ProductCard.tsx`: availability-aware quick add.
- `app/product/[id]/page.tsx`: availability-aware variant selection and add-to-cart behavior.
- `app/page.tsx`: removal or softening of high-risk trust claims.
- `config/site.ts`: removal of unverified company/contact data.
- `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/refund/page.tsx`, `app/returns/page.tsx`: consistent, non-fabricated policy copy.
- `tests/catalog.test.ts`: catalog invariants and category minimums.
- `tests/cart.test.ts`: cart normalization behavior.
- `tests/checkout.test.ts`: price, shipping, availability, and gateway behavior.
- `vitest.config.ts`: test configuration.

### Task 1: Add a deterministic test harness

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `tests/catalog.test.ts`

- [x] **Step 1: Install the test dependency**

Run:

```powershell
npm install --save-dev vitest
```

Expected: `package.json` and `package-lock.json` include `vitest`, and npm exits with code 0.

- [x] **Step 2: Add test scripts**

Add these scripts to `package.json`:

```json
{
  "test": "vitest run",
  "test:watch": "vitest",
  "check:catalog": "vitest run tests/catalog.test.ts"
}
```

- [x] **Step 3: Configure Vitest**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    clearMocks: true,
  },
});
```

- [x] **Step 4: Write the initial catalog invariant test**

Create `tests/catalog.test.ts`:

```ts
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

  it("has at least 20 accurately assigned records per configured category", () => {
    for (const category of categories) {
      const count = products.filter((product) => product.categorySlug === category.slug).length;
      expect(count, category.slug).toBeGreaterThanOrEqual(20);
    }
  });

  it("does not expose unverified aggregate review data", () => {
    expect(products.every((product) => product.rating === 0 && product.reviewCount === 0)).toBe(true);
    expect(products.every((product) => product.reviews.length === 0)).toBe(true);
  });
});
```

- [x] **Step 5: Run the catalog test and confirm the expected red state**

Run:

```powershell
npm test -- tests/catalog.test.ts
```

Expected: FAIL because `puzzles` has only 10 products and existing rating/review counts are non-zero.

### Task 2: Introduce catalog availability and query rules

**Files:**
- Create: `lib/data/catalog-types.ts`
- Create: `lib/data/catalog.ts`
- Create: `tests/catalog-query.test.ts`

- [x] **Step 1: Write failing query tests**

Create `tests/catalog-query.test.ts`:

```ts
import { describe, expect, it } from "vitest";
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
  });

  it("marks products with no available variants as not purchasable", () => {
    const product = getProductById("princess-role-play-costume-set");
    expect(product).toBeDefined();
    expect(isProductPurchasable(product!)).toBe(false);
  });

  it("paginates without serializing the entire catalog", () => {
    const result = listProducts({ page: 1, pageSize: 24, sort: "featured" });
    expect(result.items).toHaveLength(24);
    expect(result.total).toBeGreaterThanOrEqual(120);
    expect(result.pageCount).toBe(Math.ceil(result.total / 24));
  });
});
```

- [x] **Step 2: Run the query tests**

Run:

```powershell
npm test -- tests/catalog-query.test.ts
```

Expected: FAIL because `lib/data/catalog.ts` does not exist.

- [x] **Step 3: Define query types**

Create `lib/data/catalog-types.ts`:

```ts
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
```

- [x] **Step 4: Implement catalog queries**

Create `lib/data/catalog.ts`:

```ts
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
  const pageSize = Math.min(Math.max(Math.trunc(query.pageSize ?? DEFAULT_PAGE_SIZE), 1), MAX_PAGE_SIZE);
  const page = Math.max(Math.trunc(query.page ?? 1), 1);
  const category = categories.some((item) => item.slug === query.category) ? query.category : undefined;
  const sort = normalizeSort(query.sort);
  const filtered = category
    ? products.filter((product) => product.categorySlug === category)
    : [...products];

  if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);

  const total = filtered.length;
  const pageCount = Math.max(Math.ceil(total / pageSize), 1);
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page: safePage,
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
```

- [x] **Step 5: Run the query tests**

Run:

```powershell
npm test -- tests/catalog-query.test.ts
```

Expected: the availability tests pass; pagination remains red until catalog sourcing reaches at least 120 products.

### Task 3: Clean and rebuild the catalog

**Files:**
- Create: `scripts/source-puzzle-candidates.mjs`
- Modify: `lib/data/products.ts`
- Test: `tests/catalog.test.ts`
- Test: `tests/catalog-query.test.ts`

- [x] **Step 1: Create a reproducible candidate source script**

Create `scripts/source-puzzle-candidates.mjs`:

```js
const stores = [
  "https://www.melissaanddoug.com/products.json?limit=250&page=1",
  "https://www.habausa.com/products.json?limit=250&page=1",
];

const puzzlePattern = /\b(puzzle|jigsaw|logic|brain|matching|maze|tangram)\b/i;
const existingSource = await import("../lib/data/products.ts");
const existingIds = new Set(existingSource.products.map((product) => product.id));

const candidates = [];
for (const endpoint of stores) {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error(`Failed to fetch ${endpoint}: ${response.status}`);
  const payload = await response.json();
  for (const product of payload.products ?? []) {
    const images = (product.images ?? [])
      .map((image) => image.src)
      .filter((src) => new URL(src).hostname === "cdn.shopify.com");
    const variants = (product.variants ?? []).filter((variant) => Number(variant.price) > 5);
    if (
      puzzlePattern.test(product.title ?? "") &&
      images.length > 0 &&
      variants.some((variant) => variant.available) &&
      !existingIds.has(product.handle)
    ) {
      candidates.push({
        source: endpoint,
        id: product.handle,
        title: product.title,
        description: product.body_html ?? "",
        images,
        variants: variants.map((variant) => ({
          id: String(variant.id),
          title: variant.title,
          price: Number(variant.price),
          available: Boolean(variant.available),
        })),
      });
    }
  }
}

console.log(JSON.stringify(candidates, null, 2));
```

- [x] **Step 2: Run the candidate source script**

Run:

```powershell
node --experimental-strip-types scripts/source-puzzle-candidates.mjs
```

Expected: at least 10 unused, available, image-complete puzzle candidates from the approved stores.

Implementation note: both Shopify JSON endpoints returned HTTP 429 during the run. Candidate verification therefore continued against the same two approved stores' public product and collection pages, and the selected CDN images were checked directly before import.

- [x] **Step 3: Reclassify the existing catalog by product function**

Review every current title. Apply these concrete rules:

```text
stem: science experiments, engineering systems, coding, cause-and-effect construction
building: blocks, railways, tracks, construction sets, stack-and-build systems
arts: drawing, painting, stamping, beading, threading, craft and creative-making kits
puzzles: jigsaw, peg, logic, maze, matching and problem-solving puzzles
reading: alphabet, phonics, words, storytelling, books and language-development tools
sensory: grasping, texture, movement, fine-motor, tactile and age-appropriate role-play
```

Products that do not accurately fit any category are replaced by unused products from the two approved sources. Do not keep a mismatch to satisfy a quota.

- [x] **Step 4: Add at least 10 reviewed puzzle records**

Map selected candidates to the existing `Product` shape:

```ts
{
  id: candidate.id,
  title: candidate.title,
  slug: candidate.id,
  description: decodedPlainText.slice(0, 220),
  longDescription: decodedPlainText,
  price: firstAvailableVariant.price,
  images: candidate.images,
  category: "Puzzles & Logic",
  categorySlug: "puzzles",
  tags: [],
  rating: 0,
  reviewCount: 0,
  variants: candidate.variants,
  materials: [],
  specs: {},
  shippingInfo: "Free shipping on orders over $50.",
  returnsInfo: "30-day returns.",
  reviews: [],
}
```

Every added record must be manually checked for title-image correspondence before inclusion.

- [x] **Step 5: Remove unverified aggregate rating data**

For every product record:

```ts
rating: 0,
reviewCount: 0,
reviews: [],
```

Do not create substitute ratings or customer quotations.

- [x] **Step 6: Run catalog tests**

Run:

```powershell
npm test -- tests/catalog.test.ts tests/catalog-query.test.ts
```

Expected: PASS, with every category at 20 or more, at least 120 total products, no duplicate images, and no aggregate review data.

### Task 4: Persist and normalize cart state

**Files:**
- Create: `lib/cart/cart-utils.ts`
- Modify: `lib/store/cart.ts`
- Create: `tests/cart.test.ts`

- [x] **Step 1: Write failing cart tests**

Create `tests/cart.test.ts`:

```ts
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
      { productId: "valid", variantId: "v1", title: "Valid", price: 12, image: "https://cdn.shopify.com/a.jpg", qty: 2, variant: "Default" },
      { productId: "", variantId: "", title: "", price: -1, image: "", qty: 0, variant: "" },
    ]);
    expect(result).toHaveLength(1);
    expect(result[0].qty).toBe(2);
  });
});
```

- [x] **Step 2: Run the cart test**

Run:

```powershell
npm test -- tests/cart.test.ts
```

Expected: FAIL because `lib/cart/cart-utils.ts` does not exist.

- [x] **Step 3: Implement cart normalization**

Create `lib/cart/cart-utils.ts`:

```ts
import type { CartItem } from "@/lib/store/cart";

export function normalizeQuantity(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(Math.max(Math.trunc(value), 1), 99);
}

export function normalizeCartItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is CartItem => {
    if (!item || typeof item !== "object") return false;
    const entry = item as Partial<CartItem>;
    return Boolean(
      entry.productId &&
      entry.variantId &&
      entry.title &&
      entry.variant &&
      typeof entry.price === "number" &&
      entry.price > 0 &&
      typeof entry.image === "string" &&
      typeof entry.qty === "number" &&
      entry.qty > 0
    );
  }).map((item) => ({ ...item, qty: normalizeQuantity(item.qty) }));
}
```

- [x] **Step 4: Add persisted Zustand state**

Change `CartItem` to include `variantId`. Wrap the store with `persist`:

```ts
import { createJSONStorage, persist } from "zustand/middleware";
import { normalizeCartItems, normalizeQuantity } from "@/lib/cart/cart-utils";

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      add: (item) => set((state) => {
        const normalized = { ...item, qty: normalizeQuantity(item.qty) };
        const existing = state.items.find(
          (entry) => entry.productId === normalized.productId && entry.variantId === normalized.variantId,
        );
        return {
          items: existing
            ? state.items.map((entry) =>
                entry.productId === normalized.productId && entry.variantId === normalized.variantId
                  ? { ...entry, qty: normalizeQuantity(entry.qty + normalized.qty) }
                  : entry,
              )
            : [...state.items, normalized],
        };
      }),
      remove: (productId, variantId) => set((state) => ({
        items: state.items.filter(
          (entry) => !(entry.productId === productId && entry.variantId === variantId),
        ),
      })),
      updateQty: (productId, variantId, quantity) => set((state) => ({
        items: quantity <= 0
          ? state.items.filter(
              (entry) => !(entry.productId === productId && entry.variantId === variantId),
            )
          : state.items.map((entry) =>
              entry.productId === productId && entry.variantId === variantId
                ? { ...entry, qty: normalizeQuantity(quantity) }
                : entry,
            ),
      })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "sprout-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => {
        const value = persisted as { items?: unknown };
        return { ...current, items: normalizeCartItems(value?.items) };
      },
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
```

- [x] **Step 5: Update every cart caller**

Every `add`, `remove`, and `updateQty` call uses `variant.id` as `variantId` and `variant.title` only as display text. No cart identity depends on a mutable title.

- [x] **Step 6: Run cart and TypeScript checks**

Run:

```powershell
npm test -- tests/cart.test.ts
npx tsc --noEmit
```

Expected: both commands exit 0.

### Task 5: Build server-owned checkout validation

**Files:**
- Create: `lib/checkout/types.ts`
- Create: `lib/checkout/gateway.ts`
- Create: `lib/checkout/service.ts`
- Create: `tests/checkout.test.ts`

- [x] **Step 1: Write failing checkout tests**

Create `tests/checkout.test.ts` with fixtures that use real catalog IDs:

```ts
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
  country: "US",
};

describe("checkout service", () => {
  it("uses server catalog prices and creates an order reference", async () => {
    const result = await createOrder({
      customer,
      items: [{ productId: "sticker-wow-activity-pad-set-dinosaur", variantId: "sticker-wow-activity-pad-set-dinosaur-v1", quantity: 1 }],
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
      items: [{ productId: "princess-role-play-costume-set", variantId: "princess-role-play-costume-set-v1", quantity: 1 }],
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.code).toBe("UNAVAILABLE_ITEM");
  });

  it("applies free shipping only at the configured threshold", async () => {
    const result = await createOrder({
      customer,
      items: [{ productId: "sticker-wow-activity-pad-set-dinosaur", variantId: "sticker-wow-activity-pad-set-dinosaur-v1", quantity: 1 }],
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.shipping).toBe(7.95);
  });
});
```

- [x] **Step 2: Run the checkout tests**

Run:

```powershell
npm test -- tests/checkout.test.ts
```

Expected: FAIL because the checkout modules do not exist.

- [x] **Step 3: Define checkout contracts**

Create `lib/checkout/types.ts`:

```ts
export interface CheckoutCustomer {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: "US";
}

export interface CheckoutItemInput {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface CheckoutRequest {
  customer: CheckoutCustomer;
  items: CheckoutItemInput[];
}

export type CheckoutFailureCode =
  | "INVALID_CUSTOMER"
  | "EMPTY_CART"
  | "INVALID_ITEM"
  | "UNAVAILABLE_ITEM";

export type CheckoutResult =
  | {
      ok: true;
      orderId: string;
      subtotal: number;
      shipping: number;
      total: number;
      itemCount: number;
    }
  | {
      ok: false;
      code: CheckoutFailureCode;
      message: string;
      fields?: Record<string, string>;
    };
```

- [x] **Step 4: Implement the replaceable gateway**

Create `lib/checkout/gateway.ts`:

```ts
export interface GatewayOrderInput {
  subtotal: number;
  shipping: number;
  itemCount: number;
}

export interface PaymentGateway {
  createOrder(input: GatewayOrderInput): Promise<{ orderId: string }>;
}

function randomSegment(): string {
  return crypto.randomUUID().replaceAll("-", "").slice(0, 6).toUpperCase();
}

export class SimulatedPaymentGateway implements PaymentGateway {
  async createOrder(): Promise<{ orderId: string }> {
    const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    return { orderId: `SP-${date}-${randomSegment()}` };
  }
}

export const paymentGateway: PaymentGateway = new SimulatedPaymentGateway();
```

- [x] **Step 5: Implement server validation and totals**

Create `lib/checkout/service.ts` with:

```ts
import { siteConfig } from "@/config/site";
import { getProductById } from "@/lib/data/catalog";
import { paymentGateway } from "./gateway";
import type { CheckoutRequest, CheckoutResult } from "./types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createOrder(request: CheckoutRequest): Promise<CheckoutResult> {
  const fields: Record<string, string> = {};
  if (!emailPattern.test(request.customer?.email ?? "")) fields.email = "Enter a valid email address.";
  for (const key of ["firstName", "lastName", "address", "city", "state", "postalCode"] as const) {
    if (!request.customer?.[key]?.trim()) fields[key] = "This field is required.";
  }
  if (Object.keys(fields).length > 0) {
    return { ok: false, code: "INVALID_CUSTOMER", message: "Check the highlighted fields.", fields };
  }
  if (!Array.isArray(request.items) || request.items.length === 0) {
    return { ok: false, code: "EMPTY_CART", message: "Your cart is empty." };
  }

  let subtotal = 0;
  let itemCount = 0;
  for (const input of request.items) {
    const product = getProductById(input.productId);
    const variant = product?.variants.find((entry) => entry.id === input.variantId);
    const quantity = Math.trunc(input.quantity);
    if (!product || !variant || quantity < 1 || quantity > 99) {
      return { ok: false, code: "INVALID_ITEM", message: "One or more cart items are invalid." };
    }
    if (!variant.available) {
      return { ok: false, code: "UNAVAILABLE_ITEM", message: `${product.title} is unavailable.` };
    }
    subtotal += variant.price * quantity;
    itemCount += quantity;
  }

  const roundedSubtotal = Number(subtotal.toFixed(2));
  const shipping = roundedSubtotal >= siteConfig.shipping.freeThreshold
    ? 0
    : siteConfig.shipping.standardRate;
  const total = Number((roundedSubtotal + shipping).toFixed(2));
  const gateway = await paymentGateway.createOrder({ subtotal: roundedSubtotal, shipping, itemCount });

  return { ok: true, orderId: gateway.orderId, subtotal: roundedSubtotal, shipping, total, itemCount };
}
```

- [x] **Step 6: Run checkout tests**

Run:

```powershell
npm test -- tests/checkout.test.ts
```

Expected: PASS.

### Task 6: Expose checkout through a safe API

**Files:**
- Create: `app/api/checkout/route.ts`
- Modify: `tests/checkout.test.ts`

- [x] **Step 1: Add malformed-payload tests to the service**

Add:

```ts
it("rejects an empty cart", async () => {
  const result = await createOrder({ customer, items: [] });
  expect(result).toEqual(expect.objectContaining({ ok: false, code: "EMPTY_CART" }));
});

it("rejects invalid customer fields", async () => {
  const result = await createOrder({
    customer: { ...customer, email: "invalid" },
    items: [{ productId: "sticker-wow-activity-pad-set-dinosaur", variantId: "sticker-wow-activity-pad-set-dinosaur-v1", quantity: 1 }],
  });
  expect(result).toEqual(expect.objectContaining({ ok: false, code: "INVALID_CUSTOMER" }));
});
```

- [x] **Step 2: Implement the route**

Create `app/api/checkout/route.ts`:

```ts
import { NextResponse } from "next/server";
import { createOrder } from "@/lib/checkout/service";
import type { CheckoutRequest } from "@/lib/checkout/types";

export async function POST(request: Request) {
  let payload: CheckoutRequest;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_ITEM", message: "Invalid request body." },
      { status: 400 },
    );
  }

  const result = await createOrder(payload);
  return NextResponse.json(result, { status: result.ok ? 201 : 400 });
}
```

- [x] **Step 3: Run tests and type checking**

Run:

```powershell
npm test -- tests/checkout.test.ts
npx tsc --noEmit
```

Expected: both commands exit 0.

### Task 7: Make purchasing UI availability-aware

**Files:**
- Modify: `components/product/ProductCard.tsx`
- Modify: `app/product/[id]/page.tsx`
- Modify: `components/cart/CartDrawer.tsx`
- Modify: `app/cart/page.tsx`

- [x] **Step 1: Use the first available variant**

In product-card and product-page code:

```ts
const firstAvailableVariant = product.variants.find((variant) => variant.available);
const isSoldOut = !firstAvailableVariant;
```

Quick Add must return without mutating cart when `isSoldOut`.

- [x] **Step 2: Pass stable variant IDs into cart state**

Every add call uses:

```ts
add({
  productId: product.id,
  variantId: selectedVariant.id,
  title: product.title,
  price: selectedVariant.price,
  image: product.images[0],
  qty,
  variant: selectedVariant.title,
});
```

- [x] **Step 3: Disable unavailable purchase actions**

Use a real disabled button with visible text:

```tsx
<button type="button" disabled={isSoldOut}>
  {isSoldOut ? "Sold Out" : "Add to Cart"}
</button>
```

Unavailable variant controls retain `disabled` and `aria-disabled="true"`.

- [x] **Step 4: Update cart identity**

Cart rows, remove calls, and quantity calls use `(productId, variantId)`. Variant title remains display-only.

- [x] **Step 5: Run cart, checkout, and type checks**

Run:

```powershell
npm test -- tests/cart.test.ts tests/checkout.test.ts
npx tsc --noEmit
```

Expected: both commands exit 0.

### Task 8: Implement the checkout and confirmation screens

**Files:**
- Replace: `app/checkout/page.tsx`
- Create: `app/order-confirmation/page.tsx`

- [x] **Step 1: Build a labeled checkout form**

The page must:

- wait for cart hydration;
- redirect users with an empty hydrated cart back to `/cart`;
- use persistent `<label htmlFor>` elements;
- set `name` and `autoComplete` attributes;
- submit item IDs, variant IDs, and quantities only;
- show inline field errors from the API;
- disable duplicate submission;
- store only the returned non-personal order summary in `sessionStorage`;
- clear the cart after a successful API response;
- route to `/order-confirmation?order=<encoded id>`.

The request body is:

```ts
const payload: CheckoutRequest = {
  customer: form,
  items: items.map((item) => ({
    productId: item.productId,
    variantId: item.variantId,
    quantity: item.qty,
  })),
};
```

- [x] **Step 2: Build the confirmation page**

Read the order reference from the URL and the summary from `sessionStorage`. Render:

```text
Order confirmed
Order reference: SP-YYYYMMDD-XXXXXX
Items: N
Subtotal: $X.XX
Shipping: $X.XX
Total: $X.XX
```

Do not render text claiming charge, authorization, settlement, mock mode, testing, preview, pending launch, or future availability.

- [x] **Step 3: Run type checking and build**

Run:

```powershell
npx tsc --noEmit
npm run build
```

Expected: both commands exit 0 and `/order-confirmation` appears in the route table.

### Task 9: Remove high-risk public claims and contact placeholders

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/about/page.tsx`
- Modify: `config/site.ts`
- Modify: `components/layout/Footer.tsx`
- Modify: `app/privacy/page.tsx`
- Modify: `app/terms/page.tsx`
- Modify: `app/refund/page.tsx`
- Modify: `app/returns/page.tsx`

- [x] **Step 1: Remove unverified company/contact fields**

Change `siteConfig` so it contains no company name, street address, phone, or support email. Keep only brand, domain, shipping, and policy configuration needed by the application.

- [x] **Step 2: Replace homepage claims**

Use factual, non-certification language:

```ts
const trustItems = [
  { title: "Free Shipping", desc: "On orders over $50" },
  { title: "Open-Ended Play", desc: "Made for active imaginations" },
  { title: "30-Day Returns", desc: "For eligible unused items" },
  { title: "Real Product Photography", desc: "Images from each product listing" },
];
```

Remove fabricated customer names, locations, quotations, review counts, and rating claims.

- [x] **Step 3: Keep the review layout without fake reviews**

Replace customer quotations with short factual selection principles and change the heading so the content is not presented as customer speech.

- [x] **Step 4: Align policy copy**

Policies must:

- use a fixed revision date of July 23, 2026;
- use a 30-day return window consistently;
- avoid PCI, accepted-payment, payment-authorization, SSL-transaction, and processor claims;
- avoid company name, address, phone, and email;
- avoid claims about collecting or storing payment details;
- avoid promises of prepaid labels or response times without an operational service.

- [x] **Step 5: Remove inactive contact UI**

Remove the contact form and contact navigation until verified contact information and a delivery mechanism exist.

- [x] **Step 6: Run a prohibited-copy scan**

Run:

```powershell
rg -n "Verified Buyer|verified reviews|PCI|555-|Telegraph Ave|support@sproutlearn|7-day|Montessori-Aligned|Educator-Approved|Classroom-tested|safe for mouths" app components config
```

Expected: no matches in user-facing application code.

### Task 10: Complete Batch 1 verification

**Files:**
- Modify: `docs/superpowers/plans/2026-07-23-batch-1-transaction-data-integrity.md`

- [x] **Step 1: Run all automated tests**

Run:

```powershell
npm test
```

Expected: all tests pass with zero failures.

- [x] **Step 2: Run catalog verification**

Run:

```powershell
npm run check:catalog
```

Expected: all category, image, price, and review-integrity assertions pass.

- [ ] **Step 3: Run static checks**

Run:

```powershell
npx tsc --noEmit
npm run lint
```

Expected: both commands exit 0. If lint configuration belongs to Batch 2, record lint as the only remaining Batch 2 gate rather than claiming it passed.

Verification note: `npx tsc --noEmit` exits 0. `npm run lint` reaches Next.js's interactive ESLint setup because this repository has no ESLint dependency or configuration; no lint pass is claimed. ESLint setup remains a separate Batch 2 configuration gate.

- [x] **Step 4: Run the production build**

Run:

```powershell
npm run build
```

Expected: build exits 0 and includes `/api/checkout` plus `/order-confirmation`.

- [x] **Step 5: Mark completed checkboxes**

Update this plan only after the corresponding command or file change has been verified. Do not mark an item complete from inspection alone.
