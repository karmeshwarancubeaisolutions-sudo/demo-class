import { createFileRoute } from "@tanstack/react-router";
import { CourseLayout } from "@/components/CourseLayout";
import { LessonShell } from "@/components/LessonShell";
import { CodeBlock } from "@/components/CodeBlock";

export const Route = createFileRoute("/compose")({
  head: () => ({
    meta: [
      { title: "Docker Compose — Multi-Container Apps" },
      {
        name: "description",
        content: "Run a Node app with a Postgres database using Docker Compose.",
      },
      { property: "og:title", content: "Docker Compose" },
      {
        property: "og:description",
        content: "One YAML file, one command — multi-container apps made simple.",
      },
    ],
  }),
  component: ComposePage,
});

function ComposePage() {
  return (
    <CourseLayout>
      <LessonShell
        slug="compose"
        title="Docker Compose"
        intro="Real apps need more than one container — a web server, a database, maybe a cache. Compose orchestrates them with one YAML file."
      >
        <h2 className="text-2xl font-bold">A real example: Node.js + Postgres</h2>
        <p className="mt-2 text-muted-foreground">
          Save as <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">compose.yaml</code>{" "}
          next to your Dockerfile.
        </p>

        <CodeBlock
          title="compose.yaml"
          language="yaml"
          code={`services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/appdb
      NODE_ENV: production
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: appdb
    volumes:
      - db-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d appdb"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  db-data:`}
        />

        <h2 className="mt-10 text-2xl font-bold">🚀 Run everything</h2>
        <CodeBlock
          title="compose commands"
          code={`docker compose up -d           # start everything in background
docker compose logs -f web     # tail web service logs
docker compose ps              # see what's running
docker compose down            # stop & remove containers
docker compose down -v         # also delete volumes (WIPES DB)`}
        />

        <h2 className="mt-10 text-2xl font-bold">🪄 What just happened?</h2>
        <ul className="ml-6 mt-3 list-disc space-y-2 text-muted-foreground">
          <li>Compose built your <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">web</code> image and pulled <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">postgres:16</code>.</li>
          <li>Both containers join the same private network — <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">web</code> reaches Postgres at the hostname <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">db</code>.</li>
          <li>The named volume <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">db-data</code> persists database files even if you destroy the container.</li>
          <li><code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">depends_on</code> + healthcheck means web waits until Postgres is ready.</li>
        </ul>

        <div className="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-5 text-sm">
          <p className="font-semibold">⚠️ Never commit secrets</p>
          <p className="mt-1 text-muted-foreground">
            Move <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">POSTGRES_PASSWORD</code>{" "}
            into a <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">.env</code> file
            (and add it to .gitignore). Compose reads it automatically.
          </p>
        </div>
      </LessonShell>
    </CourseLayout>
  );
}
