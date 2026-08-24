# Site-005 Sprout Hardening Design

Date: 2026-07-23
Status: Approved design, pending implementation plan

## 1. Objective

Raise Sprout from a visual ecommerce prototype to a reliable pre-deployment storefront while preserving its existing Soft Structuralism identity, eight-section homepage order, Outfit and JetBrains Mono typography, Olive + Brick + Paper palette, and layout differentiation from Site-004.

The work covers:

- product integrity and category quality;
- a replaceable simulated checkout layer;
- cart, product, shop, and checkout behavior;
- SEO and server rendering;
- accessibility and responsive interaction;
- image and bundle performance;
- trust, policy, and contact copy;
- build, lint, data, and regression verification.

The work does not activate a real payment gateway, persist real orders, send transactional email, or publish unverified company details. A real payment processor and verified company information remain deployment gates.

## 2. Delivery Strategy

Implementation is split into three independently verifiable batches.

### Batch 1: Transaction and data integrity

- enforce variant availability;
- persist cart state;
- implement validated simulated checkout;
- clean high-risk claims;
- reclassify products;
- source additional real puzzle products;
- restore accurate category counts.

### Batch 2: SEO, rendering, and accessibility

- move product and shop reads behind a shared server data layer;
- add real product HTML, metadata, JSON-LD, and 404 behavior;
- replace static sitemap and robots files with metadata routes;
- add pagination and URL-driven sorting;
- migrate images to `next/image`;
- repair labels, focus behavior, contrast, reduced motion, and keyboard access.

### Batch 3: Visual and component completion

- implement the floating capsule header without announcement overlap;
- stabilize the asymmetric featured layout;
- separate product-card navigation and quick-add controls;
- convert the cart to a centered accessible dialog;
- clean review, trust, cookie, toast, footer, and policy presentation;
- remove dead links and inactive forms while retaining payment brand marks.

Each batch must pass its own focused tests plus the complete build gate before the next batch starts.

## 3. Product Data Design

### 3.1 Source policy

- Products remain sourced only from `melissaanddoug.com` and `habausa.com`.
- Every product must originate from a real Shopify product entry.
- Every image must remain on `cdn.shopify.com`.
- A product may use only images from its own Shopify entry.
- Duplicate product IDs, handles, and image URLs are prohibited.
- Products without images, valid prices, or variants are rejected.

### 3.2 Category policy

The six existing category slugs remain stable:

- `stem`
- `building`
- `arts`
- `puzzles`
- `reading`
- `sensory`

Classification is based on product function and title rather than filling quotas. Dolls, role-play food, costumes, board games, toothbrushes, stickers, and puzzles cannot be assigned to unrelated categories solely to reach a count.

The current 110 products are re-audited. Ten additional real puzzle products are sourced. Misclassified items are reassigned or replaced, and further products from the two approved sources may be added when required to keep every category at or above 20 accurately matched products. The final catalog therefore contains at least 120 products, not necessarily exactly 120.

### 3.3 Availability behavior

- Products with no available variants remain visible only when a sold-out state is useful.
- Sold-out products cannot be quick-added or added from the product page.
- A product with mixed availability defaults to its first available variant.
- Disabled variants remain visible and clearly marked unavailable.
- Server checkout validation rejects unavailable products or variants even if a stale client attempts to submit them.

### 3.4 Catalog claims

Product-specific source facts may remain when present in the original product description, including FSC certification for the exact product. Product-specific facts must not be generalized into brand-wide claims.

HTML entities in source descriptions are decoded before display. Truncated descriptions end at valid word boundaries.

## 4. Checkout and Cart Architecture

### 4.1 Gateway boundary

Checkout uses an internal payment gateway interface. The initial implementation uses a simulated adapter. The UI does not expose implementation terms such as test, mock, preview, or pending launch.

The adapter accepts only validated catalog identifiers and quantities. It returns a normal Sprout order reference without a mock prefix. It does not accept or store card numbers, bank details, or payment tokens.

The adapter boundary must be replaceable by a real processor without changing cart state, checkout form structure, order summary calculations, or confirmation routing.

### 4.2 Server validation

The checkout API receives:

- product ID;
- variant ID;
- quantity;
- customer contact fields;
- shipping address fields.

The server reloads products from the catalog and verifies:

- product existence;
- variant existence;
- variant availability;
- quantity bounds;
- server-owned unit price;
- subtotal and shipping calculation.

