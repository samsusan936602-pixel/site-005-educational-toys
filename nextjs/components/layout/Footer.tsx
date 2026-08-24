import Link from "next/link";
import { footerPolicyLinks } from "@/config/policies";
import { siteConfig } from "@/config/site";

const shopLinks = [{ label: "All Products", href: "/shop" }, { label: "STEM & Science", href: "/shop?cat=stem" }, { label: "Puzzles & Logic", href: "/shop?cat=puzzles" }];

export function Footer() {
  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)] mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-3xl tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors">Sprout</Link>
            <p className="mt-4 text-xs text-[var(--text-muted)] leading-relaxed">Hands-on learning toys, organized by how children play.</p>
            <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              Operated by {siteConfig.business.legalName}
            </p>
            <Link href="/contact" className="mt-2 inline-block text-xs text-[var(--accent)] hover:text-[var(--text)] transition-colors">
              Contact support
            </Link>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4 font-mono">Shop</h4>
            <ul className="space-y-2">{shopLinks.map((l) => <li key={l.href}><Link href={l.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4 font-mono">Support</h4>
            <ul className="space-y-2">{footerPolicyLinks.support.map((l) => <li key={l.href}><Link href={l.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4 font-mono">Legal</h4>
            <ul className="space-y-2">{footerPolicyLinks.legal.map((l) => <li key={l.href}><Link href={l.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[var(--text-muted)] font-mono">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <div className="flex items-center gap-2">
              {["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"].map((name) => (
                <span key={name} className="rounded border border-[var(--border)] px-2 py-1 text-xs text-[var(--text-muted)]">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
