export default function AdSlot({
  variant = "horizontal",
  label = "Advertisement",
}: {
  variant?: "horizontal" | "square" | "sidebar";
  label?: string;
}) {
  const dims =
    variant === "horizontal"
      ? "h-24 md:h-28"
      : variant === "sidebar"
      ? "h-[600px]"
      : "h-64";

  return (
    <div
      className={`w-full ${dims} rounded-xl border border-dashed border-line bg-paper-dim/60 flex items-center justify-center`}
      aria-hidden="true"
    >
      {/* AdSense slot */}
      <span className="text-[11px] font-mono-tool uppercase tracking-wider text-slate/50">
        {label}
      </span>
    </div>
  );
}
