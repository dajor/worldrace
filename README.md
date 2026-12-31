# Scandinavian Flick — Reverse-Engineering-Nachbau (Three.js)

Browserbasiertes Nachbau-Projekt von **Scandinavian Flick** (itch.io, `chippingaround/scandinavian-flick`, Game-ID `5742569`, HTML-Upload `21895706`).

Der Original-Build ist eine einzige ~66,8-MB-`index.html` mit Base64/gzip-verpackten Assets. Dieser Nachbau ist daraus **modularisiert** (34 Domain-Module in TypeScript + Vite), mit lesbaren Kernbezeichnungen, eigener typisierter `SimulationApi` (`src/core/`) und einem **HTTP-Asset-Loader** über `public/assets/` statt Base64 im HTML.

## Gemessener Ähnlichkeitsstand (letzter Vollmesslauf)

Bezugsgröße ist der **lokal eingefrorene Original-Build** (`reference/original/index.html`, Upload-ID `21895706`, `?v=1798172044`, SHA-256 in `reference/original/source.json`), ausgeführt im selben Chrome-Browser (Apple M3 Max, Metal-WebGL2) mit identischen Hash-Parametern und deterministisch synchronen Simulations-Schritten (`rally.step`).

- **Gesamtscore: 100,00 / 100** (Physik 100,0 · Optik 100,0 · Schaden 100,0 · UI/Szene 100,0)
- **Fahrphysik (9 Szenarien: 3 Autos, 2 Strecken, fwd/rev, Tag/Nebel/Nacht-Schnee):** Positions-RMSE `0.0 m`, Geschwindigkeits-RMSE `0.0 m/s`, Gang- und Schadenswerte identisch, Co-Driver-Ansagenanzahl identisch.
- **Tastaturprotokoll (echte Tasten W/A/D/S/Space, Kamera C, R-halten-Reset):** identisch (`resets = 1` auf beiden Seiten, Kamerasequenz identisch).
- **Licht / Nebel / Kamera / Shadow-Map-Werte in allen 4 Wetter-Presets:** exakt identisch.
- **14 UI-Golden-Shots** (Titel, Menü, Garage, Auswahl, Wochenende, Einstellungen, Controls, Credits, Briefing, Service, Standings, Podium, Ergebnis, Pause): alle **SSIM = 1,00000**.
- **15 Fahr-Golden-Shots** (alle 5 Kameramodi `chase`, `far`, `bonnet`, `cockpit`, `bumper`; alle 3 Autos mit ihren Liveries `works`/`glacier`/`moss`/`aurora`/`lagoon`/`pine`/`harbour`; „Night with snowfall“, „Clear cold morning“, „Golden evening“, „Misty morning“, Rückwärts-Strecken): alle **SSIM = 1,00000**.
- **4 Crash-Protokolle** (Bäume/Fels auf Schnee & Kies, Nachfahren mit Vollgas zur Prüfung von Folgeschäden): Schadensabweichung `0.0`, Detail- und Weitwinkelbilder **SSIM = 1,00000**.
- **Web Audio & Co-Driver-Sprachbank:** initialisiert und dekodiert auf beiden Seiten (`ready = true`, Kontext `running`).
- **Performance (120 gerenderte Frames, direkt im Browser mit `gl.finish()` gemessen):** ~7,53 ms vs. ~7,54 ms pro Frame (Ratio `1.001`), gleiche Draw-Calls und Dreieckszahl, 0 Konsolenfehler auf beiden Seiten.

> Hinweis zum Video: Das auf der itch-Seite eingebettete Video wurde als **`https://www.youtube.com/watch?v=NATCpTE65o4`** („I Made Opus 5.6 Redo the Crashes Until They Looked Real“, Thumbnail mit der SOLVANE-RX4 in Gelb/Blau) bestätigt und sein 1280×720-Thumbnail sowie alle 7 offiziellen 1080p-Screenshots geladen und ausgewertet. Den vollständigen MP4-Videostream konnte die YouTube-Player-API von Proxy-Rechenzentrums-IPs aus nicht ohne Login-Freigabe (`Sign in to confirm you're not a bot`) liefern. Als Ersatz mit noch höherer Präzision dient der **live lokal laufende Original-Build** (beliebig viele unkomprimierte Fahrten, Kameras und Crashes) plus die drei Side-by-Side-Vergleichsvideos unter `artifacts/videos/`.

## Starten

Voraussetzung: Node 22+, `npm install` (bereits installiert) und Google Chrome (Playwright startet ihn über `channel="chrome"` mit Metal-GPU).

