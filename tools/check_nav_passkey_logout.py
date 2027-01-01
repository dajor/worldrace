#!/usr/bin/env python3
"""E2E tests for auth/passkey attach & prewarm, visible logout, shell overlays and Kids navigation sitemap."""
import argparse
import json
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'nav_passkey_logout'))
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:500]}" if detail is not None else ''), flush=True)

    chrome_args = ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--autoplay-policy=no-user-gesture-required']

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=chrome_args)
        ctx = browser.new_context(viewport={'width': 402, 'height': 874}, has_touch=True, is_mobile=True, device_scale_factor=2, locale='de-DE')
        pg = ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))

        cdp = ctx.new_cdp_session(pg)
        cdp.send('WebAuthn.enable')
        cdp.send('WebAuthn.addVirtualAuthenticator', {
            'options': {
                'protocol': 'ctap2', 'transport': 'internal', 'hasResidentKey': True,
                'hasUserVerification': True, 'isUserVerified': True, 'automaticPresenceSimulation': True,
            }
        })

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function('() => window.rally && window.rally.ready === true && window.__wrCloud && window.__wrKids && window.__wrAuthGate', timeout=180000)
        pg.wait_for_timeout(800)

        # 1) AuthGate first screen exclusivity & simulated iOS keyboard viewport
        a1 = pg.evaluate("""() => {
          const gate = document.getElementById('wrAuthGate');
          const mc = document.getElementById('wrModeChooser');
          const mcDisplay = getComputedStyle(mc).display;
          const g = gate.getBoundingClientRect();
          const hitCenter = gate.contains(document.elementFromPoint(innerWidth / 2, Math.min(innerHeight - 20, g.top + g.height - 12)));
          return { gateOpen: window.__wrAuthGate.isOpen(), mcOn: mc.classList.contains('on'), mcDisplay, hitCenter, sitemapCurrent: window.__wrSitemap().current };
        }""")
        check('authgate_exclusive_covers_modechooser', a1['gateOpen'] and (not a1['mcOn'] or a1['mcDisplay'] == 'none') and a1['hitCenter'] and a1['sitemapCurrent'] == 'auth', a1)

        kb = pg.evaluate("""() => {
          const root = document.documentElement;
          const oldH = root.style.getPropertyValue('--wr-vh'), oldT = root.style.getPropertyValue('--wr-vt');
          root.style.setProperty('--wr-vh', '430px');
          root.style.setProperty('--wr-vt', '210px');
          const gate = document.getElementById('wrAuthGate');
          const r = gate.getBoundingClientRect();
          const yProbe = 210 + 430 - 8;
          const el = document.elementFromPoint(innerWidth / 2, yProbe);
          const inside = gate.contains(el);
          const belowVis = 210 + 430 + 20;
          const elBelow = document.elementFromPoint(innerWidth / 2, Math.min(innerHeight - 1, belowVis));
          root.style.setProperty('--wr-vh', oldH || innerHeight + 'px');
          root.style.setProperty('--wr-vt', oldT || '0px');
          return { top: r.top, h: r.height, inside, gateBottom: r.bottom, yProbe, belowTag: elBelow && (elBelow.id || elBelow.tagName) };
        }""")
        check('authgate_tracks_visual_viewport_offset_on_keyboard', abs(kb['top'] - 210) < 2 and kb['inside'] and abs(kb['gateBottom'] - 640) < 2, kb)

        # 1b) Leaderboard link on first screen (AuthGate) opens modal on top and returns to AuthGate on close
        bbtn = pg.evaluate("""() => {
          const b = document.getElementById('wrAuthBoardBtn');
          const r = b.getBoundingClientRect(), g = document.getElementById('wrAuthSkip').getBoundingClientRect();
          const card = document.querySelector('#wrAuthGate .ag-card').getBoundingClientRect();
          return { vis: getComputedStyle(b).display !== 'none' && r.width > 60, h: r.height, inView: r.top >= 0 && r.bottom <= innerHeight, noOverlap: r.top >= g.bottom - 1, cardFit: card.top >= -1 && card.bottom <= innerHeight + 1, label: b.innerText };
        }""")
        check('authgate_board_link_visible_fits_no_overlap', bbtn['vis'] and bbtn['h'] >= 36 and bbtn['inView'] and bbtn['noOverlap'] and bbtn['cardFit'] and len(bbtn['label']) > 3, bbtn)
        pg.click('#wrAuthBoardBtn')
        pg.wait_for_selector('#wrModalRoot.on #wrCommunityStrip [data-k="reg"] b', timeout=20000)
        pg.wait_for_function("() => document.querySelector('#wrCommunityStrip [data-k=\"reg\"] b').textContent.trim() !== '…'", timeout=20000)
        m_over = pg.evaluate("""() => {
          const m = document.getElementById('wrModalRoot'), g = document.getElementById('wrAuthGate');
          const mr = m.getBoundingClientRect();
          const topEl = document.elementFromPoint(mr.left + mr.width / 2, mr.top + 30);
          return { modalZ: Number(getComputedStyle(m).zIndex), gateZ: Number(getComputedStyle(g).zIndex), gateStillOpen: window.__wrAuthGate.isOpen(), modalOnTop: m.contains(topEl) };
        }""")
        check('authgate_board_link_opens_modal_above_authgate', m_over['modalZ'] > m_over['gateZ'] and m_over['gateStillOpen'] and m_over['modalOnTop'], m_over)
        pg.click('#wrModalClose')
        pg.wait_for_function("() => !document.getElementById('wrModalRoot').classList.contains('on')", timeout=10000)
        back_auth = pg.evaluate("() => window.__wrAuthGate.isOpen()")
        check('authgate_board_modal_close_returns_to_authgate', back_auth is True, back_auth)

        # 2) 1-tap Passkey registration with empty username from AuthGate
        pg.click('#wrAuthPkRegister', timeout=15000)
        pg.wait_for_function("() => { const u = window.__wrCloud.getUser(); return u && !u.isGuest && !window.__wrAuthGate.isOpen(); }", timeout=30000)
        u1 = pg.evaluate("() => window.__wrCloud.getUser()")
        pg.wait_for_function("() => { const l = document.getElementById('mcAcctLabel'); return l && l.innerText.includes('Angemeldet als') && getComputedStyle(document.getElementById('mcLogoutBtn')).display !== 'none'; }", timeout=10000)
        mc_after_reg = pg.evaluate("""() => ({
          chooserOn: document.getElementById('wrModeChooser').classList.contains('on'),
          acctLabel: document.getElementById('mcAcctLabel').innerText,
          logoutVisible: getComputedStyle(document.getElementById('mcLogoutBtn')).display !== 'none',
        })""")
        check('authgate_passkey_register_empty_user_auto_username', bool(u1 and u1['username'].startswith('fahrer_')) and mc_after_reg['chooserOn'] and 'Angemeldet als' in mc_after_reg['acctLabel'] and mc_after_reg['logoutVisible'], {'u1': u1, 'mc': mc_after_reg})

        # 3) Logout from Mode Chooser -> back to AuthGate; prewarmed Passkey Login logs back into same account
        pg.click('#mcLogoutBtn')
        pg.wait_for_function("() => window.__wrCloud.getUser() === null && window.__wrAuthGate.isOpen()", timeout=15000)
        pg.wait_for_timeout(1500)  # allow open() prewarm to complete
        pg.click('#wrAuthPkLogin')
        pg.wait_for_function(f"() => {{ const u = window.__wrCloud.getUser(); return u && u.id === '{u1['id']}'; }}", timeout=30000)
        u1_back = pg.evaluate("() => window.__wrCloud.getUser()")
        check('authgate_prewarmed_passkey_login_same_account', u1_back['id'] == u1['id'] and u1_back['username'] == u1['username'], u1_back)

        # 4) Account modal: single logout button, password register, then attach passkey to SAME password account
        pg.click('#mcAcctBtn')
        pg.wait_for_selector('#wrModalRoot.on')
        pg.wait_for_selector('[data-act="pk-attach"]')
        logout_cnt = pg.evaluate("() => document.querySelectorAll('[data-act=\"logout\"]').length")
        pg.click('[data-act="logout"]')
        pg.wait_for_function("() => window.__wrCloud.getUser() === null", timeout=15000)
        modal_still = pg.evaluate("() => document.getElementById('wrModalRoot').classList.contains('on')")
        check('account_modal_single_logout_keeps_login_form_open', logout_cnt == 1 and modal_still and pg.is_visible('#wrPkUsername'), {'count': logout_cnt, 'modalOn': modal_still})

        pwname = 'pw' + str(int(time.time()))[-7:]
        pg.fill('#wrPwUsername', pwname)
        pg.fill('#wrPwPass', 'geheim123')
        pg.click('[data-act="pw-register"]')
        pg.wait_for_function(f"() => {{ const u = window.__wrCloud.getUser(); return u && u.username === '{pwname}'; }}", timeout=15000)
        pw_u = pg.evaluate("() => window.__wrCloud.getUser()")
        pg.click('[data-act="pk-attach"]')
        pg.wait_for_function(f"""() => document.getElementById('wrModalBody') && document.getElementById('wrModalBody').innerText.includes('Passkey (Face ID / Windows Hello) für')""", timeout=30000)
        pg.wait_for_timeout(600)
        attached = pg.evaluate("""async (expectedId) => {
          const u = window.__wrCloud.getUser();
          const me = await window.__wrCloud.api('/api/me');
          return { sameId: u.id === expectedId, username: u.username, passkeyCountMe: me.user.passkeyCount, modalText: document.getElementById('wrModalBody').innerText.slice(0, 240) };
        }""", pw_u['id'])
        check('passkey_attach_keeps_password_account_and_counts_passkey', attached['sameId'] and attached['username'] == pwname and attached['passkeyCountMe'] == 1, attached)
        pg.screenshot(path=str(out / 'account_passkey_attached.png'))
        pg.click('#wrModalClose')
        pg.wait_for_timeout(200)

        # Social bar visible on Classic menu -> logout button visible and works
        pg.click('#mcPickClassic')
        pg.wait_for_function("() => !document.getElementById('wrModeChooser').classList.contains('on')", timeout=30000)
        pg.wait_for_timeout(900)
        sb_logout_vis = pg.evaluate("() => getComputedStyle(document.getElementById('wrBtnLogout')).display !== 'none'")
        check('social_bar_logout_button_visible_when_logged_in', sb_logout_vis, sb_logout_vis)

        # Enter Kids via Mode Chooser button (#wrBtnModeSwitch -> chooser -> #mcPickKids)
        pg.click('#wrBtnModeSwitch')
        pg.wait_for_selector('#wrModeChooser.on')
        pg.click('#mcPickKids')
        pg.wait_for_selector('#wrKidsMenu.on', timeout=15000)
        km_init = pg.evaluate("""() => ({
          kidsActive: window.__wrKids.isActive(), inRun: window.__wrKids.state().inRun,
          closeBtnHidden: getComputedStyle(document.getElementById('kmCloseMenuBtn')).display === 'none',
          sitemap: window.__wrSitemap().current, screen: window.rally.ui.screen,
        })""")
        check('kids_menu_entry_clean_sitemap_state', km_init['kidsActive'] and not km_init['inRun'] and km_init['closeBtnHidden'] and km_init['sitemap'] == 'kidsMenu', km_init)

        # 5) Keyboard shield: events targeting outside overlay do NOT trigger native Einzelrennen/select navigation
        pg.evaluate("""() => { document.body.setAttribute('tabindex', '-1'); document.body.focus(); }""")
        for key in ['ArrowDown', 'Enter', 'Escape', 'Space']:
            pg.keyboard.press(key)
        pg.wait_for_timeout(500)
        shield = pg.evaluate("""() => ({
          kidsMenuOn: document.getElementById('wrKidsMenu').classList.contains('on'),
          kidsActive: window.__wrKids.isActive(), screen: window.rally.ui.screen, sitemap: window.__wrSitemap().current,
        })""")
        check('kids_menu_keyboard_shield_no_native_einzelrennen_jump', shield['kidsMenuOn'] and shield['kidsActive'] and shield['screen'] != 'select', shield)

        # 6) Start Kids level -> Kids HUD, Kids mode survives
        pg.click('[data-go="bavaria"]')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.__wrKids.isActive() && window.__wrKids.state().inRun", timeout=120000)
        # Simulate native pause command during Kids drive -> Kids menu (Kids pause) opens instead of native pause
        pg.evaluate("() => window.rally.flow.handle({ type: 'command', name: 'pause' })")
        pg.wait_for_function("() => document.getElementById('wrKidsMenu').classList.contains('on')", timeout=10000)
        pg.wait_for_timeout(500)
        kp = pg.evaluate("""() => ({
          kidsMenuOn: document.getElementById('wrKidsMenu').classList.contains('on'),
          continueVisible: getComputedStyle(document.getElementById('kmCloseMenuBtn')).display !== 'none',
          resumeAttr: document.getElementById('wrKidsMenu').dataset.resume,
          sitemap: window.__wrSitemap().current,
        })""")
        check('kids_drive_native_pause_routes_to_kids_pause_menu', kp['kidsMenuOn'] and kp['continueVisible'] and kp['resumeAttr'] == '1', kp)
        pg.click('#kmCloseMenuBtn')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && !document.getElementById('wrKidsMenu').classList.contains('on')", timeout=15000)
        res_after_resume = pg.evaluate("() => ({ kidsActive: window.__wrKids.isActive(), inRun: window.__wrKids.state().inRun })")
        check('kids_pause_continue_resumes_same_kids_run', res_after_resume['kidsActive'] and res_after_resume['inRun'], res_after_resume)

        # Real ESC key press on tightest landscape (with Safari bars)
        pg.set_viewport_size({'width': 844, 'height': 335})
        pg.wait_for_timeout(300)
        pg.keyboard.press('Escape')
        pg.wait_for_function("() => document.getElementById('wrKidsMenu').classList.contains('on')", timeout=10000)
        pg.wait_for_timeout(500)
        esc_info = pg.evaluate('''() => {
          const ids = ['kmToggleGas', 'kmToggleAssist', 'kmToggleGfx'];
          const togs = ids.map(id => { const r = document.getElementById(id).getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
          const cb = document.getElementById('kmCloseMenuBtn');
          return { kidsMenuOn: document.getElementById('wrKidsMenu').classList.contains('on'), allTogglesInView: togs.every(Boolean), closeVis: getComputedStyle(cb).display !== 'none' };
        }''')
        check('kids_real_esc_opens_kids_settings_visible_844x335', esc_info['kidsMenuOn'] and esc_info['allTogglesInView'] and esc_info['closeVis'], esc_info)
        pg.click('#kmToggleGas')
        gas_state = pg.evaluate('() => window.__wrKids.state().autoGas')
        pg.click('#kmToggleGas')
        gas_back = pg.evaluate('() => window.__wrKids.state().autoGas')
        check('kids_esc_settings_toggles_work', gas_state is False and gas_back is True, {'afterFirstClick': gas_state, 'afterSecondClick': gas_back})
        pg.click('#kmCloseMenuBtn')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && !document.getElementById('wrKidsMenu').classList.contains('on')", timeout=15000)
        pg.set_viewport_size({'width': 1280, 'height': 800})


        # 7) Kids finish -> Kids result -> "Anderes Level wählen" does NOT go to native Einzelrennen (select)
        pg.evaluate("""() => { const r = window.rally; for (let i=0;i<120;i++) r.g.frame(1/60, 'move'); r.toFinish(90); }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'results' && document.getElementById('wrKidsResult').classList.contains('on')", timeout=60000)
        pg.click('#krOther')
        pg.wait_for_function("() => document.getElementById('wrKidsMenu').classList.contains('on')", timeout=10000)
        pg.wait_for_timeout(600)
        kr_other = pg.evaluate("""() => ({
          kidsMenuOn: document.getElementById('wrKidsMenu').classList.contains('on'),
          nativeScreen: window.rally.ui.screen, kidsActive: window.__wrKids.isActive(),
          continueHidden: getComputedStyle(document.getElementById('kmCloseMenuBtn')).display === 'none',
          sitemap: window.__wrSitemap().current,
        })""")
        check('kids_other_level_never_opens_native_select_einzelrennen', kr_other['kidsMenuOn'] and kr_other['nativeScreen'] != 'select' and kr_other['kidsActive'] and kr_other['continueHidden'], kr_other)

        # 7b) Switching UI from Kids never drops straight to Classic without Kids return path
        pg.evaluate("() => document.getElementById('krClassic').click()")
        pg.wait_for_function("() => document.getElementById('wrModeChooser').classList.contains('on')", timeout=10000)
        pg.wait_for_timeout(600)
        ch_from_kids = pg.evaluate("""() => ({
          chooserOn: document.getElementById('wrModeChooser').classList.contains('on'),
          kidsStillActive: window.__wrKids.isActive(),
          backVisible: (() => { const b = document.getElementById('mcBackKids'); return b.style.display !== 'none' && b.getBoundingClientRect().width > 10; })(),
          boxBottom: Math.round(document.querySelector('#wrModeChooser .mc-box').getBoundingClientRect().bottom), vh: innerHeight,
        })""")
        check('kids_result_switch_button_opens_chooser_with_return_path', ch_from_kids['chooserOn'] and ch_from_kids['kidsStillActive'] and ch_from_kids['backVisible'], ch_from_kids)
        pg.click('#mcBoardBtn')
        pg.wait_for_selector('#wrModalRoot.on #wrCommunityStrip [data-k="reg"] b', timeout=20000)
        ch_board = pg.evaluate("() => document.getElementById('wrModeChooser').classList.contains('on') && Number(getComputedStyle(document.getElementById('wrModalRoot')).zIndex) > Number(getComputedStyle(document.getElementById('wrModeChooser')).zIndex)")
        pg.click('#wrModalClose')
        pg.wait_for_function("() => !document.getElementById('wrModalRoot').classList.contains('on')", timeout=10000)
        ch_after = pg.evaluate("() => document.getElementById('wrModeChooser').classList.contains('on')")
        check('chooser_board_button_opens_modal_and_returns_to_chooser', ch_board is True and ch_after is True, {'during': ch_board, 'after': ch_after})
        pg.click('#mcBackKids')
        pg.wait_for_function("() => document.getElementById('wrKidsMenu').classList.contains('on') && !document.getElementById('wrModeChooser').classList.contains('on')", timeout=10000)
        back_menu_ok = pg.evaluate("() => window.__wrKids.isActive() && window.__wrKids.state().menuOpen")
        check('mc_back_kids_returns_to_kids_menu_not_classic', back_menu_ok is True, back_menu_ok)

        # 8) Kids menu logout button -> AuthGate covers Kids menu, guest continue returns to Kids
        pg.wait_for_function("() => getComputedStyle(document.getElementById('kmLogoutBtn')).display !== 'none'", timeout=15000)
        pg.click('#kmLogoutBtn')
        pg.wait_for_function("() => window.__wrCloud.getUser() === null && window.__wrAuthGate.isOpen()", timeout=15000)
        km_hidden_in_auth = pg.evaluate("() => getComputedStyle(document.getElementById('wrKidsMenu')).display === 'none'")
        pg.click('#wrAuthSkip')
        pg.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
        back_kids = pg.evaluate("""() => ({
          kidsActive: window.__wrKids.isActive(),
          kidsMenuOn: document.getElementById('wrKidsMenu').classList.contains('on'),
        })""")
        check('kids_logout_opens_authgate_then_returns_to_kids', km_hidden_in_auth and back_kids['kidsActive'] and back_kids['kidsMenuOn'], {'hidden': km_hidden_in_auth, **back_kids})

        # Kids result link graph: modal buttons return to Kids result, Nochmal fahren restarts Kids run
        pg.evaluate("async () => { await window.__wrKids.startKidsLevel('forest'); }")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.__wrKids.isActive()", timeout=120000)
        pg.evaluate("() => { const r = window.rally; r.noIntro = true; for (let i=0;i<120;i++) r.g.frame(1/60,'move'); r.toFinish(90); }")
        pg.wait_for_function("() => window.rally.ui.screen === 'results' && document.getElementById('wrKidsResult').classList.contains('on')", timeout=60000)
        pg.click('#krAccountBtn')
        pg.wait_for_selector('#wrModalRoot.on', timeout=15000)
        pg.click('#wrModalClose')
        pg.wait_for_function("() => !document.getElementById('wrModalRoot').classList.contains('on') && document.getElementById('wrKidsResult').classList.contains('on') && window.__wrKids.isActive()", timeout=10000)
        check('kids_result_account_modal_close_returns_to_kids_result', True)
        pg.click('#krBoardBtn')
        pg.wait_for_selector('#wrModalRoot.on', timeout=15000)
        pg.click('#wrModalClose')
        pg.wait_for_function("() => !document.getElementById('wrModalRoot').classList.contains('on') && document.getElementById('wrKidsResult').classList.contains('on') && window.__wrKids.isActive()", timeout=10000)
        check('kids_result_board_modal_close_returns_to_kids_result', True)
        pg.click('#krAgain')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.__wrKids.isActive() && !document.getElementById('wrKidsResult').classList.contains('on')", timeout=120000)
        check('kids_result_krAgain_starts_new_kids_run', True)

        # Switch to Classic -> native menu with Einzelrennen works normally outside Kids
        pg.set_viewport_size({'width': 1280, 'height': 800})
        pg.evaluate("() => window.__wrKids.setMode('classic')")
        pg.wait_for_function("() => window.rally.ui.screen === 'menu' && !window.__wrKids.isActive() && !document.getElementById('wrKidsMenu').classList.contains('on')", timeout=30000)
        pg.wait_for_function("() => { const b = document.getElementById('wrBtnStart'); const r = b.getBoundingClientRect(); return b.innerText.includes('Rennen starten') && r.width > 10 && r.height > 10 && getComputedStyle(b).display !== 'none'; }", timeout=15000)
        pg.click('#wrBtnStart')
        pg.wait_for_function("() => window.rally.ui.screen === 'select'", timeout=30000)
        pg.evaluate("async () => { await window.rally.page('menu'); }")
        pg.wait_for_function("() => window.rally.ui.screen === 'menu'", timeout=30000)
        pg.evaluate("() => rally.flow.go('select')")
        pg.wait_for_function("() => window.rally.ui.screen === 'select'", timeout=30000)
        sel = pg.evaluate("() => ({ screen: window.rally.ui.screen, kidsMenuOn: document.getElementById('wrKidsMenu').classList.contains('on') })")
        check('classic_einzelrennen_select_still_works_outside_kids', sel['screen'] == 'select' and not sel['kidsMenuOn'], sel)

        # 9) Update banner appears for newer live version and can be dismissed without reload
        pg.evaluate("() => { window.__wrDisableAutoReload = true; }")
        pg.route('**/api/version', lambda route: route.fulfill(status=200, content_type='application/json', body='{"version":"9.9.9"}'))
        pg.evaluate("() => document.dispatchEvent(new Event('visibilitychange'))")
        pg.wait_for_selector('#wrUpdateBanner', state='visible', timeout=10000)
        pg.wait_for_timeout(500)
        ub = pg.evaluate("() => document.getElementById('wrUpdateBanner').innerText")
        pg.click('#wrUpdLater')
        pg.wait_for_timeout(200)
        ub_hidden = pg.evaluate("() => getComputedStyle(document.getElementById('wrUpdateBanner')).display === 'none'")
        check('version_update_banner_shows_new_version_and_dismisses', '9.9.9' in ub and ub_hidden, ub)
        pg.unroute('**/api/version')

        check('nav_passkey_logout_zero_page_errors', len(errors) == 0, errors[:10])
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
