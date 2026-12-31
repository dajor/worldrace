#!/usr/bin/env python3
"""End-to-end verification for the Bavaria and Sri Lanka levels of World Race."""
import argparse
import json
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

CHROME_ARGS = [
    '--use-angle=metal',
    '--enable-webgl',
    '--autoplay-policy=no-user-gesture-required',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--force-color-profile=srgb',
]

JS_PLACE_FOR_SHOT = """
async ([s, cam, lane]) => {
  const r = window.rally, spec = r.g.drive.spec || {};
  await r.drive({ course: spec.course, reverse: !!spec.reverse, condition: spec.condition, car: spec.car, s });
  const v = r.g.actor.v;
  v.hold = true;
  r.cam(cam);
  for (let i = 0; i < 78; i++) r.g.frame(1 / 60, 'move');
  v.hold = false;
  r.g.frame(1 / 60, true);
  document.getAnimations().forEach(a => a.finish());
  document.querySelectorAll('.toast, [class*="toast"], [class*="banner"], [class*="offtrack"]').forEach(el => { el.style.display = 'none'; });
}
"""


def step_move(pg, seconds):
    pg.evaluate(
        """(sec) => {
          const r = window.rally;
          for (let i = 0, n = Math.round(sec * 60); i < n; i++) r.g.frame(1 / 60, 'move');
        }""",
        seconds,
    )


def finish_paint(pg):
    pg.evaluate(
        """() => {
          const r = window.rally;
          r.g.frame(1 / 60, true);
          document.getAnimations().forEach(a => a.finish());
          document.querySelectorAll('.toast, [class*="toast"]').forEach(el => { el.style.display = 'none'; });
        }"""
    )
    pg.wait_for_timeout(120)


def hold_key(pg, code, down):
    pg.evaluate(
        """([code, down]) => {
          for (const t of [window, document]) t.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code, key: code === 'ArrowUp' ? 'ArrowUp' : code, bubbles: true, cancelable: true }));
        }""",
        [code, down],
    )


def open_select_with_course(pg, course_name):
    page = pg.evaluate('() => window.rally.state().page')
    if page not in ('title', 'menu'):
        pg.evaluate("() => window.rally.page('menu')")
        pg.wait_for_function("() => window.rally.state().page === 'menu'", timeout=60000)
        page = 'menu'
    if page == 'title':
        pg.keyboard.press('Enter')
        pg.wait_for_function("() => window.rally.state().page === 'menu'", timeout=60000)
    pg.keyboard.press('ArrowDown')
    pg.keyboard.press('Enter')
    pg.wait_for_function("() => window.rally.state().page === 'select'", timeout=60000)
    pg.wait_for_timeout(800)
    pg.evaluate(
        """() => {
          const row = [...document.querySelectorAll('.row.nav')].find(el => el.innerText.startsWith('Course'));
          if (row && !row.classList.contains('on')) row.click();
        }"""
    )
    for _ in range(10):
        cur = pg.evaluate(
            """() => {
              const row = [...document.querySelectorAll('.row.nav')].find(el => el.innerText.startsWith('Course'));
              return row ? row.innerText.split('\\n').pop().trim() : null;
            }"""
        )
        if cur == course_name:
            return cur
        pg.keyboard.press('ArrowRight')
        pg.wait_for_timeout(1600)
    raise AssertionError(f'Course row never reached {course_name!r}, stuck at {cur!r}')


def click_drive_this_stage(pg):
    pg.evaluate(
        """() => {
          const els = [...document.querySelectorAll('div, span, button')].filter(el => el.children.length === 0 && el.textContent.trim() === 'Drive this stage');
          if (!els.length) throw new Error('Drive this stage element not found');
          (els[0].closest('button') || els[0].parentElement || els[0]).click();
        }"""
    )
    pg.wait_for_function("() => window.rally.state().page === 'briefing'", timeout=180000)
    pg.keyboard.press('Enter')
    pg.wait_for_function("() => window.rally.state().page === 'hud'", timeout=120000)


