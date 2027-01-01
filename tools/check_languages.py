#!/usr/bin/env python3
"""End-to-end tests for selectable language (UI + voice TTS) in DE, FR, IT, ES and EN."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'languages_check'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:450]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--disable-quic', '--mute-audio'])
        ctx_main = browser.new_context(viewport={'width': 1360, 'height': 800})
        ctx_main.add_init_script("try{localStorage.setItem('wr.silentTts','1')}catch(e){}")
        pg = ctx_main.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'beacon' not in m.text and 'status of 401' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrLang", timeout=180000)
        pg.wait_for_timeout(1200)

        # 1) Mode chooser language bar with 5 languages
        bar = pg.evaluate("""() => {
          const bar = document.querySelector('#wrModeChooser .wr-lang-bar');
          return { exists: !!bar, codes: bar ? [...bar.querySelectorAll('button[data-lang]')].map(b => b.dataset.lang) : [] };
        }""")
        check('chooser_language_bar_5_languages', bar['exists'] and set(bar['codes']) == {'de', 'fr', 'it', 'es', 'en'}, bar)

        # Fresh context with German browser locale and no saved choice must start English original voice
        ctx_de = browser.new_context(viewport={'width': 1280, 'height': 800}, locale='de-DE')
        ctx_de.add_init_script("try{localStorage.setItem('wr.silentTts','1')}catch(e){}")
        pg_de = ctx_de.new_page()
        pg_de.goto(args.base + '#drive=forest,fwd,clear,halden', wait_until='domcontentloaded')
        pg_de.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrLang", timeout=180000)
        de_default = pg_de.evaluate("() => ({ lang: window.__wrLang.get(), mode: window.__wrLang.getVoiceMode(), orig: window.__wrLang.isOriginalVoice() })")
        check('german_browser_locale_defaults_to_english_original_voice', de_default['lang'] == 'en' and de_default['mode'] == 'original' and de_default['orig'] is True, de_default)
        ctx_de.close()

        if pg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg.click('#wrAuthSkip')
            pg.wait_for_timeout(350)
        # Click language via chooser bar UI -> switches language & chooser labels
        pg.click('#wrModeChooser .wr-lang-bar button[data-lang="fr"]')
        pg.wait_for_timeout(400)
        fr_chooser = pg.evaluate("""() => ({
          lang: window.__wrLang.get(),
          btn: document.getElementById('mcPickKids').textContent,
          title: document.querySelector('#wrModeChooser .mc-title').textContent,
        })""")
        check('chooser_fr_button_switches_language_and_labels', fr_chooser['lang'] == 'fr' and 'Kids' in fr_chooser['btn'] and fr_chooser['btn'] == 'Lancer le mode Kids', fr_chooser)
        pg.screenshot(path=str(out / 'chooser_fr.png'))

        # Reset to EN for clean baseline via chooser button
        pg.click('#wrModeChooser .wr-lang-bar button[data-lang="en"]')
        pg.wait_for_timeout(300)

        # 2) Coverage across all audio voice base keys in DE, FR, ES, IT
        cov = pg.evaluate("""async () => {
          const aj = await (await fetch('/assets/audio/audio.json')).json();
          const bases = [...new Set(Object.keys(aj.voice).map(k => k.split('~')[0]))];
          const res = {};
          for (const lang of ['de', 'fr', 'es', 'it']) {
            let empty = 0;
            for (const k of bases) if (!window.__wrLang.translate([k], lang)) empty++;
            res[lang] = { total: bases.length, empty };
          }
          return { res, voices: { de: window.__wrLang.voicesFor('de'), fr: window.__wrLang.voicesFor('fr'), es: window.__wrLang.voicesFor('es'), it: window.__wrLang.voicesFor('it') }, ttsSupported: window.__wrLang.ttsSupported() };
        }""")
        check('voice_translation_full_coverage_de_fr_es_it', cov['ttsSupported'] and all(v['total'] >= 290 and v['empty'] == 0 for v in cov['res'].values()), cov['res'])
        check('local_voices_available_for_all_four_languages', all(cov['voices'][k] >= 1 for k in ['de', 'fr', 'es', 'it']), cov['voices'])

        # 3) Real speech through game audio engine for DE, FR, ES, IT (start on hud first)
        pg.evaluate("""async () => {
          if (document.getElementById('wrModeChooser') && document.getElementById('wrModeChooser').classList.contains('on')) window.__wrKids.setMode('classic');
          await window.rally.drive({ course: 'srilanka', reverse: false, condition: 'clear', car: 'vesper', s: 300 });
        }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud'", timeout=120000)

        pg.evaluate("""() => {
          if (!window.__spyInstalled) {
            window.__spyInstalled = true;
            window.__speakCalls = [];
            const orig = speechSynthesis.speak.bind(speechSynthesis);
            speechSynthesis.speak = function(u) { window.__speakCalls.push({ text: u.text, lang: u.lang, voice: u.voice ? u.voice.name : null }); return orig(u); };
          }
        }""")
        tts_spoken = {}
        pg.evaluate("() => window.__wrLang.setVoiceMode('tts')")
        for code, bcp in [('de', 'de-DE'), ('fr', 'fr-FR'), ('es', 'es-ES'), ('it', 'it-IT')]:
            pg.evaluate(f"() => window.__wrLang.set('{code}')")
            pg.wait_for_timeout(150)
            beforeCalls = pg.evaluate("() => window.__speakCalls.length")
            beforeLog = pg.evaluate("() => window.__wrLang.spokenLog().length")
            pg.evaluate("() => window.rally.audio.say(['left', '3', 'long', 'tightens', 'into', 'right', '2'], { urgent: true })")
            ok = True
            try:
                pg.wait_for_function(f"() => window.__speakCalls.length > {beforeCalls}", timeout=8000)
            except Exception:
                ok = False
            pg.wait_for_timeout(250)
            calls = pg.evaluate(f"() => window.__speakCalls.slice({beforeCalls})")
            entry = pg.evaluate(f"() => window.__wrLang.spokenLog()[window.__wrLang.spokenLog().length-1]") if pg.evaluate(f"() => window.__wrLang.spokenLog().length > {beforeLog}") else {}
            tts_spoken[code] = {'ok': ok and len(calls) >= 1, 'call': calls[0] if calls else None, 'entry': entry}
        realStarted = sum(1 for v in tts_spoken.values() if v['entry'] and v['entry'].get('started'))
        check('tts_speaks_game_calls_in_de_fr_es_it', all(v['ok'] and v['call'] and v['call']['lang'].startswith(k) for k, v in tts_spoken.items()) and realStarted >= 1, {'perLang': tts_spoken, 'realStarted': realStarted})

        # 4) EN and DE menu with Original voice mode both use native recorded path (no TTS)
        pg.evaluate("() => { window.__wrLang.setVoiceMode('original'); window.__wrLang.set('en'); }")
        pg.wait_for_timeout(150)
        en_info = pg.evaluate("""() => {
          const before = window.__wrLang.spokenLog().length;
          window.rally.audio.say(['left', '3'], { urgent: true });
          return { before, after: window.__wrLang.spokenLog().length };
        }""")
        check('english_uses_native_voice_no_tts_added', en_info['before'] == en_info['after'], en_info)

        de_menu_en_voice = pg.evaluate("""() => {
          window.__wrLang.set('de');
          return new Promise((resolve) => setTimeout(() => {
            const beforeCalls = window.__speakCalls.length;
            const beforeLog = window.__wrLang.spokenLog().length;
            const ret = window.rally.audio.say(['left', '3', 'long'], { urgent: true });
            setTimeout(() => resolve({ orig: window.__wrLang.isOriginalVoice(), calls: window.__speakCalls.length - beforeCalls, logAdded: window.__wrLang.spokenLog().length - beforeLog, retIsNull: ret === null }), 500);
          }, 350));
        }""")
        check('german_menu_with_original_voice_mode_uses_english_samples_not_tts',
              de_menu_en_voice['orig'] is True and de_menu_en_voice['calls'] == 0 and de_menu_en_voice['logAdded'] == 0, de_menu_en_voice)

        # 5) UI language roundtrip on pause menu (5 languages and back to exact EN)
        pg.evaluate("() => window.rally.flow.handle({ type: 'command', name: 'pause' })")
        pg.wait_for_timeout(500)
        ui_states = {}
        for code in ['de', 'fr', 'es', 'it', 'en']:
            pg.evaluate(f"() => window.__wrLang.set('{code}')")
            pg.wait_for_timeout(400)
            ui_states[code] = pg.evaluate("() => [...document.querySelectorAll('#app [data-id]')].slice(0, 2).map(e => e.innerText.trim())")
        ok_ui = (
            ui_states['de'][0] == 'Weiter' and ui_states['fr'][0] == 'Continuer' and
            ui_states['es'][0] == 'Continuar' and ui_states['it'][0] == 'Continua' and
            ui_states['en'][0] == 'Continue'
        )
        check('ui_labels_translate_in_5_languages_and_restore_en', ok_ui, ui_states)

        # 6) Language selector modal from bar button + voice preview
        pg.evaluate("() => { window.__wrLang.setVoiceMode('tts'); const el = document.querySelector('[data-id=\"resume\"]'); if (el) el.click(); }")
        pg.wait_for_timeout(300)
        pg.evaluate("() => window.rally.page('menu')")
        pg.wait_for_timeout(900)
        pg.evaluate("() => window.__wrLang.set('de')")
        pg.wait_for_timeout(300)
        pg.click('#wrBtnLang')
        pg.wait_for_selector('#wrLangModal', state='visible', timeout=10000)
        opts = pg.evaluate("() => document.querySelectorAll('#wrLangList button').length")
        pg.screenshot(path=str(out / 'lang_modal.png'))
        pg.click('#wrLangList button[data-l="it"]')
        pg.wait_for_function("() => window.__wrLang.get() === 'it' && window.__wrLang.spokenLog().some(x => x.test && x.lang === 'it-IT')", timeout=10000)
        check('lang_modal_5_options_and_click_it_plays_preview', opts == 5, {'options': opts, 'info': pg.inner_text('#wrLangVoiceInfo')})

        check('language_zero_page_errors', len(errs) == 0, errs[:8])
        browser.close()

    passed = all(v['ok'] for v in checks.values())
    (out / 'summary.json').write_text(json.dumps({'passed': passed, 'checks': checks}, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': passed, 'failed': failed}, indent=2), flush=True)
    return 0 if passed else 1


if __name__ == '__main__':
    raise SystemExit(main())
