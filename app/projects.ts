export const projects = [
  {
    name: "VeryFact",
    eyebrow: "AI fact checker",
    description:
      "A public, account-free fact checker for pasted text, article URLs, and screenshots. Uses Gemini and live search evidence to produce shareable reports with overall and per-claim verdicts, explanations, and source links.",
    stack: ["Java", "Spring Boot", "React", "TypeScript", "TailwindCSS", "PostgreSQL", "Gemini", "SerpApi", "Docker", "GitHub Actions"],
    variant: "fact-checker",
    liveDemo: "https://veryfact.onrender.com",
    previewImage: {
      src: "/vf1.png",
      width: 1512,
      height: 742,
      alt: "VeryFact homepage with text, article URL, and screenshot fact checking",
    },
    sourceCode: "https://github.com/kingsmark16/VeryFact",
  },
  {
    name: "College Rage",
    eyebrow: "Digital memory vault",
    description:
      "A place for preserving and reliving college photos and videos through an interactive gallery with music, with a secure admin dashboard for Dropbox backed media management and visitor analytics.",
    stack: ["TypeScript", "React", "ExpressJS", "NodeJS", "Prisma", "Docker", "Azure", "PostgreSQL"],
    variant: "gallery",
    liveDemo: "https://collegerage-fzahg5ekarathpf3.southeastasia-01.azurewebsites.net/",
    previewImage: {
      src: "/rage.webp",
      width: 1900,
      height: 937,
      alt: "College Rage interactive memory gallery preview",
    },
    sourceCode: "https://github.com/kingsmark16/CollegeRage",
  },
  {
    name: "MC.AI",
    eyebrow: "AI document assistant",
    description:
      "MC.AI is a full stack Retrieval Augmented Generation (RAG) application that converts PDF, DOCX, and TXT files into searchable knowledge bases, then provides grounded answers from the uploaded documents.",
    stack: ["React", "TypeScript", "NestJS", "NodeJS", "LangChain", "Vector Database"],
    variant: "ai",
    liveDemo: "https://mc.ai.mcanghel.fun/",
    previewImage: {
      src: "/mc.ai.png",
      width: 1917,
      height: 943,
      alt: "MC.AI document assistant preview",
    },
    sourceCode: "https://github.com/kingsmark16/mc.ai",
  },
  {
    name: "Redis Caching Rate Limiter with NestJS, Docker, and Nginx",
    eyebrow: "Scalable backend API",
    description:
      "Built a production-style backend API using NestJS, PostgreSQL (Prisma), Redis, Docker Compose, and Nginx. Implemented full CRUD task management with cache-aside Redis caching (TTL + invalidation), distributed rate limiting across multiple API replicas, health/readiness checks, request correlation IDs, centralized error handling, and HTTPS reverse proxying.",
    stack: ["TypeScript", "NestJS", "NodeJS", "Redis", "PostgreSQL", "Docker", "Nginx", "Prisma"],
    variant: "redis",
    liveDemo: null,
    previewImage: {
      src: "/redis-caching.png",
      width: 1837,
      height: 850,
      alt: "Redis caching and rate limiting Task API documentation",
    },
    sourceCode: "https://github.com/kingsmark16/Redis-caching-rate-limiter-with-nestjs-docker-and-nginx",
  },
  {
    name: "Heuristic Evaluation & Web Reporting Site",
    eyebrow: "Reporting site",
    description:
      "A single page report viewer that organizes evaluated systems, usability problems, task lists, a heuristic workbook, conclusions, and proposed interface improvements.",
    stack: ["JavaScript", "React", "TailwindCSS", "Vercel"],
    variant: "report",
    liveDemo: "https://hewrs.vercel.app",
    previewImage: {
      src: "/hue.webp",
      width: 1897,
      height: 931,
      alt: "Heuristic evaluation reporting site preview",
    },
    sourceCode: "https://github.com/kingsmark16/heuristic-evaluation-web-reporting-site",
  },
  {
    name: "ParsuWISE",
    eyebrow: "Integrated learning platform",
    description:
      "A unified learning platform that gives administrators, faculty members, and students the tools they need to manage, teach, learn, collaborate, and issue verifiable certificates.",
    stack: ["JavaScript", "React", "ExpressJS", "NodeJS", "Prisma", "PostgreSQL", "TailwindCSS", "Clerk", "Render"],
    variant: "capstone",
    liveDemo: "https://parsuwise.onrender.com/",
    previewImage: {
      src: "/cap6.webp",
      width: 1904,
      height: 935,
      alt: "ParsuWISE student dashboard preview",
    },
    sourceCode: "https://github.com/kingsmark16/PARSUWise",
  },
  {
    name: "Letterly",
    eyebrow: "Personalized message pages",
    description:
      "A platform for creating personalized webpages for heartfelt messages, celebrations, confessions, and meaningful occasions, then sharing them through a unique link.",
    stack: ["TypeScript", "NextJS", "NestJS", "NodeJS", "TailwindCSS", "PostgreSQL", "Better Auth", "Prisma", "Docker", "GitHub Actions"],
    variant: "message",
    status: "Currently in development",
    liveDemo: "https://letterly-staging.vercel.app",
    previewImage: {
      src: "/letterly-image.png",
      width: 1521,
      height: 728,
      alt: "Letterly homepage for creating personal pages with messages, memories, and questions",
    },
    sourceCode: "https://github.com/kingsmark16/Letterly",
  },
  {
    name: "Macooii",
    eyebrow: "AI personal assistant",
    description:
      "A Windows 11 personal AI assistant built in Rust with an animated voice console, local English, Filipino, and Taglish speech recognition and neural voice synthesis, public web research, approved document access, notes, explicit memory, and Codex, Gemini, or Ollama support.",
    stack: ["Rust", "SQLite", "Whisper", "OpenAI Codex", "Gemini", "Ollama"],
    variant: "assistant",
    liveDemo: null,
    previewImage: {
      src: "/ai-assistant.png",
      width: 1533,
      height: 823,
      alt: "Macooii Windows AI personal assistant animated voice console interface",
    },
    sourceCode: "https://github.com/kingsmark16/macooii",
  },
  {
    name: "Confession",
    eyebrow: "Pop art confession page",
    description:
      "A responsive, pop art confession page built with React and TypeScript. It combines a paginated love letter, music player, animated romantic garden, memory gallery, final yes or no moment, and an optional message form backed by Supabase.",
    stack: ["TypeScript", "React", "TailwindCSS", "Supabase", "Vite"],
    variant: "confession",
    liveDemo: "https://confession4u.mcanghel.fun",
    previewImage: {
      src: "/confession.png",
      width: 1512,
      height: 742,
      alt: "Confession pop art love letter homepage preview",
    },
    sourceCode: "https://github.com/kingsmark16/Confession",
  },
] as const;

export type Project = (typeof projects)[number];
