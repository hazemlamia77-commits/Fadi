import fs from "fs";
import path from "path";
import crypto from "crypto";
import type { DB } from "./types";
import { seedDB } from "./seed";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

function hashPassword(password: string, salt: string): string {
  return crypto.createHash("sha256").update(`${salt}:${password}`).digest("hex");
}

/** Load the JSON database, creating + seeding it on first run. */
export function getDb(): DB {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

  if (!fs.existsSync(DB_PATH)) {
    const fresh = seedDB();
    // provision the admin password: admin / admin123
    const salt = crypto.randomBytes(8).toString("hex");
    fresh.users[0].salt = salt;
    fresh.users[0].passwordHash = hashPassword("admin123", salt);
    fs.writeFileSync(DB_PATH, JSON.stringify(fresh, null, 2), "utf8");
    return fresh;
  }

  try {
    const raw = fs.readFileSync(DB_PATH, "utf8");
    const db = JSON.parse(raw) as DB;
    // backward-compat guards
    if (!db.users?.length) {
      const fresh = seedDB();
      const salt = crypto.randomBytes(8).toString("hex");
      fresh.users[0].salt = salt;
      fresh.users[0].passwordHash = hashPassword("admin123", salt);
      fs.writeFileSync(DB_PATH, JSON.stringify(fresh, null, 2), "utf8");
      return fresh;
    }
    return db;
  } catch {
    const fresh = seedDB();
    const salt = crypto.randomBytes(8).toString("hex");
    fresh.users[0].salt = salt;
    fresh.users[0].passwordHash = hashPassword("admin123", salt);
    fs.writeFileSync(DB_PATH, JSON.stringify(fresh, null, 2), "utf8");
    return fresh;
  }
}

/** Persist the database atomically. */
export function saveDb(db: DB): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmp, DB_PATH);
}

export function newId(prefix: string): string {
  return `${prefix}${crypto.randomBytes(6).toString("hex")}`;
}

export { hashPassword };
