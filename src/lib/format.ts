export function formatAED(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${m % 1 === 0 ? m.toFixed(0) : m.toFixed(2).replace(/0$/, "")} مليون`;
  }
  if (n >= 1000) return `${Math.round(n / 1000)} ألف`;
  return n.toLocaleString("en-US");
}

export function formatAEDFull(n: number): string {
  return `${n.toLocaleString("en-US")} AED`;
}

/** Estimated monthly installment from handover price portion. */
export function monthlyEstimate(priceMin: number, down: number, years = 4): number {
  const financed = priceMin * (1 - down / 100);
  return Math.round(financed / (years * 12) / 50) * 50;
}

export function formatDate(isoStr: string): string {
  const d = new Date(isoStr);
  return d.toLocaleDateString("ar-AE", { year: "numeric", month: "long", day: "numeric" });
}

export function timeAgo(isoStr: string): string {
  const diff = Date.now() - new Date(isoStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "الآن";
  if (mins < 60) return `منذ ${mins} د`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `منذ ${hours} س`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `منذ ${days} يوم`;
  const months = Math.floor(days / 30);
  if (months < 12) return `منذ ${months} شهر`;
  return `منذ ${Math.floor(months / 12)} سنة`;
}
