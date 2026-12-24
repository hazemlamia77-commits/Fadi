"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CrmLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "فشل تسجيل الدخول");
      }
      router.push("/crm");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-ink lg:grid-cols-2">
      {/* Branding panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <img src="/images/fadi.jpg" alt="فادي أبو شلانفاه" className="absolute inset-0 h-full w-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/30" />
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-gold/15 blur-[120px]" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/50 bg-ink-950/70 font-display text-2xl font-bold text-gold">F</span>
            <div>
              <div className="font-kufi text-lg font-bold text-white">فادي أبو شلانفاه</div>
              <div className="text-[10px] font-bold tracking-[0.3em] text-gold">FADI REALTY · CRM</div>
            </div>
          </Link>
          <div>
            <h1 className="max-w-md font-kufi text-4xl font-bold leading-snug text-white">
              لوحة التحكم <span className="gold-text">العقارية</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-8 text-neutral-400">
              إدارة العملاء المحتملين، المتابعة، المشاريع والمهام — كل ما تحتاجه لإدارة عملك
              العقاري في مكان واحد.
            </p>
            <div className="mt-8 flex gap-8 border-t border-white/15 pt-6">
              {[
                { v: "450+", k: "صفقة" },
                { v: "70K", k: "متابع" },
                { v: "150+", k: "مشروع" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="font-display text-2xl font-bold text-gold" dir="ltr">{s.v}</div>
                  <div className="text-[11px] text-neutral-500">{s.k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md animate-fade-up">
          <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-neutral-500 transition-colors hover:text-gold">
            <ArrowLeft size={16} className="rotate-180" /> العودة للموقع
          </Link>

          <div className="mb-8">
            <span className="section-kicker">دخول آمن</span>
            <h2 className="font-kufi text-3xl font-bold text-white">تسجيل الدخول</h2>
            <p className="mt-2 text-sm text-neutral-500">أدخل بيانات الحساب للوصول إلى لوحة التحكم</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="label">اسم المستخدم</label>
              <div className="relative">
                <User size={17} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="field pr-12"
                  placeholder="admin"
                  autoComplete="username"
                  dir="ltr"
                />
              </div>
            </div>
            <div>
              <label className="label">كلمة المرور</label>
              <div className="relative">
                <Lock size={17} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field pr-12"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  dir="ltr"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-bold text-red-400">
                <AlertCircle size={15} /> {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="gold-btn w-full !py-4 disabled:opacity-60">
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> جاري الدخول…
                </>
              ) : (
                <>دخول إلى اللوحة</>
              )}
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-gold/30 bg-gold/8 p-4 text-xs leading-6 text-neutral-400">
            <span className="font-bold text-gold">بيانات تجريبية:</span>{" "}
            اسم المستخدم <code className="rounded bg-ink-800 px-1.5 py-0.5 text-gold" dir="ltr">admin</code> ·
            كلمة المرور <code className="rounded bg-ink-800 px-1.5 py-0.5 text-gold" dir="ltr">admin123</code>
          </div>
        </div>
      </div>
    </div>
  );
}
