"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { postApi } from "@/lib/apis";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const PASSWORD_MIN = 8;
const PASSWORD_RULES = {
  length: (s: string) => s.length >= PASSWORD_MIN,
  upper: (s: string) => /\p{Lu}/u.test(s),
  lower: (s: string) => /\p{Ll}/u.test(s),
  number: (s: string) => /\d/.test(s),
  special: (s: string) => /[!@#$%^&*(),.?":{}|<>_\-+=[\]\\/'`~;]/.test(s),
};

function validatePassword(p: string): string[] {
  const errors: string[] = [];
  if (!PASSWORD_RULES.length(p)) errors.push(`At least ${PASSWORD_MIN} characters`);
  if (!PASSWORD_RULES.upper(p)) errors.push("One uppercase letter");
  if (!PASSWORD_RULES.lower(p)) errors.push("One lowercase letter");
  if (!PASSWORD_RULES.number(p)) errors.push("One number");
  if (!PASSWORD_RULES.special(p)) errors.push("One special character");
  return errors;
}

type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  bio: string | null;
  createdAt: string;
};

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const passwordErrors = password ? validatePassword(password) : [];
  const confirmMismatch = confirmPassword && password !== confirmPassword;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (passwordErrors.length > 0 || confirmMismatch) return;
    setLoading(true);
    try {
      const { data } = await postApi<AuthUser, {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
        confirmPassword: string;
      }>("/api/auth/register", {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password,
        confirmPassword,
      });
      if (data) router.push("/");
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { error?: { errorDescription?: string }; message?: string } } };
      const msg =
        ax.response?.data?.error?.errorDescription ??
        ax.response?.data?.message ??
        "Registration failed. Please try again.";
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
    <div className="flex min-h-screen items-center justify-center bg-zinc-100/80 px-4 py-12 dark:bg-zinc-950">
      <main className="w-full max-w-[420px] rounded-2xl border border-zinc-200/80 bg-white p-10 shadow-xl shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-none">
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Create your account
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Get started with your job application dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="reg-first" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                First name
              </label>
              <input
                id="reg-first"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className={inputClass}
                placeholder="Jane"
              />
            </div>
            <div>
              <label htmlFor="reg-last" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Last name
              </label>
              <input
                id="reg-last"
                type="text"
                autoComplete="family-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                className={inputClass}
                placeholder="Doe"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            <input
              id="reg-email"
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
            <label htmlFor="reg-password" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputClass}
              placeholder="••••••••"
            />
            {passwordErrors.length > 0 && (
              <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-amber-600 dark:text-amber-400">
                {passwordErrors.map((msg) => (
                  <li key={msg}>• {msg}</li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <label htmlFor="reg-confirm" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Confirm password
            </label>
            <input
              id="reg-confirm"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className={cn(
                inputClass,
                confirmMismatch && "border-red-500 focus:ring-red-500/20 dark:border-red-500"
              )}
              placeholder="••••••••"
            />
            {confirmMismatch && (
              <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">Passwords do not match</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading || passwordErrors.length > 0 || confirmMismatch}
            className="mt-1 w-full py-2.5 text-sm font-medium"
          >
            {loading ? "Creating account…" : "Create account"}
          </Button>
        </form>

        <p className="mt-8 border-t border-zinc-100 pt-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-zinc-900 hover:underline dark:text-zinc-50">
            Sign in
          </Link>
        </p>
      </main>
    </div>
  );
}
