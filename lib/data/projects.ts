export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  year: string;
  stack: string[];
  highlights: string[];
  link?: { label: string; href: string };
}

export const projects: Project[] = [
  {
    slug: "yiksipay",
    title: "YiksiPay and YiksiPay for Merchants",
    category: "Payments",
    summary:
      "Client and admin dashboards for two live stablecoin payment products: wallets, transfers, swaps, QR payments at the counter, payouts, team roles and business verification.",
    role: "Frontend engineer (contract, through Grone Studio)",
    year: "2026",
    stack: ["React", "TypeScript", "Turborepo", "TanStack", "Tailwind CSS"],
    highlights: [
      "Built the client and admin dashboards as React apps in one Turborepo monorepo.",
      "Merchant flows for deposit addresses, QR posters, swaps, withdrawals and a second sign-off on team actions.",
      "Business verification (KYB) and role-based approvals.",
    ],
    link: { label: "yiksi.com", href: "https://yiksi.com" },
  },
  {
    slug: "toospay",
    title: "ToosPay",
    category: "Mobile wallet",
    summary:
      "A mobile wallet for paying and getting paid, in English and Somali, now in beta on iOS and Android. I work on the React Native app and built its payment-link page.",
    role: "React Native engineer (contract, through Grone Studio)",
    year: "2026",
    stack: ["React Native", "Expo", "TypeScript", "Firebase"],
    highlights: [
      "Multilingual app (i18n) in English and Somali.",
      "Built the payment-link web page.",
      "Contributed transactional email templates to the backend.",
    ],
  },
  {
    slug: "stockflow",
    title: "StockFlow",
    category: "Retail and AI",
    summary:
      "Inventory and sales for local shops: point of sale, barcode scanning, live profit dashboards and a Gemini reader that turns photos of handwritten ledgers into stock records.",
    role: "Founder and engineer, AbitHub",
    year: "2026",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Gemini API"],
    highlights: [
      "Used by a gadget store and a cotton wool producer and distributor.",
      "Role-based access and a full audit trail.",
      "Gemini-powered ledger photo reader, added in December 2026.",
    ],
    link: { label: "Live demo", href: "https://stockflowbyabit.netlify.app" },
  },
  {
    slug: "devfest-ibadan",
    title: "DevFest Ibadan website",
    category: "Community tooling",
    summary:
      "Ticketing and admin site for a 3,000+ attendee conference: admin email composer, reliable ticket emails, an \"I will be attending\" flyer generator, GA4 tracking and a thank-you wall.",
    role: "Contributor, GDG Ibadan",
    year: "2024 and 2026",
    stack: ["Next.js", "TypeScript", "NestJS", "Prisma"],
    highlights: [
      "Admin email composer with attachments and reliable ticket emails.",
      "Flyer generator so attendees can share that they're coming.",
      "GA4 tracking, landing-page SEO and a post-event thank-you wall.",
    ],
    link: { label: "GitHub", href: "https://github.com/gdg-ibadan01/devfest-Ibadan" },
  },
  {
    slug: "aiti",
    title: "aiti.ng",
    category: "Education",
    summary:
      "A learning platform and student dashboards for 500+ learners at the African Institute of Technology and Innovation.",
    role: "Full-stack developer",
    year: "2023 to 2024",
    stack: ["React", "Next.js"],
    highlights: [
      "Learning management system for 500+ students.",
      "Self-service dashboards for course materials and grades.",
    ],
    link: { label: "aiti.ng", href: "https://aiti.ng" },
  },
  {
    slug: "baseline",
    title: "Baseline",
    category: "Personal product",
    summary:
      "My own tennis training log: players log each session and how it felt, coaches send notes back, and a weekly view shows progress.",
    role: "Maker",
    year: "2026",
    stack: ["Mobile web app"],
    highlights: [
      "Shared log between players and coaches.",
      "Weekly progress view.",
    ],
    link: { label: "Live site", href: "https://tennisbaseline.netlify.app" },
  },
];

export const moreWork = [
  { title: "Sail Wellness (iOS)", href: "https://apps.apple.com/ng/app/sail-wellness-ai-nutritionist/id6739949963" },
  { title: "MakeWay (iOS)" },
  { title: "Galopy logistics platform" },
  { title: "AbitHub co-working booking system" },
];
