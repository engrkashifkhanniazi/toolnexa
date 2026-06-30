"use client";

import { useRef, useState } from "react";

export default function ImageCompressorTool() {
  const [original, setOriginal] = useState<{ url: string; size: number; name: string } | null>(null);
  const [compressed, setCompressed] = useState<{ url: string; size: number } | null>(null);
  const [quality, setQuality] = useState(0.7);
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setOriginal({ url, size: file.size, name: file.name });
    setCompressed(null);
    compress(url, quality);
  };

  const compress = (url: string, q: number) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const compressedUrl = URL.createObjectURL(blob);
          setCompressed({ url: compressedUrl, size: blob.size });
        },
        "image/jpeg",
        q
      );
    };
    img.src = url;
  };

  const onQualityChange = (q: number) => {
    setQuality(q);
    if (original) compress(original.url, q);
  };

  const formatSize = (bytes: number) =>
    bytes > 1024 * 1024
      ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
      : `${(bytes / 1024).toFixed(0)} KB`;

  const savings =
    original && compressed
      ? Math.max(0, Math.round((1 - compressed.size / original.size) * 100))
      : 0;

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) handleFile(file);
        }}
        onClick={() => fileRef.current?.click()}
        className={`rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-colors ${
          isDragging ? "border-teal bg-teal/5" : "border-line bg-paper-dim/30 hover:border-teal/40"
        }`}
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        <p className="text-ink font-medium">Drop an image here, or click to choose one</p>
        <p className="text-sm text-slate mt-1">JPG, PNG or WebP — processed locally, never uploaded</p>
      </div>

      {original && (
        <div className="mt-8">
          <label className="block text-sm font-medium text-ink mb-2">
            Quality: {Math.round(quality * 100)}%
          </label>
          <input
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={quality}
            onChange={(e) => onQualityChange(Number(e.target.value))}
            className="w-full accent-teal"
          />

          <div className="grid sm:grid-cols-2 gap-5 mt-6">
            <div className="rounded-xl border border-line bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate mb-2">Original</p>
              <img src={original.url} alt="Original upload" className="rounded-lg w-full max-h-56 object-contain bg-paper-dim/30" />
              <p className="font-mono-tool text-sm mt-3 text-ink">{formatSize(original.size)}</p>
            </div>
            <div className="rounded-xl border border-teal/30 bg-teal/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-deep mb-2">Compressed</p>
              {compressed ? (
                <>
                  <img src={compressed.url} alt="Compressed result" className="rounded-lg w-full max-h-56 object-contain bg-white" />
                  <p className="font-mono-tool text-sm mt-3 text-teal-deep">
                    {formatSize(compressed.size)} {savings > 0 && `· ${savings}% smaller`}
                  </p>
                  <a
                    href={compressed.url}
                    download={`compressed-${original.name.replace(/\.\w+$/, "")}.jpg`}
                    className="mt-4 block text-center px-4 py-2.5 rounded-full bg-teal text-white text-sm font-semibold hover:bg-teal-deep transition-colors"
                  >
                    Download
                  </a>
                </>
              ) : (
                <p className="text-sm text-slate">Compressing…</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
