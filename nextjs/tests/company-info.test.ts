import { describe, expect, it } from "vitest";
import { footerPolicyLinks } from "@/config/policies";
import { siteConfig } from "@/config/site";

describe("public company contact information", () => {
  it("uses the supplied domain and business support details", () => {
    expect(siteConfig.url).toBe("https://vinhtrade.com");
    expect(siteConfig.business).toMatchObject({
      legalName: "VINH TRADE LLC",
      supportEmail: "support@vinhtrade.com",
      mailingAddress: {
        street: "406 South Jordan Pkwy Suite 338",
        city: "South Jordan",
        state: "UT",
        postalCode: "84095",
        country: "United States",
      },
    });
  });

  it("exposes a dedicated contact route from the support footer", () => {
    expect(footerPolicyLinks.support).toContainEqual({
      label: "Contact Us",
      href: "/contact",
    });
  });
});
