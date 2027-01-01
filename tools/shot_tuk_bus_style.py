#!/usr/bin/env python3
"""Deterministic close-up shots of Sri Lankan tuk-tuks and express buses (before/after camera parity)."""
import argparse
from pathlib import Path

from playwright.sync_api import sync_playwright


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default='artifacts/vehicle_style_shots')
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic', '--mute-audio'])
        ctx = b.new_context(viewport={'width': 1400, 'height': 900})
        ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
        pg = ctx.new_page()
        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrKids", timeout=180000)
        if pg.evaluate("() => window.__wrAuthGate && window.__wrAuthGate.isOpen()"):
            pg.evaluate("() => window.__wrAuthGate.close()")
        pg.wait_for_timeout(400)
        if pg.evaluate("() => document.getElementById('wrModeChooser') && document.getElementById('wrModeChooser').classList.contains('on')"):
            pg.evaluate("() => window.__wrKids.setMode('classic')")
            pg.wait_for_timeout(600)
        pg.evaluate("() => window.rally.drive({ course: 'srilanka', reverse: false, car: 'halden' })")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.rally.flow.stage.id === 'srilanka'", timeout=90000)
        pg.wait_for_timeout(1200)

        info = pg.evaluate("""() => {
          const st = window.rally.flow.stage, veh = st.__trafficVehicles || [];
          const findV = (pred) => veh.find(pred) || null;
          const tukF = findV(v => v.def.name === 'tukYellow' && v.dir === -1) || findV(v => v.def.name === 'tukYellow') || veh[0];
          const tukR = findV(v => v.def.name.startsWith('tuk') && v.dir === 1 && v !== tukF) || tukF;
          const busF = findV(v => v.def.name === 'busExpressBlue' && v.dir === -1) || findV(v => v.def.name === 'busExpressRed') || veh[0];
          for (const v of veh) { v.cruise = 0; v.curSpeed = 0; v.passing = 0; v.passCooldown = 999; }
          window.__shotTargets = { tukF, tukR, busF };
          return { count: veh.length, tuk: tukF && tukF.def.name, bus: busF && busF.def.name, busDir: busF && busF.dir, tukDir: tukF && tukF.dir };
        }""")
        print('targets', info, flush=True)

        def do_pose(fname, which, ds, dd):
            pg.evaluate("""({ which, ds, dd }) => {
              const r = window.rally, t = window.__shotTargets[which];
              const v = r.g.actor.v;
              v.reset(t.sPos - ds, t.curD + dd); v.hold = true; r.cam('bonnet');
              for (let i = 0; i < 80; i++) r.g.frame(1/60, 'move');
              r.g.frame(1/60, true);
              document.getAnimations().forEach(a => { try { a.finish(); } catch (e) {} });
              clearInterval(window.__hideToastIv);
              window.__hideToastIv = setInterval(() => {
                document.querySelectorAll('.toast, [class*="toast"], #wrTrophyCard, .rlyFull').forEach(el => { el.style.display = 'none'; });
                for (const el of document.querySelectorAll('div')) {
                  const r = el.getBoundingClientRect();
                  if (r.height > 24 && r.height < 100 && r.top > 120 && r.top < 420 && /Too far|Hold still/.test(el.textContent || '') && el.children.length < 5) el.style.display = 'none';
                }
              }, 20);
            }""", {'which': which, 'ds': ds, 'dd': dd})
            pg.wait_for_timeout(150)
            pg.screenshot(path=str(out / f'{fname}.png'))

        do_pose('tuk_front_34', 'tukF', 8.5, 2.6)
        do_pose('tuk_rear_34', 'tukR', 7.5, 2.4)
        do_pose('bus_front_34', 'busF', 13.5, 3.8)
        pg.screenshot(path=str(out / 'full_last.png'))
        b.close()


if __name__ == '__main__':
    main()
