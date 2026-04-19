export type Lesson = {
  slug: string;
  number: number;
  title: string;
  short: string;
  duration: string;
  path: "/" | "/install" | "/dockerfile" | "/build-run" | "/compose" | "/registry" | "/deploy";
};

export const lessons: Lesson[] = [
  {
    slug: "intro",
    number: 1,
    title: "Intro — Core Concepts",
    short: "Containers, Images, Dockerfile, Registry & Compose explained.",
    duration: "8 min",
    path: "/",
  },
  {
    slug: "install",
    number: 2,
    title: "Install Docker",
    short: "Setup on Linux, macOS & Windows with verify commands.",
    duration: "6 min",
    path: "/install",
  },
  {
    slug: "dockerfile",
    number: 3,
    title: "Write a Dockerfile",
    short: "Annotated Node.js example with layer caching tips.",
    duration: "10 min",
    path: "/dockerfile",
  },
  {
    slug: "build-run",
    number: 4,
    title: "Build & Run",
    short: "Build images, run containers, manage their lifecycle.",
    duration: "8 min",
    path: "/build-run",
  },
  {
    slug: "compose",
    number: 5,
    title: "Docker Compose",
    short: "Multi-container apps — a real Node + Postgres example.",
    duration: "12 min",
    path: "/compose",
  },
  {
    slug: "registry",
    number: 6,
    title: "Push to a Registry",
    short: "Docker Hub workflow + alternatives (GHCR, ECR, GCR).",
    duration: "7 min",
    path: "/registry",
  },
  {
    slug: "deploy",
    number: 7,
    title: "Deploy to a VPS",
    short: "Interactive checklist students can tick off.",
    duration: "15 min",
    path: "/deploy",
  },
];
