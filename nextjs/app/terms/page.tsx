import type { Metadata } from "next";
import Link from "next/link";
import {
  PolicyPage,
  PolicySection,
} from "@/components/policy/PolicyPage";
import { siteConfig } from "@/config/site";
import { formatUSD } from "@/lib/format";

export const metadata: Metadata = {
  title: "Terms of Service — Sprout",
  description:
    "Terms governing use of the Sprout storefront and customer orders.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Terms of Service"
      summary="These terms govern access to the Sprout storefront and orders submitted through it. Non-waivable consumer rights continue to apply."
      currentHref="/terms"
    >
      <PolicySection title="1. Agreement and adult purchasers">
        <p>
          By accessing the storefront or submitting an order, you agree to
          these terms and the policies linked from them. Checkout is intended
          for people who are at least 18 years old and able to enter into a
          purchase agreement. If you do not agree, do not submit an order.
        </p>
      </PolicySection>

      <PolicySection title="2. Lawful use">
        <p>
          You may use the storefront only for lawful personal shopping. You
          must not interfere with its operation, probe or bypass security,
          submit false information, introduce malicious code, scrape the site
          in a way that disrupts service, impersonate another person, or use
          storefront content to infringe the rights of others.
        </p>
      </PolicySection>

      <PolicySection title="3. Product information and safety">
        <p>
          Product descriptions, age guidance, images, dimensions, colors, and
          availability can change or contain errors. Screen settings can also
          affect how colors appear. Packaging, labels, warnings, and
          manufacturer instructions supplied with a product take priority over
          general storefront copy.
        </p>
        <p>
          Adults are responsible for selecting age-appropriate products,
          reviewing warnings, supervising play where required, and stopping use
          of damaged or recalled items. See{" "}
          <Link href="/product-safety">Product Safety &amp; Recalls</Link>.
        </p>
      </PolicySection>

      <PolicySection title="4. Prices, availability, and errors">
        <p>
          Prices are displayed in U.S. dollars. Current catalog price,
          availability, selected option, and quantity are validated when an
          order is submitted. A listing error does not require an order to be
          fulfilled at an incorrect price. If a material error affects an
          order, it may be corrected or the affected order may be canceled and
          any amount collected for it refunded.
        </p>
      </PolicySection>

      <PolicySection title="5. Orders and acceptance">
        <p>
          A confirmation records receipt of the order details. An order may be
          limited, declined, or canceled for product unavailability, invalid
          delivery information, suspected misuse, pricing or catalog error, or
          another lawful reason. Quantity limits may be applied to protect
          product availability and storefront operations.
        </p>
        <p>
          Review the delivery address and order details before submission.
          Changes or cancellations are not guaranteed after an order has
          entered fulfillment.
        </p>
      </PolicySection>

      <PolicySection title="6. Shipping and delivery">
        <p>
          Standard shipping is {formatUSD(siteConfig.shipping.standardRate)}.
          A validated merchandise subtotal of{" "}
          {formatUSD(siteConfig.shipping.freeThreshold)} or more receives free
          standard shipping. Delivery is currently limited to supported
          addresses in the {siteConfig.shipping.destinationName}.
        </p>
        <p>
          Shipping timeframes, delays, split shipments, address issues, and
          delivery claims are governed by the{" "}
          <Link href="/shipping">Shipping Policy</Link>.
        </p>
      </PolicySection>

      <PolicySection title="7. Returns and refunds">
        <p>
          Eligible unused items can be returned within{" "}
          {siteConfig.policies.returnWindowDays} days of delivery, subject to
          the item condition, exclusions, and authorization requirements in the{" "}
          <Link href="/returns">Returns &amp; Refunds Policy</Link>. Nothing in
          that policy limits a remedy that cannot lawfully be excluded.
        </p>
      </PolicySection>

      <PolicySection title="8. Intellectual property and brand content">
        <p>
          The Sprout name, storefront layout, and original editorial content
          are protected by applicable intellectual-property laws. Product
          names, trademarks, and product imagery remain associated with their
          respective owners. No ownership rights are transferred by displaying
          or purchasing a product.
        </p>
      </PolicySection>

      <PolicySection title="9. Third-party services and links">
        <p>
          The storefront can rely on or link to services operated by others,
          including image delivery, hosting, shipping, and manufacturer
          resources. Sprout does not control third-party sites and is not
          responsible for their independent content, availability, security, or
          privacy practices. Third-party terms may apply when those services are
          used.
        </p>
      </PolicySection>

      <PolicySection title="10. Storefront availability and disclaimers">
        <p>
          The storefront is provided on an “as available” basis. To the fullest
          extent permitted by law, no guarantee is made that access will be
          uninterrupted, error-free, or free from every harmful component. Any
          product warranty supplied by a manufacturer is subject to that
          warranty&apos;s own terms.
        </p>
        <p>
          These terms do not exclude warranties, remedies, or liabilities that
          applicable consumer law does not permit a business to exclude.
        </p>
      </PolicySection>

      <PolicySection title="11. Limitation of liability">
        <p>
          To the fullest extent permitted by law, Sprout is not liable for
          indirect, incidental, special, or consequential loss arising from
          use of the storefront. Nothing in these terms limits liability for
          fraud, willful misconduct, personal injury caused by negligence, or
          any other liability that cannot lawfully be limited.
        </p>
      </PolicySection>

      <PolicySection title="12. Company information and contact">
        <p>
          The Sprout storefront is operated by {siteConfig.business.legalName}.
          Customer support, order questions, returns, and other notices can be
          sent to{" "}
          <a href={`mailto:${siteConfig.business.supportEmail}`}>
            {siteConfig.business.supportEmail}
          </a>
          .
        </p>
        <p>
          Business mailing address: {siteConfig.business.mailingAddress.street},{" "}
          {siteConfig.business.mailingAddress.city},{" "}
          {siteConfig.business.mailingAddress.state}{" "}
          {siteConfig.business.mailingAddress.postalCode},{" "}
          {siteConfig.business.mailingAddress.country}.
        </p>
      </PolicySection>

      <PolicySection title="13. Severability and changes">
        <p>
          If a provision is found unenforceable, the remaining provisions
          continue in effect to the extent permitted by law. Revised terms apply
          prospectively from the date displayed at the top of this page and do
          not reduce rights already attached to an accepted order.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
