"use client";

import Link from "next/link";
import { MapPin, BedDouble, Ruler, CalendarClock, ArrowUpLeft } from "lucide-react";
import type { Project } from "@/lib/types";
import { formatAED, monthlyEstimate } from "@/lib/format";

const statusStyle: Record<string, string> = {
  "تحت التنفيذ": "bg-gold/15 text-gold border-gold/40",
  "جاهز": "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  "إطلاق جديد": "bg-sky-500/15 text-sky-400 border-sky-500/40",
};

export function StatusBadge({ status, small = false }: { status: string; small?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border font-bold backdrop-blur ${
        small ? "px-2.5 py-1 text-[10px]" : "px-3 py-1.5 text-[11px]"
      } ${statusStyle[status] ?? "bg-white/10 text-neutral-300 border-white/20"}`}
    >
      {status}
    </span>
  );
}

export default function ProjectCard({ project, layout = "grid" }: { project: Project; layout?: "grid" | "list" }) {
  const monthly = monthlyEstimate(project.priceMin, project.paymentPlan.down, 4);

  if (layout === "list") {
    return (
      <Link
        href={`/projects/${project.slug}`}
        className="group card flex flex-col overflow-hidden transition-all duration-400 hover:border-gold/50 hover:shadow-gold sm:flex-row"
      >
        <div className="relative h-56 shrink-0 overflow-hidden sm:h-auto sm:w-80">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-ink-950/70" />
          <div className="absolute top-4 right-4">
            <StatusBadge status={project.status} />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-kufi text-xl font-bold text-white transition-colors group-hover:text-gold">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-bold tracking-wider text-neutral-500" dir="ltr">
                {project.titleEn}
              </p>
            </div>
            <span className="flex items-center gap-1 text-xs text-gold">
              <MapPin size={13} /> {project.area}
            </span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-7 text-neutral-400">{project.description}</p>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-ink-700 pt-4 text-xs text-neutral-400">
            <span className="flex items-center gap-1.5">
              <BedDouble size={14} className="text-gold" /> {project.bedrooms.includes("استوديو") ? "استوديو+" : `${project.bedrooms[0]}–${project.bedrooms[project.bedrooms.length - 1]}`} غرف
            </span>
            <span className="flex items-center gap-1.5">
              <Ruler size={14} className="text-gold" /> {project.sizeMin.toLocaleString("en-US")}+ قدم²
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarClock size={14} className="text-gold" /> {project.handover}
            </span>
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <div className="text-[11px] text-neutral-500">تبدأ من</div>
              <div className="font-display text-xl font-bold text-gold" dir="ltr">
                {formatAED(project.priceMin)} <span className="text-xs">AED</span>
              </div>
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-neutral-300 transition-colors group-hover:text-gold">
              التفاصيل <ArrowUpLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group card flex flex-col overflow-hidden transition-all duration-400 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-gold"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent" />
        <div className="absolute top-4 right-4 flex gap-2">
          <StatusBadge status={project.status} />
        </div>
        {project.featured && (
          <span className="absolute top-4 left-4 rounded-full border border-gold/50 bg-ink-950/80 px-3 py-1.5 text-[10px] font-black tracking-wider text-gold backdrop-blur">
            ⭐ مميّز
          </span>
        )}
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-widest text-gold/90">
              {project.paymentPlan.label} · دفعة {project.paymentPlan.down}%
            </div>
            <div className="mt-1 text-xs text-neutral-300">
              تقديرًا <span dir="ltr" className="font-bold text-white">{monthly.toLocaleString("en-US")}</span> درهم/شهر
            </div>
          </div>
          <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-black text-ink-950">
            {project.roi}% عائد
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-kufi text-lg font-bold text-white transition-colors group-hover:text-gold">
            {project.title}
          </h3>
          <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-gold">
            <MapPin size={13} /> {project.area}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-neutral-400">
          <span className="rounded-md bg-ink-700 px-2 py-1">{project.type}</span>
          <span className="rounded-md bg-ink-700 px-2 py-1 flex items-center gap-1">
            <BedDouble size={12} className="text-gold" />
            {project.bedrooms.includes("استوديو") ? "استوديو – 3" : `${project.bedrooms[0]}–${project.bedrooms[project.bedrooms.length - 1]}`} غرف
          </span>
          <span className="rounded-md bg-ink-700 px-2 py-1 flex items-center gap-1">
            <CalendarClock size={12} className="text-gold" /> {project.handover}
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-ink-700 pt-4">
          <div>
            <div className="text-[10px] text-neutral-500">يبدأ من</div>
            <div className="font-display text-lg font-bold text-gold" dir="ltr">
              {formatAED(project.priceMin)} <span className="text-[11px] text-neutral-400">AED</span>
            </div>
          </div>
          <span className="flex items-center gap-1 text-xs font-bold text-neutral-300 transition-colors group-hover:text-gold">
            عرض المشروع <ArrowUpLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
