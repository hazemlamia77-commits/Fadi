import { NextResponse } from "next/server";
import { getDb, saveDb, newId } from "@/lib/db";
import { guard } from "@/lib/api";

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const db = getDb();
  return NextResponse.json({ leads: db.leads });
}

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (!body?.name || !body?.phone) {
    return NextResponse.json({ error: "الاسم والهاتف مطلوبان" }, { status: 400 });
  }
  const db = getDb();
  const now = new Date().toISOString();
  const lead = {
    id: newId("l"),
    name: String(body.name).trim(),
    phone: String(body.phone).trim(),
    email: body.email ? String(body.email).trim() : undefined,
    source: body.source ?? "الموقع",
    interest: body.interest || undefined,
    budget: Number(body.budget) || undefined,
    stage: body.stage ?? "جديد",
    priority: body.priority ?? "متوسطة",
    notes: body.notes ? [{ id: newId("n"), text: String(body.notes), createdAt: now }] : [],
    nextFollowUp: body.nextFollowUp || undefined,
    createdAt: now,
    updatedAt: now,
  };
  db.leads.unshift(lead);
  saveDb(db);
  return NextResponse.json({ ok: true, lead });
}
