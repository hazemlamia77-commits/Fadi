import { NextResponse } from "next/server";
import { getDb, saveDb, newId } from "@/lib/db";
import { guard } from "@/lib/api";

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const db = getDb();
  return NextResponse.json({ tasks: db.tasks });
}

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (!body?.title || !body?.dueDate) {
    return NextResponse.json({ error: "العنوان والتاريخ مطلوبان" }, { status: 400 });
  }
  const db = getDb();
  const task = {
    id: newId("t"),
    title: String(body.title).trim(),
    type: body.type ?? "متابعة",
    dueDate: String(body.dueDate),
    leadName: body.leadName || undefined,
    notes: body.notes || undefined,
    done: false,
    createdAt: new Date().toISOString(),
  };
  db.tasks.unshift(task);
  saveDb(db);
  return NextResponse.json({ ok: true, task });
}
