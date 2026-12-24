import crypto from "crypto";
import { cookies } from "next/headers";
import { getDb, saveDb, hashPassword } from "./db";

const SECRET = process.env.CRM_SECRET || "fadi-realty-crm-secret-2026";
export const SESSION_COOKIE = "fadi_crm_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function sign(payload: string): string {
  return crypto.createHmac("sha256", SECRET).update(payload).digest("hex");
}

export function createSessionToken(username: string): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = `${username}.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined | null): string | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [username, expStr, sig] = parts;
  const expected = sign(`${username}.${expStr}`);
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  if (Number(expStr) < Date.now()) return null;
  return username;
}

/** Read the current session from the request cookies (server components / routes). */
export async function getCurrentUser() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const username = verifySessionToken(token);
  if (!username) return null;
  const db = getDb();
  const user = db.users.find((u) => u.username === username);
  if (!user) return null;
  return user;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) throw new UnauthorizedError();
  return user;
}

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
  }
}

export function verifyCredentials(username: string, password: string) {
  const db = getDb();
  const user = db.users.find((u) => u.username === username.trim());
  if (!user) return null;
  const hash = hashPassword(password, user.salt);
  if (hash !== user.passwordHash) return null;
  return user;
}

export function changePassword(username: string, oldPw: string, newPw: string): boolean {
  const db = getDb();
  const user = db.users.find((u) => u.username === username);
  if (!user) return false;
  if (hashPassword(oldPw, user.salt) !== user.passwordHash) return false;
  if (newPw.length < 6) return false;
  const salt = crypto.randomBytes(8).toString("hex");
  user.salt = salt;
  user.passwordHash = hashPassword(newPw, salt);
  saveDb(db);
  return true;
}
