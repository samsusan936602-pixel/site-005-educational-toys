"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Link from "next/link";
import { cartCount, cartTotal, useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { formatUSD } from "@/lib/format";

export function CartDrawer() {
  const items = useCart((state) => state.items);
  const remove = useCart((state) => state.remove);
  const updateQty = useCart((state) => state.updateQty);
  const open = useUI((state) => state.cartOpen);
  const setCart = useUI((state) => state.setCart);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const count = cartCount(items);
  const total = cartTotal(items);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setCart(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, setCart]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCart(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-dialog-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-[91] flex max-h-[min(85dvh,46rem)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] p-4 sm:p-6">
              <h2
                id="cart-dialog-title"
                className="font-display text-2xl tracking-wider text-[var(--color-text-primary)]"
              >
                YOUR CART ({count})
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close cart"
                onClick={() => setCart(false)}
                className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
              {items.length === 0 ? (
                <div className="flex min-h-64 flex-col items-center justify-center text-center">
                  <ShoppingBag
                    size={48}
                    aria-hidden="true"
                    className="mb-4 text-[var(--color-border)]"
                  />
                  <p className="mb-6 text-sm text-[var(--color-text-secondary)]">
                    Your cart is empty
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCart(false)}
                    className="btn-brand glow-cta rounded-sm bg-[var(--color-brand-cta)] px-8 py-3 text-xs uppercase tracking-wider text-white hover:opacity-90"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.productId}-${item.variantId}`}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        className="flex gap-3 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 sm:gap-4"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-20 w-20 flex-shrink-0 rounded-sm object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-sm text-[var(--color-text-primary)]">
                            {item.title}
                          </h3>
                          {item.variant && (
                            <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                              {item.variant}
                            </p>
                          )}
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                aria-label={`Decrease quantity for ${item.title}`}
                                onClick={() =>
                                  updateQty(
                                    item.productId,
                                    item.variantId,
                                    item.qty - 1,
                                  )
                                }
                                className="flex h-11 w-11 items-center justify-center rounded-sm bg-[var(--color-bg-tertiary)] transition-colors hover:bg-[var(--color-bg-elevated)]"
                              >
                                <Minus
                                  size={14}
                                  aria-hidden="true"
                                  className="text-[var(--color-text-secondary)]"
                                />
                              </button>
                              <span
                                aria-live="polite"
                                className="w-8 text-center text-sm text-[var(--color-text-primary)]"
                              >
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity for ${item.title}`}
                                onClick={() =>
                                  updateQty(
                                    item.productId,
                                    item.variantId,
                                    item.qty + 1,
                                  )
                                }
                                className="flex h-11 w-11 items-center justify-center rounded-sm bg-[var(--color-bg-tertiary)] transition-colors hover:bg-[var(--color-bg-elevated)]"
                              >
                                <Plus
                                  size={14}
                                  aria-hidden="true"
                                  className="text-[var(--color-text-secondary)]"
                                />
                              </button>
                            </div>
                            <span className="text-sm font-medium text-[var(--color-brand-cta)]">
                              {formatUSD(item.price * item.qty)}
                            </span>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.title} from cart`}
                            onClick={() =>
                              remove(item.productId, item.variantId)
                            }
                            className="mt-2 flex items-center gap-1 text-xs text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-danger)]"
                          >
                            <Trash2 size={12} aria-hidden="true" />
                            Remove
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-4 border-t border-[var(--color-border)] p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm uppercase tracking-wider text-[var(--color-text-secondary)]">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl text-[var(--color-text-primary)]">
                    {formatUSD(total)}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Shipping calculated at checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={() => setCart(false)}
                  className="btn-brand glow-cta block w-full rounded-sm bg-[var(--color-brand-cta)] px-8 py-4 text-center text-sm uppercase tracking-wider text-white hover:opacity-90"
                >
                  Checkout
                </Link>
                <button
                  type="button"
                  onClick={() => setCart(false)}
                  className="w-full text-xs uppercase tracking-wider text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
