import { NextResponse } from "next/server";
import { getCurrentUser, changePassword } from "@/lib/auth";
import { getDb, saveDb } from "@/lib/db";

/** PATCH: update profile name / change password. */
export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "غير مصرّح" }, { status: 401 });

  const body = await req.json().catch(() => ({}));

  if (typeof body.name === "string" && body.name.trim()) {
    const db = getDb();
    const u = db.users.find((x) => x.username === user.username);
    if (u) {
      u.name = body.name.trim();
      saveDb(db);
    }
  }

  if (body.oldPassword || body.newPassword) {
    const ok = changePassword(user.username, String(body.oldPassword ?? ""), String(body.newPassword ?? ""));
    if (!ok) {
      return NextResponse.json({ error: "كلمة المرور الحالية غير صحيحة (أو الجديدة قصيرة جداً)" }, { status: 400 });
    }
  }

  const fresh = getDb().users.find((x) => x.username === user.username);
  return NextResponse.json({
    ok: true,
    user: fresh ? { username: fresh.username, name: fresh.name, role: fresh.role } : null,
  });
}
