import type { Metadata } from "next";
import {
  PolicyPage,
  PolicySection,
} from "@/components/policy/PolicyPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy — Sprout",
  description:
    "How Sprout handles storefront, cart, checkout, device, and delivery information.",
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Privacy Policy"
      summary="This policy explains what information the Sprout storefront handles, why it is used, where routine disclosures can occur, and the choices available to visitors."
      currentHref="/privacy"
    >
      <PolicySection title="1. Scope and adult audience">
        <p>
          This policy applies to information handled through the Sprout
          storefront, including browsing, cart, checkout, and order-related
          interactions. Checkout is intended for adults. Sprout does not ask
          children to submit personal information or place orders.
        </p>
      </PolicySection>

      <PolicySection title="2. Information you provide">
        <p>
          Checkout may collect a name, email address, delivery address, and the
          products and quantities in an order. If you report a delivery,
          return, or product-safety issue, the report may also include an order
          reference, photographs, product identifiers, and the details you
          choose to provide.
        </p>
        <p>
          Do not submit information about a child when adult contact and
          delivery details are sufficient.
        </p>
      </PolicySection>

      <PolicySection title="3. Device information and browser storage">
        <p>
          Like most websites, requests can include technical information such
          as an IP address, browser type, device type, requested page, referral
          information, and request time. Hosting and security infrastructure
          may process this information in routine server logs.
        </p>
        <p>
          Cart contents are stored in local browser storage. A limited order
          summary may be stored in session storage so the confirmation page can
          display the order reference, item count, and totals in the same
          browser session. Clearing site data can remove this information.
        </p>
      </PolicySection>

      <PolicySection title="4. How information is used">
        <p>Information may be used to:</p>
        <ul>
          <li>display and preserve a cart on the visitor&apos;s device;</li>
          <li>validate delivery details, product availability, and totals;</li>
          <li>prepare, fulfill, and support an order;</li>
          <li>detect malformed, abusive, or security-threatening requests;</li>
          <li>handle returns, delivery issues, and product-safety reports; and</li>
          <li>meet recordkeeping and legal obligations that apply to a transaction.</li>
        </ul>
      </PolicySection>

      <PolicySection title="5. Service providers and routine disclosures">
        <p>
          Information may be processed by infrastructure providers that host,
          secure, or deliver the storefront and by operational providers needed
          to complete a transaction, delivery, return, or legal request. Each
          provider may process data under its own terms and privacy notice.
        </p>
        <p>
          Product imagery is delivered from Shopify&apos;s content delivery
          network, and editorial imagery may be delivered from Unsplash. When a
          browser requests those files, the image host can receive standard
          request information such as the IP address, browser details, referring
          page, and request time.
        </p>
        <p>
          Sprout does not use checkout information for the sale of personal
          information or for cross-context behavioral advertising. Information
          may still be disclosed when required by law, to protect people or the
          storefront, or as part of a lawful business transfer.
        </p>
      </PolicySection>

      <PolicySection title="6. Retention">
        <p>
          Information is retained only for as long as reasonably needed for the
          purpose for which it was handled, including transaction support,
          security, recordkeeping, dispute resolution, and applicable legal
          obligations. Browser-stored cart and session data remain subject to
          the visitor&apos;s browser settings and controls.
        </p>
      </PolicySection>

      <PolicySection title="7. Security">
        <p>
          Reasonable administrative and technical safeguards are used to reduce
          the risk of unauthorized access, loss, alteration, or misuse. No
          online system or transmission method can be guaranteed completely
          secure, so only information necessary for the interaction should be
          submitted.
        </p>
      </PolicySection>

      <PolicySection title="8. Your choices and privacy rights">
        <p>
          Browser controls can clear local storage, session storage, and other
          site data. Depending on location and applicable law, a person may also
          have rights to request access, correction, deletion, or a copy of
          certain personal information, subject to identity verification and
          legal exceptions.
        </p>
        <p>
          A privacy request should identify the relevant email address and
          order reference without including payment credentials or unnecessary
          information about a child.
        </p>
      </PolicySection>

      <PolicySection title="9. Contact and privacy requests">
        <p>
          Privacy questions and rights requests can be sent to{" "}
          <a href={`mailto:${siteConfig.business.supportEmail}`}>
            {siteConfig.business.supportEmail}
          </a>
          . Requests should identify the relevant email address and order
          reference without including payment credentials or unnecessary
          information about a child.
        </p>
        <p>
          The storefront is operated by {siteConfig.business.legalName}. Our
          business mailing address is{" "}
          {siteConfig.business.mailingAddress.street},{" "}
          {siteConfig.business.mailingAddress.city},{" "}
          {siteConfig.business.mailingAddress.state}{" "}
          {siteConfig.business.mailingAddress.postalCode},{" "}
          {siteConfig.business.mailingAddress.country}.
        </p>
      </PolicySection>

      <PolicySection title="10. Children’s privacy">
        <p>
          The products are designed for families, but the storefront and
          checkout are directed to adult purchasers and are not designed to
          collect personal information from children under 13. If a child has
          submitted personal information, an adult should request its review
          and deletion.
        </p>
      </PolicySection>

      <PolicySection title="11. Changes to this policy">
        <p>
          Material revisions will be reflected on this page, and the date at
          the top will be updated. The version shown when an order is placed
          governs that transaction unless applicable law requires otherwise.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
