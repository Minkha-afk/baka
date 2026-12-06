"use client";

import { useEffect, useState } from "react";
import { Dock, DockIcon } from "./lib/Dock";
import { Icon, type IconName } from "./Icons";
import { profile } from "../lib/data";

const items: { label: string; href: string; icon: IconName; ext?: boolean }[] = [
  { label: "Home", href: "#top", icon: "rocket" },
  { label: "Work", href: "#work", icon: "layers" },
  { label: "GitHub", href: profile.github, icon: "github", ext: true },
  { label: "LinkedIn", href: profile.linkedin, icon: "linkedin", ext: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
  { label: "Résumé", href: profile.resumeUrl, icon: "download", ext: true },
];

/** Magic UI dock, soft-UI skin — floats in after the hero, magnifies on hover. */
export default function SocialDock() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const nearBottom = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 160;
      setShow(window.scrollY > window.innerHeight * 0.7 && !nearBottom);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 left-1/2 z-[55] hidden -translate-x-1/2 transition-all duration-500 md:block ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
      }`}
    >
      <Dock iconMagnification={64} iconDistance={120} className="bg-bg raise-lg h-[62px] gap-3 px-3">
        {items.map((it) => (
          <DockIcon key={it.label} className="group relative bg-bg raise-sm text-muted transition-colors hover:text-accent">
            <a
              href={it.href}
              aria-label={it.label}
              {...(it.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="grid h-full w-full place-items-center"
            >
              <Icon name={it.icon} size={18} />
            </a>
            <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#2d3239] px-2 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
              {it.label}
            </span>
          </DockIcon>
        ))}
      </Dock>
    </div>
  );
}
