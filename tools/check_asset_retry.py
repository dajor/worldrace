#!/usr/bin/env python3
"""Verify boot asset loader retries transient network drops (Safari 'Load failed') and fails cleanly with file name on permanent failure."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'asset_retry_check'))
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:400]}" if detail is not None else ''), flush=True)

    chrome_args = ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic']

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=chrome_args)

        # 1) Transient network drops on several files (incl. big GLB and small <150KB file) -> retries recover boot
        ctx1 = browser.new_context(viewport={'width': 1280, 'height': 800})
        pg1 = ctx1.new_page()
        errs1 = []
        pg1.on('pageerror', lambda e: errs1.append(str(e)[:200]))
        attempts = {}

        def handle_route(route):
            url = route.request.url
            for key, max_fails in [('assets/cars/halden.glb', 3), ('assets/audio/bed_alpine.ogg', 4), ('assets/audio/audio.json', 1)]:
                if key in url:
                    n = attempts.get(key, 0) + 1
                    attempts[key] = n
                    if n <= max_fails:
                        route.abort('failed')
                        return
            route.continue_()

        pg1.route('**/*', handle_route)
        pg1.goto(args.base, wait_until='domcontentloaded', timeout=60000)
        boot_err = None
        try:
            pg1.wait_for_function("() => window.rally && window.rally.ready === true", timeout=180000)
        except Exception as e:
            boot_err = str(e)[:200]
        st1 = pg1.evaluate("""() => ({
          ready: !!(window.rally && window.rally.ready),
          failedVisible: (() => { const f = document.getElementById('failed'); return f ? getComputedStyle(f).display !== 'none' : false; })(),
          failedText: (document.getElementById('failed') || {}).innerText || '',
        })""")
        check('transient_network_drops_retried_boot_reaches_ready', st1['ready'] and not st1['failedVisible'] and attempts.get('assets/cars/halden.glb') == 4 and attempts.get('assets/audio/bed_alpine.ogg') == 5 and attempts.get('assets/audio/audio.json') == 2, {'attempts': attempts, **st1, 'bootErr': boot_err})
        check('asset_retry_zero_page_errors_on_recovery', len(errs1) == 0, errs1[:6])
        ctx1.close()

        # 2) Permanent failure on one file -> clear file-specific error + crash retry screen after bounded retries (no infinite hang)
        ctx2 = browser.new_context(viewport={'width': 1280, 'height': 800})
        pg2 = ctx2.new_page()
        fail_attempts = {'n': 0}

        def always_fail(route):
            if 'assets/audio/bed_crowd.ogg' in route.request.url:
                fail_attempts['n'] += 1
                route.abort('failed')
            else:
                route.continue_()

        pg2.route('**/*', always_fail)
        pg2.goto(args.base, wait_until='domcontentloaded', timeout=60000)
        pg2.wait_for_selector('#failed', timeout=60000)
        pg2.wait_for_timeout(500)
        st2 = pg2.evaluate("""() => ({
          text: (document.getElementById('failed') || {}).textContent || '',
          visibleText: (document.getElementById('failed') || {}).innerText || '',
          hintVisible: (() => { const h = document.getElementById('failedRetryHint'); return h ? getComputedStyle(h).display !== 'none' : false; })(),
          ready: !!(window.rally && window.rally.ready),
        })""")
        check('permanent_network_failure_bounded_retries_clear_file_and_hint', not st2['ready'] and fail_attempts['n'] == 5 and 'bed_crowd.ogg' in st2['text'] and st2['hintVisible'] and 'Verbindung beim Laden unterbrochen' in st2['visibleText'], {'attempts': fail_attempts['n'], 'textStart': st2['text'][:180], 'hintVisible': st2['hintVisible']})
        pg2.screenshot(path=str(out / 'asset_permanent_failure_dialog.png'))
        ctx2.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
