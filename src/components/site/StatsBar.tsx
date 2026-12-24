"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 1600, start: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

const stats = [
  { value: 70, suffix: "K+", label: "متابع على إنستغرام", sub: "fadi.realty" },
  { value: 150, suffix: "+", label: "مشروع مُسوَّق", sub: "عقار ومشروع" },
  { value: 450, suffix: "+", label: "صفقة ناجحة", sub: "عميل سعيد" },
  { value: 1, suffix: "B+", label: "حجم مبيعات بالدرهم", sub: "مبيعات مُستحوذة", prefix: "" },
];

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStart(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-gold/25 bg-gold/20 lg:grid-cols-4">
      {stats.map((s, i) => (
        <StatItem key={s.label} stat={s} start={start} delay={i * 150} />
      ))}
    </div>
  );
}

function StatItem({
  stat,
  start,
  delay,
}: {
  stat: (typeof stats)[number];
  start: boolean;
  delay: number;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!start) return;
    const t = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(t);
  }, [start, delay]);
  const value = useCountUp(stat.value, 1500, ready);

  return (
    <div className="bg-ink-950 px-6 py-8 text-center transition-colors hover:bg-ink-900">
      <div className="font-display text-4xl font-bold text-gold sm:text-5xl" dir="ltr">
        {value}
        {stat.suffix}
      </div>
      <div className="mt-2 text-sm font-bold text-white">{stat.label}</div>
      <div className="mt-1 text-[11px] tracking-wider text-neutral-500" dir="ltr">
        {stat.sub}
      </div>
    </div>
  );
}
