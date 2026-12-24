"use client";

import { useEffect, useState } from "react";
import { Loader2, Mail, MailOpen, Trash2, UserPlus, Phone, ExternalLink } from "lucide-react";
import { EmptyState, Modal } from "@/components/crm/ui";
import { timeAgo } from "@/lib/format";
import type { Message } from "@/lib/types";

export default function InboxPage() {
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [open, setOpen] = useState<Message | null>(null);

  const load = () =>
    fetch("/api/messages")
      .then((r) => r.json())
      .then((d) => setMessages(d.messages ?? []))
      .catch(() => setMessages([]));

  useEffect(() => {
    load();
  }, []);

  async function markRead(m: Message, read: boolean) {
    setMessages((prev) => prev!.map((x) => (x.id === m.id ? { ...x, read } : x)));
    await fetch(`/api/messages/${m.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read }),
    });
  }

  async function remove(m: Message) {
    if (!confirm("حذف هذه الرسالة؟")) return;
    await fetch(`/api/messages/${m.id}`, { method: "DELETE" });
    setOpen(null);
    load();
  }

  async function convertToLead(m: Message) {
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: m.name,
        phone: m.phone,
        email: m.email,
        source: "الموقع",
        interest: m.projectInterest || undefined,
        stage: "جديد",
        priority: "متوسطة",
        notes: `محوّلة من رسالة: ${m.subject} — ${m.message.slice(0, 150)}`,
      }),
    });
    await markRead(m, true);
    alert("تمت إضافة المرسل كعميل محتمل ✓");
  }

  if (messages === null)
    return (
      <div className="flex items-center justify-center py-32 text-neutral-500">
        <Loader2 size={26} className="animate-spin text-gold" />
      </div>
    );

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-kufi text-2xl font-bold text-white">صندوق الرسائل</h1>
        <p className="mt-1 text-sm text-neutral-500">
          {messages.length} رسالة · {unread} غير مقروءة — رسائل نماذج التواصل في الموقع العام.
        </p>
      </div>

      {messages.length === 0 ? (
        <EmptyState title="لا رسائل بعد" hint="عندما يرسل أحد الزوار نموذج التواصل سيظهر هنا." icon={<Mail size={26} />} />
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setOpen(m);
                if (!m.read) markRead(m, true);
              }}
              className={`crm-card flex w-full items-start gap-4 text-start transition-all hover:border-gold/40 ${
                !m.read ? "border-r-2 !border-r-gold" : ""
              }`}
            >
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border ${
                  m.read ? "border-ink-600 bg-ink-800 text-neutral-500" : "border-gold/50 bg-gold/10 text-gold"
                }`}
              >
                {m.read ? <MailOpen size={17} /> : <Mail size={17} />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-white">{m.name}</span>
                  {!m.read && (
                    <span className="rounded-full bg-gold px-2 py-0.5 text-[9px] font-black text-ink-950">جديد</span>
                  )}
                  <span className="text-[11px] text-neutral-600">{timeAgo(m.createdAt)}</span>
                </div>
                <div className="mt-1 text-sm font-bold text-gold">{m.subject}</div>
                <p className="mt-1 line-clamp-2 text-xs leading-6 text-neutral-500">{m.message}</p>
              </div>
              <span className="hidden shrink-0 text-[11px] text-neutral-600 sm:block" dir="ltr">
                {m.phone}
              </span>
            </button>
          ))}
        </div>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} title="تفاصيل الرسالة" wide>
        {open && (
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-kufi text-lg font-bold text-white">{open.name}</div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                  <a href={`tel:${open.phone}`} dir="ltr" className="flex items-center gap-1.5 text-gold hover:underline">
                    <Phone size={13} /> {open.phone}
                  </a>
                  {open.email && (
                    <span dir="ltr" className="hover:text-gold">{open.email}</span>
                  )}
                  <span>·</span>
                  <span>{timeAgo(open.createdAt)}</span>
                </div>
              </div>
              <button
                onClick={() => remove(open)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-ink-600 text-neutral-500 hover:border-red-500/50 hover:text-red-400"
                aria-label="حذف"
              >
                <Trash2 size={15} />
              </button>
            </div>

            <div className="rounded-xl border border-gold/30 bg-gold/8 p-4">
              <div className="text-xs font-black text-gold">{open.subject}</div>
              {open.projectInterest && (
                <a
                  href={`/projects/${open.projectInterest}`}
                  target="_blank"
                  className="mt-2 flex items-center gap-1.5 text-[11px] text-neutral-400 hover:text-gold"
                >
                  مرتبط بمشروع: {open.projectInterest} <ExternalLink size={11} />
                </a>
              )}
            </div>

            <p className="text-sm leading-8 text-neutral-300" style={{ whiteSpace: "pre-wrap" }}>
              {open.message}
            </p>

            <div className="flex flex-wrap gap-3 border-t border-ink-700 pt-5">
              <a href={`https://wa.me/${open.phone.replace(/[^\d]/g, "")}`} target="_blank" rel="noreferrer" className="gold-btn !py-2.5 !text-xs">
                رد عبر واتساب
              </a>
              <button onClick={() => convertToLead(open)} className="ghost-btn !py-2.5 !text-xs">
                <UserPlus size={14} /> تحويل إلى عميل محتمل
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
