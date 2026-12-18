<p align="center"><img src="assets/demo.gif" alt="ARA 1845 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1845 logo" width="360"></p>

# ARA 1845 — Explorador de Trenes de Alta Velocidad

**¿Cuán rápido es rápido? Velocidad media, tiempo ahorrado y emisiones honestas.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1845/actions/workflows/ci.yml/badge.svg)

## Qué hace

Explora viajes en tren de alta velocidad que describes: distancia, minutos, velocidad máxima, paradas y precio se convierten en velocidad media, tiempo ahorrado frente al coche, estimación de emisiones con factores declarados y nota de velocidad (0–100).

- Morro de tren bala con líneas de velocidad
- Velocidad media expuesta — la máxima puede engañar
- Estimación de CO2 con factores g/km explícitos
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 1845](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (Node 22+ (native type stripping), zero dependencies)

```bash
./bin/ara1845 demo
./bin/ara1845 explore exemplo/routes.json
./bin/ara1845 grafico assets/grafico.svg
./bin/ara1845 serve   # http://127.0.0.1:18450
make check
```

## Demo determinista

```text
ARA 1845 — High-Speed Rail Explorer (demo, 2026-12-18)
- Aurora 300                67.2  240 km/h avg · 155 min · €79       Porto Alto → Vale Claro · 620 km · 1 stop(s) · saves 183 min vs car · CO2 8.7 kg vs car 105.4 kg
    ! 300+ km/h class: book early, walk-up fares climb steeply
- Capital Bullet            63.6  229.5 km/h avg · 132 min · €119    Vale Claro → Capital · 505 km · 0 stop(s) · saves 143 min vs car · CO2 7.1 kg vs car 85.9 kg
    ! 300+ km/h class: book early, walk-up fares climb steeply
- Long Haul Express         53.1  205.1 km/h avg · 275 min · €139    Capital → Fronteira · 940 km · 2 stop(s) · saves 238 min vs car · CO2 13.2 kg vs car 159.8 kg
    ! 300+ km/h class: book early, walk-up fares climb steeply
    ! over 800 km even high-speed rail loses to flying on time — compare door to door
- Serra Sprinter            49.0  172.9 km/h avg · 118 min · €46     Rio Novo → Serra Azul · 340 km · 3 stop(s) · saves 67 min vs car · CO2 4.8 kg vs car 57.8 kg
- Coastal Fast              35.2  134.4 km/h avg · 125 min · €38     Porto Alto → Baía Serena · 280 km · 4 stop(s) · saves 28 min vs car · CO2 3.9 kg vs car 47.6 kg
5 high-speed routes explored · fastest value: Aurora 300
```

## JSON de entrada

```json
{"routes":[{"name","from","to","distanceKm","minutes","topSpeedKmh","stops","price"}]}
```

See `exemplo/routes.json` for a complete fictional example (reference date 2026-12-18).

## API JSON local

- `GET /api/health` → `{"ok":true,"agente":"ara1845","porta":18450}`
- `GET /api/demo` → the deterministic demo as JSON
- `POST /api/explore` (alias `POST /api/analyze`) with the input JSON above → ranked report

## Pruebas

`make check` ejecuta las pruebas (cálculos del núcleo, diccionarios i18n con claves idénticas en EN/PT/ES, enlaces de los README, salud del servidor), regenera el gráfico con diff byte a byte y ejecuta la demo y el ejemplo.

## Privacidad

Se ejecuta solo en `127.0.0.1:18450`. Sin llamadas de red, sin CDN, sin telemetría; tus números nunca salen de la máquina.

## Límites honestos

Las emisiones usan factores aproximados por pasajero (tren 14, coche 170, avión 255 g CO2/km) solo para comparar — los valores reales varían con ocupación y mezcla eléctrica. Sin horarios ni tarifas en vivo.

## Licencia

MIT © 2026 allyxzs
