#!/usr/bin/env python3
"""Mandatory pre-deploy release gate for World Race.

Runs build, isolated Wrangler (production build + clean local KV), then all
layout, stability, cache, auth, touch, language, kids and physics regression suites.
Exits non-zero on ANY failure so nothing broken gets uploaded.
"""
import argparse
import json
import os
import shutil
import socket
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def free_port(preferred=8795):
    for p in [preferred, preferred + 1, preferred + 2, preferred + 3, 0]:
        try:
            with socket.socket() as s:
                s.bind(('127.0.0.1', p))
                return s.getsockname()[1]
        except OSError:
            continue
    raise RuntimeError('No free port')


def run_step(label, cmd, timeout_s=1800):
    print(f'\n===== GATE STEP: {label} =====', flush=True)
    t0 = time.time()
    res = subprocess.run(cmd, cwd=str(ROOT), timeout=timeout_s)
    dur = round(time.time() - t0, 1)
    ok = res.returncode == 0
    print(f'===== GATE {label}: {"PASS" if ok else "FAIL"} ({dur}s) =====\n', flush=True)
    return ok, dur, res.returncode


def run_parallel_screens(py, base_url, gate_dir):
    names = [
        'iphone-portrait', 'iphone-portrait-compact', 'iphone-landscape', 'iphone-landscape-bars',
        'ipad-portrait', 'ipad-landscape', 'desktop-1440', 'desktop-1280',
    ]
    parts = [','.join(names[:4]), ','.join(names[4:])]
    print(f'\n===== GATE STEP: screens-iphone-ipad-desktop (2 parallel halves) =====', flush=True)
    t0 = time.time()
    handles = [open(gate_dir / f'screens_part{i + 1}.log', 'w') for i in range(2)]
    procs = []
    try:
        for i in range(2):
            cmd = [
                py, '-u', 'tools/check_screens_all.py', base_url + '/',
                '--devices', parts[i], '--out', str(gate_dir / f'screens_out_{i + 1}'),
            ]
            procs.append(subprocess.Popen(cmd, cwd=str(ROOT), stdout=handles[i], stderr=subprocess.STDOUT))
        for pr in procs:
            pr.wait(timeout=2400)
    finally:
        for h in handles:
            try:
                h.close()
            except Exception:
                pass
    for i in range(2):
        print(f'--- screens half {i + 1} tail ---', flush=True)
        lines = (gate_dir / f'screens_part{i + 1}.log').read_text(errors='replace').splitlines()
        for line in lines[-35:]:
            print(line, flush=True)
    ok = all(pr.returncode == 0 for pr in procs)
    dur = round(time.time() - t0, 1)
    print(f'===== GATE screens-iphone-ipad-desktop: {"PASS" if ok else "FAIL"} ({dur}s) =====\n', flush=True)
    return ok, dur


