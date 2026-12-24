"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Loader2,
  Phone,
  Plus,
  Search,
  Trash2,
  Pencil,
  X,
  MessageSquare,
  Save,
  Filter,
  UserPlus,
} from "lucide-react";
import { StageBadge, Modal, EmptyState, STAGES, SOURCES, PRIORITIES } from "@/components/crm/ui";
import { timeAgo, formatAED } from "@/lib/format";
import type { Lead, LeadStage } from "@/lib/types";

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [q, setQ] = useState("");
  const [stageF, setStageF] = useState("");
  const [sourceF, setSourceF] = useState("");
  const [detail, setDetail] = useState<Lead | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [noteText, setNoteText] = useState("");

  const load = () =>
    fetch("/api/leads")
      .then((r) => r.json())
      .then((d) => setLeads(d.leads ?? []))
      .catch(() => setLeads([]));

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!leads) return [];
    return leads.filter((l) => {
      if (stageF && l.stage !== stageF) return false;
      if (sourceF && l.source !== sourceF) return false;
      if (q) {
        const hay = `${l.name} ${l.phone} ${l.email ?? ""} ${l.interest ?? ""}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    });
  }, [leads, q, stageF, sourceF]);

  async function patchLead(id: string, patch: Record<string, unknown>, reload = false) {
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (reload) load();
    else
      setLeads((prev) =>
        prev
          ? prev.map((l) =>
              l.id === id
                ? {
                    ...l,
                    ...(patch as Partial<Lead>),
                    updatedAt: new Date().toISOString(),
                    notes:
                      typeof patch.addNote === "string" && patch.addNote.trim()
                        ? [
                            { id: Math.random().toString(36).slice(2), text: patch.addNote.trim(), createdAt: new Date().toISOString() },
                            ...l.notes,
                          ]
                        : l.notes,
                  }
                : l
            )
          : prev
      );
  }

  async function removeLead(id: string) {
    if (!confirm("حذف هذا العميل نهائياً؟")) return;
    await fetch(`/api/leads/${id}`, { method: "DELETE" });
    setDetail(null);
    load();
  }

  async function addNote() {
    if (!detail || !noteText.trim()) return;
    await patchLead(detail.id, { addNote: noteText });
    setDetail({
      ...detail,
      notes: [
        { id: Math.random().toString(36).slice(2), text: noteText.trim(), createdAt: new Date().toISOString() },
        ...detail.notes,
      ],
      updatedAt: new Date().toISOString(),
    });
    setNoteText("");
  }

  if (leads === null)
    return (
      <div className="flex items-center justify-center py-32 text-neutral-500">
        <Loader2 size={26} className="animate-spin text-gold" />
      </div>
    );

  const stageCounts = STAGES.map((s) => ({ s, n: leads.filter((l) => l.stage === s).length }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-kufi text-2xl font-bold text-white">العملاء المحتملون</h1>
          <p className="mt-1 text-sm text-neutral-500">
            {leads.length} عميل · {leads.filter((l) => l.stage === "جديد").length} جديد ·{" "}
            {leads.filter((l) => l.stage === "فوز").length} صفقات فائزة
          </p>
        </div>
        <button onClick={() => setAddOpen(true)} className="gold-btn !py-2.5 !px-5 !text-xs">
          <Plus size={15} /> إضافة عميل
        </button>
      </div>

      {/* Stage chips */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setStageF("")}
          className={`chip ${!stageF ? "chip-active" : ""}`}
        >
          الكل ({leads.length})
        </button>
        {stageCounts.map(({ s, n }) => (
          <button key={s} onClick={() => setStageF(stageF === s ? "" : s)} className={`chip ${stageF === s ? "chip-active" : ""}`}>
            {s} ({n})
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="crm-card flex flex-wrap items-center gap-3 !p-4">
        <div className="relative min-w-56 flex-1">
          <Search size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="بحث بالاسم، الهاتف، البريد، أو المشروع…"
            className="field pr-10"
          />
        </div>
        <label className="flex items-center gap-2 text-xs font-bold text-neutral-500">
          <Filter size={14} className="text-gold" />
          <select value={sourceF} onChange={(e) => setSourceF(e.target.value)} className="field !w-auto !py-2.5">
            <option value="">كل المصادر</option>
            {SOURCES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <span className="text-xs font-bold text-neutral-500">{filtered.length} نتيجة</span>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <EmptyState title="لا يوجد عملاء مطابقون" hint="جرّب تعديل البحث أو أضف عميلاً جديداً." icon={<UserPlus size={26} />} />
      ) : (
        <div className="crm-card overflow-x-auto !p-0">
          <table className="crm-table">
            <thead>
              <tr>
                <th>العميل</th>
                <th>الهاتف</th>
                <th>المهتم بـ</th>
                <th>الميزانية</th>
                <th>المصدر</th>
                <th>الأولوية</th>
                <th>المرحلة</th>
                <th>تحديث</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} className="cursor-pointer" onClick={() => setDetail(l)}>
                  <td>
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-[11px] font-black text-gold">
                        {l.name.trim().charAt(0)}
                      </span>
                      <div>
                        <div className="font-bold text-white">{l.name}</div>
                        {l.email && <div className="text-[11px] text-neutral-600" dir="ltr">{l.email}</div>}
                      </div>
                    </div>
                  </td>
                  <td>
                    <a
                      href={`tel:${l.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      dir="ltr"
                      className="flex items-center gap-1.5 text-neutral-400 hover:text-gold"
                    >
                      <Phone size={12} /> {l.phone}
                    </a>
                  </td>
                  <td className="max-w-40 truncate text-neutral-400">{l.interest || "—"}</td>
                  <td className="font-display text-neutral-300" dir="ltr">
                    {l.budget ? formatAED(l.budget) : "—"}
                  </td>
                  <td className="text-neutral-400">{l.source}</td>
                  <td>
                    <span
                      className={`text-[11px] font-bold ${
                        l.priority === "عالية" ? "text-red-400" : l.priority === "متوسطة" ? "text-amber-400" : "text-neutral-500"
                      }`}
                    >
                      {l.priority}
                    </span>
                  </td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <select
                      value={l.stage}
                      onChange={async (e) => {
                        const stage = e.target.value as LeadStage;
                        setLeads((prev) => prev!.map((x) => (x.id === l.id ? { ...x, stage } : x)));
                        await patchLead(l.id, { stage });
                      }}
                      className="rounded-lg border border-ink-600 bg-ink-800 px-2 py-1.5 text-[11px] font-bold text-neutral-200 outline-none [&>option]:bg-ink-850"
                    >
                      {STAGES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="text-xs text-neutral-500">{timeAgo(l.updatedAt)}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-1.5">
                      <button
                        onClick={() => setDetail(l)}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-ink-600 text-neutral-400 hover:border-gold/50 hover:text-gold"
                        aria-label="تفاصيل"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => removeLead(l.id)}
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

      {/* Detail modal */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title="ملف العميل" wide>
        {detail && (
          <DetailContent
            lead={detail}
            onPatch={(patch) => {
              setDetail({ ...detail, ...(patch as Partial<Lead>), updatedAt: new Date().toISOString() });
              patchLead(detail.id, patch);
            }}
            onDelete={() => removeLead(detail.id)}
            noteText={noteText}
            setNoteText={setNoteText}
            onAddNote={addNote}
          />
        )}
      </Modal>

      {/* Add modal */}
      <AddLeadModal open={addOpen} onClose={() => setAddOpen(false)} onAdded={load} />
    </div>
  );
}

function DetailContent({
  lead,
  onPatch,
  onDelete,
  noteText,
  setNoteText,
  onAddNote,
}: {
  lead: Lead;
  onPatch: (p: Record<string, unknown>) => void;
  onDelete: () => void;
  noteText: string;
  setNoteText: (v: string) => void;
  onAddNote: () => void;
}) {
  const [draft, setDraft] = useState({
    name: lead.name,
    phone: lead.phone,
    email: lead.email ?? "",
    interest: lead.interest ?? "",
    budget: lead.budget ?? "",
    stage: lead.stage,
    priority: lead.priority,
    nextFollowUp: lead.nextFollowUp ? lead.nextFollowUp.slice(0, 10) : "",
  });

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-2xl border border-gold/50 bg-gold/10 font-display text-2xl font-bold text-gold">
            {lead.name.trim().charAt(0)}
          </span>
          <div>
            <div className="font-kufi text-lg font-bold text-white">{lead.name}</div>
            <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500">
              <StageBadge stage={lead.stage} small />
              <span>{lead.source}</span>
              <span>·</span>
              <span>أُضيف {timeAgo(lead.createdAt)}</span>
            </div>
          </div>
        </div>
        <button
          onClick={onDelete}
          className="grid h-9 w-9 place-items-center rounded-lg border border-ink-600 text-neutral-500 hover:border-red-500/50 hover:text-red-400"
          aria-label="حذف"
        >
          <Trash2 size={15} />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">الاسم</label>
          <input className="field" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
        </div>
        <div>
          <label className="label">الهاتف</label>
          <input className="field" dir="ltr" value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
        </div>
        <div>
          <label className="label">البريد</label>
          <input className="field" dir="ltr" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
        </div>
        <div>
          <label className="label">المهتم بـ (slug المشروع)</label>
          <input className="field" dir="ltr" value={draft.interest} onChange={(e) => setDraft({ ...draft, interest: e.target.value })} />
        </div>
        <div>
          <label className="label">الميزانية (AED)</label>
          <input
            className="field"
            type="number"
            dir="ltr"
            value={draft.budget}
            onChange={(e) => setDraft({ ...draft, budget: e.target.value === "" ? "" : Number(e.target.value) })}
          />
        </div>
        <div>
          <label className="label">المتابعة القادمة</label>
          <input
            className="field"
            type="date"
            dir="ltr"
            value={draft.nextFollowUp}
            onChange={(e) => setDraft({ ...draft, nextFollowUp: e.target.value })}
          />
        </div>
        <div>
          <label className="label">المرحلة</label>
          <select className="field" value={draft.stage} onChange={(e) => setDraft({ ...draft, stage: e.target.value as LeadStage })}>
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">الأولوية</label>
          <select
            className="field"
            value={draft.priority}
            onChange={(e) => setDraft({ ...draft, priority: e.target.value as typeof draft.priority })}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={() =>
          onPatch({
            name: draft.name,
            phone: draft.phone,
            email: draft.email,
            interest: draft.interest,
            budget: draft.budget === "" ? undefined : Number(draft.budget),
            stage: draft.stage,
            priority: draft.priority,
            nextFollowUp: draft.nextFollowUp || undefined,
          })
        }
        className="gold-btn !py-2.5 !text-xs"
      >
        <Save size={14} /> حفظ التعديلات
      </button>

      {/* Notes */}
      <div className="border-t border-ink-700 pt-5">
        <h4 className="mb-3 flex items-center gap-2 text-xs font-black tracking-widest text-gold">
          <MessageSquare size={14} /> الملاحظات والسجل
        </h4>
        <div className="flex gap-2">
          <input
            className="field"
            placeholder="أضف ملاحظة أو نتيجة مكالمة…"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onAddNote()}
          />
          <button onClick={onAddNote} className="ghost-btn !px-5 !py-2.5 !text-xs shrink-0">
            إضافة
          </button>
        </div>
        <ul className="mt-4 space-y-3">
          {lead.notes.length === 0 && (
            <li className="text-xs text-neutral-600">لا توجد ملاحظات بعد.</li>
          )}
          {lead.notes.map((n) => (
            <li key={n.id} className="rounded-xl border border-ink-700 bg-ink-800/70 p-4 text-sm leading-7 text-neutral-300">
              {n.text}
              <div className="mt-2 text-[10px] text-neutral-600">{timeAgo(n.createdAt)}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AddLeadModal({
  open,
  onClose,
  onAdded,
}: {
  open: boolean;
  onClose: () => void;
  onAdded: () => void;
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    source: "الموقع" as (typeof SOURCES)[number],
    interest: "",
    budget: "",
    priority: "متوسطة" as (typeof PRIORITIES)[number],
    notes: "",
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErr("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          budget: form.budget ? Number(form.budget) : undefined,
        }),
      });
      if (!res.ok) throw new Error();
      setForm({ name: "", phone: "", email: "", source: "الموقع", interest: "", budget: "", priority: "متوسطة", notes: "" });
      onAdded();
      onClose();
    } catch {
      setErr("تعذّر الحفظ — تأكد من الاسم والهاتف.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="إضافة عميل جديد">
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">الاسم *</label>
            <input required className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">الهاتف *</label>
            <input required className="field" dir="ltr" placeholder="+971…" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="label">البريد</label>
            <input className="field" dir="ltr" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label">المصدر</label>
            <select className="field" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value as typeof form.source })}>
              {SOURCES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">المهتم بمشروع</label>
            <input className="field" dir="ltr" placeholder="business-bay-lofts" value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} />
          </div>
          <div>
            <label className="label">الميزانية (AED)</label>
            <input className="field" type="number" dir="ltr" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
          </div>
          <div>
            <label className="label">الأولوية</label>
            <select className="field" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as typeof form.priority })}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="label">ملاحظة أولى</label>
          <textarea className="field resize-none" rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        {err && <p className="text-xs font-bold text-red-400">{err}</p>}
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="ghost-btn !py-2.5 !text-xs">
            إلغاء
          </button>
          <button type="submit" disabled={saving} className="gold-btn !py-2.5 !text-xs disabled:opacity-60">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <UserPlus size={14} />} حفظ العميل
          </button>
        </div>
      </form>
    </Modal>
  );
}
