import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

/** Shared guard for CRM route handlers. Returns null if unauthorized (already responded). */
export async function guard(): Promise<Response | null> {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "غير مصرّح — سجّل الدخول أولاً" }, { status: 401 });
  }
  return null;
}

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}