def wait_http(url, timeout_s=120):
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=5) as r:
                if r.status == 200:
                    return True
        except Exception:
            pass
        time.sleep(1.5)
    return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--skip-compare', action='store_true', help='Skip reference physics/crash/keyboard regression comparison')
    ap.add_argument('--keep-going', action='store_true', help='Run all suites even if an earlier one fails (report all failures)')
    args = ap.parse_args()
    py = os.environ.get('PYTHON_BIN', 'python3')

    gate_dir = ROOT / 'artifacts' / 'release_gate'
    if gate_dir.exists():
        shutil.rmtree(gate_dir)
    gate_dir.mkdir(parents=True, exist_ok=True)
    persist_dir = gate_dir / 'kv_state'
    log_path = gate_dir / 'wrangler.log'
    steps = []
    proc = None

    try:
        ok, dur, _ = run_step('build (tsc + vite build)', ['npm', 'run', 'build'], 300)
        steps.append({'step': 'build', 'ok': ok, 'seconds': dur})
        if not ok:
            sys.exit(1)

        port = free_port(8795)
        # localhost (not IP) so WebAuthn RP ID is valid for passkey tests
        base_no_slash = f'http://localhost:{port}'
        log_f = open(log_path, 'w')
        proc = subprocess.Popen(
            ['npx', 'wrangler', 'dev', '--port', str(port), '--local', '--persist-to', str(persist_dir)],
            cwd=str(ROOT), stdout=log_f, stderr=subprocess.STDOUT,
        )
        if not wait_http(base_no_slash + '/api/health', 120):
            raise RuntimeError(f'Gate Wrangler did not become healthy, see {log_path}')

        core = [
            ('version-consistency', [py, '-u', 'tools/check_version.py', base_no_slash]),
            ('release-stability-cache-audio', [py, '-u', 'tools/check_release_stability.py', base_no_slash + '/']),
        ]
        tail_suites = [
            ('kids-mode', [py, '-u', 'tools/check_kids.py', '--base', base_no_slash]),
            ('languages-tts', [py, '-u', 'tools/check_languages.py', '--base', base_no_slash]),
            ('cloud-auth-leaderboards-touch', [py, '-u', 'tools/check_cloud_touch.py', '--base', base_no_slash]),
            ('leaderboard-persistence-top10-trophy', [py, '-u', 'tools/check_leaderboard_trophy.py', '--base', base_no_slash]),
            ('trophy-name-save-ux', [py, '-u', 'tools/check_trophy_save_ux.py', '--base', base_no_slash]),
            ('gfx-context-loss-recovery-and-switch-stability', [py, '-u', 'tools/check_gfx_switch_recovery.py', '--base', base_no_slash]),
            ('community-registered-drivers-guests-counters', [py, '-u', 'tools/check_community_stats.py', '--base', base_no_slash]),
            ('environment-atmosphere-and-speed-feel', [py, '-u', 'tools/check_atmosphere_speed.py', '--base', base_no_slash]),
            ('ambient-soundscape-atmosphere', [py, '-u', 'tools/check_ambient_sound.py', '--base', base_no_slash]),
            ('sarvaz-reference-graphics-2-0', [py, '-u', 'tools/check_sarvaz_graphics.py', '--base', base_no_slash]),
            ('sri-lanka-tuktuk-bus-material-style', [py, '-u', 'tools/check_vehicle_style.py', '--base', base_no_slash]),
            ('kids-car-picker', [py, '-u', 'tools/check_kids_car_picker.py', '--base', base_no_slash]),
            ('german-radio-codriver-samples', [py, '-u', 'tools/check_de_radio_voice.py', '--base', base_no_slash]),
            ('graphics-2-0-three-biomes', [py, '-u', 'tools/check_biome_graphics20.py', '--base', base_no_slash]),
            ('navigation-passkey-attach-logout-sitemap', [py, '-u', 'tools/check_nav_passkey_logout.py', '--base', base_no_slash]),
            ('asset-loader-network-retry', [py, '-u', 'tools/check_asset_retry.py', '--base', base_no_slash]),
            ('offline-pwa-cache-and-play', [py, '-u', 'tools/check_offline_pwa.py', '--base', base_no_slash]),
            ('webkit-safari-engine-boot-and-retry', [py, '-u', 'tools/check_webkit_boot.py', '--base', base_no_slash]),
        ]
        has_ref = (ROOT / 'reference' / 'original' / 'index.html').exists()
        if not args.skip_compare and has_ref:
            tail_suites.append(('physics-damage-keyboard-scene-reference', [py, '-u', 'tools/compare_all.py', '--suite', 'physics,crashes,keyboard,scene', '--no-build']))
        elif not has_ref:
            print('NOTE: reference/original not in checkout -> reference comparison skipped on CI runner; all functional, stability, cache, audio and 8-device screen suites still run.', flush=True)

        screens_suite = [('screens-iphone-ipad-desktop', [py, '-u', 'tools/check_screens_all.py', base_no_slash + '/'])]
        all_suites = core + screens_suite + tail_suites
        for name, cmd in all_suites:
            ok, dur, rc = run_step(name, cmd, timeout_s=2400)
            steps.append({'step': name, 'ok': ok, 'seconds': dur, 'exitCode': rc})
            if not ok and not args.keep_going:
                break
    finally:
        if proc is not None:
            proc.terminate()
            try:
                proc.wait(timeout=15)
            except Exception:
                proc.kill()
        shutil.rmtree(persist_dir, ignore_errors=True)

    failed = [s for s in steps if not s['ok']]
    summary = {'passed': len(failed) == 0, 'steps': steps, 'failedCount': len(failed)}
    (gate_dir / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    print('\n================ RELEASE GATE SUMMARY ================')
    for s in steps:
        print(f"  {'PASS' if s['ok'] else 'FAIL'}  {s['step']} ({s['seconds']}s)")
    print(f"RESULT: {'ALL GREEN - READY TO DEPLOY' if not failed else str(len(failed)) + ' STEP(S) FAILED - DO NOT DEPLOY'}")
    print('=======================================================', flush=True)
    sys.exit(0 if not failed else 1)


if __name__ == '__main__':
    main()
