import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { guard } from "@/lib/api";

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const db = getDb();
  return NextResponse.json({ messages: db.messages });
}
