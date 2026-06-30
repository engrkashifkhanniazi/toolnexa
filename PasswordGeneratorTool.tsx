"use client";

import { useEffect, useState, useCallback } from "react";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMS = "0123456789";
const SYMS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

export default function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useNums, setUseNums] = useState(true);
  const [useSyms, setUseSyms] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    let charset = LOWER;
    if (useUpper) charset += UPPER;
    if (useNums) charset += NUMS;
    if (useSyms) charset += SYMS;

    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    let result = "";
    for (let i = 0; i < length; i++) {
      result += charset[array[i] % charset.length];
    }
    setPassword(result);
    setCopied(false);
  }, [length, useUpper, useNums, useSyms]);

  useEffect(() => {
    generate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const strength = (() => {
    let score = 0;
    if (length >= 8) score++;
    if (length >= 14) score++;
    if (useUpper) score++;
    if (useNums) score++;
    if (useSyms) score++;
    if (score <= 1) return { label: "Weak", color: "#c4453a", pct: 25 };
    if (score <= 3) return { label: "Fair", color: "#f2a33d", pct: 55 };
    if (score <= 4) return { label: "Strong", color: "#0e9f8e", pct: 80 };
    return { label: "Very strong", color: "#0b7d70", pct: 100 };
  })();

  const copy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <div className="rounded-2xl border border-line bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <code className="font-mono-tool text-lg sm:text-xl text-ink break-all">
            {password}
          </code>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={copy}
              className="px-3 py-2 rounded-lg bg-paper-dim text-ink text-sm font-medium hover:bg-line transition-colors"
            >
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              onClick={generate}
              className="px-3 py-2 rounded-lg bg-teal text-white text-sm font-medium hover:bg-teal-deep transition-colors"
            >
              Regenerate
            </button>
          </div>
        </div>

        <div className="mt-4">
          <div className="h-1.5 rounded-full bg-paper-dim overflow-hidden">
            <div
              className="h-full transition-all"
              style={{ width: `${strength.pct}%`, backgroundColor: strength.color }}
            />
          </div>
          <p className="text-xs mt-1.5 font-medium" style={{ color: strength.color }}>
            {strength.label}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <div className="flex justify-between text-sm font-medium text-ink mb-2">
            <span>Length</span>
            <span className="font-mono-tool">{length}</span>
          </div>
          <input
            type="range"
            min={6}
            max={32}
            value={length}
            onChange={(e) => {
              setLength(Number(e.target.value));
            }}
            onMouseUp={generate}
            onTouchEnd={generate}
            className="w-full accent-teal"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "Uppercase (A-Z)", value: useUpper, set: setUseUpper },
            { label: "Numbers (0-9)", value: useNums, set: setUseNums },
            { label: "Symbols (!@#)", value: useSyms, set: setUseSyms },
          ].map((opt) => (
            <label
              key={opt.label}
              className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-3 cursor-pointer hover:border-teal/40 transition-colors"
            >
              <input
                type="checkbox"
                checked={opt.value}
                onChange={(e) => {
                  opt.set(e.target.checked);
                }}
                onClick={() => setTimeout(generate, 0)}
                className="accent-teal w-4 h-4"
              />
              <span className="text-sm text-ink">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
