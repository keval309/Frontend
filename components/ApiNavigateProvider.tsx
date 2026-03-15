"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { setNavigate } from "@/lib/apis";

/**
 * Registers Next.js router with the API layer so 401 responses can redirect to /login.
 * Add this once inside a client layout (e.g. root or dashboard).
 */
export function ApiNavigateProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    setNavigate((path) => router.push(path));
  }, [router]);

  return <>{children}</>;
}
