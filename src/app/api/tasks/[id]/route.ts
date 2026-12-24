import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { guard } from "@/lib/api";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const denied = await guard();
  if (denied) return denied;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  const task = db.tasks.find((t) => t.id === id);
  if (!task) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  if (typeof body.done === "boolean") task.done = body.done;
  if (typeof body.title === "string") task.title = body.title;
  if (typeof body.dueDate === "string") task.dueDate = body.dueDate;
  if ("type" in body) task.type = body.type;
  if ("notes" in body) task.notes = body.notes;
  if ("leadName" in body) task.leadName = body.leadName;
  saveDb(db);
  return NextResponse.json({ ok: true, task });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await guard();
  if (denied) return denied;
  const { id } = await params;
  const db = getDb();
  const before = db.tasks.length;
  db.tasks = db.tasks.filter((t) => t.id !== id);
  if (db.tasks.length === before) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  saveDb(db);
  return NextResponse.json({ ok: true });
}
