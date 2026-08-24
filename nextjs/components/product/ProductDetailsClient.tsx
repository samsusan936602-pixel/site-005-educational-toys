'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/data/products';
import { useCart } from '@/lib/store/cart';
import { useUI } from '@/lib/store/ui';
import { formatUSD } from '@/lib/format';
import { Reveal } from '@/components/Reveal';
import { siteConfig } from '@/config/site';

/* ═══════════════════════════════════════════════════════════════
   PRODUCT PAGE — Amazon 7-Slot + Premium DTC Hybrid
   Desktop: 2-column (gallery left, sticky details right)
   Mobile: gallery-first, sticky add-to-cart bar
   ═══════════════════════════════════════════════════════════════ */

interface ProductDetailsClientProps {
  product: Product;
}

export function ProductDetailsClient({
  product,
}: ProductDetailsClientProps) {
  const [selectedVariant, setSelectedVariant] = useState(() => {
    const index = product.variants.findIndex((entry) => entry.available);
    return Math.max(index, 0);
  });
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [zooming, setZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [showStickyBar, setShowStickyBar] = useState(false);
  const purchaseControlsRef = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);

  useEffect(() => {
    const target = purchaseControlsRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const hasScrolledPast =
          !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        setShowStickyBar(hasScrolledPast);
      },
      { threshold: 0 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  const variant = product.variants[selectedVariant];
  const firstAvailableVariant = product.variants.find((entry) => entry.available);
  const isSoldOut = !firstAvailableVariant;
  const images = product.images;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      {/* Breadcrumb */}
      <nav className="mb-4 text-xs opacity-50">
        <Link href="/" className="hover:opacity-100">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:opacity-100">Shop</Link>
        <span className="mx-2">/</span>
        <span className="opacity-70">{product.title}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        {/* ═══ LEFT: IMAGE GALLERY ═══ */}
        <div className="flex flex-col-reverse gap-3 md:flex-row">
          {/* Thumbnails — vertical strip */}
          <div className="flex gap-2 md:flex-col overflow-x-auto md:overflow-y-auto md:max-h-[600px]">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImage(i)}
                type="button"
                aria-label={`View product image ${i + 1}`}
                className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all"
                style={{ borderColor: i === activeImage ? 'var(--primary)' : 'var(--border)' }}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main image with zoom */}
          <div className="relative flex-1 overflow-hidden rounded-2xl cursor-crosshair"
            style={{ background: 'var(--surface)' }}
            onMouseEnter={() => setZooming(true)}
            onMouseLeave={() => setZooming(false)}
            onMouseMove={handleMouseMove}>
            <img
              src={images[activeImage]}
              alt={product.title}
              className="w-full aspect-square object-cover transition-transform duration-200"
              style={zooming ? {
                transform: 'scale(2)',
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
              } : {}}
              fetchPriority="high"
            />
            {/* Image counter */}
            <div className="absolute bottom-3 right-3 rounded-full px-2 py-1 text-xs"
              style={{ background: 'rgba(0,0,0,0.6)', color: '#fff' }}>
              {activeImage + 1} / {images.length}
            </div>
          </div>
        </div>

        {/* ═══ RIGHT: PRODUCT DETAILS (sticky on desktop) ═══ */}
        <div className="flex flex-col">
          <div className="md:sticky md:top-24">
            {/* Title */}
            <h1 className="text-2xl font-semibold md:text-3xl" style={{ fontFamily: 'var(--font-display)' }}>
              {product.title}
            </h1>

            {/* Price */}
            <div className="mt-4 text-3xl font-bold" style={{ color: 'var(--primary)' }}>
              {formatUSD(variant?.price || product.price)}
            </div>

            {/* Benefit line */}
            <p className="mt-3 text-sm leading-relaxed opacity-70">{product.description}</p>

            {/* Variant Selector — visible swatches, not dropdown */}
            {product.variants.length > 1 && (
              <div className="mt-6">
                <div className="text-sm font-medium mb-3">
                  {product.variants[0]?.title?.includes(':') ? product.variants[0].title.split(':')[0].trim() : 'Options'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, i) => (
                    <button key={v.id} onClick={() => { setSelectedVariant(i); setActiveImage(0); }}
                      type="button"
                      aria-disabled={!v.available}
                      className="relative rounded-full border px-4 py-2 text-sm transition-all"
                      style={{
                        borderColor: i === selectedVariant ? 'var(--primary)' : 'var(--border)',
                        background: i === selectedVariant ? 'var(--primary)' : 'transparent',
                        color: i === selectedVariant ? 'var(--paper)' : 'var(--ink)',
                        opacity: v.available ? 1 : 0.4,
                      }}
                      disabled={!v.available}>
                      {v.title}
                      {!v.available && <span className="absolute -top-1 -right-1 text-xs">✕</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div ref={purchaseControlsRef} className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-full border" style={{ borderColor: 'var(--border)' }}>
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-11 w-11 items-center justify-center text-sm hover:opacity-70">-</button>
                <span className="min-w-[2rem] px-2 text-center text-sm font-medium" aria-live="polite">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty(qty + 1)} className="flex h-11 w-11 items-center justify-center text-sm hover:opacity-70">+</button>
              </div>
              <button
                type="button"
                disabled={isSoldOut || !variant?.available}
                onClick={() => {
                  if (!variant?.available) return;
                  add({ productId: product.id, variantId: variant.id, title: product.title, price: variant.price || product.price,
                    image: images[0], qty, variant: variant?.title || 'Default' });
                  setCart(true);
                }}
                className="flex-1 rounded-full py-3.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                style={{ background: 'var(--primary)', color: 'var(--paper)' }}>
                {isSoldOut ? 'Sold Out' : 'Add to Cart'}
              </button>
            </div>

            {/* Trust signals — shipping & returns near CTA */}
            <div className="mt-4 rounded-xl p-4 text-xs space-y-2" style={{ background: 'var(--surface-elevated)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2">
                <span style={{ color: 'var(--primary)' }}>✓</span>
                <span>Free shipping on orders over $50</span>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: 'var(--primary)' }}>✓</span>
                <span>Availability verified when you place your order</span>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: 'var(--primary)' }}>✓</span>
                <span>{siteConfig.policies.returnWindowDays}-day returns for eligible unused items</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ BELOW FOLD: Product Details ═══ */}
      <div className="mt-16 grid gap-12 md:grid-cols-2">
        {/* Specs */}
        <Reveal>
          <div className="rounded-2xl p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Product Details</h2>
            <dl className="space-y-3 text-sm">
              {Object.entries(product.specs || {}).map(([k, v]) => (
                <div key={k} className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="opacity-50">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
              {product.materials?.length > 0 && (
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="opacity-50">Materials</dt>
                  <dd className="font-medium">{product.materials.join(', ')}</dd>
                </div>
              )}
            </dl>
          </div>
        </Reveal>

        {/* Listing information */}
        <Reveal delay={0.1}>
          <div className="rounded-2xl p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Listing Information</h2>
            <div className="space-y-3 text-sm text-[var(--text-secondary)]">
              <p>Product imagery and specifications are taken from the published product listing.</p>
              <p>Option availability and catalog pricing are checked again when the order is placed.</p>
              <p>Review the age guidance, materials, included pieces, and selected option before adding the item to your cart.</p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ═══ MOBILE STICKY ADD-TO-CART BAR ═══ */}
      {showStickyBar && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50 px-4 pt-3 md:hidden"
          style={{
            background: 'var(--paper)',
            borderTop: '1px solid var(--border)',
            boxShadow: '0 -12px 32px rgba(36, 45, 30, 0.10)',
            paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))',
          }}>
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate">{product.title}</div>
              <div className="text-sm font-bold" style={{ color: 'var(--primary)' }}>
                {formatUSD(variant?.price || product.price)}
              </div>
            </div>
            <button
              type="button"
              disabled={isSoldOut || !variant?.available}
              onClick={() => {
                if (!variant?.available) return;
                add({ productId: product.id, variantId: variant.id, title: product.title, price: variant.price || product.price,
                  image: images[0], qty, variant: variant?.title || 'Default' });
                setCart(true);
              }}
              className="shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
              style={{ background: 'var(--primary)', color: 'var(--paper)' }}>
              {isSoldOut ? 'Sold Out' : 'Add to Cart'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
