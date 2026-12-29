import { blogOrigin } from "../utils/site";

export type WorkKind = "Product" | "Open source" | "Experiment" | "Client work";
export interface WorkProject {
  slug: string;
  title: string;
  category: string;
  kind: WorkKind;
  period: string;
  role: string;
  summary: string;
  description: string;
  visual:
    | "atlas"
    | "now"
    | "research"
    | "sync"
    | "pixels"
    | "native"
    | "voice"
    | "tools";
  details: { title: string; text: string }[];
  stack: string[];
  links: { label: string; href: string }[];
}

export const projects: WorkProject[] = [
  {
    slug: "startuplist-africa",
    title: "StartupList Africa",
    category: "Startup database",
    kind: "Product",
    period: "2020–present",
    role: "Co-founder & CTO",
    summary: "A database of African startups, funding rounds, and investors.",
    description:
      "I co-founded StartupList Africa in 2020 and architected the data engine behind its startup, investor, and funding directories.",
    visual: "atlas",
    details: [
      {
        title: "What goes in",
        text: "The pipeline takes in company, investor, and funding data and publishes it to the public catalog. Our team reviews every startup profile before it goes live, and each funding round page lists the publication behind it.",
      },
      {
        title: "Counting is the hard part",
        text: "A startup can belong to two sectors. A round can be announced without an amount. A founder can come from one country while the company is incorporated in another. We had to pick a rule for each case, and we publish all of them.",
      },
      {
        title: "For people and for agents",
        text: "You can search and filter the public pages. If you’d rather query the data, I built a REST API and MCP tools for companies, funding rounds, investors, and acquisitions.",
      },
    ],
    stack: ["Next.js", "PostgreSQL", "Data pipelines", "REST API", "MCP"],
    links: [
      { label: "Visit StartupList", href: "https://www.startuplist.africa" },
      {
        label: "How we count",
        href: "https://www.startuplist.africa/methodology",
      },
      {
        label: "Read the anniversary post",
        href: `${blogOrigin}/startuplist-africa-4yrs-anniversary`,
      },
    ],
  },
  {
    slug: "now",
    title: "Now",
    category: "macOS app",
    kind: "Open source",
    period: "2026",
    role: "Creator",
    summary:
      "A Mac clipboard manager with your last 7 clips and 30 days of searchable history.",
    description:
      "I kept copying something new before pasting the thing I’d copied first. Now opens your last 7 clips with the previous one already selected, so pressing Return gets it back.",
    visual: "now",
    details: [
      {
        title: "Pasting what you actually copied",
        text: "One copy can hold plain text, formatted text, a link, and an image. Now keeps them together, so the app you paste into can take the format it supports. Copy the same thing twice and it moves to the front of the list.",
      },
      {
        title: "Your clipboard stays on your Mac",
        text: "Your history is stored on the Mac and stays there. Clips expire after 30 days unless you keep them, and anything a password manager marks as hidden is skipped.",
      },
      {
        title: "The menu bar panel is the whole app",
        text: "Everything happens in one panel under the menu bar icon. It’s written in Swift, using only Apple’s own frameworks. If you give it Accessibility access, it pastes straight into the app you were using.",
      },
    ],
    stack: ["Swift", "SwiftUI", "AppKit", "SwiftData"],
    links: [
      {
        label: "Source & download",
        href: "https://github.com/johnexzy/now-macos",
      },
    ],
  },
  {
    slug: "oystack",
    title: "Oystack",
    category: "Research tool",
    kind: "Product",
    period: "In progress",
    role: "Creator",
    summary:
      "A workspace for reading papers, saving passages, and citing them in a draft.",
    description:
      "I’m building Oystack for a part of research that’s easy to lose track of. While reading a paper, you save a passage that matters. Later, when you need it in a draft, you need the passage and the paper it came from.",
    visual: "research",
    details: [
      {
        title: "From a PDF to a cited note",
        text: "Highlight a passage and it’s saved with its source. You can find it again in your collection, jump back to it in the paper, or drop it into a note with the citation attached.",
      },
      {
        title: "Asking questions of your papers",
        text: "The backend extracts the text from each document and indexes it in sections. When you ask a question, the answer links back to the sections it used.",
      },
      {
        title: "It began as something else",
        text: "The first version was for reviewing contracts. I’m still building this one, and still finding out which parts save people time.",
      },
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Vector search", "Python"],
    links: [
      {
        label: "Ask me about Oystack",
        href: "mailto:obajohn75@gmail.com?subject=Oystack",
      },
    ],
  },
  {
    slug: "peerplay",
    title: "PeerPlay",
    category: "Real-time web",
    kind: "Open source",
    period: "2023–2024",
    role: "Creator",
    summary:
      "Watch a video with someone who isn’t in the room.",
    description:
      "I built PeerPlay to watch the same video with a friend somewhere else. When one person pauses or skips ahead, the other player moves too. There’s a chat beside it, and a list of who’s watching.",
    visual: "sync",
    details: [
      {
        title: "When the players drift",
        text: "Two players never stay perfectly in step. If yours is less than 1.2 seconds off, PeerPlay leaves it alone and the video keeps playing. Past that, it jumps to match.",
      },
      {
        title: "A year later",
        text: "It took me several days to get this working. The next year, I saw that a designer had built almost the same thing in a few hours with AI tools. That made me rethink what I spend my time on, so I wrote about it.",
      },
    ],
    stack: ["Next.js", "TypeScript", "WebSockets", "React Player"],
    links: [
      { label: "Client repo", href: "https://github.com/johnexzy/PeerPlay" },
      {
        label: "Socket server",
        href: "https://github.com/johnexzy/PeerPlaySocket",
      },
      {
        label: "Read about real-time collaboration",
        href: `${blogOrigin}/building-real-time-collaborative-systems`,
      },
      {
        label: "What I wrote a year later",
        href: `${blogOrigin}/evolving-engineering-everything-hard-is-now-easy`,
      },
    ],
  },
  {
    slug: "useui",
    title: "UseUI",
    category: "Developer tool",
    kind: "Open source",
    period: "2026",
    role: "Creator",
    summary:
      "An MCP server that lets AI agents use Mac apps and browsers in the background.",
    description:
      "I built UseUI so an agent can click, type, and read in one window while I keep working in another. It reads macOS Accessibility controls, takes screenshots of a single window, and finds on-screen text with Apple Vision. A browser extension handles Chrome tabs.",
    visual: "native",
    details: [
      {
        title: "Finding the right window",
        text: "If a window has closed, or belongs to a different app, the call returns an error and stops there.",
      },
      {
        title: "Checking that a click worked",
        text: "Sending a click and seeing it work are two different things, so UseUI reports them separately. A result can come back confirmed, mismatched, or unverified, and the agent knows when to look again.",
      },
      {
        title: "You stay in control",
        text: "It checks which macOS permissions it has without setting off a prompt. It takes over the foreground only if you start it with that option, and you can turn on a marker that shows which window the agent is using.",
      },
    ],
    stack: ["Rust", "Swift", "MCP", "Apple Vision", "Chrome extension"],
    links: [
      {
        label: "View source",
        href: "https://github.com/johnexzy/useui",
      },
    ],
  },
  {
    slug: "xtts",
    title: "Fine-tuning XTTS v2",
    category: "Speech ML",
    kind: "Experiment",
    period: "2026",
    role: "Training & evaluation",
    summary:
      "Training a voice model to read the Bible without sounding flat.",
    description:
      "The XTTS v2 model I started from pronounced the words clearly, but the rhythm and pitch sounded flat to me. I grew the dataset from 324 clips of Genesis to 3,611 Bible clips, then compared how different versions read John 3:16.",
    visual: "voice",
    details: [
      {
        title: "Choosing the best model",
        text: "Validation loss was lowest at step 10,725. Training ran on to step 35,750, and by then the loss was 9.7% higher. I kept the earlier one.",
      },
      {
        title: "How I tested it",
        text: "It was a small test: 36 clips the model had never heard. I used measurements to narrow the options, then chose by ear. The audio is in the post, so you can listen and judge for yourself.",
      },
    ],
    stack: ["Python", "PyTorch", "XTTS v2", "Audio evaluation"],
    links: [
      {
        label: "Read & listen",
        href: `${blogOrigin}/fine-tuning-xtts-v2-for-more-natural-bible-narration`,
      },
    ],
  },
  {
    slug: "box-tools",
    title: "Box.tools",
    category: "Web tools",
    kind: "Product",
    period: "2024–present",
    role: "Creator",
    summary:
      "Convert an image, make a QR code, or change a PDF to another format, all without ads.",
    description:
      "One workday I had five websites open to convert images to WebP, make QR codes, and cut out backgrounds. Most of them were covered in ads. I built Box.tools so I could do all of it in one place.",
    visual: "tools",
    details: [
      {
        title: "What’s in it",
        text: "PDF converters, image tools, and a QR code generator. The site is built with Next.js, and jobs that need a server go to a FastAPI backend.",
      },
      {
        title: "What I’m building next",
        text: "Image and video tools, including a short-film workflow that keeps the same cast from the storyboard to the finished shots.",
      },
    ],
    stack: ["Next.js", "FastAPI", "TypeScript", "PostgreSQL"],
    links: [
      { label: "Visit Box.tools", href: "https://box.tools" },
      { label: "Read the launch post", href: `${blogOrigin}/box.tools-launch` },
    ],
  },
  {
    slug: "pixelator",
    title: "Pixelator",
    category: "Figma plugin",
    kind: "Open source",
    period: "2025–present",
    role: "Creator",
    summary:
      "A Figma plugin that rebuilds artwork from squares, sparks, or your own components.",
    description:
      "I was placing tiny squares by hand for a game UI and got fed up. Pixelator does it for you. Pick a layer, choose how big the pixels should be, and you get shapes you can still edit.",
    visual: "pixels",
    details: [
      {
        title: "I took features out first",
        text: "An early version had preview windows, several effects, and a choice of algorithms. It was overkill, so I cut it down to a simple slider.",
      },
      {
        title: "Then version 2.0 added a few back",
        text: "The first release only made squares. Since October 2026, it can also use sparks or a component from your file, and bend the pattern along a path you draw. You can reopen a result and change it.",
      },
      {
        title: "Who uses it",
        text: "Figma listed about 3,000 users in December 2026. The plugin has no network access, so your artwork isn’t sent anywhere.",
      },
    ],
    stack: ["TypeScript", "Figma Plugin API", "Canvas"],
    links: [
      {
        label: "Open in Figma",
        href: "https://www.figma.com/community/plugin/1480301312138175062/pixelator",
      },
      { label: "View source", href: "https://github.com/johnexzy/pixelator" },
      {
        label: "Read the launch post",
        href: `${blogOrigin}/introducing-pixelator-figma-plugin`,
      },
    ],
  },
];

export interface WorkRow {
  title: string;
  description: string;
  discipline: string;
  href?: string;
  status?: string;
  // Set only on work I wrote myself. It puts the row on the About timeline.
  period?: string;
}

export const afrolabs: WorkRow[] = [
  {
    title: "MachoMara",
    discipline: "Smart contracts",
    description:
      "Donations for Maasai Mara landowners, built to pay out over USSD and M-Pesa. Third place at Hack the Mara 2022.",
    href: "https://github.com/AfroLabsInc/marascan-contract",
  },
  {
    title: "Web3bot",
    period: "2022",
    discipline: "Discord bot",
    description:
      "Create a wallet, send tokens, and tip friends without leaving Discord. I wrote the bot and worked on its website.",
    href: "https://github.com/johnexzy/web3gg",
  },
  {
    title: "TokenPass",
    discipline: "Smart contracts",
    description:
      "Creators choose which token unlocks their content, and can charge a subscription for it. I wrote most of the contract and the app.",
    href: "https://github.com/johnexzy/tokenpass-contract",
  },
  {
    title: "Afro Apes",
    discipline: "NFT collection",
    description:
      "A collection of NFT apes dressed in the attire of African tribes. I started the contracts in December 2021, before AfroLabs, and wrote most of them and the website.",
    href: "https://github.com/johnexzy/afroapeContract",
  },
  {
    title: "NFTHuntr",
    discipline: "Frontend engineering",
    description:
      "A place to find upcoming NFT drops. I started the frontend and built much of its first version.",
    status: "Sunset",
  },
  {
    title: "Transaction watcher",
    period: "2023",
    discipline: "Backend engineering",
    description:
      "Watches wallets on Ethereum, Polygon, and BSC, and calls a webhook when money moves.",
    href: "https://github.com/AfroLabsInc/trx-watcher",
  },
];

export const smallWorks: WorkRow[] = [
  {
    title: "Diagram",
    period: "2026",
    discipline: "Developer tools",
    description:
      "Write Mermaid on one side, see the diagram on the other, then export it. Agents can use it too, through MCP.",
    href: "https://diagram.johnoba.com",
  },
  {
    title: "Call Room",
    period: "2024",
    discipline: "Real-time web",
    description:
      "Customer support calls in the browser. Callers wait in a live queue until a representative is free.",
    href: "https://github.com/johnexzy/call-room-backend",
  },
  {
    title: "Smart recommender",
    discipline: "Embeddings",
    description:
      "A recommendation API that compares Gemini embeddings in PostgreSQL.",
    href: "https://github.com/johnexzy/Smart-recommender",
  },
  {
    title: "pgvector + Gemini starter",
    discipline: "Developer tools",
    description:
      "A Next.js starter for storing and querying Gemini embeddings with pgvector.",
    href: "https://github.com/johnexzy/Nextjs-pgvector-starter-with-google-genai",
  },
  {
    title: "QRVerse",
    period: "2023",
    discipline: "Creative tools",
    description: "A generator for decorative QR codes, drawn as SVG.",
    href: "https://github.com/johnexzy/QRVerse",
  },
  {
    title: "SendUSDC",
    discipline: "Smart contracts",
    description:
      "Send USDC without holding any ETH. A separate wallet pays the gas, using EIP-3009.",
    href: "https://github.com/johnexzy/sendUsdc",
  },
  {
    title: "Web3 starter kit",
    period: "2022",
    discipline: "Developer tools",
    description:
      "A starter template for Quasar apps, with MetaMask and WalletConnect already set up.",
    href: "https://github.com/johnexzy/QuasarDapp",
  },
  {
    title: "NFT minter",
    period: "2021",
    discipline: "Smart contracts",
    description: "One of my first smart contracts, with a page for minting from it.",
    href: "https://github.com/johnexzy/nft-minter",
  },
  {
    title: "AnniBo",
    period: "2022",
    discipline: "Early AI experiments",
    description: "An early GPT-3 writing assistant with a browser extension.",
    href: "https://github.com/johnexzy/annibo",
  },
  {
    title: "Dalle-gen",
    discipline: "Creative tools",
    description:
      "A bot that makes images from prompts sent in Discord.",
    href: "https://github.com/johnexzy/Dalle-gen",
  },
];

export const collaborations: WorkRow[] = [
  {
    title: "Nomba",
    description:
      "The marketing site and the flow for buying a payment terminal, after Kudi became Nomba.",
    discipline: "Frontend engineering",
    href: "https://nomba.com",
  },
  {
    title: "Niyo Group",
    description:
      "Live learning features, HLS video, and transcription with Whisper. I led the work.",
    discipline: "Technical leadership",
    href: "https://niyo.co",
  },
  {
    title: "KP Astro / Alveum",
    description:
      "Chart calculations with Swiss Ephemeris, and readings generated from them. I started without knowing any of the rules.",
    discipline: "Backend engineering",
    href: `${blogOrigin}/from-zero-knowledge-to-kp-astro`,
  },
  {
    title: "BonBonPay",
    description:
      "Payment flows across the website, the mobile app, and the admin tools.",
    discipline: "Product engineering",
    status: "Sunset",
  },
  {
    title: "BitBata",
    description:
      "Bitcoin payment API for merchants. I worked on the frontend, including the live demo.",
    discipline: "Frontend engineering",
    status: "Sunset",
  },
  {
    title: "Victor Onazi",
    description:
      "A portfolio where a product designer publishes case studies.",
    discipline: "Web development",
    href: "https://www.victoronazi.com",
  },
  {
    title: "Kwara SAPZ",
    description:
      "The public programme website, and the tools for keeping it up to date.",
    discipline: "Web development",
    href: "https://kw.sapz.gov.ng",
  },
  {
    title: "Saphir",
    description:
      "A restaurant launch site with a waitlist and table reservations.",
    discipline: "Web development",
    href: "https://www.saphirrestaurant.com",
  },
];
