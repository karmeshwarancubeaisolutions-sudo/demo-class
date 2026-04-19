import { createFileRoute } from "@tanstack/react-router";
import { Check, Server } from "lucide-react";
import { useEffect, useState } from "react";
import { CourseLayout } from "@/components/CourseLayout";
import { LessonShell } from "@/components/LessonShell";
import { CodeBlock } from "@/components/CodeBlock";

export const Route = createFileRoute("/deploy")({
  head: () => ({
    meta: [
      { title: "Deploy Docker to a VPS — Interactive Checklist" },
      {
        name: "description",
        content: "Deploy your Dockerized app to a VPS with a step-by-step checklist.",
      },
      { property: "og:title", content: "Deploy to a VPS" },
      {
        property: "og:description",
        content: "From SSH to live URL — the deployment checklist for students.",
      },
    ],
  }),
  component: DeployPage,
});

const checklist = [
  { id: "vps", text: "Get a VPS (DigitalOcean, Hetzner, Linode — $4–6/month)" },
  { id: "ssh", text: "SSH into the server with your key (no passwords!)" },
  { id: "user", text: "Create a non-root user with sudo" },
  { id: "firewall", text: "Enable UFW firewall: allow 22, 80, 443" },
  { id: "docker", text: "Install Docker (use the official script from Lesson 2)" },
  { id: "compose", text: "Verify docker compose works" },
  { id: "clone", text: "Clone your repo OR pull your image from the registry" },
  { id: "env", text: "Create a production .env file (chmod 600!)" },
  { id: "up", text: "Run docker compose up -d" },
  { id: "test", text: "curl localhost:3000 — confirm it responds" },
  { id: "domain", text: "Point your domain's A record at the VPS IP" },
  { id: "proxy", text: "Add Caddy or Nginx in front for HTTPS (auto SSL)" },
  { id: "backup", text: "Set up a nightly DB volume backup" },
  { id: "monitor", text: "Tail logs once and confirm everything is green" },
];

const KEY = "docker-deploy-checklist-v1";

function useChecklist() {
  const [state, setState] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      setState(JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch {}
  }, []);
  const toggle = (id: string) => {
    setState((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  };
  return { state, toggle };
}

function DeployPage() {
  const { state, toggle } = useChecklist();
  const done = checklist.filter((c) => state[c.id]).length;
  const pct = Math.round((done / checklist.length) * 100);

  return (
    <CourseLayout>
      <LessonShell
        slug="deploy"
        title="Deploy to a VPS"
        intro="The final boss. You'll take everything from the previous lessons and put your app on a real server people can visit."
      >
        <h2 className="text-2xl font-bold">🔌 Connect to your server</h2>
        <CodeBlock
          title="ssh"
          code={`ssh root@YOUR_SERVER_IP

# create a non-root user
adduser deploy
usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy

# from now on, log in as deploy
ssh deploy@YOUR_SERVER_IP`}
        />

        <h2 className="mt-10 text-2xl font-bold">🔥 Firewall basics</h2>
        <CodeBlock
          title="ufw"
          code={`sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
sudo ufw status`}
        />

        <h2 className="mt-10 text-2xl font-bold">🚢 Ship the app</h2>
        <CodeBlock
          title="deploy"
          code={`# Option A — pull a pre-built image
docker pull yourname/my-app:1.0
docker compose up -d

# Option B — clone your repo and build on the server
git clone https://github.com/you/your-app.git
cd your-app
docker compose up -d --build`}
        />

        <h2 className="mt-10 text-2xl font-bold">🔒 HTTPS with Caddy (one file)</h2>
        <p className="mt-2 text-muted-foreground">
          Caddy gives you free, auto-renewing SSL. Add it to your{" "}
          <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">compose.yaml</code>:
        </p>
        <CodeBlock
          title="caddy service"
          language="yaml"
          code={`  caddy:
    image: caddy:2-alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile
      - caddy-data:/data
    restart: unless-stopped

volumes:
  caddy-data:`}
        />
        <CodeBlock
          title="Caddyfile"
          language="caddyfile"
          code={`yourdomain.com {
  reverse_proxy web:3000
}`}
        />

        {/* Interactive checklist */}
        <div className="mt-12 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                <Server className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Deployment Checklist</h2>
                <p className="text-xs text-muted-foreground">Saved automatically. Tick as you go.</p>
              </div>
            </div>
            <span className="font-mono text-sm text-primary">
              {done}/{checklist.length}
            </span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary-glow transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>

          <ul className="mt-6 space-y-2">
            {checklist.map((item) => {
              const checked = !!state[item.id];
              return (
                <li key={item.id}>
                  <button
                    onClick={() => toggle(item.id)}
                    className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-smooth ${
                      checked
                        ? "border-success/40 bg-success/10 text-muted-foreground line-through"
                        : "border-border bg-surface hover:border-primary/40 hover:bg-surface-elevated"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded border ${
                        checked
                          ? "border-success bg-success text-success-foreground"
                          : "border-border"
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                    <span>{item.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {pct === 100 && (
            <div className="mt-6 rounded-lg border border-success/40 bg-success/10 p-4 text-center text-sm text-success">
              🎉 Your app is live! Share the URL with your class.
            </div>
          )}
        </div>
      </LessonShell>
    </CourseLayout>
  );
}
