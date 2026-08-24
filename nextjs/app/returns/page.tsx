import type { Metadata } from "next";
import {
  PolicyPage,
  PolicySection,
} from "@/components/policy/PolicyPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Returns & Refunds — Sprout",
  description:
    "Eligibility, timing, shipping costs, refunds, exchanges, and damaged-item rules for Sprout returns.",
};

export default function ReturnsPage() {
  return (
    <PolicyPage
      eyebrow="Customer care"
      title="Returns & Refunds"
      summary={`Eligible unused items can be returned within ${siteConfig.policies.returnWindowDays} days of delivery. This page explains the complete process and the costs that may apply.`}
      currentHref="/returns"
    >
      <div className="policy-callout">
        <strong>At a glance:</strong> {siteConfig.policies.returnWindowDays}-day
        return window, no restocking fee on eligible returns, and approved
        refunds issued to the original payment method.
      </div>

      <PolicySection title="1. Return window">
        <p>
          A return request must be made within{" "}
          {siteConfig.policies.returnWindowDays} days after delivery. Keep the
          order reference and delivery record so the purchase and return window
          can be verified.
        </p>
      </PolicySection>

      <PolicySection title="2. Standard return eligibility">
        <p>For a standard change-of-mind return, the item must be:</p>
        <ul>
          <li>unused, unaltered, and free from customer-caused damage;</li>
          <li>
            complete with all parts, accessories, instructions, and supplied
            materials;
          </li>
          <li>in its original packaging when reasonably possible; and</li>
          <li>identifiable from the order reference and product details.</li>
        </ul>
        <p>
          Opening outer delivery packaging only to inspect the item does not by
          itself make an otherwise eligible item used.
        </p>
      </PolicySection>

      <PolicySection title="3. Items that are not eligible">
        <p>
          A standard change-of-mind return is not available for used, altered,
          incomplete, or customer-damaged items; personalized items; items
          clearly marked final sale before purchase; or opened consumable
          materials that cannot be safely resold. These exclusions do not apply
          when a non-waivable legal remedy is available for a defective,
          damaged, or misdescribed item.
        </p>
      </PolicySection>

      <PolicySection title="4. Starting a return">
        <p>
          Do not send a return to an address found on product packaging or an
          unrelated website. A return authorization and the designated return
          destination must be issued before the item is shipped.
        </p>
        <p>
          Start a return by emailing{" "}
          <a href={`mailto:${siteConfig.business.supportEmail}`}>
            {siteConfig.business.supportEmail}
          </a>
          .
        </p>
        <p>A return request should include:</p>
        <ul>
          <li>the order reference and purchaser email address;</li>
          <li>the product, selected option, quantity, and delivery date;</li>
          <li>the reason for return; and</li>
          <li>
            clear photos of the item, shipping label, and packaging when the
            delivery was damaged or incorrect.
          </li>
        </ul>
        <p>
          Remove unrelated personal information from photographs and never
          include payment credentials.
        </p>
      </PolicySection>

      <PolicySection title="5. Return shipping and original delivery charges">
        <p>
          For an eligible change-of-mind return, the customer is responsible
          for return shipping and the original standard delivery charge is not
          refundable. Use a trackable service and retain the receipt until the
          return is completed.
        </p>
        <p>
          When an item arrives damaged, defective, or different from what was
          ordered, reasonable authorized return shipping is covered and the
          applicable original delivery charge is refunded. Do not purchase
          return postage for that type of claim until instructions are issued.
        </p>
        <p>
          The restocking fee for an eligible return is{" "}
          {siteConfig.policies.restockingFee === 0
            ? "none"
            : `${siteConfig.policies.restockingFee}%`}
          .
        </p>
      </PolicySection>

      <PolicySection title="6. Inspection and refunds">
        <p>
          A returned item is inspected for identity, timing, condition, and
          completeness. After a return is approved, the refund is issued to the
          original payment method within{" "}
          {siteConfig.policies.refundProcessingBusinessDays} business days.
          Banks and payment providers may need additional time to post the
          credit.
        </p>
        <p>
          If an item does not meet the stated conditions, the refund can be
          reduced or declined to the extent permitted by law. The reason will
          be provided with the assessment.
        </p>
      </PolicySection>

      <PolicySection title="7. Exchanges">
        <p>
          Direct exchanges are not guaranteed. The clearest way to obtain a
          different product or option is to complete an eligible return and
          place a separate order, subject to current price and availability.
        </p>
      </PolicySection>

      <PolicySection title="8. Order changes and cancellations">
        <p>
          Order changes and cancellations are not guaranteed after submission.
          If an order has already entered fulfillment or shipped, the eligible
          item must follow this return process. If an order is canceled before
          shipment, amounts collected for the canceled items and their
          associated shipping charges are refunded.
        </p>
      </PolicySection>

      <PolicySection title="9. Consumer rights">
        <p>
          This policy is in addition to rights and remedies that cannot be
          excluded under applicable consumer law. Where those rights provide a
          more favorable remedy, they take priority over the standard
          change-of-mind rules above.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