```bash
npm run dev       # Entwicklungsserver: http://127.0.0.1:5173
npm run build     # tsc-Typprüfung + Produktions-Build nach dist/
npm run preview   # Produktions-Build unter http://127.0.0.1:4173
```

Nützliche Hash-Parameter (aus dem Original übernommen, direkt am URL-Hash):

- `#drive=snow,fwd,night,halden&ai=1&s=1200&freeze&q=high` — direkt in eine Prüfung starten (`course` = `forest|snow`, `dir` = `fwd|rev`, `cond` = `evening|mist|clear|night`, `car` = `halden|vesper|tarn`).
- `freeze` oder `still` im Hash stoppt den rAF-Loop; die Simulation läuft dann exakt durch `rally.step(dt, { hz: 60, paint: 'last' | 'none' })`.
- Weitere Parameter: `ai=0|1`, `skill=0.85`, `livery=works|...`, `tyre=...`, `cam=...`, `lights=1`, `hud=0`, `fresh` (frische Einstellungen), `q=low|medium|high|ultra`.

Steuerung im Spiel (aus dem Original-Controls-Screen): `W/↑` Gas, `S/↓` Bremse/Rückwärts, `A,D/←,→` Lenken, `Space` Handbremse, `E`/`Q` hoch-/runterschalten, `R` **halten** zurück auf die Linie, `L` Licht, `C` Kamera, `H` HUD ausblenden, `F` Fotomodus, `F11` Vollbild, `P`/`Esc` Pause, `F1` Credits & Lizenzen. Gamepad (RT/LT, Stick, LB/RB etc.) wird unterstützt.

## Wiederholbarer Vergleichs-Workflow (Selbstprüfung)

### 1. Vollmessung Original vs. Nachbau

```bash
python3 tools/compare_all.py                 # baut dist/ neu und misst alles gegen Baseline
python3 tools/compare_all.py --quick         # kürzere Physik-Sequenzen für schnelle Iterationen
python3 tools/compare_all.py --suite physics,crashes
python3 tools/compare_all.py --set-baseline  # aktuelle Messung als neue Baseline speichern
```

Das Skript sorgt selbst für lokale Server (Original auf Port `8471` aus `reference/original/`, Nachbau-Produktions-Build auf Port `4173` via `vite preview`, falls nicht bereits gestartet) und schreibt:

- `artifacts/runs/<Zeitstempel>/index.html` — öffnen im Browser: Gesamtscore, Einzelkennzahlen, Pass/Fail und Kontaktblätter.
- `artifacts/runs/<Zeitstempel>/images/*.png` — je Test ein Kontaktblatt: oben links **Original**, oben rechts **Nachbau**, unten links **Diff ×4**, unten rechts Metriken.
- `artifacts/baseline.json` — Baseline-Referenz.
- `artifacts/latest_run.json` — Pfad und Score des letzten Laufs.

**Regressions-Gates (automatisch geprüft):**
- SSIM-Drop um mehr als `0.02` in einem bereits in der Baseline vorhandenen Golden Shot.
- Positions-RMSE-Anstieg über `0.05 m` bzw. > 1,5× Baseline.
- Mehr Seiten-/Konsolenfehler im Nachbau als im Original.

### 2. Side-by-Side-Videos für Bewegung, Kamera, Partikel & Kurvennoten

```bash
python3 tools/record_side_by_side.py
```

Erzeugt unter `artifacts/videos/` je Clip:
- `*_side_by_side.mp4` (links Original, rechts Nachbau, mit Beschriftung) — aktuell:
  - `snow-night-halden-chase_side_by_side.mp4`
  - `forest-evening-vesper-chase_side_by_side.mp4`
  - `snow-night-cockpit_side_by_side.mp4`
- `*_frames_grid.png` — 4 Zeitpunkte mit Vollbild- und Fahrzeug-Zoom für schnelle Sichtprüfung.

### 3. Empfohlener Iterations-Loop bei Änderungen

1. Kleinen, klar abgegrenzten Code-Schritt in `src/` umsetzen.
2. `npm run build` (Typprüfung + Bundle) und danach `python3 tools/compare_all.py` laufen lassen.
3. Bei Regressionsmeldung oder kleineren SSIM-Werten die Kontaktblätter aus `artifacts/runs/<neueste>/images/` **ansehen** (Differenzbild ×4 zeigt genau, wo sich Pixel unterscheiden) und zusätzlich die Side-by-Side-Videos bzw. deren Frame-Raster prüfen.
4. Erst wenn alle Metriken und die Sichtprüfung wieder passen, mit `--set-baseline` die neue Referenz festschreiben.

