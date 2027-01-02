#!/usr/bin/env python3
"""E2E checks for biome ambient soundscape (surf, cowbells, alpine wind, birdsong) with voice ducking & toggles."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'ambient_sound'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:480]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel='chrome', headless=True,
            args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'status of 401' not in m.text and 'beacon' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrSound", timeout=180000)
        pg.evaluate("""async () => {
          if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
          if (document.getElementById('wrModeChooser')?.classList.contains('on')) await window.__wrKids.setMode('classic');
          window.__wrSound.setAmbientEnabled(true);
        }""")
        pg.wait_for_timeout(500)

        for course, wait_ms in [('srilanka', 3600), ('bavaria', 2400), ('forest', 2600)]:
            try:
                pg.evaluate(f"() => window.rally.drive({{ course: '{course}', reverse: false, condition: 'clear', car: 'vesper' }})")
            except Exception as e:
                print('DRIVE ERROR for', course, str(e)[:600], 'page errs:', errs[:5], flush=True)
                raise
            pg.wait_for_function(f"() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === '{course}'", timeout=120000)
            pg.mouse.click(640, 400)
            pg.evaluate("() => { window.__wrSound.unlock(); window.__wrSound.setAmbientEnabled(true); }")
            pg.wait_for_function("() => window.rally.audio && window.rally.audio.ready && window.rally.audio.ctx && window.rally.audio.ctx.state === 'running'", timeout=25000)
            pg.wait_for_timeout(wait_ms)
            d = pg.evaluate("() => window.__wrSound.diag()")
            L = d['ambientLevels']
            common = d['ambientEnabled'] is True and d['ambientCourse'] == course and d['ambientActive'] is True and d['ambientSkippedFresh'] is False
            if course == 'srilanka':
                ok = common and L['surfDeep'] > 0.07 and L['breeze'] > 0.03 and d['birdsPlayed'] >= 1
            elif course == 'bavaria':
                ok = common and L['breeze'] > 0.04 and L['rustle'] > 0.005 and d['bellsPlayed'] >= 1
            else:
                ok = common and L['breeze'] > 0.04 and L['rustle'] > 0.01 and d['birdsPlayed'] >= 1
            check(f'{course}_ambient_soundscape_active_layers_and_events', ok,
                  {'active': d['ambientActive'], 'course': d['ambientCourse'], 'levels': L, 'birds': d['birdsPlayed'], 'bells': d['bellsPlayed']})

            if course == 'forest':
                # Co-driver speech ducks ambient master (target 1.0 -> 0.45, gain ramps down)
                before = pg.evaluate("() => window.__wrSound.diag()")
                pg.evaluate("() => { window.rally.audio.say(['left', '4', 'long'], { urgent: true }); }")
                pg.wait_for_timeout(350)
                during_t = pg.evaluate("() => window.__wrSound.diag().ambientMasterTarget")
                pg.wait_for_timeout(950)
                during_g = pg.evaluate("() => ({ target: window.__wrSound.diag().ambientMasterTarget, gain: window.__wrSound.diag().ambientMasterGain })")
                check('ambient_ducks_down_while_codriver_speaks',
                      before['ambientMasterTarget'] == 1 and during_t == 0.45 and during_g['gain'] < 0.85,
                      {'beforeGain': before['ambientMasterGain'], 'targetDuring': during_t, 'gainDuring': during_g['gain']})

        # Toggle off fades ambience master to 0
        pg.evaluate("() => window.__wrSound.setAmbientEnabled(false)")
        pg.wait_for_timeout(900)
        off_d = pg.evaluate("() => window.__wrSound.diag()")
        check('ambient_toggle_off_deactivates_and_fades_gain',
              off_d['ambientEnabled'] is False and off_d['ambientActive'] is False and off_d['ambientMasterGain'] < 0.06,
              {'enabled': off_d['ambientEnabled'], 'active': off_d['ambientActive'], 'gain': off_d['ambientMasterGain']})
        pg.evaluate("() => window.__wrSound.setAmbientEnabled(true)")

        # fresh regression hash disables ambience
        ctx2 = browser.new_context(viewport={'width': 960, 'height': 600})
        ctx2.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg2 = ctx2.new_page()
        pg2.goto(args.base.rstrip('/') + '/#fresh', wait_until='domcontentloaded')
        pg2.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrSound", timeout=180000)
        f_d = pg2.evaluate("() => window.__wrSound.diag()")
        check('fresh_hash_skips_ambient_soundscape', f_d['ambientSkippedFresh'] is True and f_d['ambientActive'] is False,
              {'skipped': f_d['ambientSkippedFresh'], 'active': f_d['ambientActive']})
        ctx2.close()

        check('ambient_zero_page_errors', len(errs) == 0, errs[:8])
        ctx.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, ensure_ascii=False), flush=True)
    raise SystemExit(0 if summary['passed'] else 1)


if __name__ == '__main__':
    main()
