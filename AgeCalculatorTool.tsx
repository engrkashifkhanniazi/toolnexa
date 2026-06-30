"use client";

import { useMemo, useState } from "react";

export default function AgeCalculatorTool() {
  const [birthDate, setBirthDate] = useState("");
  const [asOf, setAsOf] = useState(() => new Date().toISOString().slice(0, 10));

  const result = useMemo(() => {
    if (!birthDate) return null;
    const start = new Date(birthDate);
    const end = new Date(asOf);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return null;

    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);

    return { years, months, days, totalDays, totalWeeks };
  }, [birthDate, asOf]);

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-line bg-white p-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate mb-2">
            Birth date
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            max={asOf}
            className="w-full text-base text-ink focus:outline-none font-mono-tool"
          />
        </div>
        <div className="rounded-xl border border-line bg-white p-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate mb-2">
            Calculate age as of
          </label>
          <input
            type="date"
            value={asOf}
            onChange={(e) => setAsOf(e.target.value)}
            className="w-full text-base text-ink focus:outline-none font-mono-tool"
          />
        </div>
      </div>

      {birthDate && !result && (
        <p className="mt-5 text-sm text-[#c4453a]">
          Please choose a birth date that is before the "as of" date.
        </p>
      )}

      {result && (
        <div className="mt-8">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Years", value: result.years },
              { label: "Months", value: result.months },
              { label: "Days", value: result.days },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-teal/30 bg-teal/5 px-4 py-5 text-center">
                <p className="font-mono-tool font-bold text-3xl text-teal-deep tabular-nums">{s.value}</p>
                <p className="text-xs text-slate mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate">
            <span className="rounded-full bg-paper-dim px-3 py-1.5 font-mono-tool">
              {result.totalDays.toLocaleString()} total days
            </span>
            <span className="rounded-full bg-paper-dim px-3 py-1.5 font-mono-tool">
              {result.totalWeeks.toLocaleString()} total weeks
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
