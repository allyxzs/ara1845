// grafico.ts — deterministic SVG bar chart of the demo scores.
import { chartTitle, demoReport } from "./core.ts";
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));
export function chartSVG(): string {
  const r = demoReport();
  const h = 90 + r.items.length * 44;
  const lines = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ' + h + '" width="760" height="' + h + '">',
    '<rect width="760" height="' + h + '" fill="#0b1220"/>',
    '<text x="36" y="44" font-family="sans-serif" font-size="24" font-weight="bold" fill="#e8eef8">' + esc(chartTitle) + "</text>",
  ];
  r.items.forEach((it, i) => {
    const y = 70 + i * 44;
    lines.push('<text x="36" y="' + (y + 17) + '" font-family="sans-serif" font-size="15" fill="#c7d3e6">' + esc(it.name) + "</text>");
    lines.push('<rect x="270" y="' + y + '" width="420" height="20" rx="10" fill="#1e293b"/>');
    lines.push('<rect x="270" y="' + y + '" width="' + Math.round(it.score * 4.2) + '" height="20" rx="10" fill="#f87171"/>');
    lines.push('<text x="700" y="' + (y + 17) + '" font-family="sans-serif" font-size="15" fill="#f87171">' + it.score.toFixed(1) + "</text>");
  });
  lines.push("</svg>");
  return lines.join("\n") + "\n";
}
