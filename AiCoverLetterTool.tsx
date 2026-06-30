"use client";

import { useState } from "react";
import { generateAIContent } from "@/lib/ai";
import { useFreeUsage } from "@/lib/useFreeUsage";
import ProLimitBanner from "@/components/ProLimitBanner";

export default function AiCoverLetterTool() {
  const { remaining, limitReached, recordUse, limit, loaded } = useFreeUsage("ai-cover-letter");
  const [form, setForm] = useState({
    jobTitle: "",
    company: "",
    skills: "",
    tone: "Professional",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const generate = async () => {
    setLoading(true);
    const prompt = `Write a ${form.tone.toLowerCase()} cover letter for the role of ${form.jobTitle} at ${form.company}, highlighting these skills: ${form.skills}.`;
    const output = await generateAIContent(prompt);
    setResult(output);
    recordUse();
    setLoading(false);
  };

  const canSubmit = form.jobTitle && form.company;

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
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Job title</label>
          <input
            value={form.jobTitle}
            onChange={update("jobTitle")}
            placeholder="e.g. Frontend Developer"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Company</label>
          <input
            value={form.company}
            onChange={update("company")}
            placeholder="e.g. Acme Inc."
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-ink mb-1.5">Key skills to highlight</label>
          <input
            value={form.skills}
            onChange={update("skills")}
            placeholder="React, team leadership, API design"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Tone</label>
          <select
            value={form.tone}
            onChange={update("tone")}
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          >
            <option>Professional</option>
            <option>Friendly</option>
            <option>Confident</option>
            <option>Concise</option>
          </select>
        </div>
      </div>

      <button
        onClick={generate}
        disabled={!canSubmit || loading}
        className="mt-6 px-5 py-3 rounded-full bg-teal text-white text-sm font-semibold hover:bg-teal-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? "Generating…" : "Generate cover letter"}
      </button>

      {result && (
        <div className="mt-8 rounded-2xl border border-line bg-paper-dim/40 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate mb-3">
            Draft cover letter
          </p>
          <pre className="whitespace-pre-wrap font-mono-tool text-sm text-ink leading-relaxed">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}
