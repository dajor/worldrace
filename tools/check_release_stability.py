#!/usr/bin/env python3
"""Release-gate stability, caching, audio-fallback and mobile feature tests.

Runs against a production build served by Wrangler (or any base URL).
Usage: python3 tools/check_release_stability.py http://127.0.0.1:8791/
"""
import json
import sys
import time
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8791/'
if not BASE.endswith('/'):
    BASE += '/'
OUT = ROOT / 'artifacts' / 'release_stability'
OUT.mkdir(parents=True, exist_ok=True)

results = []


def check(name, ok, detail=None):
    results.append({'name': name, 'ok': bool(ok), 'detail': detail})
    print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" -> {json.dumps(detail, default=str, ensure_ascii=False)[:400]}" if detail is not None and not ok else ''), flush=True)


def head_cache(url):
    req = urllib.request.Request(url, method='GET')
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.status, (resp.headers.get('Cache-Control') or '')


def test_cache_headers():
    with urllib.request.urlopen(BASE, timeout=30) as r:
        html = r.read().decode('utf-8', 'ignore')
        html_cc = r.headers.get('Cache-Control') or ''
    import re
    m = re.search(r'assets/index-[^"\']+\.js', html)
    bundle_path = m.group(0) if m else ''
    checks = [
        ('html', '', html_cc, 'must-revalidate'),
        ('rally-files', 'rally-files.json', None, 'max-age=300'),
        ('car glb', 'assets/cars/halden.glb', None, 'max-age=604800'),
        ('audio ogg', 'assets/audio/voice.ogg', None, 'max-age=604800'),
        ('audio m4a', 'assets/audio/voice.m4a', None, 'max-age=604800'),
        ('sky webp', 'assets/sky/clear.webp', None, 'max-age=604800'),
        ('font', 'fonts/russo-one-latin.woff2', None, 'max-age=2592000'),
        ('kids img', 'kids/forest.webp', None, 'max-age=604800'),
        ('hashed js', bundle_path, None, 'immutable'),
    ]
    bad = []
    for label, path, _, want in checks:
        try:
            url = BASE + path if path else BASE
            st, cc = head_cache(url)
            if st != 200 or want not in cc:
                bad.append({label: [st, cc]})
        except Exception as e:
            bad.append({label: str(e)})
    check('cache_headers_all_assets_configured', len(bad) == 0 and html_cc.count('max-age=0') == 1, bad or {'html_cc': html_cc, 'bundle': bundle_path})


def test_browser_cache_reuse(browser):
    ctx = browser.new_context(viewport={'width': 1280, 'height': 720})
    page = ctx.new_page()
    transferred = {'cold': 0, 'warm': 0}
    phase = {'name': 'cold'}
    cdp = ctx.new_cdp_session(page)
    cdp.send('Network.enable')

    net_ids = set()

    def on_resp(ev):
        r = ev.get('response', {})
        if not r.get('fromDiskCache') and not r.get('fromServiceWorker') and not r.get('fromPrefetchCache'):
            net_ids.add(ev.get('requestId'))

    def on_fin(params):
        rid = params.get('requestId')
        if rid in net_ids:
            try:
                transferred[phase['name']] += int(params.get('encodedDataLength') or 0)
            except Exception:
                pass

    cdp.on('Network.responseReceived', on_resp)
    cdp.on('Network.loadingFinished', on_fin)
    t0 = time.time()
    page.goto(BASE + '?cachetest=cold', wait_until='domcontentloaded')
    page.wait_for_function('window.rally && window.rally.ready === true', timeout=150000)
    page.wait_for_timeout(1000)
    phase['name'] = 'warm'
    page.goto(BASE + '?cachetest=warm', wait_until='domcontentloaded')
    page.wait_for_function('window.rally && window.rally.ready === true', timeout=150000)
    page.wait_for_timeout(800)
    ratio = (transferred['warm'] / max(1, transferred['cold']))
    check('browser_http_cache_reused_on_second_load', ratio < 0.5 and transferred['cold'] > 10_000_000, {
        'coldBytes': transferred['cold'], 'warmBytes': transferred['warm'], 'ratio': round(ratio, 4), 'elapsedS': round(time.time() - t0, 1)
    })
    ctx.close()


