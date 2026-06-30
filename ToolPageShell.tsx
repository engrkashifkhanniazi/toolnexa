import type { ReactNode } from "react";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import ToolCard from "@/components/ToolCard";
import { tools, type ToolDef } from "@/lib/tools";

export default function ToolPageShell({
  tool,
  children,
  seoText,
}: {
  tool: ToolDef;
  children: ReactNode;
  seoText: ReactNode;
}) {
  const related = tools
    .filter((t) => t.category === tool.category && t.slug !== tool.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-12 md:py-16">
      <nav className="text-xs text-slate mb-6 font-mono-tool">
        <Link href="/" className="hover:text-teal-deep">home</Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{tool.slug}</span>
      </nav>

      <div className="flex items-start justify-between gap-4 mb-3">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink leading-tight">
          {tool.name}
        </h1>
        {tool.pro ? (
          <span className="shrink-0 mt-2 text-[11px] font-mono-tool font-medium px-2 py-1 rounded bg-amber/15" style={{ color: "#a3650f" }}>
            PRO TOOL
          </span>
        ) : (
          <span className="shrink-0 mt-2 text-[11px] font-mono-tool font-medium px-2 py-1 rounded bg-teal/10 text-teal-deep">
            FREE FOREVER
          </span>
        )}
      </div>
      <p className="text-slate text-lg leading-relaxed max-w-2xl mb-2">
        {tool.shortDesc}
      </p>
      <p className="font-mono-tool text-xs text-slate/50 mb-10">{tool.signature}</p>

      <div className="grid lg:grid-cols-[1fr_300px] gap-10">
        <div>
          {children}

          <div className="mt-12">
            <AdSlot />
          </div>

          <article className="mt-12 prose-block">
            {seoText}
          </article>
        </div>

        <aside className="space-y-6">
          <AdSlot variant="sidebar" label="Advertisement" />
          {related.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate mb-3">
                Related tools
              </p>
              <div className="space-y-3">
                {related.map((t) => (
                  <ToolCard key={t.slug} tool={t} />
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
