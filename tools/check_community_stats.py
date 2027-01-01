#!/usr/bin/env python3
"""End-to-end tests for community counters: registered users, guests and drivers who tried driving."""
import argparse
import json
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'community_stats_check'))
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:500]}" if detail is not None else ''), flush=True)

    chrome_args = ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic']

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=chrome_args)
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
        pg = ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
        pg.on('console', lambda m: errors.append(f'console.error: {m.text}') if m.type == 'error' and '401 (Unauthorized)' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrCloud && window.__wrAuthGate", timeout=180000)

        def get_community():
            return pg.evaluate("""async () => {
              const r = await fetch('/api/community?_=' + Date.now(), { cache: 'no-store' });
              const d = await r.json();
              return d.community;
            }""")

        base = get_community()
        check('community_endpoint_exposes_required_counters', base and all(k in base for k in ['registeredUsers', 'guestUsers', 'totalProfiles', 'driversCount', 'registeredDrivers']), base)

        uname = 'comm' + str(int(time.time()))[-7:]
        pw = 'testpass123'

        # 1) Register a non-guest account -> registeredUsers +1, guestUsers unchanged
        pg.evaluate("""async ([u, p]) => { await window.__wrCloud.loginPassword(u, p, true); }""", [uname, pw])
        c1 = get_community()
        check('password_registration_increments_registered_users_only',
              c1['registeredUsers'] == base['registeredUsers'] + 1 and c1['guestUsers'] == base['guestUsers'] and c1['driversCount'] == base['driversCount'],
              {'base': base, 'c1': c1})

        # 2) Create a guest profile -> guestUsers +1, registeredUsers unchanged, nobody counted as driver yet
        pg.evaluate("""async () => { await window.__wrCloud.loginGuest('Gastzaehler'); }""")
        c2 = get_community()
        check('guest_profile_counted_separately_not_as_registered',
              c2['guestUsers'] == base['guestUsers'] + 1 and c2['registeredUsers'] == base['registeredUsers'] + 1 and c2['driversCount'] == base['driversCount'] and c2['totalProfiles'] == base['totalProfiles'] + 2,
              c2)

        # 3) Guest tries driving (drive ping, NO finish) -> counted in driversCount once, repeat pings idempotent
        drive_res = pg.evaluate("""async () => {
          const a = await window.__wrCloud.api('/api/drive', { method: 'POST', body: { course: 'bavaria', mode: 'classic' } });
          const b = await window.__wrCloud.api('/api/drive', { method: 'POST', body: { course: 'srilanka', mode: 'kids' } });
          const c = await window.__wrCloud.api('/api/drive', { method: 'POST', body: { course: 'bavaria', mode: 'classic' } });
          const st = await window.__wrCloud.api('/api/me/stats');
          return { a, b, c, runs: st.stats.runs, hasDriven: st.stats.hasDriven };
        }""")
        c3 = get_community()
        check('drive_without_finish_counts_person_once_idempotently',
              drive_res['a']['isNewDriver'] is True and drive_res['b']['isNewDriver'] is False and drive_res['c']['isNewDriver'] is False
              and c3['driversCount'] == base['driversCount'] + 1 and drive_res['runs'] == 0 and drive_res['hasDriven'] is True,
              {'drive': drive_res, 'c3': c3})

        # 4) Registered user A starts a real 3D stage and never finishes -> client HUD hook counts them too
        pg.evaluate("""async ([u, p]) => {
          await window.__wrCloud.loginPassword(u, p, false);
          if (window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
        }""", [uname, pw])
        pg.wait_for_timeout(400)
        pg.evaluate("""() => {
          if (document.getElementById('wrModeChooser')?.classList.contains('on')) document.getElementById('mcPickClassic')?.click();
        }""")
        pg.evaluate("""async () => { await window.rally.drive({ course: 'bavaria', reverse: false, condition: 'clear', car: 'vesper' }); }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud'", timeout=90000)
        deadline = time.time() + 20
        c4 = c3
        while time.time() < deadline:
            pg.wait_for_timeout(700)
            c4 = get_community()
            if c4['driversCount'] == base['driversCount'] + 2:
                break
        check('real_stage_start_without_finish_increments_drivers_and_registered_drivers',
              c4['driversCount'] == base['driversCount'] + 2 and c4['registeredDrivers'] >= base['registeredDrivers'] + 1,
              {'c3': c3, 'c4': c4})

        # 5) API payloads for leaderboard and stats both carry community summary
        payloads = pg.evaluate("""async () => {
          const lb = await fetch('/api/leaderboard?course=bavaria&mode=classic&_=' + Date.now(), { cache: 'no-store' }).then(r => r.json());
          const st = await fetch('/api/stats?_=' + Date.now(), { cache: 'no-store' }).then(r => r.json());
          return { lbComm: lb.community, stComm: st.community };
        }""")
        check('leaderboard_and_stats_payloads_include_matching_community',
              payloads['lbComm'] and payloads['stComm'] and payloads['lbComm']['registeredUsers'] == c4['registeredUsers'] and payloads['stComm']['driversCount'] == c4['driversCount'],
              payloads)

        # 6) Modal shows strip on Bestenliste, Statistik cards and Meine Statistik, fits iPhone and desktop
        pg.evaluate("""async ([u, p]) => {
          await window.__wrCloud.loginPassword(u, p, false);
          window.__wrCloud.openLeaderboard('board');
        }""", [uname, pw])
        pg.wait_for_selector('#wrModalRoot.on #wrCommunityStrip', timeout=20000)
        pg.wait_for_function("() => document.querySelector('#wrCommunityStrip [data-k=\"reg\"] b')?.textContent !== '…'", timeout=20000)
        pg.wait_for_timeout(400)
        board_ui = pg.evaluate("""() => {
          const txt = (sel) => document.querySelector('#wrCommunityStrip [data-k="' + sel + '"]')?.innerText || '';
          return { reg: txt('reg'), drv: txt('drv'), gst: txt('gst'), msg: document.getElementById('wrModalMsg').textContent };
        }""")
        exp_reg = c4['registeredUsers']
        exp_drv = c4['driversCount']
        check('board_tab_strip_shows_registered_driven_and_guest_numbers',
              str(exp_reg) in board_ui['reg'] and 'Registrierte Spieler' in board_ui['reg'] and str(exp_drv) in board_ui['drv'] and 'Haben gefahren' in board_ui['drv'],
              board_ui)
        pg.screenshot(path=str(out / 'board_community_desktop.png'))

        pg.click('#wrModalRoot [data-tab="global"]')
        pg.wait_for_function("() => document.querySelectorAll('#wrTabContent .wr-stat').length >= 6", timeout=20000)
        glob_ui = pg.evaluate("() => ({ text: document.getElementById('wrTabContent').innerText, stats: document.querySelectorAll('#wrTabContent .wr-stat').length })")
        gtxt = glob_ui['text'].lower()
        check('global_tab_shows_registered_driven_guest_cards_and_explanation',
              glob_ui['stats'] >= 6 and 'registrierte spieler' in gtxt and 'haben gefahren' in gtxt and 'gäste' in gtxt and 'gefahrene läufe' in gtxt,
              glob_ui)
        pg.screenshot(path=str(out / 'global_stats_desktop.png'))

        pg.click('#wrModalRoot [data-tab="mine"]')
        pg.wait_for_selector('#wrCommunityStrip [data-k="reg"]', timeout=15000)
        pg.wait_for_function("() => document.querySelector('#wrCommunityStrip [data-k=\"reg\"] b')?.textContent !== '…'", timeout=15000)
        check('my_stats_tab_keeps_community_strip_visible', True)

        for label, vp in [('iphone', {'width': 390, 'height': 844}), ('desktop', {'width': 1280, 'height': 800})]:
            pg.click('#wrModalRoot [data-tab="board"]')
            pg.wait_for_selector('#wrBoardData', timeout=15000)
            pg.set_viewport_size(vp)
            pg.wait_for_timeout(700)
            fit = pg.evaluate("""() => {
              const card = document.getElementById('wrModalCard').getBoundingClientRect();
              const strip = document.getElementById('wrCommunityStrip');
              const boxes = [...strip.querySelectorAll('.wr-cbox')].map(b => b.getBoundingClientRect());
              return {
                cardInView: card.left >= -1 && card.right <= innerWidth + 1 && card.top >= -1 && card.bottom <= innerHeight + 1,
                stripInsideCard: boxes.every(r => r.left >= card.left - 1 && r.right <= card.right + 1 && r.width > 40),
                threeColsAligned: boxes.length === 3 && Math.abs(boxes[0].top - boxes[2].top) < 2,
              };
            }""")
            check(f'community_strip_layout_fits_{label}', fit['cardInView'] and fit['stripInsideCard'] and fit['threeColsAligned'], fit)
            pg.screenshot(path=str(out / f'board_community_{label}.png'))

        check('community_stats_zero_page_errors', len(errors) == 0, errors[:8])
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
