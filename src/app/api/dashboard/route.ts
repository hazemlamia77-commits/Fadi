import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { guard } from "@/lib/api";

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const db = getDb();

  const weekAgo = Date.now() - 7 * 86400000;
  const newLeads = db.leads.filter((l) => +new Date(l.createdAt) > weekAgo);
  const won = db.leads.filter((l) => l.stage === "فوز");
  const revenue = won.reduce((s, l) => s + (l.budget || 0), 0);

  const byStage: Record<string, number> = {};
  for (const l of db.leads) byStage[l.stage] = (byStage[l.stage] || 0) + 1;

  const bySource: Record<string, number> = {};
  for (const l of db.leads) bySource[l.source] = (bySource[l.source] || 0) + 1;

  const upcoming = db.tasks
    .filter((t) => !t.done)
    .sort((a, b) => +new Date(a.dueDate) - +new Date(b.dueDate))
    .slice(0, 6);

  return NextResponse.json({
    stats: {
      totalLeads: db.leads.length,
      newThisWeek: newLeads.length,
      won: won.length,
      revenue,
      openDeals: db.leads.filter((l) => ["تفاوض", "معاينة", "مؤهل"].includes(l.stage)).length,
      unreadMessages: db.messages.filter((m) => !m.read).length,
      projects: db.projects.length,
      openTasks: db.tasks.filter((t) => !t.done).length,
    },
    byStage,
    bySource,
    recentLeads: db.leads.slice(0, 6),
    upcoming,
  });
}
