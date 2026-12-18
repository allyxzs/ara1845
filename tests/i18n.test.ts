import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

test("page has trilingual selector and saved preference", () => {
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1845-lang"])
    assert.ok(PAGINA.includes(s), "missing " + s);
});
test("i18n dictionaries have identical keys", () => {
  const m = PAGINA.match(/const I18N=(\{.*?\});/);
  assert.ok(m, "I18N not found");
  const dict = JSON.parse(m[1]);
  const keys = Object.keys(dict.en).sort();
  assert.ok(keys.length >= 12);
  for (const lg of ["pt", "es"]) {
    assert.deepEqual(Object.keys(dict[lg]).sort(), keys);
    for (const k of keys) assert.ok(dict[lg][k].length > 0, lg + "." + k);
  }
});
test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const raw = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png", "assets/grafico.svg"])
      assert.ok(raw.includes(link), f + " missing " + link);
  }
});
