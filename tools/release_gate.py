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
    for p in [preferred, preferred + 1, preferred + 2, 0]:
        try:
            with socket.socket() as s:
                s.bind(('127.0.0.1', p))
                return s.getsockname()[1]
        except OSError:
            continue
    raise RuntimeError('No free port')


def run_step(label, cmd, timeout_s=1200):
    print(f'\n===== GATE STEP: {label} =====', flush=True)
    t0 = time.time()
    res = subprocess.run(cmd, cwd=str(ROOT), timeout=timeout_s)
    dur = round(time.time() - t0, 1)
    ok = res.returncode == 0
    print(f'===== GATE {label}: {"PASS" if ok else "FAIL"} ({dur}s) =====\n', flush=True)
    return ok, dur, res.returncode


def wait_http(url, timeout_s=90):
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
    py = os.environ.get('PYTHON_BIN', 'python3')
    ap = argparse.ArgumentParser()
    ap.add_argument('--skip-compare', action='store_true', help='Skip reference physics/crash/UI regression comparison')
    ap.add_argument('--keep-going', action='store_true', help='Run all suites even if an earlier one fails (report all failures)')
    args = ap.parse_args()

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
        if not ok and not args.keep_going:
            sys.exit(1)

        port = free_port(8795)
        # Use localhost (not IP) so WebAuthn RP ID is a valid domain for passkey tests
        base_no_slash = f'http://localhost:{port}'
        log_f = open(log_path, 'w')
        proc = subprocess.Popen(
            ['npx', 'wrangler', 'dev', '--port', str(port), '--local', '--persist-to', str(persist_dir)],
            cwd=str(ROOT), stdout=log_f, stderr=subprocess.STDOUT,
        )
        if not wait_http(base_no_slash + '/api/health', 120):
            steps.append({'step': 'wrangler-up', 'ok': False, 'seconds': 120})
            raise RuntimeError(f'Gate Wrangler did not become healthy, see {log_path}')
        print(f'Gate Wrangler healthy on {base_no_slash} (isolated KV)', flush=True)

        suites = [
            ('version-consistency', [py, '-u', 'tools/check_version.py', base_no_slash]),
            ('release-stability-cache-audio', [py, '-u', 'tools/check_release_stability.py', base_no_slash + '/']),
            ('screens-iphone-ipad-desktop', [py, '-u', 'tools/check_screens_all.py', base_no_slash + '/']),
            ('kids-mode', [py, '-u', 'tools/check_kids.py', '--base', base_no_slash]),
            ('languages-tts', [py, '-u', 'tools/check_languages.py', '--base', base_no_slash]),
            ('cloud-auth-leaderboards-touch', [py, '-u', 'tools/check_cloud_touch.py', '--base', base_no_slash]),
        ]
        has_ref = (ROOT / 'reference' / 'original' / 'index.html').exists()
        if not args.skip_compare and has_ref:
            suites.append(('physics-damage-keyboard-scene-reference', [py, 'tools/compare_all.py', '--suite', 'physics,crashes,keyboard,scene', '--no-build']))
        elif not has_ref:
            print('NOTE: reference/original not present in this checkout -> reference comparison skipped on CI runner; full functional, stability, cache, audio and 8-device screen suites still run.', flush=True)

        for name, cmd in suites:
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
