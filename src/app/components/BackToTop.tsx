"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";

const R = 22;
const C = 2 * Math.PI * R;

/** Floating neumorphic back-to-top button with a circular progress ring. */
export default function BackToTop() {
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const visible = p > 0.08;

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`magnetic fixed bottom-6 right-6 z-[60] grid h-14 w-14 place-items-center rounded-full bg-bg raise text-accent transition-all duration-500 hover:inset-sm ${
        visible ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-75"
      }`}
    >
      <svg
        className="absolute inset-0 -rotate-90"
        viewBox="0 0 56 56"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="btt-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-cyan)" />
            <stop offset="100%" stopColor="var(--color-violet)" />
          </linearGradient>
        </defs>
        <circle
          cx="28"
          cy="28"
          r={R}
          fill="none"
          stroke="url(#btt-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - p)}
        />
      </svg>
      <Icon name="arrowUp" size={20} />
    </a>
  );
}
