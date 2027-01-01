#!/usr/bin/env python3
"""Verify semver data consistency, bump script and visible version + history in browser."""
import json
import re
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def parse_semver(v):
    m = re.fullmatch(r'(\d+)\.(\d+)\.(\d+)', v)
    assert m, f'Invalid semver {v}'
    return tuple(int(x) for x in m.groups())


def main():
    version_json = json.loads((ROOT / 'src' / 'data' / 'version.json').read_text())
    pkg_json = json.loads((ROOT / 'package.json').read_text())
    expected = version_json['version']
    history = version_json['history']
    assert parse_semver(expected) == parse_semver(expected), 'semver parse'
    assert pkg_json['version'] == expected, f'package.json version {pkg_json["version"]} != version.json {expected}'
    assert history[0]['version'] == expected and len(history) >= 2
    tuples = [parse_semver(h['version']) for h in history]
    assert len(set(tuples)) == len(tuples), 'duplicate versions in history'
    assert all(tuples[i] > tuples[i + 1] for i in range(len(tuples) - 1)), 'history not sorted descending'
    assert all(h.get('date') and isinstance(h.get('changes'), list) and len(h['changes']) > 0 for h in history)
    print(f'[PASS] version files consistent: {expected}, {len(history)} history entries')

    # Bump script dry-run checks (does not modify files)
    for kind, exp in [('patch', None), ('minor', None), ('major', None)]:
        res = subprocess.run(['node', str(ROOT / 'tools' / 'bump_version.mjs'), kind, '--dry-run', 'Teständerung A', 'Teständerung B'], capture_output=True, text=True, check=True)
        parsed = json.loads(res.stdout)
        assert parsed['next'] != expected and parse_semver(parsed['next']) > parse_semver(expected)
        assert parsed['entry']['changes'] == ['Teständerung A', 'Teständerung B']
    unchanged = json.loads((ROOT / 'src' / 'data' / 'version.json').read_text())['version']
    assert unchanged == expected, 'dry-run modified version.json'
    print('[PASS] bump script dry-run computes higher patch/minor/major without changing files')

    # Check package script entries exist
    for s in ['version:bump', 'version:patch', 'version:minor', 'version:major']:
        assert s in pkg_json['scripts'], f'missing npm script {s}'

    out = ROOT / 'artifacts' / 'version_check'
    out.mkdir(parents=True, exist_ok=True)
    base = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8788'
    import urllib.request
    with urllib.request.urlopen(urllib.request.Request(base.rstrip('/') + '/api/version', headers={'User-Agent': 'WorldRaceVersionCheck/1.0'}), timeout=20) as vr:
        api_ver = json.loads(vr.read())['version']
    assert api_ver == expected, f'/api/version {api_ver} != {expected}'
    print(f'[PASS] /api/version endpoint returns {api_ver}')

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic'])
        ctx = browser.new_context(viewport={'width': 1360, 'height': 840}, locale='en-US')
        # Record boot version text as soon as DOM has it, even after #boot is removed later
        ctx.add_init_script("""
          window.__seenBootVersions = [];
          const obs = new MutationObserver(() => {
            const el = document.getElementById('bootVersion');
            if (el && !window.__recordedBootOnce) {
              window.__recordedBootOnce = true;
              window.__seenBootVersions.push(el.textContent);
            }
          });
          window.addEventListener('DOMContentLoaded', () => obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true }));
        """)
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('requestfailed', lambda r: errs.append(f'reqfail: {r.url} {r.failure}'))
        pg.goto(base, wait_until='domcontentloaded', timeout=60000)
        # Early check while boot may still be visible
        early_boot_text = pg.evaluate("() => { const b = document.getElementById('bootVersion'); return b ? b.textContent : null; }")
        pg.wait_for_function('() => window.rally && window.rally.ready === true', timeout=150000)
        pg.wait_for_timeout(1200)
        info = pg.evaluate("""() => ({
          meta: document.querySelector('meta[name="app-version"]')?.content,
          seenBoot: window.__seenBootVersions,
          earlyLeftoverToken: document.documentElement.innerHTML.includes('__APP_VERSION__'),
          creditsApiOpen: typeof window.rally.credits?.open,
        })""")
        boot_ok = (early_boot_text and expected in early_boot_text) or any(expected in t for t in info['seenBoot'])
        assert boot_ok and info['meta'] == expected and not info['earlyLeftoverToken'], (early_boot_text, info)
        print(f'[PASS] boot screen & meta show version {expected} during loading')

        # Open mode chooser (if closed) and click version history button on chooser
        pg.evaluate("() => window.__wrKids && window.__wrKids.openChooser()")
        pg.wait_for_timeout(500)
        has_mc_btn = pg.evaluate("() => !!document.getElementById('mcVersionBtn')")
        assert has_mc_btn, 'mode chooser version button missing'
        if pg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg.click('#wrAuthSkip')
            pg.wait_for_timeout(350)
        pg.click('#mcVersionBtn')
        pg.wait_for_selector('.rlyCredits', timeout=10000)
        pg.wait_for_timeout(350)
        cr = pg.evaluate("""() => {
          const root = document.querySelector('.rlyCredits');
          const verEl = document.getElementById('wrCreditsVersion');
          const hist = document.getElementById('wrVersionHistory');
          const cards = [...root.querySelectorAll('.verCard')];
          const hr = hist.getBoundingClientRect();
          return {
            creditsVisible: getComputedStyle(root).display !== 'none' && Number(getComputedStyle(root).zIndex) >= 150,
            verText: verEl ? verEl.innerText : '',
            cardCount: cards.length,
            firstVer: cards[0] ? cards[0].dataset.version : null,
            firstText: cards[0] ? cards[0].innerText : '',
            histRectTop: Math.round(hr.top),
            winH: window.innerHeight,
          };
        }""")
        assert cr['creditsVisible'] and expected in cr['verText'] and cr['cardCount'] == len(history) and cr['firstVer'] == expected, cr
        assert 0 <= cr['histRectTop'] < cr['winH'] * 0.6 and expected in cr['firstText'], cr
        pg.screenshot(path=str(out / 'credits_history.png'))
        print(f'[PASS] credits show version {expected} and full history ({cr["cardCount"]} entries), opened above chooser at scroll position')

        pg.keyboard.press('Escape')
        pg.wait_for_timeout(300)
        assert not pg.evaluate("() => !!document.querySelector('.rlyCredits')")

        # Crash dialog version line (fresh page)
        cpg = ctx.new_page()
        cpg.goto(base, wait_until='domcontentloaded', timeout=60000)
        cpg.wait_for_function('() => window.rally && window.rally.ready === true && window.__engine', timeout=150000)
        cpg.evaluate("() => window.__engine.ro(new Error('version test'), 'loading')")
        cpg.wait_for_selector('#failed', timeout=10000)
        fv = cpg.inner_text('#failedVersion')
        assert expected in fv, fv
        print(f'[PASS] crash dialog shows version: {fv}')

        assert len(errs) == 0, errs
        browser.close()

    summary = {'passed': True, 'version': expected}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2))
    print(json.dumps(summary))


if __name__ == '__main__':
    main()
