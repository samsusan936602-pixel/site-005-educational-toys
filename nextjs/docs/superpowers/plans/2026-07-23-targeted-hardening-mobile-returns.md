# Targeted Hardening, Mobile, and Seven-Day Returns Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Return real 404 responses for unknown products, patch vulnerable production dependencies, correct the agreed mobile interactions, and make every active 30-day commitment a seven-day commitment.

**Architecture:** Resolve product existence at the server route boundary and pass a validated product into a focused client component. Keep the current storefront data flow and visual system, while hardening the mobile menu, purchase controls, and cart modal in place. Treat the return window as shared operational configuration and regenerate catalog data from its existing source script.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Zustand 5, Framer Motion 11, Vitest 4, Playwright CLI.

---

## Repository Note

This workspace has no `.git` directory. The commit steps below record the
intended checkpoints, but they must be skipped unless the user later
initializes or provides a Git repository. Do not initialize Git as part of this
plan.

## File Map

**Create**

- `components/product/ProductDetailsClient.tsx` — existing interactive product
  UI extracted behind a validated `product` prop.
- `tests/api-products.test.ts` — direct route-handler coverage for product API
  200/404 behavior.

**Modify**

- `app/product/[id]/page.tsx` — server product lookup and `notFound()` boundary.
- `app/api/products/route.ts` — return a real API 404 for an unknown ID.
- `config/site.ts` — seven-day return setting and Reading navigation entry.
- `components/layout/Header.tsx` — mobile menu semantics, Escape behavior, and
  background scroll lock.
- `components/product/ProductDetailsClient.tsx` — mobile sticky purchase
  behavior, touch targets, and accessible labels.
- `components/cart/CartDrawer.tsx` — adaptive centered dialog, focus handling,
  and accessible controls.
- `app/page.tsx` — seven-day homepage trust copy.
- `app/shipping/page.tsx` — seven-day shipping commitment.
- `scripts/rebuild-catalog.mjs` — seven-day generated product return copy.
- `lib/data/products.ts` — regenerated product data.
- `docs/POLICY-DEPLOYMENT-CHECKLIST.md` — seven-day operational checklist.
- `tests/policies.test.ts` — seven-day policy assertion.
- `tests/catalog.test.ts` — generated catalog return-copy assertion.
- `package.json` and `package-lock.json` — exact Next.js 15.5.21 patch.

## Task 1: Real Product 404 Boundary

**Files:**

- Create: `tests/api-products.test.ts`
- Create: `components/product/ProductDetailsClient.tsx`
- Modify: `app/api/products/route.ts`
- Replace: `app/product/[id]/page.tsx`

- [ ] **Step 1: Write failing API status tests**

Create `tests/api-products.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/products/route";

describe("products API", () => {
  it("returns a known product with HTTP 200", async () => {
    const response = await GET(
      new Request(
        "http://sprout.test/api/products?id=sticker-wow-activity-pad-set-dinosaur",
      ),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.product.id).toBe(
      "sticker-wow-activity-pad-set-dinosaur",
    );
  });

  it("returns HTTP 404 for an unknown product", async () => {
    const response = await GET(
      new Request("http://sprout.test/api/products?id=not-a-real-product"),
    );

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      error: "Product not found",
    });
  });
});
```

- [ ] **Step 2: Run the test and verify the unknown-product case fails**

Run:

```powershell
npm test -- tests/api-products.test.ts
```

Expected: the known product case passes and the unknown product case fails
because the current route returns HTTP 200.

- [ ] **Step 3: Return API 404 at the source**

Replace the single-line `if (id)` branch in
`app/api/products/route.ts` with:

```ts
if (id) {
  const product = result.find((entry) => entry.id === id);

  if (!product) {
    return NextResponse.json(
      { error: "Product not found" },
      { status: 404 },
    );
  }

  return NextResponse.json({ product });
}
```

- [ ] **Step 4: Extract the existing interactive page without changing its UI**

Move the current `app/product/[id]/page.tsx` contents to
`components/product/ProductDetailsClient.tsx`, then apply these exact
structural changes:

