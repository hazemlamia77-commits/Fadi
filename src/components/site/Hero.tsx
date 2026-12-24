"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, MapPin, Building2, Wallet } from "lucide-react";
import { areas } from "@/lib/content";

export default function Hero() {
  const router = useRouter();
  const [type, setType] = useState("");
  const [area, setArea] = useState("");
  const [budget, setBudget] = useState("");

  const search = () => {
    const params = new URLSearchParams();
    if (type) params.set("type", type);
    if (area) params.set("area", area);
    if (budget) params.set("maxPrice", budget);
    router.push(`/projects${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <img src="/images/hero.jpg" alt="أفق دبي" className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-l from-ink-950/70 via-ink-950/55 to-ink-950/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />
      </div>
      {/* Gold ambience */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-gold/12 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-gold/8 blur-[100px]" />

      <div className="container-site relative z-10 py-16">
        <div className="max-w-3xl animate-fade-up">
          <span className="section-kicker">
            <span className="inline-block h-px w-10 bg-gold" />
            خبير العقارات الفاخرة في دبي
          </span>
          <h1 className="font-kufi text-4xl leading-[1.25] font-bold text-white sm:text-5xl lg:text-6xl lg:leading-[1.2]">
            استثمر في دبي بثقة…
            <br />
            <span className="gold-text">مع فادي أبو شلانفاه</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-9 text-neutral-300 sm:text-lg">
            مشاريع حصرية تحت التنفيذ، عقارات جاهزة، وفرص استثمارية مُختارة بعناية — من
            <span className="font-bold text-gold"> بايزنس باي</span> إلى
            <span className="font-bold text-gold"> نخلة دبي</span>. مرشدك الموثوق من أول استشارة
            حتى تسجيل العقد.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/projects" className="gold-btn">
              <Search size={16} /> استعرض المشاريع
            </a>
            <a href="/contact" className="ghost-btn">
              احجز استشارة مجانية
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold tracking-wide text-neutral-400">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> ORN: 74120
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Adv: 3186721
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Dubai · UAE
            </span>
          </div>
        </div>

        {/* Search bar */}
        <div className="mt-12 animate-fade-up rounded-3xl border border-gold/25 bg-ink-950/75 p-3 shadow-card backdrop-blur-xl sm:p-4" style={{ animationDelay: ".25s" }}>
          <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
            <label className="flex items-center gap-3 rounded-2xl border border-ink-600 bg-ink-850/90 px-4 py-3.5 focus-within:border-gold/60">
              <Building2 size={17} className="shrink-0 text-gold" />
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-neutral-200 outline-none [&>option]:bg-ink-850"
                aria-label="نوع العقار"
              >
                <option value="">كل أنواع العقارات</option>
                <option value="شقة">شقة</option>
                <option value="فيلا">فيلا</option>
                <option value="تاون هاوس">تاون هاوس</option>
              </select>
            </label>

            <label className="flex items-center gap-3 rounded-2xl border border-ink-600 bg-ink-850/90 px-4 py-3.5 focus-within:border-gold/60">
              <MapPin size={17} className="shrink-0 text-gold" />
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-neutral-200 outline-none [&>option]:bg-ink-850"
                aria-label="المنطقة"
              >
                <option value="">كل مناطق دبي</option>
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-3 rounded-2xl border border-ink-600 bg-ink-850/90 px-4 py-3.5 focus-within:border-gold/60">
              <Wallet size={17} className="shrink-0 text-gold" />
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-neutral-200 outline-none [&>option]:bg-ink-850"
                aria-label="الميزانية"
              >
                <option value="">أي ميزانية</option>
                <option value="1000000">حتى 1 مليون AED</option>
                <option value="2000000">حتى 2 مليون AED</option>
                <option value="5000000">حتى 5 مليون AED</option>
                <option value="10000000">حتى 10 مليون AED</option>
                <option value="999000000">أكثر من 10 مليون AED</option>
              </select>
            </label>

            <button onClick={search} className="gold-btn rounded-2xl px-8 py-4 md:py-0">
              <Search size={17} /> بحث
            </button>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-neutral-500 sm:flex">
        SCROLL
        <span className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
