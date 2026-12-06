"use client";

import { useEffect, useState } from "react";

type Line = { text: string; kind: "cmd" | "info" | "ok" | "done" };

const LINES: Line[] = [
  { text: "git push origin main", kind: "cmd" },
  { text: "webhook received - pulling on 5 VPS", kind: "info" },
  { text: "docker compose build", kind: "ok" },
  { text: "swarm rolling update (multi-node)", kind: "ok" },
  { text: "nginx reverse proxy - reload", kind: "ok" },
  { text: "pm2 zero-downtime restart", kind: "ok" },
  { text: "deployed in 14s - 0 downtime", kind: "done" },
];

/** Self-typing CI/CD console that loops the deploy story. */
export default function TerminalAnim() {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    if (line >= LINES.length) {
      t = setTimeout(() => {
        setLine(0);
        setChars(0);
      }, 4200);
    } else if (chars < LINES[line].text.length) {
      const speed = LINES[line].kind === "cmd" ? 55 : 16;
      t = setTimeout(() => setChars((c) => c + 1), speed);
    } else {
      t = setTimeout(() => {
        setLine((l) => l + 1);
        setChars(0);
      }, LINES[line].kind === "cmd" ? 520 : 260);
    }
    return () => clearTimeout(t);
  }, [line, chars, reduce]);

  const shownLine = reduce ? LINES.length : line;
  const progress = Math.min(1, (shownLine + (reduce ? 0 : chars / (LINES[line]?.text.length || 1))) / LINES.length);
  const status = shownLine >= LINES.length ? "success" : shownLine === 0 ? "queued" : "running";

  return (
    <div className="font-mono text-[13px] leading-relaxed p-5" aria-label="Deploy log animation">
      <div className="min-h-[188px]">
        {LINES.map((l, i) => {
          if (i > shownLine) return null;
          const typing = !reduce && i === line;
          const text = typing ? l.text.slice(0, chars) : l.text;
          if (i === shownLine && !typing) return null;
          return (
            <p
              key={l.text}
              className={
                l.kind === "cmd"
                  ? "text-fg"
                  : l.kind === "info"
                  ? "text-muted"
                  : l.kind === "done"
                  ? "mt-2 font-semibold text-fg"
                  : "text-fg"
              }
            >
              {l.kind === "cmd" && <span className="text-faint">$ </span>}
              {l.kind === "info" && <span className="text-muted">-&gt; </span>}
              {l.kind === "ok" && <span className="text-accent">ok </span>}
              {l.kind === "done" && <span className="text-[#16a34a]">✔ </span>}
              {text}
              {(typing || (l.kind === "done" && shownLine >= LINES.length)) && (
                <span className="caret" />
              )}
            </p>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="pipe-bar flex-1">
          <span style={{ width: `${progress * 100}%` }} />
        </div>
        <span
          className={`text-[11px] uppercase tracking-[0.14em] ${
            status === "success" ? "text-[#16a34a]" : "text-faint"
          }`}
        >
          {status}
        </span>
      </div>
    </div>
  );
}