Wichtig für deterministische Vergleiche: Das Harness setzt `Math.random` per Init-Skript auf einen festen Seed und beendet CSS-Animationen (`document.getAnimations().forEach(a => a.finish())`) vor Golden-Shots, weil UI-Übergänge sonst nach Wall-Clock laufen. Kamera-Vergleiche nutzen `rally.cam(mode)` (eingebaute Override-Variable des Originals ohne Toast-Overlay). Für echte Eingabetests nutzt die Keyboard-Suite Playwrights `keyboard.down/up/press`.

## Code-Struktur

- `index.html`, `vite.config.ts`, `tsconfig.json` — Vite/TypeScript-Einstieg (ca. 1,8 KB HTML statt 67 MB).
- `src/main.ts` — setzt `RALLY_FILES` (HTTP-Asset-Manifest), initialisiert die Module und stellt `window.__sim` bereit.
- `src/core/` — handgeschriebene, typisierte Schicht: `SimulationApi` (`src/core/simulationApi.ts`), Typen (`src/core/types.ts`).
- `src/data/` — typisierte Katalogdaten (`catalog.ts` + `referenceData.json` mit Strecken, Rivalen, Auto-Specs, Reifen, Tasten, Liveries).
- `src/vendor/threeCore.ts` — das eingebettete Three.js (MIT) aus dem Original, damit es exakt dieselbe Revision ist und keine zweite Three.js-Instanz entsteht.
- Domain-Module unter `src/physics/` (`VehiclePhysics`, `VehicleDamageModel`, `DeformableBodySolver`, `DamageBeamGraph` etc.), `src/tracks/` (`buildStage`, `trackDefs` mit den Original-Kontrollpunkten/Seed), `src/world/`, `src/cars/` (`createCarView`, `CAR_SPECS`), `src/game/` (`createFlowController`, `createStageRunController`, `createAutomationApi` = `window.rally`, `createCameraRig`), `src/hud/`, `src/ui/`, `src/codriver/`, `src/audio/`, `src/render/`.
- `src/runtime/engineRuntime.ts` — initialisiert die Module in exakter Original-Reihenfolge über einen geteilten Laufzeitkontext.
- `tools/debundle.mjs` — reproduzierbarer AST-De-Bundler von `reference/analysis/src/game_pretty.js` in die Domain-Module (mit Scope-Analyse und sprechenden Kernnamen). Nach Änderungen am Mapping: `npm run debundle && npm run build`.
- `public/assets/` — aus dem Original extrahierte Assets: Auto-GLBs (`halden`, `vesper`, `tarn` + Low-Poly-LODs), `.skin.bin` (Vertex-Deformationsgewichte), `.damage.json` (Knoten/Beams/Zellen/Federpunkte), Pflanzen-/Prop-GLBs, Boden-Texturen, Himmelspanoramen, Audio-OGGs und `audio.json` (324 Kokoro-Sprachclips mit Zeitfenstern).
- `reference/original/` — eingefrorener Original-Build (nur lokal für Vergleiche, `read-only` behandeln). `reference/analysis/` — extrahierte Analysedateien, Screenshots und formatierter Original-Code.

## API für eigene Tests (`window.__sim` im Nachbau)

Zusätzlich zum unveränderten `window.rally` der Original-Test-API bietet der Nachbau eine typisierte `SimulationApi`:

- `__sim.state()`, `__sim.fullTelemetry()` (inkl. `beta`, `yawRate`, Radlasten, Schlupf, Boost)
- `__sim.step(dt, { hz, paint })`, `__sim.drive(opts)`, `__sim.jump(s)`, `__sim.page(name)`, `__sim.paint()`
- `__sim.liveries(car)`, `__sim.setCamera(mode)`, `__sim.setLights(on)`, `__sim.setHudHidden(hidden)`
- `__sim.trackSummary()` und `__sim.aimAtNearestSolid({ sPos, kind: 'tree', speedKmh: 70 })` für Crash-Tests

## Release-Gate & Deployment (Pflicht vor jedem Livegang)

Vor jedem Deploy läuft das automatische Release-Gate (`python3 tools/release_gate.py` bzw. `npm run gate`). Es baut das Produktions-Bundle neu, startet einen isolierten lokalen Wrangler-Prozess mit sauberem Test-KV und prüft:

