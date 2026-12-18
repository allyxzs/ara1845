// main.ts — CLI. demo | explore <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es] [--json]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, demoReport } from "./core.ts";
import { AgentError, printReport } from "./report.ts";
import type { Report } from "./report.ts";
import { chartSVG } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
const TITLES: Record<string, string> = {
  en: "ARA 1845 — High-Speed Rail Explorer (demo, 2026-12-18)",
  pt: "ARA 1845 — Explorador de Trens de Alta Velocidade (demo, 2026-12-18)",
  es: "ARA 1845 — Explorador de Trenes de Alta Velocidad (demo, 2026-12-18)",
};
function langArg(args: string[]): string {
  const i = args.indexOf("--lang");
  return i >= 0 && (args[i + 1] === "pt" || args[i + 1] === "es") ? args[i + 1] : "en";
}
function emit(r: Report, args: string[]): void {
  if (args.includes("--json")) console.log(JSON.stringify(r, null, 2));
  else printReport(r, TITLES[langArg(args)]);
}
export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "version") console.log("ara1845 " + VERSAO);
    else if (cmd === undefined || cmd === "help" || cmd === "--help") console.log("commands: demo [--json] | explore <file.json> [--json] | grafico [out.svg] | serve | --version  [--lang en|pt|es]");
    else if (cmd === "demo") emit(demoReport(), rest);
    else if (cmd === "explore" || cmd === "analyze") {
      const file = rest.find((x) => !x.startsWith("--"));
      if (!file) throw new AgentError("usage: ara1845 explore exemplo/routes.json");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new AgentError("could not read JSON from " + file + ": " + (e as Error).message); }
      emit(analyze(parsed), rest);
    } else if (cmd === "grafico") {
      const file = rest.find((x) => !x.startsWith("--")) ?? "assets/grafico.svg";
      writeFileSync(file, chartSVG()); console.log("wrote " + file);
    } else if (cmd === "serve") servir(PORTA_PADRAO);
    else { console.error("unknown command: " + cmd); return 2; }
    return 0;
  } catch (e) {
    console.error("error: " + (e instanceof Error ? e.message : String(e)));
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
