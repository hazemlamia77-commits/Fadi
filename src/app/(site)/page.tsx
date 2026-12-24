import Link from "next/link";
import {
  ArrowUpLeft,
  BadgeCheck,
  Building2,
  ChartNoAxesCombined,
  KeyRound,
  Quote,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import Hero from "@/components/site/Hero";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import ProjectCard from "@/components/site/ProjectCard";
import StatsBar from "@/components/site/StatsBar";
import { getDb } from "@/lib/db";
import { services, testimonials, articles } from "@/lib/content";

const whyPoints = [
  {
    icon: BadgeCheck,
    title: "ترخيص رسمي موثّق",
    desc: "مسجّل برقم ORN: 74120 ورقم مستشار عقاري 3186721 — تعامل بثقة كاملة مع وسيط معتمد من دائرة التنظيم العقاري.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "قرارات مبنية على أرقام",
    desc: "تحليل عائدات ونمو أسعار حقيقي لكل مشروع، بلا مبالغات تسويقية — تعرف بالضبط ماذا تشتري ولماذا.",
  },
  {
    icon: KeyRound,
    title: "وصول حصري للمشاريع",
    desc: "أسعار ما قبل الطرح ووحدات نادرة عبر علاقات مباشرة مع كبرى شركات التطوير في دبي.",
  },
  {
    icon: ShieldCheck,
    title: "متابعة شاملة حتى التسجيل",
    desc: "من أول معاينة حتى استلام المفتاح والتسجيل في دائرة الأراضي — أتابع كل خطوة نيابةً عنك.",
  },
];

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  key: KeyRound,
  badge: BadgeCheck,
  chart: ChartNoAxesCombined,
  building: Building2,
  shield: ShieldCheck,
  scale: Scale,
};

