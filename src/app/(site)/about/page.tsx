import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpLeft,
  BadgeCheck,
  Building2,
  Handshake,
  HeartHandshake,
  MapPin,
  Quote,
  ShieldCheck,
  Target,
} from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import StatsBar from "@/components/site/StatsBar";

export const metadata: Metadata = {
  title: "من نحن — فادي أبو شلانفاه",
  description:
    "تعرّف على فادي أبو شلانفاه، خبير عقاري معتمد في دبي (ORN: 74120) — خبرة في المشاريع تحت التنفيذ والعقارات الفاخرة والاستثمار الذكي.",
};

const journey = [
  { year: "2019", title: "البداية في سوق دبي", desc: "أول خطواتي في الوساطة العقارية مع تركيز كامل على مناطق بايزنس باي ودبي مارينا." },
  { year: "2021", title: "توسيع محفظة المستثمرين", desc: "بناء شبكة عملاء خليجيين ودوليين وأول حجم مبيعات تجاوز 100 مليون درهم سنوياً." },
  { year: "2023", title: "شراكات المطوّرين", desc: "علاقات مباشرة مع كبرى شركات التطوير وصولاً لأسعار ما قبل الطرح الحصرية." },
  { year: "2025", title: "فادي ريلتي", desc: "إطلاق المنصة الرقمية ومجتمع إنستغرام الذي يتجاوز 70 ألف متابع لأخبار السوق." },
  { year: "2026", title: "أكثر من 450 صفقة ناجحة", desc: "مرور علامة تجارية موثوقة في سوق دبي العقاري برقم ترخيص ORN: 74120." },
];

const values = [
  { icon: ShieldCheck, title: "الشفافية أولاً", desc: "أقول لك الحقيقة حتى لو كانت لا تخدم مصلحتي اللحظية — لأن ثقتك هي رأس مالي الحقيقي." },
  { icon: Target, title: "قرارات مبنية على بيانات", desc: "كل توصية مدعومة بأرقام: الأسعار، العوائد، نمو المنطقة، وخطط التسليم." },
  { icon: Handshake, title: "التزام حتى النهاية", desc: "لا أختفي بعد التوقيع — أتابع كل خطوة حتى استلام المفتاح وتسجيل العقد." },
  { icon: HeartHandshake, title: "أهتم بقصتك لا بصفقتك", desc: "أفهم هدفك أولاً: سكن عائلي؟ دخل إيجاري؟ تنويع محفظة؟ ثم أبني المسار المناسب." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ink pt-28 pb-24">
      {/* Hero */}
      <section className="container-site">
        <Reveal>
          <span className="section-kicker">
            <span className="inline-block h-px w-8 bg-gold/70" /> من نحن
          </span>
          <h1 className="max-w-4xl font-kufi text-4xl font-bold leading-tight text-white sm:text-5xl">
            فادي أبو شلانفاه — <span className="gold-text">مرشدك الموثوق</span> في سوق دبي العقاري
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-9 text-neutral-400">
            من شوارع بايزنس باي إلى شواطئ نخلة دبي، ساعدت مئات العائلات والمستثمرين على اتخاذ
            قرارات عقارية ذكية. قصتي مع العقارات لم تبدأ بالصفقات… بل بالناس.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="relative overflow-hidden rounded-3xl border border-gold/30">
            <img
              src="/images/fadi.jpg"
              alt="فادي أبو شلانفاه"
              className="aspect-[21/9] w-full object-cover object-top sm:aspect-[21/8]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-10">
              <div>
                <div className="font-kufi text-2xl font-bold text-white sm:text-3xl">فادي أبو شلانفاه</div>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-gold">
                  <span className="flex items-center gap-1.5">
                    <BadgeCheck size={14} /> مستشار عقاري معتمد
                  </span>
                  <span className="h-1 w-1 rounded-full bg-neutral-600" />
                  <span dir="ltr">ORN: 74120 · Adv: 3186721</span>
                  <span className="h-1 w-1 rounded-full bg-neutral-600" />
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} /> Business Bay, Dubai
                  </span>
                </div>
              </div>
              <Link href="/contact" className="gold-btn">
                ابدأ قصتك معي <ArrowUpLeft size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Stats */}
      <section className="container-site mt-16">
        <Reveal>
          <StatsBar />
        </Reveal>
      </section>

      {/* Story + values */}
      <section className="container-site mt-24 grid gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <SectionHeading
              kicker="قصتي"
              title={
                <>
                  كيف بدأت <span className="gold-text">الرحلة</span>؟
                </>
              }
              center={false}
            />
          </Reveal>
          <Reveal>
            <div className="relative space-y-8 border-r-2 border-gold/30 pr-8">
              {journey.map((j, i) => (
                <div key={j.year} className="relative">
                  <span
                    className="absolute -right-[41px] top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-gold bg-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  <div className="font-display text-sm font-bold tracking-widest text-gold" dir="ltr">
                    {j.year}
                  </div>
                  <h3 className="mt-1 font-kufi text-lg font-bold text-white">{j.title}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-neutral-400">{j.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <SectionHeading
              kicker="قيمنا"
              title={
                <>
                  المبادئ التي <span className="gold-text">لا أساوم عليها</span>
                </>
              }
              center={false}
            />
          </Reveal>
          <div className="space-y-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="group card flex gap-5 p-6 transition-all hover:border-gold/50">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-gold/40 bg-gold/10 text-gold transition-all group-hover:bg-gold group-hover:text-ink-950">
                    <v.icon size={24} />
                  </span>
                  <div>
                    <h3 className="font-kufi text-lg font-bold text-white">{v.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-400">{v.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials band */}
      <section className="mt-24 border-y border-ink-700/70 bg-ink-900/60 py-16">
        <div className="container-site">
          <Reveal>
            <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
              <div className="max-w-xl text-center lg:text-start">
                <Quote size={30} className="mx-auto text-gold/60 lg:mx-0" />
                <p className="mt-4 font-kufi text-xl leading-9 text-white sm:text-2xl">
                  «لا أبرّر لك عقاراً — أشرح لك رقماً. عندما تعرف الأرقام، القرار يصبح
                  <span className="text-gold"> واضحاً بنفسه</span>.»
                </p>
                <div className="mt-4 text-sm font-bold text-neutral-500">— فادي أبو شلانفاه</div>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  { icon: BadgeCheck, k: "رقم السجل العقاري", v: "ORN 74120" },
                  { icon: ShieldCheck, k: "رقم المستشار", v: "ADV 3186721" },
                  { icon: Building2, k: "المقر", v: "Business Bay, Dubai" },
                ].map((c) => (
                  <div key={c.k} className="flex items-center gap-4 rounded-2xl border border-gold/30 bg-ink-850 px-5 py-4">
                    <c.icon size={22} className="shrink-0 text-gold" />
                    <div>
                      <div className="text-[11px] text-neutral-500">{c.k}</div>
                      <div className="text-sm font-bold text-white" dir="ltr">{c.v}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="container-site mt-20">
        <Reveal>
          <div className="rounded-3xl border border-gold/40 bg-gradient-to-br from-gold-600/20 via-ink-900 to-ink-950 p-10 text-center">
            <h2 className="font-kufi text-2xl font-bold text-white sm:text-3xl">
              جاهز لنبدأ رحلتك العقارية في دبي؟
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-8 text-neutral-400">
              احجز استشارة مجانية واحصل على قائمة فرص مخصّصة لميزانيتك خلال 24 ساعة.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="gold-btn">احجز استشارتك</Link>
              <Link href="/projects" className="ghost-btn">تصفح المشاريع</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
