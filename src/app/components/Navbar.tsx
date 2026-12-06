"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import SparkleButton from "./SparkleButton";
import { navLinks, profile } from "../lib/data";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

/** Decodes the label through random glyphs on hover — a terminal-style flourish. */
function ScrambleText({ text }: { text: string }) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  const run = () => {
    cancelAnimationFrame(raf.current);
    let frame = 0;
    const total = text.length * 3 + 6;
    const tick = () => {
      frame++;
      const settled = Math.floor((frame / total) * text.length * 1.2);
      setOut(
        text
          .split("")
          .map((c, i) => (i < settled || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (frame < total) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <span onMouseEnter={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

export default function Navbar() {
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  /* Scroll engine: compact morph, hide-on-down / show-on-up, robust scrollspy */
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const ids = navLinks.map((l) => l.href.slice(1));

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setCompact(y > 60);

      const delta = y - lastY;
      if (y < 120) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      lastY = y;

      // active = last section whose top passed 40% of viewport
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = `#${id}`;
      }
      // bottom of page → last link
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) current = `#${ids[ids.length - 1]}`;
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Slide the inset pill under the active link (re-measure after the morph settles) */
  useEffect(() => {
    const measure = () => {
      const list = listRef.current;
      const a = active ? list?.querySelector<HTMLAnchorElement>(`a[href="${active}"]`) : null;
      if (!list || !a) return setPill(null);
      // measure against the list itself (each <li> is positioned, so offsetLeft would be 0)
      const lr = list.getBoundingClientRect();
      const ar = a.getBoundingClientRect();
      setPill({ left: ar.left - lr.left, width: ar.width });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    const t = setTimeout(measure, 650);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [active, compact]);

  const closeMenu = () => setOpen(false);
  const show = !hidden || open;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div
        className={`nav-shell mx-auto ${compact ? "max-w-[860px] nav-compact" : "max-w-6xl"} ${
          show ? "" : "nav-hidden"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`relative flex items-center justify-between gap-3 rounded-full px-3 py-2 transition-all duration-500 sm:px-4 ${
            compact ? "bg-bg raise-lg" : "bg-bg raise"
          }`}
        >
          {/* monogram + wordmark */}
          <a href="#top" aria-label="Home" className="group flex items-center gap-3">
            <span className="relative grid h-[38px] w-[38px] place-items-center overflow-hidden rounded-2xl bg-bg inset-sm font-mono text-[0.72rem] font-bold tracking-tight text-accent transition-transform duration-500 group-hover:rotate-[-8deg]">
              MIC
            </span>
            <span
              className={`hidden font-mono text-sm font-semibold text-fg transition-all duration-500 sm:inline ${
                compact ? "lg:max-w-0 lg:opacity-0 lg:overflow-hidden" : "max-w-[140px]"
              }`}
            >
              Minkha<span className="text-faint">.dev</span>
            </span>
          </a>

          {/* links */}
          <ul ref={listRef} className="relative hidden items-center gap-0.5 lg:flex">
            <span
              aria-hidden="true"
              className="nav-pill"
              style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
            />
            {navLinks.map((link) => (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  aria-current={active === link.href ? "true" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 font-mono text-sm transition-colors duration-200 hover:text-accent ${
                    active === link.href ? "text-accent" : "text-muted"
                  }`}
                >
                  <ScrambleText text={link.label} />
                </a>
              </li>
            ))}
          </ul>

          {/* socials + résumé */}
          <div className="hidden items-center gap-2 lg:flex">
            <div
              className={`flex items-center gap-2 overflow-hidden transition-all duration-500 ${
                compact ? "max-w-0 opacity-0" : "max-w-[100px] opacity-100"
              }`}
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener"
                aria-label="GitHub profile"
                className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-bg raise-sm text-muted transition-all duration-200 hover:text-accent hover:inset-sm"
              >
                <Icon name="github" size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn profile"
                className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-bg raise-sm text-muted transition-all duration-200 hover:text-accent hover:inset-sm"
              >
                <Icon name="linkedin" size={18} />
              </a>
            </div>
            <SparkleButton href={profile.resumeUrl} label="Résumé" download size="compact" />
          </div>

          {/* hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-[42px] w-[42px] place-items-center rounded-2xl bg-bg raise-sm text-fg transition-all duration-200 hover:text-accent lg:hidden"
          >
            <Icon name={open ? "x" : "menu"} size={20} />
          </button>

          <span className="nav-progress" aria-hidden="true" />
        </nav>

        {/* mobile panel */}
        <div
          className={`card mt-2 origin-top p-3 transition-all duration-300 lg:hidden ${
            open ? "scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-95 opacity-0"
          }`}
        >
          <ul className="flex flex-col">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  tabIndex={open ? 0 : -1}
                  className={`flex min-h-[46px] items-center justify-between rounded-2xl px-3 font-mono text-base transition-colors duration-200 hover:text-accent ${
                    active === link.href ? "text-accent inset-sm" : "text-muted"
                  }`}
                >
                  {link.label}
                  <span className="text-xs text-faint">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="divider my-3" />
          <div className="flex items-center gap-2">
            <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub profile" tabIndex={open ? 0 : -1} onClick={closeMenu} className="grid h-[42px] w-[42px] place-items-center rounded-full bg-bg raise-sm text-muted hover:text-accent">
              <Icon name="github" size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn profile" tabIndex={open ? 0 : -1} onClick={closeMenu} className="grid h-[42px] w-[42px] place-items-center rounded-full bg-bg raise-sm text-muted hover:text-accent">
              <Icon name="linkedin" size={18} />
            </a>
            <SparkleButton href={profile.resumeUrl} label="Résumé" download onClick={closeMenu} className="ml-auto" size="compact" />
          </div>
        </div>
      </div>
    </header>
  );
}