export default function HomePage() {
  const db = getDb();
  const featured = db.projects.filter((p) => p.featured).slice(0, 6);
  const latest = [...db.projects].slice(0, 3);

  return (
    <>
      <Hero />

      {/* ── Featured projects ── */}
      <section className="relative py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              kicker="فرص مختارة"
              title={
                <>
                  مشاريع <span className="gold-text">مميّزة</span> هذا الأسبوع
                </>
              }
              desc="مجموعة منتقاة من أبرز مشاريع دبي تحت التنفيذ والعقارات الجاهزة — بأسعار تنافسية وأنظمة دفع مرنة."
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href="/projects" className="ghost-btn">
              عرض جميع المشاريع <ArrowUpLeft size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="pb-24">
        <div className="container-site">
          <Reveal>
            <StatsBar />
          </Reveal>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="relative border-y border-ink-700/70 bg-ink-900/60 py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,.06),transparent_55%)]" />
        <div className="container-site relative">
          <Reveal>
            <SectionHeading
              kicker="خدماتنا"
              title={
                <>
                  كل ما تحتاجه لعالم <span className="gold-text">العقارات</span>
                </>
              }
              desc="خدمات متكاملة للمشترين والبائعين والمستثمرين — بخبرة محلية ومرتبطة برقم ترخيص رسمي."
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = iconMap[s.icon] ?? Building2;
              return (
                <Reveal key={s.slug} delay={i * 70}>
                  <div className="group card relative h-full overflow-hidden p-7 transition-all duration-400 hover:-translate-y-1 hover:border-gold/50">
                    <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-gold/8 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-gold/40 bg-gold/10 text-gold transition-all group-hover:bg-gold group-hover:text-ink-950">
                      <Icon size={24} />
                    </span>
                    <h3 className="relative mt-5 font-kufi text-xl font-bold text-white">{s.title}</h3>
                    <p className="relative mt-3 text-sm leading-7 text-neutral-400">{s.desc}</p>
                    <ul className="relative mt-4 space-y-2">
                      {s.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-xs text-neutral-500">
                          <Sparkles size={12} className="text-gold" /> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why Fadi ── */}
      <section className="py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-gold/30">
                <img src="/images/fadi.jpg" alt="فادي أبو شلانفاه" className="aspect-[4/5] w-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
              </div>
              {/* Experience card */}
              <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-gold/40 bg-ink-950/95 p-5 backdrop-blur sm:left-auto sm:w-72">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-gold font-display text-lg font-bold text-gold">
                    F
                  </span>
                  <div>
                    <div className="font-kufi text-base font-bold text-white">فادي أبو شلانفاه</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-bold text-gold">
                      <BadgeCheck size={13} /> مستشار عقاري معتمد · دبي
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink-700 pt-4 text-center">
                  <div>
                    <div className="font-display text-lg font-bold text-gold" dir="ltr">74120</div>
                    <div className="text-[9px] text-neutral-500">ORN</div>
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold text-gold" dir="ltr">3186721</div>
                    <div className="text-[9px] text-neutral-500">ADV</div>
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold text-gold" dir="ltr">70K+</div>
                    <div className="text-[9px] text-neutral-500">FOLLOWERS</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-5 -right-5 hidden h-28 w-28 rounded-3xl border border-gold/30 bg-ink-900/90 backdrop-blur sm:grid sm:place-items-center">
                <div className="text-center">
                  <Wallet size={22} className="mx-auto text-gold" />
                  <div className="mt-1.5 font-display text-sm font-bold text-gold">AED 1B+</div>
                  <div className="text-[9px] text-neutral-500">مبيعات</div>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="section-kicker">
                <span className="inline-block h-px w-8 bg-gold/70" /> لماذا فادي؟
              </span>
              <h2 className="font-kufi text-3xl font-bold leading-snug text-white sm:text-4xl">
                مرشدك الذكي في سوق دبي
                <span className="gold-text"> العقاري</span>
              </h2>
              <p className="mt-5 text-base leading-8 text-neutral-400">
                أكثر من مجرد وسيط — شريك استراتيجي يفهم أهدافك المالية، يزيل المخاطر من قرارك،
                ويفتح لك أبواباً لا تظهر في الإعلانات المفتوحة. من بايزنس باي إلى إميرتس هيلز،
                أعمل معك بالشفافية الكاملة حتى تحقيق هدفك.
              </p>
            </Reveal>

            <div className="mt-10 space-y-5">
              {whyPoints.map((w, i) => (
                <Reveal key={w.title} delay={i * 80}>
                  <div className="group flex gap-4 rounded-2xl border border-transparent p-4 transition-all hover:border-ink-600 hover:bg-ink-850/70">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold/40 bg-gold/10 text-gold transition-all group-hover:bg-gold group-hover:text-ink-950">
                      <w.icon size={20} />
                    </span>
                    <div>
                      <h3 className="font-bold text-white">{w.title}</h3>
                      <p className="mt-1.5 text-sm leading-7 text-neutral-400">{w.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 flex flex-wrap gap-4">
              <Link href="/about" className="gold-btn">
                تعرّف عليّ أكثر <ArrowUpLeft size={16} />
              </Link>
              <Link href="/contact" className="ghost-btn">
                احجز استشارة مجانية
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="border-y border-ink-700/70 bg-ink-900/60 py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              kicker="آراء العملاء"
              title={
                <>
                  ثقة <span className="gold-text">كتبها عملاؤنا</span>
                </>
              }
              desc="مئات الصفقات الناجحة… وهذه بعض كلمات أصحابها."
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <figure className="card flex h-full flex-col p-7 transition-all duration-400 hover:-translate-y-1 hover:border-gold/50">
                  <Quote size={28} className="text-gold/50" />
                  <blockquote className="mt-4 flex-1 text-sm leading-8 text-neutral-300">
                    «{t.text}»
                  </blockquote>
                  <div className="mt-5 flex items-center justify-between border-t border-ink-700 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-gold/10 text-xs font-black text-gold">
                        {t.initials}
                      </span>
                      <div>
                        <figcaption className="text-sm font-bold text-white">{t.name}</figcaption>
                        <div className="text-[11px] text-neutral-500">{t.role}</div>
                      </div>
                    </div>
                    <div className="flex gap-0.5" dir="ltr">
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <Star key={s} size={13} className="fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link href="/testimonials" className="ghost-btn">
              قراءة المزيد من الآراء <ArrowUpLeft size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Market insights ── */}
      <section className="py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              kicker="رؤى السوق"
              title={
                <>
                  آخر <span className="gold-text">تحليلات</span> وأخبار السوق
                </>
              }
              desc="تقرير دوري يشرح ما يحدث في سوق دبي العقاري — بلغة بسيطة وأرقام حقيقية."
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 90}>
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
                    <span className="absolute top-4 right-4 rounded-full border border-gold/40 bg-ink-950/85 px-3 py-1.5 text-[10px] font-black text-gold backdrop-blur">
                      {a.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 text-[11px] text-neutral-500">
                      <span>{a.date}</span>
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      <span>{a.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-kufi text-lg font-bold leading-snug text-white transition-colors group-hover:text-gold">
                      {a.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-7 text-neutral-400">{a.excerpt}</p>
                    <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-bold text-gold">
                      اقرأ التحليل <ArrowUpLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pb-24">
        <div className="container-site">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-gold-600/25 via-ink-900 to-ink-950 p-10 sm:p-14">
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/20 blur-[90px]" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gold/12 blur-[90px]" />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="section-kicker">الخطوة الأولى مجانية</span>
                  <h2 className="font-kufi text-3xl font-bold leading-snug text-white sm:text-4xl">
                    جاهز لشراء عقاراتك الأولى في دبي؟
                    <br />
                    <span className="gold-text">لنبدأ بجلسة استشارة مجانية.</span>
                  </h2>
                  <p className="mt-4 text-neutral-400 leading-8">
                    أخبرني بميزانيتك وأهدافك، وسأجهّز لك قائمة فرص مخصّصة خلال 24 ساعة — بلا أي
                    التزام.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-4">
                  <Link href="/contact" className="gold-btn px-9 py-4">
                    احجز استشارتك الآن
                  </Link>
                  <a
                    href="https://wa.me/971585689191"
                    target="_blank"
                    rel="noreferrer"
                    className="ghost-btn px-9 py-4"
                  >
                    راسلنا واتساب
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
