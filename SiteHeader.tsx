"use client";

import Link from "next/link";
import { useState } from "react";
import { tools, categories, type ToolCategory } from "@/lib/tools";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const grouped = (Object.keys(categories) as ToolCategory[]).map((cat) => ({
    cat,
    label: categories[cat],
    items: tools.filter((t) => t.category === cat),
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/70">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-display font-bold text-xl tracking-tight text-ink">
            Tool<span className="text-teal">Nexa</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button
              className="px-4 py-2 text-sm font-medium text-ink hover:text-teal-deep transition-colors flex items-center gap-1"
              aria-expanded={open}
            >
              Tools
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="mt-0.5">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            {open && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[560px]">
                <div className="rounded-2xl border border-line bg-white shadow-xl shadow-ink/5 p-6 grid grid-cols-2 gap-x-8 gap-y-5">
                  {grouped.map((g) => (
                    <div key={g.cat}>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate mb-2">
                        {g.label}
                      </p>
                      <ul className="space-y-1.5">
                        {g.items.map((t) => (
                          <li key={t.slug}>
                            <Link
                              href={`/tools/${t.slug}`}
                              className="text-sm text-ink hover:text-teal-deep transition-colors flex items-center gap-1.5"
                            >
                              {t.name}
                              {t.pro && (
                                <span className="text-[10px] font-mono-tool font-medium px-1.5 py-0.5 rounded bg-amber/15 text-amber-deep" style={{ color: "#a3650f" }}>
                                  PRO
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/pricing" className="px-4 py-2 text-sm font-medium text-ink hover:text-teal-deep transition-colors">
            Pricing
          </Link>
          <Link href="/blog" className="px-4 py-2 text-sm font-medium text-ink hover:text-teal-deep transition-colors">
            Blog
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/pricing"
            className="text-sm font-semibold px-4 py-2 rounded-full bg-ink text-paper hover:bg-ink-soft transition-colors"
          >
            Go Pro
          </Link>
        </div>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {mobileOpen ? (
              <path d="M5 5L17 17M17 5L5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M3 6H19M3 11H19M3 16H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-paper px-5 py-4 space-y-4 max-h-[80vh] overflow-y-auto">
          {grouped.map((g) => (
            <div key={g.cat}>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate mb-2">{g.label}</p>
              <ul className="space-y-2">
                {g.items.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/tools/${t.slug}`}
                      className="text-sm text-ink flex items-center gap-1.5"
                      onClick={() => setMobileOpen(false)}
                    >
                      {t.name}
                      {t.pro && <span className="text-[10px] font-mono-tool px-1.5 py-0.5 rounded bg-amber/15" style={{ color: "#a3650f" }}>PRO</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="pt-2 flex flex-col gap-2 border-t border-line">
            <Link href="/pricing" className="text-sm font-medium" onClick={() => setMobileOpen(false)}>Pricing</Link>
            <Link href="/blog" className="text-sm font-medium" onClick={() => setMobileOpen(false)}>Blog</Link>
          </div>
        </div>
      )}
    </header>
  );
}
