"use client";

import { useState } from "react";
import { generateAIContent } from "@/lib/ai";
import { useFreeUsage } from "@/lib/useFreeUsage";
import ProLimitBanner from "@/components/ProLimitBanner";

export default function AiBioGeneratorTool() {
  const { remaining, limitReached, recordUse, limit, loaded } = useFreeUsage("ai-bio-generator");
  const [form, setForm] = useState({
    role: "",
    platform: "LinkedIn",
    tone: "Professional",
    highlights: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const generate = async () => {
    setLoading(true);
    const prompt = `Write a ${form.tone.toLowerCase()} ${form.platform} bio for a ${form.role}, highlighting: ${form.highlights}.`;
    const output = await generateAIContent(prompt);
    setResult(output);
    recordUse();
    setLoading(false);
  };

  const canSubmit = form.role;

  if (loaded && limitReached) {
    return <ProLimitBanner />;
  }

  return (
    <div>
      {loaded && (
        <p className="text-xs font-mono-tool text-slate mb-4">
          {remaining} of {limit} free generations left
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-ink mb-1.5">Role or profession</label>
          <input
            value={form.role}
            onChange={update("role")}
            placeholder="e.g. Product Designer"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Platform</label>
          <select
            value={form.platform}
            onChange={update("platform")}
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          >
            <option>LinkedIn</option>
            <option>Instagram</option>
            <option>X (Twitter)</option>
            <option>Personal website</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Tone</label>
          <select
            value={form.tone}
            onChange={update("tone")}
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          >
            <option>Professional</option>
            <option>Witty</option>
            <option>Warm</option>
            <option>Minimal</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-ink mb-1.5">Highlights to include</label>
          <input
            value={form.highlights}
            onChange={update("highlights")}
            placeholder="5 years experience, helped 50+ startups, based in Karachi"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
      </div>

      <button
        onClick={generate}
        disabled={!canSubmit || loading}
        className="mt-6 px-5 py-3 rounded-full bg-teal text-white text-sm font-semibold hover:bg-teal-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? "Generating…" : "Generate bio"}
      </button>

      {result && (
        <div className="mt-8 rounded-2xl border border-line bg-paper-dim/40 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate mb-3">
            Draft bio
          </p>
          <pre className="whitespace-pre-wrap font-mono-tool text-sm text-ink leading-relaxed">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}
