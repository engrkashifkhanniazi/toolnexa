"use client";

import { useEffect, useState } from "react";

const FREE_LIMIT = 2;

export function useFreeUsage(toolKey: string) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(`toolnexa_usage_${toolKey}`);
    setCount(stored ? parseInt(stored, 10) : 0);
  }, [toolKey]);

  const recordUse = () => {
    setCount((prev) => {
      const next = (prev ?? 0) + 1;
      window.localStorage.setItem(`toolnexa_usage_${toolKey}`, String(next));
      return next;
    });
  };

  const remaining = count === null ? FREE_LIMIT : Math.max(0, FREE_LIMIT - count);
  const limitReached = count !== null && count >= FREE_LIMIT;

  return { remaining, limitReached, recordUse, limit: FREE_LIMIT, loaded: count !== null };
}
