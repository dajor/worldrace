#!/usr/bin/env python3
"""Verify offline-first caching: after one online load, full reload and Kids drive work with network completely offline."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'offline_pwa_check'))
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
        pg.on('pageerror', lambda e: errors.append(str(e)[:200]))

        pg.goto(args.base, wait_until='domcontentloaded', timeout=60000)
        pg.wait_for_function('window.rally && window.rally.ready === true', timeout=180000)
        pg.evaluate("async () => { await navigator.serviceWorker.ready; }")

        # Ensure SW controls page and shell is cached; reload once online if not yet controlled
        if not pg.evaluate("() => !!navigator.serviceWorker.controller"):
            pg.reload(wait_until='domcontentloaded')
            pg.wait_for_function('window.rally && window.rally.ready === true', timeout=180000)

        # Wait until all 83 manifest files and shell are persisted in Cache Storage
        pg.wait_for_function("""async () => {
          try {
            const ac = await caches.open('worldrace-assets-v1');
            const sc = await caches.open('worldrace-shell-v1');
            const ak = await ac.keys(), sk = await sc.keys();
            const hasJs = sk.some(k => k.url.includes('/assets/index-') && k.url.endsWith('.js'));
            const hasHtml = sk.some(k => new URL(k.url).pathname === '/');
            const expectedCount = (window.RALLY_FILES || []).length || 83;
            return ak.length >= expectedCount && hasJs && hasHtml && !!navigator.serviceWorker.controller;
          } catch (e) { return false; }
        }""", timeout=60000)

        cache_state = pg.evaluate("""async () => {
          const ac = await caches.open('worldrace-assets-v1');
          const sc = await caches.open('worldrace-shell-v1');
          return { assetEntries: (await ac.keys()).length, shellEntries: (await sc.keys()).length, controlled: !!navigator.serviceWorker.controller };
        }""")
        check('all_manifest_assets_and_shell_cached', cache_state['assetEntries'] >= 83 and cache_state['shellEntries'] >= 2 and cache_state['controlled'], cache_state)

        # Go completely offline (browser network offline + extra route abort guard)
        ctx.set_offline(True)
        blocked = {'count': 0}

        def block_all(route):
            blocked['count'] += 1
            route.abort('failed')

        ctx.route('**/*', block_all)
        pg.goto(args.base.rstrip('/') + '/?offlineTest=1', wait_until='domcontentloaded', timeout=60000)
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrAuthGate && window.__wrKids", timeout=120000)
        off_boot = pg.evaluate("""() => ({
          ready: !!window.rally.ready,
          failedVisible: (() => { const f = document.getElementById('failed'); return f ? getComputedStyle(f).display !== 'none' : false; })(),
          gateOpen: !!(window.__wrAuthGate && window.__wrAuthGate.isOpen()),
        })""")
        check('offline_reload_boots_from_cache', off_boot['ready'] and not off_boot['failedVisible'], off_boot)

        # Play offline via Kids UI clicks
        if off_boot['gateOpen']:
            pg.click('#wrAuthSkip', timeout=10000)
            pg.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=10000)
        pg.wait_for_timeout(300)
        if not pg.evaluate("() => document.getElementById('wrModeChooser').classList.contains('on')"):
            pg.evaluate("() => window.__wrKids.openChooser()")
        pg.wait_for_selector('#mcPickKids', state='visible', timeout=15000)
        pg.click('#mcPickKids', timeout=15000)
        pg.wait_for_selector('#wrKidsMenu.on', timeout=15000)
        pg.click('[data-go="forest"]', timeout=15000)
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.__wrKids.isActive()", timeout=120000)
        pg.evaluate("() => { const v = window.rally.g.actor.v; v.hold = false; for (let i = 0; i < 240; i++) window.rally.g.frame(1/60, 'move'); }")
        pg.wait_for_timeout(1000)
        drive_off = pg.evaluate("""() => ({
          screen: window.rally.ui.screen,
          kids: window.__wrKids.isActive(),
          speedKmh: +(window.rally.g.actor.v.speed * 3.6).toFixed(1),
          s: +(window.rally.g.actor.s || 0).toFixed(1),
        })""")
        check('offline_kids_level_starts_and_drives', drive_off['screen'] == 'hud' and drive_off['kids'] and (drive_off['speedKmh'] > 5 or drive_off['s'] > 10), drive_off)
        pg.screenshot(path=str(out / 'offline_kids_driving.png'))

        ctx.unroute('**/*')
        ctx.set_offline(False)
        pg.wait_for_timeout(500)
        check('offline_and_back_zero_page_errors', len(errors) == 0, errors[:8])
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
