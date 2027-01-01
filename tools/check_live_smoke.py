#!/usr/bin/env python3
"""Non-destructive post-deploy live smoke check on all World Race domains.

Verifies version meta, cache headers, 3D boot, Login/Register first screen,
mode chooser fit, Kids menu and Kids login modal stacking. Creates NO accounts
and writes NO KV data (auth gate closed programmatically after UI inspection).
"""
import json
import re
import sys
import time
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = json.loads((ROOT / 'src' / 'data' / 'version.json').read_text())['version']
DOMAINS = sys.argv[1:] or ['https://worldrace.danieljordan.de', 'https://c9n.app', 'https://www.c9n.app']


def fetch(url, retries=15):
    last = None
    for _ in range(retries):
        try:
            req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'Accept': 'text/html,application/xhtml+xml,*/*;q=0.8'})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.status, dict(r.headers), r.read()
        except Exception as e:
            last = e
            time.sleep(5)
    raise RuntimeError(f'Fetch failed {url}: {last}')



def boot_with_retry(page, url, cond, label, errs=None):
    last = None
    for attempt in range(3):
        if errs is not None:
            errs.clear()
        try:
            page.goto(url, wait_until='domcontentloaded', timeout=90000)
            page.wait_for_function(cond, timeout=240000)
            return
        except Exception as e:
            last = e
            print(f'{label} boot retry {attempt + 1}/3: {str(e).splitlines()[0][:140]}', flush=True)
            time.sleep(8)
    raise last or RuntimeError(f'{label} boot failed')


