/** Minimal className joiner (shadcn `cn` stand-in, no tailwind-merge needed here). */
export function cn(...parts: Array<string | false | null | undefined | Record<string, boolean>>) {
  return parts
    .flatMap((p) => (p && typeof p === "object" ? Object.entries(p).filter(([, v]) => v).map(([k]) => k) : [p]))
    .filter(Boolean)
    .join(" ");
}