```diff
 'use client';

-import { useEffect, useState, useRef, useCallback } from 'react';
-import { useParams } from 'next/navigation';
+import { useEffect, useState, useRef, useCallback } from 'react';
 import Link from 'next/link';
-import { api } from '@/lib/api/client';
-import { Product } from '@/lib/api/types';
+import type { Product } from '@/lib/data/products';
 import { useCart } from '@/lib/store/cart';
 import { useUI } from '@/lib/store/ui';
 import { formatUSD } from '@/lib/format';
 import { Reveal } from '@/components/Reveal';

-export default function ProductPage() {
-  const params = useParams();
-  const [product, setProduct] = useState<Product | null>(null);
+interface ProductDetailsClientProps {
+  product: Product;
+}
+
+export function ProductDetailsClient({
+  product,
+}: ProductDetailsClientProps) {
   const [selectedVariant, setSelectedVariant] = useState(() => {
     const index = product.variants.findIndex((entry) => entry.available);
     return Math.max(index, 0);
   });
```

Delete the old client-fetch effect:

```ts
useEffect(() => {
  if (params.id) {
    api.getProduct(params.id as string).then((nextProduct) => {
      setProduct(nextProduct);
      const firstAvailableIndex = nextProduct.variants.findIndex(
        (entry) => entry.available,
      );
      setSelectedVariant(Math.max(firstAvailableIndex, 0));
    });
  }
}, [params.id]);
```

Delete the loading-only return:

```ts
if (!product) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 text-center opacity-50">
      Loading...
    </div>
  );
}
```

Keep the remaining existing JSX and interaction logic unchanged for this task.

- [ ] **Step 5: Add the server route boundary**

Replace `app/product/[id]/page.tsx` with:

```tsx
import { notFound } from "next/navigation";
import { ProductDetailsClient } from "@/components/product/ProductDetailsClient";
import { getProductById } from "@/lib/data/catalog";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailsClient product={product} />;
}
```

- [ ] **Step 6: Run focused tests and type validation**

Run:

```powershell
npm test -- tests/api-products.test.ts tests/catalog-query.test.ts
npx tsc --noEmit
```

Expected: both test files pass and TypeScript exits with code 0.

- [ ] **Step 7: Record the intended checkpoint**

If Git later exists, the intended commit is:

```powershell
git add app/api/products/route.ts app/product/[id]/page.tsx components/product/ProductDetailsClient.tsx tests/api-products.test.ts
git commit -m "fix: return real 404s for unknown products"
```

Otherwise record that the checkpoint was completed without a commit.

## Task 2: Seven-Day Operational Commitments

**Files:**

- Modify: `tests/policies.test.ts`
- Modify: `tests/catalog.test.ts`
- Modify: `config/site.ts`
- Modify: `app/page.tsx`
- Modify: `app/shipping/page.tsx`
- Modify: `components/product/ProductDetailsClient.tsx`
- Modify: `scripts/rebuild-catalog.mjs`
- Regenerate: `lib/data/products.ts`
- Modify: `docs/POLICY-DEPLOYMENT-CHECKLIST.md`

- [ ] **Step 1: Change tests first**

In `tests/policies.test.ts`, change:

```ts
expect(siteConfig.policies.returnWindowDays).toBe(7);
```

Add this assertion to the catalog data-quality test in
`tests/catalog.test.ts`:

```ts
expect(
  products.every((product) => product.returnsInfo === "7-day returns."),
).toBe(true);
```

- [ ] **Step 2: Run the policy and catalog tests and verify they fail**

Run:

```powershell
npm test -- tests/policies.test.ts tests/catalog.test.ts
```

Expected: failures report the current value `30` and current
`"30-day returns."` product values.

- [ ] **Step 3: Change the shared policy configuration**

In `config/site.ts`:

```ts
policies: {
  returnWindowDays: 7,
  refundProcessingBusinessDays: 10,
  restockingFee: 0,
  revisionDate: "July 23, 2026",
},
```

- [ ] **Step 4: Make visible trust copy read from configuration**

In `app/page.tsx`, import `siteConfig` alongside the existing configuration
imports and define the return item as:

```ts
{
  icon: RotateCcw,
  title: `${siteConfig.policies.returnWindowDays}-Day Returns`,
  desc: "For eligible unused items",
},
```

In `components/product/ProductDetailsClient.tsx`, import `siteConfig` and
replace the hardcoded product trust line with:

```tsx
<span>
  {siteConfig.policies.returnWindowDays}-day returns for eligible unused items
</span>
```

- [ ] **Step 5: Change generated catalog sources and regenerate data**

In both active locations in `scripts/rebuild-catalog.mjs`, replace:

```js
returnsInfo: "30-day returns.",
```

with:

```js
returnsInfo: "7-day returns.",
```

Run:

```powershell
node scripts/rebuild-catalog.mjs
```

