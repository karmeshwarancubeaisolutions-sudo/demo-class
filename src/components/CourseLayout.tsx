import { Link, useLocation } from "@tanstack/react-router";
import { Container, Menu, X } from "lucide-react";
import { useState } from "react";
import { lessons } from "@/lib/lessons";
import { useProgress } from "@/lib/use-progress";

export function CourseLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { done } = useProgress();

  const completed = lessons.filter((l) => done[l.slug]).length;
  const pct = Math.round((completed / lessons.length) * 100);

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-glow shadow-glow">
              <Container className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight">Docker for Students</span>
              <span className="font-mono text-[10px] text-muted-foreground">
                CS Deployment 101
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-4 md:flex">
            <div className="flex items-center gap-2.5">
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary-glow transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {completed}/{lessons.length}
              </span>
            </div>
          </div>

          <button
            className="rounded-md border border-border p-2 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 lg:px-8">
        {/* Sidebar */}
        <aside
          className={`${
            open ? "block" : "hidden"
          } fixed inset-x-0 top-16 z-30 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-border bg-background p-4 lg:sticky lg:top-24 lg:block lg:h-[calc(100vh-7rem)] lg:w-64 lg:flex-shrink-0 lg:border-0 lg:p-0`}
        >
          <nav className="space-y-1">
            <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Lessons
            </p>
            {lessons.map((l) => {
              const active = location.pathname === l.path;
              const isDone = done[l.slug];
              return (
                <Link
                  key={l.slug}
                  to={l.path}
                  onClick={() => setOpen(false)}
                  className={`group flex items-start gap-3 rounded-lg border px-3 py-2.5 text-sm transition-smooth ${
                    active
                      ? "border-primary/40 bg-primary/10 text-foreground"
                      : "border-transparent text-muted-foreground hover:border-border hover:bg-surface hover:text-foreground"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold ${
                      isDone
                        ? "bg-success text-success-foreground"
                        : active
                        ? "bg-primary text-primary-foreground"
                        : "border border-border text-muted-foreground"
                    }`}
                  >
                    {isDone ? "✓" : l.number}
                  </span>
                  <span className="flex-1 leading-tight">
                    <span className="block font-medium">{l.title}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {l.duration}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <footer className="border-t border-border/60 mt-16">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center text-xs text-muted-foreground lg:px-8">
          Built with <span className="text-primary">♥</span> for CS students learning to ship.
        </div>
      </footer>
    </div>
  );
}
