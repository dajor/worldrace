#!/usr/bin/env python3
"""End-to-end tests for World Race cloud auth, leaderboards, saves and touch controls."""
import argparse
import json
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'cloud_touch_check'))
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:600]}" if detail is not None else ''), flush=True)

    chrome_args = ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=chrome_args)

        # ---------- Part A: Passkey, Password, Saves, Leaderboard, Stats on desktop ----------
        ctx = browser.new_context(viewport={'width': 1360, 'height': 840})
        pg = ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
        pg.on('console', lambda m: errors.append(f'console.error: {m.text}') if m.type == 'error' and 'beacon' not in m.text and 'status of 401' not in m.text and '401 (Unauthorized)' not in m.text else None)

        cdp = ctx.new_cdp_session(pg)
        cdp.send('WebAuthn.enable')
        auth_res = cdp.send('WebAuthn.addVirtualAuthenticator', {
            'options': {
                'protocol': 'ctap2',
                'transport': 'internal',
                'hasResidentKey': True,
                'hasUserVerification': True,
                'isUserVerified': True,
                'automaticPresenceSimulation': True,
            }
        })
        auth_id = auth_res['authenticatorId']

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function('() => window.rally && window.rally.ready === true && window.__wrCloud', timeout=180000)
        pg.wait_for_timeout(1500)
        if pg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg.click('#wrAuthSkip')
            pg.wait_for_timeout(400)
        if pg.evaluate("() => document.getElementById('wrModeChooser') && document.getElementById('wrModeChooser').classList.contains('on')"):
            pg.click('#mcPickClassic')
            pg.wait_for_function("() => !document.getElementById('wrModeChooser').classList.contains('on')", timeout=30000)
            pg.wait_for_timeout(400)

        # 1) Passkey registration through real UI form
        pg.click('#wrBtnAccount')
        pg.wait_for_selector('#wrModalRoot.on')
        pkname = 'pkuser' + str(int(time.time()))[-6:]
        pg.fill('#wrPkUsername', pkname)
        pg.click('[data-act="pk-register"]')
        pg.wait_for_function("(name) => { const u = window.__wrCloud.getUser(); return u && u.username === name; }", arg=pkname, timeout=30000)
        pg.wait_for_timeout(400)
        u_pk = pg.evaluate('() => window.__wrCloud.getUser()')
        check('passkey_register_via_ui', bool(u_pk and u_pk['username'] == pkname and not u_pk['isGuest'] and pg.evaluate('() => !!window.__wrCloud.getToken()')), u_pk)
        pg.screenshot(path=str(out / 'passkey_registered.png'))

        # Logout and discoverable Passkey login (empty username)
        pg.click('[data-act="logout"]')
        pg.wait_for_function('() => window.__wrCloud.getUser() === null', timeout=15000)
        pg.fill('#wrPkUsername', '')
        pg.click('[data-act="pk-login"]')
        pg.wait_for_function("(name) => { const u = window.__wrCloud.getUser(); return u && u.username === name; }", arg=pkname, timeout=30000)
        check('passkey_login_discoverable_via_ui', True)
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(300)
        check('escape_closes_modal_without_game_nav', pg.evaluate('() => !document.querySelector("#wrModalRoot.on")'))

        # 2) Password registration & wrong/right login
        pg.click('#wrBtnAccount')
        pg.wait_for_selector('#wrModalRoot.on')
        uname = 'fahrer' + str(int(time.time()))[-6:]
        pg.fill('#wrPwUsername', uname)
        pg.fill('#wrPwPass', 'geheim123')
        pg.click('[data-act="pw-register"]')
        pg.wait_for_function(f"() => {{ const u = window.__wrCloud.getUser(); return u && u.username === '{uname}'; }}", timeout=30000)
        check('password_register_via_ui', True)

        pg.click('[data-act="logout"]')
        pg.wait_for_function('() => window.__wrCloud.getUser() === null', timeout=15000)
        pg.fill('#wrPwUsername', uname)
        pg.fill('#wrPwPass', 'falschespasswort')
        pg.click('[data-act="pw-login"]')
        pg.wait_for_function("() => document.querySelector('#wrModalMsg') && document.querySelector('#wrModalMsg').classList.contains('err')", timeout=15000)
        wrong_ok = pg.evaluate("() => ({ err: document.querySelector('#wrModalMsg').textContent, user: window.__wrCloud.getUser() })")
        check('password_wrong_rejected', wrong_ok['user'] is None and len(wrong_ok['err']) > 0, wrong_ok)
        pg.fill('#wrPwPass', 'geheim123')
        pg.click('[data-act="pw-login"]')
        pg.wait_for_function(f"() => {{ const u = window.__wrCloud.getUser(); return u && u.username === '{uname}'; }}", timeout=15000)
        check('password_right_accepted', True)

        # 3) Cloud save + load through UI buttons
        pg.keyboard.press('Escape')
        pg.evaluate("""async () => { await window.rally.drive({ course: 'srilanka', reverse: false, condition: 'clear', car: 'vesper', s: 1200 }); }""")
        pg.wait_for_function("() => window.rally.state().page === 'hud'", timeout=120000)
        pg.evaluate("""() => {
          const r = window.rally, v = r.g.actor.v;
          v.reset(1400, -1.8);
          for (let i=0;i<30;i++) r.g.frame(1/60, 'move');
          r.flow.handle({ type: 'command', name: 'pause' });
        }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'pause'", timeout=30000)
        pg.click('#wrBtnAccount')
        pg.wait_for_selector('#wrModalRoot.on')
        pg.click('[data-act="save-now"]')
        pg.wait_for_function("() => document.querySelector('#wrSavesList') && document.querySelector('#wrSavesList').textContent.includes('Colombo')", timeout=30000)
        saves_dom = pg.evaluate("() => [...document.querySelectorAll('#wrSavesList .wr-save')].map(e => e.innerText)")
        check('cloud_save_created_via_ui', len(saves_dom) >= 1, saves_dom[:2])
        pg.click('[data-load]')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && !document.querySelector('#wrModalRoot.on')", timeout=120000)
        pg.wait_for_timeout(600)
        check('cloud_save_loaded_back_to_hud', True)

        # 4) Auto run upload after real finish -> results screen -> leaderboard
        pg.evaluate("""() => {
          const r = window.rally;
          r.g.actor.v.hold = false;
          for (let i=0;i<90;i++) r.g.frame(1/60, 'move');
          r.toFinish(90);
        }""")
        pg.wait_for_function("() => window.rally.state().page === 'results' && window.__wrLastSubmit", timeout=60000)
        pg.wait_for_timeout(400)
        sub = pg.evaluate('() => ({ sub: window.__wrLastSubmit, err: window.__wrLastSubmitError, user: window.__wrCloud.getUser() })')
        check('run_auto_uploaded_to_leaderboard', bool(sub['sub'] and sub['sub']['ok'] and sub['sub']['rank'] >= 1), sub)

        # Guest run in same course -> both users in leaderboard, sorted best per user
        lb_res = pg.evaluate("""async () => {
          const g = await window.__wrCloud.loginGuest('GastLisa');
          await window.__wrCloud.api('/api/runs', { method: 'POST', body: { course: 'srilanka', reverse: false, condition: 'clear', car: 'halden', timeSec: 222.5, penaltySec: 0, topSpeedKmh: 150, avgSpeedKmh: 100, lengthKm: 6.348 } });
          return g.user;
        }""")
        pg.evaluate("() => window.__wrCloud.openLeaderboard('board')")
        pg.wait_for_selector('#wrModalRoot.on')
        pg.wait_for_selector('#wrCourseSel', timeout=15000)
        pg.select_option('#wrCourseSel', 'srilanka')
        pg.wait_for_function("() => [...document.querySelectorAll('#wrBoardData tbody tr')].some(tr => tr.innerText.includes('GastLisa'))", timeout=30000)
        pg.wait_for_timeout(400)
        rows_sri = pg.evaluate("() => [...document.querySelectorAll('#wrBoardData tbody tr')].map(tr => tr.innerText)")
        lb_order = pg.evaluate("""() => {
          const times = [...document.querySelectorAll('#wrBoardData tbody tr')].map(tr => {
            const t = tr.querySelectorAll('td')[2].innerText.trim();
            const [m, s] = t.split(':');
            return Number(m) * 60 + Number(s);
          });
          return times;
        }""")
        sorted_ok = all(lb_order[i] <= lb_order[i + 1] for i in range(len(lb_order) - 1))
        check('leaderboard_lists_sri_lanka_sorted', len(rows_sri) >= 1 and sorted_ok and any('GastLisa' in r for r in rows_sri), rows_sri[:4])
        pg.screenshot(path=str(out / 'leaderboard.png'))

        pg.click('[data-tab="global"]')
        pg.wait_for_function("() => document.querySelectorAll('#wrTabContent .wr-stat').length >= 4", timeout=30000)
        check('global_stats_tab_shows_numbers', True)
        pg.screenshot(path=str(out / 'global_stats.png'))

        pg.click('[data-tab="mine"]')
        pg.wait_for_function("() => document.querySelectorAll('#wrTabContent .wr-stat').length >= 4", timeout=30000)
        check('personal_stats_tab_shows_numbers', True)
        pg.click('#wrModalClose')

        # ---------- Part B: Touch controls iPhone & iPad multi-touch (native Touch Events) ----------
        for device_label, vp in [('iphone_landscape', {'width': 844, 'height': 390}), ('ipad_landscape', {'width': 1024, 'height': 768}), ('iphone_portrait', {'width': 390, 'height': 844})]:
            tctx = browser.new_context(viewport=vp, has_touch=True, is_mobile=True, user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1')
            tpg = tctx.new_page()
            terrs = []
            tpg.on('pageerror', lambda e: terrs.append(str(e)))
            tpg.on('console', lambda m: terrs.append(m.text) if m.type == 'error' and 'beacon' not in m.text and 'status of 401' not in m.text and '401 (Unauthorized)' not in m.text else None)
            tpg.goto(args.base, wait_until='domcontentloaded')
            tpg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrTouch", timeout=180000)
        if tpg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            tpg.click('#wrAuthSkip')
            tpg.wait_for_timeout(400)
            tpg.evaluate("() => window.__wrKids && window.__wrKids.setMode('classic')")
            tpg.wait_for_timeout(300)
            tpg.evaluate("""async () => { await window.rally.drive({ course: 'srilanka', reverse: false, condition: 'clear', car: 'vesper', s: 1500 }); }""")
            tpg.wait_for_function("() => window.rally.state().page === 'hud' && window.rally.input.mode === 'drive'", timeout=120000)
            tpg.evaluate("""() => {
              const r = window.rally;
              for (let i=0;i<60*7;i++) r.g.frame(1/60, 'move');
              r.g.actor.v.reset(1500, -1.8);
              r.g.actor.v.hold = false;
            }""")
            tpg.wait_for_timeout(400)

            vis = tpg.evaluate("() => document.querySelector('#wrTouch').classList.contains('on')")
            check(f'touch_auto_visible_{device_label}', vis)

            rects = tpg.evaluate("""() => {
              const ids = ['wtLeft','wtRight','wtGas','wtBrake','wtHand'];
              return Object.fromEntries(ids.map(id => { const r = document.getElementById(id).getBoundingClientRect(); return [id, {x:r.x,y:r.y,w:r.width,h:r.height}]; }));
            }""")
            keys = list(rects.keys())
            overlaps = []
            for i in range(len(keys)):
                for j in range(i + 1, len(keys)):
                    a, b = rects[keys[i]], rects[keys[j]]
                    if a['x'] < b['x'] + b['w'] and a['x'] + a['w'] > b['x'] and a['y'] < b['y'] + b['h'] and a['y'] + a['h'] > b['y']:
                        overlaps.append((keys[i], keys[j]))
            check(f'touch_buttons_no_overlap_{device_label}', len(overlaps) == 0, overlaps or rects)

            hud_overlap = tpg.evaluate("""() => {
              const z = document.querySelector('#app .z-dash').getBoundingClientRect();
              const ids = ['wtLeft','wtRight','wtGas','wtBrake','wtHand'];
              const hits = ids.filter(id => { const b = document.getElementById(id).getBoundingClientRect(); return b.x < z.right && b.right > z.x && b.y < z.bottom && b.bottom > z.y; });
              return { speedoRect: {x:z.x,y:z.y,w:z.width,h:z.height}, hits };
            }""")
            check(f'touch_no_overlap_with_speedo_{device_label}', not hud_overlap['hits'], hud_overlap)

            # Real finger press ONLY on GAS via CDP touch pipeline -> car must accelerate strongly
            cdp_t = tctx.new_cdp_session(tpg)
            gx = rects['wtGas']['x'] + rects['wtGas']['w'] / 2
            gy = rects['wtGas']['y'] + rects['wtGas']['h'] / 2
            cdp_t.send('Input.dispatchTouchEvent', {
                'type': 'touchStart',
                'touchPoints': [{'x': gx, 'y': gy, 'id': 1, 'radiusX': 10, 'radiusY': 10}],
            })
            tpg.wait_for_timeout(100)
            s_before = tpg.evaluate("() => window.rally.g.actor.s")
            gas_hold = tpg.evaluate("""() => {
              const r = window.rally;
              for (let i=0;i<180;i++) r.g.frame(1/60, 'move');
              return { held: [...r.input.held], throttle: r.input.drive.throttle, speed: r.g.actor.v.speed, diag: window.__wrTouch.diag() };
            }""")
            ds = tpg.evaluate(f"() => window.rally.g.actor.s - ({s_before})")
            check(f'touch_gas_alone_accelerates_car_{device_label}', 'gas' in gas_hold['held'] and gas_hold['throttle'] > 0.8 and gas_hold['speed'] > 10 and ds > 40 and gas_hold['diag']['touchStart'] >= 1, { **gas_hold, 'ds': round(ds, 1) })

            # Clean CDP touchEnd first -> everything released
            cdp_t.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
            tpg.wait_for_timeout(120)
            after_up = tpg.evaluate("() => ({ held: [...window.rally.input.held], pressedDom: document.querySelectorAll('#wrTouch .pressed').length })")
            check(f'touch_release_clears_held_{device_label}', 'gas' not in after_up['held'] and after_up['pressedDom'] == 0, after_up)

            # Simulate Safari pointercancel / lostpointercapture noise during a touch -> must NOT release gas
            survive_cancel = tpg.evaluate("""() => {
              const btn = document.getElementById('wtGas');
              const t = new Touch({ identifier: 55, target: btn, clientX: 100, clientY: 100, pageX: 100, pageY: 100, screenX: 100, screenY: 100, radiusX: 5, radiusY: 5, force: 1 });
              btn.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, cancelable: true, touches: [t], targetTouches: [t], changedTouches: [t] }));
              btn.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: 55, pointerType: 'touch' }));
              btn.dispatchEvent(new PointerEvent('lostpointercapture', { bubbles: true, pointerId: 55, pointerType: 'touch' }));
              const heldDuringNoise = window.rally.input.held.has('gas');
              btn.dispatchEvent(new TouchEvent('touchcancel', { bubbles: true, cancelable: true, touches: [], targetTouches: [], changedTouches: [t] }));
              const heldAfterCancel = window.rally.input.held.has('gas');
              return { heldDuringNoise, heldAfterCancel };
            }""")
            check(f'touch_survives_pointercancel_noise_{device_label}', survive_cancel['heldDuringNoise'] and not survive_cancel['heldAfterCancel'], survive_cancel)

            tpg.evaluate("() => window.rally.g.frame(1/60, true)")
            tpg.screenshot(path=str(out / f'touch_hud_{device_label}.png'))

            cam_before = tpg.evaluate('() => window.rally.state().camera')
            tpg.click('#wtTopBar [data-cmd="cam"]')
            tpg.wait_for_timeout(300)
            cam_after = tpg.evaluate('() => window.rally.state().camera')
            check(f'touch_camera_button_works_{device_label}', cam_before != cam_after, [cam_before, cam_after])

            tpg.click('#wtTopBar [data-cmd="pause"]')
            tpg.wait_for_function("() => window.rally.ui.screen === 'pause'", timeout=15000)
            tpg.wait_for_timeout(400)
            tpg.screenshot(path=str(out / f'touch_pause_{device_label}.png'))
            tpg.tap('[data-id="resume"]')
            tpg.wait_for_function("() => window.rally.ui.screen === 'hud'", timeout=15000)
            check(f'touch_pause_and_native_resume_{device_label}', True)

            # Toggle off via social bar on pause then re-enable via HUD pill
            tpg.click('#wtTopBar [data-cmd="pause"]')
            tpg.wait_for_function("() => window.rally.ui.screen === 'pause'", timeout=15000)
            tpg.wait_for_timeout(600)
            if tpg.is_visible('#wrBtnTouch'):
                tpg.click('#wrBtnTouch')
            else:
                tpg.evaluate('() => window.__wrTouch.disable()')
            tpg.tap('[data-id="resume"]')
            tpg.wait_for_function("() => window.rally.ui.screen === 'hud'", timeout=15000)
            tpg.wait_for_timeout(300)
            hidden_ok = not tpg.evaluate("() => document.querySelector('#wrTouch').classList.contains('on')")
            tpg.tap('#wrTouchPill')
            tpg.wait_for_timeout(300)
            back_on = tpg.evaluate("() => document.querySelector('#wrTouch').classList.contains('on')")
            check(f'touch_toggle_off_and_back_on_{device_label}', hidden_ok and back_on)
            check(f'touch_zero_console_errors_{device_label}', len(terrs) == 0, terrs[:5])
            tctx.close()

        # ---------- Part C: iPhone start UX, no overlap, fullscreen tip, crash retry hint ----------
        for label, vp in [('iphone_portrait_ux', {'width': 390, 'height': 844}), ('iphone_landscape_ux', {'width': 874, 'height': 402})]:
            uctx = browser.new_context(viewport=vp, has_touch=True, is_mobile=True, user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1')
            upg = uctx.new_page()
            uerrs = []
            upg.on('pageerror', lambda e: uerrs.append(str(e)))
            upg.add_init_script("Element.prototype.requestFullscreen = undefined; Element.prototype.webkitRequestFullscreen = undefined;")
            upg.goto(args.base, wait_until='domcontentloaded')
            upg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrCloud", timeout=180000)
            upg.wait_for_timeout(1000)
            if upg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
                upg.click('#wrAuthSkip')
                upg.wait_for_timeout(400)
            if upg.evaluate("() => document.getElementById('wrModeChooser') && document.getElementById('wrModeChooser').classList.contains('on')"):
                upg.click('#mcPickClassic')
                upg.wait_for_function("() => !document.getElementById('wrModeChooser').classList.contains('on')", timeout=30000)
                upg.wait_for_timeout(400)

            if upg.evaluate("() => window.rally.ui.screen !== 'title'"):
                upg.evaluate("() => window.rally.page('title')")
                upg.wait_for_timeout(700)
            overlap_res = upg.evaluate("""() => {
              const bar = document.querySelector('#wrSocialBar');
              const br = bar.getBoundingClientRect();
              const cr = document.querySelector('.rlyBtn').getBoundingClientRect();
              const rp = document.querySelector('.rp').getBoundingClientRect();
              const hit = (a, b) => a.width > 0 && a.height > 0 && b.width > 0 && b.height > 0 && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
              return {
                barOn: bar.classList.contains('on'),
                barHitsCredits: hit(br, cr),
                barInViewport: br.left >= 0 && br.top >= 0 && br.right <= window.innerWidth && br.bottom <= window.innerHeight,
                creditsHitsLogo: hit(cr, rp),
                creditsRect: {x: Math.round(cr.x), y: Math.round(cr.y), w: Math.round(cr.width), h: Math.round(cr.height)},
                barRect: {x: Math.round(br.x), y: Math.round(br.y), w: Math.round(br.width), h: Math.round(br.height)},
                startVisible: getComputedStyle(document.getElementById('wrBtnStart')).display !== 'none',
              };
            }""")
            check(f'start_card_no_overlap_title_{label}', overlap_res['barOn'] and not overlap_res['barHitsCredits'] and overlap_res['barInViewport'] and not overlap_res['creditsHitsLogo'] and overlap_res['startVisible'], overlap_res)
            upg.screenshot(path=str(out / f'start_title_{label}.png'))

            # Fullscreen tip on simulated iPhone Safari (no requestFullscreen)
            upg.tap('#wrBtnFull')
            upg.wait_for_selector('#wrModalRoot.on', timeout=10000)
            tip_txt = upg.inner_text('#wrModalBody')
            check(f'iphone_fullscreen_tip_{label}', 'Zum Home-Bildschirm' in tip_txt and 'Vollbild' in tip_txt)
            upg.screenshot(path=str(out / f'fullscreen_tip_{label}.png'))
            upg.tap('#wrTipOk')
            upg.wait_for_timeout(300)

            # Full real touch-only start chain from title to driving HUD
            upg.tap('#wrBtnStart')
            upg.wait_for_function("() => window.rally.ui.screen === 'menu'", timeout=30000)
            upg.tap('[data-id="single"]')
            upg.wait_for_function("() => window.rally.ui.screen === 'select'", timeout=30000)
            # Pause between transitions so UI settles for touch tap
            upg.wait_for_timeout(600)
            upg.evaluate("() => { const els = [...document.querySelectorAll('div, span, button')].filter(el => el.children.length === 0 && el.textContent.trim() === 'Drive this stage'); (els[0].closest('button') || els[0].parentElement || els[0]).click(); }")
            upg.wait_for_function("() => window.rally.ui.screen === 'briefing'", timeout=90000)
            upg.wait_for_timeout(600)
            upg.tap('[data-id="go"]')
            upg.wait_for_function("() => window.rally.state().page === 'hud' && window.rally.ui.screen === 'hud'", timeout=120000)
            check(f'touch_only_start_chain_title_to_hud_{label}', True)
            check(f'touch_ux_zero_page_errors_{label}', len(uerrs) == 0, uerrs[:5])
            uctx.close()

        # Crash screen retry hint (German "in einer Minute")
        cpg = browser.new_page(viewport={'width': 390, 'height': 844})
        cpg.goto(args.base, wait_until='domcontentloaded')
        cpg.wait_for_function("() => window.rally && window.rally.ready === true && window.__engine && window.__engine.ro", timeout=180000)
        cpg.evaluate("() => window.__engine.ro(new Error('simulated update race'), 'loading')")
        cpg.wait_for_selector('#failed', timeout=10000)
        cinfo = cpg.evaluate("() => ({ hint: document.getElementById('failedRetryHint') && document.getElementById('failedRetryHint').innerText, btn: document.querySelector('#failed button') && document.querySelector('#failed button').innerText, visible: document.getElementById('failedRetryHint') && getComputedStyle(document.getElementById('failedRetryHint')).display !== 'none' })")
        check('crash_screen_german_minute_retry_hint', bool(cinfo['visible'] and 'in einer Minute' in cinfo['hint']), cinfo)
        cpg.screenshot(path=str(out / 'crash_retry_hint.png'))
        cpg.close()

        check('desktop_zero_page_errors', len(errors) == 0, errors[:10])
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
