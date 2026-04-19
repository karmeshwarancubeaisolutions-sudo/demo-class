import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, Layers, FileCode, Boxes, Cloud, Server, Rocket, ArrowRight, Terminal } from "lucide-react";
import { CourseLayout } from "@/components/CourseLayout";
import { LessonShell } from "@/components/LessonShell";
import { CodeBlock } from "@/components/CodeBlock";
import { lessons } from "@/lib/lessons";
import { useProgress } from "@/lib/use-progress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Docker for Students — Learn Container Deployment" },
      {
        name: "description",
        content:
          "A friendly Docker course for college students. Containers, Dockerfiles, Compose, registries, and VPS deployment — explained clearly.",
      },
      { property: "og:title", content: "Docker for Students" },
      {
        property: "og:description",
        content: "Zero to production with Docker — built for CS classrooms.",
      },
    ],
  }),
  component: Index,
});

const concepts = [
  {
    icon: Boxes,
    title: "Container",
    desc: "An isolated, lightweight process running your app — like a tiny VM, but starts in milliseconds.",
  },
  {
    icon: Layers,
    title: "Image",
    desc: "A snapshot blueprint that containers are created from. Built in layers, cached, and reusable.",
  },
  {
    icon: FileCode,
    title: "Dockerfile",
    desc: "A text recipe describing how to assemble your image — base OS, dependencies, code, and start command.",
  },
  {
    icon: Cloud,
    title: "Registry",
    desc: "A library where images live (e.g. Docker Hub). Push from your laptop, pull on your server.",
  },
  {
    icon: Server,
    title: "Compose",
    desc: "A YAML file to run multiple containers together — your app + database + cache, one command.",
  },
];

function Hero() {
  const { done } = useProgress();
  const completed = lessons.filter((l) => done[l.slug]).length;

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-50" style={{ background: "var(--gradient-hero)" }} />
      <div className="py-12 md:py-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
          <Terminal className="h-3 w-3" /> 7 lessons · ~66 minutes · hands-on
        </div>
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
          Ship code with <span className="text-gradient">Docker</span>.<br />
          <span className="text-muted-foreground">Built for students.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          A practical, classroom-ready walkthrough of containers, images, Compose, registries, and
          VPS deployment — with copy-paste commands and a checklist you can tick off.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/install"
            className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-glow px-6 py-3 font-medium text-primary-foreground shadow-glow transition-smooth hover:scale-[1.02]"
          >
            Start Lesson 2 — Install
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/deploy"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 font-medium transition-smooth hover:border-primary/40"
          >
            Jump to Deploy Checklist
          </Link>
          {completed > 0 && (
            <span className="font-mono text-xs text-muted-foreground">
              You're {completed}/{lessons.length} through 🎉
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function Index() {
  return (
    <CourseLayout>
      <Hero />

      <LessonShell
        slug="intro"
        title="Core Concepts"
        intro="Before we install anything, let's lock in five words you'll hear constantly."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {concepts.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="group rounded-xl border border-border bg-surface p-5 transition-smooth hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elegant"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            );
          })}
        </div>

        <h2 className="mt-10 text-2xl font-bold">Why containers?</h2>
        <p className="mt-3 text-muted-foreground">
          "It works on my machine" is a bug. Containers wrap your code <em>and</em> its
          environment together so it runs identically on your laptop, your friend's, and a
          $5 server in a datacenter.
        </p>

        <h2 className="mt-10 text-2xl font-bold">A quick mental model</h2>
        <p className="mt-3 text-muted-foreground">
          A <strong>Dockerfile</strong> is a recipe → you <strong>build</strong> it into an{" "}
          <strong>image</strong> → you <strong>run</strong> the image to start a{" "}
          <strong>container</strong> → you <strong>push</strong> the image to a{" "}
          <strong>registry</strong> → your server <strong>pulls</strong> and runs it.
        </p>

        <CodeBlock
          title="the 5-word flow"
          code={`Dockerfile → build → image → push → pull → run → 🚀`}
        />

        <div className="mt-10 rounded-xl border border-primary/30 bg-primary/5 p-5">
          <div className="flex items-start gap-3">
            <Rocket className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
            <div>
              <p className="font-semibold">Goal of this course</p>
              <p className="mt-1 text-sm text-muted-foreground">
                By Lesson 7 you'll have a real app running on a real server, deployed by you,
                using nothing but a terminal.
              </p>
            </div>
          </div>
        </div>
      </LessonShell>
    </CourseLayout>
  );
}
