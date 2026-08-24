export const policyPages = [
  { label: "Shipping", href: "/shipping" },
  { label: "Returns & Refunds", href: "/returns" },
  { label: "Product Safety & Recalls", href: "/product-safety" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
] as const;

export const footerPolicyLinks = {
  support: [
    { label: "About Sprout", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    policyPages[0],
    policyPages[1],
    policyPages[2],
  ],
  legal: [policyPages[3], policyPages[4], policyPages[5]],
} as const;
