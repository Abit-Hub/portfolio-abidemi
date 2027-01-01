import Section from "../layout/Section";
import { site } from "../../lib/data/site";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineer, founder and community lead">
      <div className="grid gap-6 text-lg leading-relaxed md:max-w-3xl">
        <p>
          I&apos;m {site.name}, a frontend and mobile engineer with six years of shipping React, Next.js and React
          Native products. Right now I build stablecoin payment products for Yiksi, including the ToosPay mobile
          wallet, through Grone Studio.
        </p>
        <p>
          In December 2025 I founded AbitHub, a software team and training hub in Ibadan. We build for local
          businesses and train students and interns on real client work.
        </p>
        <p>
          Since 2023 I&apos;ve been Lead Organizer of Google Developer Groups Ibadan, a community of 5,000+
          developers. I care about taking tools like Gemini and Firebase to where developers live and study, and
          I&apos;m happiest when a workshop ends with people shipping something.
        </p>
      </div>
      <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tools I use most">
        {site.tools.map((tool) => (
          <li key={tool} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
            {tool}
          </li>
        ))}
      </ul>
    </Section>
  );
}
