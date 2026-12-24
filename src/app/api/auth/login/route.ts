import { NextResponse } from "next/server";
import { createSessionToken, SESSION_COOKIE, verifyCredentials } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const { username, password } = body ?? {};
  if (!username || !password) {
    return NextResponse.json({ error: "اسم المستخدم وكلمة المرور مطلوبان" }, { status: 400 });
  }
  const user = verifyCredentials(String(username), String(password));
  if (!user) {
    return NextResponse.json({ error: "بيانات الدخول غير صحيحة" }, { status: 401 });
  }
  const res = NextResponse.json({
    ok: true,
    user: { username: user.username, name: user.name, role: user.role },
  });
  res.cookies.set(SESSION_COOKIE, createSessionToken(user.username), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
