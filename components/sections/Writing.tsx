import Section from "../layout/Section";
import { articles, newsletterUrl } from "../../lib/data/writing";

export default function Writing() {
  return (
    <Section id="writing" eyebrow="Writing" title="Guides and notes">
      <p className="mb-10 text-lg leading-relaxed md:max-w-3xl">
        I write hands-on guides on building with Google AI, cloud and the web, and on running a developer community
        from Ibadan.
      </p>
      <ol className="divide-y divide-line border-y border-line">
        {articles.map((a) => (
          <li key={a.href}>
            <a
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-1 py-5 transition-colors hover:text-accent md:flex-row md:justify-between md:gap-6"
            >
              <span className="font-medium">{a.title}</span>
              <span className="shrink-0 font-mono text-sm text-muted">
                {a.platform} · {a.date}
              </span>
            </a>
          </li>
        ))}
      </ol>
      <p className="mt-8 flex flex-wrap gap-6 text-sm">
        <a href="https://dev.to/abidemit" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          All articles on DEV
        </a>
        {newsletterUrl && (
          <a href={newsletterUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Subscribe to my newsletter
          </a>
        )}
      </p>
    </Section>
  );
}
