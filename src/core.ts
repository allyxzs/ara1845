// core.ts — ARA 1845 High-Speed Rail Explorer domain core.
import { AgentError, clamp, finish, num, round1, str } from "./report.ts";
import type { Item, Report } from "./report.ts";
export const chartTitle = "High-speed rail score";
// Rough per-passenger emission factors (g CO2/km), stated openly in the UI/README.
export const CO2 = { rail: 14, car: 170, plane: 255 };
export interface Route { name: string; from: string; to: string; distanceKm: number; minutes: number; topSpeedKmh: number; stops: number; price: number }

export function analyze(input: unknown): Report {
  const routes = (input as { routes?: unknown })?.routes;
  if (!Array.isArray(routes) || routes.length === 0) throw new AgentError("at least one route is required in {routes:[...]}");
  const items: Item[] = routes.map((raw) => {
    const r = raw as Record<string, unknown>;
    const name = str(r.name, "name", "route");
    const distanceKm = num(r.distanceKm, "distanceKm", name);
    const minutes = num(r.minutes, "minutes", name);
    const topSpeedKmh = num(r.topSpeedKmh, "topSpeedKmh", name);
    const stops = num(r.stops, "stops", name);
    const price = num(r.price, "price", name);
    if (distanceKm <= 0 || minutes <= 0 || topSpeedKmh <= 0 || stops < 0 || price < 0)
      throw new AgentError(name + ": distanceKm/minutes/topSpeedKmh must be > 0, stops/price >= 0");
    const avg = distanceKm / (minutes / 60);
    const carMinutes = (distanceKm / 110) * 60; // steady motorway average, stops excluded
    const saved = carMinutes - minutes;
    const co2Rail = (distanceKm * CO2.rail) / 1000;
    const co2Car = (distanceKm * CO2.car) / 1000;
    const score = clamp(avg / 300, 0, 1) * 50 + clamp(saved / Math.max(carMinutes, 1), 0, 1) * 35
      + 15 - Math.min(price / 15, 12) - stops * 1.5;
    const notes: string[] = [];
    if (avg < topSpeedKmh * 0.55) notes.push("average is far below top speed — stops or slow sections eat the headline number");
    if (avg < 120) notes.push("under 120 km/h average: fast conventional rail, not truly high-speed");
    if (topSpeedKmh >= 300) notes.push("300+ km/h class: book early, walk-up fares climb steeply");
    if (distanceKm > 800) notes.push("over 800 km even high-speed rail loses to flying on time — compare door to door");
    return {
      name, tag: "top " + topSpeedKmh + " km/h", score,
      main: round1(avg) + " km/h avg · " + Math.round(minutes) + " min · €" + price,
      detail: str(r.from, "from", name) + " → " + str(r.to, "to", name) + " · " + distanceKm + " km · " + stops +
        " stop(s) · saves " + Math.round(saved) + " min vs car · CO2 " + round1(co2Rail) + " kg vs car " + round1(co2Car) + " kg",
      notes,
    };
  });
  return finish(items, (c, best) => c + " high-speed routes explored · fastest value: " + best);
}
export const DEMO = { routes: [
  { name: "Aurora 300", from: "Porto Alto", to: "Vale Claro", distanceKm: 620, minutes: 155, topSpeedKmh: 300, stops: 1, price: 79 },
  { name: "Serra Sprinter", from: "Rio Novo", to: "Serra Azul", distanceKm: 340, minutes: 118, topSpeedKmh: 250, stops: 3, price: 46 },
  { name: "Capital Bullet", from: "Vale Claro", to: "Capital", distanceKm: 505, minutes: 132, topSpeedKmh: 320, stops: 0, price: 119 },
  { name: "Coastal Fast", from: "Porto Alto", to: "Baía Serena", distanceKm: 280, minutes: 125, topSpeedKmh: 200, stops: 4, price: 38 },
  { name: "Long Haul Express", from: "Capital", to: "Fronteira", distanceKm: 940, minutes: 275, topSpeedKmh: 300, stops: 2, price: 139 },
] };
export function demoReport(): Report { return analyze(DEMO); }
