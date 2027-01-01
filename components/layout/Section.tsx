import type { ReactNode } from "react";
import SectionReveal from "../animations/SectionReveal";

export default function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-24">
      <SectionReveal>
        <p className="mb-3 font-mono text-sm uppercase tracking-widest text-muted">{eyebrow}</p>
        <h2 className="mb-10 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
        {children}
      </SectionReveal>
    </section>
  );
}
