// report.ts — shared report shape and helpers (zero dependencies).
export interface Item { name: string; tag: string; score: number; main: string; detail: string; notes: string[] }
export interface Report { agent: string; items: Item[]; best: string; summary: string }
export class AgentError extends Error {}
export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
export const round1 = (v: number) => Math.round(v * 10) / 10;
export const round2 = (v: number) => Math.round(v * 100) / 100;
export function finish(items: Item[], summary: (count: number, best: string) => string): Report {
  items.sort((x, y) => y.score - x.score);
  for (const it of items) it.score = round1(clamp(it.score, 0, 100));
  const best = items.length ? items[0].name : "";
  return { agent: "ara1845", items, best, summary: summary(items.length, best) };
}
export function printReport(r: Report, title: string): void {
  console.log(title);
  for (const it of r.items) {
    console.log("- " + it.name.padEnd(24) + " " + it.score.toFixed(1).padStart(5) + "  " + it.main.padEnd(34) + " " + it.detail);
    for (const n of it.notes) console.log("    ! " + n);
  }
  console.log(r.summary);
}
export function num(v: unknown, field: string, who: string): number {
  if (typeof v !== "number" || !Number.isFinite(v)) throw new AgentError(who + ": " + field + " must be a number");
  return v;
}
export function str(v: unknown, field: string, who: string): string {
  if (typeof v !== "string" || !v.trim()) throw new AgentError(who + ": " + field + " is required");
  return v;
}
