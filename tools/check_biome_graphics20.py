#!/usr/bin/env python3
"""E2E checks for Graphics 2.0 transferred to forest, bavaria and srilanka (deterministic shot camera)."""
import argparse
import base64
import json
from pathlib import Path

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def _ensure_hook_and_run(pg, jobs):
    res = pg.evaluate("""(jobs) => {
      const r = window.rally, cams = r.theatre.cams;
      if (!window.__camHooked) {
        const origCamUpd = cams.update.bind(cams);
        cams.update = function (dt, ht) {
          origCamUpd(dt, ht);
          if (window.__shotLock) {
            const c = cams.camera || r.g.camera, p = window.__shotP, t = window.__shotT;
            c.position.set(p[0], p[1], p[2]);
            c.up.set(0, 1, 0);
            c.lookAt(t[0], t[1], t[2]);
            c.updateMatrixWorld(true);
          }
        };
        window.__camHooked = true;
      }
      const out = [];
      window.__shotLock = true;
      for (const job of jobs) {
        window.__shotP = job.pos.slice();
        window.__shotT = job.target.slice();
        window.__wrBiomeGfx.setEnabled(job.enabled);
        window.__wrBiomeGfx.setExternalCam(null);
        for (let i = 0; i < job.frames; i++) r.g.frame(1/60, true);
        out.push(document.getElementById('view').toDataURL('image/png'));
      }
      window.__shotLock = false;
      window.__wrBiomeGfx.setEnabled(true);
      return out;
    }""", jobs)
    return [base64.b64decode(u.split(',', 1)[1]) for u in res]


def save_shot_png(pg, path, pos, target, frames=10, enabled=True):
    data = _ensure_hook_and_run(pg, [{'pos': pos, 'target': target, 'frames': frames, 'enabled': enabled}])
    Path(path).write_bytes(data[0])


def save_ab_pair(pg, p_on, p_off, pos, target, frames=10):
    on_b, off_b = _ensure_hook_and_run(pg, [
        {'pos': pos, 'target': target, 'frames': frames, 'enabled': True},
        {'pos': pos, 'target': target, 'frames': frames, 'enabled': False},
    ])
    Path(p_on).write_bytes(on_b)
    Path(p_off).write_bytes(off_b)


