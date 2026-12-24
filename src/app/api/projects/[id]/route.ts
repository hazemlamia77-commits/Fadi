import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { guard } from "@/lib/api";

type Ctx = { params: Promise<{ id: string }> };

const editable = [
  "title", "titleEn", "area", "community", "type", "status",
  "priceMin", "priceMax", "bedrooms", "bathroomsMin", "sizeMin", "sizeMax",
  "handover", "handoverYear", "developer", "paymentPlan", "amenities",
  "image", "gallery", "description", "highlights", "featured", "roi",
] as const;

export async function PATCH(req: Request, { params }: Ctx) {
  const denied = await guard();
  if (denied) return denied;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  const project = db.projects.find((p) => p.id === id);
  if (!project) return NextResponse.json({ error: "غير موجود" }, { status: 404 });

  for (const k of editable) {
    if (k in body) {
      const v = body[k];
      if (["priceMin", "priceMax", "bathroomsMin", "sizeMin", "sizeMax", "handoverYear", "roi"].includes(k)) {
        (project as unknown as Record<string, unknown>)[k] = Number(v) || 0;
      } else {
        (project as unknown as Record<string, unknown>)[k] = v;
      }
    }
  }
  saveDb(db);
  return NextResponse.json({ ok: true, project });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await guard();
  if (denied) return denied;
  const { id } = await params;
  const db = getDb();
  const before = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  if (db.projects.length === before) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  saveDb(db);
  return NextResponse.json({ ok: true });
}
