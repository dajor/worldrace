#!/usr/bin/env python3
"""End-to-end tests for leaderboard persistence, Kids uploads and Top-10 trophy UI."""
import argparse
import json
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8788')
    ap.add_argument('--out', default=str(ROOT / 'artifacts' / 'leaderboard_trophy_check'))
    args = ap.parse_args()

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    checks = {}

    def check(name, ok, detail=None):
        checks[name] = {'ok': bool(ok), 'detail': detail}
        print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f" — {json.dumps(detail, ensure_ascii=False)[:500]}" if detail is not None else ''), flush=True)

    chrome_args = ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-quic']

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=chrome_args)
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
        pg = ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
        pg.on('console', lambda m: errors.append(f'console.error: {m.text}') if m.type == 'error' and '401 (Unauthorized)' not in m.text else None)

        pg.goto(args.base, wait_until='domcontentloaded')
        pg.wait_for_function("() => window.rally && window.rally.ready === true && window.__wrCloud && window.__wrKids && window.__wrAuthGate", timeout=180000)

        uname = 'trophy' + str(int(time.time()))[-7:]
        pg.evaluate("""async (u) => {
          await window.__wrCloud.loginPassword(u, 'testpass123', true);
          if (window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
        }""", uname)
        pg.wait_for_timeout(300)
        if pg.evaluate("() => document.getElementById('wrModeChooser').classList.contains('on')"):
            pg.click('#mcPickClassic')
            pg.wait_for_timeout(300)

        # 1) Prefill 12 classic bavaria entries slower than a real finish -> last POST returns topTen
        prefill = pg.evaluate("""async () => {
          const ranks = [];
          const okFlags = [];
          let last = null;
          for (let i = 0; i < 12; i++) {
            await window.__wrCloud.loginGuest('Rivale ' + (i + 1));
            last = await window.__wrCloud.api('/api/runs', { method: 'POST', body: { course: 'bavaria', reverse: false, condition: 'clear', car: 'vesper', timeSec: 400 + i * 5, topSpeedKmh: 150, lengthKm: 8, mode: 'classic' } });
            ranks.push(last.rank);
            okFlags.push(!!last.ok);
          }
          const tt = last.topTen || [];
          const sortedOk = tt.every((e, idx) => e.rank === idx + 1 && (idx === 0 || tt[idx - 1].timeSec <= e.timeSec));
          return { allOk: okFlags.every(Boolean) && ranks.every(r => r >= 1), lastTopTenLen: tt.length, sortedOk };
        }""")
        check('prefill_12_runs_ranks_and_topten_response', prefill['allOk'] and prefill['lastTopTenLen'] == 10 and prefill['sortedOk'], prefill)

        # 2) Real Classic finish -> KV persistence + trophy card
        pg.evaluate("""async (u) => { await window.__wrCloud.loginPassword(u, 'testpass123', false); await window.rally.drive({ course: 'bavaria', reverse: false, condition: 'clear', car: 'vesper' }); }""", uname)
        pg.wait_for_function("() => window.rally.ui.screen === 'hud'", timeout=60000)
        pg.evaluate("""() => { const r = window.rally; for (let i=0;i<120;i++) r.g.frame(1/60, 'move'); r.toFinish(90); }""")
        pg.wait_for_function("() => window.rally.state().page === 'results' && window.__wrLastSubmit", timeout=60000)
        pg.wait_for_selector('#wrTrophyCard.on', timeout=15000)
        pg.wait_for_timeout(600)
        c_res = pg.evaluate("""async () => {
          const sub = window.__wrLastSubmit;
          const card = document.getElementById('wrTrophyCard');
          const lb = await fetch('/api/leaderboard?course=bavaria&mode=classic').then(r => r.json());
          const uid = window.__wrCloud.getUser().id;
          const myLb = lb.entries.find(e => e.userId === uid);
          const r = card.getBoundingClientRect();
          return {
            subOk: sub.ok, subTopTenLen: (sub.topTen || []).length, subRank: sub.rank,
            lbTotal: lb.totalEntries, myLbRank: myLb && myLb.rank, myLbName: myLb && myLb.name, myInSubTopTen: (sub.topTen || []).some(e => e.userId === uid),
            cardVisible: getComputedStyle(card).display !== 'none',
            cardRows: card.querySelectorAll('.wr-tr-row').length,
            meRowText: card.querySelector('.wr-tr-row.me') ? card.querySelector('.wr-tr-row.me').innerText : '',
            cardInView: r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight,
          };
        }""")
        check('classic_real_finish_saved_in_kv_and_ranked', c_res['subOk'] and c_res['subTopTenLen'] == 10 and c_res['myLbRank'] == c_res['subRank'] and c_res['myLbRank'] >= 1 and c_res['lbTotal'] >= 13, c_res)
        check('classic_trophy_card_shows_name_and_top10_me_row', c_res['cardVisible'] and c_res['cardRows'] == 10 and c_res['myLbName'] in c_res['meRowText'] and 'DU' in c_res['meRowText'] and c_res['cardInView'], c_res)
        pg.screenshot(path=str(out / 'classic_trophy_desktop.png'))

        # 3) Rename via trophy card updates board without double-counting stats
        new_name = 'Cup ' + uname[-5:]
        before_runs = pg.evaluate("() => window.__wrCloud.api('/api/me/stats').then(d => d.stats.runs)")
        pg.fill('#wrTrophyCard .wr-tr-name', new_name)
        pg.click('#wrTrophyCard [data-tr-act="save-name"]')
        pg.wait_for_function(f"""() => window.__wrCloud.getTrophyState().status === 'done' && window.__wrCloud.getTrophyState().myName === '{new_name}'""", timeout=20000)
        pg.wait_for_timeout(400)
        ren = pg.evaluate("""async (nn) => {
          const lb = await fetch('/api/leaderboard?course=bavaria&mode=classic').then(r => r.json());
          const uid = window.__wrCloud.getUser().id;
          const me = lb.entries.find(e => e.userId === uid);
          const st = await window.__wrCloud.api('/api/me/stats');
          return { boardName: me && me.name, runsDelta: st.stats.runs, newName: nn };
        }""", new_name)
        ren['runsDelta'] = ren['runsDelta'] - before_runs
        check('trophy_rename_updates_board_without_double_count', ren['boardName'] == new_name and ren['runsDelta'] == 0, ren)

        # Trophy button opens matching leaderboard modal
        pg.click('#wrTrophyCard [data-tr-act="open-board"]')
        pg.wait_for_selector('#wrModalRoot.on', timeout=15000)
        pg.wait_for_function("() => document.querySelectorAll('#wrBoardData tbody tr').length >= 10", timeout=20000)
        bm = pg.evaluate("""() => ({
          course: document.getElementById('wrCourseSel').value,
          mode: document.getElementById('wrModeSel').value,
          meText: document.querySelector('#wrBoardData tr.me') ? document.querySelector('#wrBoardData tr.me').innerText : '',
        })""")
        check('trophy_opens_matching_leaderboard_modal_with_me_highlight', bm['course'] == 'bavaria' and bm['mode'] == 'classic' and new_name in bm['meText'] and 'TOP 10' in bm['meText'], bm)
        pg.select_option('#wrModeSel', 'kids')
        pg.wait_for_timeout(800)
        kids_empty_check = pg.evaluate("""() => {
          const rows = [...document.querySelectorAll('#wrBoardData tbody tr')].map(tr => tr.innerText);
          return { classicLeaked: rows.some(r => r.includes('Rivale 1')) };
        }""")
        check('leaderboard_modal_mode_switch_isolates_kids_from_classic', not kids_empty_check['classicLeaked'], kids_empty_check)
        pg.click('#wrModalClose')
        pg.wait_for_timeout(200)

        # 4) Kids finish auto-uploads to separate Kids board + inline trophy slot
        kids_prev_classic = pg.evaluate("() => fetch('/api/leaderboard?course=bavaria&mode=classic').then(r => r.json()).then(d => d.totalEntries)")
        pg.evaluate("""async () => { await window.__wrKids.setMode('kids'); await window.__wrKids.startKidsLevel('bavaria'); }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'hud' && window.__wrKids.isActive()", timeout=120000)
        pg.evaluate("""() => { const r = window.rally; for (let i=0;i<120;i++) r.g.frame(1/60, 'move'); r.toFinish(90); }""")
        pg.wait_for_function("() => window.rally.ui.screen === 'results' && window.__wrKids.isActive()", timeout=60000)
        pg.wait_for_function("() => { const s = window.__wrCloud.getTrophyState(); return s.status === 'done' && s.mode === 'kids'; }", timeout=60000)
        pg.wait_for_timeout(700)
        kres = pg.evaluate("""async () => {
          const slot = document.getElementById('krTrophySlot');
          const kl = await fetch('/api/leaderboard?course=bavaria&mode=kids').then(r => r.json());
          const cl = await fetch('/api/leaderboard?course=bavaria&mode=classic').then(r => r.json());
          const uid = window.__wrCloud.getUser().id;
          const myK = kl.entries.find(e => e.userId === uid);
          return {
            slotHasBox: !!slot.querySelector('.kr-tr-box'),
            slotHasMeRow: !!slot.querySelector('.wr-tr-row.me') && slot.querySelector('.wr-tr-row.me').innerText.includes(window.__wrCloud.getUser().displayName),
            kidsTotal: kl.totalEntries, myKidsRank: myK && myK.rank, myKidsMode: myK && myK.mode,
            classicTotal: cl.totalEntries,
          };
        }""")
        check('kids_finish_saved_to_kids_board_not_classic', kres['kidsTotal'] >= 1 and (kres['myKidsRank'] or 0) >= 1 and kres['myKidsMode'] == 'kids' and kres['classicTotal'] == kids_prev_classic, kres)
        check('kids_inline_trophy_slot_renders_top10_with_me', kres['slotHasBox'] and kres['slotHasMeRow'], kres)

        for vp in [{'width': 844, 'height': 390}, {'width': 844, 'height': 335}, {'width': 1024, 'height': 768}]:
            pg.set_viewport_size(vp)
            pg.wait_for_timeout(600)
            mob = pg.evaluate("""() => {
              const sels = ['#krAgain', '#krOther', '#krClassic', '#krAccountBtn', '#krBoardBtn'];
              const rects = sels.map(s => { const b = document.querySelector(s).getBoundingClientRect(); return { s, top: b.top, bottom: b.bottom, left: b.left, right: b.right }; });
              return { allInView: rects.every(b => b.top >= 0 && b.bottom <= innerHeight && b.left >= 0 && b.right <= innerWidth), rects };
            }""")
            check(f"kids_result_buttons_all_in_view_{vp['width']}x{vp['height']}", mob['allInView'], mob)
            pg.screenshot(path=str(out / f"kids_trophy_{vp['width']}x{vp['height']}.png"))

        # 5) Run outside Top-10 still persists and shows rank/cutoff hint
        pg.set_viewport_size({'width': 1280, 'height': 800})
        pg.evaluate("""async () => { await window.__wrKids.setMode('classic'); }""")
        pg.evaluate("""async () => {
          for (let i = 0; i < 12; i++) {
            await window.__wrCloud.loginGuest('Schnell ' + (i + 1));
            await window.__wrCloud.api('/api/runs', { method: 'POST', body: { course: 'snow', reverse: false, condition: 'clear', car: 'vesper', timeSec: 15.5 + i * 0.5, topSpeedKmh: 190, lengthKm: 7, mode: 'classic' } });
          }
        }""")
        pg.evaluate("""async (u) => { await window.__wrCloud.loginPassword(u, 'testpass123', false); await window.rally.drive({ course: 'snow', reverse: false, condition: 'clear', car: 'vesper' }); }""", uname)
        pg.wait_for_function("() => window.rally.ui.screen === 'hud'", timeout=60000)
        pg.evaluate("""() => { const r = window.rally; for (let i=0;i<120;i++) r.g.frame(1/60, 'move'); r.toFinish(90); }""")
        pg.wait_for_function("() => window.__wrLastSubmit && window.__wrCloud.getTrophyState().status === 'done' && window.__wrCloud.getTrophyState().course === 'snow' && window.__wrCloud.getTrophyState().mode === 'classic'", timeout=60000)
        pg.wait_for_timeout(700)
        out_res = pg.evaluate("""async () => {
          const st = window.__wrCloud.getTrophyState();
          const lb = await fetch('/api/leaderboard?course=snow&mode=classic').then(r => r.json());
          const uid = window.__wrCloud.getUser().id;
          const myLb = lb.entries.find(e => e.userId === uid);
          return { rank: st.rank, topTenLen: st.topTen.length, cutoff: st.topTenCutoffSec, timeSec: st.timeSec, lbRank: myLb && myLb.rank, total: st.totalEntries, cardText: document.getElementById('wrTrophyCard').innerText.includes('Rang #') };
        }""")
        check('outside_top10_still_persisted_with_rank_and_topten_cutoff', out_res['rank'] > 10 and out_res['lbRank'] == out_res['rank'] and out_res['topTenLen'] == 10 and out_res['total'] >= 13 and out_res['cutoff'] < out_res.get('timeSec', 99999) and out_res['cardText'], out_res)

        check('leaderboard_trophy_zero_page_errors', len(errors) == 0, errors[:8])
        browser.close()

    summary = {'passed': all(v['ok'] for v in checks.values()), 'checks': checks}
    (out / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    failed = [k for k, v in checks.items() if not v['ok']]
    print(json.dumps({'passed': summary['passed'], 'failed': failed}, indent=2), flush=True)
    return 0 if summary['passed'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
