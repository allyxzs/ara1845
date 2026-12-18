import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST endpoints", async () => {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const base = "http://127.0.0.1:" + addr.port;
  try {
    const health = await (await fetch(base + "/api/health")).json() as any;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1845");
    assert.equal(health.porta, 18450);
    const demo = await (await fetch(base + "/api/demo")).json() as any;
    assert.equal(demo.items.length, 5);
    const post = await fetch(base + "/api/explore", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ routes: [{ name: "T", from: "A", to: "B", distanceKm: 600, minutes: 150, topSpeedKmh: 300, stops: 1, price: 80 }] }) });
    assert.equal(post.status, 200);
    const bad = await fetch(base + "/api/explore", { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally { server.close(); }
});
