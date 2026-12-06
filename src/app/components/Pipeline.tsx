"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./Icons";

type Stage = { title: string; icon: IconName; detail: string; log: string };

const STAGES: Stage[] = [
  { title: "Commit", icon: "gitBranch", detail: "Branch, PR, review — trunk stays green.", log: "git push origin main" },
  { title: "Build", icon: "cpu", detail: "Multi-stage Docker builds, cached layers.", log: "docker build --target prod ." },
  { title: "Test", icon: "shield", detail: "TDD suites + Artillery load profiles.", log: "artillery run load.yml  ✔ p95 stable" },
  { title: "Ship", icon: "container", detail: "Webhook pull-and-deploy across 5 VPS.", log: "docker stack deploy -c stack.yml app" },
  { title: "Route", icon: "globe", detail: "Nginx reverse proxy + load balancing.", log: "nginx -s reload  ✔ upstreams healthy" },
  { title: "Observe", icon: "zap", detail: "PM2 / systemd, zero-downtime restarts.", log: "pm2 reload all  ✔ 0 downtime" },
];

/**
 * Scroll-pinned CI/CD pipeline: as you scroll, a light fills the track,
 * stages ignite one by one and the console reports each step.
 */
export default function Pipeline() {
  const outer = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const v = span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0;
      el.style.setProperty("--pp", v.toFixed(4));
      setP(Math.round(v * 1000) / 1000);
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

  const n = STAGES.length;
  const activeIdx = Math.min(n - 1, Math.floor(p * n * 0.999 + 0.0001));
  const lit = (i: number) => p >= i / (n - 1) - 0.02 || (i === 0 && p > 0.01);

  return (
    <section ref={outer} id="pipeline" aria-label="How I ship" className="relative h-[240vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">
                <span className="idx">✦</span>how i ship
              </span>
              <h2 className="grad-text mt-5 font-display text-3xl font-semibold sm:text-5xl">
                From commit to production
              </h2>
              <p className="mt-3 max-w-lg text-muted">
                Every push travels the same automated path. Scroll to run the pipeline.
              </p>
            </div>
            <div className="card-inset rounded-2xl px-5 py-3 text-right">
              <p className="mono-label">stage</p>
              <p className="font-display text-3xl tabular-nums text-fg">
                0{activeIdx + 1}
                <span className="text-lg text-faint"> / 0{n}</span>
              </p>
            </div>
          </div>

          {/* ---------- desktop: horizontal track ---------- */}
          <div className="relative mt-16 hidden md:block">
            <div className="pipe-track left-[8%] right-[8%] top-[34px] h-[6px]">
              <span className="pipe-fill" />
              {[0, 0.8, 1.6].map((d) => (
                <span key={d} className="pipe-packet" style={{ ["--d" as string]: `${d}s` }} />
              ))}
            </div>
            <ol className="relative grid grid-cols-6 gap-4">
              {STAGES.map((s, i) => (
                <li key={s.title} className={`pipe-step flex flex-col items-center text-center ${lit(i) ? "is-on" : ""}`}>
                  <span className={`pipe-node grid h-[74px] w-[74px] place-items-center rounded-2xl bg-bg raise text-faint ${lit(i) ? "is-on" : ""}`}>
                    <span className="pipe-icon">
                      <Icon name={s.icon} size={28} />
                    </span>
                  </span>
                  <div className="pipe-label mt-5">
                    <p className="font-mono text-[11px] text-faint">0{i + 1}</p>
                    <h3 className="font-display text-lg text-fg">{s.title}</h3>
                    <p className="mt-1 text-[13px] leading-snug text-muted">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* ---------- mobile: vertical track ---------- */}
          <div className="pipe-vertical relative mt-10 md:hidden">
            <div className="pipe-track bottom-6 left-[26px] top-6 w-[5px]">
              <span className="pipe-fill" />
            </div>
            <ol className="relative space-y-4">
              {STAGES.map((s, i) => (
                <li key={s.title} className={`pipe-step flex items-center gap-4 ${lit(i) ? "is-on" : ""}`}>
                  <span className={`pipe-node grid h-[56px] w-[56px] shrink-0 place-items-center rounded-2xl bg-bg raise-sm text-faint ${lit(i) ? "is-on" : ""}`}>
                    <span className="pipe-icon">
                      <Icon name={s.icon} size={22} />
                    </span>
                  </span>
                  <div className="pipe-label">
                    <h3 className="font-display text-base text-fg">{s.title}</h3>
                    <p className="text-[12.5px] leading-snug text-muted">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* live console line */}
          <div className="card-inset mt-12 flex items-center gap-3 overflow-hidden rounded-2xl px-5 py-4 font-mono text-[13px]">
            <span className="live-dot shrink-0" />
            <span className="text-faint">$</span>
            <span key={activeIdx} className="truncate text-fg animate-[fadeSlide_0.5s_ease]">
              {STAGES[activeIdx].log}
            </span>
            <span className="caret" />
            <span className="ml-auto hidden shrink-0 text-faint sm:inline">{Math.round(p * 100)}%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
