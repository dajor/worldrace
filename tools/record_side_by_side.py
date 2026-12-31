#!/usr/bin/env python3
"""Record deterministic side-by-side gameplay MP4 videos (Original links, Nachbau rechts) via ffmpeg."""
import argparse
import io
import subprocess
import time
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = Path('/Users/daniel/dev/spiel')
ORIG_BASE = 'http://127.0.0.1:8471/index.html'
CLONE_BASE = 'http://127.0.0.1:4173/index.html'
VIEW_W, VIEW_H = 1280, 720

INIT_SCRIPT = """
(() => {
  let s = 42424242;
  const rng = () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  Math.random = rng;
})();
"""

CLIPS = [
    {'id': 'snow-night-halden-chase', 'hash': 'fresh&drive=snow,fwd,night,halden&ai=1&s=1300&freeze&q=high', 'cam': 'chase', 'lights': True, 'seconds': 8},
    {'id': 'forest-evening-vesper-chase', 'hash': 'fresh&drive=forest,fwd,evening,vesper&ai=1&s=1100&freeze&q=high', 'cam': 'chase', 'lights': False, 'seconds': 8},
    {'id': 'snow-night-cockpit', 'hash': 'fresh&drive=snow,fwd,night,tarn&ai=1&s=1500&freeze&q=high', 'cam': 'cockpit', 'lights': True, 'seconds': 8},
]

FPS = 30
STEP_DT = 1 / FPS