Expected output includes `"total": 130`, no duplicate IDs, no duplicate images,
and no invalid image URLs. The regenerated `lib/data/products.ts` contains
`"returnsInfo": "7-day returns."` for every product.

- [ ] **Step 6: Update the shipping commitment and current operational checklist**

In `app/shipping/page.tsx`, change the active phrase:

```tsx
ship within 7 days after the completed order is received.
```

In `docs/POLICY-DEPLOYMENT-CHECKLIST.md`, change the approved operational return
window from 30 days to 7 days.

- [ ] **Step 7: Verify no active 30-day promise remains**

Run:

```powershell
rg -ni "30[- ]?day|30 days" app components config lib scripts tests docs/POLICY-DEPLOYMENT-CHECKLIST.md
```

Expected: no matches. Historical files below `docs/superpowers/specs` and
`docs/superpowers/plans` are intentionally excluded from this command.

- [ ] **Step 8: Run the focused tests**

Run:

```powershell
npm test -- tests/policies.test.ts tests/catalog.test.ts
```

Expected: both files pass.

- [ ] **Step 9: Record the intended checkpoint**

If Git later exists:

```powershell
git add config/site.ts app/page.tsx app/shipping/page.tsx components/product/ProductDetailsClient.tsx scripts/rebuild-catalog.mjs lib/data/products.ts docs/POLICY-DEPLOYMENT-CHECKLIST.md tests/policies.test.ts tests/catalog.test.ts
git commit -m "fix: use a seven-day return and shipping window"
```

Otherwise record completion without a commit.

## Task 3: Mobile Navigation and Product Purchase Controls

**Files:**

- Modify: `tests/catalog-query.test.ts`
- Modify: `config/site.ts`
- Modify: `components/layout/Header.tsx`
- Modify: `components/product/ProductDetailsClient.tsx`

- [ ] **Step 1: Add a failing Reading-navigation assertion**

In `tests/catalog-query.test.ts`, import `navLinks` from `@/config/site` and add:

```ts
it("publishes the Reading category in primary navigation", () => {
  expect(navLinks).toContainEqual({
    label: "Reading",
    href: "/shop?cat=reading",
    mega: false,
  });
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run:

```powershell
npm test -- tests/catalog-query.test.ts
```

Expected: the new navigation assertion fails because Reading is absent.

- [ ] **Step 3: Add Reading to the shared navigation**

Insert after Puzzles in `config/site.ts`:

```ts
{ label: "Reading", href: "/shop?cat=reading", mega: false },
```

- [ ] **Step 4: Harden the mobile-menu lifecycle**

Add this effect inside `Header`:

```ts
useEffect(() => {
  if (!mobileOpen) return;

  const previousOverflow = document.body.style.overflow;
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setMobileOpen(false);
    }
  };

  document.body.style.overflow = "hidden";
  window.addEventListener("keydown", closeOnEscape);

  return () => {
    document.body.style.overflow = previousOverflow;
    window.removeEventListener("keydown", closeOnEscape);
  };
}, [mobileOpen]);
```

Update the menu button:

```tsx
<button
  type="button"
  aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
  aria-expanded={mobileOpen}
  aria-controls="mobile-navigation"
  className="lg:hidden text-[var(--text)]"
  onClick={() => setMobileOpen((value) => !value)}
>
```

Update the mobile navigation element:

```tsx
<nav id="mobile-navigation" className="flex flex-col p-4 gap-2">
```

Keep the existing link click handler that closes the menu.

- [ ] **Step 5: Observe the purchase controls instead of the full details column**

In `ProductDetailsClient`, replace `detailsRef` with:

```ts
const purchaseControlsRef = useRef<HTMLDivElement>(null);
```

Replace the sticky-bar observer effect with:

```ts
useEffect(() => {
  const target = purchaseControlsRef.current;
  if (!target) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      const hasScrolledPast =
        !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      setShowStickyBar(hasScrolledPast);
    },
    { threshold: 0 },
  );

  observer.observe(target);
  return () => observer.disconnect();
}, []);
```

Remove `ref={detailsRef}` from the whole details column and put
`ref={purchaseControlsRef}` on the existing quantity/add-to-cart wrapper:

```tsx
<div
  ref={purchaseControlsRef}
  className="mt-6 flex items-center gap-3"
