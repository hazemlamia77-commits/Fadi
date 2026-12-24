"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Plus, Trash2, CalendarDays, CheckCircle2, Circle, Save } from "lucide-react";
import { Modal, EmptyState } from "@/components/crm/ui";
import type { Task, TaskType } from "@/lib/types";

const TYPES: TaskType[] = ["مكالمة", "اجتماع", "معاينة", "متابعة"];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"open" | "done">("open");

  const load = () =>
    fetch("/api/tasks")
      .then((r) => r.json())
      .then((d) => setTasks(d.tasks ?? []))
      .catch(() => setTasks([]));

  useEffect(() => {
    load();
  }, []);

  const sorted = useMemo(() => {
    if (!tasks) return [];
    return [...tasks].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return +new Date(a.dueDate) - +new Date(b.dueDate);
    });
  }, [tasks]);

  const list = sorted.filter((t) => (tab === "open" ? !t.done : t.done));

  async function toggle(t: Task) {
    setTasks((prev) => prev!.map((x) => (x.id === t.id ? { ...x, done: !t.done } : x)));
    await fetch(`/api/tasks/${t.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !t.done }),
    });
  }

  async function remove(t: Task) {
    if (!confirm("حذف المهمة؟")) return;
    await fetch(`/api/tasks/${t.id}`, { method: "DELETE" });
    load();
  }

  if (tasks === null)
    return (
      <div className="flex items-center justify-center py-32 text-neutral-500">
        <Loader2 size={26} className="animate-spin text-gold" />
      </div>
    );

  const openCount = tasks.filter((t) => !t.done).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-kufi text-2xl font-bold text-white">المهام والمواعيد</h1>
          <p className="mt-1 text-sm text-neutral-500">{openCount} مهمة مفتوحة · {tasks.length - openCount} مكتملة</p>
        </div>
        <button onClick={() => setOpen(true)} className="gold-btn !py-2.5 !px-5 !text-xs">
          <Plus size={15} /> مهمة جديدة
        </button>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab("open")} className={`chip ${tab === "open" ? "chip-active" : ""}`}>
          المفتوحة ({openCount})
        </button>
        <button onClick={() => setTab("done")} className={`chip ${tab === "done" ? "chip-active" : ""}`}>
          المكتملة ({tasks.length - openCount})
        </button>
      </div>

      {list.length === 0 ? (
        <EmptyState
          title={tab === "open" ? "لا مهام مفتوحة — عمل رائع! 🎉" : "لم تكتمل أي مهمة بعد"}
          hint="أضف مكالمة، اجتماعاً، أو معاينة ليتم تتبعها هنا."
          icon={<CalendarDays size={26} />}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((t) => {
            const overdue = !t.done && new Date(t.dueDate) < new Date(new Date().toDateString());
            return (
              <div key={t.id} className={`crm-card flex flex-col transition-all hover:border-gold/40 ${t.done ? "opacity-60" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] font-black ${
                      t.type === "معاينة"
                        ? "border-violet-500/40 bg-violet-500/15 text-violet-400"
                        : t.type === "مكالمة"
                          ? "border-sky-500/40 bg-sky-500/15 text-sky-400"
                          : t.type === "اجتماع"
                            ? "border-amber-500/40 bg-amber-500/15 text-amber-400"
                            : "border-gold/40 bg-gold/15 text-gold"
                    }`}
                  >
                    {t.type}
                  </span>
                  <button
                    onClick={() => remove(t)}
                    className="grid h-7 w-7 place-items-center rounded-md border border-ink-600 text-neutral-600 hover:border-red-500/50 hover:text-red-400"
                    aria-label="حذف"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>

                <h3 className={`mt-3 font-bold leading-6 ${t.done ? "text-neutral-500 line-through" : "text-white"}`}>
                  {t.title}
                </h3>
                {t.leadName && <div className="mt-1.5 text-[11px] text-neutral-500">العميل: {t.leadName}</div>}
                {t.notes && <p className="mt-2 text-xs leading-6 text-neutral-500">{t.notes}</p>}

                <div className="mt-auto flex items-center justify-between border-t border-ink-700 pt-4">
                  <span
                    className={`flex items-center gap-1.5 text-[11px] font-bold ${
                      overdue ? "text-red-400" : "text-neutral-400"
                    }`}
                  >
                    <CalendarDays size={13} />
                    {new Date(t.dueDate).toLocaleDateString("ar-AE", { weekday: "short", day: "numeric", month: "long" })}
                    {overdue && " · متأخرة"}
                  </span>
                  <button
                    onClick={() => toggle(t)}
                    className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                      t.done
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                        : "border-ink-600 text-neutral-400 hover:border-gold/50 hover:text-gold"
                    }`}
                  >
                    {t.done ? <CheckCircle2 size={13} /> : <Circle size={13} />}
                    {t.done ? "مكتملة" : "إنجاز"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AddTask open={open} onClose={() => setOpen(false)} onAdded={load} />
    </div>
  );
}

function AddTask({ open, onClose, onAdded }: { open: boolean; onClose: () => void; onAdded: () => void }) {
  const [form, setForm] = useState({
    title: "",
    type: "متابعة" as TaskType,
    dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    leadName: "",
    notes: "",
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErr("");
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setForm({ title: "", type: "متابعة", dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10), leadName: "", notes: "" });
      onAdded();
      onClose();
    } catch {
      setErr("تعذّر الحفظ — العنوان والتاريخ مطلوبان.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="مهمة جديدة">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">عنوان المهمة *</label>
          <input required className="field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="مثال: متابعة أحمد بعد المعاينة" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">النوع</label>
            <select className="field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as TaskType })}>
              {TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">التاريخ *</label>
            <input required type="date" dir="ltr" className="field" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="label">العميل المرتبط</label>
          <input className="field" value={form.leadName} onChange={(e) => setForm({ ...form, leadName: e.target.value })} placeholder="اسم العميل" />
        </div>
        <div>
          <label className="label">ملاحظات</label>
          <textarea className="field resize-none" rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        {err && <p className="text-xs font-bold text-red-400">{err}</p>}
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="ghost-btn !py-2.5 !text-xs">إلغاء</button>
          <button type="submit" disabled={saving} className="gold-btn !py-2.5 !text-xs disabled:opacity-60">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} إضافة المهمة
          </button>
        </div>
      </form>
    </Modal>
  );
}
