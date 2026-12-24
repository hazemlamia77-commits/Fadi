import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronLeft, Clock, Tag } from "lucide-react";
import { articles } from "@/lib/content";
import Reveal from "@/components/site/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "المقال غير موجود" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const others = articles.filter((a) => a.slug !== slug).slice(0, 3);

  // Article body assembled from excerpt + evergreen analysis blocks.
  const body = [
    `يُعد سوق دبي العقاري من أكثر الأسواق حيويةً في المنطقة، وقد حافظ على زخم قوي طوال العام بفضل الطلب المتزايد من المستثمرين المحليين والأجانب على حدٍّ سواء. في هذا التقرير نستعرض أبرز المؤشرات التي تهم كل مشترٍ أو مستثمر قبل اتخاذ قراره.`,
    `**الطلب يقود الأسعار** — سجّل مؤشر أسعار العقارات في دبي نمواً متواصلاً مدفوعاً بتدفّق السكان الجدد ومشاريع التوسّع الكبرى. المنطقة التي تشهد أعلى طلباً حالياً تبقى المشاريع القريبة من المحاور الرئيسية ووسائل النقل، حيث تجمع بين سهولة الوصول وفرص نمو رأس المال.`,
    `**أهمية نظام الدفع** — مع انتشار أنظمة الدفع المرنة (60/40 و50/50 والتسليم المؤجّل)، أصبح بإمكان المشترين توزيع التدفق النقدي على سنوات عدة. مع ذلك، يبقى قاعدة ثابتة: اختر النظام الذي ينسجم مع قدرتك المالية الحقيقية، لا مع الحماس اللحظي.`,
    `**العائد الإيجاري** — تتراوح العوائد الإيجارية الفعلية في دبي بين 5% و8% سنوياً حسب المنطقة ونوع الوحدة. الوحدات الصغيرة في مناطق الطلب المرتفع (بايزنس باي، جميرا الدائرية، دبي مارينا) تواصل تصدّر لائحة العوائد بفضل سهولة التأجير.`,
    `**خلاصة** — أفضل قرارات 2027 ستكون تلك المبنية على أرقام لا على شائعات: حدّد ميزانيتك، افهم نظام الدفع، اختَر منطقتك بعناية، وتعامل مع وسيط مرخّص يمثّلك بشفافية. وإذا كنت تبحث عن نقطة انطلاق، فابدأ باستشارة مجانية نرسم فيها خريطتك الاستثمارية معاً.`,
  ];

  return (
    <div className="min-h-screen bg-ink pt-28 pb-24">
      <div className="container-site max-w-4xl">
        <nav className="mb-8 flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="hover:text-gold">الرئيسية</Link>
          <ChevronLeft size={12} />
          <Link href="/market" className="hover:text-gold">رؤى السوق</Link>
          <ChevronLeft size={12} />
          <span className="text-gold line-clamp-1">{article.title}</span>
        </nav>

        <Reveal>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold">
            <span className="flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/15 px-3.5 py-2 text-gold">
              <Tag size={12} /> {article.tag}
            </span>
            <span className="text-neutral-500">{article.date}</span>
            <span className="h-1 w-1 rounded-full bg-gold" />
            <span className="flex items-center gap-1 text-neutral-500">
              <Clock size={12} /> {article.readTime}
            </span>
          </div>

          <h1 className="mt-5 font-kufi text-3xl font-bold leading-snug text-white sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-5 border-r-2 border-gold pr-5 text-base leading-9 text-neutral-400">
            {article.excerpt}
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-ink-600">
            <img src={article.image} alt={article.title} className="aspect-[16/9] w-full object-cover" />
          </div>
        </Reveal>

        <article className="mt-10 space-y-6">
          {body.map((para, i) => {
            const parts = para.split("**");
            return (
              <p key={i} className="text-[15.5px] leading-9 text-neutral-300">
                {parts.map((part, j) =>
                  j % 2 === 1 ? (
                    <strong key={j} className="font-bold text-gold">{part}</strong>
                  ) : (
                    <span key={j}>{part}</span>
                  )
                )}
              </p>
            );
          })}
        </article>

        {/* CTA */}
        <div className="mt-14 rounded-3xl border border-gold/40 bg-gradient-to-br from-gold-600/18 to-ink-850 p-8 text-center">
          <h2 className="font-kufi text-xl font-bold text-white sm:text-2xl">
            تحتاج توصية مخصّصة لميزانيتك؟
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-neutral-400">
            احجز استشارة مجانية وسأرسل لك قائمة فرص مختارة خلال 24 ساعة.
          </p>
          <Link href="/contact" className="gold-btn mt-6">احجز استشارتك المجانية</Link>
        </div>

        {/* Others */}
        <section className="mt-16">
          <h2 className="mb-6 flex items-center gap-2 font-kufi text-xl font-bold text-white">
            <span className="h-5 w-1 rounded bg-gold" /> مقالات أخرى
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {others.map((a) => (
              <Link
                key={a.slug}
                href={`/market/${a.slug}`}
                className="group rounded-2xl border border-ink-600 bg-ink-850 p-5 transition-all hover:border-gold/50"
              >
                <div className="text-[10px] font-bold text-gold">{a.tag}</div>
                <h3 className="mt-2 line-clamp-3 text-sm font-bold leading-6 text-white transition-colors group-hover:text-gold">
                  {a.title}
                </h3>
                <span className="mt-3 flex items-center gap-1 text-[11px] text-neutral-500">
                  اقرأ <ArrowRight size={12} className="rotate-180" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
