"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { siteConfig } from "@/config/site";
import type {
  CheckoutCustomer,
  CheckoutRequest,
  CheckoutResult,
} from "@/lib/checkout/types";
import { formatUSD } from "@/lib/format";
import { cartTotal, useCart } from "@/lib/store/cart";

const initialForm: CheckoutCustomer = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  country: "US",
};

type EditableField = Exclude<keyof CheckoutCustomer, "country">;

const fields: Array<{
  name: EditableField;
  label: string;
  type?: "email";
  autoComplete: string;
  className?: string;
}> = [
  {
    name: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
    className: "sm:col-span-2",
  },
  {
    name: "firstName",
    label: "First name",
    autoComplete: "given-name",
  },
  {
    name: "lastName",
    label: "Last name",
    autoComplete: "family-name",
  },
  {
    name: "address",
    label: "Street address",
    autoComplete: "street-address",
    className: "sm:col-span-2",
  },
  {
    name: "city",
    label: "City",
    autoComplete: "address-level2",
  },
  {
    name: "state",
    label: "State",
    autoComplete: "address-level1",
  },
  {
    name: "postalCode",
    label: "ZIP code",
    autoComplete: "postal-code",
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCart((state) => state.items);
  const hasHydrated = useCart((state) => state.hasHydrated);
  const clear = useCart((state) => state.clear);
  const [form, setForm] = useState<CheckoutCustomer>(initialForm);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const completedOrder = useRef(false);

  const subtotal = cartTotal(items);
  const shipping =
    subtotal >= siteConfig.shipping.freeThreshold
      ? 0
      : siteConfig.shipping.standardRate;
  const total = subtotal + shipping;

  useEffect(() => {
    if (hasHydrated && items.length === 0 && !completedOrder.current) {
      router.replace("/cart");
    }
  }, [hasHydrated, items.length, router]);

  const updateField = (name: EditableField, value: string) => {
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const submitOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || items.length === 0) return;

    setIsSubmitting(true);
    setFormError("");
    setFieldErrors({});

    const payload: CheckoutRequest = {
      customer: form,
      items: items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.qty,
      })),
    };

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as CheckoutResult;

      if (!response.ok || !result.ok) {
        if (!result.ok) {
          setFieldErrors(result.fields ?? {});
          setFormError(result.message);
        } else {
          setFormError("We could not place your order. Please try again.");
        }
        return;
      }

      const summary = {
        orderId: result.orderId,
        subtotal: result.subtotal,
        shipping: result.shipping,
        total: result.total,
        itemCount: result.itemCount,
      };
      sessionStorage.setItem(
        `sprout-order:${result.orderId}`,
        JSON.stringify(summary),
      );
      completedOrder.current = true;
      clear();
      router.push(
        `/order-confirmation?order=${encodeURIComponent(result.orderId)}`,
      );
    } catch {
      setFormError("We could not place your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!hasHydrated || items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-6xl items-center justify-center px-4 py-16">
        <p className="text-sm text-[var(--text-muted)]">Loading your cart…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 lg:px-8">
      <Link
        href="/cart"
        className="mb-7 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Return to cart
      </Link>

      <div className="mb-9 max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Checkout
        </p>
        <h1 className="font-display text-4xl tracking-tight text-[var(--text)] md:text-5xl">
          Where should we send it?
        </h1>
        <p className="mt-3 text-[var(--text-secondary)]">
          Enter your contact and delivery details, then review your order.
        </p>
      </div>

      <form
        onSubmit={submitOrder}
        className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]"
      >
        <section
          className="rounded-2xl border p-5 sm:p-7"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
          aria-labelledby="delivery-heading"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2
              id="delivery-heading"
              className="font-display text-2xl text-[var(--text)]"
            >
              Contact & delivery
            </h2>
            <span className="text-xs text-[var(--text-muted)]">
              All fields required
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => {
              const error = fieldErrors[field.name];
              const errorId = `${field.name}-error`;

              return (
                <div key={field.name} className={field.className}>
                  <label
                    htmlFor={field.name}
                    className="mb-2 block text-sm font-medium text-[var(--text)]"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type ?? "text"}
                    value={form[field.name]}
                    onChange={(event) =>
                      updateField(field.name, event.target.value)
                    }
                    autoComplete={field.autoComplete}
                    required
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                    className="input-brand w-full rounded-lg px-4 py-3 text-sm"
                  />
                  {error && (
                    <p
                      id={errorId}
                      className="mt-2 text-xs text-[var(--color-danger)]"
                    >
                      {error}
                    </p>
                  )}
                </div>
              );
            })}

            <div>
              <label
                htmlFor="country"
                className="mb-2 block text-sm font-medium text-[var(--text)]"
              >
                Country
              </label>
              <select
                id="country"
                name="country"
                value={form.country}
                autoComplete="country"
                className="input-brand w-full rounded-lg px-4 py-3 text-sm"
                onChange={() => undefined}
              >
                <option value="US">United States</option>
              </select>
            </div>
          </div>
        </section>

        <aside
          className="rounded-2xl border p-5 lg:sticky lg:top-24"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
          aria-labelledby="order-summary-heading"
        >
          <h2
            id="order-summary-heading"
            className="font-display text-2xl text-[var(--text)]"
          >
            Order summary
          </h2>

          <div className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-3"
              >
                <div className="relative shrink-0">
                  <img
                    src={item.image}
                    alt=""
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-bold text-white">
                    {item.qty}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-medium text-[var(--text)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {item.variant}
                  </p>
                </div>
                <span className="text-sm font-medium text-[var(--text)]">
                  {formatUSD(item.price * item.qty)}
                </span>
              </div>
            ))}
          </div>

          <dl className="mt-6 space-y-3 border-t pt-5 text-sm [border-color:var(--border)]">
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--text-secondary)]">Subtotal</dt>
              <dd className="font-medium text-[var(--text)]">
                {formatUSD(subtotal)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--text-secondary)]">Shipping</dt>
              <dd className="font-medium text-[var(--text)]">
                {shipping === 0 ? "Free" : formatUSD(shipping)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t pt-4 [border-color:var(--border)]">
              <dt className="font-display text-lg text-[var(--text)]">Total</dt>
              <dd className="font-display text-xl text-[var(--accent)]">
                {formatUSD(total)}
              </dd>
            </div>
          </dl>

          {formError && (
            <p
              role="alert"
              className="mt-5 rounded-lg bg-[var(--surface-elevated)] p-3 text-sm text-[var(--color-danger)]"
            >
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary mt-6 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:cursor-wait disabled:opacity-60"
          >
            <LockKeyhole size={16} aria-hidden="true" />
            {isSubmitting ? "Placing order…" : "Place order"}
          </button>
          <p className="mt-3 text-center text-xs leading-relaxed text-[var(--text-muted)]">
            Your order total is verified against current catalog pricing.
          </p>
        </aside>
      </form>
    </div>
  );
}