>
```

- [ ] **Step 6: Make purchase controls touch-safe and descriptive**

Replace the primary quantity controls with:

```tsx
<button
  type="button"
  aria-label="Decrease quantity"
  onClick={() => setQty(Math.max(1, qty - 1))}
  className="flex h-11 w-11 items-center justify-center text-sm hover:opacity-70"
>
  -
</button>
<span
  className="min-w-[2rem] px-2 text-center text-sm font-medium"
  aria-live="polite"
>
  {qty}
</span>
<button
  type="button"
  aria-label="Increase quantity"
  onClick={() => setQty(qty + 1)}
  className="flex h-11 w-11 items-center justify-center text-sm hover:opacity-70"
>
  +
</button>
```

In the sticky add-to-cart handler, replace `qty: 1` with:

```ts
qty,
```

- [ ] **Step 7: Run focused automated checks**

Run:

```powershell
npm test -- tests/catalog-query.test.ts
npx tsc --noEmit
```

Expected: the test and type validation pass.

- [ ] **Step 8: Record the intended checkpoint**

If Git later exists:

```powershell
git add config/site.ts components/layout/Header.tsx components/product/ProductDetailsClient.tsx tests/catalog-query.test.ts
git commit -m "fix: improve mobile navigation and purchase controls"
```

Otherwise record completion without a commit.

## Task 4: Accessible Centered Cart Dialog

**Files:**

- Modify: `components/cart/CartDrawer.tsx`

- [ ] **Step 1: Add dialog state references and lifecycle handling**

Extend the React imports:

```ts
import { useEffect, useRef } from "react";
```

Inside `CartDrawer`, add:

```ts
const dialogRef = useRef<HTMLDivElement>(null);
const closeButtonRef = useRef<HTMLButtonElement>(null);
const previousFocusRef = useRef<HTMLElement | null>(null);

useEffect(() => {
  if (!open) return;

  previousFocusRef.current =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const focusTimer = window.requestAnimationFrame(() => {
    closeButtonRef.current?.focus();
  });

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setCart(false);
      return;
    }

    if (event.key !== "Tab" || !dialogRef.current) return;

    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );

    if (focusable.length === 0) {
      event.preventDefault();
      dialogRef.current.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  document.addEventListener("keydown", handleKeyDown);

  return () => {
    window.cancelAnimationFrame(focusTimer);
    document.removeEventListener("keydown", handleKeyDown);
    document.body.style.overflow = previousOverflow;
    previousFocusRef.current?.focus();
  };
}, [open, setCart]);
```

- [ ] **Step 2: Replace the drawer shell with a centered dialog shell**

Use this structure around the existing cart header, body, and footer:

```tsx
<div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
  <motion.div
    aria-hidden="true"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={() => setCart(false)}
    className="absolute inset-0 bg-black/70 backdrop-blur-sm"
  />
  <motion.div
    ref={dialogRef}
    role="dialog"
    aria-modal="true"
    aria-labelledby="cart-dialog-title"
    tabIndex={-1}
    initial={{ opacity: 0, y: 24, scale: 0.98 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 24, scale: 0.98 }}
    transition={{ type: "spring", damping: 25, stiffness: 300 }}
    className="relative z-[91] flex max-h-[min(85dvh,46rem)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] shadow-2xl"
  >
    {/* Keep the existing header, scrollable cart body, and footer here. */}
  </motion.div>
</div>
```

Set the existing title to:

```tsx
<h2
  id="cart-dialog-title"
  className="font-display text-2xl tracking-wider text-[var(--color-text-primary)]"
>
  YOUR CART ({count})
</h2>
```

Set the existing cart-item container to retain internal scrolling:

```tsx
<div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
```

- [ ] **Step 3: Add accessible control names**

Close button:

```tsx
<button
  ref={closeButtonRef}
  type="button"
  aria-label="Close cart"
  onClick={() => setCart(false)}
  className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
