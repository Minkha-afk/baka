"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = ["booting cluster", "pulling images", "warming caches", "routing traffic", "ready"];
const NAME = "MINHAZUL";
const R = 72;
const C = 2 * Math.PI * R;

function markReady() {
  const root = document.documentElement;
  if (root.classList.contains("ready")) return;
  root.classList.add("ready");
  window.dispatchEvent(new Event("site:ready"));
}

/** Cinematic first-visit intro: progress ring + counter + letter rise, then a curtain wipe. */
export default function Preloader() {
  const [n, setN] = useState(0);
  const circle = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    // Failsafe: never leave the page gated if rAF is throttled (background tab, etc.).
    const failsafe = setTimeout(markReady, root.classList.contains("boot") ? 2800 : 120);
    if (!root.classList.contains("boot")) {
      // Repeat visit: no loader, but still let the hero choreography play.
      requestAnimationFrame(() => requestAnimationFrame(markReady));
      return () => clearTimeout(failsafe);
    }
    let raf = 0;
    const start = performance.now();
    const DUR = 1900;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / DUR);
      const eased = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      setN(Math.round(eased * 100));
      if (circle.current) circle.current.style.strokeDashoffset = String(C * (1 - eased));
      if (k < 1) raf = requestAnimationFrame(tick);
      else {
        try {
          sessionStorage.setItem("mic-boot", "1");
        } catch {}
        setTimeout(markReady, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(failsafe);
    };
  }, []);

  const step = STEPS[Math.min(STEPS.length - 1, Math.floor((n / 100) * (STEPS.length - 1) + 0.0001))];

  return (
    <div className="preloader" aria-hidden="true">
      <div className="flex flex-col items-center gap-9">
        <div className="pl-ring">
          <svg viewBox="0 0 168 168">
            <defs>
              <linearGradient id="pl-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0e8fb0" />
                <stop offset="55%" stopColor="#3b5bdb" />
                <stop offset="100%" stopColor="#6741d9" />
              </linearGradient>
            </defs>
            <circle
              ref={circle}
              cx="84"
              cy="84"
              r={R}
              fill="none"
              stroke="url(#pl-g)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C}
            />
          </svg>
          <span className="relative font-display text-4xl font-semibold tabular-nums text-fg">
            {String(n).padStart(2, "0")}
            <span className="text-lg text-faint">%</span>
          </span>
        </div>

        <div className="pl-word font-display text-3xl font-bold tracking-[0.3em] text-fg sm:text-4xl">
          {NAME.split("").map((ch, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              {ch}
            </span>
          ))}
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.25em] text-faint">
          <span className="text-accent">●</span> {step}
          <span className="caret" />
        </p>
      </div>
    </div>
  );
}
