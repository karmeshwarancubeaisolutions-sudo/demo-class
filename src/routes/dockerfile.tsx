import { createFileRoute } from "@tanstack/react-router";
import { CourseLayout } from "@/components/CourseLayout";
import { LessonShell } from "@/components/LessonShell";
import { CodeBlock } from "@/components/CodeBlock";

export const Route = createFileRoute("/dockerfile")({
  head: () => ({
    meta: [
      { title: "Write a Dockerfile — Annotated Node.js Example" },
      {
        name: "description",
        content: "Learn to write a production-ready Dockerfile with layer caching tips.",
      },
      { property: "og:title", content: "Write a Dockerfile" },
      {
        property: "og:description",
        content: "Annotated Node.js Dockerfile + layer caching best practices.",
      },
    ],
  }),
  component: DockerfilePage,
});

function DockerfilePage() {
  return (
    <CourseLayout>
      <LessonShell
        slug="dockerfile"
        title="Write a Dockerfile"
        intro="A Dockerfile is just a text file with instructions, read top-to-bottom. Each line creates a cached layer."
      >
        <h2 className="text-2xl font-bold">A real Node.js Dockerfile</h2>
        <p className="mt-2 text-muted-foreground">
          Save this as <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">Dockerfile</code>{" "}
          (no extension) in your project root.
        </p>

        <CodeBlock
          title="Dockerfile"
          language="dockerfile"
          code={`# 1. Start from an official tiny base image
FROM node:20-alpine

# 2. Set a working directory inside the container
WORKDIR /app

# 3. Copy ONLY package files first — leverages layer cache
COPY package*.json ./

# 4. Install dependencies (cached unless package.json changes)
RUN npm ci --omit=dev

# 5. Now copy the rest of your source code
COPY . .

# 6. Document the port your app listens on
EXPOSE 3000

# 7. Tell Docker what to run when the container starts
CMD ["node", "server.js"]`}
        />

        <h2 className="mt-10 text-2xl font-bold">📚 Layer caching — the #1 tip</h2>
        <p className="mt-3 text-muted-foreground">
          Docker caches each instruction. If a layer hasn't changed, it's reused — making
          rebuilds <strong>seconds</strong> instead of minutes.
        </p>
        <p className="mt-3 text-muted-foreground">
          That's why we copy <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">package.json</code>{" "}
          and run <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">npm ci</code>{" "}
          <em>before</em> copying source. Editing your code won't bust the dependency cache.
        </p>

        <h2 className="mt-10 text-2xl font-bold">🪶 .dockerignore</h2>
        <p className="mt-2 text-muted-foreground">
          Same idea as <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">.gitignore</code>.
          Stops <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">node_modules</code>{" "}
          from being copied into your image.
        </p>
        <CodeBlock
          title=".dockerignore"
          language="gitignore"
          code={`node_modules
npm-debug.log
.git
.env
.DS_Store
dist
*.md`}
        />

        <h2 className="mt-10 text-2xl font-bold">🎯 Multi-stage builds (bonus)</h2>
        <p className="mt-2 text-muted-foreground">
          Build in one stage, ship a tiny image in another. Common for compiled languages
          and frontend bundles.
        </p>
        <CodeBlock
          title="Dockerfile (multi-stage)"
          language="dockerfile"
          code={`FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
CMD ["node", "dist/server.js"]`}
        />
      </LessonShell>
    </CourseLayout>
  );
}
