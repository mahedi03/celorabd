"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { loginAdminWithEmail } from "@/lib/firebase";
import Container from "@/components/ui/Container";
import MonoEyebrow from "@/components/ui/MonoEyebrow";
import Button from "@/components/ui/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await loginAdminWithEmail(email.trim(), password);
    setLoading(false);
    if (!res.success) {
      setError(res.error || "Sign in failed. Check your credentials.");
      return;
    }
    router.replace("/admin");
  }

  return (
    <section className="flex min-h-screen items-center bg-canvas-dark py-16 text-canvas">
      <Container>
        <div className="mx-auto max-w-md rounded-[6px] border border-surface-3 bg-surface-1 p-8">
          <MonoEyebrow theme="dark" className="mb-4">
            CELERO ADMIN PORTAL
          </MonoEyebrow>
          <h1 className="type-display-md text-canvas">Sign in to Console.</h1>
          <p className="type-body-sm mt-2 text-ink-tertiary">
            Use your Firebase Email &amp; Password administrator account to
            manage blog articles and media gallery uploads.
          </p>

          {error ? (
            <div
              role="alert"
              className="mt-5 rounded-[6px] border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-200"
            >
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="type-mono-eyebrow block text-canvas"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@celerobd.com"
                className="mt-2 h-12 w-full rounded-[6px] border border-surface-3 bg-canvas-dark px-4 text-canvas placeholder:text-ink-tertiary focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="type-mono-eyebrow block text-canvas"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-2 h-12 w-full rounded-[6px] border border-surface-3 bg-canvas-dark px-4 text-canvas placeholder:text-ink-tertiary focus:border-primary focus:outline-none"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="w-full"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{loading ? "Signing in..." : "Sign In"}</span>
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
