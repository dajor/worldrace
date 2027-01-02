# AGENTS.md – World Race

## Project overview

World Race is a 3D rally racing game built from a reverse-engineered Three.js rally engine plus custom World Race layers:

- Classic rally mode (real vehicle physics, deformable car body, detailed damage model, co-driver pace notes).
- **World Race Kids** (auto throttle, pure-pursuit smart steering, no time penalties, Mario-Kart-like toy graphics, item boxes, coins and turbo).
- Courses: original forest (`forest`, `Kaarnajoki`), snow (`snow`), **Bavarian Alps** (`bavaria`, alpine hairpins, cows, chalets, panoramic peaks) and **Colombo–Galle, Sri Lanka** (`srilanka`, ocean surf, palms, traffic with tuk-tuks, express buses and trucks driving on the left).
- Forest track variety (visual-only): waterfalls with mist and proximity roar, Scandinavian village along the road, clearings with cows/flowers/picnic tables, marked water fords with spray, bird flocks. Never adds extra physics colliders.
- **Snow track variety (`snow`, `buildSnowVariety` in `src/world/customStages.ts`, non-`fresh` only):** snow-covered chalets with warm glowing windows, 668 red-white piste poles along the verge, snowman families, glossy ice-crystal clusters and bird flock. Strictly visual-only: `stage.solids` is never wrapped (`__extraWrap` stays false) and `__extraSolids` stays empty – original snow physics remain untouched (`check_atmosphere_speed.py` + reference comparison in gate).
- **Biome atmosphere extras:** Bavaria gets wooden alpine fences along meadows, a summit cross at the highest pass shoulder and soaring birds (alongside existing chalets, cows, churches, hay bales); Sri Lanka gets colorful Buddhist prayer-flag strings with `aFlutter` wind-flutter shader along bamboo poles and coastal birds (alongside palms, houses, ocean, tuk-tuks, buses and lighthouse).
- **Kids-Autoauswahl (`src/ui/kidsMode.ts`, `#kmCarBar`):** 3 Modelle (`vesper`, `halden`, `tarn`) × je 3 Lackierungen (9 Kombinationen) mit Modell-Chips (`#kmCarModel-*`), Farbpunkten (`#kmCarColor-0..2`), Pfeiltasten (`#kmCarPrev`/`#kmCarNext`), farbig passendem SVG-Rally-Auto (`#kmSvgBody`/`#kmSvgStripe`/`#kmSvgAccent`/`#kmSvgNum`). Auswahl liegt in `kids.car`/`kids.livery`, wird in `localStorage` `wr.kidsCar` (`{car, livery, perModel}`) gespeichert und übersteht Reload; `startKidsLevel` übergibt `car` und `livery` an `rally.drive` (statt früher fest `'vesper'`). Test-API: `__wrKids.getCar()`, `setCar(car, liv)`, `cars()`. Test: `tools/check_kids_car_picker.py` (auch Pause-Menü-Wechsel, echtes 3D-Modell `rally.theatre.car.id` und `car.livery`, ≥40px Touch, Reload-Persistenz).
- **Graphics 2.0 auf allen 3 übrigen Levels (`src/world/biomeGraphics20.ts` + Boden-Shader in `skyAndVegetation.ts` + Ozean-Shader `oceanSL_g20` in `customStages.ts`, non-`fresh` only):**
  - Einheitlicher Controller `window.__wrBiomeGfx`: `{ course, setEnabled(v), isEnabled(), setRain?(v), stats(), planarNow(cam), setExternalCam(cam) }` (auf `snow` als Bridge zu `__wrSarvazGfx`).
  - `forest` (Kaarnajoki): Nadelwald-Teich mit Planar-Spiegelung (Stammfreiheit `pondBlocked === 0` über `stage.trees.data`), Schilf, Granitbrocken am Rand (`boulderCount`), Bodennebel (`mistCount`) und Sonnenstrahlen im Gegenlicht (`rayCount`); Pfützen mit `roughness 0.04` im Straßen-Shader. Streng ohne `stage.solids`-Wrap (`wrapped` false, `extraSolidsCount` 0).
  - `bavaria`: Alpen-Leitplanken aus Metall mit Reflektor-Tabs an Kurven/Serpentinen (visuell, ohne `extraSolids`), Alpentunnel mit Steinportalen, Schneekuppe, Namensschild und warmen Hallenlampen (`tunnel` mit `portalCam`), Bergsee mit Planar-Spiegelung, Boden-Shader mit Fels-Struktur und kleinen Blumenwiesen-Punkten in Kameranähe. Tunnel-Durchfahrt physikalisch verifiziert.
  - `srilanka`: Ozean-Shader mit zusätzlichen Wellen-Normalen, Schaumkronen und warmem Sonnenglitzern auf dem Meer (`uGfx20On`), tropische Sonne über dem Meer (`g20SunsetSun`, unfogged `C.rn`-Material ohne Nebelschleier), Regenstreifen als ein Mesh mit `aRainOff`-Attribut (kein `instanceMatrix`-Doppeltransform!) via `setDrawRange` qualitätsabhängig (180 `mobile`/`low`, 360 `medium`, 760 hoch), nasse Asphaltstellen mit Regenringeln im Straßen-Shader.
  - Ground-Shader (`fx` in `skyAndVegetation.ts`): `gfx20On = !t && !fresh` bindet `uGfx20On` (`C.Ge.uBiomeGfxOn`), Modi 1=forest/2=bavaria/3=srilanka, Cache-Key `-g20m<mode>`. Laufzeit-Umschalten über `uGfx20On` ohne Shader-Neukompilieren. `setEnabled(false)` setzt `uOn=0` und `rootGroup.visible=false`.
  - Mobile Fallbacks: `planarAllowed` false auf `mobile`/`low` (0 Extra-Passes, `uReflAmt=0` Fallback auf Sky/Deep-Farben); Regenmenge reduziert. Test: `tools/check_biome_graphics20.py` (27 Checks: Stammfreiheit, `solidsAddedByGfx20===0`, Planar auf `high`, A/B-Pixeldiff synchron, Mobil-Modus, Tunnel-Durchfahrt unter Eigenantrieb, `unlinked`/`glErr` 0, `fresh`-Skip).
