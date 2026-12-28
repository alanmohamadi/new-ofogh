"use client";

import { useCallback, useEffect, useState } from "react";

type Options = {
  count: number;
  autoPlay?: boolean;
  interval?: number;
};

export function useSlider({ count, autoPlay = true, interval = 3000 }: Options) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = Math.max(1, count);
  const curr = Math.min(index, total - 1);
  const playing = autoPlay && !paused && total > 1;

  const goTo = useCallback(
    (i: number) => setIndex(((i % total) + total) % total),
    [total],
  );
  const next = useCallback(
    () => setIndex((p) => (Math.min(p, total - 1) + 1) % total),
    [total],
  );
  const prev = useCallback(
    () => setIndex((p) => (Math.min(p, total - 1) - 1 + total) % total),
    [total],
  );

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(next, interval);
    return () => clearTimeout(id);
  }, [playing, curr, interval, next]);

  return { curr, playing, goTo, next, prev, setPaused };
}