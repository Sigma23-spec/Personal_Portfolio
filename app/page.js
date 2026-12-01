import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Calculator,
  CodeXml,
  Cpu,
  Database,
  FileDown,
  FlaskConical,
  Globe,
  GraduationCap,
  Hammer,
  Mail,
  MapPin,
  Receipt,
  Send,
  Smartphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import CardGlow from "@/components/CardGlow";
import Typewriter from "@/components/Typewriter";
import SkillBar from "@/components/SkillBar";
import Spotlight from "@/components/Spotlight";
import { GithubIcon, Icon, LinkedinIcon, PlayStoreIcon, XIcon } from "@/components/Icons";
import {
  accountingModules,
  androidApps,
  education,
  experience,
  personalInfo as me,
  skillGroups,
  skills,
  specializations,
  stats,
} from "@/lib/data";
import projects from "@/lib/projects";

const techStack = [
  "Kotlin", "Jetpack Compose", "MVVM / MVI", "Coroutines", "Room", "Hilt", "Next.js", "React",
  "React Native", "Node.js", "Express", "PostgreSQL", "MySQL", "MongoDB", "Firebase", "WebSockets", "LLMs", "AI Agents",
];

// Hero orbit: har node ek ring par angle (--a) par
const orbit = [
  { inset: "0%", speed: "46s", dir: "normal", cdir: "reverse", cls: "", nodes: [[Smartphone, 0], [CodeXml, 90], [Database, 180], [BrainCircuit, 270]] },
  { inset: "17%", speed: "34s", dir: "reverse", cdir: "normal", cls: "solid", nodes: [[Calculator, 30], [Globe, 150], [Cpu, 270]] },
];

function Heading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      <Reveal><span className="eyebrow"><i /> {eyebrow}</span></Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display mt-5 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.2}>
          <p className="mt-4 text-[var(--muted)]">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

function Social({ href, label, children }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="social">
      {children}
    </a>
  );
}

