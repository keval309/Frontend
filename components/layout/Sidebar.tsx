"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { postApi } from "@/lib/apis";

const SIDEBAR_WIDTH_EXPANDED = "14rem"; // w-56
const SIDEBAR_WIDTH_COLLAPSED = "4rem";  // w-16

const navItems = [
  { href: "/", label: "Dashboard", icon: "◉" },
  { href: "/users", label: "Users", icon: "◎" },
];

export function Sidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();
  const width = collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED;

  return (
    <aside
      className="fixed left-0 top-0 z-20 flex h-full flex-col border-r border-zinc-200/80 bg-white transition-[width] duration-200 ease-in-out dark:border-zinc-800 dark:bg-zinc-900/95"
      style={{ width }}
    >
      <div className="flex h-14 min-h-14 items-center gap-1 border-b border-zinc-100 px-3 dark:border-zinc-800">
        <button
          type="button"
          onClick={onToggle}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className="text-[10px] font-semibold tracking-tight" aria-hidden>
            {collapsed ? "›" : "‹"}
          </span>
        </button>
        {!collapsed && (
          <span className="truncate text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Job Search
          </span>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 p-2 pt-5">
        {navItems.map(({ href, label, icon }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-50"
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs font-medium",
                  isActive ? "bg-zinc-200 dark:bg-zinc-700" : "bg-zinc-100 dark:bg-zinc-800"
                )}
                aria-hidden
              >
                {icon}
              </span>
              {!collapsed && <span className="truncate">{label}</span>}
            </Link>
          );
        })}
      </nav>

      <LogoutSection collapsed={collapsed} />
    </aside>
  );
}

function LogoutSection({ collapsed }: { collapsed: boolean }) {
  const router = useRouter();
  async function handleLogout() {
    try {
      await postApi("/api/auth/logout", undefined);
    } finally {
      router.push("/login");
    }
  }
  if (collapsed) {
    return (
      <div className="border-t border-zinc-100 p-2 dark:border-zinc-800">
        <button
          type="button"
          onClick={handleLogout}
          className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          aria-label="Log out"
        >
          <span className="text-xs font-medium">⎋</span>
        </button>
      </div>
    );
  }
  return (
    <div className="border-t border-zinc-100 p-3 dark:border-zinc-800">
      <button
        type="button"
        onClick={handleLogout}
        className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
      >
        Log out
      </button>
    </div>
  );
}

export const SIDEBAR_WIDTH_EXPANDED_PX = 224; // 14rem
export const SIDEBAR_WIDTH_COLLAPSED_PX = 64; // 4rem
