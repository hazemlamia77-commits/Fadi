import { NextResponse } from "next/server";
import { getDb, saveDb, newId } from "@/lib/db";
import { guard } from "@/lib/api";

export async function GET() {
  const db = getDb();
  return NextResponse.json({ projects: db.projects });
}

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (!body?.title) return NextResponse.json({ error: "اسم المشروع مطلوب" }, { status: 400 });

  const db = getDb();
  const slug =
    String(body.slug || body.titleEn || body.title)
      .toLowerCase()
      .replace(/[^\w\u0600-\u06FF]+/g, "-")
      .replace(/^-+|-+$/g, "") || newId("p");

  const project = {
    id: newId("p"),
    slug: db.projects.some((p) => p.slug === slug) ? `${slug}-${Date.now()}` : slug,
    title: String(body.title),
    titleEn: String(body.titleEn ?? ""),
    area: String(body.area ?? "دبي"),
    community: String(body.community ?? body.area ?? ""),
    type: body.type ?? "شقة",
    status: body.status ?? "تحت التنفيذ",
    priceMin: Number(body.priceMin) || 1000000,
    priceMax: Number(body.priceMax) || Number(body.priceMin) * 2 || 2000000,
    bedrooms: Array.isArray(body.bedrooms) && body.bedrooms.length ? body.bedrooms : ["1", "2"],
    bathroomsMin: Number(body.bathroomsMin) || 1,
    sizeMin: Number(body.sizeMin) || 600,
    sizeMax: Number(body.sizeMax) || Number(body.sizeMin) * 2 || 1200,
    handover: String(body.handover ?? "2027"),
    handoverYear: Number(body.handoverYear) || 2027,
    developer: String(body.developer ?? "غير محدد"),
    paymentPlan: body.paymentPlan ?? { label: "60 / 40", down: 10, during: 50, onHandover: 40, postHandoverYears: 0 },
    amenities: Array.isArray(body.amenities) ? body.amenities : [],
    image: String(body.image || "/images/hero.jpg"),
    gallery: Array.isArray(body.gallery) ? body.gallery : [],
    description: String(body.description ?? ""),
    highlights: Array.isArray(body.highlights) ? body.highlights : [],
    featured: Boolean(body.featured),
    roi: Number(body.roi) || 6,
    views: 0,
    createdAt: new Date().toISOString(),
  };

  db.projects.unshift(project);
  saveDb(db);
  return NextResponse.json({ ok: true, project });
}