def test_audio_fallback_and_unlock(browser):
    # Context that simulates Safari rejecting OGG Vorbis decode -> must fall back to .m4a
    ctx = browser.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ctx.add_init_script("""
      window.__ctxLost = 0;
      window.addEventListener('webglcontextlost', () => { window.__ctxLost++; }, true);
      (() => {
        const orig = AudioContext.prototype.decodeAudioData;
        AudioContext.prototype.decodeAudioData = function(ab, ok, fail) {
          const head = new Uint8Array(ab.slice(0, 4));
          const isOgg = head[0] === 79 && head[1] === 103 && head[2] === 103 && head[3] === 83;
          if (isOgg) {
            const err = new Error('Simulated Safari OGG decode failure');
            if (fail) { setTimeout(() => fail(err), 0); return Promise.reject(err); }
            return Promise.reject(err);
          }
          return orig.call(this, ab, ok, fail);
        };
      })();
    """)
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)[:200]))
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_function('window.rally && window.rally.ready === true && window.__wrSound', timeout=150000)
    page.touchscreen.tap(200, 250)
    page.wait_for_function('window.rally.audio && window.rally.audio.ready === true', timeout=45000)
    page.wait_for_timeout(1200)
    page.touchscreen.tap(300, 260)
    page.wait_for_timeout(800)
    info = page.evaluate("""() => {
      const a = rally.audio, s = window.__wrSound.diag();
      return { state: a.ctx && a.ctx.state, worklet: a.worklet, bufs: Object.keys(a.buf || {}), m4a: Object.keys(a.__m4a || {}), ctxLost: window.__ctxLost, soundDiag: s };
    }""")
    need = ['voice', 'sfx', 'bed_forest', 'crash']
    check('ogg_rejected_m4a_fallback_decodes_all_key_banks', all(k in info['bufs'] for k in need) and all(k in info['m4a'] for k in need) and info['worklet'] != 'fallback', info)
    check('touch_gesture_unlocks_audiocontext_running', info['state'] == 'running' and info['ctxLost'] == 0, info)

    # Simulate visibility/focus loss hold -> touch gesture must clear _held and keep sound running
    page.evaluate("() => { rally.audio._held = true; rally.audio.ctx.suspend().catch(()=>{}); }")
    page.wait_for_timeout(300)
    page.touchscreen.tap(320, 200)
    page.wait_for_timeout(800)
    st_after = page.evaluate("() => ({ state: rally.audio.ctx.state, held: !!rally.audio._held })")
    check('audio_recovers_from_stale_suspend_hold_on_touch', st_after['state'] == 'running' and st_after['held'] is False, st_after)
    check('ogg_fallback_zero_pageerrors', len(errors) == 0, errors)
    ctx.close()


