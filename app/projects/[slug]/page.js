import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import projectsData from "@/lib/projects";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  return { title: project ? `${project.title} — Dawood Waheed` : "Project not found" };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) notFound();

  const href = project.link || project.prototype;

  return (
    <main className="relative min-h-screen overflow-hidden pt-24 pb-20">
      <div className="bg-grid" />
      <div className="blob" style={{ width: 420, height: 420, background: "var(--teal)", top: -140, left: -120 }} />
      <div className="container-x relative max-w-5xl">
        <Reveal>
          <Link href="/#projects" className="btn btn-ghost !min-h-0 !px-4 !py-2 text-sm">
            <ArrowLeft size={16} /> Back to projects
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="eyebrow mt-10"><i /> {project.category}</span>
          <h1 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
            <span className="grad-text">{project.title}</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">{project.description}</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="tag !text-sm">{t}</span>
          ))}
        </Reveal>
        {href && (
          <Reveal delay={0.35} className="mt-8">
            <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {project.link ? "Open live project" : "View prototype"} <ArrowUpRight size={18} />
            </a>
          </Reveal>
        )}

        <Reveal delay={0.4} className="mt-12">
          {project.screenshots?.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {project.screenshots.map((src, i) => (
                <a key={src} href={src} target="_blank" rel="noreferrer" className="card !p-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`${project.title} screenshot ${i + 1}`} className="h-64 w-full object-cover object-top" />
                </a>
              ))}
            </div>
          ) : (
            <div className="card text-center text-[var(--muted)]">Screenshots coming soon.</div>
          )}
        </Reveal>
      </div>
    </main>
  );
}
