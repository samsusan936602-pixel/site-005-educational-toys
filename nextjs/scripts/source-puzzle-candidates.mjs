const stores = [
  "https://www.melissaanddoug.com/products.json?limit=250&page=1",
  "https://www.habausa.com/products.json?limit=250&page=1",
];

const puzzlePattern = /\b(puzzle|jigsaw|logic|brain|matching|maze|tangram)\b/i;
const existingSource = await import("../lib/data/products.ts");
const existingIds = new Set(
  existingSource.products.map((product) => product.id),
);

const candidates = [];

for (const endpoint of stores) {
  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}: ${response.status}`);
  }

  const payload = await response.json();
  for (const product of payload.products ?? []) {
    const images = (product.images ?? [])
      .map((image) => image.src)
      .filter((src) => new URL(src).hostname === "cdn.shopify.com");
    const variants = (product.variants ?? [])
      .filter((variant) => Number(variant.price) > 5)
      .map((variant) => ({
        id: String(variant.id),
        title: variant.title,
        price: Number(variant.price),
        available: Boolean(variant.available),
      }));

    if (
      puzzlePattern.test(product.title ?? "") &&
      images.length > 0 &&
      variants.some((variant) => variant.available) &&
      !existingIds.has(product.handle)
    ) {
      candidates.push({
        source: new URL(endpoint).hostname,
        id: product.handle,
        title: product.title,
        description: product.body_html ?? "",
        images,
        variants,
      });
    }
  }
}

console.log(JSON.stringify(candidates, null, 2));
