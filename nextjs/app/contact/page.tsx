import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us — Sprout",
  description:
    "Contact Sprout customer support and find the business mailing address for VINH TRADE LLC.",
};

export default function ContactPage() {
  const { business } = siteConfig;

  return (
    <div className="mx-auto max-w-4xl px-4 py-20 md:py-28 lg:px-8">
      <header className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Customer care
        </p>
        <h1 className="mt-4 font-display text-4xl tracking-tighter text-[var(--text)] sm:text-5xl">
          Contact Sprout
        </h1>
        <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">
          We are here to help with orders, delivery questions, returns, and
          product-safety concerns.
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Support email
          </p>
          <h2 className="mt-4 font-display text-2xl text-[var(--text)]">
            Email our team
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
            Include your order reference when you are asking about an existing
            order. Please do not send payment credentials or unnecessary
            information about a child.
          </p>
          <a
            href={`mailto:${business.supportEmail}`}
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--paper)] transition-opacity hover:opacity-85"
          >
            {business.supportEmail}
          </a>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Business information
          </p>
          <h2 className="mt-4 font-display text-2xl text-[var(--text)]">
            {business.legalName}
          </h2>
          <address className="mt-3 not-italic text-sm leading-6 text-[var(--text-secondary)]">
            {business.mailingAddress.street}
            <br />
            {business.mailingAddress.city}, {business.mailingAddress.state}{" "}
            {business.mailingAddress.postalCode}
            <br />
            {business.mailingAddress.country}
          </address>
          <p className="mt-6 text-xs leading-5 text-[var(--text-muted)]">
            This is our business correspondence address. Return destinations
            are provided only after a return is authorized.
          </p>
        </section>
      </div>

      <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 text-sm leading-6 text-[var(--text-secondary)]">
        For policy-specific guidance, see our <Link href="/shipping">Shipping</Link>,{" "}
        <Link href="/returns">Returns &amp; Refunds</Link>, and{" "}
        <Link href="/product-safety">Product Safety &amp; Recalls</Link> pages.
      </div>
    </div>
  );
}
