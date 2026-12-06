import { Icon, type IconName } from "./Icons";

type Sat = { icon: IconName; angle: number };
const RINGS: { inset: string; dur: string; dir?: string; sats: Sat[] }[] = [
  { inset: "18%", dur: "18s", sats: [{ icon: "server", angle: 0 }, { icon: "cpu", angle: 180 }] },
  { inset: "6%", dur: "28s", dir: "reverse", sats: [{ icon: "cloud", angle: 45 }, { icon: "workflow", angle: 165 }, { icon: "terminal", angle: 285 }] },
  { inset: "-6%", dur: "40s", sats: [{ icon: "gitBranch", angle: 100 }, { icon: "shield", angle: 230 }, { icon: "globe", angle: 340 }] },
];

/** Orbiting tool constellation around a Docker core (pure CSS, GPU transforms). */
export default function Orbit() {
  return (
    <div className="orbit my-6" aria-hidden="true">
      {RINGS.map((r) => (
        <span key={r.inset} className="orbit-ring" style={{ ["--inset" as string]: r.inset }} />
      ))}
      {RINGS.map((r) => (
        <div
          key={`s-${r.inset}`}
          className="orbit-spin"
          style={{
            ["--inset" as string]: r.inset,
            ["--dur" as string]: r.dur,
            ["--dir" as string]: r.dir ?? "normal",
            ["--dir-rev" as string]: r.dir ? "normal" : "reverse",
          }}
        >
          {r.sats.map((s) => {
            const rad = (s.angle * Math.PI) / 180;
            return (
              <span
                key={s.icon}
                className="grid h-9 w-9 place-items-center rounded-full bg-bg raise-sm text-accent"
                style={{
                  left: `calc(${50 + 50 * Math.cos(rad)}% - 18px)`,
                  top: `calc(${50 + 50 * Math.sin(rad)}% - 18px)`,
                }}
              >
                <Icon name={s.icon} size={16} />
              </span>
            );
          })}
        </div>
      ))}
      <div className="orbit-core text-accent">
        <Icon name="container" size={30} />
      </div>
    </div>
  );
}
