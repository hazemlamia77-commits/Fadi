"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  CheckSquare,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  Users,
  Menu,
  X,
  Bell,
} from "lucide-react";
import { useState, type ReactNode } from "react";

const nav = [
  { href: "/crm", label: "الرئيسية", icon: LayoutDashboard },
  { href: "/crm/leads", label: "العملاء المحتملون", icon: Users },
  { href: "/crm/projects", label: "المشاريع", icon: Building2 },
  { href: "/crm/inbox", label: "الرسائل", icon: Mail },
  { href: "/crm/tasks", label: "المهام", icon: CheckSquare },
  { href: "/crm/settings", label: "الإعدادات", icon: Settings },
];

export default function CrmShell({
  children,
  user,
  unread = 0,
}: {
  children: ReactNode;
  user: { name: string; role: string; username: string };
  unread?: number;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/crm/login");
    router.refresh();
  }

  const isActive = (href: string) =>
    href === "/crm" ? pathname === "/crm" : pathname.startsWith(href);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-ink-700 px-6 py-5">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/50 bg-gradient-to-br from-gold-400/20 to-transparent font-display text-xl font-bold text-gold">
          F
        </span>
        <div>
          <div className="font-kufi text-sm font-bold text-white">فادي أبو شلانفاه</div>
          <div className="text-[9px] font-bold tracking-[0.25em] text-gold">FADI REALTY CRM</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
              isActive(n.href)
                ? "bg-gradient-to-l from-gold/20 to-transparent text-gold shadow-[inset_0_0_0_1px_rgba(212,175,55,.25)]"
                : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <n.icon size={18} />
            <span className="flex-1">{n.label}</span>
            {n.href === "/crm/inbox" && unread > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1.5 text-[10px] font-black text-ink-950">
                {unread}
              </span>
            )}
          </Link>
        ))}
      </nav>

      <div className="border-t border-ink-700 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-ink-800 p-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/50 bg-gold/10 text-sm font-black text-gold">
            ف
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-white">{user.name}</div>
            <div className="text-[11px] text-neutral-500">{user.role}</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-ink-600 py-2.5 text-xs font-bold text-neutral-400 transition-all hover:border-red-500/50 hover:text-red-400"
        >
          <LogOut size={14} /> تسجيل الخروج
        </button>
        <Link
          href="/"
          className="mt-2 block text-center text-[11px] text-neutral-600 transition-colors hover:text-gold"
        >
          عرض الموقع العام ←
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ink-950 text-neutral-200">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 right-0 z-30 hidden w-64 border-l border-ink-700 bg-ink-900 lg:block">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute inset-y-0 right-0 w-72 border-l border-ink-700 bg-ink-900 transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {sidebar}
        </aside>
      </div>

      {/* Main */}
      <div className="lg:mr-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-ink-700 bg-ink-950/90 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-ink-600 text-gold lg:hidden"
              aria-label="القائمة"
            >
              <Menu size={18} />
            </button>
            <div>
              <div className="text-sm font-black text-white">
                {nav.find((n) => (n.href === "/crm" ? pathname === "/crm" : pathname.startsWith(n.href)))?.label ?? "لوحة التحكم"}
              </div>
              <div className="text-[11px] text-neutral-500">
                {new Date().toLocaleDateString("ar-AE", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/crm/inbox"
              className="relative grid h-10 w-10 place-items-center rounded-lg border border-ink-600 text-neutral-400 transition-colors hover:border-gold/50 hover:text-gold"
              aria-label="الرسائل"
            >
              <Bell size={17} />
              {unread > 0 && (
                <span className="absolute -top-1.5 -left-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-black text-ink-950">
                  {unread}
                </span>
              )}
            </Link>
            <span className="hidden text-xs font-bold text-neutral-500 sm:block">
              مرحباً، <span className="text-gold">{user.name}</span>
            </span>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
