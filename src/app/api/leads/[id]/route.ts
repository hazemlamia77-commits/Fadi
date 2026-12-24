import { NextResponse } from "next/server";
import { getDb, saveDb, newId } from "@/lib/db";
import { guard } from "@/lib/api";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const denied = await guard();
  if (denied) return denied;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  const lead = db.leads.find((l) => l.id === id);
  if (!lead) return NextResponse.json({ error: "غير موجود" }, { status: 404 });

  const editable = ["name", "phone", "email", "source", "interest", "stage", "priority", "budget", "nextFollowUp"] as const;
  for (const k of editable) {
    if (k in body) (lead as unknown as Record<string, unknown>)[k] = body[k] === "" ? undefined : body[k];
  }
  if (typeof body.addNote === "string" && body.addNote.trim()) {
    lead.notes.unshift({ id: newId("n"), text: body.addNote.trim(), createdAt: new Date().toISOString() });
  }
  if (typeof body.deleteNote === "string") {
    lead.notes = lead.notes.filter((n) => n.id !== body.deleteNote);
  }
  lead.updatedAt = new Date().toISOString();
  saveDb(db);
  return NextResponse.json({ ok: true, lead });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await guard();
  if (denied) return denied;
  const { id } = await params;
  const db = getDb();
  const before = db.leads.length;
  db.leads = db.leads.filter((l) => l.id !== id);
  if (db.leads.length === before) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  saveDb(db);
  return NextResponse.json({ ok: true });
}
