import { createFileRoute } from "@tanstack/react-router";
import { CourseLayout } from "@/components/CourseLayout";
import { LessonShell } from "@/components/LessonShell";
import { CodeBlock } from "@/components/CodeBlock";

export const Route = createFileRoute("/build-run")({
  head: () => ({
    meta: [
      { title: "Build & Run Docker Containers" },
      {
        name: "description",
        content: "Build images, run containers, manage their lifecycle.",
      },
      { property: "og:title", content: "Build & Run Containers" },
      {
        property: "og:description",
        content: "Essential Docker CLI commands every student should know.",
      },
    ],
  }),
  component: BuildRunPage,
});

function BuildRunPage() {
  return (
    <CourseLayout>
      <LessonShell
        slug="build-run"
        title="Build & Run"
        intro="Time to bring your Dockerfile to life. Two commands do 90% of the work: `build` and `run`."
      >
        <h2 className="text-2xl font-bold">🛠 Build the image</h2>
        <CodeBlock
          title="build"
          code={`# -t names ("tags") your image
# . means "use the Dockerfile in the current directory"
docker build -t my-app:1.0 .`}
        />

        <h2 className="mt-10 text-2xl font-bold">▶️ Run a container</h2>
        <CodeBlock
          title="run"
          code={`# -d  detached (in background)
# -p  publish container port 3000 to host port 3000
# --name give it a friendly name
docker run -d -p 3000:3000 --name web my-app:1.0`}
        />

        <p className="mt-3 text-muted-foreground">
          Open <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">http://localhost:3000</code>{" "}
          — your app is live.
        </p>

        <h2 className="mt-10 text-2xl font-bold">🔍 Inspect what's running</h2>
        <CodeBlock
          title="lifecycle commands"
          code={`docker ps                  # running containers
docker ps -a               # all containers (incl. stopped)
docker images              # all local images
docker logs -f web         # tail container logs
docker exec -it web sh     # open a shell inside`}
        />

        <h2 className="mt-10 text-2xl font-bold">🧹 Clean up</h2>
        <CodeBlock
          title="cleanup"
          code={`docker stop web
docker rm web
docker rmi my-app:1.0

# nuke everything unused (careful!)
docker system prune -a`}
        />

        <h2 className="mt-10 text-2xl font-bold">🌱 Environment variables</h2>
        <CodeBlock
          title="pass env vars"
          code={`docker run -d -p 3000:3000 \\
  -e NODE_ENV=production \\
  -e DATABASE_URL=postgres://... \\
  --name web my-app:1.0`}
        />

        <div className="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-5 text-sm">
          <p className="font-semibold">💡 Student exercise</p>
          <p className="mt-1 text-muted-foreground">
            Build the image, run it, change one line in your code, rebuild, and watch the
            cached layers fly by. Bonus: time both builds with{" "}
            <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">time docker build ...</code>.
          </p>
        </div>
      </LessonShell>
    </CourseLayout>
  );
}
