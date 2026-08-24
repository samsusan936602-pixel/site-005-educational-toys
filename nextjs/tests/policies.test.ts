import { describe, expect, it } from "vitest";
import { footerPolicyLinks, policyPages } from "@/config/policies";
import { siteConfig } from "@/config/site";

describe("policy navigation", () => {
  it("publishes every customer-facing policy route", () => {
    expect(policyPages.map((page) => page.href)).toEqual(
      expect.arrayContaining([
        "/shipping",
        "/returns",
        "/product-safety",
        "/privacy",
        "/terms",
        "/accessibility",
      ]),
    );
  });

  it("uses unique policy routes and sends Shipping to its dedicated page", () => {
    const routes = policyPages.map((page) => page.href);
    expect(new Set(routes).size).toBe(routes.length);
    expect(footerPolicyLinks.support).toContainEqual({
      label: "Shipping",
      href: "/shipping",
    });
  });

  it("keeps operational return promises explicit and configurable", () => {
    expect(siteConfig.policies.returnWindowDays).toBe(7);
    expect(siteConfig.policies.refundProcessingBusinessDays).toBeGreaterThan(0);
    expect(siteConfig.policies.restockingFee).toBe(0);
  });
});
