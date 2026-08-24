import type { Metadata } from "next";
import {
  PolicyPage,
  PolicySection,
} from "@/components/policy/PolicyPage";

export const metadata: Metadata = {
  title: "Product Safety & Recalls — Sprout",
  description:
    "How to choose, inspect, use, and monitor educational toys for safety and recalls.",
};

export default function ProductSafetyPage() {
  return (
    <PolicyPage
      eyebrow="Customer care"
      title="Product Safety & Recalls"
      summary="Toy safety depends on choosing the right product, following the supplied warnings, inspecting it over time, and acting promptly if a defect or recall is identified."
      currentHref="/product-safety"
    >
      <PolicySection title="1. Choose for the child and the setting">
        <p>
          Review the product age guidance, skills required, parts, materials,
          and intended type of play before purchase. Age guidance is a safety
          consideration as well as a developmental guide. Consider younger
          children and pets who may have access to the same play area.
        </p>
      </PolicySection>

      <PolicySection title="2. Packaging and instructions control">
        <p>
          Read and retain the warnings, labels, assembly instructions, care
          instructions, and manufacturer information supplied with the product.
          Those materials contain product-specific guidance and take priority
          if general storefront text differs from the delivered item.
        </p>
        <p>
          Product statements shown on Sprout are not a substitute for the
          manufacturer or importer&apos;s certificates, test records, warnings,
          or legal responsibilities. The absence of a compliance statement on a
          product page is not a certification of compliance or noncompliance.
        </p>
      </PolicySection>

      <PolicySection title="3. Supervision and safe use">
        <ul>
          <li>Provide adult assembly or supervision when instructions require it.</li>
          <li>
            Keep small parts, magnets, batteries, cords, and project materials
            away from children who cannot use them safely.
          </li>
          <li>
            Use the product only for its intended purpose and in an appropriate
            play area.
          </li>
          <li>
            Follow all protective-equipment, cleaning, storage, and disposal
            instructions supplied with the item.
          </li>
        </ul>
      </PolicySection>

      <PolicySection title="4. Inspect before and during use">
        <p>
          Check the product at first use and periodically afterward. Stop use if
          a part is loose, cracked, torn, overheated, leaking, swollen, missing,
          or otherwise damaged, or if a warning label can no longer be read.
          Keep separated pieces away from children until the product can be
          assessed.
        </p>
      </PolicySection>

      <PolicySection title="5. Recalls">
        <p>
          Stop using a product immediately if it is subject to a recall and
          follow the remedy stated in the recall notice. U.S. consumers can
          search the official{" "}
          <a
            href="https://www.cpsc.gov/Recalls"
            target="_blank"
            rel="noreferrer"
          >
            CPSC recalls database
          </a>
          . Recall notices may identify the product by model, date code, batch,
          packaging, importer, or other markings.
        </p>
        <p>
          Do not sell, donate, or give away a recalled product. Keep it
          separated from children while following the recall remedy.
        </p>
      </PolicySection>

      <PolicySection title="6. Reporting an incident or possible hazard">
        <p>
          Preserve the product, packaging, order reference, model or lot
          markings, instructions, and clear photographs. Record what happened,
          when it happened, the child&apos;s age range, and whether medical
          attention or property damage was involved, without publishing the
          child&apos;s personal information.
        </p>
        <p>
          A product incident can also be reported through the U.S. Consumer
          Product Safety Commission at{" "}
          <a
            href="https://www.saferproducts.gov/"
            target="_blank"
            rel="noreferrer"
          >
            SaferProducts.gov
          </a>
          . For an urgent medical situation, contact local emergency services
          or a qualified medical professional.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
