"use client";

import { useEffect, useState } from "react";

/** Vertically cycling words with a soft blur-slide transition. */
export default function RoleRotator({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="rotator" aria-live="polite">
      {words.map((w, idx) => {
        const offset = idx === i ? 0 : idx === (i - 1 + words.length) % words.length ? -100 : 100;
        return (
          <span
            key={w}
            aria-hidden={idx !== i}
            style={{
              transform: `translateY(${offset}%)`,
              opacity: idx === i ? 1 : 0,
              filter: idx === i ? "blur(0)" : "blur(4px)",
            }}
          >
            {w}
          </span>
        );
      })}
    </span>
  );
}
