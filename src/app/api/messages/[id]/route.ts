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
  const msg = db.messages.find((m) => m.id === id);
  if (!msg) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  if (typeof body.read === "boolean") msg.read = body.read;
  saveDb(db);
  return NextResponse.json({ ok: true, message: msg });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await guard();
  if (denied) return denied;
  const { id } = await params;
  const db = getDb();
  const before = db.messages.length;
  db.messages = db.messages.filter((m) => m.id !== id);
  if (db.messages.length === before) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  saveDb(db);
  return NextResponse.json({ ok: true });
}