def pixel_diff(p1, p2):
    a = np.asarray(Image.open(p1).convert('RGB'), dtype=np.float32)
    b = np.asarray(Image.open(p2).convert('RGB'), dtype=np.float32)
    if a.shape != b.shape:
        return 999.0, 100.0
    d = np.abs(a - b)
    return round(float(d.mean()), 2), round(float((d.max(axis=2) > 25).mean() * 100), 2)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'biome_g20_check'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:460]}" if detail is not None else ''), flush=True)

    def set_q(pg, qname):
        return pg.evaluate("""(qname) => {
          const st = Object.assign({}, window.rally.store.settings(), { quality: qname });
          window.rally.flow.handle({ type: 'setting', key: 'quality', value: qname, settings: st });
          return window.rally.g.quality.name;
        }""", qname)

    def raf_ticks(pg, n=14):
        return pg.evaluate("""async (n) => {
          await Promise.race([
            (async () => { for (let i = 0; i < n; i++) await new Promise((r) => requestAnimationFrame(r)); })(),
            new Promise((r) => setTimeout(r, 5000)),
          ]);
          return window.rally.g.quality.name;
        }""", n)

    def gl_clean(pg):
        return pg.evaluate("""() => {
          const r = window.rally, gl = r.g.renderer.getContext();
          while (gl.getError() !== 0) {}
          for (let i = 0; i < 5; i++) r.g.frame(1/60, true);
          const glErr = gl.getError(), progs = r.g.renderer.info.programs || [];
          let unlinked = 0;
          for (const p of progs) if (!gl.getProgramParameter(p.program, gl.LINK_STATUS)) unlinked++;
          return { unlinked, glErr };
        }""")

    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel='chrome', headless=True,
            args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = browser.new_context(viewport={'width': 1440, 'height': 860})
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:220]) if m.type == 'error' and 'status of 401' not in m.text and 'beacon' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        pg.evaluate("""async () => {
          if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
          if (document.getElementById('wrModeChooser')?.classList.contains('on')) await window.__wrKids.setMode('classic');
        }""")
        pg.wait_for_timeout(300)

        for course in ['forest', 'bavaria', 'srilanka']:
            pg.evaluate(f"() => {{ window.rally.drive({{ course: '{course}', reverse: false, condition: 'clear', car: 'vesper' }}); }}")
            pg.wait_for_function(f"() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === '{course}' && window.__wrBiomeGfx && window.__wrBiomeGfx.course === '{course}'", timeout=150000)
            set_q(pg, 'high')
            raf_ticks(pg, 12)

            st = pg.evaluate("() => window.__wrBiomeGfx.stats()")
            common_ok = st['on'] is True and st['solidsAddedByGfx20'] == 0
            if course == 'forest':
                det = {k: st[k] for k in ['pondBlocked', 'wrapped', 'boulderCount', 'mistCount', 'rayCount', 'extraSolidsCount']}
                specific = st['pondBlocked'] == 0 and st['wrapped'] is False and st['boulderCount'] >= 120 and st['mistCount'] >= 24 and st['rayCount'] >= 20 and st['extraSolidsCount'] == 0
            elif course == 'bavaria':
                det = {'pondBlocked': st['pondBlocked'], 'guardrailPosts': st['guardrailPosts'], 'guardrailRails': st['guardrailRails'], 'tunnelLen': st['tunnel'] and st['tunnel']['lengthM']}
                specific = st['pondBlocked'] == 0 and st['tunnel'] is not None and st['guardrailPosts'] >= 80 and st['guardrailRails'] >= 60
            else:
                det = {'sunDiscCount': st['sunDiscCount'], 'rainCount': st['rainCount'], 'rainBaseCount': st['rainBaseCount']}
                specific = st['sunDiscCount'] == 1 and st['rainCount'] >= 500 and st['rainBaseCount'] == 760
            check(f'{course}_g20_props_present_visual_only', common_ok and specific, det)

            # Determine primary scenic camera pos + target
            if course == 'srilanka':
                cam = pg.evaluate("""() => {
                  const st = window.rally.flow.stage, i = Math.round(st.startS + (st.finishS - st.startS) * 0.42);
                  const px = st.x[i], pz = st.z[i], py = st.terr(px, pz);
                  const camPos = [px + 8, py + 3.0, pz];
                  const tmp = window.rally.g.camera.clone(); tmp.parent = null;
                  tmp.position.set(camPos[0], camPos[1], camPos[2]);
                  tmp.up.set(0, 1, 0); tmp.lookAt(camPos[0] + 1000, camPos[1] + 20, camPos[2]);
                  tmp.updateMatrixWorld(true);
                  window.__wrBiomeGfx.planarNow(tmp);
                  const sun = window.rally.theatre.world.scene.getObjectByName('g20SunsetSun');
                  const sp = sun ? sun.position : { x: camPos[0] + 3200, y: camPos[1] + 44, z: camPos[2] };
                  const dx = sp.x - camPos[0], dz = sp.z - camPos[2], dl = Math.hypot(dx, dz) || 1;
                  const tx = camPos[0] + dx / dl * 1000, tz = camPos[2] + dz / dl * 1000;
                  return { pos: camPos, target: [tx, camPos[1] + 20, tz], sunWorld: [sp.x, sp.y, sp.z] };
                }""")
            else:
                cam = pg.evaluate("() => window.__wrBiomeGfx.stats().scenicCam")

            p_on = out / f'{course}_g20_on.png'
            p_off = out / f'{course}_g20_off.png'
            save_ab_pair(pg, p_on, p_off, cam['pos'], cam['target'], frames=10)

            # Verify planar reflection rendered into RT for pond levels on high
            if st['pond']:
                save_shot_png(pg, out / f'{course}_planar_probe.png', cam['pos'], cam['target'], frames=6, enabled=True)
                after_hi = pg.evaluate("() => window.__wrBiomeGfx.stats()")
                check(f'{course}_planar_reflection_renders_on_high', after_hi['reflRenders'] > st['reflRenders'] and after_hi['reflAmt'] == 1 and after_hi['lastReflErr'] is None,
                      {'before': st['reflRenders'], 'after': after_hi['reflRenders'], 'reflAmt': after_hi['reflAmt'], 'reflErr': after_hi['lastReflErr']})
            pg.evaluate("() => window.__wrBiomeGfx.setEnabled(true)")
            md, pct = pixel_diff(p_on, p_off)
            check(f'{course}_g20_ab_visible_difference', md >= 2.5 and pct >= 2.0, {'meanDiff': md, 'pctPixelsDiffGt25': pct})

            if course == 'bavaria':
                tun = st['tunnel']
                save_ab_pair(pg, out / 'bavaria_tunnel_portal_on.png', out / 'bavaria_tunnel_portal_off.png', tun['portalCam']['pos'], tun['portalCam']['target'], frames=10)
                pg.evaluate("() => window.__wrBiomeGfx.setEnabled(true)")
                tmd, tpct = pixel_diff(out / 'bavaria_tunnel_portal_on.png', out / 'bavaria_tunnel_portal_off.png')
                check('bavaria_tunnel_ab_strong_visual_change', tmd >= 4.0 and tpct >= 5.0, {'meanDiff': tmd, 'pct': tpct})

                # Guardrail hairpin via deterministic shot camera above road looking along bend
                gc_cam = pg.evaluate("""() => {
                  const st = window.rally.flow.stage;
                  let bestI = Math.round(st.startS + 800), bestK = 0;
                  for (let i = Math.round(st.startS + 600); i < Math.round(st.finishS - 600); i += 5) {
                    const k = Math.abs(st.tx[i] * st.tz[i + 8] - st.tz[i] * st.tx[i + 8]);
                    if (k > bestK) { bestK = k; bestI = i; }
                  }
                  const i0 = Math.max(2, bestI - 22), py = st.terr(st.x[i0], st.z[i0]);
                  return { pos: [st.x[i0], py + 5.5, st.z[i0]], target: [st.x[bestI + 20], py + 0.5, st.z[bestI + 20]] };
                }""")
                save_shot_png(pg, out / 'bavaria_guardrail_curve_chase.png', gc_cam['pos'], gc_cam['target'], frames=3, enabled=True)

                # Tunnel drive-through under auto drive
                tun_s0 = tun['s0']
                pg.evaluate("(s0) => { window.rally.drive({ course: 'bavaria', condition: 'clear', car: 'vesper', s: s0 + 12 }); }", tun_s0)
                pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'bavaria' && window.__wrBiomeGfx", timeout=120000)
                pg.wait_for_timeout(600)
                drive_res = pg.evaluate("""() => {
                  const r = window.rally, g = r.g, v = g.actor.v;
                  v.hold = false;
                  g.drive.auto = true;
                  for (let i = 0; i < 12; i++) r.step(1, { paint: 'none' });
                  g.drive.auto = false;
                  const st = window.__wrBiomeGfx.stats().tunnel;
                  return { posS: +g.actor.s.toFixed(2), stateS: r.state().car.s, tunS0: st.s0, tunS1: st.s1, speedKmh: +(Math.abs(g.actor.v.speed || 0) * 3.6).toFixed(1) };
                }""")
                check('bavaria_car_drives_through_tunnel_under_power', drive_res['posS'] > drive_res['tunS1'] - 5, {'expectedExitPast': drive_res['tunS1'] - 5, **drive_res})
                raf_ticks(pg, 10)
                pg.screenshot(path=str(out / 'bavaria_tunnel_drive_chase.png'))
                set_q(pg, 'high')
                raf_ticks(pg, 10)
            elif course == 'forest':
                fcam = pg.evaluate("""() => {
                  const st = window.rally.flow.stage, i = Math.round(st.startS + 900), py = st.terr(st.x[i], st.z[i]);
                  return { pos: [st.x[i] + st.tz[i] * 1.2, py + 2.0, st.z[i] - st.tx[i] * 1.2], target: [st.x[i + 26], py + 1.0, st.z[i + 26]] };
                }""")
                save_ab_pair(pg, out / 'forest_puddles_on.png', out / 'forest_puddles_off.png', fcam['pos'], fcam['target'], frames=10)
                pg.evaluate("() => window.__wrBiomeGfx.setEnabled(true)")
                fmd, fpct = pixel_diff(out / 'forest_puddles_on.png', out / 'forest_puddles_off.png')
                check('forest_road_puddles_shader_visible_difference', fmd >= 1.0, {'meanDiff': fmd, 'pct': fpct})
            elif course == 'srilanka':
                rcam = pg.evaluate("""() => {
                  const st = window.rally.flow.stage, i = Math.round(st.startS + (st.finishS - st.startS) * 0.30), py = st.terr(st.x[i], st.z[i]);
                  const dx = st.x[i + 35] - st.x[i], dz = st.z[i + 35] - st.z[i], dl = Math.hypot(dx, dz) || 1;
                  return { pos: [st.x[i] + st.tz[i] * 1.8, py + 2.2, st.z[i] - st.tx[i] * 1.8], target: [st.x[i] + dx / dl * 40, py + 1.1, st.z[i] + dz / dl * 40] };
                }""")
                save_shot_png(pg, out / 'srilanka_wet_road_rain_on.png', rcam['pos'], rcam['target'], frames=4, enabled=True)

            # Mobile quality: module must observe 'mobile', skip planar (reflAmt 0) and shrink rain count
            set_q(pg, 'mobile')
            raf_ticks(pg, 16)
            m1 = pg.evaluate("() => window.__wrBiomeGfx.stats()")
            m_ob_ok = m1['planarAllowed'] is False and m1['reflectionQuality'] == 'mobile' and m1['reflAmt'] == 0
            if course == 'srilanka':
                m_ob_ok = m_ob_ok and m1['rainCount'] <= 180
                pg.evaluate("() => window.__wrBiomeGfx.setRain(false)")
                r_off_st = pg.evaluate("() => window.__wrBiomeGfx.stats().rainOn")
                pg.evaluate("() => window.__wrBiomeGfx.setRain(true)")
                check('srilanka_rain_toggle_works', r_off_st is False, {'rainOff': r_off_st})
            check(f'{course}_mobile_quality_planar_skip_and_cheap_fallback', m_ob_ok,
                  {'quality': m1['reflectionQuality'], 'planarAllowed': m1['planarAllowed'], 'reflAmt': m1['reflAmt'], 'rainCount': m1['rainCount']})
            set_q(pg, 'high')
            raf_ticks(pg, 10)

            clean = gl_clean(pg)
            check(f'{course}_g20_shaders_link_zero_gl_errors', clean['unlinked'] == 0 and clean['glErr'] == 0, clean)

        # fresh regression guard check
        ctx2 = browser.new_context(viewport={'width': 960, 'height': 600})
        ctx2.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg2 = ctx2.new_page()
        pg2.goto(args.base.rstrip('/') + '/#fresh', wait_until='domcontentloaded')
        pg2.wait_for_function("() => window.rally && window.rally.ready === true", timeout=180000)
        fr = pg2.evaluate("() => ({ biome: typeof window.__wrBiomeGfx, scen: window.__wrScenery ? 1 : 0 })")
        check('fresh_hash_skips_biome_g20_extras', fr['biome'] == 'undefined', fr)
        ctx2.close()

        check('biome_g20_zero_page_errors', len(errs) == 0, errs[:12])
        ctx.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
