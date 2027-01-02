#!/usr/bin/env python3
"""E2E checks for WebGL context-loss auto-recovery and game-switch stability."""
import argparse
import json
import time
from pathlib import Path
from playwright.sync_api import sync_playwright, Error as PlaywrightError


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://127.0.0.1:8788')
    ap.add_argument('--out', default=str(Path(__file__).resolve().parents[1] / 'artifacts' / 'gfx_recovery'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)

    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:420]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel='chrome', headless=True,
            args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = browser.new_context(viewport={'width': 1024, 'height': 768}, device_scale_factor=2, has_touch=True, is_mobile=True)
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');localStorage.setItem('wr.lang','de');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:240]))

        def boot_clean(url_suffix=''):
            sep = '&' if '?' in url_suffix else '?'
            url = args.base + '/' + (url_suffix if url_suffix.startswith('?') else ('?t=' + str(int(time.time() * 1000)) + '&' + url_suffix.lstrip('#') if url_suffix else ''))
            pg.goto(url, wait_until='domcontentloaded')
            pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids && window.__wrGfxRecovery", timeout=180000)
            pg.evaluate("""() => {
              try {
                if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
              } catch (e) {}
            }""")
            pg.wait_for_timeout(250)

        def wait_for_resumed(target_course, kids_expected, timeout_s=90):
            deadline = time.time() + timeout_s
            last = None
            while time.time() < deadline:
                try:
                    last = pg.evaluate("""() => {
                      const r = window.rally, w = window.__wrGfxRecovery, k = window.__wrKids;
                      return {
                        ready: !!(r && r.ready), screen: r && r.ui && r.ui.screen,
                        stageId: r && r.flow && r.flow.stage && r.flow.stage.id,
                        kidsActive: !!(k && k.isActive && k.isActive()),
                        kidsInRun: !!(k && k.state && k.state().inRun),
                        authOpen: !!(window.__wrAuthGate && window.__wrAuthGate.isOpen && window.__wrAuthGate.isOpen()),
                        overlay: !!document.getElementById('wrGfxRecover'),
                        failed: !!document.getElementById('failed'),
                        resumeStored: sessionStorage.getItem('wr.gfxResume'),
                        phase: w && w.phase,
                        lastResume: w && w.state().lastResumeResult,
                      };
                    }""")
                    if (last['ready'] and last['screen'] == 'hud' and last['stageId'] == target_course
                            and last['kidsActive'] == kids_expected and not last['overlay'] and not last['failed']
                            and not last['authOpen'] and not last['resumeStored'] and last['phase'] == 'resumed'):
                        return True, last
                except PlaywrightError:
                    pass
                time.sleep(0.5)
            return False, last

        # --- Scenario 1: Real WebGL context loss during a Kids run -> auto-reload + resume into same Kids level
        boot_clean('#gfxcase=kids1')
        pg.evaluate("() => sessionStorage.removeItem('wr.gfxReloads')")
        pg.evaluate("""async () => {
          await window.__wrKids.setMode('kids');
          await window.__wrKids.startKidsLevel('bavaria');
        }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'bavaria' && window.__wrKids.isActive()", timeout=120000)
        pg.wait_for_timeout(400)
        pg.evaluate("""() => {
          const gl = window.rally.g.renderer.getContext();
          window.__lostFired = false;
          window.rally.g.renderer.domElement.addEventListener('webglcontextlost', () => { window.__lostFired = true; }, { once: true });
          gl.getExtension('WEBGL_lose_context').loseContext();
        }""")
        pg.wait_for_timeout(350)
        mid = pg.evaluate("""() => ({
          overlay: !!document.getElementById('wrGfxRecover'),
          title: document.getElementById('wrGfxRecoverTitle')?.textContent || '',
          btn: document.getElementById('wrGfxReloadBtn')?.textContent || '',
          failed: !!document.getElementById('failed'),
          phase: window.__wrGfxRecovery && window.__wrGfxRecovery.phase,
        })""")
        check('s1_recovery_overlay_instead_of_crash_screen', mid['overlay'] and not mid['failed'] and mid['phase'] in ('recovering', 'manual-only'), mid)
        if pg.locator('#wrGfxRecover').count() > 0:
            pg.screenshot(path=str(out / 's1_recover_overlay.png'))
        ok, info = wait_for_resumed('bavaria', True)
        check('s1_kids_run_auto_resumed_after_context_loss', ok, info)

        # --- Scenario 2: Context loss DURING level switch (Bavaria -> Sri Lanka) resumes TARGET level
        pg.evaluate("""() => {
          sessionStorage.removeItem('wr.gfxReloads');
          window.__wrKids.startKidsLevel('srilanka');
          setTimeout(() => {
            const gl = window.rally.g.renderer.getContext();
            gl.getExtension('WEBGL_lose_context').loseContext();
          }, 180);
        }""")
        ok2, info2 = wait_for_resumed('srilanka', True)
        check('s2_switch_target_level_resumed_after_context_loss', ok2, info2)

        # --- Scenario 3: Classic run context loss -> resumes Classic run on same course
        pg.evaluate("""async () => {
          sessionStorage.removeItem('wr.gfxReloads');
          await window.__wrKids.setMode('classic');
          await window.rally.drive({ course: 'snow', reverse: false, condition: 'clear', car: 'vesper' });
        }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'snow'", timeout=120000)
        pg.wait_for_timeout(300)
        pg.evaluate("""() => {
          window.rally.g.renderer.getContext().getExtension('WEBGL_lose_context').loseContext();
        }""")
        ok3, info3 = wait_for_resumed('snow', False)
        check('s3_classic_run_auto_resumed_after_context_loss', ok3, info3)

        # --- Scenario 4: Anti-loop guard after repeated context losses -> no endless reload, manual button works
        pg.evaluate("""() => {
          sessionStorage.setItem('wr.gfxReloads', JSON.stringify([Date.now() - 1000, Date.now() - 3000]));
          window.__wrGfxRecovery.handleLoss(new Error('The graphics driver stopped (context lost)'));
        }""")
        pg.wait_for_timeout(500)
        man = pg.evaluate("""() => ({
          phase: window.__wrGfxRecovery.phase,
          manualClass: document.getElementById('wrGfxRecover')?.classList.contains('manual'),
          btnH: (() => { const b = document.getElementById('wrGfxReloadBtn'); return b ? Math.round(b.getBoundingClientRect().height) : 0; })(),
          text: document.getElementById('wrGfxRecoverText')?.textContent || '',
          failed: !!document.getElementById('failed'),
        })""")
        check('s4_anti_loop_stops_auto_reload_and_offers_manual', man['phase'] == 'manual-only' and man['manualClass'] and man['btnH'] >= 44 and not man['failed'], man)
        # Stay 4s to prove no hidden auto reload fires
        pg.wait_for_timeout(4000)
        still_manual = pg.evaluate("() => window.__wrGfxRecovery && window.__wrGfxRecovery.phase")
        check('s4_no_background_auto_reload_after_loop_guard', still_manual == 'manual-only', {'phase': still_manual})
        expected_manual = pg.evaluate("() => window.__wrGfxRecovery.state().currentResumeData")
        pg.locator('#wrGfxReloadBtn').click()
        ok4, info4 = wait_for_resumed(expected_manual['course'], expected_manual['mode'] == 'kids')
        check('s4_manual_button_reloads_and_resumes', ok4, info4)

        # --- Scenario 5: 12 normal game switches (Kids <-> Kids <-> Classic) without context loss
        boot_clean('#gfxcase=switches')
        pg.evaluate("""async () => {
          if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
          const st = Object.assign({}, window.rally.store.settings(), { quality: 'mobile' });
          window.rally.flow.handle({ type: 'setting', key: 'quality', value: 'mobile', settings: st });
          window.__lostCount = 0;
          window.rally.g.renderer.domElement.addEventListener('webglcontextlost', () => { window.__lostCount++; });
        }""")
        print('Starting scenario 5 (12 game switches)...', flush=True)
        seq = [
            ('kids', 'bavaria'), ('kids', 'srilanka'), ('classic', 'bavaria'),
            ('kids', 'forest'), ('kids', 'snow'), ('classic', 'srilanka'),
            ('kids', 'bavaria'), ('classic', 'snow'), ('kids', 'srilanka'),
            ('kids', 'forest'), ('classic', 'bavaria'), ('kids', 'bavaria'),
        ]
        mem = []
        switch_ok = True
        switch_err = None
        try:
            for idx, (mode, c) in enumerate(seq):
                print(f'  s5 step {idx}: {mode} {c}', flush=True)
                pg.evaluate("""async ({ mode, course }) => {
                  if (mode === 'kids') {
                    await window.__wrKids.setMode('kids');
                    await window.__wrKids.startKidsLevel(course);
                  } else {
                    if (window.__wrKids.isActive()) await window.__wrKids.setMode('classic');
                    await window.rally.drive({ course, reverse: false, condition: 'clear', car: 'vesper' });
                  }
                }""", {'mode': mode, 'course': c})
                pg.wait_for_function(f"() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === '{c}'", timeout=120000)
                pg.wait_for_timeout(350)
                st = pg.evaluate("""() => ({
                  geos: window.rally.g.renderer.info.memory.geometries,
                  texs: window.rally.g.renderer.info.memory.textures,
                  lost: window.__lostCount,
                  overlay: !!document.getElementById('wrGfxRecover'),
                  failed: !!document.getElementById('failed'),
                  kids: window.__wrKids.isActive(),
                })""")
                mem.append(st)
                if st['lost'] or st['overlay'] or st['failed']:
                    switch_ok = False
        except Exception as e:
            switch_ok = False
            switch_err = str(e)[:240]
        # Last 6 switches vs earlier: textures/geometries should stay bounded (allow lazy first-upload headroom)
        last_texs = [m['texs'] for m in mem[-4:]]
        last_geos = [m['geos'] for m in mem[-4:]]
        tex_spread = (max(last_texs) - min(last_texs)) if last_texs else 999
        check('s5_twelve_game_switches_no_context_loss_or_crash', switch_ok and switch_err is None, {'err': switch_err, 'lastStates': mem[-3:]})
        check('s5_gpu_resources_stay_bounded', tex_spread <= 12, {'texSpreadLast4': tex_spread, 'texsLast4': last_texs, 'geosLast4': last_geos})

        real_errs = [e for e in errs if 'context' not in e.lower() and 'webgl' not in e.lower()]
        check('no_unexpected_pageerrors', len(real_errs) == 0, real_errs[:5])

        browser.close()

        # --- Scenario 6: WebKit (Safari engine) real context loss -> auto reload + resume
        try:
            wb = p.webkit.launch(headless=True)
            wctx = wb.new_context(viewport={'width': 1024, 'height': 768}, device_scale_factor=2, has_touch=True, is_mobile=True)
            wctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');localStorage.setItem('wr.lang','de');}catch(e){}")
            wpg = wctx.new_page()
            wpg.goto(args.base + '/?webkit-gfx=' + str(int(time.time())), wait_until='domcontentloaded')
            wpg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids && window.__wrGfxRecovery", timeout=180000)
            wpg.evaluate("""async () => {
              if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
              await window.__wrKids.setMode('kids');
              await window.__wrKids.startKidsLevel('bavaria');
            }""")
            wpg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'bavaria' && window.__wrKids.isActive()", timeout=120000)
            wpg.evaluate("""() => {
              const gl = window.rally.g.renderer.getContext(), e = gl.getExtension('WEBGL_lose_context');
              if (e) e.loseContext(); else window.__wrGfxRecovery.handleLoss(new Error('context lost'));
            }""")
            wpg.wait_for_timeout(350)
            wmid = wpg.evaluate("() => ({ ov: !!document.getElementById('wrGfxRecover'), failed: !!document.getElementById('failed') })")
            wok, winfo = False, None
            deadline = time.time() + 120
            while time.time() < deadline:
                try:
                    last = wpg.evaluate("""() => {
                      const r = window.rally, k = window.__wrKids, w = window.__wrGfxRecovery;
                      return { ready: !!(r && r.ready), screen: r && r.ui && r.ui.screen, stageId: r && r.flow && r.flow.stage && r.flow.stage.id, kids: !!(k && k.isActive()), phase: w && w.phase, ov: !!document.getElementById('wrGfxRecover') };
                    }""")
                    winfo = last
                    if last['ready'] and last['screen'] == 'hud' and last['stageId'] == 'bavaria' and last['kids'] and last['phase'] == 'resumed' and not last['ov']:
                        wok = True
                        break
                except PlaywrightError:
                    pass
                time.sleep(0.6)
            check('s6_webkit_context_loss_overlay_not_crash_screen', wmid['ov'] and not wmid['failed'], wmid)
            check('s6_webkit_kids_run_resumed_after_context_loss', wok, winfo)
            wb.close()
        except Exception as e:
            check('s6_webkit_context_loss_recovery', False, str(e)[:260])

    failed = [k for k, v in checks.items() if not v['ok']]
    print(f"\nRESULT: {'ALL GREEN' if not failed else 'FAILED: ' + ', '.join(failed)} ({len(checks) - len(failed)}/{len(checks)})")
    if failed:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
