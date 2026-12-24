import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import ProjectsExplorer from "@/components/site/ProjectsExplorer";

export const metadata: Metadata = {
  title: "المشاريع العقارية في دبي",
  description:
    "استعرض مشاريع دبي العقارية بفلترة ذكية: النوع، المنطقة، الميزانية، غرف النوم، حالة التسليم، المرافق وأنظمة الدفع.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const db = getDb();
  const get = (k: string) => {
    const v = params[k];
    return Array.isArray(v) ? v[0] : v;
  };

  const initial = {
    q: get("q") ?? "",
    type: get("type") ?? "",
    area: get("area") ?? "",
    status: get("status") ?? "",
    beds: get("beds") ?? "",
    minPrice: Number(get("minPrice") ?? 0) || 0,
    maxPrice: Number(get("maxPrice") ?? 0) || 50_000_000,
    amenities: (get("amenities") ?? "").split(",").filter(Boolean),
    handover: get("handover") ?? "",
    sort: get("sort") ?? "featured",
    view: get("view") ?? "grid",
  };

  return <ProjectsExplorer projects={db.projects} initial={initial} />;
}
