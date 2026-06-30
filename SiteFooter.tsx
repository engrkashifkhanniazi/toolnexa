import Link from "next/link";
import { tools } from "@/lib/tools";

export default function SiteFooter() {
  return (
    <footer className="bg-ink-texture text-paper mt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <span className="font-display font-bold text-lg">
            Tool<span className="text-teal">Nexa</span>
          </span>
          <p className="mt-3 text-sm text-paper/60 leading-relaxed">
            Small tools that do exactly one job, well — plus AI tools for the
            writing tasks you'd rather not start from a blank page.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-paper/50 mb-3">
            Free Tools
          </p>
          <ul className="space-y-2">
            {tools.filter((t) => !t.pro).slice(0, 6).map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="text-sm text-paper/75 hover:text-teal transition-colors">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-paper/50 mb-3">
            AI Tools
          </p>
          <ul className="space-y-2">
            {tools.filter((t) => t.pro).map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="text-sm text-paper/75 hover:text-teal transition-colors">
                  {t.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/pricing" className="text-sm text-paper/75 hover:text-teal transition-colors">
                Pricing
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-paper/50 mb-3">
            Company
          </p>
          <ul className="space-y-2">
            <li><Link href="/about" className="text-sm text-paper/75 hover:text-teal transition-colors">About</Link></li>
            <li><Link href="/contact" className="text-sm text-paper/75 hover:text-teal transition-colors">Contact</Link></li>
            <li><Link href="/privacy" className="text-sm text-paper/75 hover:text-teal transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="text-sm text-paper/75 hover:text-teal transition-colors">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-5 text-xs text-paper/45 flex flex-col sm:flex-row gap-2 sm:justify-between">
          <span>© {new Date().getFullYear()} ToolNexa. All rights reserved.</span>
          <span>Built for people who just want the task done.</span>
        </div>
      </div>
    </footer>
  );
}
