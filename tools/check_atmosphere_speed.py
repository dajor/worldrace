#!/usr/bin/env python3
"""E2E checks for snow scenery, biome atmosphere extras, bird flocks, speed lines and wind audio."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'atmosphere_speed_check'))
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:450]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'])
        ctx = browser.new_context(viewport={'width': 1360, 'height': 800})
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1'); localStorage.removeItem('wr.speedLines');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:220]) if m.type == 'error' and 'status of 401' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrSpeedFeel && window.__wrSound && window.__wrKids", timeout=180000)
        pg.evaluate("""() => {
          if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
          if (document.getElementById('wrModeChooser')?.classList.contains('on')) document.getElementById('mcPickClassic')?.click();
        }""")
        pg.wait_for_timeout(400)

        def unlinked_programs():
            return pg.evaluate("""() => {
              const gl = window.rally.g.renderer.getContext();
              const progs = window.rally.g.renderer.info.programs || [];
              let n = 0;
              for (const pr of progs) if (!gl.getProgramParameter(pr.program, gl.LINK_STATUS)) n++;
              return n;
            }""")

        # 1) Snow scenery: visual-only, rich props, zero extra physics colliders
        pg.evaluate("() => window.rally.drive({ course: 'snow', reverse: false, car: 'vesper' })")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'snow'", timeout=120000)
        pg.wait_for_function("() => !!window.__wrSnowVariety && window.__wrSnowVariety.houseCount > 0", timeout=30000)
        pg.wait_for_timeout(1000)
        pg.evaluate("""() => {
          const r = window.rally, v = r.g.actor.v; v.hold = false;
          r.input.held.add('ArrowUp');
          for (let i = 0; i < 180; i++) r.g.frame(1/60, 'move');
          r.input.held.clear();
        }""")
        snow_info = pg.evaluate("""() => {
          const r = window.rally, st = r.flow.stage, dsM = (st.length || 9000) / (st.n || 4500), s = (st.startS || 60) + 70;
          const v = r.g.actor.v;
          v.reset(s * dsM, 0); v.hold = true; r.input.held.clear();
          for (let i = 0; i < 35; i++) r.g.frame(1/60, 'move');
          return {
            custom: window.rally.theatre.world.custom?.debug?.() || null,
            win: window.__wrSnowVariety || null,
            wrapped: !!st.__extraWrap,
            extraSolids: st.__extraSolids ? st.__extraSolids.length : 0,
          };
        }""")
        pg.wait_for_timeout(400)
        pg.screenshot(path=str(out / 'snow_atmosphere.png'))
        sv = snow_info['win'] or {}
        check('snow_atmosphere_props_present_visual_only_no_colliders',
              sv.get('houseCount', 0) >= 15 and sv.get('poleCount', 0) >= 300 and sv.get('snowmanCount', 0) >= 30 and sv.get('iceCount', 0) >= 60 and sv.get('visualOnly') is True and not snow_info['wrapped'] and snow_info['extraSolids'] == 0,
              snow_info)
        check('snow_custom_shaders_link_cleanly', unlinked_programs() == 0)

        # 2) Bavaria: alpine fences, summit cross and birds
        pg.evaluate("() => { window.rally.g.actor.v.hold = false; window.rally.drive({ course: 'bavaria', reverse: false, car: 'vesper' }); }")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'bavaria'", timeout=120000)
        pg.wait_for_timeout(900)
        bv = pg.evaluate("() => window.rally.theatre.world.custom?.debug?.() || {}")
        check('bavaria_fences_summit_cross_and_birds_present', bv.get('fencePosts', 0) >= 100 and bv.get('summitCross') == 1 and bv.get('birdCount', 0) >= 8, bv)

        # 3) Sri Lanka: prayer flags and birds, screenshot near first flag line
        pg.evaluate("() => window.rally.drive({ course: 'srilanka', reverse: false, car: 'vesper' })")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'srilanka'", timeout=120000)
        pg.wait_for_timeout(1000)
        pg.evaluate("""() => {
          const r = window.rally, v = r.g.actor.v; v.hold = false;
          r.input.held.add('ArrowUp');
          for (let i = 0; i < 180; i++) r.g.frame(1/60, 'move');
          r.input.held.clear();
        }""")
        sl = pg.evaluate("""() => {
          const r = window.rally, st = r.flow.stage, d = r.theatre.world.custom?.debug?.() || {};
          const sIdx = st.startS + (st.finishS - st.startS) * (0.6 / 17), dsM = (st.length || 9000) / (st.n || 4500);
          const v = r.g.actor.v; v.reset((sIdx - 6) * dsM, 0); v.hold = true; r.input.held.clear();
          for (let i = 0; i < 35; i++) r.g.frame(1/60, 'move');
          return d;
        }""")
        pg.wait_for_timeout(400)
        pg.screenshot(path=str(out / 'srilanka_prayer_flags.png'))
        check('srilanka_prayer_flags_and_birds_present', sl.get('flagCount', 0) >= 150 and sl.get('birdCount', 0) >= 8, sl)
        check('all_custom_biome_shaders_link_cleanly', unlinked_programs() == 0)

        # 4) Speed lines off at standstill, strong above ~100 km/h, wind audio gain exceeds old cap 0.26
        pg.evaluate("() => { const v = window.rally.g.actor.v; v.reset(300, 0); v.hold = true; }")
        pg.wait_for_timeout(900)
        low_speed_level = pg.evaluate("() => window.__wrSpeedFeel.level()")
        pg.mouse.click(15, 420)
        pg.wait_for_timeout(400)
        pg.evaluate("""() => {
          const r = window.rally, st = r.flow.stage, v = r.g.actor.v, dsM = (st.length || 9000) / (st.n || 4500);
          v.reset(900, 0); v.hold = false;
          window.__speedHold = setInterval(() => {
            const vv = r.g.actor.v, i = Math.max(0, Math.min(st.n - 2, Math.round((vv.s || 0) / dsM)));
            const ax = st.tx[i], az = st.tz[i], len = Math.hypot(ax, az) || 1;
            vv.vel[0] = (ax / len) * 55; vv.vel[1] = 0; vv.vel[2] = (az / len) * 55;
          }, 50);
        }""")
        pg.wait_for_timeout(1700)
        hi = pg.evaluate("""() => {
          const v = window.rally.g.actor.v, d = window.__wrSound.diag();
          return { level: window.__wrSpeedFeel.level(), opacity: Number(document.getElementById('wrSpeedLines').style.opacity || 0), windGain: d.windGain, audioState: d.state, kmh: v.speed * 3.6 };
        }""")
        pg.screenshot(path=str(out / 'speed_lines_at_speed.png'))
        pg.evaluate("() => { clearInterval(window.__speedHold); window.rally.g.actor.v.hold = true; }")
        check('speed_lines_strong_at_high_speed_off_when_slow', low_speed_level < 0.08 and hi['level'] > 0.4 and hi['opacity'] > 0.2 and hi['kmh'] > 110, {'low': low_speed_level, 'hi': hi})
        check('wind_audio_rises_beyond_old_cap_at_high_speed', hi['windGain'] > 0.26, hi)

        pg.evaluate("() => window.rally.flow.handle({ type: 'command', name: 'pause' })")
        pg.wait_for_timeout(900)
        pause_level = pg.evaluate("() => window.__wrSpeedFeel.level()")
        check('speed_lines_fade_out_on_pause', pause_level < 0.12, {'pauseLevel': pause_level})
        check('atmosphere_speed_zero_page_errors', len(errs) == 0, errs[:6])
        ctx.close()

        # 5) fresh regression hash skips speedFeel and custom snow/forest extras
        ctx_f = browser.new_context(viewport={'width': 1100, 'height': 700})
        pg_f = ctx_f.new_page()
        pg_f.goto(args.base + '/#fresh', wait_until='domcontentloaded')
        pg_f.wait_for_function("() => window.rally && window.rally.ready === true", timeout=180000)
        fresh_flags = pg_f.evaluate("() => ({ speedFeel: !!window.__wrSpeedFeel, snowVariety: !!window.__wrSnowVariety, custom: window.rally.theatre.world && window.rally.theatre.world.custom ? 1 : 0 })")
        check('fresh_hash_skips_speed_lines_and_custom_extras', fresh_flags['speedFeel'] is False and fresh_flags['snowVariety'] is False, fresh_flags)
        ctx_f.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
