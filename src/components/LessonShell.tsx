import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { lessons } from "@/lib/lessons";
import { useProgress } from "@/lib/use-progress";

type Props = {
  slug: string;
  title: string;
  intro: string;
  children: React.ReactNode;
};

export function LessonShell({ slug, title, intro, children }: Props) {
  const { done, toggle } = useProgress();
  const isDone = !!done[slug];
  const idx = lessons.findIndex((l) => l.slug === slug);
  const prev = idx > 0 ? lessons[idx - 1] : null;
  const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
  const current = lessons[idx];

  return (
    <article className="mx-auto max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">
        Lesson {current.number} · {current.duration}
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{intro}</p>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-primary/40 via-border to-transparent" />

      <div className="prose prose-invert mt-8 max-w-none">{children}</div>

      <button
        onClick={() => toggle(slug)}
        className={`mt-12 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-4 text-sm font-medium transition-smooth ${
          isDone
            ? "border-success/40 bg-success/10 text-success"
            : "border-primary/40 bg-primary/10 text-foreground hover:bg-primary/20"
        }`}
      >
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-full ${
            isDone ? "bg-success text-success-foreground" : "border border-primary"
          }`}
        >
          {isDone && <Check className="h-3 w-3" />}
        </span>
        {isDone ? "Marked complete" : "Mark this lesson complete"}
      </button>

      <nav className="mt-8 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            to={prev.path}
            className="group flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 transition-smooth hover:border-primary/40"
          >
            <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowLeft className="h-3 w-3" /> Previous
            </span>
            <span className="font-medium">{prev.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            to={next.path}
            className="group flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 text-right transition-smooth hover:border-primary/40"
          >
            <span className="flex items-center justify-end gap-1.5 font-mono text-xs text-muted-foreground">
              Next <ArrowRight className="h-3 w-3" />
            </span>
            <span className="font-medium">{next.title}</span>
          </Link>
        ) : (
          <div className="rounded-xl border border-success/40 bg-success/10 p-4 text-center text-sm text-success">
            🎉 You finished the course!
          </div>
        )}
      </nav>
    </article>
  );
}
