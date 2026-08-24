import type { Metadata } from "next";
import {
  PolicyPage,
  PolicySection,
} from "@/components/policy/PolicyPage";

export const metadata: Metadata = {
  title: "Accessibility — Sprout",
  description:
    "Sprout’s approach to keyboard, screen-reader, zoom, contrast, and reduced-motion accessibility.",
};

export default function AccessibilityPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Accessibility"
      summary="Sprout’s goal is a storefront that people can browse, understand, and operate across different devices and assistive technologies."
      currentHref="/accessibility"
    >
      <PolicySection title="1. Our approach">
        <p>
          Accessibility is treated as an ongoing part of design, content, and
          engineering work. The storefront is reviewed as features, products,
          browsers, and assistive technologies change. This statement describes
          the approach and does not certify conformance to a particular
          technical standard.
        </p>
      </PolicySection>

      <PolicySection title="2. Storefront practices">
        <p>Work on the storefront includes attention to:</p>
        <ul>
          <li>semantic headings, landmarks, lists, labels, and links;</li>
          <li>keyboard operation and visible focus indicators;</li>
          <li>text alternatives for meaningful images;</li>
          <li>color contrast and information that does not rely on color alone;</li>
          <li>responsive layouts that support browser zoom and smaller screens;</li>
          <li>clear form instructions and identifiable validation messages; and</li>
          <li>reduced motion when a device requests reduced-motion preferences.</li>
        </ul>
      </PolicySection>

      <PolicySection title="3. Browsers and assistive technology">
        <p>
          For the most reliable experience, use a current browser and keep
          assistive technology updated when practical. Browser zoom, text
          scaling, high-contrast settings, voice control, and screen readers can
          vary by device and browser combination.
        </p>
      </PolicySection>

      <PolicySection title="4. Third-party content">
        <p>
          Some product imagery and linked resources are delivered or maintained
          by third parties. Sprout works to provide an accessible path through
          its own storefront but cannot directly control every external page or
          service.
        </p>
      </PolicySection>

      <PolicySection title="5. Accessibility requests">
        <p>
          An accessibility request should identify the page or product, the
          browser and device used, the assistive technology involved when
          relevant, and a short description of the barrier. Do not include
          passwords, payment credentials, or unnecessary sensitive information.
        </p>
        <p>
          When an accessible format or reasonable adjustment is required for an
          order-related interaction, include the order reference but not
          personal information about a child.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
