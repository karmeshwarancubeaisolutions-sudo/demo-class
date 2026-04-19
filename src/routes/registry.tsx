import { createFileRoute } from "@tanstack/react-router";
import { CourseLayout } from "@/components/CourseLayout";
import { LessonShell } from "@/components/LessonShell";
import { CodeBlock } from "@/components/CodeBlock";

export const Route = createFileRoute("/registry")({
  head: () => ({
    meta: [
      { title: "Push to Docker Hub & Other Registries" },
      {
        name: "description",
        content: "Push images to Docker Hub, GHCR, ECR, or GCR.",
      },
      { property: "og:title", content: "Push to a Registry" },
      {
        property: "og:description",
        content: "Move your image off your laptop and onto the cloud.",
      },
    ],
  }),
  component: RegistryPage,
});

const registries = [
  { name: "Docker Hub", host: "docker.io", who: "The default. Free public images." },
  { name: "GitHub Container Registry", host: "ghcr.io", who: "Tied to your GitHub repo. Free for public images." },
  { name: "Amazon ECR", host: "*.dkr.ecr.*.amazonaws.com", who: "Best when deploying on AWS." },
  { name: "Google Artifact Registry", host: "*-docker.pkg.dev", who: "Best when deploying on GCP." },
];

function RegistryPage() {
  return (
    <CourseLayout>
      <LessonShell
        slug="registry"
        title="Push to a Registry"
        intro="Your image lives on your laptop. To deploy it, you need to push it somewhere your server can pull from."
      >
        <h2 className="text-2xl font-bold">📦 Docker Hub workflow</h2>
        <p className="mt-2 text-muted-foreground">
          Make a free account at{" "}
          <a className="text-primary underline" href="https://hub.docker.com">hub.docker.com</a>,
          then:
        </p>

        <CodeBlock
          title="login, tag, push"
          code={`# 1. Log in (interactive)
docker login

# 2. Tag your image with your username
docker tag my-app:1.0 yourname/my-app:1.0

# 3. Push it!
docker push yourname/my-app:1.0`}
        />

        <p className="mt-4 text-muted-foreground">
          On any other machine — your VPS, a teammate's laptop, a CI runner:
        </p>

        <CodeBlock
          title="pull anywhere"
          code={`docker pull yourname/my-app:1.0
docker run -d -p 3000:3000 yourname/my-app:1.0`}
        />

        <h2 className="mt-10 text-2xl font-bold">🏷 Tag like a pro</h2>
        <CodeBlock
          title="versioning"
          code={`docker tag my-app yourname/my-app:1.0.3
docker tag my-app yourname/my-app:latest

docker push yourname/my-app:1.0.3
docker push yourname/my-app:latest`}
        />
        <p className="mt-2 text-sm text-muted-foreground">
          Always push a <strong>specific version</strong>, not just <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">latest</code>.
          You'll thank yourself when you need to roll back.
        </p>

        <h2 className="mt-10 text-2xl font-bold">🌐 Other registries</h2>
        <div className="mt-3 space-y-2">
          {registries.map((r) => (
            <div key={r.name} className="rounded-xl border border-border bg-surface p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">{r.name}</h3>
                <code className="font-mono text-xs text-primary">{r.host}</code>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{r.who}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-10 text-2xl font-bold">📍 GitHub Container Registry example</h2>
        <CodeBlock
          title="push to ghcr.io"
          code={`# Use a GitHub Personal Access Token with write:packages
echo $GH_TOKEN | docker login ghcr.io -u yourname --password-stdin

docker tag my-app:1.0 ghcr.io/yourname/my-app:1.0
docker push ghcr.io/yourname/my-app:1.0`}
        />
      </LessonShell>
    </CourseLayout>
  );
}
