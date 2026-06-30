"use client";

import { useState } from "react";
import { generateAIContent } from "@/lib/ai";
import { useFreeUsage } from "@/lib/useFreeUsage";
import ProLimitBanner from "@/components/ProLimitBanner";

export default function AiResumeBuilderTool() {
  const { remaining, limitReached, recordUse, limit, loaded } = useFreeUsage("ai-resume-builder");
  const [form, setForm] = useState({
    name: "",
    role: "",
    experience: "",
    skills: "",
    education: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const generate = async () => {
    setLoading(true);
    const prompt = `Write an ATS-friendly resume in plain text for:
Name: ${form.name}
Target role: ${form.role}
Experience: ${form.experience}
Skills: ${form.skills}
Education: ${form.education}`;
    const output = await generateAIContent(prompt);
    setResult(output);
    recordUse();
    setLoading(false);
  };

  const canSubmit = form.name && form.role && form.experience;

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
          <label className="block text-sm font-medium text-ink mb-1.5">Full name</label>
          <input
            value={form.name}
            onChange={update("name")}
            placeholder="e.g. Kashif Ahmed"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-ink mb-1.5">Target role</label>
          <input
            value={form.role}
            onChange={update("role")}
            placeholder="e.g. Full Stack Developer"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-ink mb-1.5">Work experience</label>
          <textarea
            value={form.experience}
            onChange={update("experience")}
            rows={4}
            placeholder="List your roles, companies and key achievements"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal resize-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Skills</label>
          <input
            value={form.skills}
            onChange={update("skills")}
            placeholder="React, Node.js, PostgreSQL"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Education</label>
          <input
            value={form.education}
            onChange={update("education")}
            placeholder="BSc Computer Science, 2023"
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal"
          />
        </div>
      </div>

      <button
        onClick={generate}
        disabled={!canSubmit || loading}
        className="mt-6 px-5 py-3 rounded-full bg-teal text-white text-sm font-semibold hover:bg-teal-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? "Generating…" : "Generate resume"}
      </button>

      {result && (
        <div className="mt-8 rounded-2xl border border-line bg-paper-dim/40 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate mb-3">
            Draft resume
          </p>
          <pre className="whitespace-pre-wrap font-mono-tool text-sm text-ink leading-relaxed">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}
