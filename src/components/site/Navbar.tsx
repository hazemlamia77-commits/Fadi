"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Lock, Phone } from "lucide-react";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/projects", label: "المشاريع" },
  { href: "/services", label: "خدماتنا" },
  { href: "/about", label: "من نحن" },
  { href: "/market", label: "رؤى السوق" },
  { href: "/testimonials", label: "آراء العملاء" },
  { href: "/contact", label: "تواصل معنا" },
];

export default function Navbar({ phone }: { phone: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-ink-600/70 bg-ink-950/90 shadow-[0_10px_40px_-20px_rgba(0,0,0,.9)] backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-black/70 to-transparent"
      }`}
    >
      <div className="container-site flex h-20 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/50 bg-gradient-to-br from-gold-400/20 to-transparent font-display text-2xl font-bold text-gold transition-all group-hover:shadow-gold">
            F
          </span>
          <span className="leading-tight">
            <span className="block font-kufi text-base font-bold text-white sm:text-lg">
              فادي أبو شلانفاه
            </span>
            <span className="block text-[10px] font-bold tracking-[0.3em] text-gold/90">
              FADI REALTY · DUBAI
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 xl:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-gold" : "text-neutral-300 hover:text-gold"
                }`}
              >
                {l.label}
                {active && (
                  <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm font-bold text-neutral-200 transition-colors hover:text-gold"
            dir="ltr"
          >
            <Phone size={15} className="text-gold" />
            {phone}
          </a>
          <Link
            href="/crm/login"
            className="flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2.5 text-xs font-bold text-gold transition-all hover:bg-gold hover:text-ink-950"
          >
            <Lock size={13} />
            لوحة التحكم
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-ink-600 bg-white/5 text-gold xl:hidden"
          aria-label="القائمة"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-ink-700/70 bg-ink-950/98 backdrop-blur-xl transition-all duration-400 xl:hidden ${
          open ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="container-site flex flex-col gap-1 py-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                pathname === l.href
                  ? "bg-gold/10 text-gold"
                  : "text-neutral-300 hover:bg-white/5 hover:text-gold"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3 flex gap-3">
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-bold text-ink-950"
              dir="ltr"
            >
              <Phone size={15} /> {phone}
            </a>
            <Link
              href="/crm/login"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold/50 px-4 py-3 text-sm font-bold text-gold"
            >
              <Lock size={14} /> لوحة التحكم
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
