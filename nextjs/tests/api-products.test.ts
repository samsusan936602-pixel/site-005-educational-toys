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
