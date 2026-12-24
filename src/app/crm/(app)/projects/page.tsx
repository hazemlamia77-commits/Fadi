"use client";

import { useEffect, useState } from "react";
import {
  Loader2,
  Plus,
  Search,
  Trash2,
  Pencil,
  Star,
  Save,
  ExternalLink,
} from "lucide-react";
import { Modal, EmptyState } from "@/components/crm/ui";
import { formatAED } from "@/lib/format";
import type { Project } from "@/lib/types";

const blank = {
  title: "", titleEn: "", area: "", community: "", type: "شقة", status: "تحت التنفيذ",
  priceMin: "", priceMax: "", bedrooms: "1,2,3", bathroomsMin: "1", sizeMin: "", sizeMax: "",
  handover: "", handoverYear: "2027", developer: "", ppLabel: "60 / 40", ppDown: "10",
  ppDuring: "50", ppOn: "40", ppPost: "0", amenities: "", image: "/images/hero.jpg",
  description: "", highlights: "", featured: false, roi: "6.5",
};

type Draft = typeof blank;

export default function CrmProjectsPage() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Project | "new" | null>(null);

  const load = () =>
    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => setProjects(d.projects ?? []))
      .catch(() => setProjects([]));

  useEffect(() => {
    load();
  }, []);

  const filtered = (projects ?? []).filter((p) =>
    `${p.title} ${p.titleEn} ${p.area} ${p.developer}`.toLowerCase().includes(q.toLowerCase())
  );

  async function toggleFeatured(p: Project) {
    setProjects((prev) => prev!.map((x) => (x.id === p.id ? { ...x, featured: !x.featured } : x)));
    await fetch(`/api/projects/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: !p.featured }),
    });
  }

  async function remove(p: Project) {
    if (!confirm(`حذف مشروع «${p.title}»؟`)) return;
    await fetch(`/api/projects/${p.id}`, { method: "DELETE" });
    load();
  }

  if (projects === null)
    return (
      <div className="flex items-center justify-center py-32 text-neutral-500">
        <Loader2 size={26} className="animate-spin text-gold" />
      </div>
    );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-kufi text-2xl font-bold text-white">إدارة المشاريع</h1>
          <p className="mt-1 text-sm text-neutral-500">
            {projects.length} مشروع منشور — التعديلات تنعكس فوراً على الموقع العام.
          </p>
        </div>
        <button onClick={() => setEditing("new")} className="gold-btn !py-2.5 !px-5 !text-xs">
          <Plus size={15} /> مشروع جديد
        </button>
      </div>

      <div className="crm-card flex items-center gap-3 !p-4">
        <div className="relative min-w-56 flex-1">
          <Search size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="بحث بالاسم أو المنطقة أو المطوّر…" className="field pr-10" />
        </div>
        <span className="text-xs font-bold text-neutral-500">{filtered.length} نتيجة</span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="لا مشاريع" hint="أضف مشروعك الأول ليظهر على الموقع." icon={<Plus size={26} />} />
      ) : (
        <div className="crm-card overflow-x-auto !p-0">
          <table className="crm-table">
            <thead>
              <tr>
                <th>المشروع</th>
                <th>المنطقة</th>
                <th>النوع</th>
                <th>الحالة</th>
                <th>يبدأ من</th>
                <th>التسليم</th>
                <th>مميّز</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="h-11 w-14 shrink-0 rounded-lg object-cover" />
                      <div>
                        <div className="font-bold text-white">{p.title}</div>
                        <div className="text-[11px] text-neutral-600" dir="ltr">{p.titleEn}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-neutral-400">{p.area}</td>
                  <td className="text-neutral-400">{p.type}</td>
                  <td>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-bold ${
                        p.status === "جاهز"
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                          : p.status === "إطلاق جديد"
                            ? "border-sky-500/40 bg-sky-500/15 text-sky-400"
                            : "border-gold/40 bg-gold/15 text-gold"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="font-display text-gold" dir="ltr">{formatAED(p.priceMin)}</td>
                  <td className="text-neutral-400">{p.handover}</td>
                  <td>
                    <button
                      onClick={() => toggleFeatured(p)}
                      className={`grid h-8 w-8 place-items-center rounded-lg border transition-colors ${
                        p.featured ? "border-gold bg-gold/15 text-gold" : "border-ink-600 text-neutral-600 hover:text-gold"
                      }`}
                      aria-label="مميّز"
                    >
                      <Star size={14} className={p.featured ? "fill-gold" : ""} />
                    </button>
                  </td>
                  <td>
                    <div className="flex justify-end gap-1.5">
                      <a
                        href={`/projects/${p.slug}`}
                        target="_blank"
                        className="grid h-8 w-8 place-items-center rounded-lg border border-ink-600 text-neutral-400 hover:border-gold/50 hover:text-gold"
                        aria-label="عرض"
                      >
                        <ExternalLink size={13} />
                      </a>
                      <button
                        onClick={() => setEditing(p)}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-ink-600 text-neutral-400 hover:border-gold/50 hover:text-gold"
                        aria-label="تعديل"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => remove(p)}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-ink-600 text-neutral-400 hover:border-red-500/50 hover:text-red-400"
                        aria-label="حذف"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <ProjectModal
          project={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}
    </div>
  );
}

function toDraft(p: Project): Draft {
  return {
    title: p.title, titleEn: p.titleEn, area: p.area, community: p.community,
    type: p.type, status: p.status,
    priceMin: String(p.priceMin), priceMax: String(p.priceMax),
    bedrooms: p.bedrooms.join(","), bathroomsMin: String(p.bathroomsMin),
    sizeMin: String(p.sizeMin), sizeMax: String(p.sizeMax),
    handover: p.handover, handoverYear: String(p.handoverYear), developer: p.developer,
    ppLabel: p.paymentPlan.label, ppDown: String(p.paymentPlan.down),
    ppDuring: String(p.paymentPlan.during), ppOn: String(p.paymentPlan.onHandover),
    ppPost: String(p.paymentPlan.postHandoverYears),
    amenities: p.amenities.join(","), image: p.image,
    description: p.description, highlights: p.highlights.join("\n"),
    featured: p.featured, roi: String(p.roi),
  };
}

function ProjectModal({
  project,
  onClose,
  onSaved,
}: {
  project: Project | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [d, setD] = useState<Draft>(project ? toDraft(project) : blank);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const upd = (patch: Partial<Draft>) => setD((prev) => ({ ...prev, ...patch }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErr("");
    const payload = {
      title: d.title, titleEn: d.titleEn, area: d.area, community: d.community || d.area,
      type: d.type, status: d.status,
      priceMin: Number(d.priceMin) || 1000000, priceMax: Number(d.priceMax) || 2000000,
      bedrooms: d.bedrooms.split(",").map((s) => s.trim()).filter(Boolean),
      bathroomsMin: Number(d.bathroomsMin) || 1,
      sizeMin: Number(d.sizeMin) || 600, sizeMax: Number(d.sizeMax) || 1200,
      handover: d.handover, handoverYear: Number(d.handoverYear) || 2027,
      developer: d.developer,
      paymentPlan: {
        label: d.ppLabel, down: Number(d.ppDown) || 0, during: Number(d.ppDuring) || 0,
        onHandover: Number(d.ppOn) || 0, postHandoverYears: Number(d.ppPost) || 0,
      },
      amenities: d.amenities.split(",").map((s) => s.trim()).filter(Boolean),
      image: d.image, description: d.description,
      highlights: d.highlights.split("\n").map((s) => s.trim()).filter(Boolean),
      featured: d.featured, roi: Number(d.roi) || 6,
    };
    try {
      const res = project
        ? await fetch(`/api/projects/${project.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/projects", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      if (!res.ok) throw new Error();
      onSaved();
    } catch {
      setErr("تعذّر الحفظ — تأكد من الحقول المطلوبة.");
      setSaving(false);
    }
  }

  const F = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );

  return (
    <Modal open onClose={onClose} title={project ? `تعديل: ${project.title}` : "مشروع جديد"} wide>
      <form onSubmit={submit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <F label="الاسم (عربي) *">
            <input required className="field" value={d.title} onChange={(e) => upd({ title: e.target.value })} />
          </F>
          <F label="الاسم (إنجليزي)">
            <input className="field" dir="ltr" value={d.titleEn} onChange={(e) => upd({ titleEn: e.target.value })} />
          </F>
          <F label="المطوّر">
            <input className="field" dir="ltr" value={d.developer} onChange={(e) => upd({ developer: e.target.value })} />
          </F>
          <F label="المنطقة">
            <input className="field" value={d.area} onChange={(e) => upd({ area: e.target.value })} />
          </F>
          <F label="المجتمع (إنجليزي)">
            <input className="field" dir="ltr" value={d.community} onChange={(e) => upd({ community: e.target.value })} />
          </F>
          <F label="النوع">
            <select className="field" value={d.type} onChange={(e) => upd({ type: e.target.value })}>
              <option>شقة</option>
              <option>فيلا</option>
              <option>تاون هاوس</option>
            </select>
          </F>
          <F label="الحالة">
            <select className="field" value={d.status} onChange={(e) => upd({ status: e.target.value })}>
              <option>تحت التنفيذ</option>
              <option>جاهز</option>
              <option>إطلاق جديد</option>
            </select>
          </F>
          <F label="أقل سعر (AED)">
            <input className="field" type="number" dir="ltr" value={d.priceMin} onChange={(e) => upd({ priceMin: e.target.value })} />
          </F>
          <F label="أعلى سعر (AED)">
            <input className="field" type="number" dir="ltr" value={d.priceMax} onChange={(e) => upd({ priceMax: e.target.value })} />
          </F>
          <F label="غرف النوم (comma)">
            <input className="field" dir="ltr" placeholder="1,2,3" value={d.bedrooms} onChange={(e) => upd({ bedrooms: e.target.value })} />
          </F>
          <F label="الحمامات (أقل)">
            <input className="field" type="number" dir="ltr" value={d.bathroomsMin} onChange={(e) => upd({ bathroomsMin: e.target.value })} />
          </F>
          <F label="مساحة صغرى (قدم²)">
            <input className="field" type="number" dir="ltr" value={d.sizeMin} onChange={(e) => upd({ sizeMin: e.target.value })} />
          </F>
          <F label="مساحة كبرى (قدم²)">
            <input className="field" type="number" dir="ltr" value={d.sizeMax} onChange={(e) => upd({ sizeMax: e.target.value })} />
          </F>
          <F label="نص التسليم">
            <input className="field" value={d.handover} onChange={(e) => upd({ handover: e.target.value })} placeholder="الربع الرابع 2027" />
          </F>
          <F label="سنة التسليم">
            <input className="field" type="number" dir="ltr" value={d.handoverYear} onChange={(e) => upd({ handoverYear: e.target.value })} />
          </F>
          <F label="عائد الإيجار %">
            <input className="field" type="number" step="0.1" dir="ltr" value={d.roi} onChange={(e) => upd({ roi: e.target.value })} />
          </F>
          <F label="اسم نظام الدفع">
            <input className="field" dir="ltr" value={d.ppLabel} onChange={(e) => upd({ ppLabel: e.target.value })} />
          </F>
          <F label="دفعة أولى %">
            <input className="field" type="number" dir="ltr" value={d.ppDown} onChange={(e) => upd({ ppDown: e.target.value })} />
          </F>
          <F label="أثناء البناء %">
            <input className="field" type="number" dir="ltr" value={d.ppDuring} onChange={(e) => upd({ ppDuring: e.target.value })} />
          </F>
          <F label="عند التسليم %">
            <input className="field" type="number" dir="ltr" value={d.ppOn} onChange={(e) => upd({ ppOn: e.target.value })} />
          </F>
          <F label="تقسيط بعد التسليم (سنوات)">
            <input className="field" type="number" dir="ltr" value={d.ppPost} onChange={(e) => upd({ ppPost: e.target.value })} />
          </F>
          <F label="مسار الصورة الرئيسية">
            <input className="field" dir="ltr" value={d.image} onChange={(e) => upd({ image: e.target.value })} />
          </F>
        </div>

        <F label="المرافق (مفصولة بفواصل)">
          <input className="field" value={d.amenities} onChange={(e) => upd({ amenities: e.target.value })} placeholder="مسبح, جيم وصالة رياضية, أمن 24/7" />
        </F>
        <F label="الوصف">
          <textarea className="field resize-none" rows={4} value={d.description} onChange={(e) => upd({ description: e.target.value })} />
        </F>
        <F label="أبرز المزايا (كل ميزة في سطر)">
          <textarea className="field resize-none" rows={4} value={d.highlights} onChange={(e) => upd({ highlights: e.target.value })} />
        </F>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink-600 bg-ink-800 p-4">
          <input type="checkbox" checked={d.featured} onChange={(e) => upd({ featured: e.target.checked })} className="h-4 w-4 accent-[#D4AF37]" />
          <span className="text-sm font-bold text-white">مشروع مميّز (يظهر في الرئيسية)</span>
        </label>

        {err && <p className="text-xs font-bold text-red-400">{err}</p>}

        <div className="flex justify-end gap-3 border-t border-ink-700 pt-5">
          <button type="button" onClick={onClose} className="ghost-btn !py-2.5 !text-xs">إلغاء</button>
          <button type="submit" disabled={saving} className="gold-btn !py-2.5 !text-xs disabled:opacity-60">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {project ? "حفظ التعديلات" : "نشر المشروع"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
