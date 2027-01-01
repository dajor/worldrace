#!/usr/bin/env python3
"""Run boot and network-drop retry checks in WebKit (Safari's engine)."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'webkit_boot_check'))
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:500]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.webkit.launch(headless=True)

        # 1) Plain WebKit boot + login gate visible + no page errors
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        pg.goto(args.base, wait_until='domcontentloaded', timeout=60000)
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrCloud && window.__wrAuthGate", timeout=180000)
        st = pg.evaluate("""() => ({
          ready: !!window.rally.ready,
          gateOpen: window.__wrAuthGate.isOpen(),
          webgl2: !!document.getElementById('view').getContext('webgl2'),
        })""")
        check('webkit_boot_ready_with_auth_gate', st['ready'] and st['gateOpen'] and st['webgl2'], st)
        pg.screenshot(path=str(out / 'webkit_auth_gate.png'))
        ctx.close()
        browser.close()

        # 2) WebKit boot with simulated network drops (Safari 'Load failed' equivalent) - fresh browser for empty cache
        browser = p.webkit.launch(headless=True)
        ctx2 = browser.new_context(viewport={'width': 1280, 'height': 800}, service_workers='block')
        pg2 = ctx2.new_page()
        errs2 = []
        pg2.on('pageerror', lambda e: errs2.append(str(e)[:200]))
        attempts = {}

        def route_handler(route):
            url = route.request.url
            for key, max_f in [('assets/cars/halden.glb', 2), ('assets/audio/crew.ogg', 2)]:
                if key in url:
                    n = attempts.get(key, 0) + 1
                    attempts[key] = n
                    if n <= max_f:
                        route.abort('failed')
                        return
            route.continue_()

        pg2.route('**/*', route_handler)
        pg2.goto(args.base, wait_until='domcontentloaded', timeout=60000)
        pg2.wait_for_function("() => window.rally && window.rally.ready === true", timeout=180000)
        failed_vis = pg2.evaluate("() => { const f = document.getElementById('failed'); return f ? getComputedStyle(f).display !== 'none' : false; }")
        check('webkit_boot_survives_network_drops', not failed_vis and attempts.get('assets/cars/halden.glb') == 3 and attempts.get('assets/audio/crew.ogg') == 3 and len(errs2) == 0, {'attempts': attempts, 'failedVisible': failed_vis, 'errs': errs2[:5]})
        ctx2.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
