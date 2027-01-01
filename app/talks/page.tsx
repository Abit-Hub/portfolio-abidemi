import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import TalkList from "../../components/sections/TalkList";
import { talks } from "../../lib/data/talks";

export const metadata: Metadata = {
  title: "Talks and workshops",
  description: "Talks, workshops and events by Abidemi Tiamiyu, Lead Organizer of GDG Ibadan.",
};

export default function TalksPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-32">
        <Link href="/#speaking" className="text-sm text-muted hover:text-foreground">
          ← Back
        </Link>
        <h1 className="mb-4 mt-6 text-4xl font-semibold tracking-tight md:text-5xl">Talks and workshops</h1>
        <p className="mb-12 text-lg text-muted md:max-w-2xl">
          Sessions I&apos;ve given, hosted or organized, newest first. I speak on building with Gemini, Firebase and
          Agent Development Kit, and on growing developer communities.
        </p>
        <TalkList talks={talks} />
      </main>
      <Footer />
    </>
  );
}
