import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, BadgeCheck, Building2, ChartNoAxesCombined, KeyRound, Scale, ShieldCheck, Sparkles } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "خدماتنا",
  description: "خدمات عقارية متكاملة في دبي: شراء، بيع، استثمار، مشاريع تحت التنفيذ، إدارة أملاك، واستشارات وتقييم.",
};

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  key: KeyRound,
  badge: BadgeCheck,
  chart: ChartNoAxesCombined,
  building: Building2,
  shield: ShieldCheck,
  scale: Scale,
};

const process = [
  { step: "01", title: "جلسة استماع مجانية", desc: "نفهم أهدافك المالية وحيثيتك — السكن، الدخل الإيجاري، أو تنويع المحفظة." },
  { step: "02", title: "بحث وتحليل مخصّص", desc: "أرشّح لك فرصاً مطابقة لمعاييرك من محفظتي الكاملة وعلاقاتي مع المطوّرين." },
  { step: "03", title: "معاينة وتفاوض", desc: "أرافقك في كل معاينة، وأتفاوض بالنيابة عنك على السعر والشروط." },
  { step: "04", title: "تعاقد وتسجيل", desc: "متابعة العقد، التحويل المالي، والتسجيل الرسمي في دائرة الأراضي." },
  { step: "05", title: "ما بعد التسليم", desc: "تسجيل الإيجار، الإدارة، وفرص إعادة البيع — شراكة طويلة المدى." },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-ink pt-28 pb-24">
      <section className="container-site">
        <Reveal>
          <span className="section-kicker">
            <span className="inline-block h-px w-8 bg-gold/70" /> خدماتنا
          </span>
          <h1 className="max-w-3xl font-kufi text-4xl font-bold leading-tight text-white sm:text-5xl">
            خدمات <span className="gold-text">عقارية متكاملة</span> تحت سقف واحد
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-9 text-neutral-400">
            سواء كنت تشتري أول عقار لك، تبيع أصلاً تملكه، أو تبني محفظة استثمارية — أملك
            الخبرة والشبكة لتنفيذ كل خطوة بسلاسة.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] ?? Building2;
            return (
              <Reveal key={s.slug} delay={i * 70}>
                <div className="group card relative flex h-full flex-col overflow-hidden p-7 transition-all duration-400 hover:-translate-y-1 hover:border-gold/50">
                  <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-gold/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-gold/40 bg-gold/10 text-gold transition-all group-hover:bg-gold group-hover:text-ink-950">
                    <Icon size={24} />
                  </span>
                  <div className="relative mt-5 flex items-baseline justify-between gap-2">
                    <h2 className="font-kufi text-xl font-bold text-white">{s.title}</h2>
                    <span className="font-display text-xs text-neutral-600" dir="ltr">{s.titleEn}</span>
                  </div>
                  <p className="relative mt-3 flex-1 text-sm leading-7 text-neutral-400">{s.desc}</p>
                  <ul className="relative mt-5 space-y-2.5 border-t border-ink-700 pt-5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-xs font-medium text-neutral-300">
                        <Sparkles size={13} className="shrink-0 text-gold" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="mt-24 border-y border-ink-700/70 bg-ink-900/60 py-20">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              kicker="آلية العمل"
              title={
                <>
                  رحلة واضحة… من الفكرة إلى <span className="gold-text">المفتاح</span>
                </>
              }
              desc="خمس خطوات فقط تفصلك عن عقاراتك الجديدة في دبي."
            />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 80}>
                <div className="relative h-full rounded-2xl border border-ink-600 bg-ink-850 p-6 transition-all hover:border-gold/50">
                  <div className="font-display text-3xl font-bold text-gold/80" dir="ltr">{p.step}</div>
                  <div className="mt-3 h-px w-10 bg-gold" />
                  <h3 className="mt-4 font-kufi text-base font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-neutral-400">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-site mt-20">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-gold/40 bg-gradient-to-br from-gold-600/20 via-ink-900 to-ink-950 p-10 lg:flex-row">
            <div>
              <h2 className="font-kufi text-2xl font-bold text-white">أي خدمة تحتاجها… أنا جاهز</h2>
              <p className="mt-2 text-sm text-neutral-400">استشارة أولى مجانية عبر الهاتف أو في مكتبي بدبي بايزنس باي.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="gold-btn">
                تواصل الآن <ArrowUpLeft size={16} />
              </Link>
              <Link href="/projects" className="ghost-btn">تصفح المشاريع</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
