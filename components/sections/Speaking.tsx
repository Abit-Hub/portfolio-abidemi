import Link from "next/link";
import Section from "../layout/Section";
import TalkList from "./TalkList";
import Button from "../ui/Button";
import { talks } from "../../lib/data/talks";
import { site } from "../../lib/data/site";

export default function Speaking() {
  return (
    <Section id="speaking" eyebrow="Speaking and community" title="Building developer communities in Ibadan">
      <p className="mb-12 text-lg leading-relaxed md:max-w-3xl">
        I&apos;ve led Google Developer Groups Ibadan since 2023 (co-lead in 2022). We&apos;ve run 60+ events, from
        DevFest and Build with AI to Google I/O Extended and Women Techmakers, and a mentorship program with 50+
        mentorships. In November 2026 I led DevFest Ibadan, our first paid edition, with 3,000+ attendees and partners
        including Google, Wema Bank (ALATPay) and Chowdeck.
      </p>
      <TalkList talks={talks.slice(0, 5)} />
      <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="md:max-w-xl">
          Want me at your event? I speak on building with Gemini, Firebase and Agent Development Kit, and on growing
          developer communities.
        </p>
        <div className="flex flex-wrap gap-3">
          {site.email && <Button href={`mailto:${site.email}?subject=Speaking%20invitation`}>Book me to speak</Button>}
          <Link href="/talks" className="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-foreground">
            All talks
          </Link>
        </div>
      </div>
    </Section>
  );
}
