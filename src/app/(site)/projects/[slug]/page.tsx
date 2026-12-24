import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpLeft,
  BadgeCheck,
  Bath,
  BedDouble,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  MapPin,
  Phone,
  Ruler,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { getDb } from "@/lib/db";
import { formatAED, monthlyEstimate } from "@/lib/format";
import ProjectCard, { StatusBadge } from "@/components/site/ProjectCard";
import InquiryForm from "@/components/site/InquiryForm";
import Reveal from "@/components/site/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getDb().projects.find((p) => p.slug === slug);
  if (!project) return { title: "المشروع غير موجود" };
  return {
    title: `${project.title} — ${project.area}`,
    description: `${project.title} في ${project.area}: ${project.type} بأسعار تبدأ من ${project.priceMin.toLocaleString("en-US")} درهم، تسليم ${project.handover}.`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = getDb();
  const project = db.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const similar = db.projects
    .filter((p) => p.id !== project.id && (p.area === project.area || p.type === project.type))
    .slice(0, 3);

  const gallery = [project.image, ...project.gallery];
  const monthly = monthlyEstimate(project.priceMin, project.paymentPlan.down, 4);
  const pp = project.paymentPlan;
  const duringPer = pp.during > 0 ? Math.round(pp.during / 3) : 0; // rough quarterly split display

  return (
    <div className="min-h-screen bg-ink pt-28 pb-24">
      <div className="container-site">
        {/* Breadcrumb */}
        <nav className="mb-7 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="transition-colors hover:text-gold">الرئيسية</Link>
          <ChevronLeft size={12} />
          <Link href="/projects" className="transition-colors hover:text-gold">المشاريع</Link>
          <ChevronLeft size={12} />
          <Link href={`/projects?area=${encodeURIComponent(project.area)}`} className="transition-colors hover:text-gold">
            {project.area}
          </Link>
          <ChevronLeft size={12} />
          <span className="text-gold">{project.title}</span>
        </nav>

        {/* Title row */}
        <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
              <span className="rounded-full border border-ink-600 bg-ink-800 px-3 py-1.5 text-[11px] font-bold text-neutral-300">
                {project.type}
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-gold">
                <MapPin size={14} /> {project.area} · {project.community}
              </span>
            </div>
            <h1 className="mt-3 font-kufi text-3xl font-bold text-white sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-1 text-sm font-bold tracking-wider text-neutral-500" dir="ltr">
              {project.titleEn} · {project.developer}
            </p>
          </div>
          <div className="rounded-2xl border border-gold/40 bg-gold/8 px-6 py-4 text-start">
            <div className="text-[11px] font-bold text-neutral-400">الأسعار تبدأ من</div>
            <div className="mt-1 font-display text-3xl font-bold text-gold" dir="ltr">
              {project.priceMin.toLocaleString("en-US")} <span className="text-sm">AED</span>
            </div>
            <div className="mt-1 text-[11px] text-neutral-400">
              حتى {project.priceMax.toLocaleString("en-US")} AED
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-10 grid gap-4 lg:grid-cols-[1.7fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-ink-600">
            <img
              src={gallery[0]}
              alt={project.title}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 right-5 flex gap-2">
              <span className="rounded-full bg-ink-950/80 px-4 py-2 text-xs font-bold text-gold backdrop-blur">
                {project.views.toLocaleString("en-US")} مشاهدة
              </span>
              <span className="rounded-full bg-ink-950/80 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                عائد متوقع <span className="text-gold">{project.roi}%</span>
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {gallery.slice(1, 3).map((g, i) => (
              <div key={i} className="overflow-hidden rounded-3xl border border-ink-600">
                <img
                  src={g}
                  alt={`${project.title} — صورة ${i + 2}`}
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-105 lg:aspect-auto lg:h-full"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* Main content */}
          <div className="space-y-10">
            {/* Key specs */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { icon: BedDouble, label: "غرف النوم", value: project.bedrooms.includes("استوديو") ? "استوديو – 3" : `${project.bedrooms[0]} – ${project.bedrooms[project.bedrooms.length - 1]}` },
                { icon: Bath, label: "الحمامات", value: `${project.bathroomsMin}+` },
                { icon: Ruler, label: "المساحة", value: `${project.sizeMin.toLocaleString("en-US")}+ قدم²` },
                { icon: CalendarClock, label: "التسليم", value: project.handover },
              ].map((s) => (
                <div key={s.label} className="card p-5 text-center">
                  <s.icon size={22} className="mx-auto text-gold" />
                  <div className="mt-3 font-display text-lg font-bold text-white">{s.value}</div>
                  <div className="mt-1 text-[11px] text-neutral-500">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <section>
              <h2 className="mb-4 flex items-center gap-2 font-kufi text-xl font-bold text-white">
                <span className="h-5 w-1 rounded bg-gold" /> نبذة عن المشروع
              </h2>
              <p className="text-[15px] leading-9 text-neutral-400">{project.description}</p>
            </section>

            {/* Highlights */}
            <section>
              <h2 className="mb-4 flex items-center gap-2 font-kufi text-xl font-bold text-white">
                <span className="h-5 w-1 rounded bg-gold" /> أبرز المزايا
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3 rounded-xl border border-ink-700 bg-ink-850 p-4 text-sm leading-6 text-neutral-300">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-gold" />
                    {h}
                  </div>
                ))}
              </div>
            </section>

            {/* Amenities */}
            <section>
              <h2 className="mb-4 flex items-center gap-2 font-kufi text-xl font-bold text-white">
                <span className="h-5 w-1 rounded bg-gold" /> المرافق والخدمات
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {project.amenities.map((a) => (
                  <span key={a} className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/8 px-4 py-2.5 text-xs font-bold text-neutral-200">
                    <Sparkles size={13} className="text-gold" /> {a}
                  </span>
                ))}
              </div>
            </section>

            {/* Payment plan */}
            <section className="card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-700 bg-gradient-to-l from-gold/12 to-transparent px-6 py-5">
                <h2 className="flex items-center gap-2 font-kufi text-xl font-bold text-white">
                  <TrendingUp size={19} className="text-gold" /> نظام الدفع
                </h2>
                <span className="rounded-full border border-gold/50 bg-gold/15 px-4 py-2 text-sm font-black text-gold">
                  {pp.label}
                </span>
              </div>
              <div className="grid gap-px bg-ink-700 sm:grid-cols-3">
                <div className="bg-ink-850 p-6 text-center">
                  <div className="text-xs font-bold text-neutral-500">دفعة أولى عند الحجز</div>
                  <div className="mt-2 font-display text-3xl font-bold text-gold" dir="ltr">{pp.down}%</div>
                  <div className="mt-1 text-[11px] text-neutral-500" dir="ltr">
                    ≈ {Math.round((project.priceMin * pp.down) / 100).toLocaleString("en-US")} AED
                  </div>
                </div>
                <div className="bg-ink-850 p-6 text-center">
                  <div className="text-xs font-bold text-neutral-500">أثناء فترة البناء</div>
                  <div className="mt-2 font-display text-3xl font-bold text-white" dir="ltr">{pp.during}%</div>
                  {duringPer > 0 && (
                    <div className="mt-1 text-[11px] text-neutral-500">دفعات مستقطبة كل ربع سنة</div>
                  )}
                </div>
                <div className="bg-ink-850 p-6 text-center">
                  <div className="text-xs font-bold text-neutral-500">عند التسليم</div>
                  <div className="mt-2 font-display text-3xl font-bold text-white" dir="ltr">{pp.onHandover}%</div>
                  {pp.postHandoverYears > 0 && (
                    <div className="mt-1 text-[11px] text-gold">
                      + تقسيط بعد التسليم على {pp.postHandoverYears} سنوات
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-700 px-6 py-5 text-sm">
                <span className="text-neutral-400">
                  تقدير الدفعة الشهرية أثناء التنفيذ:
                  <span className="mx-1.5 font-display text-lg font-bold text-gold" dir="ltr">
                    {monthly.toLocaleString("en-US")}
                  </span>
                  درهم/شهر
                </span>
                <span className="text-[11px] text-neutral-600">* تقدير إرشادي يعتمد على مدة 4 سنوات</span>
              </div>
            </section>

            {/* Developer */}
            <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink-600 bg-ink-850 p-6">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/40 bg-gold/10">
                  <Building2 size={24} className="text-gold" />
                </span>
                <div>
                  <div className="text-xs text-neutral-500">المطوّر</div>
                  <div className="font-bold text-white" dir="ltr">{project.developer}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                <BadgeCheck size={17} /> مطوّر مسجّل لدى ريرا
              </div>
            </section>

            {/* Inquiry form */}
            <section id="inquiry" className="card p-7">
              <h2 className="mb-1 font-kufi text-xl font-bold text-white">اطلب تفاصيل {project.title}</h2>
              <p className="mb-6 text-sm text-neutral-400">
                أرسل طلبك وسأرسل لك كتيب الأسعار وقائمة الوحدات المتاحة خلال أقل من 24 ساعة.
              </p>
              <InquiryForm projectInterest={project.slug} subject={`استفسار عن ${project.title}`} />
            </section>
          </div>

          {/* Sticky sidebar */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="card overflow-hidden">
              <div className="bg-gradient-to-br from-gold/20 to-transparent p-6">
                <div className="text-xs font-bold text-neutral-400">تواصل مباشر مع فادي</div>
                <div className="mt-2 font-kufi text-lg font-bold text-white">مستعد للإجابة عن كل أسئلتك</div>
              </div>
              <div className="space-y-3 p-6">
                <a
                  href={`tel:${db.settings.phone.replace(/\s/g, "")}`}
                  className="gold-btn w-full"
                  dir="ltr"
                >
                  <Phone size={16} /> {db.settings.phone}
                </a>
                <a
                  href={`https://wa.me/${db.settings.whatsapp}?text=${encodeURIComponent(`مرحباً فادي، أرغب بتفاصيل مشروع ${project.title}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="ghost-btn w-full"
                >
                  واتساب فوري
                </a>
                <a href="#inquiry" className="ghost-btn w-full">
                  طلب كتيب الأسعار
                </a>
              </div>
              <div className="border-t border-ink-700 p-6 text-xs leading-6 text-neutral-500">
                <div className="flex items-center justify-between">
                  <span>النظام</span>
                  <span className="font-bold text-gold">{pp.label}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span>التسليم</span>
                  <span className="font-bold text-white">{project.handover}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span>عائد إيجار متوقع</span>
                  <span className="font-bold text-emerald-400" dir="ltr">{project.roi}%</span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-gold/30 bg-gold/8 p-5 text-xs leading-7 text-neutral-400">
              <span className="font-bold text-gold">نصيحة فادي:</span>{" "}
              {project.status === "جاهز"
                ? "العقارات الجاهزة تمنحك دخلاً إيجارياً فورياً — مناسبة لمن يبحث عن تدفق نقدي مستقر."
                : "مشاريع ما قبل الطرح تمنحك أسعار أفضل بنظام دفع مريح — الأنسب لبناء رأس مال على المدى المتوسط."}
            </div>
          </aside>
        </div>

        {/* Similar projects */}
        {similar.length > 0 && (
          <section className="mt-20">
            <Reveal>
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-kufi text-2xl font-bold text-white">
                  مشاريع <span className="gold-text">مشابهة</span>
                </h2>
                <Link href="/projects" className="flex items-center gap-1 text-sm font-bold text-gold hover:underline">
                  كل المشاريع <ArrowUpLeft size={15} />
                </Link>
              </div>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {similar.map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
