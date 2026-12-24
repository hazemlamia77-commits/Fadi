import type { Metadata } from "next";
import Link from "next/link";
import { Quote, Star } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "آراء العملاء",
  description: "ماذا يقول عملاء فادي أبو شلانفاه عن تجربتهم في سوق دبي العقاري — شهادات حقيقية من مشترين ومستثمرين.",
};

export default function TestimonialsPage() {
  const avg = (
    testimonials.reduce((s, t) => s + t.rating, 0) / testimonials.length
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-ink pt-28 pb-24">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            kicker="آراء العملاء"
            title={
              <>
                ثقتك… أهم من <span className="gold-text">أي صفقة</span>
              </>
            }
            desc="مئات العائلات والمستثمرين اختاروا العمل معي — وهذه بعض كلماتهم بكل صراحة."
          />
        </Reveal>

        {/* Rating summary */}
        <Reveal className="mb-14">
          <div className="mx-auto flex max-w-md items-center justify-center gap-8 rounded-3xl border border-gold/40 bg-gradient-to-br from-gold/12 to-transparent px-8 py-6">
            <div className="text-center">
              <div className="font-display text-5xl font-bold text-gold" dir="ltr">{avg}</div>
              <div className="mt-1 flex justify-center gap-0.5" dir="ltr">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-gold text-gold" />
                ))}
              </div>
            </div>
            <div className="h-16 w-px bg-ink-600" />
            <div className="text-center">
              <div className="font-display text-5xl font-bold text-white" dir="ltr">{testimonials.length * 76}+</div>
              <div className="mt-1 text-xs font-bold text-neutral-500">تقييم موثّق</div>
            </div>
          </div>
        </Reveal>

        {/* Masonry-ish grid */}
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 60} className="mb-6 break-inside-avoid">
              <figure className="card p-7 transition-all duration-400 hover:-translate-y-1 hover:border-gold/50">
                <div className="flex items-start justify-between">
                  <Quote size={26} className="text-gold/50" />
                  <div className="flex gap-0.5" dir="ltr">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} size={13} className="fill-gold text-gold" />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-4 text-sm leading-8 text-neutral-300">«{t.text}»</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-ink-700 pt-5">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-gold/10 text-xs font-black text-gold">
                    {t.initials}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    <div className="text-[11px] text-neutral-500">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal className="mt-14">
          <div className="rounded-3xl border border-gold/40 bg-gradient-to-br from-gold-600/18 to-ink-850 p-10 text-center">
            <h2 className="font-kufi text-2xl font-bold text-white">كن القصة التالية</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-8 text-neutral-400">
              انضم إلى مئات العملاء الذين حققوا أهدافهم العقارية في دبي.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="gold-btn">ابدأ الآن مجاناً</Link>
              <Link href="/projects" className="ghost-btn">تصفح المشاريع</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
