"use client";

import type { LeadStage } from "@/lib/types";

export const stageColors: Record<LeadStage, string> = {
  "جديد": "bg-sky-500/15 text-sky-400 border-sky-500/40",
  "تم التواصل": "bg-indigo-500/15 text-indigo-400 border-indigo-500/40",
  "مؤهل": "bg-violet-500/15 text-violet-400 border-violet-500/40",
  "معاينة": "bg-amber-500/15 text-amber-400 border-amber-500/40",
  "تفاوض": "bg-orange-500/15 text-orange-400 border-orange-500/40",
  "فوز": "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  "خسارة": "bg-red-500/15 text-red-400 border-red-500/40",
};

export const STAGES: LeadStage[] = ["جديد", "تم التواصل", "مؤهل", "معاينة", "تفاوض", "فوز", "خسارة"];
export const SOURCES = ["إنستغرام", "واتساب", "الموقع", "إحالة", "معرض", "هاتف"] as const;
export const PRIORITIES = ["عالية", "متوسطة", "منخفضة"] as const;

export function StageBadge({ stage, small = false }: { stage: LeadStage; small?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border font-bold ${
        small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      } ${stageColors[stage] ?? "bg-white/10 text-neutral-300 border-white/20"}`}
    >
      {stage}
    </span>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-ink-600 bg-ink-900 shadow-2xl animate-fade-up ${
          wide ? "max-w-3xl" : "max-w-lg"
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink-700 bg-ink-900 px-6 py-4">
          <h3 className="font-kufi text-lg font-bold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-lg border border-ink-600 text-neutral-400 hover:text-gold"
            aria-label="إغلاق"
          >
            ✕
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({ title, hint, icon }: { title: string; hint?: string; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-600 px-6 py-16 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
        {icon}
      </span>
      <h3 className="mt-4 font-kufi text-lg font-bold text-white">{title}</h3>
      {hint && <p className="mt-2 max-w-sm text-sm leading-7 text-neutral-500">{hint}</p>}
    </div>
  );
}
