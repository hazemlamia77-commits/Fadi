"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  LayoutGrid,
  Rows3,
  ArrowDownUp,
  BedDouble,
  Building2,
  CalendarClock,
  MapPin,
  Sparkles,
  SearchX,
  RotateCcw,
} from "lucide-react";
import type { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";
import { areas, allAmenities } from "@/lib/content";
import { formatAED } from "@/lib/format";

interface InitialFilters {
  q: string;
  type: string;
  area: string;
  status: string;
  beds: string;
  minPrice: number;
  maxPrice: number;
  amenities: string[];
  handover: string;
  sort: string;
  view: string;
}

const TYPES = ["شقة", "فيلا", "تاون هاوس"];
const STATUSES = ["تحت التنفيذ", "جاهز", "إطلاق جديد"];
const BEDS = ["استوديو", "1", "2", "3", "4+"];
const HANDOVERS = ["2026", "2027", "2028"];
const PRICE_MIN = 0;
const PRICE_MAX = 50_000_000;

const SORTS = [
  { value: "featured", label: "المُوصى بها" },
  { value: "price-asc", label: "السعر: الأقل أولاً" },
  { value: "price-desc", label: "السعر: الأعلى أولاً" },
  { value: "newest", label: "الأحدث إضافة" },
  { value: "handover", label: "التسليم الأقرب" },
  { value: "roi", label: "أعلى عائد إيجاري" },
];

function bedMatches(project: Project, bed: string): boolean {
  if (!bed) return true;
  const nums = project.bedrooms.filter((b) => b !== "استوديو").map(Number);
  if (bed === "استوديو") return project.bedrooms.includes("استوديو");
  if (bed === "4+") return project.bedrooms.some((b) => b !== "استوديو" && Number(b) >= 4);
  const n = Number(bed);
  if (project.bedrooms.includes("استوديو") && nums.length === 0) return false;
  return project.bedrooms.some((b) => b !== "استوديو" && Number(b) === n);
}

export default function ProjectsExplorer({
  projects,
  initial,
}: {
  projects: Project[];
  initial: InitialFilters;
}) {
  const router = useRouter();
  const [filters, setFilters] = useState<InitialFilters>(initial);
  const [view, setView] = useState<"grid" | "list">(
    initial.view === "list" ? "list" : "grid"
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const firstRender = useRef(true);

  // ── URL sync (shareable filter links) ──────────────────
  const syncUrl = useCallback(
    (f: InitialFilters, v: string) => {
      const params = new URLSearchParams();
      if (f.q) params.set("q", f.q);
      if (f.type) params.set("type", f.type);
      if (f.area) params.set("area", f.area);
      if (f.status) params.set("status", f.status);
      if (f.beds) params.set("beds", f.beds);
      if (f.minPrice > PRICE_MIN) params.set("minPrice", String(f.minPrice));
      if (f.maxPrice < PRICE_MAX) params.set("maxPrice", String(f.maxPrice));
      if (f.amenities.length) params.set("amenities", f.amenities.join(","));
      if (f.handover) params.set("handover", f.handover);
      if (f.sort !== "featured") params.set("sort", f.sort);
      if (v !== "grid") params.set("view", v);
      const qs = params.toString();
      router.replace(`/projects${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router]
  );

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const t = setTimeout(() => syncUrl(filters, view), 250);
    return () => clearTimeout(t);
  }, [filters, view, syncUrl]);

  // ── Filtering ──────────────────────────────────────────
  const results = useMemo(() => {
    let list = projects.filter((p) => {
      if (filters.q) {
        const q = filters.q.trim().toLowerCase();
        const hay = `${p.title} ${p.titleEn} ${p.area} ${p.community} ${p.developer} ${p.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.type && p.type !== filters.type) return false;
      if (filters.area && p.area !== filters.area) return false;
      if (filters.status && p.status !== filters.status) return false;
      if (filters.beds && !bedMatches(p, filters.beds)) return false;
      if (p.priceMax < filters.minPrice || p.priceMin > filters.maxPrice) return false;
      if (filters.handover) {
        if (filters.handover === "2026") {
          if (p.status !== "جاهز") return false;
        } else if (String(p.handoverYear) !== filters.handover) return false;
      }
      for (const a of filters.amenities) {
        if (!p.amenities.includes(a)) return false;
      }
      return true;
    });

    switch (filters.sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.priceMin - b.priceMin);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.priceMin - a.priceMin);
        break;
      case "newest":
        list = [...list].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
        break;
      case "handover":
        list = [...list].sort((a, b) => a.handoverYear - b.handoverYear || +new Date(a.createdAt) - +new Date(b.createdAt));
        break;
      case "roi":
        list = [...list].sort((a, b) => b.roi - a.roi);
        break;
      default:
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || b.views - a.views);
    }
    return list;
  }, [projects, filters]);

  // ── Active filter pills ────────────────────────────────
  type Pill = { key: string; label: string; clear: () => void };
  const pills: Pill[] = [];
  if (filters.q) pills.push({ key: "q", label: `بحث: "${filters.q}"`, clear: () => set("q", "") });
  if (filters.type) pills.push({ key: "type", label: filters.type, clear: () => set("type", "") });
  if (filters.area) pills.push({ key: "area", label: filters.area, clear: () => set("area", "") });
  if (filters.status) pills.push({ key: "status", label: filters.status, clear: () => set("status", "") });
  if (filters.beds) pills.push({ key: "beds", label: `${filters.beds} غرف`, clear: () => set("beds", "") });
  if (filters.minPrice > PRICE_MIN || filters.maxPrice < PRICE_MAX)
    pills.push({
      key: "price",
      label: `${formatAED(filters.minPrice)} – ${formatAED(filters.maxPrice)} AED`,
      clear: () => setMany({ minPrice: PRICE_MIN, maxPrice: PRICE_MAX }),
    });
  if (filters.handover)
    pills.push({
      key: "handover",
      label: filters.handover === "2026" ? "جاهز للتسليم" : `تسليم ${filters.handover}`,
      clear: () => set("handover", ""),
    });
  filters.amenities.forEach((a) =>
    pills.push({
      key: `am-${a}`,
      label: a,
      clear: () => setMany({ amenities: filters.amenities.filter((x) => x !== a) }),
    })
  );

  const activeCount = pills.length;
  const clearAll = () =>
    setFilters({
      q: "",
      type: "",
      area: "",
      status: "",
      beds: "",
      minPrice: PRICE_MIN,
      maxPrice: PRICE_MAX,
      amenities: [],
      handover: "",
      sort: filters.sort,
      view,
    });

  function set<K extends keyof InitialFilters>(key: K, value: InitialFilters[K]) {
    setFilters((f) => ({ ...f, [key]: value }));
  }
  function setMany(patch: Partial<InitialFilters>) {
    setFilters((f) => ({ ...f, ...patch }));
  }

  const toggleAmenity = (a: string) =>
    setMany({
      amenities: filters.amenities.includes(a)
        ? filters.amenities.filter((x) => x !== a)
        : [...filters.amenities, a],
    });

  // ── Filter panel (shared desktop/mobile) ───────────────
  const panel = (
    <div className="space-y-7">
      {/* Search */}
      <div>
        <div className="mb-2 text-xs font-black tracking-widest text-gold">بحث</div>
        <div className="relative">
          <Search size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            value={filters.q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="اسم المشروع، المنطقة، المطوّر…"
            className="field pr-10"
          />
        </div>
      </div>

      {/* Type */}
      <div>
        <div className="mb-2.5 flex items-center gap-2 text-xs font-black tracking-widest text-gold">
          <Building2 size={13} /> نوع العقار
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className={`chip ${!filters.type ? "chip-active" : ""}`}
            onClick={() => set("type", "")}
          >
            الكل
          </button>
          {TYPES.map((t) => (
            <button
              key={t}
              className={`chip ${filters.type === t ? "chip-active" : ""}`}
              onClick={() => set("type", filters.type === t ? "" : t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Area */}
      <div>
        <div className="mb-2.5 flex items-center gap-2 text-xs font-black tracking-widest text-gold">
          <MapPin size={13} /> المنطقة
        </div>
        <select
          value={filters.area}
          onChange={(e) => set("area", e.target.value)}
          className="field"
        >
          <option value="">كل مناطق دبي</option>
          {areas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      {/* Status */}
      <div>
        <div className="mb-2.5 flex items-center gap-2 text-xs font-black tracking-widest text-gold">
          <CalendarClock size={13} /> حالة العقار
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className={`chip ${!filters.status ? "chip-active" : ""}`}
            onClick={() => set("status", "")}
          >
            الكل
          </button>
          {STATUSES.map((s) => (
            <button
              key={s}
              className={`chip ${filters.status === s ? "chip-active" : ""}`}
              onClick={() => set("status", filters.status === s ? "" : s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Price dual range */}
      <div>
        <div className="mb-3 flex items-center justify-between text-xs font-black tracking-widest text-gold">
          <span className="flex items-center gap-2">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            نطاق السعر (AED)
          </span>
          <button
            className="text-[10px] text-neutral-500 underline hover:text-gold"
            onClick={() => setMany({ minPrice: PRICE_MIN, maxPrice: PRICE_MAX })}
          >
            تصفير
          </button>
        </div>
        <div className="px-1">
          <div className="range-track">
            <div
              className="absolute inset-y-0 rounded-full bg-gradient-to-r from-gold-600 to-gold-400"
              style={{
                right: `${(filters.minPrice / PRICE_MAX) * 100}%`,
                left: `${100 - (filters.maxPrice / PRICE_MAX) * 100}%`,
              }}
            />
            <input
              type="range"
              className="range-input"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={250000}
              value={filters.minPrice}
              onChange={(e) =>
                setMany({ minPrice: Math.min(Number(e.target.value), filters.maxPrice - 250000) })
              }
              aria-label="أقل سعر"
            />
            <input
              type="range"
              className="range-input"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={250000}
              value={filters.maxPrice}
              onChange={(e) =>
                setMany({ maxPrice: Math.max(Number(e.target.value), filters.minPrice + 250000) })
              }
              aria-label="أعلى سعر"
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-bold text-neutral-300" dir="ltr">
            <span className="rounded-lg bg-ink-700 px-2.5 py-1.5">
              {filters.minPrice === 0 ? "أقل" : formatAED(filters.minPrice)}
            </span>
            <span className="text-neutral-600">—</span>
            <span className="rounded-lg bg-ink-700 px-2.5 py-1.5">
              {filters.maxPrice >= PRICE_MAX ? "أعلى" : formatAED(filters.maxPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <div className="mb-2.5 flex items-center gap-2 text-xs font-black tracking-widest text-gold">
          <BedDouble size={13} /> غرف النوم
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className={`chip ${!filters.beds ? "chip-active" : ""}`}
            onClick={() => set("beds", "")}
          >
            الكل
          </button>
          {BEDS.map((b) => (
            <button
              key={b}
              className={`chip ${filters.beds === b ? "chip-active" : ""}`}
              onClick={() => set("beds", filters.beds === b ? "" : b)}
            >
              {b === "4+" ? "4+" : b === "استوديو" ? "استوديو" : `${b} غ`}
            </button>
          ))}
        </div>
      </div>

      {/* Handover */}
      <div>
        <div className="mb-2.5 text-xs font-black tracking-widest text-gold">التسليم</div>
        <div className="flex flex-wrap gap-2">
          <button
            className={`chip ${!filters.handover ? "chip-active" : ""}`}
            onClick={() => set("handover", "")}
          >
            الكل
          </button>
          <button
            className={`chip ${filters.handover === "2026" ? "chip-active" : ""}`}
            onClick={() => set("handover", filters.handover === "2026" ? "" : "2026")}
          >
            جاهز الآن
          </button>
          {HANDOVERS.map((h) => (
            <button
              key={h}
              className={`chip ${filters.handover === h ? "chip-active" : ""}`}
              onClick={() => set("handover", filters.handover === h ? "" : h)}
            >
              {h}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <div className="mb-2.5 flex items-center gap-2 text-xs font-black tracking-widest text-gold">
          <Sparkles size={13} /> المرافق
        </div>
        <div className="flex flex-wrap gap-2">
          {allAmenities.map((a) => (
            <button
              key={a}
              className={`chip ${filters.amenities.includes(a) ? "chip-active" : ""}`}
              onClick={() => toggleAmenity(a)}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {activeCount > 0 && (
        <button onClick={clearAll} className="ghost-btn w-full !py-3 !text-xs">
          <RotateCcw size={14} /> مسح كل الفلاتر ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-ink pt-28 pb-24">
      {/* Page head */}
      <div className="container-site">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-kicker">
              <span className="inline-block h-px w-8 bg-gold/70" /> مشاريع دبي
            </span>
            <h1 className="font-kufi text-3xl font-bold text-white sm:text-4xl">
              استكشف <span className="gold-text">المشاريع</span> بفلترة ذكية
            </h1>
            <p className="mt-2 text-sm text-neutral-400">
              فلترة متقدمة حسب النوع والمنطقة والميزانية والتسليم والمرافق — ونتائج فورية.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <label className="flex items-center gap-2 rounded-xl border border-ink-600 bg-ink-850 px-3.5 py-2.5 text-xs">
              <ArrowDownUp size={14} className="text-gold" />
              <select
                value={filters.sort}
                onChange={(e) => set("sort", e.target.value)}
                className="bg-transparent font-bold text-neutral-200 outline-none [&>option]:bg-ink-850"
                aria-label="ترتيب"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>

            {/* View toggle */}
            <div className="flex rounded-xl border border-ink-600 bg-ink-850 p-1">
              <button
                onClick={() => setView("grid")}
                className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${
                  view === "grid" ? "bg-gold text-ink-950" : "text-neutral-400 hover:text-gold"
                }`}
                aria-label="عرض شبكي"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setView("list")}
                className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${
                  view === "list" ? "bg-gold text-ink-950" : "text-neutral-400 hover:text-gold"
                }`}
                aria-label="عرض قائمة"
              >
                <Rows3 size={16} />
              </button>
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-gold/50 bg-gold/10 px-4 py-2.5 text-xs font-bold text-gold xl:hidden"
            >
              <SlidersHorizontal size={15} />
              الفلاتر {activeCount > 0 && `(${activeCount})`}
            </button>
          </div>
        </div>

        {/* Active pills */}
        {pills.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-neutral-500">الفلاتر النشطة:</span>
            {pills.map((p) => (
              <button
                key={p.key}
                onClick={p.clear}
                className="group flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-bold text-gold transition-colors hover:bg-gold/20"
              >
                {p.label}
                <X size={12} className="opacity-60 group-hover:opacity-100" />
              </button>
            ))}
            <button
              onClick={clearAll}
              className="text-xs font-bold text-neutral-500 underline transition-colors hover:text-gold"
            >
              مسح الكل
            </button>
          </div>
        )}

        <div className="grid gap-8 xl:grid-cols-[300px_1fr]">
          {/* Desktop sidebar */}
          <aside className="hidden xl:block">
            <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-ink-600 bg-ink-850 p-6">
              <div className="mb-6 flex items-center justify-between border-b border-ink-700 pb-4">
                <span className="flex items-center gap-2 text-sm font-black text-white">
                  <SlidersHorizontal size={16} className="text-gold" /> الفلاتر
                </span>
                <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-black text-gold">
                  {results.length} نتيجة
                </span>
              </div>
              {panel}
            </div>
          </aside>

          {/* Results */}
          <section>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-neutral-400">
                عرض{" "}
                <span className="font-display font-bold text-gold" dir="ltr">
                  {results.length}
                </span>{" "}
                من أصل{" "}
                <span className="font-display font-bold text-white" dir="ltr">
                  {projects.length}
                </span>{" "}
                مشروع
              </p>
              {(filters.sort !== "featured" || activeCount > 0) && (
                <button
                  onClick={clearAll}
                  className="flex items-center gap-1.5 text-xs font-bold text-neutral-500 transition-colors hover:text-gold"
                >
                  <RotateCcw size={13} /> إعادة ضبط
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <div className="card flex flex-col items-center justify-center px-6 py-20 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                  <SearchX size={34} />
                </span>
                <h3 className="mt-6 font-kufi text-xl font-bold text-white">
                  لا توجد مشاريع مطابقة لبحثك
                </h3>
                <p className="mt-2 max-w-md text-sm leading-7 text-neutral-400">
                  جرّب توسيع نطاق السعر أو إزالة بعض الفلاتر — أو تواصل معنا وسنساعدك في إيجاد
                  العقار المناسب خارج القائمة.
                </p>
                <div className="mt-6 flex gap-3">
                  <button onClick={clearAll} className="gold-btn !py-3">
                    <RotateCcw size={15} /> مسح الفلاتر
                  </button>
                  <a href="/contact" className="ghost-btn !py-3">
                    تواصل معنا
                  </a>
                </div>
              </div>
            ) : (
              <div
                className={
                  view === "grid"
                    ? "grid gap-6 md:grid-cols-2 2xl:grid-cols-3"
                    : "flex flex-col gap-6"
                }
              >
                {results.map((p, i) => (
                  <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
                    <ProjectCard project={p} layout={view === "list" ? "list" : "grid"} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={`fixed inset-0 z-50 xl:hidden ${mobileOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 right-0 w-[min(88vw,380px)] overflow-y-auto border-l border-ink-600 bg-ink-900 p-6 transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-6 flex items-center justify-between border-b border-ink-700 pb-4">
            <span className="flex items-center gap-2 text-sm font-black text-white">
              <SlidersHorizontal size={16} className="text-gold" /> الفلاتر
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-ink-600 text-neutral-400 hover:text-gold"
              aria-label="إغلاق"
            >
              <X size={16} />
            </button>
          </div>
          {panel}
          <button
            onClick={() => setMobileOpen(false)}
            className="gold-btn mt-6 w-full"
          >
            عرض {results.length} نتيجة
          </button>
        </div>
      </div>
    </div>
  );
}
