"use client";

import { useMemo, useState } from "react";

export default function HeroLiveDemo() {
  const [text, setText] = useState(
    "Paste or type anything here — watch the numbers update instantly."
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed.length ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const sentences = trimmed.length
      ? (trimmed.match(/[.!?]+(\s|$)/g) || []).length || 1
      : 0;
    const readingTime = Math.max(1, Math.round(words / 200));
    return { words, chars, sentences, readingTime };
  }, [text]);

  return (
    <div className="rounded-2xl border border-line bg-white shadow-xl shadow-ink/5 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-paper-dim/50">
        <span className="w-2.5 h-2.5 rounded-full bg-[#e4636f]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#f2c14e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#5fb98c]" />
        <span className="ml-2 text-xs font-mono-tool text-slate">word-counter</span>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        aria-label="Try the word counter"
        className="w-full resize-none p-4 text-sm text-ink focus:outline-none bg-white placeholder:text-slate/50"
      />
      <div className="grid grid-cols-4 divide-x divide-line border-t border-line bg-paper-dim/30">
        {[
          { label: "Words", value: stats.words },
          { label: "Characters", value: stats.chars },
          { label: "Sentences", value: stats.sentences },
          { label: "Read time", value: `${stats.readingTime}m` },
        ].map((s) => (
          <div key={s.label} className="px-3 py-3 text-center">
            <p className="font-mono-tool font-medium text-lg text-teal-deep tabular-nums">
              {s.value}
            </p>
            <p className="text-[11px] text-slate mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