def test_reload_loop(browser):
    ctx = browser.new_context(viewport={'width': 402, 'height': 874}, has_touch=True, is_mobile=True, device_scale_factor=3, locale='de-DE')
    ctx.add_init_script("""
      window.__ctxLost = 0;
      window.addEventListener('webglcontextlost', () => { window.__ctxLost++; }, true);
    """)
    failures = []
    for i in range(3):
        page = ctx.new_page()
        errs = []
        h_err = lambda e: errs.append(str(e)[:200])
        page.on('pageerror', h_err)
        url = BASE + ('?freshReload=1' if i == 0 else '')
        page.goto(url, wait_until='domcontentloaded')
        page.wait_for_function("() => (window.rally && window.rally.ready === true) || document.getElementById('failed')", timeout=90000)
        page.wait_for_timeout(1500)
        snap = page.evaluate("""() => {
          const mc = document.getElementById('wrModeChooser'), box = mc && mc.querySelector('.mc-box');
          const r = box ? box.getBoundingClientRect() : null;
          return {
            failed: !!document.getElementById('failed'),
            chooserOn: mc && mc.classList.contains('on'),
            boxTop: r ? r.top : null, boxBottom: r ? r.bottom : null, authCardTop: document.querySelector('#wrAuthGate.on .ag-card')?.getBoundingClientRect().top ?? -1, authCardBottom: document.querySelector('#wrAuthGate.on .ag-card')?.getBoundingClientRect().bottom ?? -1, vh: innerHeight,
            ctxLost: window.__ctxLost || 0,
            quality: rally.g && rally.g.quality && rally.g.quality.name,
            damage: rally.store.settings().damage,
          };
        }""")
        ok = (not snap['failed'] and snap['chooserOn'] and snap['boxTop'] >= -1 and snap['boxBottom'] <= snap['vh'] + 1 and snap['authCardTop'] >= -1 and snap['authCardBottom'] <= snap['vh'] + 1 and snap['ctxLost'] == 0 and len(errs) == 0 and snap['quality'] == 'mobile')
        if not ok:
            failures.append({'round': i + 1, 'snap': snap, 'errors': errs})
        page.remove_listener('pageerror', h_err)
        page.close()
    check('three_consecutive_cold_and_warm_loads_no_crash', len(failures) == 0, failures or '3/3 clean')
    ctx.close()


def test_mobile_hybrid_and_buttons(browser):
    ctx = browser.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ctx.add_init_script("try{localStorage.setItem('wr.lang','en');localStorage.setItem('wr.touch','on');}catch(e){}")
    page = ctx.new_page()
    errs = []
    page.on('pageerror', lambda e: errs.append(str(e)[:200]))
    page.goto(BASE + '#drive=forest,fwd,evening,halden', wait_until='domcontentloaded')
    page.wait_for_function("window.rally && window.rally.ready && rally.ui && rally.ui.screen === 'hud'", timeout=150000)
    page.wait_for_timeout(3500)

    dmg = page.evaluate("""() => {
      const v = rally.g.actor.v, f = v.dmg.faults;
      v.settings.damageMode = 'hybrid';
      f.h.engine = 0.99; f.h.gearbox = 0.99; f.h.steering = 0.99; f.h.driveshaft = 0.99;
      f.apply();
      return { run: f.K.run, noDrive: f.K.noDrive, torque: f.K.torque, dead: f.dead, lock: f.K.lock, rod0: f.K.rod[0], mode: v.settings.damageMode };
    }""")
    check('hybrid_damage_never_strands_car', dmg['run'] == 1 and dmg['noDrive'] is False and dmg['torque'] >= 0.78 and dmg['dead'] == '' and dmg['lock'] >= 0.85 and dmg['rod0'] == 0, dmg)

    # Repair button via real click
    page.click('#wtTopBar [data-cmd="repair"]')
    page.wait_for_timeout(300)
    rep = page.evaluate("() => ({ eng: rally.g.actor.v.dmg.faults.h.engine || 0, gear: rally.g.actor.v.dmg.faults.h.gearbox || 0, dmgEng: rally.g.actor.v.damage.engine })")
    check('repair_button_restores_car_on_spot', rep['eng'] < 0.05 and rep['gear'] < 0.05 and rep['dmgEng'] < 0.05, rep)

    # Restart button via real click resets back to start line
    before_s0 = page.evaluate("() => rally.state().car.s")
    page.evaluate("(ns) => rally.jump(ns)", int(before_s0) + 900)
    page.wait_for_timeout(300)
    before_s = page.evaluate("() => rally.state().car.s")
    page.click('#wtTopBar [data-cmd="restart"]')
    page.wait_for_timeout(1200)
    rest = page.evaluate("() => ({ s: rally.state().car.s, startS: rally.theatre.stage.startS, screen: rally.ui.screen, restarts: window.__wrTouch.diag().restarts })")
    check('restart_button_resets_to_start_line', rest['restarts'] >= 1 and rest['s'] < before_s - 200 and abs(rest['s'] - rest['startS']) < 250, {'beforeS': before_s, 'after': rest})

    # Manual gearbox toggle & shift buttons
    page.evaluate("() => { rally.g.actor.v.hold = false; }")
    page.click('#wtTopBar [data-cmd="gearbox"]')
    page.wait_for_timeout(300)
    gear0 = page.evaluate("() => rally.g.actor.v.gear")
    vis_sh = page.evaluate("() => { const a = document.getElementById('wtShiftUp'), b = document.getElementById('wtShiftDown'); return getComputedStyle(a).display !== 'none' && getComputedStyle(b).display !== 'none' && a.getBoundingClientRect().height >= 44; }")
    page.click('#wtShiftUp', force=True)
    page.wait_for_timeout(500)
    gear1 = page.evaluate("() => rally.g.actor.v.gear")
    check('manual_gearbox_touch_shift_buttons_work', vis_sh and gear1 > gear0, {'gearBefore': gear0, 'gearAfter': gear1, 'visible': vis_sh})
    check('mobile_features_zero_pageerrors', len(errs) == 0, errs)
    ctx.close()


