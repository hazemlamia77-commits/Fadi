import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import InquiryForm from "@/components/site/InquiryForm";
import { Instagram, Mail, MapPin, Phone, Clock, BadgeCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "احجز استشارة عقارية مجانية مع فادي أبو شلانفاه في دبي — رد خلال أقل من 24 ساعة.",
};

export default function ContactPage() {
  const { settings } = getDb();

  const channels = [
    {
      icon: Phone,
      label: "اتصال مباشر",
      value: settings.phone,
      href: `tel:${settings.phone.replace(/\s/g, "")}`,
      dir: "ltr" as const,
      desc: "من 9 صباحاً حتى 9 مساءً",
    },
    {
      icon: ({ size = 20 }: { size?: number }) => (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      ),
      label: "واتساب",
      value: `+${settings.whatsapp}`,
      href: `https://wa.me/${settings.whatsapp}`,
      dir: "ltr" as const,
      desc: "الأسرع للرد على الاستفسارات",
    },
    {
      icon: Instagram,
      label: "إنستغرام",
      value: `@${settings.instagram}`,
      href: `https://instagram.com/${settings.instagram}`,
      dir: "ltr" as const,
      desc: "آخر المشاريع والعروض",
    },
    {
      icon: Mail,
      label: "البريد الإلكتروني",
      value: settings.email,
      href: `mailto:${settings.email}`,
      dir: "ltr" as const,
      desc: "للعروض الرسمية والعقود",
    },
  ];

  return (
    <div className="min-h-screen bg-ink pt-28 pb-24">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            kicker="تواصل معنا"
            title={
              <>
                لنجعل قصدك العقاري في دبي <span className="gold-text">واقعياً</span>
              </>
            }
            desc="أرسل طلبك أو اتصل مباشرة — الرد خلال أقل من 24 ساعة، والاستشارة الأولى مجانية دائماً."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
          {/* Form */}
          <Reveal>
            <div className="card p-7 sm:p-9">
              <div className="mb-7 flex items-center gap-4 border-b border-ink-700 pb-6">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/40 bg-gold/10">
                  <BadgeCheck size={26} className="text-gold" />
                </span>
                <div>
                  <h2 className="font-kufi text-xl font-bold text-white">استشارة مجانية</h2>
                  <p className="mt-1 text-xs text-neutral-500">
                    يملأ الطلب وصولاً مباشرة إلى لوحة التحكم الخاصة بي
                  </p>
                </div>
              </div>
              <InquiryForm subject="استشارة عقارية عبر الموقع" />
            </div>
          </Reveal>

          {/* Channels */}
          <div className="space-y-5">
            <Reveal delay={80}>
              <div className="card overflow-hidden">
                <div className="bg-gradient-to-br from-gold/18 to-transparent px-6 py-5">
                  <h3 className="font-kufi text-lg font-bold text-white">قنوات التواصل المباشر</h3>
                </div>
                <div className="divide-y divide-ink-700">
                  {channels.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-gold/5"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold/40 bg-gold/10 text-gold transition-all group-hover:bg-gold group-hover:text-ink-950">
                        <c.icon size={20} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-neutral-500">{c.label}</div>
                        <div className="truncate text-sm font-bold text-white transition-colors group-hover:text-gold" dir={c.dir}>
                          {c.value}
                        </div>
                        <div className="text-[11px] text-neutral-600">{c.desc}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card p-6">
                <h3 className="flex items-center gap-2 font-kufi text-base font-bold text-white">
                  <MapPin size={17} className="text-gold" /> المقر
                </h3>
                <p className="mt-3 text-sm leading-7 text-neutral-400" dir="ltr">
                  {settings.address}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500">
                  <Clock size={14} className="text-gold" />
                  السبت – الخميس: 9:00 ص – 9:00 م · الجمعة: مغلق
                </div>
                <div className="mt-5 rounded-xl border border-gold/30 bg-gold/8 p-4 text-xs leading-6 text-neutral-400">
                  <span className="font-bold text-gold">ترخيص رسمي:</span> ORN {settings.orN} ·
                  مستشار عقاري {settings.advNo}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
