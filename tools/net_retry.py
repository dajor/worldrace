#!/usr/bin/env python3
"""Run a command with hard per-attempt timeout and bounded retries.
Keeps stdout/stderr streaming per attempt so logs never go silent on flaky links.
Usage: python3 tools/net_retry.py --timeout 45 --retries 6 --delay 8 -- <cmd...>
"""
import argparse
import subprocess
import sys
import time
from datetime import datetime, timezone


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--timeout', type=int, default=45)
    ap.add_argument('--retries', type=int, default=6)
    ap.add_argument('--delay', type=int, default=8)
    ap.add_argument('cmd', nargs=argparse.REMAINDER)
    args = ap.parse_args()
    cmd = args.cmd[1:] if args.cmd and args.cmd[0] == '--' else args.cmd
    if not cmd:
        print('No command given', file=sys.stderr, flush=True)
        return 2

    for attempt in range(1, args.retries + 1):
        ts = datetime.now(timezone.utc).strftime('%H:%M:%SZ')
        print(f'[net_retry] attempt {attempt}/{args.retries} at {ts}: {" ".join(cmd)}', flush=True)
        try:
            res = subprocess.run(cmd, timeout=args.timeout)
            if res.returncode == 0:
                print(f'[net_retry] succeeded on attempt {attempt}', flush=True)
                return 0
            print(f'[net_retry] exit code {res.returncode}', flush=True)
        except subprocess.TimeoutExpired:
            print(f'[net_retry] timed out after {args.timeout}s', flush=True)
        except Exception as e:
            print(f'[net_retry] error: {e}', flush=True)
        if attempt < args.retries:
            time.sleep(args.delay)
    print(f'[net_retry] all {args.retries} attempts failed', flush=True)
    return 1


if __name__ == '__main__':
    sys.exit(main())
