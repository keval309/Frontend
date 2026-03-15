"use client";

import { useEffect, useState } from "react";
import { getApi } from "@/lib/apis";
import { cn } from "@/lib/utils";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
};

const statCards = [
  { label: "Total applications", value: "—", key: "total", color: "zinc" },
  { label: "This week", value: "—", key: "week", color: "zinc" },
  { label: "Interviews", value: "—", key: "interviews", color: "emerald" },
  { label: "Rejections", value: "—", key: "rejections", color: "zinc" },
  { label: "Offers", value: "—", key: "offers", color: "emerald" },
];

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getApi<User>("/api/auth/me")
      .then((res) => setUser(res.data))
      .catch(() => {});
  }, []);

  const name = user ? `${user.firstName} ${user.lastName}`.trim() || "there" : "there";

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Dashboard
          </h1>
          <p className="mt-2 text-[15px] text-zinc-500 dark:text-zinc-400">
            Welcome back, {name}. Here’s an overview of your job search.
          </p>
        </header>

        <section className="mb-12">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Application stats
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {statCards.map((card) => (
              <div
                key={card.key}
                className={cn(
                  "rounded-xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:bg-zinc-900/80",
                  card.color === "emerald"
                    ? "border-emerald-200/80 dark:border-emerald-900/40"
                    : "border-zinc-200/80 dark:border-zinc-800"
                )}
              >
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {card.label}
                </p>
                <p className="mt-3 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                  {card.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Recent activity
          </h2>
          <div className="rounded-xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Your recent applications and updates will appear here.
            </p>
            <ul className="mt-5 space-y-2">
              <li className="flex items-center gap-3 rounded-lg border border-dashed border-zinc-200 py-3.5 px-4 text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                <span className="h-2 w-2 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                No activity yet
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
