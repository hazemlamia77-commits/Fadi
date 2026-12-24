"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

export default function InquiryForm({
  projectInterest = "",
  subject = "استفسار عام",
  compact = false,
}: {
  projectInterest?: string;
  subject?: string;
  compact?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, projectInterest, subject }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
      setError("تعذّر إرسال الرسالة، يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.");
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-12 text-center">
        <CheckCircle2 size={44} className="text-emerald-400" />
        <h3 className="mt-4 font-kufi text-xl font-bold text-white">تم استلام طلبك بنجاح!</h3>
        <p className="mt-2 max-w-sm text-sm leading-7 text-neutral-400">
          سأتواصل معك خلال أقل من 24 ساعة لمناقشة التفاصيل. يمكنك أيضاً مراسلتي مباشرة عبر
          واتساب للسرعة الأكبر.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-bold text-gold underline"
        >
          إرسال طلب آخر
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "space-y-4" : "space-y-5"}>
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label className="label">الاسم الكامل *</label>
          <input name="name" required placeholder="مثال: أحمد محمد" className="field" />
        </div>
        <div>
          <label className="label">رقم الهاتف / واتساب *</label>
          <input
            name="phone"
            required
            dir="ltr"
            placeholder="+971 5X XXX XXXX"
            className="field text-start"
          />
        </div>
      </div>
      <div>
        <label className="label">البريد الإلكتروني (اختياري)</label>
        <input name="email" type="email" dir="ltr" placeholder="you@example.com" className="field text-start" />
      </div>
      {!compact && (
        <div>
          <label className="label">الميزانية التقريبية (اختياري)</label>
          <select name="budget" className="field [&>option]:bg-ink-850" defaultValue="">
            <option value="">اختر الميزانية…</option>
            <option value="1000000">حتى 1 مليون AED</option>
            <option value="2000000">1 – 2 مليون AED</option>
            <option value="5000000">2 – 5 مليون AED</option>
            <option value="10000000">5 – 10 مليون AED</option>
            <option value="50000000">أكثر من 10 مليون AED</option>
          </select>
        </div>
      )}
      <div>
        <label className="label">رسالتك *</label>
        <textarea
          name="message"
          required
          rows={compact ? 3 : 4}
          placeholder="أخبرني بما تبحث عنه…"
          className="field resize-none"
        />
      </div>

      {status === "error" && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-bold text-red-400">
          {error}
        </p>
      )}

      <button type="submit" disabled={status === "loading"} className="gold-btn w-full disabled:opacity-60">
        {status === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> جاري الإرسال…
          </>
        ) : (
          <>
            <Send size={16} /> إرسال الطلب
          </>
        )}
      </button>
      <p className="text-center text-[11px] leading-6 text-neutral-500">
        بياناتك محفوظة ولن تُشارك مع أي طرف ثالث · الرد خلال أقل من 24 ساعة
      </p>
    </form>
  );
}