>
```

Quantity buttons:

```tsx
aria-label={`Decrease quantity for ${item.title}`}
aria-label={`Increase quantity for ${item.title}`}
```

Remove button:

```tsx
aria-label={`Remove ${item.title} from cart`}
```

Add `type="button"` to all non-link buttons in the dialog.

- [ ] **Step 4: Run type validation**

Run:

```powershell
npx tsc --noEmit
```

Expected: exit code 0.

- [ ] **Step 5: Record the intended checkpoint**

If Git later exists:

```powershell
git add components/cart/CartDrawer.tsx
git commit -m "fix: make cart an accessible centered dialog"
```

Otherwise record completion without a commit.

## Task 5: Patch Production Dependencies

**Files:**

- Modify: `package.json`
- Modify: `package-lock.json`

- [ ] **Step 1: Capture the existing audit result**

Run:

```powershell
npm audit --omit=dev
```

Expected before the upgrade: three findings total, including two high and one
moderate finding associated with Next.js, Sharp, and PostCSS.

- [ ] **Step 2: Install only the agreed patch**

Run:

```powershell
npm install --save-exact next@15.5.21
```

Expected: `package.json` contains `"next": "15.5.21"` and the lock file resolves
Next.js to 15.5.21 with patched transitive dependencies. Do not run
`npm audit fix --force`.

- [ ] **Step 3: Verify installed versions**

Run:

```powershell
npm ls next sharp postcss
```

Expected: Next.js 15.5.21, Sharp at least 0.35.0, and the Next.js PostCSS copy at
least 8.5.10.

- [ ] **Step 4: Verify the production audit**

Run:

```powershell
npm audit --omit=dev
```

Expected: zero moderate, high, or critical vulnerabilities.

- [ ] **Step 5: Record the intended checkpoint**

If Git later exists:

```powershell
git add package.json package-lock.json
git commit -m "chore: patch Next.js production dependencies"
```

Otherwise record completion without a commit.

## Task 6: Integrated Verification and Browser Regression

**Files:**

- Verify all changed files; no new source files are required.

- [ ] **Step 1: Run the complete automated suite**

Run:

```powershell
npm test
```

Expected: all test files pass with zero failed tests.

- [ ] **Step 2: Run fresh type and production build checks**

Run:

```powershell
npx tsc --noEmit
npm run build
```

Expected: both commands exit with code 0 and all routes compile.

- [ ] **Step 3: Start the production server on an unused audit port**

Run the built app on port 3013 in a persistent process:

```powershell
npm start -- -p 3013
```

Wait until the log reports that the server is ready.

- [ ] **Step 4: Verify product HTTP status codes**

Run:

```powershell
curl.exe --noproxy "*" -s -o NUL -w "%{http_code}" "http://127.0.0.1:3013/product/sticker-wow-activity-pad-set-dinosaur"
curl.exe --noproxy "*" -s -o NUL -w "%{http_code}" "http://127.0.0.1:3013/product/not-a-real-product"
curl.exe --noproxy "*" -s -o NUL -w "%{http_code}" "http://127.0.0.1:3013/api/products?id=not-a-real-product"
```

Expected output: `200`, `404`, `404`.

- [ ] **Step 5: Run the 390-by-844 mobile browser checklist**

Open the local production URL with a 390-by-844 viewport and verify through
normal input:

1. Open the navigation; confirm Reading is visible.
2. Press Escape; confirm the menu closes and background scroll is restored.
3. Open a product; confirm the sticky add bar is absent before the primary
   purchase controls are passed.
4. Set quantity to two, scroll past the primary purchase controls, use the
   sticky add button, and confirm the cart line quantity is two.
5. Confirm the cart is centered, fits inside the viewport, and scrolls
   internally when needed.
6. Tab through the cart controls; confirm focus wraps within the dialog.
7. Press Escape; confirm the cart closes and focus returns to the cart trigger.
8. Confirm the homepage and product trust copy display seven days.

Capture current-run screenshots of the mobile menu, product page before and
after sticky-bar activation, centered cart, and default invalid-product 404.

- [ ] **Step 6: Check browser console and horizontal fit**

For the checked states, verify:

```js
({
  consoleErrors: 0,
  horizontalOverflow:
    document.documentElement.scrollWidth >
    document.documentElement.clientWidth,
})
```

Expected: zero console errors and `horizontalOverflow: false`.

- [ ] **Step 7: Re-run the active 30-day scan and dependency audit**

Run:

```powershell
rg -ni "30[- ]?day|30 days" app components config lib scripts tests docs/POLICY-DEPLOYMENT-CHECKLIST.md
npm audit --omit=dev
```

Expected: no active 30-day matches and no moderate, high, or critical production
dependency findings.

- [ ] **Step 8: Stop only the audit-owned browser and server processes**

Resolve the exact browser session and port-3013 listener created by this plan,
then stop those explicit processes. Do not stop the user's existing port-3012
preview unless requested.

- [ ] **Step 9: Final scope check**

Confirm the completed diff contains no Shop pagination/performance work, product
copy cleanup, payment changes, contact data, custom 404 design, or unrelated
SEO changes.
