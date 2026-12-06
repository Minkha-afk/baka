"use client";

import type React from "react";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger delay in ms (applied as transition-delay). */
  delay?: number;
  /** Render element. Defaults to div. */
  as?: ElementType;
  className?: string;
  /** Only animate once (default true). */
  once?: boolean;
};

/**
 * Scroll-reveal wrapper. Adds `.reveal` and toggles `.is-visible`
 * via IntersectionObserver. Respects prefers-reduced-motion through CSS.
 * No external dependencies.
 */
export default function Reveal({
  children,
  delay = 0,
  as,
  className = "",
  once = true,
}: RevealProps) {
  const Tag = (as ?? "div") as "div";
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    // Hold entrance animations until the intro curtain lifts.
    const root = document.documentElement;
    const start = () => observer.observe(node);
    if (!root.classList.contains("js") || root.classList.contains("ready")) start();
    else window.addEventListener("site:ready", start, { once: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("site:ready", start);
    };
  }, [once]);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
