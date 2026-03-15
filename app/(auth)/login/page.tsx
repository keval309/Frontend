"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { postApi } from "@/lib/apis";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  bio: string | null;
  createdAt: string;
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await postApi<AuthUser, { email: string; password: string }>(
        "/api/auth/login",
        { email: email.trim(), password }
      );
      if (data) router.push("/");
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { error?: { errorDescription?: string }; message?: string } } };
      const msg =
        ax.response?.data?.error?.errorDescription ??
        ax.response?.data?.message ??
        "Login failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  const inputClass = cn(
    "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-zinc-900 transition-colors",
    "placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/20 focus:border-zinc-400",
    "dark:bg-zinc-800/50 dark:border-zinc-600 dark:text-zinc-100 dark:placeholder:text-zinc-500",
    "dark:focus:ring-zinc-100/20 dark:focus:border-zinc-500 border-zinc-200 dark:border-zinc-700"
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100/80 px-4 dark:bg-zinc-950">
      <main className="w-full max-w-[400px] rounded-2xl border border-zinc-200/80 bg-white p-10 shadow-xl shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-none">
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Sign in to your account to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputClass}
              placeholder="••••••••"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="mt-2 w-full py-2.5 text-sm font-medium"
          >
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <p className="mt-8 border-t border-zinc-100 pt-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-zinc-900 hover:underline dark:text-zinc-50">
            Create account
          </Link>
        </p>
      </main>
    </div>
  );
}