1. **Versionskonsistenz** (SemVer in `src/data/version.json`, `package.json`, HTML und Credits-History).
2. **Stabilität, Cache & Audio**: Cache-Header aller Asset-Typen, echter Browser-Cache-Wiederverwendungstest auf dem zweiten Ladevorgang, OGG-Dekodierungsfehler mit `.m4a`-Fallback, Touch-Audio-Unlock, 3 aufeinanderfolgende Ladezyklen ohne Absturz, Hybrid-Schadensgrenzen und die Touch-Knöpfe für Reparatur, Strecken-Neustart und manuelles Schalten.
3. **Screen-Audit auf 8 Geräteprofilen** (iPhone Hoch/Quer auch mit reduzierter Höhe durch Safari-Leisten, iPad Hoch/Quer, zwei Desktop-Auflösungen) inklusive echter Klicks für Kids-Login/Bestenliste, Sprachdialog, Kids-Fahren, alle klassischen Menüs, manuelle Schalttasten und Credits – 0 Überlappungen, 0 Randüberläufe, keine zu kleinen Touch-Ziele.
4. **Bestehende Suiten**: Kids-Modus, Sprachen/TTS, Cloud-Login/Bestenlisten/Saves/Touch-Steuerung.
5. **Referenz-Vergleich** gegen den Original-Build (`physics,crashes,keyboard,scene` mit `--no-build`; Menüs und Credits werden zusätzlich im eigenen Screen-Audit auf allen Geräten geprüft, da sie absichtlich um Konto, Sprache, Kids und Versionshistorie erweitert wurden).

`npm run cf:deploy` führt das Gate zuerst aus und lädt nur bei grünem Ergebnis hoch. Nach jedem Deploy wird nicht-destruktiv (ohne Testkonten in der Produktion) geprüft:

```bash
python3 tools/check_live_smoke.py
```

Dabei wird auf allen drei Domains (`worldrace.danieljordan.de`, `c9n.app`, `www.c9n.app`) die Versionsnummer, das Ladeverhalten, die Cache-Header, das Modus-Menü im iPhone-Hoch-/Querformat und der Login-Dialog im Kids-Menü verifiziert.

Cache-Regeln liegen in `public/_headers`: HTML mit `must-revalidate`, gehashte JS-/CSS-Bundles `immutable` (1 Jahr), Modelle/Texturen/Audio/Kids-Bilder 7 Tage mit `stale-while-revalidate`, Schriften 30 Tage. Große Modelldateien (>= 150 KB) legt der Asset-Loader zusätzlich in der Cache API ab und prüft beim Treffer die exakte Byte-Länge gegen `rally-files.json`.

## GitHub Actions auf lokalem Mac-Runner

Der Workflow `.github/workflows/worldrace-release.yml` läuft ausschließlich auf einem self-hosted Mac-Runner mit Label `worldrace-mac` (nicht auf GitHub-Cloud-Runnern). Erzeugt wird: erst SemVer + Versionshistorie aus den Commits seit dem letzten Release-Commit, dann die komplette Test-Suite (`tools/release_gate.py` mit isoliertem Wrangler und frischem lokalem KV). Nur wenn **alle** Tests grün sind, werden Release-Commit und Tag nach `main` gepusht, auf Cloudflare Workers deployt und alle drei Domains live geprüft.

Startbildschirm beim normalen Öffnen: zuerst **Login / Registrieren** (Passkey/Face ID, Passwort oder Gast-Weiter ohne Konto), danach die Auswahl `World Race` / `World Race Kids`.

Aufruf per CLI (oder in GitHub unter **Actions → Run workflow**):

```bash
# Reiner Testlauf ohne Push/Tag/Deploy
gh workflow run "World Race – Version, alle Tests & Cloudflare Deploy" -f bump=none -f deploy=false

# Version aus Commits erhöhen, alle Tests, danach Release-Commit + Deploy + Live-Smoke
gh workflow run "World Race – Version, alle Tests & Cloudflare Deploy" -f bump=minor -f deploy=true
```

Hinweis Passkey-Tests lokal: immer `http://localhost:<port>` verwenden (WebAuthn akzeptiert `127.0.0.1` nicht als RP-ID).

## Rechtliche Hinweise

Der Nachbau dient privatem Reverse Engineering, Analyse und lokalen Vergleichstests. Wiederverwendete Fremd-Assets stehen unter ihren Original-Lizenzen (Poly Haven / ambientCG CC0, Microsoft Rocketbox MIT, Archivo OFL, Kokoro-82M Apache 2.0, three.js MIT — die vollständigen Lizenzen sind im Spiel unter **F1** hinterlegt). Code und Modelle des Originalspiels gehören dem jeweiligen Autor (`chippingaround`) und dürfen nicht ungefragt als eigenes kommerzielles Produkt veröffentlicht werden.
