import Link from "next/link";
import Section from "../layout/Section";
import { moreWork, projects } from "../../lib/data/projects";

export default function Work() {
  return (
    <Section id="work" eyebrow="Selected work" title="Products I've built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col rounded-2xl border border-line p-6 transition-colors hover:border-foreground"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              {project.category} · {project.year}
            </p>
            <h3 className="mt-3 text-2xl font-semibold">
              <Link href={`/work/${project.slug}`}>
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-muted">{project.summary}</p>
            <p className="mt-5 font-mono text-xs text-muted">{project.stack.join(" · ")}</p>
            <div className="mt-5 flex gap-4 text-sm">
              <Link href={`/work/${project.slug}`} className="underline underline-offset-4">
                Details
              </Link>
              {project.link && (
                <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {project.link.label}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-10 text-muted">
        More work:{" "}
        {moreWork.map((item, i) => (
          <span key={item.title}>
            {item.href ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {item.title}
              </a>
            ) : (
              item.title
            )}
            {i < moreWork.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
    </Section>
  );
}
