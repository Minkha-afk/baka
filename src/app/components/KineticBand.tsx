"use client";

import ScrollVelocity from "./lib/ScrollVelocity";

/** React Bits ScrollVelocity — giant type that speeds up & skews with your scroll. */
export default function KineticBand() {
  return (
    <section aria-hidden="true" className="relative py-10 sm:py-16">
      <ScrollVelocity
        texts={[
          <span key="a" className="k-fill">Automate · Containerize · Ship ✦</span>,
          <span key="b">Zero downtime · Every push ✦</span>,
        ]}
        velocity={60}
        numCopies={4}
        fadeEdges
        outlineAlternate
        skewWithVelocity={8}
        scaleWithVelocity={0.06}
        gap={48}
        fontSize="clamp(3rem, 9vw, 8.5rem)"
        fontWeight={700}
        color="var(--color-border-strong)"
        parallaxClassName="py-1"
        scrollerClassName="!font-display !tracking-[-0.04em]"
      />
    </section>
  );
}
