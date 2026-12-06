import { Icon } from "./Icons";
import Reveal from "./Reveal";
import SparkleButton from "./SparkleButton";
import TerminalAnim from "./TerminalAnim";
import RoleRotator from "./RoleRotator";
import CountUp from "./CountUp";
import Hero3DLazy from "./Hero3DLazy";
import CircularText from "./lib/CircularText";
import { profile, stats } from "../lib/data";

/** Splits a word into per-letter spans; `grad` paints one continuous gradient across letters. */
function Letters({ text, from, grad }: { text: string; from: number; grad?: boolean }) {
  const chars = text.split("");
  return (
    <span className="letters" aria-hidden="true">
      {chars.map((ch, i) => (
        <span
          key={i}
          className="letter"
          style={{
            ["--i" as string]: from + i,
            ...(grad
              ? {
                  backgroundImage:
                    "linear-gradient(100deg, #1e2740 0%, #2f3e8c 40%, #3b5bdb 75%, #6d86ff 100%)",
                  backgroundSize: `${chars.length * 100}% 100%`,
                  backgroundPosition: `${chars.length > 1 ? (i / (chars.length - 1)) * 100 : 0}% 0`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }
              : {}),
          }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

const floaters = [
  { label: "5 / 5 nodes healthy", icon: "server" as const, pos: "top-[8%] right-[2%]", anim: "animate-float", dot: true },
  { label: "p95 · 42ms", icon: "zap" as const, pos: "top-[40%] -right-2 sm:right-[-4%]", anim: "animate-float [animation-delay:-3s]" },
];

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  const restWords = rest;
  let idx = first.length;

  return (
    <header
      id="top"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-center px-5 sm:px-8 pt-32 pb-16 sm:pt-36"
    >
      {/* backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid" />
        <span className="orb-ring float-slower hidden md:block h-28 w-28 top-[30%] -left-24" />
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* LEFT — copy */}
        <div className="lg:col-span-6">
          {profile.available ? (
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full bg-bg raise-sm px-3.5 py-1.5 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-accent">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Open to opportunities
              </span>
            </Reveal>
          ) : null}

          <h1 className="mt-7 font-display text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.035em] text-fg sm:text-7xl xl:text-[5.4rem]">
            <span className="sr-only">{profile.name}</span>
            <Letters text={first} from={0} />
            <br />
            {restWords.map((w, wi) => {
              const el = (
                <span key={w} className="inline-block">
                  <Letters text={w} from={idx} grad />
                  {wi < restWords.length - 1 ? " " : ""}
                </span>
              );
              idx += w.length;
              return el;
            })}
          </h1>
          <div className="flourish mt-6" aria-hidden="true" />

          <Reveal delay={150}>
            <p className="mt-6 font-mono text-base text-accent sm:text-lg">
              <span className="text-faint">~/minkha $ </span>
              <span className="sr-only">{profile.role}</span>
              <span aria-hidden="true">
                <RoleRotator
                  words={["DevOps Engineer", "Full-Stack Developer", "CI/CD Automator", "Cloud & Infra Builder"]}
                />
              </span>
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-5 text-lg text-fg sm:text-xl">{profile.tagline}</p>
            <p className="mt-3 max-w-xl text-muted">{profile.summary.split(".")[0]}.</p>
          </Reveal>

          <Reveal delay={290}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#work" className="btn-primary magnetic">
                View my work
                <Icon name="arrowRight" size={18} />
              </a>
              <SparkleButton href={profile.resumeUrl} label="Résumé" download />
              <div className="flex items-center gap-3 sm:ml-2">
                {[
                  { href: profile.github, icon: "github" as const, label: "GitHub profile", ext: true },
                  { href: profile.linkedin, icon: "linkedin" as const, label: "LinkedIn profile", ext: true },
                  { href: `mailto:${profile.email}`, icon: "mail" as const, label: "Send an email", ext: false },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    {...(s.ext ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    aria-label={s.label}
                    className="magnetic flex h-[44px] w-[44px] items-center justify-center rounded-full bg-bg raise-sm text-muted transition hover:inset-sm hover:text-accent"
                  >
                    <Icon name={s.icon} size={19} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* RIGHT — 3D stage + floating console */}
        <div className="lg:col-span-6">
          <Reveal delay={120}>
            <div className="stage h-[360px] sm:h-[480px] lg:h-[560px]">
              <Hero3DLazy />
              <div className="stage-floor" aria-hidden="true" />

              {/* React Bits CircularText badge */}
              <div className="absolute left-0 top-[2%] hidden sm:block">
                <div className="rounded-full bg-bg p-1.5 raise">
                  <CircularText
                    text="OPEN TO WORK • DEVOPS • FULL-STACK • "
                    size={124}
                    fontSize={10.5}
                    fontWeight={600}
                    letterSpacing={1}
                    color="#3b5bdb"
                    spinDuration={18}
                    onHover="speedUp"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-bg inset-sm text-accent">
                      <Icon name="sparkles" size={18} />
                    </span>
                  </CircularText>
                </div>
              </div>

              {floaters.map((f) => (
                <div
                  key={f.label}
                  aria-hidden="true"
                  className={`absolute hidden sm:flex ${f.pos} ${f.anim} items-center gap-2 rounded-full bg-bg/80 raise-sm px-3.5 py-2 font-mono text-[11px] text-muted`}
                >
                  {f.dot ? <span className="live-dot" /> : <Icon name={f.icon} size={13} className="text-accent" />}
                  {f.label}
                </div>
              ))}

              {/* console overlaps the stage on desktop */}
              <div className="absolute bottom-0 left-0 hidden w-[340px] lg:block lg:-left-6">
                <Console />
              </div>
            </div>
          </Reveal>
          <div className="mt-6 lg:hidden">
            <Console />
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={360 + i * 80}>
            <div className="card card-hover rim tilt p-5">
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-bg inset-sm ${
                  i % 2 === 0 ? "text-accent" : "text-cyan"
                }`}
              >
                <Icon name={stat.icon} size={20} />
              </span>
              <p className="mt-3 font-display text-2xl text-fg sm:text-3xl">
                <CountUp value={stat.value} />
              </p>
              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="mx-auto mt-12 hidden flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-faint transition-colors hover:text-accent sm:flex"
      >
        <span className="relative h-10 w-6 rounded-full inset-sm">
          <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-accent animate-[scrollcue_1.8s_ease-in-out_infinite]" />
        </span>
        scroll
      </a>
    </header>
  );
}

function Console() {
  return (
    <div className="halo rounded-2xl">
      <div className="card-inset overflow-hidden rounded-2xl bg-bg">
        <div className="flex items-center px-5 pt-4 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          </div>
          <span className="flex-1 text-center font-mono text-xs text-faint">deploy.sh</span>
          <span className="flex w-[46px] items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider text-faint">
            <span className="live-dot" />
            live
          </span>
        </div>
        <div className="px-5">
          <div className="divider" />
        </div>
        <TerminalAnim />
      </div>
    </div>
  );
}