- **Col de Sarvaz Graphics 2.0 (`src/world/sarvazReference.ts` + snow branch in `src/world/skyAndVegetation.ts`, non-`fresh` only):** snow micro-relief on verges and blue-ice ruts (`iceRut`) on road, warm backlit snow scattering & cool shadow fill (`uSarvazSnow` uniform), overlapping low verge snowdrifts, organic alpine tarn with smooth snow shore (buried outer skirt so nothing floats) and real 512² planar reflection (`sarvazTarnReflect`, reflector camera with oblique Lengyel clipping), deep glacial water color + Fresnel, plus a summit viewpoint deck with emblem/flags. Toggle via `window.__wrSarvazGfx.setEnabled(bool)`. Planar pass is skipped on `mobile`/`low` (`planarAllowed` false, 0 extra renders), every 2–3 frames on `medium`/`high`/`ultra`. Visual-only (`__extraWrap` false, `extraSolids` 0, `lakeBlockedSamples === 0`). Tested by `tools/check_sarvaz_graphics.py` (pure `canvas.toDataURL` A/B screenshots without HTML HUD, `lakeBlockedSamples === 0`, mobile planar skip, shader link check, Desktop frametime).
- **Sri Lanka tuk-tuk & bus material style (`splitVehicleGeo` in `src/world/customStages.ts`):** every vehicle geometry is split into 4 buckets – `0` paint body, `1` chrome (`roughness 0.2, metalness 0.86`), `2` glass (`clearcoat 0.6, specularIntensity 0.7`) and `3` emissive lamps – rendered via up to 4 `InstancedMesh` per variant sharing `setMatrixAt` (`v.im = ims[0]`, `v.ims = ims`, `__wrTrafficMatStats.buckets === 4`). Body `MeshPhysicalMaterial` uses **`specularIntensity: 0.14`** to prevent the grazing-angle cream Fresnel/sun specular veil that made dark blue paint look washed-out cream. Bus front has flush `PIX5` 5×5 pixel destination text (`GALLE`, `COLOMBO`, …), chrome grille/frame, roof luggage with straps; tuk-tuk has dark tinted chrome-framed windshield, sticker accents and rolled side curtains. Physics (`mass`, `segs`, `h`, `cruise`) unchanged. Tested by `tools/check_vehicle_style.py`.
- **Biome ambient soundscape (`src/ui/soundPack.ts`, `__wrSound` ambient API):** Procedural WebAudio background soundscape routed into `n.live` (respects master volume/mute; never touches `voiceIn`/`voiceV`), active during `screen === 'hud'` and unpaused (disabled on `fresh` hash): `srilanka` rolling surf (`surfDeep` lowpass swell + `surfFoam` crest hiss) plus coastal breeze, palm rustle and tropical bird motifs; `bavaria` alpine breeze plus stereo cowbell clusters (metallic 2-partial triangle/square bands with bandpass & decay, multiple pan positions) and sparse alpine whistles; `snow` high-altitude mountain wind gusts and distant whistles; `forest` canopy breeze/leaf rustle and stereo birdsong motifs (`twoTone`/`trill`/`sweep`). **Voice ducking:** master ambient gain target drops from 1.0 to 0.45 while co-driver voice (`audio.voice.speaking` or `__wrLang.isDeSpeaking()`) is active; fades to 0 on pause/mute/non-HUD. Toggle via `__wrSound.setAmbientEnabled(bool)` (persisted in `localStorage['wr.ambient']`), state via `__wrSound.diag()` (`ambientLevels`, `birdsPlayed`, `bellsPlayed`, `ambientMasterGain`). Test: `tools/check_ambient_sound.py` in gate.
- **Speed feel (`src/ui/speedFeel.ts` + `soundPack.ts`):** radial peripheral speed-line canvas `#wrSpeedLines` (skips `fresh` hash, active on `hud` above ~72 km/h and during Kids turbo, fades out on pause/menu) and stronger speed wind audio (`windGain` cap 0.34 vs old 0.26, read via `__wrSound.diag().windGain`). Toggleable via `__wrSpeedFeel.setEnabled(bool)`. Covered by `tools/check_atmosphere_speed.py` in the gate.
- **Kids German co-driver with headset sound (`voiceMode === 'deRadio'`):** In the Kids menu language dialog opened from `#kmLangBtn` (`openLangModal(true)`), choosing **Deutsch** sets `lang='de'` and `voiceMode='deRadio'` (English sets `'original'`, FR/ES/IT set `'tts'` so the co-driver matches the child's menu language). Additionally `openKidsMenu` and `startKidsLevel` call `__wrLang.ensureKidsVoiceForMenu()`, upgrading an already-saved German Kids menu (`wr.lang='de'` with `voiceMode='original'`) to `'deRadio'`. Outside Kids, `setLang('de')` with `voiceMode='original'` still keeps English original samples (rule 8 unchanged). `deRadio` plays **299 pre-generated German sample phrases** (`public/assets/audio/voice_de.m4a` ~352s AAC 48 kHz mono, index `src/data/voiceDeSprite.json`) through an instance of the engine's own `Ju` class (`rally.audio.voice.constructor`) connected to `audio.n.voiceIn` – so it runs through the exact same WebAudio radio chain (370 Hz HP, 3.55 kHz LP, presence peak, waveshaper, compressor), engine ducking and `Ju` queue/duration planning as the English voice, plus PTT clicks and radio hiss. English inner `Ju` is blocked by `useOriginalVoice() === false`, and `stopAllTts()` also clears `deJu` + timers so language switches, pause, non-HUD screens and mute never overlap voices. Sprite is lazy-fetched on demand and cached cache-first by Service Worker `.m4a` rule (`/assets/audio/*.m4a`) for offline use after first load. Regenerate samples on macOS with `python3 tools/gen_de_voice.py` (uses `say -v "Yannick (Enhanced)" -r 192`, silence trimming & normalization via ffmpeg/numpy). Test: `tools/check_de_radio_voice.py` in gate. Also Kids menu has a super-compact landscape layout for heights ≤ 380px so ESC settings toggles and car picker all stay visible without scrolling at 844×335.
- Account system on Cloudflare Workers KV: **Login/Register is the first screen at startup** (`src/ui/authGate.ts`) with Passkey (Face ID / Touch ID), username/password and guest option; then the Mode Chooser (`World Race` vs. `World Race Kids`).
- Cloud saves, leaderboards (separate `classic` and `kids` boards per course via `mode` param; per-course dropdown includes `forest`/`snow`), global and personal stats, Top-10 trophy UI after real finishes (`#wrTrophyCard` on Classic results, `#krTrophySlot` inside `#wrKidsResult`, inline display-name editor via `PATCH /api/me` `contextBoard` that updates board rows without recounting runs), touch controls for iPhone/iPad, Arcade menu theme, version badge and changelog in Credits.
- KV read pattern: use `kvJson()` (`cacheTtl: 30`, Cloudflare KV minimum) for hot keys (`lb:`, `stats:*`, `user:*`) so leaderboard/stats reads are not stale for the default 60s+ edge-cache window. Auto-upload of finished runs (`timeSec >= 15`, `Number.isFinite(me.time)`) runs in both Classic and Kids; Kids keys are `lb:<course>:kids`, Classic `lb:<course>:fwd|rev`.
- Community counters (`stats:community`, public via `GET /api/community`, plus `community` field in `GET /api/stats` and `GET /api/leaderboard`): counts **registered non-guest accounts** (`registeredUsers`) separately from **guest profiles** (`guestUsers`), and **unique people who drove** (`driversCount` / `registeredDrivers`) via `POST /api/drive` (client reports once per user per tab session on `rally.ui.show('hud')`, so quitting before the finish still counts, and repeat pings cost zero KV writes once `stats:user.hasDriven` is set) plus finished `submitRun`s. Stored idempotently as `userKinds`/`driverIds` maps (auto-reconciled from KV `user:id:` + `stats:user:` + `lb:` lists at most once per 24h or when uninitialized); shown in `#wrCommunityStrip` on every leaderboard tab and in the 6-card Statistik tab. Tested by `tools/check_community_stats.py` in the gate.
- Spoken co-driver: recorded English voice samples by default (even on German/other browser locales and with non-English menu languages; `voiceMode: 'original'`), optional system TTS in `de`, `fr`, `it`, `es` (or English TTS override) via explicit `voiceMode: 'tts'` / language modal selector, selectable voice per language, 3 delivery styles and radio FX toggle.

## Tech stack

- Three.js engine (embedded revision in `src/vendor/threeCore.ts`), TypeScript, Vite.
- Cloudflare Workers + Static Assets + Workers KV (`src/worker/index.ts`, `wrangler.jsonc`, Worker name `scandinavian-flick`).
- Python + Playwright for browser E2E tests and release verification.

## Live domains

All three point to Worker `scandinavian-flick`:

- `https://worldrace.danieljordan.de`
- `https://c9n.app`
- `https://www.c9n.app`

Passkeys (`rpID`) are domain-specific – a passkey registered on one domain only works on that domain.

## Important rules (read before editing)

1. **Never import classes from npm `three` into engine rendering.** The engine uses its own embedded Three revision. Use constructors from `window.__engine` (`ctx.Ae`, `ctx.Vr`, `ctx.Sc`, `ctx.Ci`, `ctx.Xe`, `ctx.qs`, `ctx.Jo`, `ctx.In`, `ctx.vi`, `ctx.Pe`, `ctx._t`) or from existing scene objects. Plain `BufferGeometry` from `ctx.Ci` with `position`/`normal`/`color` attributes (like `PB.build()` in `src/world/customStages.ts`) is the proven safe pattern.
2. **SemVer is mandatory and synchronized.** Never edit only `package.json` or only `src/data/version.json`. Use `tools/bump_version.mjs` (or `npm run version:patch|minor|major -- "Änderung A" ...`). It updates both files and prepends a dated `history` entry. `vite.config.ts` injects `version.json` into `index.html` (`__APP_VERSION__` meta and boot text).
3. **Commit / release flow:** create new SemVer + history entry from commit changes first → run the full test suite against that versioned build → push version commit and deploy **only if all tests pass**.
4. **Never commit secrets.** Cloudflare credentials belong only in GitHub Secrets (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) or local env vars, never in tracked files, logs or commits.
5. **`fresh` hash parameter is regression-test mode.** Features that intentionally differ from the original reference (extra forest landmarks, Arcade menu CSS, preseeded mobile settings) are gated off when URL hash has `fresh` so `tools/compare_all.py` can compare against the original. Do not remove those guards.
6. **Original physics stay untouched on original routes.** Extra scenery on `forest`/`snow` must be visual-only (no `extraSolids`, no `stage.solids` wrapper). Verify with `python3 tools/compare_all.py --suite physics --no-build` when changing physics-adjacent code.
7. **WebAudio on iOS needs gesture unlock and non-OGG fallback.** AudioContext resume must happen inside user gestures (touchstart/touchend/pointerdown/click). OGG decode failures fall back to `.m4a` files in `public/assets/audio/`. Never call `audio.init()` without the deduplication wrapper in `src/ui/soundPack.ts`.
8. **Voice mode & speech overlap rule (`src/ui/i18nVoice.ts`):** Menu language `lang` (`en` default — never auto-switched to German from `navigator.language`) is separate from `voiceMode` (`'original'` default vs `'tts'`, stored in `localStorage` `wr.lang` and `wr.voiceMode`). `useOriginalVoice()` is true when `voiceMode === 'original'` (and no English TTS voice override on `lang === 'en'`): then `audio.say` uses the native `Ju` recorded English sample bank even with German/French/etc. menus, and the inner `audio.voice.say` guard lets `Ju` through. Only when `useOriginalVoice()` is false (explicit `voiceMode === 'tts'`) is `Ju` blocked and `speechSynthesis` used for `lang` – never let both run at once. `stopAllTts()` runs on `setLang`, `setVoiceMode`, non-`hud` screens, `document.hidden`, `pagehide` and `beforeunload` so no TTS speaks in background tabs or outlives the page. Tests must set `localStorage['wr.silentTts'] = '1'` (checked via `isSilentTtsTest()`, sets `u.volume = 0`) and `--mute-audio` so headless runs never speak audibly over the Mac's speakers or leave orphaned `SpeechSynthesisServerXPC` speech behind.
10. **Shader / geometry gotchas learned in 1.12.0:** (a) The fog engine (`C.dn`) already declares `uniform float uTime` in fragment shaders – never redeclare `uTime` in a fragment shader (causes link failure / unlinked program), just bind `sh.uniforms.uTime = C.Ge.uTime` and use it. (b) Water / ground custom discs: ensure triangle winding has upward normal `ny = (b.z-a.z)*(c.x-a.x) - (b.x-a.x)*(c.z-a.z) >= 0` (otherwise `FrontSide` culls the disc and you look straight through to snow/ground) and keep `side: C.Mi` as safety. (c) Flat-colored per-triangle shore rings must use ONE shared color per ring strip (both triangles of a quad), never alternate strip colors per triangle (creates sawtooth zigzags). (d) Exact tree positions for placement exclusion come from `stage.trees.data` (`Float32Array`, stride 5: `[x, y, z, scale, yaw]`, count `stage.trees.n`) – scene `InstancedMesh` obstacle scraping is unreliable. (e) Screenshots for pure pixel diffs: call `document.getElementById('view').toDataURL('image/png')` synchronously right after `rally.g.frame(1/60, true)` in the same `evaluate` – Playwright screenshots include HTML HUD digits/prompts that corrupt diffs.
11. **Deterministic camera & quality in browser tests:** To render from a specific scenic camera, wrap `rally.theatre.cams.update` (call original first, THEN set `cams.camera.position`/`lookAt`/`updateMatrixWorld`) – never substitute the camera inside `renderer.render` (terrain LOD, shadows and mirrors are computed earlier in `Se()` via `Pt.update` and would mismatch) and do not rely on setting `world.update` alone (camera rig may overwrite position before render). Use `setExternalCam(null)` for normal frames. For quality switches use official `rally.flow.handle({ type: 'setting', key: 'quality', value: qname, settings: { ...rally.store.settings(), quality: qname } })` and wait real `requestAnimationFrame` ticks (mutating `quality.name` directly skips post/theatre quality changes; `g20.update` runs in world update, so verify `stats().reflectionQuality` matches). To drive car along road in tests, use `rally.drive({ course, s: meters })` (uses `jump`, clears hold/countdown) then `r.g.drive.auto = true` + `rally.step(1, { paint: 'none' })` (same recipe as `testApi.toFinish`); `v.reset` alone during intro leaves car held at countdown.
9. **Fixed overlays on mobile Safari:** position full-screen overlays with `left:0; right:0; top: var(--wr-vt, 0px); height: var(--wr-vh, 100dvh)` (both tracked from `visualViewport` in `src/main.ts` so overlays follow keyboard shifts; never plain `inset:0` with a shrunk `--wr-vh`), keep opaque backgrounds on AuthGate/ModeChooser/KidsMenu/KidsResult so underlying menus/3D never bleed through, use safe centering (`margin: auto` on flex item with `flex-start` alignment), keep inputs at `font-size: 16px` minimum to prevent iOS focus zoom, and keep touch buttons ≥ 40 px high / ≥ 40 px wide. Login modal (`#wrModalRoot`, `z-index: 148`) must stay above Kids menu (`115`), Mode Chooser (`120`), Auth Gate (`126`) and Language modal (`135`).

## Directory map

- `src/bootstrap.ts` – engine boot, asset loading, game loop, renderer sizing, audio boot trigger.
- `src/runtime/engineRuntime.ts` – initializes engine modules in original order into shared `ctx`.
- `src/physics/`, `src/cars/` – vehicle physics and damage/fault model (`damageMode: 'hybrid'` guards in `src/cars/carCatalog.ts` `wu`).
- `src/tracks/` – course layouts, terrain and stage builder.
- `src/world/` – stage world, atmosphere, sky/vegetation, custom scenery (`customStages.ts`: Bavaria, Sri Lanka, Forest variety).
- `src/ui/` – World Race extensions:
  - `authGate.ts` – Login/Register first screen at startup (`window.__wrAuthGate`; skipped for `#drive=` and `fresh`).
  - `kidsMode.ts` – Mode Chooser + Kids menu + Kids helpers.
  - `kidsGraphics.ts` – **Comic-Cel-Look** (4 anti-aliased log-luminance bands via `onBeforeCompile` + `fwidth`, cool shadow tint, rim highlight, punchy saturation) plus item boxes, coins, turbo, clouds, rainbow gates. The `Comic-Look` toggle (`#kmToggleGfx` / `__wrKidsGfx.enable|disable`) switches **only the style** (`applyStyle`/`clearStyle`); props and coin counts stay intact (`isApplied` = props built, `isStyleApplied` = cel style active). Coins are big chunky gold discs (radius 1.05 m, thickness 0.36 m, vertex-colored dark rim + bright inner face, warm gold emissive `0xffb400` at 0.3, staggered spin phase) in flowing 6-coin lines every 65 m at height road+1.25 m (~610 coins per 6.7 km stage); `check_kids.py` asserts `coinsTotal >= 450` and `nearCoins >= 14` within 120 m (`kids_big_coin_lines_visible_near_car`). `apply` sets `applied = true` only after props actually build so early calls before textures load retry cleanly. Tested by a pixel-diff A/B check in `tools/check_kids.py` (≥ 15% pixels diff > 40).
  - `touchControls.ts` – multi-touch steering/gas/brake, measured non-overlapping clusters, manual `+`/`−` buttons, repair, restart, gearbox toggle, fullscreen, VisualViewport anchoring.
  - `cloudSocial.ts` – auth API wrapper, account/leaderboard modals (`window.__wrCloud`), start social card.
  - `i18nVoice.ts` – language selection, UI dictionary, TTS voice selection/style/radio queue (`window.__wrLang`).
  - `soundPack.ts` – audio gesture unlock, radio chain, speed wind, waterfall roar, PTT clicks (`window.__wrSound`).
  - `arcadeTheme.ts` – Russo One local font (files in `public/fonts/`) and Arcade menu skin.
  - `chromeAndOverlays.ts` – native credits, version history and version line.

## Sitemap and navigation rules (World Race shell)

All screens and transitions are exposed at runtime via `window.__wrSitemap()` (and `__wrKids.sitemap()`): `{ current, nodes, links, kidsActive }`.

Top-of-stack overlay priority: Account/Board modal `#wrModalRoot` (z 148) → AuthGate `#wrAuthGate` (z 126) → ModeChooser `#wrModeChooser` (z 120) → KidsMenu `#wrKidsMenu` (z 115) → KidsResult `#wrKidsResult` (z 112) → Classic floating `#wrTrophyCard` (z 111, non-blocking). Toast/Update banner `#wrUpdateBanner` (z 146).

Allowed navigation edges:

- Boot → `auth` (unless `#drive=` or `fresh`) → `chooser` (or Kids menu if logging out/continuing during a Kids pause). Both `auth` (`#wrAuthBoardBtn`, localized footer button) and `chooser` (`#mcBoardBtn` in the account strip) open `boardModal` (`#wrModalRoot`, z 148) **on top** of the overlay without closing it; closing the modal returns to `auth` / `chooser`.
- `chooser`: `World Race spielen` (`#mcPickClassic`) → `setMode('classic')` (`kids.active=false`) → native `menu` (Einzelrennen, Rallye-Wochenende, Garage, Einstellungen, Steuerung). `Kids-Modus starten` (`#mcPickKids`) → `setMode('kids')` → `kidsMenu`.
- `kidsMenu` → level card → `hud` Kids (`startKidsLevel`, `kids.inRun=true`); `Modus wechseln` → `chooser`; `Konto` → `accountModal`; `Abmelden` (`#kmLogoutBtn`) → `logoutToGate()` → `auth`.
- Kids `hud`: native `pause` is intercepted and opens `kidsMenu` as Kids pause (`#kmCloseMenuBtn` resumes). Any native Classic menu screen (`menu`, `select`, `garage`, `weekend`, `service`, `standings`, `podium`, `settings`, `controls`) is blocked while `kids.active` and routed to `kidsMenu` – Kids mode never drops into Classic `Einzelrennen` (`select`).
- Kids `results` (`#wrKidsResult`): `Nochmal fahren` (`#krAgain`) → same Kids level; `Anderes Level wählen` (`#krOther`) → `kidsMenu` **without native `leave`/`select`**; `Spielart wählen` (`#krClassic`) → `chooser` with `#mcBackKids` returning to `kidsMenu` (no direct jump to Classic); explicit `#mcPickClassic` → `setMode('classic')`. `syncKidsVisibility` re-syncs `kids.menuOpen`/`kids.chooserOpen` from DOM `.on` classes so state never drifts from visible overlays. Also close native `rally.credits` when resetting/switching screens (`.rlyCredits` z-index 150 overlays everything else).
- Native Classic flow: `title` → `menu` → `select`/`weekend`/`garage`/`settings`/`controls` → `briefing` → `hud` → `results` → `select` (single) or `standings`/`service`/`podium` (weekend); `pause` → `resume` or `Abandon stage` (`leave` → `results` retired or `select`).
- Auth/Passkey rules: `passkeyRegister(..., attach=true)` attaches a passkey to the logged-in account (same `uid`, keeps stats/leaderboard userId; `excludeCredentials` set, `authenticatorAttachment` unrestricted so Face ID, Touch ID and Windows Hello work). `passkeyLogin(..., usePrewarm=true)` consumes options pre-fetched by `prewarmLoginOptions()` so `startAuthentication` runs immediately in the click handler (prevents iOS/Safari `NotAllowedError` after async fetch). Overlays shield keyboard events (`keydown` bubble stopPropagation on overlay root + capture guard for targets outside overlay) so native menu keyboard navigation never fires underneath.

## Local development and tests

Local background servers may already exist on ports `5173` (Vite dev with `/api` proxy to `8788`), `8788` (Wrangler local dev) and `8471` (original reference build).

```bash
npm ci
npm run build            # tsc --noEmit && vite build (output in dist/)
python3 tools/check_screens_all.py http://127.0.0.1:5173/
python3 tools/check_release_stability.py http://127.0.0.1:8791/   # needs Wrangler serving fresh dist
python3 tools/check_version.py http://127.0.0.1:8788
python3 tools/check_kids.py --base http://127.0.0.1:8788
python3 tools/check_languages.py --base http://127.0.0.1:8788
python3 tools/check_cloud_touch.py --base http://127.0.0.1:8788
python3 tools/compare_all.py --suite physics,crashes,keyboard,scene --no-build   # needs reference/original locally
```

Browser test rules:

- Always launch Chrome with `--disable-quic` and `--use-angle=metal` and `channel='chrome'` so tests use the installed Google Chrome and avoid QUIC errors on 70+ MB model downloads.
- Use Playwright's `channel='chrome'`, not bundled Chromium revision downloads.

## Pre-deploy release gate and CI

`tools/release_gate.py` is the single source of truth for pre-deploy checks. It builds, starts an **isolated Wrangler with a temporary local KV** (never touches production KV), and runs in order:

1. Version consistency and Credits version history (`tools/check_version.py`).
2. Release stability, cache headers and real HTTP/Cache-API reuse, OGG→`.m4a` fallback, touch audio unlock, 3× reload stability, Hybrid damage limits, repair/restart/manual-shift buttons, first-screen registration → Kids login persistence and German TTS non-overlap (`tools/check_release_stability.py`).
3. Screen audit on **8 device profiles** (iPhone portrait/landscape with and without simulated Safari bars, iPad portrait/landscape, two desktop sizes) with zero overlaps/overflow and real-click modal stacking checks (`tools/check_screens_all.py`).
4. Kids mode (`tools/check_kids.py`), Languages/TTS (`tools/check_languages.py`), Cloud/Passkey/password/touch (`tools/check_cloud_touch.py`), leaderboard persistence & Top-10 trophy (`tools/check_leaderboard_trophy.py`), community registered/driven/guest counters (`tools/check_community_stats.py`), environment/atmosphere/speed feel (`tools/check_atmosphere_speed.py`).
   Additional step suites in `tail_suites` (21 steps total = build + 20 test steps when `reference/original` exists): Col de Sarvaz Graphics 2.0 (`tools/check_sarvaz_graphics.py`), Sri Lanka tuk-tuk/bus material style (`tools/check_vehicle_style.py`), Kids car picker (`tools/check_kids_car_picker.py`), German radio co-driver samples (`tools/check_de_radio_voice.py`) 3-biome Graphics 2.0 (`tools/check_biome_graphics20.py`) and biome ambient soundscape (`tools/check_ambient_sound.py`) alongside navigation/passkey, asset retry, offline PWA and WebKit boot.
5. Reference comparison (`physics,crashes,keyboard,scene`) automatically only when `reference/original` exists locally (skipped on CI runner where `reference/` is gitignored).

Run locally:

```bash
PYTHON_BIN=python3 python3 tools/release_gate.py
```

### GitHub Actions workflow

`.github/workflows/worldrace-release.yml` runs on the repository's self-hosted **Mac mini runner** (`runs-on: [self-hosted, macOS, worldrace-mac]`, never GitHub-hosted runners).

Order of execution:

1. Prepares SemVer bump and history from commits since the previous `chore(release):` commit via `tools/ci_release_prepare.mjs` (commit created locally, **not pushed yet**).
2. Runs `tools/release_gate.py` on the versioned build.
3. If **any** test fails: uploads logs/screenshots as an artifact and stops. **No push and no deployment.**
4. If **all** tests pass and bump is not `none`: pushes `chore(release): vX.Y.Z [skip ci]` commit and tag `vX.Y.Z` to `main` and deploys via `npx wrangler deploy` using GitHub Secrets.
5. Runs `tools/check_live_smoke.py` against all three live domains (non-destructive, creates no accounts and writes no KV data).

Manual trigger in GitHub UI: **Actions → World Race – Version, alle Tests & Cloudflare Deploy → Run workflow**, with inputs `bump` (`patch`/`minor`/`major`/`none`) and `deploy` (`true`/`false`).

Secrets configured on the repo (`dajor/worldrace`):

- `CLOUDFLARE_API_TOKEN` (Workers Scripts Edit)
- `CLOUDFLARE_ACCOUNT_ID` (`76316cf316787933908ca5a255d2069e`)

## Caching

- `public/_headers`: HTML `max-age=0, must-revalidate`, hashed JS/CSS bundles `immutable` (1 year), models/textures/audio/kids images 7 days with `stale-while-revalidate`, fonts 30 days.
- Offline support: all 83 manifest files (~67.8 MB, models+audio+textures) are cached **cache-first** (byte-length verified against `rally-files.json`) in Cache Storage `worldrace-assets-v1`; corrupt entries are deleted and refetched. Old non-manifest keys are pruned on load. Network fetches for cache misses run with 4 parallel workers and **5 retries with backoff (400/1200/2500/5000 ms), 45 s per-attempt timeout and byte-length verification** – never reduce this to un-retried `fetch()`, Safari aborts single requests with `TypeError: Load failed` and that broke boot with `start: Load failed`.
- `public/sw.js` (Service Worker registered in `src/main.ts`, skipped for `fresh` hash and Vite port 5173) handles HTML navigations network-first with 8s timeout and offline fallback to cached `/` in `worldrace-shell-v1`, caches hashed JS/CSS bundles, fonts, `/kids/` images and `.m4a` fallback audio cache-first, and never intercepts `/api/*` or Range requests. Client posts `worldrace-precache` URLs so the hashed bundle is cached after first visit. Covered before deploy by `tools/check_offline_pwa.py` (offline reload + Kids drive) and `tools/check_webkit_boot.py` (WebKit/Safari engine boot + simulated drops; requires `python3 -m playwright install webkit`).
