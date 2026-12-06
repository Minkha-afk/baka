import { Icon, type IconName } from "./Icons";

const ROW_A: { label: string; icon: IconName }[] = [
  { label: "Docker Swarm", icon: "container" },
  { label: "Nginx", icon: "server" },
  { label: "CI/CD", icon: "workflow" },
  { label: "Next.js", icon: "code" },
  { label: "GraphQL", icon: "layers" },
  { label: "Node.js", icon: "terminal" },
  { label: "GCP", icon: "cloud" },
  { label: "MongoDB", icon: "database" },
  { label: "PM2", icon: "cpu" },
  { label: "Linux", icon: "terminal" },
];

const ROW_B: { label: string; icon: IconName }[] = [
  { label: "Zero-downtime deploys", icon: "zap" },
  { label: "Load balancing", icon: "globe" },
  { label: "Microservices", icon: "layers" },
  { label: "JWT & RBAC", icon: "shield" },
  { label: "Real-time Socket.IO", icon: "zap" },
  { label: "Health checks", icon: "check" },
  { label: "TypeScript", icon: "code" },
  { label: "Artillery load tests", icon: "rocket" },
  { label: "Git workflows", icon: "gitBranch" },
];

function Row({ items, reverse, dur }: { items: typeof ROW_A; reverse?: boolean; dur: string }) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <li key={it.label} className="chip whitespace-nowrap !px-4 !py-2 !text-[0.8rem]">
          <Icon name={it.icon} size={15} className="text-accent" />
          {it.label}
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={`marquee ${reverse ? "marquee-reverse" : ""}`}
      style={{ ["--dur" as string]: dur }}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}

/** Two counter-scrolling soft-UI tickers in an engraved tray. */
export default function Marquee() {
  return (
    <section aria-label="Technologies" className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
      <div className="card-inset rounded-[2rem] py-2">
        <Row items={ROW_A} dur="46s" />
        <Row items={ROW_B} reverse dur="54s" />
      </div>
    </section>
  );
}
