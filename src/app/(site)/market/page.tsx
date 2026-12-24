import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, Clock, Tag } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "رؤى السوق — تحليلات وأخبار العقارات في دبي",
  description: "تحليلات دورية وأخبار سوق دبي العقاري: الأسعار، العوائد الإيجارية، وفرص الاستثمار.",
};

export default function MarketPage() {
  const [lead, ...rest] = articles;
  return (
    <div className="min-h-screen bg-ink pt-28 pb-24">
      <div className="container-site">
        <Reveal>
          <span className="section-kicker">
            <span className="inline-block h-px w-8 bg-gold/70" /> رؤى السوق
          </span>
          <h1 className="max-w-3xl font-kufi text-4xl font-bold leading-tight text-white sm:text-5xl">
            قراءة <span className="gold-text">السوق</span>… بالأرقام لا بالشائعات
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-9 text-neutral-400">
            تحليلات منتظمة حول أسعار دبي العقارية، أنظمة الدفع، والعوائد — تساعدك على قرار
            استثماري واثق.
          </p>
        </Reveal>

        {/* Featured article */}
        <Reveal className="mt-12">
          <Link
            href={`/market/${lead.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-gold/35 bg-ink-850 transition-all duration-500 hover:border-gold lg:grid-cols-2"
          >
            <div className="relative min-h-[280px] overflow-hidden">
              <img
                src={lead.image}
                alt={lead.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-ink-850/60 lg:bg-gradient-to-l" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <div className="flex items-center gap-3 text-[11px] font-bold">
                <span className="rounded-full border border-gold/50 bg-gold/15 px-3 py-1.5 text-gold">الأحدث</span>
                <span className="text-neutral-500">{lead.tag}</span>
              </div>
              <h2 className="mt-4 font-kufi text-2xl font-bold leading-snug text-white transition-colors group-hover:text-gold sm:text-3xl">
                {lead.title}
              </h2>
              <p className="mt-4 text-sm leading-8 text-neutral-400">{lead.excerpt}</p>
              <div className="mt-6 flex items-center gap-4 text-xs text-neutral-500">
                <span>{lead.date}</span>
                <span className="h-1 w-1 rounded-full bg-gold" />
                <span className="flex items-center gap-1"><Clock size={12} /> {lead.readTime}</span>
              </div>
              <span className="mt-6 flex items-center gap-2 text-sm font-bold text-gold">
                اقرأ المقال كاملاً <ArrowUpLeft size={16} className="transition-transform group-hover:-translate-x-1" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 80}>
              <Link
                href={`/market/${a.slug}`}
                className="group card flex h-full flex-col overflow-hidden transition-all duration-400 hover:-translate-y-1 hover:border-gold/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-gold/40 bg-ink-950/85 px-3 py-1.5 text-[10px] font-black text-gold backdrop-blur">
                    <Tag size={11} /> {a.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-[11px] text-neutral-500">
                    <span>{a.date}</span>
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    <span className="flex items-center gap-1"><Clock size={11} /> {a.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-kufi text-lg font-bold leading-snug text-white transition-colors group-hover:text-gold">
                    {a.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-neutral-400">{a.excerpt}</p>
                  <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-bold text-gold">
                    اقرأ المزيد <ArrowUpLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
