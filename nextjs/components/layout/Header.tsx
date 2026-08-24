"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart, cartCount } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCart((s) => s.items);
  const count = cartCount(items);
  const setCart = useUI((s) => s.setCart);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="bg-[var(--bg-secondary)] border-b border-[var(--border)] text-center py-2 text-xs tracking-widest uppercase text-[var(--text-muted)]">
        <span className="text-[var(--accent)] font-bold">FREE SHIPPING</span> on orders over $50 —{" "}
        <Link href="/shop" className="link-underline text-[var(--text)]">Shop Now</Link>
      </div>
      <header className={cn("sticky top-0 z-50 transition-all duration-300", scrolled ? "glass-panel shadow-lg" : "bg-[var(--bg)]")}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" className="lg:hidden text-[var(--text)]" onClick={() => setMobileOpen((value) => !value)}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link href="/" className="font-display text-2xl lg:text-3xl tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors">Sprout</Link>
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors link-underline">{link.label}</Link>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <button type="button" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={() => setCart(true)} className="relative text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors">
                <ShoppingBag size={20} />
                {count > 0 && <span className="absolute -top-2 -right-2 bg-[var(--accent)] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{count}</span>}
              </button>
            </div>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden bg-[var(--bg)] border-t border-[var(--border)]">
              <nav id="mobile-navigation" className="flex flex-col p-4 gap-2">
                {navLinks.map((link) => (<Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="py-3 px-4 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-secondary)] rounded-lg transition-all">{link.label}</Link>))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
