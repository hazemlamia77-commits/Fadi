import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import CrmShell from "@/components/crm/CrmShell";

export default async function CrmLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/crm/login");

  const db = getDb();
  const unread = db.messages.filter((m) => !m.read).length;

  return (
    <CrmShell
      user={{ name: user.name, role: user.role, username: user.username }}
      unread={unread}
    >
      {children}
    </CrmShell>
  );
}
