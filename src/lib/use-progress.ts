import { useEffect, useState } from "react";

const KEY = "docker-course-progress-v1";

function read(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function useProgress() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setDone(read());
    const onStorage = () => setDone(read());
    window.addEventListener("storage", onStorage);
    window.addEventListener("docker-progress-change", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("docker-progress-change", onStorage);
    };
  }, []);

  const toggle = (slug: string) => {
    const next = { ...read(), [slug]: !read()[slug] };
    window.localStorage.setItem(KEY, JSON.stringify(next));
    setDone(next);
    window.dispatchEvent(new Event("docker-progress-change"));
  };

  const set = (slug: string, value: boolean) => {
    const next = { ...read(), [slug]: value };
    window.localStorage.setItem(KEY, JSON.stringify(next));
    setDone(next);
    window.dispatchEvent(new Event("docker-progress-change"));
  };

  return { done, toggle, set };
}
