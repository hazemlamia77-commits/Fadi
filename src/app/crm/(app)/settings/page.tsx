"use client";

import { useEffect, useState } from "react";
import { Loader2, Save, ShieldCheck, UserCog, Globe } from "lucide-react";

interface Settings {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  orN: string;
  advNo: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [profile, setProfile] = useState({ name: "" });
  const [pw, setPw] = useState({ oldPassword: "", newPassword: "", confirm: "" });

  const [savingSite, setSavingSite] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPw, setSavingPw] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() => {});
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.user && setProfile({ name: d.user.name }))
      .catch(() => {});
  }, []);

  function flash(type: "ok" | "err", text: string) {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 3500);
  }

  async function saveSite(e: React.FormEvent) {
    e.preventDefault();
    setSavingSite(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error();
      flash("ok", "تم تحديث بيانات الموقع — تنعكس فوراً على كل الصفحات ✓");
    } catch {
      flash("err", "تعذّر الحفظ");
    } finally {
      setSavingSite(false);
    }
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: profile.name }),
      });
      if (!res.ok) throw new Error();
      flash("ok", "تم تحديث الاسم ✓");
    } catch {
      flash("err", "تعذّر تحديث الاسم");
    } finally {
      setSavingProfile(false);
    }
  }

  async function savePw(e: React.FormEvent) {
    e.preventDefault();
    if (pw.newPassword !== pw.confirm) return flash("err", "كلمتا المرور الجديدتان غير متطابقتين");
    setSavingPw(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword: pw.oldPassword, newPassword: pw.newPassword }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error);
      }
      setPw({ oldPassword: "", newPassword: "", confirm: "" });
      flash("ok", "تم تغيير كلمة المرور ✓");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "تعذّر تغيير كلمة المرور");
    } finally {
      setSavingPw(false);
    }
  }

  if (!settings)
    return (
      <div className="flex items-center justify-center py-32 text-neutral-500">
        <Loader2 size={26} className="animate-spin text-gold" />
      </div>
    );

  return (
    <div className="max-w-5xl space-y-6 animate-fade-in">
      <div>
        <h1 className="font-kufi text-2xl font-bold text-white">الإعدادات</h1>
        <p className="mt-1 text-sm text-neutral-500">بيانات الموقع العامة، الملف الشخصي، والأمان.</p>
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-bold ${
            msg.type === "ok"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
              : "border-red-500/40 bg-red-500/10 text-red-400"
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Site settings */}
      <form onSubmit={saveSite} className="crm-card">
        <h2 className="mb-5 flex items-center gap-2 font-kufi text-lg font-bold text-white">
          <Globe size={18} className="text-gold" /> بيانات الموقع العامة
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">رقم الهاتف</label>
            <input className="field" dir="ltr" value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} />
          </div>
          <div>
            <label className="label">رقم واتساب (بصيغة دولية بدون +)</label>
            <input className="field" dir="ltr" value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} />
          </div>
          <div>
            <label className="label">البريد الإلكتروني</label>
            <input className="field" dir="ltr" type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} />
          </div>
          <div>
            <label className="label">مستخدم إنستغرام</label>
            <input className="field" dir="ltr" value={settings.instagram} onChange={(e) => setSettings({ ...settings, instagram: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">العنوان</label>
            <input className="field" dir="ltr" value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} />
          </div>
          <div>
            <label className="label">رقم السجل العقاري ORN</label>
            <input className="field" dir="ltr" value={settings.orN} onChange={(e) => setSettings({ ...settings, orN: e.target.value })} />
          </div>
          <div>
            <label className="label">رقم المستشار ADV</label>
            <input className="field" dir="ltr" value={settings.advNo} onChange={(e) => setSettings({ ...settings, advNo: e.target.value })} />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <button disabled={savingSite} className="gold-btn !py-2.5 !text-xs disabled:opacity-60">
            {savingSite ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} حفظ بيانات الموقع
          </button>
        </div>
      </form>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile */}
        <form onSubmit={saveProfile} className="crm-card">
          <h2 className="mb-5 flex items-center gap-2 font-kufi text-lg font-bold text-white">
            <UserCog size={18} className="text-gold" /> الملف الشخصي
          </h2>
          <div>
            <label className="label">الاسم الظاهر</label>
            <input className="field" value={profile.name} onChange={(e) => setProfile({ name: e.target.value })} />
          </div>
          <div className="mt-4 flex justify-end">
            <button disabled={savingProfile} className="gold-btn !py-2.5 !text-xs disabled:opacity-60">
              {savingProfile ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} حفظ
            </button>
          </div>
        </form>

        {/* Password */}
        <form onSubmit={savePw} className="crm-card">
          <h2 className="mb-5 flex items-center gap-2 font-kufi text-lg font-bold text-white">
            <ShieldCheck size={18} className="text-gold" /> تغيير كلمة المرور
          </h2>
          <div className="space-y-4">
            <div>
              <label className="label">كلمة المرور الحالية</label>
              <input required type="password" dir="ltr" className="field" value={pw.oldPassword} onChange={(e) => setPw({ ...pw, oldPassword: e.target.value })} />
            </div>
            <div>
              <label className="label">كلمة المرور الجديدة (6 أحرف على الأقل)</label>
              <input required type="password" dir="ltr" minLength={6} className="field" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} />
            </div>
            <div>
              <label className="label">تأكيد كلمة المرور الجديدة</label>
              <input required type="password" dir="ltr" className="field" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} />
            </div>
          </div>
          <div className="mt-5 flex justify-end">
            <button disabled={savingPw} className="gold-btn !py-2.5 !text-xs disabled:opacity-60">
              {savingPw ? <Loader2 size={14} className="animate-spin" /> : <ShieldCheck size={14} />} تحديث كلمة المرور
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