Client-submitted prices and totals are ignored. Invalid carts return field-safe errors and do not generate an order reference.

The simulated adapter does not persist submitted personal data and does not write it to logs.

### 4.3 Checkout flow

The checkout screen contains:

- labeled contact fields;
- labeled shipping fields with browser autofill metadata;
- cart summary;
- subtotal;
- threshold-based shipping;
- final order total;
- validation errors;
- a single order submission action;
- a submission state that prevents duplicate requests.

Successful submission routes to an order confirmation page containing the generated order reference and non-payment order summary. It does not claim that money was charged, payment was authorized, or settlement succeeded.

### 4.4 Cart behavior

- Zustand cart state persists to local storage.
- Hydration is explicit so server and client output do not mismatch.
- Quantity changes enforce a positive integer range.
- Removing the final item restores the empty state.
- The centered cart dialog supports focus trapping, Escape close, overlay close, focus restoration, and background scroll lock.

## 5. Trust, Review, Company, and Policy Content

### 5.1 Remove

- fabricated Verified Buyer testimonials;
- fabricated aggregate review counts;
- claims that every product is educator-approved, classroom-tested, Montessori-aligned, FSC-certified, safe for mouths, or universally non-toxic;
- PCI, payment authorization, transaction security, and accepted-payment legal claims before a real processor exists;
- placeholder company name, street address, telephone number, and email address;
- contradictory seven-day return copy;
- changing current-date values presented as policy revision dates.

### 5.2 Retain or soften

- concrete product facts from approved source data;
- service policies the storefront implements, including the 30-day return window and free-shipping threshold;
- brand language about hands-on learning, open-ended play, curiosity, creativity, and durable use when phrased without certification or universal guarantees;
- payment brand marks in the footer.

### 5.3 Footer payment marks

The footer retains six accessible SVG brand marks:

- Visa
- Mastercard
- American Express
- Discover
- PayPal
- Apple Pay

The marks have accessible names, correct brand colors, consistent dimensions, and no adjacent copy about testing, preview, future availability, or pending launch. Legal pages do not state that these methods are currently accepted.

### 5.4 Reviews section

The homepage does not show fictional customer quotations. Until real review records exist, the section keeps its single-panel visual structure but uses a rotating set of factual shopping assurances or product-selection principles. It does not present those statements as customer speech.

## 6. Data and Rendering Architecture

### 6.1 Shared catalog module

A server-safe catalog module owns:

- listing products;
- finding a product by ID;
- filtering by category;
- sorting by featured order or price;
- selecting only available inventory;
- category counts;
- paginated results;
- checkout item validation.

API routes and Server Components use this module. Client components receive only the fields needed for the current view.

### 6.2 Shop

- Category, sort, and page are URL parameters.
- Supported sort values are normalized in one place.
- Invalid category or page values fall back safely.
- The page uses server filtering and pagination.
- Footer Featured links resolve to the supported featured sort.
- Empty categories show a useful recovery action.
- The initial response does not serialize the entire catalog.

### 6.3 Product page

- The route is a Server Component.
- Product content is present in initial HTML.
- Unknown IDs call `notFound()` and return HTTP 404.
- Each product produces unique title, description, canonical URL, Open Graph data, and Product JSON-LD. `aggregateRating` is omitted until verified rating data exists.
- Client islands own only gallery, variant, quantity, and cart interactions.

### 6.4 Categories API

`/api/categories` reads the shared catalog and returns the six configured categories with accurate counts. It does not access a separate JSON file.

## 7. SEO Design

- `metadataBase` uses `siteConfig.url`.
- `app/sitemap.ts` generates homepage, shop, about, policies, and all product URLs.
- `app/robots.ts` points to the generated sitemap.
- Static `public/sitemap.xml` and `public/robots.txt` are removed after metadata routes are verified.
- Product canonical URLs use stable product IDs.
- Product pages include price, currency, availability, images, and brand in JSON-LD.
- Invalid product URLs return a real 404 and are excluded from the sitemap.
- No placeholder domain appears in generated output.

## 8. Image and Performance Design

- `next/image` replaces product, hero, category, story, guide, cart, and checkout images.
- `next.config.ts` uses explicit remote patterns for Shopify CDN and approved editorial-image hosts.
- Global `unoptimized: true` is removed.
- Hero imagery uses priority and a correct responsive `sizes` value.
- Non-critical images use lazy loading.
- Product imagery reserves dimensions to avoid layout shift.
- Shop pagination limits rendered product cards and Motion instances.
- Home and product server rendering reduce loading-only client shells.
- Continuous pointer effects do not use React state.

