"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

export default function QrCodeTool() {
  const [value, setValue] = useState("https://toolnexa.com");
  const [color, setColor] = useState("#10172a");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!canvasRef.current) return;
    if (!value.trim()) {
      setError("");
      const ctx = canvasRef.current.getContext("2d");
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      return;
    }
    QRCode.toCanvas(
      canvasRef.current,
      value,
      { width: 280, margin: 2, color: { dark: color, light: "#ffffff" } },
      (err) => {
        if (err) setError("Could not generate a QR code for this input.");
        else setError("");
      }
    );
  }, [value, color]);

  const download = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "toolnexa-qr-code.png";
    a.click();
  };

  return (
    <div className="grid sm:grid-cols-[1fr_280px] gap-6">
      <div>
        <label className="block text-sm font-medium text-ink mb-2">
          Text or URL
        </label>
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={4}
          placeholder="https://example.com or any text"
          className="w-full rounded-xl border border-line bg-white p-4 text-sm text-ink focus:outline-none focus:border-teal resize-none"
        />

        <label className="block text-sm font-medium text-ink mt-5 mb-2">
          Code color
        </label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-10 h-10 rounded-lg border border-line cursor-pointer"
            aria-label="QR code color"
          />
          <span className="font-mono-tool text-sm text-slate">{color}</span>
        </div>

        {error && <p className="mt-3 text-sm text-[#c4453a]">{error}</p>}
      </div>

      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-paper-dim/40 p-6">
        <canvas ref={canvasRef} className="rounded-lg bg-white" />
        <button
          onClick={download}
          disabled={!value.trim() || !!error}
          className="w-full px-4 py-2.5 rounded-full bg-teal text-white text-sm font-semibold hover:bg-teal-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Download PNG
        </button>
      </div>
    </div>
  );
}
