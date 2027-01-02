#!/usr/bin/env python3
"""E2E UX checks for trophy name save: clear feedback, no overlap, loading state, error recovery."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'trophy_save_ux'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:500]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel='chrome', headless=True,
            args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = browser.new_context(viewport={'width': 1024, 'height': 768}, has_touch=True)
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'status of 401' not in m.text and 'beacon' not in m.text and '503' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids && window.__wrCloud", timeout=180000)
        pg.evaluate("""() => { if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close(); }""")
        # Register real user via cloud API wrapper so PATCH /api/me has a session
        uname = 'ux' + str(__import__('time').time_ns())[-8:]
        reg = pg.evaluate("""async (u) => {
          const d = await window.__wrCloud.loginPassword(u, 'Passwort123!', true);
          const m = await window.__wrCloud.api('/api/me', { method: 'PATCH', body: { displayName: 'dajor' } });
          return { ok: !!(m && m.user && m.user.displayName === 'dajor') };
        }""", uname)
        if not reg['ok']:
            check('ux_test_account_registered', False, reg)
        pg.evaluate("""async () => {
          await window.__wrKids.setMode('kids');
          await window.__wrKids.startKidsLevel('bavaria');
        }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.__wrKids.isActive()", timeout=120000)
        pg.evaluate("() => { const r = window.rally; for (let i = 0; i < 120; i++) r.g.frame(1/60, 'move'); r.toFinish(90); }")
        pg.wait_for_function("() => window.rally.ui.screen === 'results' && window.__wrKids.isActive()", timeout=60000)
        pg.wait_for_function("() => { const s = window.__wrCloud.getTrophyState(); return s.status === 'done' && s.mode === 'kids'; }", timeout=60000)
        pg.wait_for_selector('#krTrophySlot .wr-tr-name', timeout=10000)
        pg.wait_for_timeout(600)

        # 1. Layout & visibility checks at iPad landscape 1024x768 and tight 844x335
        for vp in [{'width': 1024, 'height': 768}, {'width': 844, 'height': 390}, {'width': 844, 'height': 335}]:
            pg.set_viewport_size(vp)
            pg.wait_for_timeout(500)
            lay = pg.evaluate("""() => {
              const slot = document.getElementById('krTrophySlot');
              const msg = slot.querySelector('[data-tr-msg]');
              const mr = msg.getBoundingClientRect(), cs = getComputedStyle(msg);
              const rows = Array.from(slot.querySelectorAll('.wr-tr-row')).slice(0, 3);
              const rowOverlap = rows.some(r => { const nm = r.querySelector('.nm').getBoundingClientRect(), tm = r.querySelector('.tm').getBoundingClientRect(); return nm.width > 2 && tm.left < nm.right - 1; });
              const btns = ['#krAgain', '#krOther', '#krClassic', '#krAccountBtn', '#krBoardBtn'].map(s => document.querySelector(s).getBoundingClientRect());
              const btnInView = btns.every(b => b.top >= -1 && b.bottom <= innerHeight + 1 && b.left >= -1 && b.right <= innerWidth + 1);
              const hdr = slot.querySelector('.wr-tr-hd').getBoundingClientRect(), tr = slot.querySelector('.wr-tr-title').getBoundingClientRect();
              return { msgDisplay: cs.display, msgVisible: mr.height >= 18 && mr.width > 50, msgText: msg.textContent, rowOverlap, btnInView, hdrInsideTitle: tr.bottom <= hdr.bottom + 1, listW: Math.round(slot.querySelector('.wr-tr-list').getBoundingClientRect().width) };
            }""")
            check(f'kids_trophy_layout_clean_no_overlap_{vp["width"]}x{vp["height"]}',
                  lay['msgDisplay'] == 'block' and lay['msgVisible'] and not lay['rowOverlap'] and lay['btnInView'] and lay['listW'] >= 200,
                  lay)
            if vp['width'] == 1024:
                pg.screenshot(path=str(out / 'ux_initial_1024x768.png'))

        pg.set_viewport_size({'width': 1024, 'height': 768})
        pg.wait_for_timeout(300)

        # 2. Unchanged name -> instant clear confirmation (<1s), no network needed
        cur_name = pg.evaluate("() => window.__wrKids && window.__wrCloud.getTrophyState().myName")
        t0 = __import__('time').time()
        pg.click('#krTrophySlot [data-tr-act="save-name"]')
        pg.wait_for_function("() => { const m = document.querySelector('#krTrophySlot [data-tr-msg]'); return m && m.classList.contains('ok'); }", timeout=5000)
        dt_ms = int((__import__('time').time() - t0) * 1000)
        same_st = pg.evaluate("""() => {
          const m = document.querySelector('#krTrophySlot [data-tr-msg]');
          const b = document.querySelector('#krTrophySlot [data-tr-act="save-name"]');
          return { text: m.textContent, bg: getComputedStyle(m).backgroundColor, btnText: b.textContent, btnColor: getComputedStyle(b).backgroundColor, meRow: document.querySelector('#krTrophySlot .wr-tr-row.me').textContent };
        }""")
        check('unchanged_name_click_shows_immediate_green_confirmation', dt_ms < 1500 and 'Gespeichert' in same_st['text'] and same_st['btnText'] == 'Gespeichert ✓', {'ms': dt_ms, **same_st})

        # Wait button label back to Sichern
        pg.wait_for_function("() => document.querySelector('#krTrophySlot [data-tr-act=\"save-name\"]').textContent === 'Sichern'", timeout=6000)

        # 3. Real name change -> saving state + clear success banner + updated list row
        new_name = 'Mira' + uname[-4:]
        pg.fill('#krTrophySlot .wr-tr-name', new_name)
        st_typing = pg.evaluate("() => document.querySelector('#krTrophySlot [data-tr-msg]').classList.contains('ok')")
        check('typing_after_previous_save_clears_stale_ok_banner', st_typing is False, {'stillOk': st_typing})

        pg.click('#krTrophySlot [data-tr-act="save-name"]')
        pg.wait_for_function(f"() => {{ const m = document.querySelector('#krTrophySlot [data-tr-msg]'); return m && m.classList.contains('ok') && m.textContent.includes('{new_name}'); }}", timeout=15000)
        ok_st = pg.evaluate("""(nn) => {
          const m = document.querySelector('#krTrophySlot [data-tr-msg]'), b = document.querySelector('#krTrophySlot [data-tr-act="save-name"]'), inp = document.querySelector('#krTrophySlot .wr-tr-name');
          const meRow = document.querySelector('#krTrophySlot .wr-tr-row.me');
          return { msg: m.textContent, bg: getComputedStyle(m).backgroundColor, btn: b.textContent, inpDisabled: inp.disabled, inpVal: inp.value, rowHasNew: meRow && meRow.innerText.includes(nn), rowFlash: meRow && meRow.classList.contains('just-saved') };
        }""", new_name)
        check('changed_name_save_updates_list_row_and_shows_strong_success_banner',
              ok_st['inpDisabled'] is False and ok_st['inpVal'] == new_name and ok_st['rowHasNew'] and ok_st['rowFlash'] and 'rgb(220, 252, 231)' in ok_st['bg'],
              ok_st)
        pg.screenshot(path=str(out / 'ux_saved_success_1024x768.png'))

        # 4. Simulated network failure on PATCH /api/me -> error banner, input preserved, retry works after recovery
        new_name2 = 'Leo' + uname[-4:]
        def route_handler(route):
            if route.request.method == 'PATCH' and route.request.url.endswith('/api/me'):
                route.fulfill(status=503, content_type='application/json', body=json.dumps({'error': 'Server nicht erreichbar'}))
            else:
                route.continue_()
        pg.route('**/api/me', route_handler)
        pg.fill('#krTrophySlot .wr-tr-name', new_name2)
        pg.click('#krTrophySlot [data-tr-act="save-name"]')
        pg.wait_for_function("() => { const m = document.querySelector('#krTrophySlot [data-tr-msg]'); return m && m.classList.contains('err'); }", timeout=15000)
        pg.wait_for_timeout(200)
        err_st = pg.evaluate("""(typed) => {
          const m = document.querySelector('#krTrophySlot [data-tr-msg]'), b = document.querySelector('#krTrophySlot [data-tr-act="save-name"]'), inp = document.querySelector('#krTrophySlot .wr-tr-name');
          return { msg: m.textContent, color: getComputedStyle(m).backgroundColor, btnDisabled: b.disabled, btnText: b.textContent, inpVal: inp.value, inpDisabled: inp.disabled, kept: inp.value === typed, myNameStillOld: window.__wrCloud.getTrophyState().myName };
        }""", new_name2)
        check('failed_save_shows_red_error_banner_reenables_button_and_keeps_typed_text',
              err_st['kept'] is True and err_st['btnDisabled'] is False and err_st['btnText'] == 'Sichern' and err_st['inpDisabled'] is False and 'rgb(254, 226, 226)' in err_st['color'] and 'erneut' in err_st['msg'],
              err_st)
        pg.screenshot(path=str(out / 'ux_error_banner_1024x768.png'))
        pg.unroute('**/api/me', route_handler)

        # Retry after recovery succeeds
        pg.click('#krTrophySlot [data-tr-act="save-name"]')
        pg.wait_for_function(f"() => {{ const m = document.querySelector('#krTrophySlot [data-tr-msg]'); return m && m.classList.contains('ok') && m.textContent.includes('{new_name2}'); }}", timeout=15000)
        check('retry_after_network_recovery_succeeds_and_keeps_unhandled_errors_clean',
              pg.evaluate(f"() => window.__wrCloud.getTrophyState().myName === '{new_name2}'"), {'myName': new_name2})

        # 5. Empty name -> clear error hint
        pg.fill('#krTrophySlot .wr-tr-name', '   ')
        pg.click('#krTrophySlot [data-tr-act="save-name"]')
        emp = pg.evaluate("() => ({ err: document.querySelector('#krTrophySlot [data-tr-msg]').classList.contains('err'), inval: document.querySelector('#krTrophySlot .wr-tr-name').classList.contains('tr-invalid') })")
        check('empty_name_shows_clear_error_hint_and_field_marking', emp['err'] and emp['inval'], emp)

        check('trophy_save_ux_zero_page_errors', len(errs) == 0, errs[:8])
        ctx.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, ensure_ascii=False), flush=True)
    raise SystemExit(0 if summary['passed'] else 1)


if __name__ == '__main__':
    main()
