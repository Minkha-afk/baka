"use client";

import { useEffect, useRef } from "react";

/**
 * One global, delegated pointer engine:
 *  - spotlight vars (--mx/--my) on any `.card` / `.rim` under the cursor
 *  - 3D tilt on `.tilt`
 *  - magnetic pull on `.magnetic`
 *  - soft trailing cursor ring (fine pointers only)
 */
export default function PointerFx() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const root = document.documentElement;

    let tiltEl: HTMLElement | null = null;
    let magEl: HTMLElement | null = null;
    let x = -100, y = -100, rx = -100, ry = -100;
    let raf = 0;

    const resetTilt = () => {
      if (tiltEl) {
        tiltEl.style.setProperty("--rx", "0deg");
        tiltEl.style.setProperty("--ry", "0deg");
      }
      tiltEl = null;
    };
    const resetMag = () => {
      if (magEl) {
        magEl.style.setProperty("--tx", "0px");
        magEl.style.setProperty("--ty", "0px");
      }
      magEl = null;
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as Element | null;
      if (!t || !t.closest) return;

      if (fine) root.classList.add("cursor-on");

      const spot = t.closest<HTMLElement>(".card, .rim");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${x - r.left}px`);
        spot.style.setProperty("--my", `${y - r.top}px`);
      }

      if (!reduce) {
        const tl = t.closest<HTMLElement>(".tilt");
        if (tl !== tiltEl) resetTilt();
        if (tl) {
          tiltEl = tl;
          const r = tl.getBoundingClientRect();
          const px = (x - r.left) / r.width - 0.5;
          const py = (y - r.top) / r.height - 0.5;
          tl.style.setProperty("--ry", `${px * 7}deg`);
          tl.style.setProperty("--rx", `${-py * 7}deg`);
        }

        const mg = t.closest<HTMLElement>(".magnetic");
        if (mg !== magEl) resetMag();
        if (mg) {
          magEl = mg;
          const r = mg.getBoundingClientRect();
          const dx = x - (r.left + r.width / 2);
          const dy = y - (r.top + r.height / 2);
          mg.style.setProperty("--tx", `${dx * 0.22}px`);
          mg.style.setProperty("--ty", `${dy * 0.3}px`);
        }
      }

      const interactive = t.closest("a, button, [role='button'], .chip");
      root.classList.toggle("cursor-hover", !!interactive);
    };

    const onLeave = () => {
      root.classList.remove("cursor-on", "cursor-hover");
      resetTilt();
      resetMag();
    };

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    if (fine && !reduce) raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
