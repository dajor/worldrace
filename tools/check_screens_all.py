#!/usr/bin/env python3
"""Systematic multi-device screen audit for World Race: iPhone, iPad, desktop.

Captures screenshots and measures overflow, overlaps and touch target sizes on
mode chooser, language modal, kids menu, native menus, driving HUDs and credits.
"""
import argparse
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

ALL_DEVICES = [
    {'name': 'iphone-portrait', 'w': 402, 'h': 874, 'dpr': 3, 'touch': True, 'iosBars': True},
    {'name': 'iphone-portrait-compact', 'w': 390, 'h': 690, 'dpr': 2, 'touch': True, 'iosBars': True},
    {'name': 'iphone-landscape', 'w': 844, 'h': 390, 'dpr': 3, 'touch': True, 'iosBars': False},
    {'name': 'iphone-landscape-bars', 'w': 844, 'h': 335, 'dpr': 3, 'touch': True, 'iosBars': True},
    {'name': 'ipad-portrait', 'w': 768, 'h': 1024, 'dpr': 2, 'touch': True, 'iosBars': False},
    {'name': 'ipad-landscape', 'w': 1024, 'h': 768, 'dpr': 2, 'touch': True, 'iosBars': False},
    {'name': 'desktop-1440', 'w': 1440, 'h': 900, 'dpr': 1, 'touch': False, 'iosBars': False},
    {'name': 'desktop-1280', 'w': 1280, 'h': 720, 'dpr': 1, 'touch': False, 'iosBars': False},
]

AUDIT_JS = r"""(opts) => {
  const vis = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') < 0.08) return false;
    const r = el.getBoundingClientRect();
    return r.width > 2 && r.height > 2;
  };
  const box = (el) => {
    if (!vis(el)) return null;
    const r = el.getBoundingClientRect();
    return { x: +r.left.toFixed(1), y: +r.top.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), right: +r.right.toFixed(1), bottom: +r.bottom.toFixed(1) };
  };
  const inter = (a, b) => {
    const ix = Math.max(0, Math.min(a.right, b.right) - Math.max(a.x, b.x));
    const iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y));
    return +(ix * iy).toFixed(1);
  };
  const vw = innerWidth, vh = innerHeight;
  const issues = [];
  const docOverX = document.documentElement.scrollWidth > vw + 2;
  if (docOverX) issues.push({ type: 'page-horizontal-overflow', scrollW: document.documentElement.scrollWidth, vw });

  const ctrlSels = [
    '#wtTopBar button', '#wtLeft', '#wtRight', '#wtHand', '#wtGas', '#wtBrake',
    '#wtShiftUp', '#wtShiftDown', '#wrKidsHud button', '#wrKidsCoins',
    '#wrSocialBar button', '.rlyBtn', '.rlyFull', '#wtPortraitHint.show'
  ];
  const ctrls = [];
  for (const s of ctrlSels) {
    document.querySelectorAll(s).forEach((el) => { const b = box(el); if (b) ctrls.push({ name: s + ':' + (el.textContent || '').trim().slice(0, 12), b }); });
  }
  const infoSels = ['.z-clock', '.z-dash', '.z-notes .pn', '.z-strip'];
  const infos = [];
  for (const s of infoSels) document.querySelectorAll(s).forEach((el) => { const b = box(el); if (b) infos.push({ name: s, b }); });

  for (let i = 0; i < ctrls.length; i++) {
    const a = ctrls[i].b;
    if (a.x < -1 || a.y < -1 || a.right > vw + 1 || a.bottom > vh + 1)
      issues.push({ type: 'control-out-of-viewport', el: ctrls[i].name, box: a, vw, vh });
    for (let j = i + 1; j < ctrls.length; j++) {
      const ov = inter(a, ctrls[j].b);
      if (ov > 6) issues.push({ type: 'control-overlap', a: ctrls[i].name, b: ctrls[j].name, area: ov });
    }
    for (const inf of infos) {
      const ov = inter(a, inf.b);
      if (ov > 8) issues.push({ type: 'control-covers-hud', ctrl: ctrls[i].name, hud: inf.name, area: ov });
    }
    if (opts.touch) {
      const minDim = Math.min(a.w, a.h);
      if (minDim < 38) issues.push({ type: 'tiny-touch-target', el: ctrls[i].name, w: a.w, h: a.h });
    }
  }

  // Overlays & modals audit
  const overlays = ['#wrModeChooser', '#wrKidsMenu', '#wrLangModal', '#wrModalRoot', '#wrKidsResult', '.rlyCredits'];
  const overlayInfo = [];
  for (const s of overlays) {
    const el = document.querySelector(s);
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    const card = el.querySelector('.mc-box, .wl-card, .wr-card, .kr-card, .km-wrap') || el;
    const cr = card.getBoundingClientRect();
    overlayInfo.push({ sel: s, top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height), cardTop: Math.round(cr.top), cardBottom: Math.round(cr.bottom), scrollH: el.scrollHeight, clientH: el.clientHeight });
    // Critical primary buttons inside overlay
    el.querySelectorAll('button').forEach((btn) => {
      if (!vis(btn)) return;
      const b = btn.getBoundingClientRect();
      if (b.left < r.left - 2 || b.right > r.right + 2)
        issues.push({ type: 'modal-button-outside-x', modal: s, text: (btn.textContent || '').slice(0, 20), left: Math.round(b.left), right: Math.round(b.right), modalRight: Math.round(r.right) });
      if (b.top < -2)
        issues.push({ type: 'modal-button-above-viewport', modal: s, text: (btn.textContent || '').slice(0, 20), top: Math.round(b.top) });
    });
  }

  return { screen: (window.rally && rally.ui && rally.ui.screen) || null, vw, vh, issues, overlayInfo };
}"""


