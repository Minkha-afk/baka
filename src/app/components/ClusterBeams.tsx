"use client";

import { forwardRef, useRef, type ReactNode } from "react";
import { AnimatedBeam } from "./lib/AnimatedBeam";
import { Icon, type IconName } from "./Icons";

const Node = forwardRef<HTMLDivElement, { icon: IconName; label: string; big?: boolean; children?: ReactNode }>(
  ({ icon, label, big }, ref) => (
    <div className="z-10 flex flex-col items-center gap-1">
      <div
        ref={ref}
        className={`grid place-items-center rounded-full bg-bg raise-sm text-accent ${big ? "h-12 w-12" : "h-9 w-9"}`}
      >
        <Icon name={icon} size={big ? 20 : 15} />
      </div>
      <span className="font-mono text-[9px] uppercase tracking-wider text-faint">{label}</span>
    </div>
  )
);
Node.displayName = "Node";

/** Elevana topology — 4 microservices streaming into a shared Atlas (Magic UI Animated Beam). */
export default function ClusterBeams() {
  const box = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const d = useRef<HTMLDivElement>(null);
  const db = useRef<HTMLDivElement>(null);

  const beam = { containerRef: box, toRef: db, pathColor: "#8993a8", pathOpacity: 0.25, pathWidth: 2, gradientStartColor: "#0e8fb0", gradientStopColor: "#3b5bdb", duration: 3.2 };

  return (
    <div ref={box} className="relative flex h-full w-full items-center justify-between px-6">
      <div className="flex flex-col gap-3">
        <Node ref={a} icon="shield" label="auth" />
        <Node ref={b} icon="layers" label="catalog" />
      </div>
      <Node ref={db} icon="database" label="atlas" big />
      <div className="flex flex-col gap-3">
        <Node ref={c} icon="code" label="learn" />
        <Node ref={d} icon="zap" label="chat" />
      </div>
      <AnimatedBeam {...beam} fromRef={a} curvature={-20} />
      <AnimatedBeam {...beam} fromRef={b} curvature={20} delay={0.6} />
      <AnimatedBeam {...beam} fromRef={c} curvature={-20} reverse delay={0.3} />
      <AnimatedBeam {...beam} fromRef={d} curvature={20} reverse delay={0.9} />
    </div>
  );
}
