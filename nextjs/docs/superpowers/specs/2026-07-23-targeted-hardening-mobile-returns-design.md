# Site-005 Targeted Hardening Design

Date: July 23, 2026

## Objective

Resolve four tightly scoped concerns without changing the storefront's broader
design direction or addressing deferred work:

1. Return a real HTTP 404 for invalid product URLs.
2. Upgrade vulnerable production dependencies using the smallest safe patch.
3. Correct the audited mobile navigation, product purchase, and cart-dialog
   issues.
4. Replace every active 30-day storefront commitment with a 7-day commitment.

The shop catalog performance work, product-copy cleanup, broader SEO work,
payment integration, company details, and contact channels remain outside this
change.

## 1. Invalid Product URLs

### Architecture

`app/product/[id]/page.tsx` becomes a server route entry. It reads the product
from the existing catalog query layer. When the identifier is unknown, it calls
Next.js `notFound()` so the route returns the framework's concise default 404
page with an actual HTTP 404 status.

The current gallery, variant selection, quantity controls, cart integration,
zoom behavior, and mobile sticky purchase bar move into a dedicated client
component that receives a validated product as a prop. Valid product pages keep
their current appearance and behavior.

The product API returns HTTP 404 with a small JSON error body when an `id`
parameter does not match a product. It no longer returns HTTP 200 with
`{ "product": null }`.

### Error Handling

- Unknown product route: Next.js default 404.
- Unknown product API request: HTTP 404 JSON response.
- Valid product with no available variants: existing sold-out handling remains.
- No branded or custom 404 page is introduced.

## 2. Mobile Experience

### Navigation

- Add the missing Reading category through the shared navigation configuration.
- Associate the menu button with the mobile navigation using `aria-controls`.
- Support Escape to close.
- Lock background scrolling while the mobile menu is open.
- Close the menu after a navigation link is selected.

### Product Purchase Controls

- Observe the primary purchase-control region rather than the whole details
  column.
- Show the mobile sticky purchase bar only after the user has scrolled past the
  primary purchase controls. Do not show it merely because those controls are
  initially below the viewport.
- Use the selected variant and current quantity when adding from the sticky bar.
- Give quantity controls explicit accessible names and at least 44-by-44-pixel
  touch targets.

### Cart Dialog

- Replace the right-side full-screen drawer presentation with an adaptive
  centered dialog.
- Preserve mobile viewport margins and cap dialog height using dynamic viewport
  units so content scrolls inside the dialog instead of being clipped.
- Add dialog semantics, title association, Escape handling, focus containment,
  focus restoration, and background scroll locking.
- Add accessible names to close, decrement, increment, and remove controls.
- Retain the current cart data flow, totals, checkout destination, visual
  palette, and payment behavior.

## 3. Production Dependencies

- Upgrade Next.js from 15.5.20 to 15.5.21.
- Refresh the lock file so Next.js transitive Sharp and PostCSS versions resolve
  to patched releases.
- Do not upgrade to Next.js 16.
- Do not upgrade Framer Motion, Lucide, Tailwind Merge, TypeScript, or other
  packages to new major versions.
- Acceptance target for `npm audit --omit=dev`: zero high, moderate, and
  critical vulnerabilities.

## 4. Seven-Day Commitments

The shared return-window configuration becomes seven days. All active sources
that publish or regenerate the commitment must agree:

- homepage trust messaging;
- product-page trust messaging;
- returns policy;
- terms of service;
- every catalog product's `returnsInfo`;
- catalog rebuild scripts;
- deployment policy checklist;
- automated policy expectations.

The shipping policy's separate statement that an order will ship within 30 days
also becomes a seven-day operational commitment.

Historical design and implementation-plan documents remain unchanged as records
of prior decisions. Runtime code, product data, generation scripts, current
policy documentation, and tests must contain no active `30-day` or `30 days`
commitment after the change.

## 5. Testing and Acceptance

### Automated Checks

- Product API returns 200 for a known product.
- Product API returns 404 for an unknown product.
- Policy tests expect a seven-day return window.
- Existing cart, checkout, catalog, and policy tests remain green.
- TypeScript validation and the production build pass.
- Production dependency audit reports no moderate, high, or critical findings.

### Browser Checks

Use the local production build where status-code behavior matters and a
390-by-844 mobile viewport for interaction checks:

- a known product renders normally;
- `/product/not-a-real-product` returns HTTP 404 and shows the default concise
  404 without a loading hang or console exception;
- Reading appears in the mobile navigation;
- the navigation closes by link selection and Escape;
- the sticky purchase bar stays hidden before the main purchase controls and
  appears only after they have been passed;
- sticky add-to-cart respects current quantity and variant;
- the centered cart dialog is not clipped, contains keyboard focus, closes with
  Escape, and restores focus to its trigger;
- visible 30-day storefront claims are replaced with seven-day claims.

## Non-Goals

- Shop pagination or catalog-rendering performance.
- Product description, specification, material, or variant-title cleanup.
- Product metadata, structured data, sitemap, or other SEO work.
- Payment gateway, order persistence, transactional email, or fulfillment.
- Legal entity, address, support email, or returns-address insertion.
- A custom branded 404 page.
