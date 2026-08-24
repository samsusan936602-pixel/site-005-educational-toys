import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  normalizeCartItems,
  normalizeQuantity,
} from "@/lib/cart/cart-utils";

export interface CartItem {
  productId: string;
  variantId: string;
  title: string;
  price: number;
  image: string;
  qty: number;
  variant: string;
}

interface CartState {
  items: CartItem[];
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  add: (item: CartItem) => void;
  remove: (productId: string, variantId: string) => void;
  updateQty: (productId: string, variantId: string, qty: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      add: (item) =>
        set((state) => {
          const normalized = {
            ...item,
            qty: normalizeQuantity(item.qty),
          };
          const existing = state.items.find(
            (entry) =>
              entry.productId === normalized.productId &&
              entry.variantId === normalized.variantId,
          );

          return {
            items: existing
              ? state.items.map((entry) =>
                  entry.productId === normalized.productId &&
                  entry.variantId === normalized.variantId
                    ? {
                        ...entry,
                        qty: normalizeQuantity(entry.qty + normalized.qty),
                      }
                    : entry,
                )
              : [...state.items, normalized],
          };
        }),
      remove: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter(
            (entry) =>
              !(
                entry.productId === productId &&
                entry.variantId === variantId
              ),
          ),
        })),
      updateQty: (productId, variantId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter(
                  (entry) =>
                    !(
                      entry.productId === productId &&
                      entry.variantId === variantId
                    ),
                )
              : state.items.map((entry) =>
                  entry.productId === productId &&
                  entry.variantId === variantId
                    ? { ...entry, qty: normalizeQuantity(quantity) }
                    : entry,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "sprout-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => {
        const value = persisted as { items?: unknown };
        return {
          ...current,
          items: normalizeCartItems(value?.items),
        };
      },
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);

export function cartCount(items: CartItem[]) {
  return items.reduce((count, item) => count + item.qty, 0);
}

export function cartTotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.qty, 0);
}