/* ------------------------------ HERO ------------------------------ */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="bg-grid" />
      <div className="blob" style={{ width: 480, height: 480, background: "var(--teal)", top: -140, left: -140 }} />
      <div className="blob" style={{ width: 420, height: 420, background: "var(--cyan)", bottom: -160, right: -100, animationDelay: "-6s" }} />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} style={{ "--x": `${(i * 53) % 100}%`, "--t": `${9 + (i % 6) * 2}s`, "--d": `${-(i * 1.3)}s`, "--s": `${2 + (i % 3)}px` }} />
        ))}
      </div>

      <div className="container-x relative grid items-center gap-14 sm:gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Reveal>
            <span className="eyebrow"><i /> Open to work</span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display mt-6 text-lg text-[var(--muted)] sm:text-xl">Hi, I&apos;m</p>
            <h1 className="font-display hero-title mt-1 text-[2.7rem] font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.4rem]">
              {me.name.split(" ")[0]} <span className="grad-text">{me.name.split(" ").slice(1).join(" ")}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-display mt-5 min-h-[2.2em] text-2xl font-semibold sm:text-3xl">
              <Typewriter words={me.roles} />
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--muted)]">{me.bio}</p>
          </Reveal>
          <Reveal delay={0.4} className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="btn btn-primary">Hire Me <ArrowRight size={18} /></a>
            <a href="#apps" className="btn btn-ghost"><PlayStoreIcon size={16} /> Android Apps</a>
            {me.resume && (
              <a href={me.resume} target="_blank" rel="noopener noreferrer" download="Dawood_Waheed_CV.pdf" className="btn btn-ghost">
                <FileDown size={17} /> Resume
              </a>
            )}
          </Reveal>
          <Reveal delay={0.5} className="mt-10 grid max-w-lg grid-cols-3 gap-4 sm:mt-12 sm:gap-6">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="font-display text-3xl font-bold text-[var(--teal-2)] sm:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs text-[var(--muted)] sm:text-sm">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.2} variant="zoom">
          <div className="orbit-wrap">
            {orbit.map((r, i) => (
              <div key={i} className={`ring ${r.cls}`} style={{ "--i": r.inset, "--s": r.speed, "--dir": r.dir, "--cdir": r.cdir }}>
                {r.nodes.map(([NodeIcon, a], j) => (
                  <div key={j} className="slot" style={{ "--a": `${a}deg` }}>
                    <div className="node" style={{ "--s": r.speed, "--cdir": r.cdir }}>
                      <span><NodeIcon size={22} /></span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
            <div className="ring" style={{ "--i": "30%", "--s": "20s", borderColor: "rgba(0,211,189,.5)" }} />
            <div className="conic" style={{ inset: "28%" }} />
            <div className="pulse-ring" />
            <div className="pulse-ring" style={{ "--d": "1.2s" }} />
            <div className="pulse-ring" style={{ "--d": "2.4s" }} />
            <div className="core">
              <span className="font-display text-5xl font-bold text-[#031512]">{me.initials}</span>
            </div>
            <div className="chip-float c1" style={{ "--d": "0s" }}>
              <PlayStoreIcon size={14} /> <span><b>{androidApps.filter((a) => a.status === "live").length} apps live</b><small>Google Play</small></span>
            </div>
            <div className="chip-float c2" style={{ "--d": "1.4s" }}>
              <Briefcase size={14} /> <span><b>Raccoon Tech</b><small>Android Dev</small></span>
            </div>
            <div className="chip-float c3" style={{ "--d": "2.6s" }}>
              <Receipt size={14} /> <span><b>Accounting</b><small>Software expert</small></span>
            </div>
          </div>
        </Reveal>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down"><i /></a>
    </section>
  );
}

/* ------------------------------ ABOUT ------------------------------ */
function About() {
  const current = experience.find((e) => e.current);
  return (
    <section id="about" className="section">
      <div className="container-x">
        <Heading eyebrow="About me" title={<>Code that ships. <span className="grad-text">Products that last.</span></>} />
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5 text-[1.05rem] leading-8 text-[var(--muted)]">
            {me.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.08} variant="left"><p>{p}</p></Reveal>
            ))}
          </div>
          <div className="grid content-start gap-5">
            {current && (
              <Reveal variant="right">
                <CardGlow className="now-card">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--teal-2)]">
                    <span className="live-dot" /> Currently working at
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-bold">{current.company}</h3>
                  <p className="text-[var(--muted)]">{current.position} · {current.period}</p>
                </CardGlow>
              </Reveal>
            )}
            <Reveal delay={0.1} variant="right">
              <CardGlow>
                <div className="icon-box"><GraduationCap size={24} /></div>
                <h3 className="font-display text-lg font-bold">Education</h3>
                {education.map((e) => (
                  <p key={e.degree} className="mt-1 text-sm text-[var(--muted)]">
                    <span className="text-[var(--text)]">{e.degree}</span><br />{e.institution} · {e.year}
                  </p>
                ))}
              </CardGlow>
            </Reveal>
            <Reveal delay={0.2} variant="right">
              <CardGlow>
                <div className="grid gap-3 text-sm">
                  <p className="flex items-center gap-3"><MapPin size={18} className="text-[var(--teal-2)]" />{me.location}</p>
                  <p className="flex items-center gap-3"><Mail size={18} className="text-[var(--teal-2)]" />
                    <a href={`mailto:${me.email}`} className="break-all hover:text-[var(--teal-2)]">{me.email}</a>
                  </p>
                </div>
              </CardGlow>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- SPECIALIZATION ------------------------- */
function LedgerMock() {
  const rows = [
    ["INV-1042", "Al-Madina Mart", "Sale", "48,290"],
    ["PUR-0388", "Shifa Pharma Dist.", "Purchase", "-21,750"],
    ["INV-1043", "Bright Electric Co.", "Sale", "36,400"],
    ["JV-0127", "Expiry write-off", "Journal", "-3,120"],
    ["INV-1044", "City Superstore", "Sale", "19,860"],
  ];
  return (
    <div className="ledger">
      <div className="ledger-head">
        <span className="dots"><i /><i /><i /></span>
        <span>General Ledger · Today</span>
      </div>
      <div className="ledger-kpis">
        {[["Revenue", "104,550"], ["Payables", "21,750"], ["Stock value", "1.2M"]].map(([l, v], i) => (
          <div key={l} style={{ "--d": `${i * 0.2}s` }}>
            <small>{l}</small><b>Rs {v}</b>
          </div>
        ))}
      </div>
      <div className="ledger-chart">
        {[40, 62, 48, 75, 58, 88, 70, 96, 66, 82].map((h, i) => (
          <i key={i} style={{ "--h": `${h}%`, "--d": `${i * 0.12}s` }} />
        ))}
      </div>
      <div className="ledger-rows">
        {rows.map((r, i) => (
          <div key={r[0]} className="ledger-row" style={{ "--d": `${i * 0.6}s` }}>
            <span className="text-[var(--teal-2)]">{r[0]}</span>
            <span className="truncate">{r[1]}</span>
            <span className="hidden sm:inline text-[var(--muted)]">{r[2]}</span>
            <span className={r[3].startsWith("-") ? "text-[var(--pink)]" : "text-[var(--text)]"}>{r[3]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Specialization() {
  const reno = projects.find((p) => p.slug === "reno-retail");
  return (
    <section id="specialization" className="section bg-[var(--bg-2)] overflow-hidden">
      <div className="container-x">
        <Heading
          eyebrow="Specialization"
          title={<>Accounting software for <span className="grad-text">real businesses</span></>}
          text="End-to-end accounting, POS and inventory systems tailored for marts, pharmaceutical businesses and electrical solution providers."
        />
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid gap-5">
            {specializations.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12} variant="left">
                <CardGlow className="flex gap-5 !p-5 sm:!p-6">
                  <div className="icon-box !mb-0 shrink-0"><Icon name={s.icon} size={24} /></div>
                  <div>
                    <h3 className="font-display text-xl font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{s.text}</p>
                  </div>
                </CardGlow>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} variant="right">
            <LedgerMock />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-wrap justify-center gap-2.5">
            {accountingModules.map((m, i) => (
              <span key={m} className="chip chip-pop" style={{ "--d": `${i * 0.05}s` }}>
                <i className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--teal-2)]" />{m}
              </span>
            ))}
          </div>
        </Reveal>
        {reno?.link && (
          <Reveal delay={0.2} className="mt-10 flex justify-center">
            <a href={reno.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Try RenoRetail live demo <ArrowUpRight size={18} />
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* --------------------------- ANDROID APPS --------------------------- */
function AppCard({ app, index }) {
  const live = app.status === "live";
  const testing = app.status === "testing";
  return (
    <CardGlow tilt className="app-card flex h-full flex-col" style={{ "--accent": app.accent }}>
      <div className="app-stage">
        <div className="app-halo" />
        <div className="app-phone" style={{ "--d": `${index * 0.7}s` }}>
          <div className="app-notch" />
          <div className="app-icon">
            {app.icon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={app.icon} alt={`${app.name} icon`} />
            ) : (
              <Icon name={app.glyph} size={34} />
            )}
          </div>
          <div className="app-lines"><b /><b /><b /></div>
          <div className="app-bars">
            {[0, 1, 2, 3, 4].map((k) => <i key={k} style={{ "--d": `${k * 0.15}s` }} />)}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2">
        <span className={`status ${live ? "live" : testing ? "testing" : "dev"}`}>
          {live ? (
            <><span className="live-dot" /> Live on Google Play</>
          ) : testing ? (
            <><FlaskConical size={13} /> Internal testing · Not live yet</>
          ) : (
            <><Hammer size={13} /> In development</>
          )}
        </span>
      </div>
      <h3 className="font-display mt-3 text-xl font-bold">{app.name}</h3>
      <p className="text-sm font-medium" style={{ color: app.accent }}>{app.tagline}</p>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{app.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {app.tags.map((t) => <span key={t} className="tag">{t}</span>)}
      </div>
      <div className="mt-auto pt-6">
        {app.playStore ? (
          <a href={app.playStore} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
            <PlayStoreIcon size={16} /> Get it on Google Play
          </a>
        ) : (
          <span className="btn btn-ghost w-full" aria-disabled="true">
            {live ? <><PlayStoreIcon size={16} /> Available on Google Play</> : <><PlayStoreIcon size={16} /> Coming soon to Google Play</>}
          </span>
        )}
      </div>
    </CardGlow>
  );
}

function AndroidApps() {
  const liveCount = androidApps.filter((a) => a.status === "live").length;
  return (
    <section id="apps" className="section overflow-hidden">
      <div className="blob" style={{ width: 380, height: 380, background: "var(--cyan)", left: -160, top: 120 }} />
      <div className="container-x relative">
        <Heading
          eyebrow="Android apps"
          title={<>Apps shipped to <span className="grad-text">Google Play</span></>}
          text={`AI-powered Android apps I have developed — ${liveCount} live on the Play Store, more in internal testing. Built end-to-end in Kotlin & Jetpack Compose.`}
        />
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {androidApps.map((app, i) => (
            <Reveal key={app.name} delay={i * 0.1} variant="zoom" className="h-full">
              <AppCard app={app} index={i} />
            </Reveal>
          ))}
        </div>
        {me.socialLinks.playStore && (
          <Reveal delay={0.2} className="mt-10 flex justify-center">
            <a href={me.socialLinks.playStore} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <PlayStoreIcon size={16} /> View all apps on Google Play <ArrowUpRight size={16} />
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ------------------------------ SKILLS ------------------------------ */
function Skills() {
  return (
    <section id="skills" className="section bg-[var(--bg-2)]">
      <div className="container-x">
        <Heading eyebrow="Skills" title={<>My <span className="grad-text">tech arsenal</span></>} text="Tools and technologies I use to build production-grade software." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.1}>
              <CardGlow className="h-full">
                <div className="icon-box"><Icon name={g.icon} size={24} /></div>
                <h3 className="font-display text-lg font-bold">{g.title}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </CardGlow>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="mt-8">
          <div className="card grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {skills.map((s, i) => <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 0.08} />)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- EXPERIENCE ---------------------------- */
function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x max-w-4xl">
        <Heading eyebrow="Experience" title={<>Where I&apos;ve <span className="grad-text">built things</span></>} />
        <div className="timeline">
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={i * 0.12} variant="left" className="timeline-item">
              <span className={`timeline-dot ${e.current ? "on" : ""}`} />
              <CardGlow>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="eyebrow !py-1 !text-[0.7rem]">{e.period}</span>
                  {e.current && <span className="status live"><span className="live-dot" /> Current</span>}
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold">{e.position}</h3>
                <p className="font-medium text-[var(--teal-2)]">{e.company}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{e.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </CardGlow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- PROJECTS ----------------------------- */
function Projects() {
  return (
    <section id="projects" className="section bg-[var(--bg-2)]">
      <div className="container-x">
        <Heading eyebrow="Featured work" title={<>Selected <span className="grad-text">projects</span></>} text="Business software, platforms and mobile apps I've designed and built." />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const href = p.link || p.prototype;
            return (
              <Reveal key={p.slug} delay={(i % 2) * 0.12}>
                <CardGlow tilt className="project-card flex h-full flex-col">
                  <div className="project-banner">
                    <span className="font-display">{p.title.split(" ")[0]}</span>
                    <div className="project-bars">
                      {[45, 70, 55, 85, 62, 95].map((h, k) => <i key={k} style={{ "--h": `${h}%`, "--d": `${k * 0.15}s` }} />)}
                    </div>
                  </div>
                  <span className="mt-5 text-xs uppercase tracking-[0.18em] text-[var(--teal-2)]">{p.category}</span>
                  <h3 className="font-display mt-2 text-2xl font-bold">
                    <Link href={`/projects/${p.slug}`} className="hover:text-[var(--teal-2)]">{p.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                        {p.link ? "Live project" : "View prototype"} <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <span className="btn btn-ghost" aria-disabled="true">Coming soon</span>
                    )}
                    <Link href={`/projects/${p.slug}`} className="btn btn-ghost">Details</Link>
                  </div>
                </CardGlow>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ CONTACT ------------------------------ */
function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden">
      <div className="blob" style={{ width: 440, height: 440, background: "var(--teal)", right: -160, top: 20 }} />
      <div className="container-x relative">
        <Reveal variant="zoom">
          <div className="contact-card">
            <div className="bg-grid" />
            <div className="relative text-center">
              <span className="eyebrow"><i /> Contact</span>
              <h2 className="font-display mx-auto mt-6 max-w-3xl text-3xl font-bold tracking-tight sm:text-6xl">
                Let&apos;s <span className="grad-text">get in touch</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[var(--muted)]">
                Open to Android and Full Stack developer roles. Feel free to reach out by email or connect with me on LinkedIn.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a href={`mailto:${me.email}`} className="btn btn-primary"><Send size={17} /> {me.email}</a>
                {me.resume && (
                  <a href={me.resume} target="_blank" rel="noopener noreferrer" download="Dawood_Waheed_CV.pdf" className="btn btn-ghost">
                    <FileDown size={17} /> Download Resume
                  </a>
                )}
              </div>
              <div className="mt-8 flex justify-center gap-3">
                <Social href={me.socialLinks.github} label="GitHub"><GithubIcon /></Social>
                <Social href={me.socialLinks.linkedin} label="LinkedIn"><LinkedinIcon /></Social>
                <Social href={me.socialLinks.twitter} label="X / Twitter"><XIcon /></Social>
                <Social href={me.socialLinks.playStore} label="Google Play"><PlayStoreIcon size={20} /></Social>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Spotlight />
      <Navbar name={me.name} initials={me.initials} />
      <main>
        <Hero />
        <div className="border-y border-[var(--line)] bg-[var(--bg-2)] py-5">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div key={k} className="marquee-track" aria-hidden={k === 1}>
                {techStack.map((t) => (
                  <span key={t} className="chip"><i className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--teal-2)]" />{t}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <About />
        <Specialization />
        <AndroidApps />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="border-t border-[var(--line)] bg-[var(--bg-2)] py-10">
        <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="logo-mark font-display">{me.initials}</span>
            <div>
              <div className="font-display font-bold">{me.name}</div>
              <div className="text-xs text-[var(--muted)]">{me.title} · {me.location}</div>
            </div>
          </div>
          <p className="text-xs text-[var(--muted)]">© {new Date().getFullYear()} {me.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
