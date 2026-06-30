"use client";

import { useMemo, useState } from "react";

type Category = "length" | "weight" | "temperature";

const units: Record<Category, { key: string; label: string; toBase: (v: number) => number; fromBase: (v: number) => number }[]> = {
  length: [
    { key: "m", label: "Meters", toBase: (v) => v, fromBase: (v) => v },
    { key: "km", label: "Kilometers", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    { key: "cm", label: "Centimeters", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
    { key: "mi", label: "Miles", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
    { key: "ft", label: "Feet", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
    { key: "in", label: "Inches", toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
  ],
  weight: [
    { key: "kg", label: "Kilograms", toBase: (v) => v, fromBase: (v) => v },
    { key: "g", label: "Grams", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    { key: "lb", label: "Pounds", toBase: (v) => v * 0.453592, fromBase: (v) => v / 0.453592 },
    { key: "oz", label: "Ounces", toBase: (v) => v * 0.0283495, fromBase: (v) => v / 0.0283495 },
  ],
  temperature: [
    { key: "c", label: "Celsius", toBase: (v) => v, fromBase: (v) => v },
    { key: "f", label: "Fahrenheit", toBase: (v) => ((v - 32) * 5) / 9, fromBase: (v) => (v * 9) / 5 + 32 },
    { key: "k", label: "Kelvin", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
  ],
};

const categoryLabels: Record<Category, string> = {
  length: "Length",
  weight: "Weight",
  temperature: "Temperature",
};

export default function UnitConverterTool() {
  const [category, setCategory] = useState<Category>("length");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("ft");
  const [value, setValue] = useState("1");

  const list = units[category];

  const result = useMemo(() => {
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    const from = list.find((u) => u.key === fromUnit);
    const to = list.find((u) => u.key === toUnit);
    if (!from || !to) return "";
    const base = from.toBase(num);
    const converted = to.fromBase(base);
    return Number(converted.toFixed(6)).toString();
  }, [value, fromUnit, toUnit, list]);

  const changeCategory = (cat: Category) => {
    setCategory(cat);
    setFromUnit(units[cat][0].key);
    setToUnit(units[cat][1].key);
  };

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <div>
      <div className="flex gap-2 mb-6">
        {(Object.keys(categoryLabels) as Category[]).map((cat) => (
          <button
            key={cat}
            onClick={() => changeCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === cat
                ? "bg-ink text-paper"
                : "bg-paper-dim text-ink hover:bg-line"
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-[1fr_auto_1fr] gap-3 items-end">
        <div className="rounded-xl border border-line bg-white p-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate mb-2">
            From
          </label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full text-2xl font-mono-tool text-ink focus:outline-none mb-3"
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full text-sm border border-line rounded-lg px-3 py-2 bg-paper-dim/40 text-ink"
          >
            {list.map((u) => (
              <option key={u.key} value={u.key}>{u.label}</option>
            ))}
          </select>
        </div>

        <button
          onClick={swap}
          aria-label="Swap units"
          className="hidden sm:flex w-10 h-10 mb-4 items-center justify-center rounded-full border border-line bg-white hover:bg-paper-dim transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 6L1 4L3 2M1 4H13M13 10L15 12L13 14M15 12H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="rounded-xl border border-teal/30 bg-teal/5 p-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-teal-deep mb-2">
            To
          </label>
          <p className="w-full text-2xl font-mono-tool text-teal-deep mb-3 truncate">
            {result || "—"}
          </p>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full text-sm border border-teal/30 rounded-lg px-3 py-2 bg-white text-ink"
          >
            {list.map((u) => (
              <option key={u.key} value={u.key}>{u.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
