"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getApi } from "@/lib/apis";
import { Sidebar, SIDEBAR_WIDTH_EXPANDED_PX, SIDEBAR_WIDTH_COLLAPSED_PX } from "./Sidebar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    getApi<{ id: string }>("/api/auth/me")
      .then(() => setAuthChecked(true))
      .catch(() => router.replace("/login"));
  }, [router]);

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <div className="text-sm text-zinc-500">Loading…</div>
      </div>
    );
  }

  const contentPadding = collapsed ? SIDEBAR_WIDTH_COLLAPSED_PX : SIDEBAR_WIDTH_EXPANDED_PX;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <main
        className="min-h-screen transition-[padding-left] duration-200 ease-in-out"
        style={{ paddingLeft: contentPadding }}
      >
        {children}
      </main>
    </div>
  );
}
