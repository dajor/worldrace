#!/usr/bin/env python3
"""E2E regression tests for Sri Lankan tuk-tuk/bus 4-material style and anti specular-veil."""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'vehicle_style_check'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:450]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'])
        ctx = browser.new_context(viewport={'width': 1400, 'height': 900})
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'status of 401' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        pg.evaluate("""async () => {
          if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
          if (document.getElementById('wrModeChooser') && document.getElementById('wrModeChooser').classList.contains('on')) await window.__wrKids.setMode('classic');
          await window.rally.drive({ course: 'srilanka', reverse: false, car: 'halden' });
        }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'srilanka'", timeout=120000)
        pg.wait_for_timeout(1200)

        setup = pg.evaluate("""() => {
          const st = window.rally.flow.stage, veh = st.__trafficVehicles || [];
          const findV = (pred) => veh.find(pred) || null;
          const tukF = findV(v => v.def.name === 'tukYellow' && v.dir === -1) || findV(v => v.def.name === 'tukYellow') || veh[0];
          const busF = findV(v => v.def.name === 'busExpressBlue' && v.dir === -1) || findV(v => v.def.name === 'busExpressRed') || veh[0];
          for (const v of veh) { v.cruise = 0; v.curSpeed = 0; v.passing = 0; v.passCooldown = 999; }
          window.__shotTargets = { tukF, busF };
          const ims = new Set();
          for (const v of veh) for (const im of (v.ims || [])) ims.add(im);
          const mats = new Set();
          for (const im of ims) mats.add(im.material.uuid);
          return { vehicleCount: veh.length, uniqueIms: ims.size, uniqueMats: mats.size, stats: window.__wrTrafficMatStats, busCount: veh.filter(v => v.def.name.startsWith('bus')).length };
        }""")
        check('traffic_4_material_buckets_instanced',
              setup['stats'] and setup['stats']['buckets'] == 4 and setup['uniqueMats'] == 4 and setup['uniqueIms'] >= 30 and setup['busCount'] >= 25,
              setup)

        # Deterministic close-up poses and pixel measurement against cream specular veil
        def pose_shot(fname, which, ds, dd):
            pg.evaluate("""({ which, ds, dd }) => {
              const r = window.rally, t = window.__shotTargets[which], v = r.g.actor.v;
              v.reset(t.sPos - ds, t.curD + dd); v.hold = true; r.cam('bonnet');
              for (let i = 0; i < 80; i++) r.g.frame(1/60, 'move');
              r.g.frame(1/60, true);
            }""", {'which': which, 'ds': ds, 'dd': dd})
            pg.evaluate("""() => {
              clearInterval(window.__hideToastIv);
              window.__hideToastIv = setInterval(() => {
                for (const el of document.querySelectorAll('div')) {
                  const r = el.getBoundingClientRect();
                  if (r.height > 24 && r.height < 100 && r.top > 120 && r.top < 420 && /Too far|Hold still/.test(el.textContent || '') && el.children.length < 5) el.style.display = 'none';
                }
              }, 20);
            }""")
            pg.screenshot(path=str(out / f'{fname}.png'))

        pose_shot('tuk_front_style', 'tukF', 8.5, 2.6)
        pose_shot('bus_front_style', 'busF', 13.5, 3.8)
        pg.evaluate("() => clearInterval(window.__hideToastIv)")

        im_bus = np.asarray(Image.open(out / 'bus_front_style.png').convert('RGB'), dtype=np.int16)
        # Sample window band strip and side body pixels; cream veil had RGB ~(205-226, 165-195, 120-155) -> high R and low B
        win_band = im_bus[325:365, 390:450].reshape(-1, 3)
        mean_r, mean_g, mean_b = [float(x) for x in win_band.mean(axis=0)]
        # Blue side paint must exist nearby: search blue-ish pixels on bus flank area x 410..540, y 390..450
        flank = im_bus[390:450, 410:540].reshape(-1, 3)
        blue_px = int(((flank[:, 2] > flank[:, 0] + 30) & (flank[:, 2] > 110)).sum())
        check('no_cream_specular_veil_on_bus_side_and_blue_paint_visible',
              mean_r < 145 and blue_px > 200,
              {'winBandMeanRGB': [round(mean_r, 1), round(mean_g, 1), round(mean_b, 1)], 'blueFlankPixels': blue_px})

        clean = pg.evaluate("""() => {
          const r = window.rally, gl = r.g.renderer.getContext();
          while (gl.getError() !== 0) {}
          for (let i = 0; i < 5; i++) r.g.frame(1/60, true);
          const glErr = gl.getError(), progs = r.g.renderer.info.programs || [];
          let unlinked = 0;
          for (const p of progs) if (!gl.getProgramParameter(p.program, gl.LINK_STATUS)) unlinked++;
          return { unlinked, glErr };
        }""")
        check('vehicle_style_shaders_link_and_zero_gl_errors', clean['unlinked'] == 0 and clean['glErr'] == 0, clean)
        check('vehicle_style_zero_page_errors', len(errs) == 0, errs[:8])

        ctx.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