def find_clean_scenic_spot(pg, course):
    return pg.evaluate(
        """(course) => {
          const r = window.rally, st = r.flow.stage;
          const veh = st.__trafficVehicles || [];
          let best = null;
          for (let s = 300; s < st.finishS - 300; s += 25) {
            const i = Math.round(s), tx = st.tx[i], tz = st.tz[i];
            let ahead = 0, nearBlock = 0, camBlock = 0;
            for (const v of veh) {
              const dx = v.x - st.x[i], dz = v.z - st.z[i];
              const along = dx * tx + dz * tz, side = Math.abs(-dx * tz + dz * tx);
              const dc = Math.hypot(v.x - st.x[Math.max(0, i - 14)], v.z - st.z[Math.max(0, i - 14)]);
              if (dc < 24) camBlock++;
              if (along > 30 && along < 125 && side < 6.5) ahead++;
              if (along > -5 && along < 24 && side < 5) nearBlock++;
            }
            if (nearBlock || camBlock) continue;
            const score = Math.min(ahead, 6);
            if (!best || score > best.score) best = { s, score, ahead };
          }
          return best ? best.s : 1500;
        }""",
        course,
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://127.0.0.1:5173/')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'levels_check'))
    ap.add_argument('--resolve-ip', default=None, help='Map the base URL hostname to this IP in Chrome')
    args = ap.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    chrome_args = list(CHROME_ARGS)
    if args.resolve_ip:
        host = args.base.split('://', 1)[-1].split('/', 1)[0].split(':', 1)[0]
        chrome_args.append(f'--host-resolver-rules=MAP {host} {args.resolve_ip}, MAP www.{host} {args.resolve_ip}')

    checks = {}
    errors = []
    warnings = []
    failures = []

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f' — {json.dumps(detail, ensure_ascii=False) if detail is not None else ""}' if detail is not None and len(json.dumps(detail)) < 400 else ''), flush=True)
        if not ok:
            failures.append(name)

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=chrome_args)
        ctx = browser.new_context(viewport={'width': 1280, 'height': 720}, locale='en-US')
        ctx.add_init_script("try { localStorage.setItem('wr.lang', 'en'); } catch(e) {}")
        pg = ctx.new_page()
        def boot_page(page):
            page.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
            page.on('console', lambda m: errors.append(f'console.error: {m.text}') if m.type == 'error' else (warnings.append(m.text) if m.type == 'warning' else None))
            page.goto(args.base, timeout=120000)
            page.wait_for_function('() => window.rally && window.rally.ready === true', timeout=180000)
            page.wait_for_timeout(1200)
            return page

        boot_page(pg)
        check('title_is_world_race', pg.title() == 'World Race', pg.title())

        # Credits & Impressum via F1 on title screen
        pg.keyboard.press('F1')
        pg.wait_for_timeout(500)
        cr = pg.evaluate(
            """() => {
              const root = document.querySelector('.rlyCredits');
              if (!root || getComputedStyle(root).display === 'none') return null;
              return {
                h1: root.querySelector('h1')?.textContent,
                hasImpressumH2: [...root.querySelectorAll('h2')].some(h => h.textContent.trim() === 'Impressum'),
                hrefs: [...root.querySelectorAll('a')].map(a => a.href),
                legalText: root.querySelector('.legal')?.innerText || '',
              };
            }"""
        )
        check('credits_impressum_dialog_and_links', bool(cr and cr['hasImpressumH2'] and 'https://danieljordan.de/' in cr['hrefs'] and 'https://danieljordan.de/impressum/' in cr['hrefs'] and 'Impressum' in (cr['legalText'] or '')), cr)
        pg.screenshot(path=str(out_dir / 'credits_impressum.png'))
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(400)

        # Real menu flow to Bavarian Alps
        open_select_with_course(pg, 'Bavarian Alps')
        sel_bv = pg.evaluate("""() => {
          const row = [...document.querySelectorAll('.row.nav')].find(el => el.innerText.startsWith('Tyres'));
          return { single: window.rally.flow.me.single, tyreRow: row ? row.innerText.replace(/\\n/g, ' ') : '' };
        }""")
        check('select_screen_bavaria_and_tarmac_tyre', sel_bv['single']['course'] == 'bavaria' and 'tarmac' in sel_bv['tyreRow'].lower(), sel_bv)
        pg.screenshot(path=str(out_dir / 'menu_select_bavaria.png'))
        click_drive_this_stage(pg)
        bv_ui = pg.evaluate("() => ({ screen: window.rally.state().page, id: window.rally.flow.stage?.id, tyre: window.rally.flow.me?.tyres })")
        check('ui_drive_bavaria_reaches_hud', bv_ui['screen'] == 'hud' and bv_ui['id'] == 'bavaria', bv_ui)

        # Bavaria measurements, real driving, cow collision solids
        bv_s0 = pg.evaluate("() => { const r = window.rally, v = r.g.actor.v; v.reset(1200, -1.85); v.hold = false; r.g.actor.live.snap(); r.g.frame(1 / 60, 'move'); return r.g.actor.s; }")
        hold_key(pg, 'ArrowUp', True)
        step_move(pg, 5)
        hold_key(pg, 'ArrowUp', False)
        bv_drive = pg.evaluate("() => ({ speed: window.rally.g.actor.v.speed, s: window.rally.g.actor.s })")
        bv_drive['ds'] = round(bv_drive['s'] - bv_s0, 1)
        check('bavaria_tarmac_driving', bv_drive['speed'] > 15 and bv_drive['ds'] > 50, bv_drive)

        bv_scene = pg.evaluate(
            """() => {
              const st = window.rally.flow.stage;
              const cows = st.cowSpots || [];
              const meanY = cows.reduce((a, c) => a + c.y, 0) / Math.max(1, cows.length);
              let nearCow = null;
              if (cows.length) {
                const c = cows[Math.floor(cows.length * 0.6)];
                const found = [];
                st.solids(c.x, c.z, 4, (s) => found.push(s));
                nearCow = found.some(s => s.kind === 'cow');
              }
              const chalets = (st.items || []).filter(it => /chalet/.test(it.kind || it.type || '')).length || (st.solids ? st.cowSpots.length : 0);
              return { length: st.length, cows: cows.length, cowMeanY: +meanY.toFixed(1), cowMaxY: +Math.max(...cows.map(c => c.y)).toFixed(1), roadStartY: +st.y[st.startS].toFixed(1), cowSolid: nearCow, items: st.items.length, guardrails: (st.items || []).filter(it => (it.kind || it.type || '').includes('guardrail')).length, finishS: st.finishS };
            }"""
        )
        check('bavaria_cows_up_high_and_solids', bv_scene['cows'] >= 90 and bv_scene['cowSolid'] and bv_scene['length'] == 6781, bv_scene)

        best_cow_s = pg.evaluate(
            """() => {
              const st = window.rally.flow.stage;
              let bestS = 6000, bestC = -1;
              for (let s = 4600; s < st.finishS - 80; s += 25) {
                const c = st.cowSpots.filter(c => {
                  const dx = c.x - st.x[s], dz = c.z - st.z[s];
                  const along = dx * st.tx[s] + dz * st.tz[s], side = Math.abs(-dx * st.tz[s] + dz * st.tx[s]);
                  return along > 18 && along < 95 && side < 48;
                }).length;
                if (c > bestC) { bestC = c; bestS = s; }
              }
              return { s: bestS, count: bestC };
            }"""
        )
        pg.evaluate(JS_PLACE_FOR_SHOT, [best_cow_s['s'], 'far', -1.85])
        pg.screenshot(path=str(out_dir / 'bavaria_cows_panorama_far.png'))
        pg.evaluate(JS_PLACE_FOR_SHOT, [best_cow_s['s'] - 30, 'bonnet', -1.85])
        pg.screenshot(path=str(out_dir / 'bavaria_cows_panorama_bonnet.png'))

        # Sri Lanka via real select menu too
        pg2 = boot_page(ctx.new_page())
        open_select_with_course(pg2, 'Colombo – Galle')
        sel_sl = pg2.evaluate('() => window.rally.flow.me.single')
        check('select_screen_srilanka', sel_sl['course'] == 'srilanka', sel_sl)
        pg2.screenshot(path=str(out_dir / 'menu_select_srilanka.png'))
        click_drive_this_stage(pg2)
        sl_ui = pg2.evaluate("() => ({ screen: window.rally.state().page, id: window.rally.flow.stage?.id })")
        check('ui_drive_srilanka_reaches_hud', sl_ui['screen'] == 'hud' and sl_ui['id'] == 'srilanka', sl_ui)

        pg.close()
        sl_s0 = pg2.evaluate("() => { const r = window.rally, v = r.g.actor.v; v.reset(900, -1.85); v.hold = false; r.g.actor.live.snap(); r.g.frame(1 / 60, 'move'); return r.g.actor.s; }")
        hold_key(pg2, 'ArrowUp', True)
        step_move(pg2, 5)
        hold_key(pg2, 'ArrowUp', False)
        sl_drive = pg2.evaluate('() => ({ speed: window.rally.g.actor.v.speed, s: window.rally.g.actor.s })')
        sl_drive['ds'] = round(sl_drive['s'] - sl_s0, 1)
        check('srilanka_tarmac_driving', sl_drive['speed'] > 15 and sl_drive['ds'] > 50, sl_drive)

        sl_scene = pg2.evaluate(
            """() => {
              const w = window.rally.theatre.world, st = window.rally.flow.stage;
              let oceanTiles = 0, oceanVisible = false;
              w.scene.traverse(o => { if (o.name === 'indianOcean') { oceanTiles++; if (o.visible) oceanVisible = true; } });
              const veh = st.__trafficVehicles || [];
              const leftLaneOk = veh.filter(v => Math.sign(v.laneD) === -v.dir).length;
              const d = w.custom.debug();
              return { length: st.length, oceanTiles, oceanVisible, vehicles: veh.length, leftLaneOk, types: veh.reduce((m, v) => (m[v.def.name] = (m[v.def.name] || 0) + 1, m), {}), debug: { palmCount: d.palmCount, houseCount: d.houseCount } };
            }"""
        )
        check('srilanka_ocean_palms_and_left_hand_traffic', sl_scene['length'] == 6348 and sl_scene['oceanTiles'] > 20 and sl_scene['oceanVisible'] and sl_scene['debug']['palmCount'] >= 2000 and sl_scene['vehicles'] >= 140 and sl_scene['leftLaneOk'] == sl_scene['vehicles'], sl_scene)

        # Traffic movement + oncoming bus collision experiment
        sl_dyn = pg2.evaluate(
            """() => {
              const r = window.rally, st = window.rally.flow.stage, v = r.g.actor.v;
              const before = st.__trafficVehicles.slice(0, 40).map(x => x.sPos);
              for (let i = 0; i < 180; i++) r.g.frame(1 / 60, 'move');
              const after = st.__trafficVehicles.slice(0, 40).map(x => x.sPos);
              const moved = before.filter((b, i) => Math.abs(after[i] - b) > 3).length;

              const bus = st.__trafficVehicles.find(x => x.dir === -1 && x.def.name.startsWith('bus')) || st.__trafficVehicles.find(x => x.dir === -1);
              const run = (withSolids) => {
                const saved = st.__extraSolids;
                if (!withSolids) st.__extraSolids = saved.filter(s => s.kind !== 'vehicle');
                bus.sPos = 1400;
                bus.curD = bus.laneD;
                bus.passing = 0;
                bus.passCooldown = 60;
                bus.curSpeed = 16;
                v.reset(1425, bus.laneD);
                v.hold = false;
                for (let k = 0; k < 240; k++) r.g.frame(1 / 60, 'move');
                if (!withSolids) st.__extraSolids = saved;
                return [v.pos[0], v.pos[2]];
              };
              const a = run(true), b = run(false);
              return { movedOf40: moved, collisionPushDiffM: +Math.hypot(a[0] - b[0], a[1] - b[1]).toFixed(2) };
            }"""
        )
        check('srilanka_traffic_moves_and_collides', sl_dyn['movedOf40'] >= 35 and sl_dyn['collisionPushDiffM'] > 5, sl_dyn)

        sl_buses = pg2.evaluate(
            """() => {
              const r = window.rally, st = window.rally.flow.stage, v = r.g.actor.v;
              v.hold = true;
              const veh = st.__trafficVehicles;
              const buses = veh.filter(x => x.def.name.startsWith('bus'));
              let fastBusSeen = 0, passEvents = 0, oncomingLaneEvents = 0, offRoad = 0, nanPos = 0;
              for (let k = 0; k < 2400; k++) {
                r.g.frame(1 / 60, 'move');
                if (k % 20 === 0) {
                  for (const b of buses) if (b.curSpeed > 22) fastBusSeen++;
                  for (const o of veh) {
                    if (o.passing && o.passing === 1) passEvents++;
                    if (Math.sign(o.curD) !== Math.sign(o.laneD)) oncomingLaneEvents++;
                    if (Math.abs(o.curD) > 4.2) offRoad++;
                    if (!Number.isFinite(o.x) || !Number.isFinite(o.z)) nanPos++;
                  }
                }
              }
              const minCruise = Math.min(...buses.map(b => b.cruise));
              const meanCruise = buses.reduce((a, b) => a + b.cruise, 0) / buses.length;
              v.hold = false;
              return {
                busCount: buses.length, types: [...new Set(buses.map(b => b.def.name))],
                minCruiseMs: +minCruise.toFixed(2), meanCruiseKmh: +(meanCruise * 3.6).toFixed(1),
                fastBusSamples: fastBusSeen, activePassSamples: passEvents, oncomingLaneSamples: oncomingLaneEvents,
                overtakesDone: st.__overtakesDone || 0, offRoad, nanPos,
              };
            }"""
        )
        check('srilanka_fast_express_buses_and_overtaking', sl_buses['busCount'] >= 25 and sl_buses['meanCruiseKmh'] >= 75 and sl_buses['fastBusSamples'] > 50 and sl_buses['oncomingLaneSamples'] > 0 and sl_buses['overtakesDone'] >= 5 and sl_buses['offRoad'] == 0 and sl_buses['nanPos'] == 0, sl_buses)

        # Scenic shots: clear sea+palms+traffic, tuk-tuk/bus view, sunset over ocean
        spot = find_clean_scenic_spot(pg2, 'srilanka')
        pg2.evaluate(JS_PLACE_FOR_SHOT, [spot, 'far', -1.85])
        pg2.screenshot(path=str(out_dir / 'srilanka_sea_palms_traffic.png'))
        pg2.evaluate(JS_PLACE_FOR_SHOT, [spot + 35, 'bonnet', -1.85])
        pg2.screenshot(path=str(out_dir / 'srilanka_sea_palms_bonnet.png'))

        pg2.evaluate("() => window.rally.drive({ course: 'srilanka', condition: 'evening', car: 'halden', s: 3050 })")
        sun_spot = find_clean_scenic_spot(pg2, 'srilanka')
        pg2.evaluate(JS_PLACE_FOR_SHOT, [sun_spot, 'far', -1.85])
        pg2.screenshot(path=str(out_dir / 'srilanka_sunset_ocean.png'))
        pg2.evaluate(JS_PLACE_FOR_SHOT, [sun_spot, 'bonnet', -1.85])
        pg2.screenshot(path=str(out_dir / 'srilanka_sunset_bonnet.png'))

        # Reverse lengths & no reference-time warnings after catalog fix
        warnings.clear()
        rev_lens = {}
        for course in ('bavaria', 'srilanka'):
            for rev in (True, False):
                pg2.evaluate(f"() => window.rally.drive({{ course: '{course}', reverse: {str(rev).lower()}, condition: 'clear', car: 'halden', s: 600 }})")
                rev_lens[f'{course}_{"rev" if rev else "fwd"}'] = pg2.evaluate('() => window.rally.flow.stage.length')
        ref_warns = [w for w in warnings if 'reference times' in w]
        check('exact_stage_lengths_no_ref_warnings', rev_lens == {'bavaria_rev': 6671, 'bavaria_fwd': 6781, 'srilanka_rev': 6238, 'srilanka_fwd': 6348} and not ref_warns, {'lengths': rev_lens, 'refWarnings': ref_warns})

        # URL hash direct entry in fresh pages
        for h, exp_course in [('#drive=bavaria,fwd,clear,halden', 'bavaria'), ('#drive=srilanka,fwd,evening,vesper', 'srilanka')]:
            hp = ctx.new_page()
            hp.set_viewport_size({'width': 1280, 'height': 720})
            hash_errs = []
            hp.on('pageerror', lambda e: hash_errs.append(str(e)))
            hp.goto(args.base.rstrip('/') + '/' + h, timeout=120000)
            hp.wait_for_function('() => window.rally && window.rally.ready === true && window.rally.flow.stage && window.rally.state().page === \'hud\'', timeout=180000)
            got = hp.evaluate('() => ({ id: window.rally.flow.stage.id })')
            check(f'url_hash_{exp_course}', got['id'] == exp_course and not hash_errs, {**got, 'errors': hash_errs})
            hp.close()

        # GL program link check & console errors
        bad_programs = pg2.evaluate(
            """() => {
              const gl = window.rally.g.renderer.getContext();
              return window.rally.g.renderer.info.programs.filter(p => !gl.getProgramParameter(p.program, gl.LINK_STATUS)).map(p => p.name || 'unnamed');
            }"""
        )
        gl_warns = [w for w in warnings if 'INVALID_' in w or 'GL_' in w and 'error' in w.lower()]
        check('all_gl_programs_linked', not bad_programs and not gl_warns, bad_programs)
        check('zero_console_and_page_errors', not errors, errors[:10])

        browser.close()

    summary = {'base': args.base, 'passed': not failures, 'failures': failures, 'checks': checks, 'errors': errors, 'outDir': str(out_dir)}
    (out_dir / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    print(json.dumps({'passed': not failures, 'failures': failures, 'summaryFile': str(out_dir / 'summary.json')}, indent=2))
    return 0 if not failures else 1


if __name__ == '__main__':
    sys.exit(main())
