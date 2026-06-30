import Link from "next/link";
import type { ToolDef } from "@/lib/tools";

export default function ToolCard({ tool }: { tool: ToolDef }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-line bg-white p-5 h-full hover:border-teal/50 hover:shadow-lg hover:shadow-ink/5 transition-all"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-display font-semibold text-base text-ink group-hover:text-teal-deep transition-colors">
            {tool.name}
          </h3>
          {tool.pro ? (
            <span className="shrink-0 text-[10px] font-mono-tool font-medium px-1.5 py-0.5 rounded bg-amber/15" style={{ color: "#a3650f" }}>
              PRO
            </span>
          ) : (
            <span className="shrink-0 text-[10px] font-mono-tool font-medium px-1.5 py-0.5 rounded bg-teal/10 text-teal-deep">
              FREE
            </span>
          )}
        </div>
        <p className="text-sm text-slate leading-relaxed">{tool.shortDesc}</p>
      </div>
      <p className="mt-4 text-[11px] font-mono-tool text-slate/60 truncate">
        {tool.signature}
      </p>
    </Link>
  );
}
