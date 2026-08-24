import Link from "next/link";
import type { ReactNode } from "react";
import { policyPages } from "@/config/policies";
import { siteConfig } from "@/config/site";

interface PolicyPageProps {
  eyebrow: string;
  title: string;
  summary: string;
  currentHref: (typeof policyPages)[number]["href"];
  children: ReactNode;
}

export function PolicyPage({
  eyebrow,
  title,
  summary,
  currentHref,
  children,
}: PolicyPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-20 md:py-28 lg:px-8">
      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl tracking-tighter text-[var(--text)] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--text-secondary)]">
          {summary}
        </p>
        <p className="mt-5 font-mono text-xs text-[var(--text-muted)]">
          Last updated: {siteConfig.policies.revisionDate}
        </p>
      </header>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[220px_minmax(0,680px)] lg:gap-16">
        <nav
          aria-label="Policies"
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:sticky lg:top-24"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Policy directory
          </p>
          <ul className="mt-4 space-y-1">
            {policyPages.map((page) => {
              const isCurrent = page.href === currentHref;

              return (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      isCurrent
                        ? "bg-[var(--surface-elevated)] font-semibold text-[var(--accent)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
                    }`}
                  >
                    {page.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <article className="policy-copy min-w-0">{children}</article>
      </div>
    </div>
  );
}

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
