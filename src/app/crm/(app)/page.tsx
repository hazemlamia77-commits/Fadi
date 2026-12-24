"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Flame,
  Loader2,
  Mail,
  MessageSquare,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";
import { StageBadge, EmptyState } from "@/components/crm/ui";
import { timeAgo, formatAED } from "@/lib/format";
import type { Lead, Task } from "@/lib/types";

interface DashboardData {
  stats: {
    totalLeads: number;
    newThisWeek: number;
    won: number;
    revenue: number;
    openDeals: number;
    unreadMessages: number;
    projects: number;
    openTasks: number;
  };
  byStage: Record<string, number>;
  bySource: Record<string, number>;
  recentLeads: Lead[];
  upcoming: Task[];
}

const stageOrder = ["جديد", "تم التواصل", "مؤهل", "معاينة", "تفاوض", "فوز", "خسارة"];

export default function CrmDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => {
        if (!r.ok) throw new Error("unauthorized");
        return r.json();
      })
      .then(setData)
      .catch(() => setError("تعذّر تحميل البيانات — جارٍ إعادة توجيهك…"));
  }, []);

  if (error)
    return (
      <div className="crm-card text-center text-sm text-red-400">
        {error} <Link href="/crm/login" className="text-gold underline">تسجيل الدخول</Link>
      </div>
    );
  if (!data)
    return (
      <div className="flex items-center justify-center py-32 text-neutral-500">
        <Loader2 size={26} className="animate-spin text-gold" />
      </div>
    );

  const { stats, byStage, bySource, recentLeads, upcoming } = data;
  const maxStage = Math.max(1, ...Object.values(byStage));
  const maxSource = Math.max(1, ...Object.values(bySource));

  const kpis = [
    { label: "إجمالي العملاء", value: stats.totalLeads, icon: Users, accent: "text-sky-400", sub: "lead" },
    { label: "جدد هذا الأسبوع", value: stats.newThisWeek, icon: Flame, accent: "text-orange-400", sub: "+7 أيام" },
    { label: "صفقات مفتوحة", value: stats.openDeals, icon: TrendingUp, accent: "text-violet-400", sub: "قيد المعالجة" },
    { label: "صفقات فائزة", value: stats.won, icon: CheckCircle2, accent: "text-emerald-400", sub: "مغلقة" },
    { label: "قيمة الفائزين", value: formatAED(stats.revenue), icon: CircleDollarSign, accent: "text-gold", sub: "AED" },
    { label: "رسائل غير مقروءة", value: stats.unreadMessages, icon: Mail, accent: "text-rose-400", sub: "صندوق الوارد" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-kufi text-2xl font-bold text-white">مرحباً بعودتك 👋</h1>
          <p className="mt-1 text-sm text-neutral-500">
            إليك ملخص عملك العقاري — {stats.openTasks} مهمة مفتوحة و{stats.unreadMessages} رسالة جديدة.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/crm/leads" className="gold-btn !py-2.5 !px-5 !text-xs">
            <Plus size={14} /> عميل جديد
          </Link>
          <Link href="/projects" className="ghost-btn !py-2.5 !px-5 !text-xs">
            عرض الموقع <ArrowUpLeft size={14} />
          </Link>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => (
          <div key={k.label} className="crm-card group transition-all hover:border-gold/40">
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-ink-600 bg-ink-800 text-neutral-400 transition-colors group-hover:border-gold/40 group-hover:text-gold">
                <k.icon size={18} />
              </span>
              <span className={`text-[10px] font-bold ${k.accent}`}>{k.sub}</span>
            </div>
            <div className="mt-3 font-display text-2xl font-bold text-white" dir="ltr">
              {k.value}
            </div>
            <div className="mt-0.5 text-[11px] text-neutral-500">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Funnel */}
        <div className="crm-card xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-kufi text-base font-bold text-white">
              <TrendingUp size={17} className="text-gold" /> مسار المبيعات
            </h2>
            <Link href="/crm/leads" className="text-xs font-bold text-gold hover:underline">
              إدارة العملاء ←
            </Link>
          </div>
          <div className="space-y-3">
            {stageOrder.map((s) => {
              const count = byStage[s] ?? 0;
              return (
                <div key={s} className="flex items-center gap-4">
                  <span className="w-24 shrink-0 text-xs font-bold text-neutral-400">{s}</span>
                  <div className="h-7 flex-1 overflow-hidden rounded-lg bg-ink-800">
                    <div
                      className="flex h-full items-center justify-start rounded-lg bg-gradient-to-l from-gold-600/70 to-gold-400/70 px-3 text-[11px] font-black text-ink-950 transition-all duration-700"
                      style={{ width: `${Math.max((count / maxStage) * 100, count ? 12 : 0)}%` }}
                    >
                      {count > 0 && count}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 border-t border-ink-700 pt-5">
            <h3 className="mb-4 text-xs font-black tracking-widest text-neutral-500">مصادر العملاء</h3>
            <div className="flex flex-wrap gap-3">
              {Object.entries(bySource).map(([src, n]) => (
                <div key={src} className="flex items-center gap-2 rounded-xl border border-ink-600 bg-ink-800 px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  <span className="text-xs font-bold text-neutral-300">{src}</span>
                  <span className="font-display text-sm font-bold text-gold" dir="ltr">{n}</span>
                  <span className="text-[10px] text-neutral-600" dir="ltr">
                    {Math.round((n / Math.max(1, stats.totalLeads)) * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming tasks */}
        <div className="crm-card">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-kufi text-base font-bold text-white">
              <CheckCircle2 size={17} className="text-gold" /> المهام القادمة
            </h2>
            <Link href="/crm/tasks" className="text-xs font-bold text-gold hover:underline">
              الكل ←
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <EmptyState title="لا مهام قادمة" hint="أضف مهامك من صفحة المهام." icon={<CheckCircle2 size={26} />} />
          ) : (
            <ul className="space-y-3">
              {upcoming.map((t) => {
                const overdue = new Date(t.dueDate) < new Date();
                return (
                  <li key={t.id} className="flex items-start gap-3 rounded-xl border border-ink-700 bg-ink-800/70 p-3.5">
                    <span
                      className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border text-[10px] font-black ${
                        overdue ? "border-red-500/40 bg-red-500/10 text-red-400" : "border-gold/40 bg-gold/10 text-gold"
                      }`}
                    >
                      {new Date(t.dueDate).toLocaleDateString("ar-AE", { day: "numeric", month: "numeric" })}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-white">{t.title}</div>
                      <div className="mt-1 flex items-center gap-2 text-[10px] text-neutral-500">
                        <span>{t.type}</span>
                        {t.leadName && (
                          <>
                            <span>·</span>
                            <span>{t.leadName}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Recent leads */}
      <div className="crm-card">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-kufi text-base font-bold text-white">
            <Users size={17} className="text-gold" /> أحدث العملاء المحتملين
          </h2>
          <Link href="/crm/leads" className="text-xs font-bold text-gold hover:underline">
            عرض الكل ←
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>الهاتف</th>
                <th>المهتم بـ</th>
                <th>المصدر</th>
                <th>المرحلة</th>
                <th>آخر تحديث</th>
              </tr>
            </thead>
            <tbody>
              {recentLeads.map((l) => (
                <tr key={l.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-[11px] font-black text-gold">
                        {l.name.trim().charAt(0)}
                      </span>
                      <span className="font-bold text-white">{l.name}</span>
                    </div>
                  </td>
                  <td dir="ltr" className="text-start text-neutral-400">{l.phone}</td>
                  <td className="text-neutral-400">
                    {l.interest ? (
                      <Link href={`/projects/${l.interest}`} className="text-gold hover:underline" target="_blank">
                        {l.interest}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="text-neutral-400">{l.source}</td>
                  <td><StageBadge stage={l.stage} /></td>
                  <td className="text-xs text-neutral-500">{timeAgo(l.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick stats strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="crm-card flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/40 bg-gold/10">
            <Building2 size={22} className="text-gold" />
          </span>
          <div>
            <div className="font-display text-xl font-bold text-white" dir="ltr">{stats.projects}</div>
            <div className="text-[11px] text-neutral-500">مشروع منشور على الموقع</div>
          </div>
          <Link href="/crm/projects" className="ms-auto text-xs font-bold text-gold hover:underline">
            إدارة ←
          </Link>
        </div>
        <div className="crm-card flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/40 bg-gold/10">
            <MessageSquare size={22} className="text-gold" />
          </span>
          <div>
            <div className="font-display text-xl font-bold text-white" dir="ltr">{stats.unreadMessages}</div>
            <div className="text-[11px] text-neutral-500">رسالة جديدة بانتظارك</div>
          </div>
          <Link href="/crm/inbox" className="ms-auto text-xs font-bold text-gold hover:underline">
            فتح ←
          </Link>
        </div>
        <div className="crm-card flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/40 bg-gold/10">
            <Flame size={22} className="text-gold" />
          </span>
          <div>
            <div className="font-display text-xl font-bold text-white" dir="ltr">{stats.openTasks}</div>
            <div className="text-[11px] text-neutral-500">مهام مفتوحة</div>
          </div>
          <Link href="/crm/tasks" className="ms-auto text-xs font-bold text-gold hover:underline">
            عرض ←
          </Link>
        </div>
      </div>
    </div>
  );
}
