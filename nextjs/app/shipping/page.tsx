import type { Metadata } from "next";
import Link from "next/link";
import {
  PolicyPage,
  PolicySection,
} from "@/components/policy/PolicyPage";
import { siteConfig } from "@/config/site";
import { formatUSD } from "@/lib/format";

export const metadata: Metadata = {
  title: "Shipping Policy — Sprout",
  description:
    "Sprout shipping destinations, rates, timing, delays, address changes, and delivery-issue guidance.",
};

export default function ShippingPage() {
  return (
    <PolicyPage
      eyebrow="Customer care"
      title="Shipping Policy"
      summary="Clear shipping rates, destination limits, timing rules, and the steps that apply when an order is delayed or a delivery arrives with a problem."
      currentHref="/shipping"
    >
      <div className="policy-callout">
        <strong>Standard shipping:</strong>{" "}
        {formatUSD(siteConfig.shipping.standardRate)}, or free when the
        validated merchandise subtotal reaches{" "}
        {formatUSD(siteConfig.shipping.freeThreshold)}.
      </div>

      <PolicySection title="1. Delivery destinations">
        <p>
          Orders are currently accepted for supported delivery addresses in the{" "}
          {siteConfig.shipping.destinationName}. The checkout form validates the
          destination country before an order can be submitted.
        </p>
      </PolicySection>

      <PolicySection title="2. Shipping rates">
        <p>
          Standard shipping is {formatUSD(siteConfig.shipping.standardRate)}.
          Standard shipping is free when the server-validated merchandise
          subtotal is {formatUSD(siteConfig.shipping.freeThreshold)} or more.
          The threshold is calculated before shipping and excludes amounts that
          do not form part of the merchandise subtotal.
        </p>
        <p>
          The shipping amount is shown in the order summary before submission
          and is recalculated from the current catalog price rather than trusted
          from browser cart data.
        </p>
      </PolicySection>

      <PolicySection title="3. Shipment timing">
        <p>
          An order ships within the timeframe stated at checkout or in its order
          communication. If no shorter shipping timeframe is stated, it will
          ship within 7 days after the completed order is received.
        </p>
        <p>
          Carrier transit estimates begin after shipment and can be affected by
          weather, holidays, service interruptions, or destination conditions.
          An estimate is not a guaranteed delivery date unless it is expressly
          identified as guaranteed.
        </p>
      </PolicySection>

      <PolicySection title="4. Delays and unavailable items">
        <p>
          If an order cannot ship within the applicable timeframe, the
          purchaser will be offered the choice to agree to a revised date or
          cancel the affected order for a prompt refund. A canceled,
          wholly-unshipped order is refunded in full, including its shipping
          charge.
        </p>
      </PolicySection>

      <PolicySection title="5. Split shipments">
        <p>
          Products from one order may ship separately. A split shipment does
          not add another standard shipping charge to the confirmed order. Each
          shipment can have its own carrier status and delivery date.
        </p>
      </PolicySection>

      <PolicySection title="6. Address accuracy and changes">
        <p>
          Review the recipient name, apartment or unit, street, city, state,
          and postal code before submission. Address changes are not guaranteed
          after an order enters fulfillment. Carrier rerouting or return fees
          caused by an incorrect address may be deducted from a refund to the
          extent permitted by law.
        </p>
      </PolicySection>

      <PolicySection title="7. Damaged, missing, or incorrect deliveries">
        <p>
          Inspect the delivery promptly. Keep the item, all packaging, the
          shipping label, and the order reference. Photographs of the outer
          package, label, affected product, and damaged area help distinguish a
          carrier issue from a product defect or picking error.
        </p>
        <p>
          Do not discard a damaged item or mail it elsewhere until instructions
          are issued. Return and refund treatment for damaged or incorrect items
          is described in the{" "}
          <Link href="/returns">Returns &amp; Refunds Policy</Link>.
          Contact{" "}
          <a href={`mailto:${siteConfig.business.supportEmail}`}>
            {siteConfig.business.supportEmail}
          </a>{" "}
          for delivery assistance.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
