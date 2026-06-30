"use client";

import { useMemo, useState } from "react";

export default function WordCounterTool() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed.length ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const sentences = trimmed.length
      ? (trimmed.match(/[.!?]+(\s|$)/g) || []).length || 1
      : 0;
    const paragraphs = trimmed.length
      ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length
      : 0;
    const readingTime = Math.max(1, Math.round(words / 200));
    return { words, chars, charsNoSpaces, sentences, paragraphs, readingTime };
  }, [text]);

  return (
    <div>
      <div className="rounded-2xl border border-line bg-white overflow-hidden">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder="Start typing or paste your text here..."
          aria-label="Text to count"
          className="w-full resize-y p-5 text-base text-ink focus:outline-none bg-white placeholder:text-slate/40"
        />
      </div>

      <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-3">
        {[
          { label: "Words", value: stats.words },
          { label: "Characters", value: stats.chars },
          { label: "No spaces", value: stats.charsNoSpaces },
          { label: "Sentences", value: stats.sentences },
          { label: "Paragraphs", value: stats.paragraphs },
          { label: "Read time", value: `${stats.readingTime}m` },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-line bg-paper-dim/40 px-3 py-3 text-center"
          >
            <p className="font-mono-tool font-semibold text-xl text-teal-deep tabular-nums">
              {s.value}
            </p>
            <p className="text-[11px] text-slate mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {text.length > 0 && (
        <button
          onClick={() => setText("")}
          className="mt-4 text-sm font-medium text-slate hover:text-ink transition-colors"
        >
          Clear text
        </button>
      )}
    </div>
  );
}
