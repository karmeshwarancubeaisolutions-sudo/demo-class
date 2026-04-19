import { createFileRoute } from "@tanstack/react-router";
import { CourseLayout } from "@/components/CourseLayout";
import { LessonShell } from "@/components/LessonShell";
import { CodeBlock } from "@/components/CodeBlock";

export const Route = createFileRoute("/install")({
  head: () => ({
    meta: [
      { title: "Install Docker — Linux, macOS, Windows" },
      {
        name: "description",
        content: "Install Docker on Linux, macOS and Windows with verify commands.",
      },
      { property: "og:title", content: "Install Docker" },
      {
        property: "og:description",
        content: "Step-by-step Docker setup for every major OS.",
      },
    ],
  }),
  component: InstallPage,
});

function InstallPage() {
  return (
    <CourseLayout>
      <LessonShell
        slug="install"
        title="Install Docker"
        intro="Pick your operating system. The end goal is the same: a working `docker` command in your terminal."
      >
        <h2 className="text-2xl font-bold">🐧 Linux (Ubuntu / Debian)</h2>
        <p className="mt-2 text-muted-foreground">The official convenience script — perfect for classroom VMs.</p>
        <CodeBlock
          title="install on Linux"
          code={`curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# run docker without sudo
sudo usermod -aG docker $USER
newgrp docker`}
        />

        <h2 className="mt-10 text-2xl font-bold">🍎 macOS</h2>
        <p className="mt-2 text-muted-foreground">
          Install <strong>Docker Desktop</strong> from{" "}
          <a className="text-primary underline" href="https://www.docker.com/products/docker-desktop/">
            docker.com
          </a>{" "}
          — pick the Apple Silicon or Intel build that matches your Mac.
        </p>
        <CodeBlock
          title="or via Homebrew"
          code={`brew install --cask docker
open -a Docker`}
        />

        <h2 className="mt-10 text-2xl font-bold">🪟 Windows</h2>
        <p className="mt-2 text-muted-foreground">
          Enable WSL2 first, then install Docker Desktop. Docker will run Linux containers
          inside WSL2 — no virtual machine fiddling required.
        </p>
        <CodeBlock
          title="enable WSL2 (PowerShell as Admin)"
          code={`wsl --install
# reboot, then download Docker Desktop from docker.com`}
        />

        <h2 className="mt-10 text-2xl font-bold">✅ Verify it works</h2>
        <p className="mt-2 text-muted-foreground">Run this on any OS — you should see a friendly hello.</p>
        <CodeBlock
          title="verify"
          code={`docker --version
docker run hello-world`}
        />

        <div className="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-5 text-sm">
          <p className="font-semibold">Troubleshooting tip</p>
          <p className="mt-1 text-muted-foreground">
            If <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">permission denied</code>{" "}
            on Linux, you forgot the <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">usermod</code>{" "}
            step. Log out and back in, or run <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">newgrp docker</code>.
          </p>
        </div>
      </LessonShell>
    </CourseLayout>
  );
}
