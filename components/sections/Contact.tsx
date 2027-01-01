import Section from "../layout/Section";
import Button from "../ui/Button";
import { site } from "../../lib/data/site";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something.">
      <p className="text-lg leading-relaxed md:max-w-2xl">
        I&apos;m open to remote React and React Native roles, product builds through AbitHub, and speaking or workshop
        invitations. I usually reply within two working days.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        {site.email && <Button href={`mailto:${site.email}`}>Email me</Button>}
        {site.socials.map((s) => (
          <Button key={s.label} href={s.href} variant="ghost" external>
            {s.label}
          </Button>
        ))}
      </div>
    </Section>
  );
}
