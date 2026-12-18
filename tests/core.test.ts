import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoReport } from "../src/core.ts";
import { AgentError } from "../src/report.ts";
import { chartSVG } from "../src/grafico.ts";

test("demo ranked, scores in range", () => {
  const r = demoReport();
  assert.equal(r.items.length, 5);
  assert.equal(r.best, r.items[0].name);
  for (let i = 0; i < r.items.length; i++) {
    assert.ok(r.items[i].score >= 0 && r.items[i].score <= 100);
    if (i > 0) assert.ok(r.items[i - 1].score >= r.items[i].score);
  }
});
test("average speed math", () => {
  const r = analyze({ routes: [{ name: "T", from: "A", to: "B", distanceKm: 600, minutes: 150, topSpeedKmh: 300, stops: 1, price: 80 }] });
  assert.match(r.items[0].main, /240 km\/h avg/);
  assert.match(r.items[0].detail, /CO2 8\.4 kg vs car 102 kg/);
});
test("invalid route rejected", () => {
  assert.throws(() => analyze({ routes: [{ name: "T", from: "A", to: "B", distanceKm: 0, minutes: 10, topSpeedKmh: 300, stops: 0, price: 1 }] }), AgentError);
  assert.throws(() => analyze({ routes: [] }), AgentError);
});
test("chart deterministic with palette", () => {
  assert.equal(chartSVG(), chartSVG());
  assert.ok(chartSVG().includes("#f87171"));
});
