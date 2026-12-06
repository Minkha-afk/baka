"use client";

import { useEffect, useRef, useState } from "react";

/** Counts numeric values up when scrolled into view; passes text through. */
export default function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const target = /^\d+$/.test(value) ? parseInt(value, 10) : null;
  const [n, setN] = useState(target ?? 0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (target === null || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    setN(0);
    let raf = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - k, 4);
          setN(Math.round(eased * target));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    obs.observe(ref.current);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return <span ref={ref}>{target === null ? value : n}</span>;
}