ap = argparse.ArgumentParser()
ap.add_argument('base', nargs='?', default='http://127.0.0.1:5173/')
ap.add_argument('--devices', default='', help='Comma-separated device names subset')
ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'screens_audit'))
_args = ap.parse_args()
BASE = _args.base
OUT = Path(_args.out)
OUT.mkdir(parents=True, exist_ok=True)
DEVICES = [d for d in ALL_DEVICES if not _args.devices or d['name'] in _args.devices.split(',')]


def run():
    report = {}
    total_issues = 0
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel='chrome', headless=True,
            args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--autoplay-policy=no-user-gesture-required']
        )
        for dev in DEVICES:
            dname = dev['name']
            print(f'=== {dname} ({dev["w"]}x{dev["h"]}) ===', flush=True)
            ctx = browser.new_context(
                viewport={'width': dev['w'], 'height': dev['h']},
                device_scale_factor=dev['dpr'],
                has_touch=dev['touch'],
                is_mobile=dev['touch'],
                locale='de-DE',
            )
            page = ctx.new_page()
            errs = []
            page.on('pageerror', lambda e: errs.append(str(e)[:200]))
            page.on('console', lambda m: errs.append('console.error: ' + m.text[:200]) if m.type == 'error' else None)
            page.add_init_script("try{localStorage.setItem('wr.lang','de');}catch(e){}")
            ddir = OUT / dname
            ddir.mkdir(parents=True, exist_ok=True)
            dev_res = []

            def shot_audit(label, extra_checks=None):
                nonlocal total_issues
                page.wait_for_timeout(250)
                data = page.evaluate(AUDIT_JS, {'touch': dev['touch']})
                data['label'] = label
                if extra_checks:
                    data['issues'].extend(extra_checks)
                data['errors'] = errs[-5:]
                page.screenshot(path=str(ddir / f'{label}.png'))
                report_key = label
                dev_res.append(data)
                cnt = len(data['issues'])
                total_issues += cnt
                if cnt:
                    print(f'  [{label}] {cnt} issues: ' + json.dumps(data['issues'][:4], ensure_ascii=False), flush=True)
                else:
                    print(f'  [{label}] OK (screen={data["screen"]})', flush=True)

            page.goto(BASE, wait_until='domcontentloaded')
            page.wait_for_function('window.rally && window.rally.ready === true && window.__wrTouch', timeout=120000)
            page.wait_for_timeout(1200)

            # 0. Login / Register FIRST screen
            auth_on = page.evaluate("() => !!(window.__wrAuthGate && window.__wrAuthGate.isOpen())")
            if not auth_on:
                dev_res.append({'label': '00-auth-gate', 'issues': [{'type': 'auth_gate_not_shown_on_first_screen'}]})
            shot_audit('00-auth-gate')
            auth_fit = page.evaluate("""() => {
              const root = document.getElementById('wrAuthGate');
              if (!root || !root.classList.contains('on')) return [];
              const card = root.querySelector('.ag-card').getBoundingClientRect();
              const out = [];
              if (card.top < -1 || card.bottom > innerHeight + 1) out.push({ type: 'auth-card-outside-viewport', top: card.top, bottom: card.bottom, vh: innerHeight });
              for (const inp of root.querySelectorAll('input.ag-in')) {
                if (parseFloat(getComputedStyle(inp).fontSize) < 16) out.push({ type: 'auth-input-zoom-font', size: getComputedStyle(inp).fontSize });
              }
              return out;
            }""")
            dev_res[-1]['issues'].extend(auth_fit)
            total_issues += len(auth_fit)
            page.click('#wrAuthSkip')
            page.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
            page.wait_for_timeout(300)

            # 1. Mode chooser (must fit without vertical scroll clipping)
            shot_audit('01-chooser')
            chooser_fit = page.evaluate("""() => {
              const mc = document.getElementById('wrModeChooser'), box = mc.querySelector('.mc-box');
              if (!mc || !mc.classList.contains('on')) return [];
              const r = box.getBoundingClientRect();
              const out = [];
              if (r.top < -1) out.push({ type: 'chooser-top-clipped', top: r.top });
              if (r.bottom > innerHeight + 1) out.push({ type: 'chooser-bottom-below-viewport', bottom: r.bottom, vh: innerHeight });
              const lang = mc.querySelector('.wr-lang-bar');
              if (lang && lang.scrollHeight > lang.clientHeight + 4) out.push({ type: 'lang-bar-wrapped-clipped', h: lang.clientHeight, sh: lang.scrollHeight });
              return out;
            }""")
            dev_res[-1]['issues'].extend(chooser_fit)
            total_issues += len(chooser_fit)

            # 2. Language modal
            page.evaluate('() => window.__wrLang && window.__wrLang.openModal()')
            page.wait_for_timeout(300)
            shot_audit('02-lang-modal')
            page.evaluate('() => window.__wrLang.closeModal()')

            # 3. Kids menu via chooser Kids button
            page.click('#mcPickKids')
            page.wait_for_function("document.getElementById('wrKidsMenu') && document.getElementById('wrKidsMenu').classList.contains('on')", timeout=15000)
            page.wait_for_timeout(500)
            shot_audit('03-kids-menu')

            # 3b. Kids login modal opens ON TOP of kids menu (real click)
            page.click('#kmAccountBtn')
            page.wait_for_function("document.getElementById('wrModalRoot').classList.contains('on')", timeout=8000)
            page.wait_for_timeout(350)
            def modal_top_issue(modal_id):
                bad = page.evaluate("""(id) => {
                  const m = document.getElementById(id);
                  const btn = m.querySelector('.wr-close, #wrModalClose') || m.querySelector('button');
                  if (!btn) return [{ type: 'modal-no-button', modal: id }];
                  const r = btn.getBoundingClientRect();
                  const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
                  return m.contains(top) ? [] : [{ type: 'modal-covered-by-other-overlay', modal: id, topTag: top ? top.tagName + '#' + top.id : 'null' }];
                }""", modal_id)
                return bad
            acc_issues = modal_top_issue('wrModalRoot')
            shot_audit('03b-kids-account-modal', acc_issues)
            page.click('#wrModalClose')
            page.wait_for_timeout(200)
            still_km = page.evaluate("() => document.getElementById('wrKidsMenu').classList.contains('on')")
            if not still_km:
                dev_res[-1]['issues'].append({'type': 'kids-menu-closed-by-account-modal'})

            # 3c. Kids leaderboard modal opens on top
            page.click('#kmBoardBtn')
            page.wait_for_function("document.getElementById('wrModalRoot').classList.contains('on')", timeout=8000)
            page.wait_for_timeout(350)
            shot_audit('03c-kids-board-modal', modal_top_issue('wrModalRoot'))
            page.click('#wrModalClose')
            page.wait_for_timeout(200)

            # 4. Kids driving HUD
            page.evaluate("() => document.querySelector('#wrKidsMenu .km-go').click()")
            page.wait_for_function("window.rally && rally.ui && rally.ui.screen === 'hud'", timeout=90000)
            page.wait_for_timeout(4500)
            shot_audit('04-kids-driving')

            # Back to fresh load -> Classic
            page.goto(BASE, wait_until='domcontentloaded')
            page.wait_for_function('window.rally && window.rally.ready === true && window.__wrTouch', timeout=120000)
            page.wait_for_timeout(1000)
            # Chooser might have been skipped if hash persisted; ensure visible via mode menu state
            if page.evaluate("() => !document.getElementById('wrModeChooser').classList.contains('on')"):
                # Kids session flag might persist -> click mode switch if present
                page.evaluate("""() => {
                  try { localStorage.removeItem('wr.kidsMenuSeen'); } catch {}
                }""")
                page.goto(BASE + '?freshMode=1', wait_until='domcontentloaded')
                page.wait_for_function('window.rally && window.rally.ready === true && window.__wrTouch', timeout=120000)
                page.wait_for_timeout(800)
                if not page.evaluate("() => document.getElementById('wrModeChooser').classList.contains('on')"):
                    page.evaluate("() => document.getElementById('wrModeChooser').classList.add('on')")
            if page.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
                page.click('#wrAuthSkip')
                page.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
            page.click('#mcPickClassic')
            page.wait_for_timeout(1500)

            for pgname in ['title', 'menu', 'garage', 'select', 'settings', 'controls', 'pause', 'results']:
                try:
                    if pgname == 'pause':
                        page.evaluate("() => { if (rally.ui.screen !== 'hud') rally.drive({ course: 'forest', reverse: false, condition: 'clear', car: 'halden' }); }")
                        page.wait_for_timeout(500)
                    if pgname in ('results',) and page.evaluate("() => rally.ui.screen === 'pause'"):
                        page.evaluate("() => rally.flow.handle({ type: 'resume' })")
                        page.wait_for_timeout(300)
                    page.evaluate('(p) => rally.page(p)', pgname)
                    if pgname == 'results':
                        page.wait_for_function("() => rally.ui.screen === 'results'", timeout=20000)
                    page.wait_for_timeout(450)
                    shot_audit(f'05-native-{pgname}')
                except Exception as e:
                    dev_res.append({'label': f'05-native-{pgname}', 'issues': [{'type': 'exception', 'msg': str(e)[:160]}]})
                    total_issues += 1

            # Classic HUD driving without custom touch overlay (pure native HUD baseline)
            try:
                page.evaluate("() => window.__wrTouch.disable()")
                page.evaluate("() => rally.drive({ course: 'forest', reverse: false, condition: 'clear', car: 'halden' })")
                page.wait_for_function("rally.ui && rally.ui.screen === 'hud'", timeout=60000)
                page.wait_for_timeout(2500)
                shot_audit('06a-classic-hud-native')
            except Exception as e:
                print('  native hud skip:', str(e)[:100])

            # Classic HUD driving with custom touch controls (test buttons & manual gear)
            page.evaluate("() => window.__wrTouch.enable()")
            try:
                page.evaluate("() => rally.drive({ course: 'forest', reverse: false, condition: 'clear', car: 'halden' })")
                page.wait_for_function("rally.ui && rally.ui.screen === 'hud'", timeout=60000)
            except Exception:
                page.evaluate("() => rally.flow.handle({ type: 'command', name: 'resume' })")
            page.wait_for_timeout(4200)
            shot_audit('06-classic-hud-auto')
            page.evaluate('() => window.__wrTouch.setAutoGear(false)')
            page.wait_for_timeout(500)
            shot_audit('07-classic-hud-manual')
            page.evaluate('() => window.__wrTouch.setAutoGear(true)')
            if not dev['touch']:
                page.evaluate("() => window.__wrTouch.disable()")

            # Credits overlay
            try:
                page.evaluate('() => rally.credits.open()')
                page.wait_for_timeout(300)
                shot_audit('08-credits')
                page.evaluate('() => rally.credits.close()')
            except Exception as e:
                print('  credits skip:', str(e)[:100])

            report[dname] = dev_res
            ctx.close()
        browser.close()

    out_json = OUT / 'report.json'
    out_json.write_text(json.dumps(report, indent=2, ensure_ascii=False))
    print(f'\nTOTAL ISSUES: {total_issues} -> {out_json}')
    sys.exit(1 if total_issues else 0)


if __name__ == '__main__':
    run()
