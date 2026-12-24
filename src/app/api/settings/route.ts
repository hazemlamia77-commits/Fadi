import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { guard } from "@/lib/api";

export async function GET() {
  const db = getDb();
  return NextResponse.json({ settings: db.settings });
}

export async function PUT(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  const keys = ["phone", "whatsapp", "email", "address", "instagram", "orN", "advNo"] as const;
  for (const k of keys) {
    if (typeof body[k] === "string") db.settings[k] = body[k].trim();
  }
  saveDb(db);
  return NextResponse.json({ ok: true, settings: db.settings });
}
