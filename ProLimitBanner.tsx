import Link from "next/link";

export default function ProLimitBanner() {
  return (
    <div className="rounded-2xl border border-amber/30 bg-amber/10 p-6 text-center">
      <p className="font-mono-tool text-[11px] uppercase tracking-widest text-amber-deep mb-2" style={{ color: "#a3650f" }}>
        free limit reached
      </p>
      <h3 className="font-display font-semibold text-lg text-ink mb-2">
        You've used your free generations for this tool
      </h3>
      <p className="text-sm text-slate max-w-md mx-auto mb-5">
        Upgrade to Pro for unlimited AI generations across every tool, no
        ads, and priority output.
      </p>
      <Link
        href="/pricing"
        className="inline-block px-5 py-2.5 rounded-full bg-ink text-paper text-sm font-semibold hover:bg-ink-soft transition-colors"
      >
        View Pro plans
      </Link>
    </div>
  );
}
