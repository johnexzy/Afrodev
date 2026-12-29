export interface Role {
  period: string;
  company: string;
  title: string;
  description: string;
}

// Newest first. The home page shows the same list oldest first.
export const roles: Role[] = [
  {
    period: "2024–2026",
    company: "Alveum",
    title: "Senior Software Engineer",
    description:
      "I built Yohanna’s Bible search, referrals, and content processing services, and the AI service behind its prayer and audio features. I also worked on the calculations for KP Astro.",
  },
  {
    period: "2023–2024",
    company: "Niyo Group",
    title: "Senior Software Engineer & Technical Lead",
    description:
      "I led work on live learning features, moved video delivery from MP4 to HLS, and added transcription with Whisper.",
  },
  {
    period: "2023",
    company: "Nomba",
    title: "Senior Frontend Developer",
    description:
      "I rebuilt the marketing site and the flow for buying a payment terminal after Kudi rebranded as Nomba.",
  },
  {
    period: "2021–2023",
    company: "AfroLabs",
    title: "Co-founder & Blockchain Engineer",
    description:
      "I started AfroLabs with a small team. We built Web3bot, a wallet inside Discord, and MachoMara, a way to get donations to Maasai Mara landowners. MachoMara placed third at Hack the Mara in 2022.",
  },
  {
    period: "2020–present",
    company: "StartupList Africa",
    title: "Co-founder & CTO",
    description:
      "I architected the data engine that takes in company, investor, and funding records and publishes them. I also built the REST API and MCP tools, and I still run engineering.",
  },
  {
    period: "2016–2019",
    company: "UNNKONET",
    title: "Web & Mobile Developer",
    description:
      "Where I started. It was a PHP site with campus news for students at the University of Nigeria, Nsukka. It also had a birthday page and a GP calculator. I built a mobile app for it too.",
  },
];

// Newest first. Each link is the organiser's own event page.
export const talks = [
  {
    year: "2026",
    title: "Designing the Computer-Use Layer for an LLM",
    event: "DevFest Ilorin",
    href: "https://gdg.community.dev/events/details/google-gdg-ilorin-presents-devfest-ilorin-2026/",
  },
  {
    year: "2025",
    title: "Leveling Up from Junior to Experienced through Complexity",
    event: "DevFest Ilorin",
    href: "https://gdg.community.dev/events/details/google-gdg-ilorin-presents-devfest-ilorin-2025/",
  },
  {
    year: "2024",
    title: "Building Intelligent Recommendation Systems using PGVector and Google Gemini",
    event: "DevFest Ilorin",
    href: "https://gdg.community.dev/events/details/google-gdg-ilorin-presents-devfest-ilorin-2024/",
  },
];
