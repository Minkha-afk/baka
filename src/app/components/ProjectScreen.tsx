import ClusterBeams from "./ClusterBeams";

/** Animated mini "product screens" — a living preview for each project. */
export default function ProjectScreen({ name }: { name: string }) {
  return (
    <div className="scr mt-5 bg-bg" aria-hidden="true">
      {/* browser chrome */}
      <div className="flex items-center gap-1.5 px-3 pt-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]/70" />
        <span className="ml-2 h-3 flex-1 rounded-full bg-fg/[0.06]" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-7">
        {name === "MedClarity" && <MedScreen />}
        {name === "Elevana" && <ClusterBeams />}
        {name === "AdAlign" && <AdScreen />}
      </div>
    </div>
  );
}

function MedScreen() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 p-3">
      {/* scanned report */}
      <div className="relative overflow-hidden rounded-lg bg-fg/[0.04] p-2.5">
        <div className="scr-scan" />
        <div className="space-y-1.5">
          <div className="scr-bar w-3/4" />
          <div className="scr-bar w-full" />
          <div className="scr-bar w-5/6" />
          <div className="scr-bar w-2/3" />
          <div className="scr-bar w-full" />
          <div className="scr-bar w-1/2" />
        </div>
      </div>
      {/* explanation + voice */}
      <div className="flex flex-col gap-2">
        <div className="scr-pop rounded-lg rounded-tl-sm bg-accent/10 p-2" style={{ ["--d" as string]: "0s" }}>
          <div className="scr-bar scr-shimmer w-full" />
          <div className="scr-bar scr-shimmer mt-1 w-2/3" />
        </div>
        <div className="scr-pop rounded-lg rounded-tl-sm bg-cyan/10 p-2" style={{ ["--d" as string]: "0.5s" }}>
          <div className="scr-bar scr-shimmer w-5/6" />
        </div>
        <div className="scr-wave mt-auto flex h-6 items-center gap-[3px]">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} style={{ ["--i" as string]: i, height: `${8 + ((i * 7) % 16)}px` }} />
          ))}
          <span className="ml-1 !w-auto !animate-none !bg-transparent font-mono text-[8px] text-faint">हिन्दी · বাংলা</span>
        </div>
      </div>
    </div>
  );
}

function AdScreen() {
  return (
    <div className="flex h-full items-center gap-3 p-3">
      {/* ad creative */}
      <div className="scr-pop flex h-full w-[30%] flex-col justify-between rounded-lg bg-violet/10 p-2" style={{ ["--d" as string]: "0s" }}>
        <div className="scr-bar w-4/5 !bg-violet/40" />
        <div className="h-8 rounded-md bg-violet/20" />
        <div className="h-3 w-1/2 rounded-full bg-violet/50" />
      </div>
      <div className="flex flex-col items-center gap-1 font-mono text-[8px] text-faint">
        <span className="text-violet">AI</span>
        <span className="block h-px w-8 bg-gradient-to-r from-violet to-accent" />
      </div>
      {/* generated landing page */}
      <div className="flex h-full flex-1 flex-col gap-1.5 rounded-lg bg-fg/[0.04] p-2">
        <div className="scr-pop h-6 rounded-md bg-accent/15" style={{ ["--d" as string]: "0.3s" }} />
        <div className="scr-pop scr-bar scr-shimmer w-3/4" style={{ ["--d" as string]: "0.6s" }} />
        <div className="scr-pop scr-bar scr-shimmer w-1/2" style={{ ["--d" as string]: "0.8s" }} />
        <div className="mt-auto grid grid-cols-3 gap-1.5">
          {[1, 1.2, 1.4].map((d) => (
            <div key={d} className="scr-pop h-7 rounded-md bg-fg/[0.07]" style={{ ["--d" as string]: `${d}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