def test_kids_login_e2e(browser):
    host = BASE.split('//')[1].split('/')[0].split(':')[0]
    if host not in ('127.0.0.1', 'localhost'):
        check('first_screen_register_then_kids_stays_logged_in', True, 'skipped on non-local host to protect production KV')
        return
    ctx = browser.new_context(viewport={'width': 402, 'height': 874}, has_touch=True, is_mobile=True, device_scale_factor=3, locale='de-DE')
    ctx.add_init_script("try{localStorage.setItem('wr.lang','de');}catch(e){}")
    page = ctx.new_page()
    errs = []
    page.on('pageerror', lambda e: errs.append(str(e)[:200]))
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_function("window.rally && window.rally.ready === true && window.__wrCloud && window.__wrAuthGate", timeout=150000)
    page.wait_for_function("() => window.__wrAuthGate.isOpen()", timeout=15000)
    uname = ('fs' + str(int(time.time()) % 100000000))[:20]
    page.fill('#wrAuthUser', uname)
    page.fill('#wrAuthPass', 'GateTest2026!')
    page.click('#wrAuthRegister')
    page.wait_for_function("() => { const u = window.__wrCloud.getUser(); return u && u.username && !u.isGuest && !window.__wrAuthGate.isOpen(); }", timeout=20000)
    u_info = page.evaluate("() => { const u = window.__wrCloud.getUser(); return { username: u.username, displayName: u.displayName, guest: !!u.isGuest }; }")
    page.click('#mcPickKids')
    page.wait_for_selector('#wrKidsMenu.on', timeout=15000)
    page.wait_for_timeout(1400)
    kids_label = page.inner_text('#kmAccountBtn')
    page.click('#kmAccountBtn')
    page.wait_for_selector('#wrModalRoot.on', timeout=10000)
    page.wait_for_function("() => document.getElementById('wrModalRoot').innerText.includes('Eingeloggt')", timeout=10000)
    modal_top = page.evaluate("""() => {
      const m = document.getElementById('wrModalRoot'), btn = m.querySelector('#wrModalClose');
      const r = btn.getBoundingClientRect();
      return m.contains(document.elementFromPoint(r.left + r.width/2, r.top + r.height/2)) && m.innerText.includes('Eingeloggt');
    }""")
    page.click('#wrModalClose')
    page.wait_for_timeout(250)
    km_still = page.evaluate("() => document.getElementById('wrKidsMenu').classList.contains('on')")
    page.evaluate("() => document.querySelector('#wrKidsMenu .km-go').click()")
    page.wait_for_function("() => rally.ui && rally.ui.screen === 'hud'", timeout=90000)
    page.wait_for_timeout(2500)
    driving = page.evaluate("() => ({ kidsActive: window.__wrKids.isActive(), hudOn: document.getElementById('wrKidsHud').classList.contains('on') })")
    ok_all = bool(u_info['username'].lower() == uname.lower() and not u_info['guest'] and (uname[:6] in kids_label or u_info['displayName'][:6] in kids_label) and modal_top and km_still and driving['kidsActive'] and driving['hudOn'])
    check('first_screen_register_then_kids_stays_logged_in', ok_all, {'user': u_info, 'kidsLabel': kids_label, 'modalOnTopLoggedIn': modal_top, 'kmStillAfterModal': km_still, 'driving': driving, 'errors': errs})
    check('kids_login_flow_zero_pageerrors', len(errs) == 0, errs)
    ctx.close()