def route_common(route):
    url = route.request.url
    if 'static.itch.io/htmlgame.js' in url:
        route.fulfill(path=str(ROOT / 'reference' / 'original' / 'htmlgame.js'), content_type='application/javascript')
        return
    if url.startswith('http://127.0.0.1') or url.startswith('data:') or url.startswith('blob:'):
        route.continue_()
        return
    route.fulfill(status=204, body='{}')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only', default='')
    args = ap.parse_args()

    started = []
    def up(port):
        try:
            return urllib.request.urlopen(f'http://127.0.0.1:{port}/', timeout=1.5).status < 500
        except Exception:
            return False
    if not up(8471):
        started.append(subprocess.Popen(['python3', '-m', 'http.server', '8471', '--bind', '127.0.0.1', '-d', str(ROOT / 'reference' / 'original')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
    if not up(4173):
        started.append(subprocess.Popen(['npx', 'vite', 'preview', '--port', '4173', '--strictPort', '--host', '127.0.0.1'], cwd=str(ROOT), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
    for _ in range(60):
        if up(8471) and up(4173):
            break
        time.sleep(0.25)
    out_dir = ROOT / 'artifacts' / 'videos'
    out_dir.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=[
            '--use-angle=metal', '--enable-webgl', '--autoplay-policy=no-user-gesture-required',
            '--disable-background-timer-throttling', '--force-color-profile=srgb',
        ])
        for clip in CLIPS:
            if args.only and clip['id'] != args.only:
                continue
            o_ctx = browser.new_context(viewport={'width': VIEW_W, 'height': VIEW_H}, device_scale_factor=1)
            c_ctx = browser.new_context(viewport={'width': VIEW_W, 'height': VIEW_H}, device_scale_factor=1)
            o, c = o_ctx.new_page(), c_ctx.new_page()
            for pg in (o, c):
                pg.add_init_script(INIT_SCRIPT)
                pg.route('**/*', route_common)
            o.goto(f'{ORIG_BASE}#{clip["hash"]}', wait_until='domcontentloaded', timeout=120000)
            c.goto(f'{CLONE_BASE}#{clip["hash"]}', wait_until='domcontentloaded', timeout=120000)
            o.wait_for_function('() => window.rally && window.rally.ready === true', timeout=120000)
            c.wait_for_function('() => window.rally && window.rally.ready === true && window.__sim', timeout=120000)

            for pg in (o, c):
                pg.evaluate('(m) => { rally.cam(m); rally.theatre.cams.snap(); rally.lights(' + ('true' if clip['lights'] else 'false') + '); }', clip['cam'])

            mp4_path = out_dir / f"{clip['id']}_side_by_side.mp4"
            # Simpler & robust: write raw frames to two .yuv files then encode after capture.
            o_raw = out_dir / f".{clip['id']}_orig.rgb"
            c_raw = out_dir / f".{clip['id']}_clone.rgb"
            n_frames = int(clip['seconds'] * FPS)
            with open(o_raw, 'wb') as fo, open(c_raw, 'wb') as fc:
                for f in range(n_frames):
                    o.evaluate('(dt) => rally.step(dt, {hz: 60, paint: "last"})', STEP_DT)
                    c.evaluate('(dt) => rally.step(dt, {hz: 60, paint: "last"})', STEP_DT)
                    bo = o.screenshot(type='png')
                    bc = c.screenshot(type='png')
                    im_o = Image.open(io.BytesIO(bo)).convert('RGB')
                    im_c = Image.open(io.BytesIO(bc)).convert('RGB')
                    for im, lbl, col in ((im_o, 'ORIGINAL', (255, 210, 40)), (im_c, 'NACHBAU', (80, 220, 255))):
                        from PIL import ImageDraw as ID
                        dr = ID.Draw(im)
                        dr.rectangle([8, 8, 175, 40], fill=(15, 20, 24))
                        dr.text((16, 15), lbl, fill=col)
                    fo.write(im_o.tobytes())
                    fc.write(im_c.tobytes())

            # Better contact grid: 2x2 pairs (4 timestamps -> each pair shows orig|clone side by side at 640x360 -> 1280x720 per timestamp? Build 2x2 grid of 1280x720 pair-panels = 2560x1440)
            pair_sheet = Image.new('RGB', (2560, 1440), (12, 18, 22))
            with open(o_raw, 'rb') as fo, open(c_raw, 'rb') as fc:
                for i, idx in enumerate([int(n_frames * 0.15), int(n_frames * 0.38), int(n_frames * 0.62), int(n_frames * 0.85)]):
                    fo.seek(idx * VIEW_W * VIEW_H * 3)
                    fc.seek(idx * VIEW_W * VIEW_H * 3)
                    io_img = Image.frombytes('RGB', (VIEW_W, VIEW_H), fo.read(VIEW_W * VIEW_H * 3))
                    ic_img = Image.frombytes('RGB', (VIEW_W, VIEW_H), fc.read(VIEW_W * VIEW_H * 3))
                    panel = Image.new('RGB', (1280, 720))
                    panel.paste(io_img.resize((640, 360)), (0, 30))
                    panel.paste(ic_img.resize((640, 360)), (640, 30))
                    # also larger lower pair showing zoom on car & HUD
                    panel.paste(io_img.crop((300, 260, 980, 660)).resize((640, 326)), (0, 394))
                    panel.paste(ic_img.crop((300, 260, 980, 660)).resize((640, 326)), (640, 394))
                    ImageDraw.Draw(panel).text((10, 8), f"Orig t={idx/FPS:.2f}s | Clone unten/rechts", fill=(255, 210, 40))
                    pair_sheet.paste(panel, ((i % 2) * 1280, (i // 2) * 720))
            pair_sheet.save(out_dir / f"{clip['id']}_frames_grid.png")

            enc = [
                'ffmpeg', '-y', '-loglevel', 'error',
                '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VIEW_W}x{VIEW_H}', '-r', str(FPS), '-i', str(o_raw),
                '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VIEW_W}x{VIEW_H}', '-r', str(FPS), '-i', str(c_raw),
                '-filter_complex', '[0:v][1:v]hstack=inputs=2[v]',
                '-map', '[v]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', str(mp4_path),
            ]
            subprocess.run(enc, check=True)
            o_raw.unlink(missing_ok=True)
            c_raw.unlink(missing_ok=True)
            print(f"Saved video: {mp4_path}")
            o_ctx.close()
            c_ctx.close()
        browser.close()
    for proc in started:
        proc.terminate()


if __name__ == '__main__':
    main()
