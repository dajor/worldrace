#!/usr/bin/env python3
"""E2E checks for Col de Sarvaz Graphics 2.0 reference: snow shader, planar lake reflection, A/B and perf."""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]



def save_canvas_png(pg, path):
    import base64
    url = pg.evaluate("""() => {
      window.rally.g.frame(1 / 60, true);
      return document.getElementById('view').toDataURL('image/png');
    }""")
    Path(path).write_bytes(base64.b64decode(url.split(',', 1)[1]))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'sarvaz_graphics_check'))
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:450]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'])
        ctx = browser.new_context(viewport={'width': 1440, 'height': 860})
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:220]) if m.type == 'error' and 'status of 401' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        pg.evaluate("""() => {
          if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
          if (document.getElementById('wrModeChooser')?.classList.contains('on')) document.getElementById('mcPickClassic')?.click();
        }""")
        pg.wait_for_timeout(400)

        pg.evaluate("() => { if (window.rally.g && window.rally.g.quality) window.__origQualityName = window.rally.g.quality.name; if (window.rally.g.quality) window.rally.g.quality.name = 'high'; window.rally.drive({ course: 'snow', reverse: false, condition: 'clear', car: 'vesper' }); }")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'snow' && window.__wrSarvazGfx", timeout=120000)
        pg.wait_for_timeout(1500)

        # Deterministic scenic camera aimed at the tarn with mountain backdrop (wrapped around renderer.render)
        lake_setup = pg.evaluate("""() => {
          const gs = window.__wrSarvazGfx.stats(), lp = gs.lakePos, sc = gs.scenicCam;
          if (!lp || !sc) return { err: 'no lake/scenicCam' };
          window.__lakeCamPos = sc.pos.slice();
          window.__lakeCamTarget = sc.target.slice();
          return { lakePos: lp, camPos: window.__lakeCamPos, target: window.__lakeCamTarget, spreadBlocked: gs.lakeBlockedSamples };
        }""")
        if lake_setup.get('err'):
            check('sarvaz_camera_available', False, lake_setup)
        else:
            pg.evaluate("""() => {
              const w = window.rally.theatre.world;
              if (window.__origWorldUpdate) w.update = window.__origWorldUpdate;
              window.__origWorldUpdate = w.update.bind(w);
              w.update = function (k, z, D, R) {
                const p = window.__lakeCamPos, t = window.__lakeCamTarget;
                z.position.set(p[0], p[1], p[2]);
                z.up.set(0, 1, 0);
                z.lookAt(t[0], t[1], t[2]);
                return window.__origWorldUpdate(k, z, D, R);
              };
            }""")
            pg.wait_for_timeout(1800)
            pg.evaluate("() => { const r = window.rally; for (let i = 0; i < 6; i++) r.g.frame(1/60, true); }")
            save_canvas_png(pg, out / 'sarvaz_lake_on.png')
            lake_ndc = pg.evaluate("""() => {
              const cam = window.rally.g.camera, V = cam.position.constructor;
              const p = cam.position.clone(); // compute lake pos via uniform stats
              const gs = window.__wrSarvazGfx.stats(), v = new V(gs.lakePos.x, gs.lakePos.y, gs.lakePos.z).project(cam);
              return { x: +v.x.toFixed(3), y: +v.y.toFixed(3), z: +v.z.toFixed(3) };
            }""")
            st_on = pg.evaluate("() => { const st = window.rally.flow.stage; window.__wrSarvazGfx.setEnabled(true); return { stats: window.__wrSarvazGfx.stats(), wrapped: !!st.__extraWrap, extraSolids: st.__extraSolids ? st.__extraSolids.length : 0 }; }")
            check('sarvaz_lake_visible_in_frame_and_planar_reflection_active',
                  st_on['stats']['lake'] is True and st_on['stats'].get('lakeBlockedSamples') == 0 and st_on['stats']['planarAllowed'] is True and st_on['stats']['reflRenders'] > 3 and st_on['stats']['rtSize'] == 512 and not st_on['wrapped'] and st_on['extraSolids'] == 0 and abs(lake_ndc['x']) < 0.4 and abs(lake_ndc['y']) < 0.5,
                  {'stats': st_on, 'lakeNdc': lake_ndc})

            pg.evaluate("() => { window.__wrSarvazGfx.setEnabled(false); }")
            pg.wait_for_timeout(500)
            pg.evaluate("() => { const r = window.rally; for (let i = 0; i < 5; i++) r.g.frame(1/60, true); }")
            save_canvas_png(pg, out / 'sarvaz_ab_off.png')
            pg.evaluate("() => { window.__wrSarvazGfx.setEnabled(true); }")
            pg.wait_for_timeout(500)
            pg.evaluate("() => { const r = window.rally; for (let i = 0; i < 5; i++) r.g.frame(1/60, true); }")
            save_canvas_png(pg, out / 'sarvaz_ab_on.png')
            pg.evaluate("() => { const w = window.rally.theatre.world; if (window.__origWorldUpdate) w.update = window.__origWorldUpdate; }")

        im_off = np.asarray(Image.open(out / 'sarvaz_ab_off.png').convert('RGB'), dtype=np.int16)
        im_on = np.asarray(Image.open(out / 'sarvaz_ab_on.png').convert('RGB'), dtype=np.int16)
        d = np.abs(im_on - im_off)
        mean_d = round(float(d.mean()), 2)
        pct_d = round(float((d.max(axis=2) > 25).mean() * 100), 1)
        check('sarvaz_ab_same_camera_visible_difference', mean_d >= 3.5 and pct_d >= 8, {'meanDiff': mean_d, 'pctPixelsDiffGt25': pct_d, 'pos': lake_setup})

        # Mobile quality: no planar render passes, glossy fallback active
        pg.evaluate("() => { if (window.rally.g.quality) window.rally.g.quality.name = 'mobile'; }")
        pg.wait_for_timeout(500)
        r0 = pg.evaluate("() => window.__wrSarvazGfx.stats().reflRenders")
        pg.wait_for_timeout(1400)
        mob = pg.evaluate("() => window.__wrSarvazGfx.stats()")
        check('sarvaz_mobile_quality_skips_planar_render_pass', mob['planarAllowed'] is False and mob['reflRenders'] == r0, {'before': r0, 'after': mob['reflRenders'], 'planarAllowed': mob['planarAllowed']})

        # Restore high quality for viewpoint screenshot + frame pacing measurement
        pg.evaluate("() => { if (window.rally.g.quality) window.rally.g.quality.name = 'high'; }")
        pg.evaluate("""() => {
          const r = window.rally, st = r.flow.stage, gs = window.__wrSarvazGfx.stats(), vp = gs.viewpointPos;
          if (vp) {
            const dsM = (st.length || 7000) / (st.n || 4500);
            // Find closest road sample to viewpoint and stand slightly before it
            let bestI = 0, bd = 1e12;
            for (let i = 0; i < st.n; i += 4) { const dd = (st.x[i] - vp.x) ** 2 + (st.z[i] - vp.z) ** 2; if (dd < bd) { bd = dd; bestI = i; } }
            const s = Math.max(60, bestI * dsM - 20);
            const v = r.g.actor.v; v.reset(s, 0); v.hold = true; r.input.held.clear();
            for (let i = 0; i < 30; i++) r.g.frame(1/60, 'move');
          }
        }""")
        pg.wait_for_timeout(600)
        pg.screenshot(path=str(out / 'sarvaz_viewpoint.png'))

        timing = pg.evaluate("""async () => {
          const samples = [];
          let last = performance.now();
          await new Promise((resolve) => {
            let n = 0;
            const step = () => {
              const now = performance.now(); samples.push(now - last); last = now;
              if (++n >= 90) resolve(); else requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
          const arr = samples.slice(10).sort((a, b) => a - b);
          const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
          const p95 = arr[Math.floor(arr.length * 0.95)] || avg;
          return { avgFrameMs: +avg.toFixed(2), p95Ms: +p95.toFixed(2), fpsApprox: +(1000 / avg).toFixed(1), reflStats: window.__wrSarvazGfx.stats() };
        }""")

        clean = pg.evaluate("""() => {
          const r = window.rally, gl = r.g.renderer.getContext();
          while (gl.getError() !== 0) {}
          for (let i = 0; i < 5; i++) r.g.frame(1/60, true);
          const glErr = gl.getError(), progs = r.g.renderer.info.programs || [];
          let unlinked = 0;
          for (const p of progs) if (!gl.getProgramParameter(p.program, gl.LINK_STATUS)) unlinked++;
          if (r.g.quality) r.g.quality.name = window.__origQualityName || 'mobile';
          return { unlinked, glErr };
        }""")
        check('sarvaz_shaders_link_and_zero_gl_errors', clean['unlinked'] == 0 and clean['glErr'] == 0, clean)
        check('sarvaz_frame_pacing_sane_desktop', timing['avgFrameMs'] < 120, timing)
        check('sarvaz_graphics_zero_page_errors', len(errs) == 0, errs[:8])

        ctx.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