## 9. Accessibility Design

- Every form field has a persistent label and associated error text.
- Carousel controls, category arrows, menu, cart, gallery thumbnails, quantity controls, and remove buttons have accessible names.
- Product links do not contain nested buttons.
- The cart follows dialog semantics and keyboard behavior.
- Mobile menu focus and page scroll are managed while open.
- Focus-visible styling remains consistent across all controls.
- Text tokens meet WCAG AA for their actual font size and background.
- Motion components use `useReducedMotion()` or static fallbacks.
- State changes such as cart additions, validation errors, and order submission are announced appropriately.

## 10. Visual System Design

The existing brand system remains:

- Outfit and JetBrains Mono through `next/font/google`;
- Paper `#FAF9F7`;
- Olive `#6B7C5C`;
- Brick `#C25B3F`;
- Ink `#1F1F1F`;
- mixed-radius Soft Structuralism;
- eight homepage sections in the existing order.

Refinements:

- header becomes the declared floating capsule and does not overlap the announcement;
- featured products use a stable responsive one-large, three-small composition;
- Double-Bezel is reserved for key interactive containers and featured emphasis;
- product cards use a consistent height model;
- the cart becomes a centered modal;
- Cookie Banner, Toast, and sticky mobile purchase UI use defined surface classes and tokens;
- undefined color variables and unused compatibility classes are removed or defined;
- motion is limited to hierarchy, state transitions, and action feedback.

## 11. Dead-End Removal

- Guide cards do not all route to About. Until article routes exist, they become non-link editorial cards or are given real destinations.
- Footer sort links use supported URL parameters.
- Contact navigation and contact forms are removed until verified contact information and a delivery mechanism exist.
- Newsletter signup is omitted until a real subscription destination exists.
- Product-card fallback placeholder imagery is removed because invalid catalog products are rejected upstream.

## 12. Verification Strategy

### 12.1 Automated checks

- catalog category minimums;
- unique product IDs and slugs;
- unique Shopify image URLs;
- image presence and hostname;
- positive prices;
- valid variants;
- unavailable-item rejection;
- server-owned total calculation;
- shipping threshold calculation;
- simulated checkout success and validation failure;
- category API counts;
- sitemap domain and product coverage;
- product 404 behavior;
- lint;
- TypeScript;
- production build.

### 12.2 Interaction checks

- add available product from card;
- reject unavailable product;
- choose an available variant;
- persist cart across reload;
- adjust and remove quantities;
- open and close centered cart with keyboard;
- filter, sort, and paginate Shop through URLs;
- submit valid checkout;
- show labeled validation errors for invalid checkout;
- render order confirmation without payment-success claims;
- navigate mobile menu and carousel controls by keyboard.

### 12.3 Data acceptance

Before completion:

- every category has at least 20 accurately matched products;
- no catalog image is duplicated;
- no catalog product lacks an image;
- all product images use Shopify CDN;
- a first-image availability check covers every product;
- a wider sample checks secondary images and product-title correspondence.

## 13. Deployment Gates

The site must not be treated as publicly launchable until all of the following are supplied and integrated:

- verified company name and legal entity details;
- verified mailing address, telephone number, and support email;
- approved payment processor and merchant account;
- production gateway credentials stored outside source control;
- webhook verification and durable order persistence;
- transactional email delivery;
- final legal review of policies;
- final browser and accessibility verification.

These gates are recorded in internal documentation and do not appear as user-facing launch or testing copy.

## 14. Acceptance Criteria

The implementation is accepted when:

1. all six categories have at least 20 accurately matched real products;
2. unavailable variants cannot be purchased;
3. cart state persists and hydrates safely;
4. checkout validates against server catalog data and produces a non-payment order reference;
5. no fabricated reviews, aggregate counts, certifications, or company contact details remain;
6. footer payment SVG marks remain;
7. Shop is URL-driven, paginated, and server-filtered;
8. product pages render real initial HTML, metadata, JSON-LD, and 404s;
9. categories API, sitemap, and robots use live catalog and site configuration;
10. all visible images use the optimized image component;
11. critical controls are keyboard and screen-reader operable;
12. lint, type checking, catalog checks, focused tests, and production build pass;
13. the homepage retains its approved brand, section order, and Site-004 differentiation.
