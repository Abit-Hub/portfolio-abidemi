export const site = {
  name: "Sikiru Abidemi Tiamiyu",
  shortName: "Abidemi",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://abidemidev.netlify.app",
  title: "Abidemi Tiamiyu: React and React Native engineer, GDG Ibadan Lead",
  description:
    "I build web and mobile products with React and React Native, founded AbitHub, and lead Google Developer Groups Ibadan.",
  // Left empty on purpose: set the public contact address you want to show.
  // While it is null, the email buttons are hidden.
  email: null as string | null,
  socials: [
    { label: "GitHub", href: "https://github.com/AbidemiT" },
    { label: "X", href: "https://x.com/Eeskay01" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tiamiyu-sikiru-abidemi" },
    { label: "DEV", href: "https://dev.to/abidemit" },
  ],
  tools: [
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Expo",
    "Supabase",
    "Firebase",
    "PostgreSQL",
    "Gemini API",
    "Tailwind CSS",
  ],
};
