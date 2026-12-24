import Link from "next/link";
import { Instagram, Phone, Mail, MapPin, ArrowUpLeft } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export default function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-ink-600/70 bg-ink-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/50 bg-gradient-to-br from-gold-400/20 to-transparent font-display text-2xl font-bold text-gold">
              F
            </span>
            <div>
              <div className="font-kufi text-lg font-bold text-white">فادي أبو شلانفاه</div>
              <div className="text-[10px] font-bold tracking-[0.3em] text-gold/90">FADI REALTY</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-7 text-neutral-400">
            خبير عقاري معتمد في دبي، متخصص في المشاريع تحت التنفيذ والعقارات الفاخرة والاستثمار
            الذكي. رقمني تجربتك من أول استشارة حتى تسجيل العقد.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={`https://instagram.com/${settings.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink-600 text-neutral-400 transition-all hover:border-gold hover:text-gold"
              aria-label="إنستغرام"
            >
              <Instagram size={17} />
            </a>
            <a
              href={`https://wa.me/${settings.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink-600 text-neutral-400 transition-all hover:border-gold hover:text-gold"
              aria-label="واتساب"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
            </a>
            <a
              href={`tel:${settings.phone.replace(/\s/g, "")}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink-600 text-neutral-400 transition-all hover:border-gold hover:text-gold"
              aria-label="اتصال"
            >
              <Phone size={17} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-5 text-sm font-black tracking-widest text-gold">روابط سريعة</h3>
          <ul className="space-y-3 text-sm text-neutral-400">
            {[
              { href: "/projects", label: "جميع المشاريع" },
              { href: "/services", label: "خدماتنا" },
              { href: "/about", label: "من نحن" },
              { href: "/market", label: "رؤى السوق" },
              { href: "/testimonials", label: "آراء العملاء" },
              { href: "/contact", label: "تواصل معنا" },
              { href: "/crm/login", label: "لوحة التحكم (CRM)" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex items-center gap-2 transition-colors hover:text-gold">
                  <ArrowUpLeft size={13} className="text-gold/60 transition-transform group-hover:-translate-x-1" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas */}
        <div>
          <h3 className="mb-5 text-sm font-black tracking-widest text-gold">مناطق نخدمها</h3>
          <ul className="space-y-3 text-sm text-neutral-400">
            {[
              "دبي مارينا",
              "بايزنس باي",
              "وسط مدينة دبي",
              "نخلة دبي",
              "دبي هيلز",
              "خليج دبي",
              "قرية جميرا الدائرية",
              "إميرتس هيلز",
            ].map((a) => (
              <li key={a}>
                <Link
                  href={`/projects?area=${encodeURIComponent(a)}`}
                  className="transition-colors hover:text-gold"
                >
                  {a}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-sm font-black tracking-widest text-gold">تواصل معنا</h3>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span className="leading-6" dir="ltr">
                {settings.address}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-gold" />
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`} dir="ltr" className="hover:text-gold">
                {settings.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="shrink-0 text-gold" />
              <a href={`mailto:${settings.email}`} dir="ltr" className="hover:text-gold">
                {settings.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Instagram size={16} className="shrink-0 text-gold" />
              <a
                href={`https://instagram.com/${settings.instagram}`}
                target="_blank"
                rel="noreferrer"
                dir="ltr"
                className="hover:text-gold"
              >
                @{settings.instagram}
              </a>
            </li>
          </ul>
          <div className="mt-6 rounded-xl border border-gold/25 bg-gold/5 p-4 text-xs leading-6 text-neutral-400">
            <span className="font-bold text-gold">المحتوى المعتمد قانونياً:</span>
            <br />
            ORN: {settings.orN} | Adv: {settings.advNo}
          </div>
        </div>
      </div>

      <div className="border-t border-ink-700/80">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {year} فادي أبو شلانفاه للعقارات — جميع الحقوق محفوظة.
          </p>
          <p dir="ltr" className="font-display">
            Designed with <span className="text-gold">gold</span> &amp; <span className="text-white">black</span> · Dubai, UAE
          </p>
        </div>
      </div>
    </footer>
  );
}
