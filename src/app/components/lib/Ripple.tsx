/* Adapted from Magic UI — Ripple (MIT, https://magicui.design/docs/components/ripple).
   Recoloured for soft-UI: accent-tinted rings instead of foreground. */
import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react";
import { cn } from "./cn";

interface RippleProps extends ComponentPropsWithoutRef<"div"> {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
}

export const Ripple = React.memo(function Ripple({
  mainCircleSize = 210,
  mainCircleOpacity = 0.24,
  numCircles = 8,
  className,
  ...props
}: RippleProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 select-none [mask-image:radial-gradient(closest-side,white_45%,transparent)]",
        className
      )}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 70;
        const opacity = mainCircleOpacity - i * 0.03;
        return (
          <div
            key={i}
            className="animate-ripple absolute rounded-full border bg-accent/10 shadow-xl"
            style={
              {
                "--i": i,
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animationDelay: `${i * 0.06}s`,
                borderStyle: "solid",
                borderWidth: "1px",
                borderColor: "color-mix(in oklab, var(--color-accent) 40%, transparent)",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) scale(1)",
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
});
Ripple.displayName = "Ripple";
