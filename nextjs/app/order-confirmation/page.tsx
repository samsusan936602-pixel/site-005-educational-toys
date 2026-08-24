"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, PackageCheck } from "lucide-react";
import { formatUSD } from "@/lib/format";

interface OrderSummary {
  orderId: string;
  subtotal: number;
  shipping: number;
  total: number;
  itemCount: number;
}

function isOrderSummary(value: unknown, orderId: string): value is OrderSummary {
  if (!value || typeof value !== "object") return false;
  const summary = value as Partial<OrderSummary>;

  return Boolean(
    summary.orderId === orderId &&
      typeof summary.subtotal === "number" &&
      Number.isFinite(summary.subtotal) &&
      typeof summary.shipping === "number" &&
      Number.isFinite(summary.shipping) &&
      typeof summary.total === "number" &&
      Number.isFinite(summary.total) &&
      typeof summary.itemCount === "number" &&
      Number.isInteger(summary.itemCount) &&
      summary.itemCount > 0,
  );
}

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order") ?? "";
  const validOrderId = /^SP-\d{8}-[A-Z0-9]{6}$/.test(orderId);
  const [summary, setSummary] = useState<OrderSummary | null>();

  useEffect(() => {
    if (!validOrderId) {
      setSummary(null);
      return;
    }

    try {
      const stored = sessionStorage.getItem(`sprout-order:${orderId}`);
      const parsed: unknown = stored ? JSON.parse(stored) : null;
      setSummary(isOrderSummary(parsed, orderId) ? parsed : null);
    } catch {
      setSummary(null);
    }
  }, [orderId, validOrderId]);

  if (summary === undefined) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-3xl items-center justify-center px-4 py-16">
        <p className="text-sm text-[var(--text-muted)]">
          Loading order details…
        </p>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <PackageCheck
          size={40}
          className="mx-auto text-[var(--accent)]"
          aria-hidden="true"
        />
        <h1 className="mt-5 font-display text-4xl text-[var(--text)]">
          Order details unavailable
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[var(--text-secondary)]">
          This browser does not have the order summary for that reference.
        </p>
        <Link
          href="/shop"
          className="btn-primary mt-7 inline-flex rounded-full px-7 py-3 text-sm font-semibold"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <section
        className="overflow-hidden rounded-3xl border"
        style={{
          borderColor: "var(--border)",
          background: "var(--surface)",
        }}
      >
        <div className="bg-[var(--accent)] px-6 py-10 text-center text-white sm:px-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
            <Check size={30} aria-hidden="true" />
          </span>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-white/75">
            Thank you
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
            Order confirmed
          </h1>
        </div>

        <div className="p-6 sm:p-10">
          <div className="rounded-xl bg-[var(--surface-elevated)] px-4 py-4 text-center">
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Order reference
            </p>
            <p className="mt-1 font-mono text-base font-semibold text-[var(--text)]">
              {summary.orderId}
            </p>
          </div>

          <dl className="mt-8 divide-y [border-color:var(--border)] [&>div]:border-t [&>div]:border-[var(--border)]">
            <div className="flex justify-between gap-5 py-4">
              <dt className="text-[var(--text-secondary)]">Items</dt>
              <dd className="font-medium text-[var(--text)]">
                {summary.itemCount}
              </dd>
            </div>
            <div className="flex justify-between gap-5 py-4">
              <dt className="text-[var(--text-secondary)]">Subtotal</dt>
              <dd className="font-medium text-[var(--text)]">
                {formatUSD(summary.subtotal)}
              </dd>
            </div>
            <div className="flex justify-between gap-5 py-4">
              <dt className="text-[var(--text-secondary)]">Shipping</dt>
              <dd className="font-medium text-[var(--text)]">
                {summary.shipping === 0
                  ? "Free"
                  : formatUSD(summary.shipping)}
              </dd>
            </div>
            <div className="flex justify-between gap-5 py-5">
              <dt className="font-display text-xl text-[var(--text)]">Total</dt>
              <dd className="font-display text-2xl text-[var(--accent)]">
                {formatUSD(summary.total)}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="btn-primary rounded-full px-7 py-3 text-center text-sm font-semibold"
            >
              Continue shopping
            </Link>
            <Link
              href="/"
              className="btn-ghost rounded-full px-7 py-3 text-center text-sm font-semibold"
            >
              Return home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense>
      <ConfirmationContent />
    </Suspense>
  );
}
