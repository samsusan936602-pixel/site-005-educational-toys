"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { useToast } from "@/components/ui/Toast";
import { formatUSD } from "@/lib/format";

interface Product { id: string; title: string; description?: string; price: number; compareAtPrice?: number; images: string[]; badge?: string; variants?: { id: string; title: string; price?: number; available: boolean }[]; }

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [hovered, setHovered] = useState(false);
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);
  const { showToast } = useToast();
  const firstVariant = product.variants?.find((variant) => variant.available);
  const isSoldOut = !firstVariant;
  const discount = product.compareAtPrice ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    if (!firstVariant) return;
    add({ productId: product.id, variantId: firstVariant.id, title: product.title, price: firstVariant.price ?? product.price, image: product.images[0] || "", qty: 1, variant: firstVariant.title });
    showToast(`Added ${product.title} to cart`);
    setCart(true);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.4) }}>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="card-brand group block rounded-sm overflow-hidden">
        <div className="relative aspect-square overflow-hidden bg-[var(--color-bg-secondary)]">
          <Link href={`/product/${product.id}`} className="block h-full">
            <img src={hovered && product.images[1] ? product.images[1] : product.images[0]} alt={product.title} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" loading="lazy" />
          </Link>
          {product.badge && <span className="absolute top-3 left-3 bg-[var(--color-brand-cta)] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">{product.badge === "sale" && discount ? `-${discount}%` : product.badge}</span>}
          <div className="absolute bottom-0 left-0 right-0 z-10 translate-y-0 bg-gradient-to-t from-black/80 to-transparent p-3 opacity-100 transition-all duration-300 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            <button type="button" onClick={handleQuickAdd} disabled={isSoldOut} className="btn-brand w-full bg-[var(--color-brand-cta)] text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 py-2.5 rounded-sm text-xs uppercase tracking-wider flex items-center justify-center gap-2 glow-cta"><ShoppingBag size={14} /> {isSoldOut ? "Sold Out" : "Quick Add"}</button>
          </div>
        </div>
        <Link href={`/product/${product.id}`} className="block p-4">
          <h3 className="text-sm font-medium text-[var(--color-text-primary)] mb-1 line-clamp-1 group-hover:text-[var(--color-brand-cta)] transition-colors">{product.title}</h3>
          <p className="text-xs text-[var(--color-text-secondary)] mb-3 line-clamp-2">{product.description || ""}</p>
          <div className="flex items-center gap-2">
            <span className="font-display text-lg text-[var(--color-text-primary)]">{formatUSD(product.price)}</span>
            {product.compareAtPrice && <span className="text-xs text-[var(--color-text-secondary)] line-through opacity-60">{formatUSD(product.compareAtPrice)}</span>}
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
