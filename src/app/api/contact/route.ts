import { NextResponse } from "next/server";
import { getDb, saveDb, newId } from "@/lib/db";
import type { Lead } from "@/lib/types";

/** Public endpoint: contact/inquiry forms → message + auto-created lead. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (!name || !phone || !message) {
    return NextResponse.json({ error: "الاسم والهاتف والرسالة مطلوبة" }, { status: 400 });
  }

  const db = getDb();
  const now = new Date().toISOString();

  db.messages.unshift({
    id: newId("m"),
    name,
    phone,
    email: String(body.email ?? "").trim() || undefined,
    subject: String(body.subject ?? "رسالة من الموقع"),
    message,
    projectInterest: String(body.projectInterest ?? ""),
    read: false,
    createdAt: now,
  });

  const budget = Number(body.budget) || undefined;
  const interest = String(body.projectInterest ?? "");
  const lead: Lead = {
    id: newId("l"),
    name,
    phone,
    email: String(body.email ?? "").trim() || undefined,
    source: "الموقع",
    interest: interest || undefined,
    budget,
    stage: "جديد",
    priority: budget && budget >= 5000000 ? "عالية" : "متوسطة",
    notes: [{ id: newId("n"), text: `طلب عبر الموقع: ${message.slice(0, 180)}`, createdAt: now }],
    createdAt: now,
    updatedAt: now,
  };
  db.leads.unshift(lead);
  saveDb(db);

  return NextResponse.json({ ok: true });
}