def run():
    summary = {}
    all_ok = True
    for domain in DOMAINS:
        print(f'=== Live smoke: {domain} ===', flush=True)
        st, hdrs, body = fetch(domain + '/')
        html = body.decode('utf-8', 'ignore')
        ver_m = re.search(r'<meta name="app-version" content="([^"]+)"', html)
        ver = ver_m.group(1) if ver_m else None
        js_m = re.search(r'assets/index-[^"\']+\.js', html)
        js_path = js_m.group(0) if js_m else ''
        cache_checks = {}
        for label, url, needle in [
            ('html', domain + '/', 'max-age=0'),
            ('bundle', domain + '/' + js_path, 'immutable'),
            ('glb', domain + '/assets/cars/halden.glb', 'max-age=604800'),
            ('m4a', domain + '/assets/audio/voice.m4a', 'max-age=604800'),
            ('font', domain + '/fonts/russo-one-latin.woff2', 'max-age=2592000'),
        ]:
            _, h, _ = fetch(url, 8)
            cc = h.get('Cache-Control') or h.get('cache-control') or ''
            cache_checks[label] = {'cc': cc, 'ok': needle in cc}

        with sync_playwright() as p:
            b = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic'])
            ctx = b.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, device_scale_factor=2, locale='de-DE')
            page = ctx.new_page()
            errs = []
            page.on('pageerror', lambda e: errs.append(str(e)[:200]))
            page.on('console', lambda m: errs.append('console.error: ' + m.text[:200]) if m.type == 'error' else None)
            boot_with_retry(page, domain + '/', 'window.rally && window.rally.ready === true && window.__wrTouch', 'landscape', errs)
            page.wait_for_timeout(1500)
            st1 = page.evaluate("""() => {
              const mc = document.getElementById('wrModeChooser'), box = mc.querySelector('.mc-box').getBoundingClientRect();
              const ag = document.getElementById('wrAuthGate');
              const agCard = ag && ag.classList.contains('on') ? ag.querySelector('.ag-card').getBoundingClientRect() : null;
              const skipBtn = document.getElementById('wrAuthSkip');
              return { meta: document.querySelector('meta[name="app-version"]')?.content, chooserOn: mc.classList.contains('on'), boxTop: box.top, boxBottom: box.bottom, vh: innerHeight, quality: rally.g?.quality?.name,
                authOpen: !!(ag && ag.classList.contains('on')), authTop: agCard ? agCard.top : -1, authBottom: agCard ? agCard.bottom : -1, skipVisible: !!skipBtn && skipBtn.getBoundingClientRect().height >= 38 };
            }""")
            page.screenshot(path=str(ROOT / 'artifacts' / f'live_{domain.split("//")[1].replace(".", "_")}_auth_first_screen.png'))
            if st1['authOpen']:
                page.evaluate('() => window.__wrAuthGate.close()')
                page.wait_for_timeout(250)
            page.screenshot(path=str(ROOT / 'artifacts' / f'live_{domain.split("//")[1].replace(".", "_")}_landscape_chooser.png'))
            page.click('#mcPickKids')
            page.wait_for_timeout(600)
            page.click('#kmAccountBtn')
            page.wait_for_timeout(500)
            modal_ok = page.evaluate("""() => {
              const m = document.getElementById('wrModalRoot');
              const btn = m.querySelector('#wrModalClose');
              const r = btn.getBoundingClientRect();
              const top = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2);
              return { on: m.classList.contains('on'), onTop: m.contains(top), kidsMenuStillOn: document.getElementById('wrKidsMenu').classList.contains('on') };
            }""")
            page.screenshot(path=str(ROOT / 'artifacts' / f'live_{domain.split("//")[1].replace(".", "_")}_kids_account_modal.png'))
            ctx.close()

            ctx2 = b.new_context(viewport={'width': 402, 'height': 874}, has_touch=True, is_mobile=True, device_scale_factor=3, locale='de-DE')
            pg2 = ctx2.new_page()
            errs2 = []
            pg2.on('pageerror', lambda e: errs2.append(str(e)[:200]))
            pg2.on('console', lambda m: errs2.append('console.error: ' + m.text[:200]) if m.type == 'error' else None)
            boot_with_retry(pg2, domain + '/', 'window.rally && window.rally.ready === true', 'portrait', errs2)
            pg2.wait_for_timeout(1200)
            st2 = pg2.evaluate("""() => {
              const box = document.querySelector('#wrModeChooser .mc-box').getBoundingClientRect();
              const lang = document.querySelector('#wrModeChooser .wr-lang-bar');
              return { boxTop: Math.round(box.top), boxBottom: Math.round(box.bottom), vh: innerHeight, langH: lang ? Math.round(lang.getBoundingClientRect().height) : null };
            }""")
            pg2.screenshot(path=str(ROOT / 'artifacts' / f'live_{domain.split("//")[1].replace(".", "_")}_portrait_chooser.png'))
            ctx2.close()
            b.close()

        ok = (ver == EXPECTED and st1['meta'] == EXPECTED and st1['authOpen'] and st1['authTop'] >= -1 and st1['authBottom'] <= st1['vh'] + 1 and st1['skipVisible'] and all(c['ok'] for c in cache_checks.values()) and
              st1['chooserOn'] and st1['boxTop'] >= -1 and st1['boxBottom'] <= st1['vh'] + 1 and
              modal_ok['on'] and modal_ok['onTop'] and modal_ok['kidsMenuStillOn'] and
              st2['boxTop'] >= 0 and st2['boxBottom'] <= st2['vh'] and len(errs) == 0 and len(errs2) == 0)
        all_ok = all_ok and ok
        summary[domain] = {'ok': ok, 'version': ver, 'httpVersion': ver, 'chooserLandscape': st1, 'kidsModal': modal_ok, 'portraitChooser': st2, 'cache': cache_checks, 'errors': errs}
        print(f"  {'PASS' if ok else 'FAIL'} version={ver} portraitBox={st2} modal={modal_ok} errs={len(errs)}", flush=True)
        if not ok:
            print(json.dumps(summary[domain], indent=2, ensure_ascii=False), flush=True)

    (ROOT / 'artifacts' / 'live_smoke_summary.json').write_text(json.dumps({'expected': EXPECTED, 'ok': all_ok, 'domains': summary}, indent=2, ensure_ascii=False))
    print(f'LIVE SMOKE: {"ALL GREEN" if all_ok else "FAILED"} (expected version {EXPECTED})')
    sys.exit(0 if all_ok else 1)


if __name__ == '__main__':
    run()
