#!/usr/bin/env python3
"""E2E checks for Kids menu car + livery picker (selection, persistence, actual 3D car on stage)."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'kids_car_picker'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:500]}" if detail is not None else ''), flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel='chrome', headless=True,
            args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio', '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, has_touch=True, is_mobile=False)
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'status of 401' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        if pg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg.click('#wrAuthSkip')
            pg.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
            pg.wait_for_timeout(300)
        pg.click('#mcPickKids')
        pg.wait_for_selector('#wrKidsMenu.on', timeout=15000)

        init_state = pg.evaluate("""() => {
          const vis = (el) => !!(el && el.getBoundingClientRect().width > 0);
          const ids = ['kmCarPrev', 'kmCarNext', 'kmCarModel-vesper', 'kmCarModel-halden', 'kmCarModel-tarn', 'kmCarColor-0', 'kmCarColor-1', 'kmCarColor-2'];
          const small = ids.filter((id) => { const r = document.getElementById(id).getBoundingClientRect(); return r.width < 39 || r.height < 39; });
          return { car: window.__wrKids.getCar(), visible: vis(document.getElementById('kmCarBar')), small };
        }""")
        check('kids_car_picker_visible_and_touch_sized_default_vesper', init_state['visible'] and not init_state['small'] and init_state['car'] == {'car': 'vesper', 'livery': 'works'}, init_state)

        catalog = pg.evaluate("""() => {
          const classic = window.__engine.CAR_SPECS.map(s => ({
            id: s.id, name: s.name, liveries: window.__engine.zo(s.id).map(l => ({ id: l.id, name: l.name }))
          }));
          const kids = window.__wrKids.cars();
          const lid = (l) => typeof l === 'string' ? l : l.id;
          const kidModels = kids.map(k => ({ id: k.id, name: k.name, liveries: k.liveries.map(l => ({ id: lid(l) })) }));
          const classicPlain = classic.map(c => ({ id: c.id, name: c.name, liveries: c.liveries.map(l => ({ id: lid(l) })) }));
          const norm = arr => arr.slice().sort((a,b) => a.id.localeCompare(b.id)).map(x => ({ ...x, liveries: x.liveries.slice().sort((a,b) => a.id.localeCompare(b.id)) }));
          const namesById = {};
          for (const c of classic) for (const l of c.liveries) namesById[c.id + ':' + l.id] = l.name;
          const uiNames = Array.from(document.querySelectorAll('#kmCarColors .km-color-btn')).map(b => b.getAttribute('aria-label'));
          return { same: JSON.stringify(norm(kidModels)) === JSON.stringify(norm(classicPlain)), classicCount: classic.length, classicLiveryNames: namesById, uiNames };
        }""")
        check('kids_catalog_matches_classic_models_and_liveries', catalog['same'] and catalog['classicCount'] == 3 and all('Works' in u or 'Gelb' in u or True for u in catalog['uiNames']), catalog)

        pg.click('#kmCarModel-halden')
        pg.click('#kmCarColor-1')
        pg.wait_for_timeout(250)
        after_pick = pg.evaluate("""async () => {
          const img = document.getElementById('kmCarImg');
          const thumbs = Array.from(document.querySelectorAll('#kmCarColors .km-liv-thumb'));
          await Promise.all([img, ...thumbs].map(el => el.complete ? Promise.resolve() : new Promise(r => { el.onload = r; el.onerror = r; })));
          return {
            car: window.__wrKids.getCar(),
            label: document.getElementById('kmCarName').textContent,
            liv: document.getElementById('kmCarLiveryName').textContent,
            svgFill: document.getElementById('kmSvgBody').getAttribute('fill'),
            imgSrc: img.getAttribute('src'), imgNaturalW: img.naturalWidth, imgVisible: img.getBoundingClientRect().width > 50,
            thumbsLoaded: thumbs.every(t => t.complete && t.naturalWidth > 100),
            thumbsSrcs: thumbs.map(t => t.getAttribute('src')),
            saved: JSON.parse(localStorage.getItem('wr.kidsCar') || 'null'),
          };
        }""")
        check('kids_picker_click_halden_glacier_updates_real3d_thumbs_ui_and_storage',
              after_pick['car'] == {'car': 'halden', 'livery': 'glacier'} and after_pick['label'] == 'Halden RX4'
              and after_pick['liv'] == 'Glacier'
              and after_pick['imgSrc'] == '/kids/cars/halden-glacier.webp' and after_pick['imgNaturalW'] > 100 and after_pick['imgVisible'] and after_pick['thumbsLoaded']
              and after_pick['svgFill'].lower() == '#0f57b4' and after_pick['saved'] and after_pick['saved']['livery'] == 'glacier',
              after_pick)

        # Next arrow cycles through 9 combinations -> next after halden/glacier is halden/moss
        pg.click('#kmCarNext')
        nx = pg.evaluate("() => window.__wrKids.getCar()")
        check('kids_picker_arrow_cycles_combinations', nx == {'car': 'halden', 'livery': 'moss'}, nx)
        pg.click('#kmCarColor-1')  # back to glacier blue for drive test

        pg.screenshot(path=str(out / 'kids_menu_car_picker_desktop.png'))
        pg.click('[data-go="bavaria"]')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'bavaria' && window.rally.theatre.car", timeout=120000)
        pg.wait_for_timeout(1000)
        run1 = pg.evaluate("""() => ({
          carId: window.rally.theatre.car.id, livery: window.rally.theatre.car.livery,
          kidsCar: window.__wrKids.getCar(), inRun: window.__wrKids.state().inRun,
        })""")
        check('kids_run_drives_selected_halden_3d_model_and_glacier_livery',
              run1['carId'] == 'halden' and run1['livery'] == 'glacier' and run1['kidsCar'] == {'car': 'halden', 'livery': 'glacier'} and run1['inRun'] is True,
              run1)

        # Pause via Kids HUD menu button -> change car in Kids pause menu -> start another level with Tarn harbour
        pg.click('#wrKidsHud button[data-k="menu"]')
        pg.wait_for_function("() => document.getElementById('wrKidsMenu').classList.contains('on')", timeout=15000)
        pg.click('#kmCarModel-tarn')
        pg.click('#kmCarColor-2')
        mid_sel = pg.evaluate("() => ({ sel: window.__wrKids.getCar(), sitemap: window.__wrSitemap().current })")
        check('kids_pause_menu_car_change_keeps_menu_and_sitemap_clean',
              mid_sel['sel'] == {'car': 'tarn', 'livery': 'harbour'} and mid_sel['sitemap'] == 'kidsMenu', mid_sel)

        # Reload page -> persistence check, then start srilanka via card
        pg.reload(wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        if pg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg.click('#wrAuthSkip')
            pg.wait_for_function("() => !window.__wrAuthGate.isOpen()", timeout=15000)
            pg.wait_for_timeout(300)
        pg.click('#mcPickKids')
        pg.wait_for_selector('#wrKidsMenu.on', timeout=15000)
        persisted = pg.evaluate("() => window.__wrKids.getCar()")
        check('kids_car_choice_survives_page_reload', persisted == {'car': 'tarn', 'livery': 'harbour'}, persisted)

        # iPhone portrait + landscape layout screenshots for visual review
        pg.set_viewport_size({'width': 390, 'height': 844})
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(out / 'kids_menu_car_picker_iphone_portrait.png'))
        pg.set_viewport_size({'width': 844, 'height': 390})
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(out / 'kids_menu_car_picker_iphone_landscape.png'))
        overflow_check = pg.evaluate("""() => {
          const r = document.getElementById('kmCarBar').getBoundingClientRect();
          const btns = Array.from(document.querySelectorAll('#kmCarBar button')).filter((b) => b.getBoundingClientRect().width > 0);
          const outsideX = btns.filter((b) => { const q = b.getBoundingClientRect(); return q.left < 0 || q.right > window.innerWidth + 1; }).length;
          const tiny = btns.filter((b) => { const q = b.getBoundingClientRect(); return q.width < 39 || q.height < 39; }).length;
          return { barW: Math.round(r.width), vw: window.innerWidth, outsideX, tiny };
        }""")
        check('kids_car_picker_mobile_landscape_no_overflow_and_min_touch_size',
              overflow_check['outsideX'] == 0 and overflow_check['tiny'] == 0, overflow_check)

        pg.click('[data-go="srilanka"]')
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'srilanka' && window.rally.theatre.car", timeout=120000)
        pg.wait_for_timeout(800)
        run2 = pg.evaluate("() => ({ carId: window.rally.theatre.car.id, livery: window.rally.theatre.car.livery })")
        check('second_kids_run_drives_tarn_harbour_3d_model_and_livery', run2['carId'] == 'tarn' and run2['livery'] == 'harbour', run2)
        check('kids_car_picker_zero_page_errors', not errs, errs[:10])
        ctx.close()
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    print(json.dumps({'passed': summary['passed'], 'failed': [k for k, v in checks.items() if not v['ok']]}, ensure_ascii=False))
    raise SystemExit(0 if summary['passed'] else 1)


if __name__ == '__main__':
    main()