def test_voice_no_overlap(browser):
    ctx = browser.new_context(viewport={'width': 1280, 'height': 720}, locale='de-DE')
    ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1')}catch(e){}")
    page = ctx.new_page()
    page.goto(BASE + '#drive=forest,fwd,evening,halden', wait_until='domcontentloaded')
    page.wait_for_function("window.rally && window.rally.ready === true && window.__wrLang && rally.ui && rally.ui.screen === 'hud'", timeout=150000)
    initial_voice = page.evaluate("() => ({ lang: window.__wrLang.get(), mode: window.__wrLang.getVoiceMode() })")
    check('german_locale_defaults_to_en_original_voice', initial_voice['lang'] == 'en' and initial_voice['mode'] == 'original', initial_voice)
    page.mouse.click(300, 250)
    page.wait_for_timeout(500)
    page.wait_for_function("window.rally.audio && window.rally.audio.ready === true", timeout=45000)
    out = page.evaluate("""async () => {
      const a = rally.audio, L = window.__wrLang;
      L.setVoiceMode('original');
      L.set('en');
      a.say(['left 3', 'into', 'right 4 long', 'and', 'left 2', 'into', 'right 5'], { wait: 9 });
      a.say(['left 2', 'over crest'], { wait: 9 });
      const englishSpeakingBefore = a.voice.speaking;
      L.setVoiceMode('tts');
      L.set('de');
      const stoppedImmediately = !a.voice.speaking && a.voice.q.length === 0;
      const beforeLog = L.spokenLog().length;
      a.say(['left 3', 'long'], { urgent: false });
      await new Promise(r => setTimeout(r, 900));
      const log = L.spokenLog().slice(beforeLog);
      return { englishSpeakingBefore, stoppedImmediately, juQueueAfter: a.voice.q.length, juSpeakingAfter: a.voice.speaking, spokenGerman: log.map(x => ({ text: x.text, lang: x.lang, voice: x.voice })) };
    }""")
    check('german_tts_never_overlaps_english_voice_bank', out['englishSpeakingBefore'] and out['stoppedImmediately'] and out['juQueueAfter'] == 0 and out['juSpeakingAfter'] is False and any(x['lang'].startswith('de') for x in out['spokenGerman']), out)
    ctx.close()


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel='chrome', headless=True,
            args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--disable-gpu-process-crash-limit', '--mute-audio']
        )
        test_cache_headers()
        test_browser_cache_reuse(browser)
        test_audio_fallback_and_unlock(browser)
        test_reload_loop(browser)
        test_mobile_hybrid_and_buttons(browser)
        test_kids_login_e2e(browser)
        test_voice_no_overlap(browser)
        browser.close()
    failed = [r for r in results if not r['ok']]
    out = OUT / 'results.json'
    out.write_text(json.dumps({'passed': len(failed) == 0, 'total': len(results), 'results': results}, indent=2, default=str, ensure_ascii=False))
    print(f'\nRelease stability: {len(results) - len(failed)}/{len(results)} passed -> {out}')
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    run()
