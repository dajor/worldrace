#!/usr/bin/env python3
"""E2E checks for Kids German co-driver sample voice through the WebAudio headset radio chain (mode deRadio)."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'de_radio_voice'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:480]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel='chrome', headless=True,
            args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'status of 401' not in m.text and 'beacon' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids && window.__wrLang", timeout=180000)
        pg.evaluate("""() => {
          window.__ttsCount = 0;
          if (window.speechSynthesis) {
            const os = window.speechSynthesis.speak.bind(window.speechSynthesis);
            window.speechSynthesis.speak = (u) => { window.__ttsCount++; return os(u); };
          }
        }""")
        if pg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg.click('#wrAuthSkip')
            pg.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
            pg.wait_for_timeout(300)
        pg.click('#mcPickKids')
        pg.wait_for_selector('#wrKidsMenu.on', timeout=15000)

        # 1. Open Kids language modal via #kmLangBtn and choose German
        pg.click('#kmLangBtn')
        pg.wait_for_selector('#wrLangModal', state='visible', timeout=10000)
        pg.click('#wrLangList button[data-l="de"]')
        pg.wait_for_function("() => window.__wrLang.get() === 'de' && window.__wrLang.getVoiceMode() === 'deRadio'", timeout=10000)
        pg.wait_for_function("() => window.__wrLang.deVoiceDiag().loaded === true", timeout=30000)
        pg.wait_for_timeout(600)  # allow test utterance from click to settle

        pg.evaluate("() => { window.__ttsBeforeRun = window.__ttsCount; }")
        play = pg.evaluate("""() => {
          const a = window.rally.audio;
          // Ensure HUD active so outer audio.say path is active
          const est = a.estimate(['left', '4', 'long']);
          const ret = a.say(['left', '4', 'long', 'into', 'right', '2'], { urgent: true });
          const innerDirect = a.voice.say(['left', '2']); // must be blocked by inner Ju guard
          const diag = window.__wrLang.deVoiceDiag();
          const vi = a.n && a.n.voiceIn;
          return { ret, est, innerDirect, diag, ttsDelta: window.__ttsCount - window.__ttsBeforeRun, radioOn: window.__wrSound.radioOn(), radioWired: !!(vi && vi.__wrRadioBuilt) };
        }""")
        check('kids_german_choice_loads_sample_voice_and_routes_to_voiceIn_radio_bus',
              play['diag']['loaded'] is True and play['diag']['stems'] == 299 and play['diag']['bufferDur'] > 300
              and play['diag']['outIsVoiceIn'] is True and play['radioOn'] is True,
              {'stems': play['diag']['stems'], 'bufferDur': play['diag']['bufferDur'], 'outIsVoiceIn': play['diag']['outIsVoiceIn']})

        check('german_deRadio_schedules_buffer_slices_not_tts_and_blocks_english_ju',
              play['ret'] is not None and play['ret']['duration'] > 0.2 and play['diag']['qLen'] >= 1
              and play['diag']['speaking'] is True and play['ttsDelta'] == 0 and play['innerDirect'] is None
              and play['est'] > 0.3 and len(play['diag']['lastPhrases']) >= 2,
              {'ret': play['ret'], 'est': play['est'], 'qLen': play['diag']['qLen'], 'lastPhrases': play['diag']['lastPhrases'], 'ttsDelta': play['ttsDelta'], 'innerDirect': play['innerDirect']})

        # 2. Switching language while German sample voice plays stops German slices immediately (no overlap; modal still open)
        pg.wait_for_selector('#wrLangModal', state='visible', timeout=10000)
        pg.click('#wrLangList button[data-l="fr"]')
        pg.wait_for_timeout(250)
        after_fr = pg.evaluate("""() => ({
          lang: window.__wrLang.get(), mode: window.__wrLang.getVoiceMode(), diag: window.__wrLang.deVoiceDiag(),
        })""")
        check('switching_kids_language_stops_german_samples_immediately',
              after_fr['lang'] == 'fr' and after_fr['mode'] == 'tts' and after_fr['diag']['speaking'] is False and after_fr['diag']['qLen'] == 0,
              {'lang': after_fr['lang'], 'mode': after_fr['mode'], 'speaking': after_fr['diag']['speaking'], 'qLen': after_fr['diag']['qLen']})

        # 3. Switch back to English in Kids modal restores original English sample voice
        pg.wait_for_selector('#wrLangModal', state='visible', timeout=10000)
        pg.click('#wrLangList button[data-l="en"]')
        pg.wait_for_timeout(200)
        en_back = pg.evaluate("() => ({ lang: window.__wrLang.get(), mode: window.__wrLang.getVoiceMode(), orig: window.__wrLang.isOriginalVoice() })")
        check('switching_kids_language_to_english_restores_original_voice',
              en_back == {'lang': 'en', 'mode': 'original', 'orig': True}, en_back)
        pg.click('#wrLangClose')

        # 4. Already-saved German + original mode auto-upgrades when Kids menu opens (covers existing user)
        pg.evaluate("""() => {
          localStorage.setItem('wr.lang', 'de'); localStorage.setItem('wr.voiceMode', 'original');
          window.__wrLang.set('de'); window.__wrLang.setVoiceMode('original');
          window.__wrKids.openKidsMenu();
        }""")
        pg.wait_for_timeout(300)
        upg = pg.evaluate("() => ({ lang: window.__wrLang.get(), mode: window.__wrLang.getVoiceMode() })")
        check('already_saved_german_auto_upgrades_on_kids_menu', upg == {'lang': 'de', 'mode': 'deRadio'}, upg)

        # 5. Explicit voiceMode original with German lang (outside Kids auto rule) still uses original English samples
        pg.evaluate("() => { window.__wrKids.setMode('classic'); window.__wrLang.setVoiceMode('original'); window.__wrLang.set('de'); }")
        pg.wait_for_timeout(250)
        cl = pg.evaluate("() => ({ orig: window.__wrLang.isOriginalVoice(), mode: window.__wrLang.getVoiceMode(), lang: window.__wrLang.get() })")
        check('explicit_original_voice_mode_with_de_menu_still_english_samples', cl['orig'] is True and cl['mode'] == 'original' and cl['lang'] == 'de', cl)

        check('de_radio_voice_zero_page_errors', len(errs) == 0, errs[:8])
        ctx.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, ensure_ascii=False), flush=True)
    raise SystemExit(0 if summary['passed'] else 1)


if __name__ == '__main__':
    main()
