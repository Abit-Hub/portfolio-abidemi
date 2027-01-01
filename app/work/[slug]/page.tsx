import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { projects } from "../../../lib/data/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <Link href="/#work" className="text-sm text-muted hover:text-foreground">
          ← All work
        </Link>
        <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted">
          {project.category} · {project.year}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{project.title}</h1>
        <p className="mt-6 text-lg leading-relaxed">{project.summary}</p>
        <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">My role</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Stack</dt>
            <dd className="mt-1">{project.stack.join(", ")}</dd>
          </div>
        </dl>
        <h2 className="mt-10 text-xl font-semibold">What I built</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
          >
            {project.link.label}
          </a>
        )}
      </main>
      <Footer />
    </>
  );
}
