#!/usr/bin/env python3
"""End-to-end tests for World Race Kids mode and startup mode chooser."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'kids_check'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:450]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        ctx = browser.new_context(viewport={'width': 1360, 'height': 860})
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'beacon' not in m.text and 'status of 401' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        pg.wait_for_timeout(800)

        ch = pg.evaluate("""() => ({
          on: document.getElementById('wrModeChooser').classList.contains('on'),
          classicBtn: !!document.getElementById('mcPickClassic'),
          kidsBtn: !!document.getElementById('mcPickKids'),
          kidsActive: window.__wrKids.isActive(),
        })""")
        check('startup_chooser_shown_with_both_options', ch['on'] and ch['classicBtn'] and ch['kidsBtn'] and not ch['kidsActive'], ch)
        pg.screenshot(path=str(out / 'chooser_desktop.png'))

        # Dismiss auth gate if shown (guest continue real click)
        if pg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg.click('#wrAuthSkip')
            pg.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
            pg.wait_for_timeout(300)
        # Choose Kids -> Kids picture menu opens
        pg.click('#mcPickKids')
        pg.wait_for_selector('#wrKidsMenu.on', timeout=10000)
        pg.wait_for_function("() => [...document.querySelectorAll('.km-card img')].every(i => i.complete && i.naturalWidth > 0)", timeout=25000)
        cards = pg.evaluate("""() => [...document.querySelectorAll('.km-card')].map(c => ({ course: c.dataset.course, title: c.querySelector('h3').innerText }))""")
        imgs_ok = pg.evaluate("""() => [...document.querySelectorAll('.km-card img')].every(i => i.complete && i.naturalWidth > 0)""")
        check('kids_menu_three_picture_levels', len(cards) == 3 and imgs_ok, cards)
        pg.screenshot(path=str(out / 'kids_menu.png'))

        # Start Bavaria kids level by tapping card button
        pg.click('[data-go="bavaria"]')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'bavaria'", timeout=120000)
        # Simulate driving ~15s with NO keyboard/touch gas input (auto-gas only)
        drive_res = pg.evaluate("""() => {
          const r = window.rally, v = r.g.actor.v;
          v.hold = false;
          v.settings.autoGear = false; // simulate previously chosen manual gearbox -> Kids autoGas must override it
          let maxGear = 1;
          for (let i = 0; i < 60 * 15; i++) { r.g.frame(1 / 60, false); if (i % 15 === 0) window.__wrKids.tickRecovery(0.25); if (v.gear > maxGear) maxGear = v.gear; }
          const st = r.state();
          return { speedMs: v.speed, throttle: r.input.drive.throttle, penalty: st.run ? st.run.penalty : -1, s: r.g.actor.s, d: r.g.actor.d, kidsHud: document.getElementById('wrKidsHud').classList.contains('on'), socialSuppressed: !document.getElementById('wrSocialBar').classList.contains('on'), maxGear, autoGear: v.settings.autoGear, speedAfter15: Math.round(v.speed * 36) / 10 };
        }""")
        check('kids_auto_gas_drives_without_input', drive_res['speedMs'] > 8 and drive_res['throttle'] > 0.05 and drive_res['kidsHud'] and drive_res['s'] > 150, drive_res)
        check('kids_auto_gas_enforces_automatic_gears', drive_res['autoGear'] is True and drive_res['maxGear'] >= 3 and drive_res['speedAfter15'] > 35, drive_res)
        # Kids comic graphics active + verified shader links
        pg.evaluate("() => window.__wrKidsGfx.enable(); window.__wrKidsGfx.reapply();")
        pg.wait_for_timeout(400)
        gfx = pg.evaluate("""() => {
          const r = window.rally, gl = r.g.renderer.getContext();
          const progs = r.g.renderer.info.programs || [];
          let unlinked = 0;
          for (const p of progs) if (!gl.getProgramParameter(p.program, gl.LINK_STATUS)) unlinked++;
          return { applied: window.__wrKidsGfx.isApplied(), unlinked, ao: r.g.post.settings.ao, dof: r.g.post.settings.dof, filter: document.getElementById('view').style.filter };
        }""")
        check('kids_comic_graphics_active_no_shader_errors', gfx['applied'] and gfx['unlinked'] == 0 and gfx['ao'] == 0 and gfx['filter'] != '', gfx)

        # Comic toggle A/B visual difference on the exact same camera pose + props/coins untouched
        from PIL import Image
        import numpy as np

        pg.evaluate("""() => {
          const r = window.rally, st = r.flow.stage, sFix = (st.startS || 0) + 52;
          window.__comicTestS = sFix;
          const v = r.g.actor.v;
          v.reset(sFix, 0); v.hold = true; r.input.held.clear();
          for (let i = 0; i < 30; i++) r.g.frame(1/60, 'move');
          window.__wrKidsGfx.enable();
        }""")
        pg.wait_for_timeout(800)
        pg.evaluate("() => { const v = window.rally.g.actor.v; v.reset(window.__comicTestS, 0); v.hold = true; for (let i = 0; i < 20; i++) window.rally.g.frame(1/60, 'move'); }")
        pg.wait_for_timeout(250)
        on_state = pg.evaluate("() => ({ style: window.__wrKidsGfx.isStyleApplied(), props: window.__wrKidsGfx.debugObjects().length, coins: window.__wrKidsGfx.getStats().coins, s: window.rally.g.actor.s })")
        pg.screenshot(path=str(out / 'comic_ab_on.png'))

        # Toggle via real Kids menu button (proves button wiring, not just API)
        pg.click('#wrKidsHud [data-k="menu"]')
        pg.wait_for_selector('#wrKidsMenu.on', timeout=10000)
        pg.click('#kmToggleGfx')
        pg.click('#kmCloseMenuBtn')
        pg.wait_for_timeout(1000)
        pg.evaluate("() => { const v = window.rally.g.actor.v; v.reset(window.__comicTestS, 0); v.hold = true; window.rally.input.held.clear(); for (let i = 0; i < 20; i++) window.rally.g.frame(1/60, 'move'); }")
        pg.wait_for_timeout(250)
        off_state = pg.evaluate("() => ({ style: window.__wrKidsGfx.isStyleApplied(), enabled: window.__wrKidsGfx.isEnabled(), appliedProps: window.__wrKidsGfx.isApplied(), props: window.__wrKidsGfx.debugObjects().length, coins: window.__wrKidsGfx.getStats().coins, filter: document.getElementById('view').style.filter, s: window.rally.g.actor.s })")
        pg.screenshot(path=str(out / 'comic_ab_off.png'))

        im_on = np.asarray(Image.open(out / 'comic_ab_on.png').convert('RGB'), dtype=np.int16)
        im_off = np.asarray(Image.open(out / 'comic_ab_off.png').convert('RGB'), dtype=np.int16)
        diff = np.abs(im_on - im_off)
        mean_diff = float(diff.mean())
        pct_big = float((diff.max(axis=2) > 40).mean() * 100)
        Image.fromarray(np.clip(diff.max(axis=2) * 3, 0, 255).astype('uint8')).save(out / 'comic_ab_diff.png')
        diff_info = {'meanDiff': round(mean_diff, 2), 'pctPixelsDiffGt40': round(pct_big, 1), 'on': on_state, 'off': off_state}
        check('comic_toggle_off_keeps_items_and_coins', on_state['style'] is True and off_state['style'] is False and off_state['enabled'] is False and off_state['appliedProps'] is True and on_state['props'] == off_state['props'] and off_state['props'] > 10 and on_state['coins'] == off_state['coins'] and off_state['filter'] == '', diff_info)
        check('comic_toggle_produces_strong_visible_pixel_difference', mean_diff >= 10 and pct_big >= 15 and abs(on_state['s'] - off_state['s']) < 2.0, diff_info)

        car_iso = pg.evaluate("""() => {
          window.__wrKidsGfx.enable();
          const r = window.rally, carMats = new Set();
          r.theatre.car.group.traverse(o => {
            if (!o.isMesh) return;
            (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m && carMats.add(m));
          });
          const isCel = (m) => { try { return String(m.customProgramCacheKey && m.customProgramCacheKey()).indexOf('wrKidsCel2|') === 0; } catch (e) { return false; } };
          let patchedCarMats = 0;
          carMats.forEach(m => { if (isCel(m)) patchedCarMats++; });
          let patchedTransparent = 0, patchedWorld = 0;
          r.theatre.world.scene.traverse(o => {
            if (!o.isMesh) return;
            (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
              if (!m) return;
              if (m.transparent && isCel(m)) patchedTransparent++;
              if (!m.transparent && isCel(m) && !carMats.has(m)) patchedWorld++;
            });
          });
          return { carMats: carMats.size, patchedCarMats, patchedTransparent, patchedWorld };
        }""")
        check('comic_style_keeps_car_wheel_and_transparent_materials_unpatched',
              car_iso['patchedCarMats'] == 0 and car_iso['patchedTransparent'] == 0 and car_iso['patchedWorld'] > 50 and car_iso['carMats'] > 5,
              car_iso)

        pg.evaluate("() => { window.__wrKidsGfx.enable(); window.rally.g.actor.v.hold = false; }")
        pg.wait_for_timeout(400)
        # Mario-Kart elements: item box gives turbo, coin increments counter, exact cleanup
        mb = pg.evaluate("""async () => {
          const item = window.__wrKidsGfx.debugTargets().item, v = window.rally.g.actor.v;
          const gl = window.rally.g.renderer.getContext();
          while (gl.getError() !== 0) {}
          v.reset(item.sPos, item.lane); v.hold = false; window.rally.input.held.clear();
          for (let i=0;i<25;i++) { window.rally.g.frame(1/60, 'move'); await new Promise(r => setTimeout(r, 15)); if (window.__wrKidsGfx.getStats().turbos > 0) break; }
          const coin = window.__wrKidsGfx.debugTargets().coin, before = window.__wrKidsGfx.getStats().coins;
          v.reset(coin.sPos, coin.lane); v.hold = false;
          for (let i=0;i<25;i++) { window.rally.g.frame(1/60, 'move'); await new Promise(r => setTimeout(r, 15)); if (window.__wrKidsGfx.getStats().coins > before) break; }
          // Settle through a real animation frame and verify a fresh clean render frame raises no GL error
          await new Promise(r => requestAnimationFrame(() => r()));
          window.rally.g.frame(1/60, true);
          while (gl.getError() !== 0) {}
          await new Promise(r => requestAnimationFrame(() => r()));
          window.rally.g.frame(1/60, true);
          const progs = window.rally.g.renderer.info.programs || [];
          let unlinked = 0;
          for (const p of progs) if (!gl.isProgram(p.program) || !gl.getProgramParameter(p.program, gl.LINK_STATUS)) unlinked++;
          const glErr = gl.getError();
          return { stats: window.__wrKidsGfx.getStats(), hudCoins: document.getElementById('wrKidsCoins').textContent, glErr, unlinked };
        }""")
        check('kids_mario_kart_item_turbo_and_coins_work', mb['stats']['turbos'] >= 1 and mb['stats']['coins'] >= 1 and 'Münzen:' in mb['hudCoins'] and mb['glErr'] == 0 and mb['unlinked'] == 0, mb)

        # Big, dense, clearly visible coin trails on track
        coin_vis = pg.evaluate("""() => {
          const r = window.rally, st = r.flow.stage;
          let s0 = (st.startS || 0) + 90;
          while (Math.abs(((Math.round(s0 / 65) % 3) - 1) * 2.1) > 0.2) s0 += 65;
          const v = r.g.actor.v; v.reset(s0 - 26, 0); v.hold = true; r.input.held.clear();
          for (let i = 0; i < 25; i++) r.g.frame(1/60, 'move');
          return { total: window.__wrKidsGfx.getStats().coinsTotal, near: window.__wrKidsGfx.debugTargets().nearCoins };
        }""")
        pg.wait_for_timeout(2800)
        pg.evaluate("() => { const v = window.rally.g.actor.v; v.hold = true; for (let i = 0; i < 8; i++) window.rally.g.frame(1/60, 'move'); }")
        pg.screenshot(path=str(out / 'kids_coins_visible.png'))
        check('kids_big_coin_lines_visible_near_car', coin_vis['total'] >= 450 and coin_vis['near'] >= 14, coin_vis)
        pg.evaluate("() => { window.rally.g.actor.v.hold = false; }")
        check('kids_zero_time_penalty_rules', drive_res['penalty'] == 0, drive_res['penalty'])

        # Test Smart Steering guardrail at road edge: place car at d = +7.5 (far right) with no steer input
        steer_res = pg.evaluate("""() => {
          const r = window.rally, a = r.g.actor, v = a.v;
          v.reset(2200, 7.5); v.hold = false;
          for (let i = 0; i < 5; i++) r.g.frame(1 / 60, 'move');
          const d0 = Math.abs(a.d);
          for (let i = 0; i < 60 * 3; i++) r.g.frame(1 / 60, 'move');
          return { dStart: d0, dEnd: a.d, absDEnd: Math.abs(a.d), s: a.s, speed: v.speed };
        }""")
        check('kids_smart_steering_pulls_back_to_road', abs(steer_res['dEnd']) < steer_res['dStart'] - 0.5, steer_res)

        # No penalties even on reset command
        pen_after_reset = pg.evaluate("""() => {
          const r = window.rally;
          r.flow.handle({ type: 'command', name: 'reset' });
          for (let i = 0; i < 30; i++) r.g.frame(1 / 60, 'move');
          return r.state().run ? r.state().run.penalty : null;
        }""")
        check('kids_reset_command_zero_penalty', pen_after_reset == 0, pen_after_reset)
        pg.screenshot(path=str(out / 'kids_driving.png'))

        # Kids HUD toggle Auto-Gas off -> car decelerates without input
        pg.click('#wrKidsHud [data-k="gas"]')
        pg.wait_for_timeout(200)
        off_check = pg.evaluate("""() => {
          const r = window.rally;
          r.g.actor.v.hold = false;
          r.input.held.clear();
          const s0 = r.input.drive.throttle;
          for (let i = 0; i < 60 * 2; i++) r.g.frame(1 / 60, 'move');
          return { autoGasState: window.__wrKids.state().autoGas, btnTxt: document.querySelector('#wrKidsHud [data-k="gas"]').innerText, throttle: r.input.drive.throttle };
        }""")
        check('kids_auto_gas_toggle_off', not off_check['autoGasState'] and 'aus' in off_check['btnTxt'] and off_check['throttle'] < 0.05, off_check)
        pg.click('#wrKidsHud [data-k="gas"]')  # back on

        # Open Kids level menu via HUD button -> holds car -> switch to Sri Lanka level
        pg.click('#wrKidsHud [data-k="menu"]')
        pg.wait_for_selector('#wrKidsMenu.on', timeout=10000)
        hold_state = pg.evaluate("() => window.rally.g.actor.v.hold")
        check('kids_strecken_button_opens_menu_and_holds_car', hold_state is True)
        pg.click('[data-go="srilanka"]')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'srilanka'", timeout=120000)
        check('kids_switch_to_srilanka_level', True)

        # Switch back to Classic via public API (also test chooser path)
        pg.evaluate("() => window.__wrKids.setMode('classic')")
        pg.wait_for_function("() => !window.__wrKids.isActive() && window.rally.ui.screen === 'menu'", timeout=60000)
        check('switch_back_to_classic_restores_menu', True)
        pg.wait_for_timeout(500)
        gfx_rest = pg.evaluate("""() => {
          const r = window.rally;
          return { gfxApplied: window.__wrKidsGfx.isApplied(), ao: r.g.post.settings.ao, filter: document.getElementById('view').style.filter };
        }""")
        check('comic_graphics_restored_off_in_classic', gfx_rest['gfxApplied'] is False and gfx_rest['ao'] == 1 and gfx_rest['filter'] == '', gfx_rest)
        # Verify classic drive does NOT auto-gas
        pg.evaluate("""async () => { await window.rally.drive({ course: 'srilanka', reverse: false, condition: 'clear', car: 'vesper', s: 500 }); }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud'", timeout=120000)
        classic_th = pg.evaluate("""() => {
          const r = window.rally;
          r.g.actor.v.hold = false;
          r.input.held.clear();
          for (let i = 0; i < 120; i++) r.g.frame(1 / 60, 'move');
          return r.input.drive.throttle;
        }""")
        check('classic_mode_no_auto_gas_regression', classic_th < 0.05, classic_th)

        # Fresh load -> choose Classic in chooser
        pg.close()
        pg2 = ctx.new_page()
        pg2.goto(args.base, wait_until='domcontentloaded')
        pg2.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        if pg2.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg2.click('#wrAuthSkip')
            pg2.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
        pg2.click('#mcPickClassic')
        pg2.wait_for_function("() => window.rally.ui.screen === 'menu' && !window.__wrKids.isActive()", timeout=30000)
        sw_visible = pg2.evaluate("() => { const b = document.getElementById('wrBtnModeSwitch'); return b && b.textContent; }")
        check('chooser_classic_choice_and_switch_button_present', isinstance(sw_visible, str) and 'Kids' in sw_visible, sw_visible)

        # iPhone portrait chooser visual + tap Kids
        mctx = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
        mpg = mctx.new_page()
        mpg.goto(args.base, wait_until='domcontentloaded')
        mpg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        mpg.wait_for_timeout(600)
        if mpg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            mpg.tap('#wrAuthSkip')
            mpg.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
        mpg.screenshot(path=str(out / 'chooser_iphone_portrait.png'))
        mpg.tap('#mcPickKids')
        mpg.wait_for_selector('#wrKidsMenu.on', timeout=10000)
        mpg.screenshot(path=str(out / 'kids_menu_iphone_portrait.png'))
        overflow = mpg.evaluate("() => ({ x: document.documentElement.scrollWidth - window.innerWidth, cardH: document.querySelector('.mc-card') })")
        check('kids_menu_fits_iphone_portrait', overflow['x'] <= 0, overflow)
        mctx.close()

        check('kids_zero_console_and_page_errors', len(errs) == 0, errs[:8])
        browser.close()

    passed = all(v['ok'] for v in checks.values())
    (out / 'summary.json').write_text(json.dumps({'passed': passed, 'checks': checks}, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': passed, 'failed': failed}, indent=2), flush=True)
    return 0 if passed else 1


if __name__ == '__main__':
    raise SystemExit(main())
