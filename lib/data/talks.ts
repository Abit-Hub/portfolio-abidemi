export interface Talk {
  date: string;
  event: string;
  role: string;
}

// Newest first. Add slides or recording links as you upload them.
export const talks: Talk[] = [
  { date: "Nov 21, 2026", event: "DevFest Ibadan 2026", role: "Lead organizer; gave the opening address" },
  {
    date: "Nov 13 to 14, 2026",
    event: "DevFest Lagos 2026",
    role: "Codelab room host for six hands-on workshops, including Agent Development Kit, Antigravity and Angular",
  },
  { date: "Apr 2026", event: "Build with AI Ibadan 2026", role: "Organizer, with two neighbourhood editions and an Innovators Buildathon" },
  { date: "Nov 1, 2025", event: "DevFest Warri 2025", role: "Workshop: Integrating Firebase with Next.js" },
  { date: "Jul 2025", event: "APIConf Lagos 2025", role: "Talk: Going Multimodal with Agent Development Kit" },
  { date: "Jul 2025", event: "Build with AI at AltSchool Africa", role: "Host and session lead: Vertex AI, ADK, Gemini, Firebase Studio" },
  { date: "May 10, 2025", event: "Build with AI Ibadan 2025", role: "Live build: Integrating Firebase with Next.js" },
  { date: "Jul 20, 2024", event: "Google I/O Extended Ibadan", role: "Keynote: I/O 24 Updates" },
];
