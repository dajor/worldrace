#!/usr/bin/env python3
"""Deterministic side-by-side verification harness: Original vs Rebuild."""
import argparse
import datetime as dt
import html
import json
import math
import os
import shutil
import signal
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

ROOT = Path('/Users/daniel/dev/spiel')
ORIG_DIR = ROOT / 'reference' / 'original'
ORIG_PORT = 8471
CLONE_PORT = 4173
ORIG_BASE = f'http://127.0.0.1:{ORIG_PORT}/index.html'
CLONE_BASE = f'http://127.0.0.1:{CLONE_PORT}/index.html'
VIEW_W, VIEW_H = 1600, 900

CHROME_ARGS = [
    '--use-angle=metal',
    '--enable-webgl',
    '--autoplay-policy=no-user-gesture-required',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--force-color-profile=srgb',
]

INIT_SCRIPT = """
(() => {
  let s = 123456789;
  const rng = () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  Math.random = rng;
  window.__reseed = (n) => { s = n >>> 0; };
})();
"""

JS_FULL_STATE = r"""
() => {
  const st = rally.state();
  const a = rally.g && rally.g.actor;
  const v = a ? a.v : null;
  const hud = {};
  for (const el of document.querySelectorAll('.sf [data-r]')) {
    const k = el.getAttribute('data-r');
    const t = (el.textContent || '').trim();
    if (t) hud[k] = t;
  }
  return Object.assign({}, st, {
    hudTexts: hud,
    extra: v ? {
      fwdSpeed: v.forwardSpeed, beta: v.beta, yawRate: v.yawRate,
      steerAngle: v.steerAngle, throttle: v.throttle, brake: v.brake, handbrake: v.handbrake,
      boost: v.engine.boost, shifting: v.engine.shifting,
      slip: Array.from(v.wheels || []).map(w => [w.load, w.slipRatio, w.slipAngle, w.punctured ? 1 : 0]),
    } : null,
  });
}
"""

JS_SCENE_INFO = r"""
() => {
  const r = window.rally;
  const renderer = r.g.renderer;
  const scene = r.theatre.world.scene;
  const lights = [];
  scene.traverse((o) => {
    if (o.isLight) {
      lights.push({
        type: o.type, intensity: +o.intensity.toFixed(5), color: o.color.getHexString(),
        pos: [o.position.x, o.position.y, o.position.z].map(v => +v.toFixed(2)),
        castShadow: !!o.castShadow,
        shadowMap: o.castShadow ? [o.shadow.mapSize.x, o.shadow.mapSize.y] : null,
      });
    }
  });
  lights.sort((a, b) => (a.type + a.color).localeCompare(b.type + b.color));
  const cam = r.camera;
  const fog = scene.fog ? {
    type: scene.fog.isFogExp2 ? 'FogExp2' : 'Fog',
    color: scene.fog.color.getHexString(),
    near: scene.fog.near != null ? +scene.fog.near.toFixed(2) : null,
    far: scene.fog.far != null ? +scene.fog.far.toFixed(2) : null,
    density: scene.fog.density != null ? +scene.fog.density.toFixed(6) : null,
  } : null;
  const world = r.theatre.world;
  return {
    lights, fog,
    camera: cam ? { fov: +cam.fov.toFixed(3), near: +cam.near.toFixed(4), far: +cam.far.toFixed(2), pos: cam.position.toArray().map(v => +v.toFixed(3)) } : null,
    renderer: {
      toneMapping: renderer.toneMapping, exposure: renderer.toneMappingExposure,
      shadowEnabled: renderer.shadowMap.enabled, shadowType: renderer.shadowMap.type,
      pixelRatio: renderer.getPixelRatio(),
    },
    look: JSON.parse(JSON.stringify(world.look || {})),
    night: !!world.snow || undefined ? undefined : undefined,
    snowFlag: !!world.snow,
    condition: world.condition,
  };
}
"""

JS_PICK_CRASH_TARGET = r"""
(args) => {
  const v = rally.g.actor.v;
  const { sPos, kind, minR } = args;
  v.reset(sPos, 0);
  const pos = Array.from(v.pos);
  let best = null, bestDist = Infinity;
  for (const s of rally.theatre.stage.allSolids) {
    if (!s || s.down || s.kind !== kind) continue;
    if (minR && s.r < minR) continue;
    const d = Math.hypot(s.x - pos[0], s.z - pos[2]);
    if (d >= 12 && d <= 70 && d < bestDist) { bestDist = d; best = s; }
  }
  if (!best) return { found: false, sPos, kind };
  return { found: true, sPos, kind, tx: best.x, tz: best.z, speedKmh: args.speedKmh, d: args.d || 0 };
}
"""

JS_AIM_AT_TARGET = r"""
(target) => {
  const v = rally.g.actor.v;
  v.reset(target.sPos, target.d || 0);
  v.hold = false;
  const pos = Array.from(v.pos);
  const q = Array.from(v.quat);
  const fx = 2 * (q[0] * q[2] + q[3] * q[1]), fz = 1 - 2 * (q[0] * q[0] + q[1] * q[1]);
  const curYaw = Math.atan2(fx, fz);
  const targetYaw = Math.atan2(target.tx - pos[0], target.tz - pos[2]);
  let dyaw = targetYaw - curYaw;
  while (dyaw > Math.PI) dyaw -= 2 * Math.PI;
  while (dyaw < -Math.PI) dyaw += 2 * Math.PI;
  const sy = Math.sin(dyaw / 2), cy = Math.cos(dyaw / 2);
  v.quat.set([cy * q[0] + sy * q[2], cy * q[1] + sy * q[3], cy * q[2] - sy * q[0], cy * q[3] - sy * q[1]]);
  const spd = target.speedKmh / 3.6;
  v.vel.set([Math.sin(targetYaw) * spd, 0, Math.cos(targetYaw) * spd]);
  v.angvel.set([0, 0, 0]);
  return true;
}
"""


def is_up(port: int) -> bool:
    try:
        with urllib.request.urlopen(f'http://127.0.0.1:{port}/', timeout=1.5) as r:
            return r.status < 500
    except Exception:
        return False


class ManagedServers:
    def __init__(self):
        self.procs = []

    def ensure_ref(self):
        if is_up(ORIG_PORT):
            return
        p = subprocess.Popen(
            [sys.executable, '-m', 'http.server', str(ORIG_PORT), '--bind', '127.0.0.1', '-d', str(ORIG_DIR)],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        self.procs.append(p)
        for _ in range(60):
            if is_up(ORIG_PORT):
                return
            time.sleep(0.25)
        raise RuntimeError('Reference server failed to start')

    def ensure_clone(self):
        if is_up(CLONE_PORT):
            return
        p = subprocess.Popen(
            ['npx', 'vite', 'preview', '--port', str(CLONE_PORT), '--strictPort', '--host', '127.0.0.1'],
            cwd=str(ROOT), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        self.procs.append(p)
        for _ in range(60):
            if is_up(CLONE_PORT):
                return
            time.sleep(0.25)
        raise RuntimeError('Clone preview server failed to start')

    def close(self):
        for p in self.procs:
            try:
                p.terminate()
            except Exception:
                pass


def route_common(route):
    url = route.request.url
    if 'static.itch.io/htmlgame.js' in url:
        route.fulfill(path=str(ORIG_DIR / 'htmlgame.js'), content_type='application/javascript')
        return
    if url.startswith('http://127.0.0.1') or url.startswith('data:') or url.startswith('blob:'):
        route.continue_()
        return
    route.fulfill(status=204, content_type='application/json', body='{}')


class TwinRunner:
    def __init__(self, browser):
        self.browser = browser
        self.o_ctx = None
        self.c_ctx = None
        self.o = None
        self.c = None
        self.o_errors = []
        self.c_errors = []

    def open(self, hash_params: str, quality: str = 'high'):
        self.close()
        self.o_ctx = self.browser.new_context(viewport={'width': VIEW_W, 'height': VIEW_H}, device_scale_factor=1)
        self.c_ctx = self.browser.new_context(viewport={'width': VIEW_W, 'height': VIEW_H}, device_scale_factor=1)
        self.o = self.o_ctx.new_page()
        self.c = self.c_ctx.new_page()
        self.o_errors = []
        self.c_errors = []
        self.o.on('pageerror', lambda e: self.o_errors.append(str(e)))
        self.c.on('pageerror', lambda e: self.c_errors.append(str(e)))
        self.o.on('console', lambda m: self.o_errors.append('console.error: ' + m.text[:200]) if m.type == 'error' else None)
        self.c.on('console', lambda m: self.c_errors.append('console.error: ' + m.text[:200]) if m.type == 'error' else None)
        for pg in (self.o, self.c):
            pg.add_init_script(INIT_SCRIPT)
            pg.route('**/*', route_common)

        h_o = hash_params
        h_c = hash_params
        self.o.goto(f'{ORIG_BASE}#{h_o}', wait_until='domcontentloaded', timeout=120000)
        self.c.goto(f'{CLONE_BASE}#{h_c}', wait_until='domcontentloaded', timeout=120000)
        self.o.wait_for_function('() => window.rally && window.rally.ready === true', timeout=120000)
        self.c.wait_for_function('() => window.rally && window.rally.ready === true && window.__sim', timeout=120000)
        self.o.evaluate('(q) => rally.store.saveSettings(Object.assign(rally.store.settings(), {quality: q}))', quality)
        self.c.evaluate('(q) => rally.store.saveSettings(Object.assign(rally.store.settings(), {quality: q}))', quality)

    def close(self):
        for c in (self.o_ctx, self.c_ctx):
            if c:
                try:
                    c.close()
                except Exception:
                    pass
        self.o_ctx = self.c_ctx = self.o = self.c = None

    def step_both(self, dt, paint='none'):
        so = self.o.evaluate('(a) => rally.step(a.dt, {hz: a.hz, paint: a.paint})', {'dt': dt, 'hz': 60, 'paint': paint})
        sc = self.c.evaluate('(a) => rally.step(a.dt, {hz: a.hz, paint: a.paint})', {'dt': dt, 'hz': 60, 'paint': paint})
        return so, sc

    def full_state_both(self):
        so = self.o.evaluate(JS_FULL_STATE)
        sc = self.c.evaluate(JS_FULL_STATE)
        return so, sc

    def set_camera_key(self, pg, target):
        target_norm = 'cockpit' if target == 'driver' else target
        for _ in range(7):
            cur = pg.evaluate('() => rally.state().camera')
            if cur == target_norm:
                pg.evaluate("() => rally.step(1/60, {hz: 60, paint: 'none'})")
                return cur
            pg.keyboard.press('KeyC')
            pg.evaluate("() => rally.step(1/30, {hz: 60, paint: 'none'})")
        return pg.evaluate('() => rally.state().camera')

    def set_camera_both(self, mode):
        internal = 'cockpit' if mode == 'driver' else mode
        self.o.evaluate('(m) => { rally.cam(m); rally.theatre.cams.snap(); }', internal)
        self.c.evaluate('(m) => { rally.cam(m); rally.theatre.cams.snap(); }', internal)
        self.step_both(0.05, 'last')
        co = self.o.evaluate('() => rally.state().camera')
        cc = self.c.evaluate('() => rally.state().camera')
        return co, cc

    def set_lights_both(self, on):
        self.o.evaluate('(v) => rally.lights(v)', on)
        self.c.evaluate('(v) => rally.lights(v)', on)


    def settle_and_finish_anim(self):
        for pg in (self.o, self.c):
            try:
                pg.wait_for_function('() => !rally.theatre || !rally.theatre.building', timeout=30000)
            except Exception:
                pass
        self.step_both(1 / 60, 'last')
        for pg in (self.o, self.c):
            pg.evaluate("() => { document.getAnimations().forEach(a => { try { a.finish(); } catch(e) {} }); }")
            pg.evaluate("() => rally.paint()")

    def hud_diff(self, so, sc):
        ho, hc = so.get('hudTexts', {}), sc.get('hudTexts', {})
        keys = set(ho) | set(hc)
        diffs = {k: [ho.get(k), hc.get(k)] for k in sorted(keys) if ho.get(k) != hc.get(k)}
        return diffs


# ---------------- Image metrics ----------------
def box_mean_2d(x: np.ndarray, r: int) -> np.ndarray:
    h, w = x.shape
    xp = np.pad(x, ((r + 1, r), (r + 1, r)), mode='constant')
    cs = xp.cumsum(axis=0).cumsum(axis=1)
    y = cs[2 * r + 1:, 2 * r + 1:] - cs[:-(2 * r + 1), 2 * r + 1:] - cs[2 * r + 1:, :-(2 * r + 1)] + cs[:-(2 * r + 1), :-(2 * r + 1)]
    # Align output shape to (h, w)
    return y[:h, :w] / float((2 * r + 1) ** 2)


def box_filter(x: np.ndarray, r: int = 5) -> np.ndarray:
    k = 2 * r + 1
    pad = np.pad(x, ((k, k), (k, k)), mode='reflect')
    cs = np.pad(pad.cumsum(axis=0).cumsum(axis=1), ((1, 0), (1, 0)))
    out = cs[k:, k:] - cs[:-k, k:] - cs[k:, :-k] + cs[:-k, :-k]
    return out[:x.shape[0], :x.shape[1]] / (k * k)


def ssim_luma(a: np.ndarray, b: np.ndarray) -> float:
    a = a.astype(np.float64)
    b = b.astype(np.float64)
    c1 = (0.01 * 255) ** 2
    c2 = (0.03 * 255) ** 2
    mu1 = box_filter(a, 5)
    mu2 = box_filter(b, 5)
    mu1_sq = mu1 * mu1
    mu2_sq = mu2 * mu2
    mu12 = mu1 * mu2
    sig1_sq = box_filter(a * a, 5) - mu1_sq
    sig2_sq = box_filter(b * b, 5) - mu2_sq
    sig12 = box_filter(a * b, 5) - mu12
    s = ((2 * mu12 + c1) * (2 * sig12 + c2)) / ((mu1_sq + mu2_sq + c1) * (sig1_sq + sig2_sq + c2))
    return float(np.clip(s.mean(), -1.0, 1.0))


def image_metrics(p_o: bytes, p_c: bytes) -> dict:
    io = Image.open(__import__('io').BytesIO(p_o)).convert('RGB')
    ic = Image.open(__import__('io').BytesIO(p_c)).convert('RGB')
    ao = np.asarray(io, dtype=np.float32)
    ac = np.asarray(ic, dtype=np.float32)
    if ao.shape != ac.shape:
        return {'ssim': 0.0, 'psnr': 0.0, 'meanAbsDiff': 255.0, 'pctDiffOver16': 100.0}
    mse = float(np.mean((ao - ac) ** 2))
    psnr = 10 * math.log10((255.0 ** 2) / mse) if mse > 1e-9 else 99.0
    la = ao @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    lb = ac @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    mad = float(np.abs(ao - ac).mean())
    pct16 = float((np.abs(ao - ac).max(axis=2) > 16).mean() * 100)
    return {
        'ssim': round(ssim_luma(la, lb), 5),
        'psnr': round(psnr, 2),
        'meanAbsDiff': round(mad, 4),
        'pctDiffOver16': round(pct16, 3),
    }


def get_font(size):
    for candidate in [
        '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
        '/System/Library/Fonts/Helvetica.ttc',
        '/Library/Fonts/Arial.ttf',
    ]:
        if os.path.exists(candidate):
            try:
                return ImageFont.truetype(candidate, size)
            except Exception:
                pass
    try:
        return ImageFont.load_default(size=size)
    except Exception:
        return ImageFont.load_default()


def make_contact_sheet(p_o: bytes, p_c: bytes, title: str, metrics: dict, out_path: Path):
    io = Image.open(__import__('io').BytesIO(p_o)).convert('RGB').resize((960, 540), Image.LANCZOS)
    ic = Image.open(__import__('io').BytesIO(p_c)).convert('RGB').resize((960, 540), Image.LANCZOS)
    arr_o = np.asarray(io, dtype=np.int16)
    arr_c = np.asarray(ic, dtype=np.int16)
    diff = np.clip(np.abs(arr_o - arr_c) * 4, 0, 255).astype(np.uint8)
    idiff = Image.fromarray(diff)

    sheet = Image.new('RGB', (1920, 1160), (18, 24, 28))
    sheet.paste(io, (0, 50))
    sheet.paste(ic, (960, 50))
    sheet.paste(idiff, (0, 620))
    d = ImageDraw.Draw(sheet)
    f_lbl = get_font(22)
    f_txt = get_font(20)
    d.text((16, 12), f'ORIGINAL: {title[:100]}', fill=(240, 200, 50), font=f_lbl)
    d.text((976, 12), 'REBUILD (Nachbau)', fill=(100, 220, 255), font=f_lbl)
    d.text((16, 592), 'DIFF x4', fill=(255, 120, 120), font=f_lbl)

    lines = [
        f'SSIM:        {metrics.get("ssim", 0):.5f}',
        f'PSNR:        {metrics.get("psnr", 0):.2f} dB',
        f'Mean Abs D:  {metrics.get("meanAbsDiff", 0):.4f} / 255',
        f'Pixels>16:   {metrics.get("pctDiffOver16", 0):.3f} %',
        f'Extra:       {metrics.get("extra", "")}',
        f'Pass:        {metrics.get("pass", True)}',
    ]
    y = 660
    for ln in lines:
        d.text((990, y), ln, fill=(230, 235, 240), font=f_txt)
        y += 48
    sheet.save(out_path)


def state_diff_metrics(series_o, series_c):
    n = min(len(series_o), len(series_c))
    series_o, series_c = series_o[:n], series_c[:n]
    max_pos, max_spd, max_rpm, max_dmg = 0.0, 0.0, 0.0, 0.0
    sq_spd, sq_pos = 0.0, 0.0
    gear_mismatch, calls_diff = 0, 0

    def pos_of(st):
        return (st.get('car') or {}).get('pos') or [0, 0, 0]

    for so, sc in zip(series_o, series_c):
        co, cc = so.get('car') or {}, sc.get('car') or {}
        spdo, spdc = co.get('speed') or 0, cc.get('speed') or 0
        max_spd = max(max_spd, abs(spdo - spdc))
        sq_spd += (spdo - spdc) ** 2
        po, pc = pos_of(so), pos_of(sc)
        dp2 = sum((a - b) ** 2 for a, b in zip(po, pc))
        max_pos = max(max_pos, math.sqrt(dp2))
        sq_pos += dp2
        max_rpm = max(max_rpm, abs((co.get('rpm') or 0) - (cc.get('rpm') or 0)))
        max_dmg = max(max_dmg, max(abs(co.get('damage', {}).get(k, 0) - cc.get('damage', {}).get(k, 0)) for k in ('body', 'engine', 'gearbox', 'suspension', 'steering', 'lights')))
        if co.get('gear') != cc.get('gear'):
            gear_mismatch += 1
        calls_diff = max(calls_diff, abs(((so.get('drive') or {}).get('calls') or 0) - ((sc.get('drive') or {}).get('calls') or 0)))
    return {
        'samples': n,
        'posRmse': round(math.sqrt(sq_pos / max(1, n)), 6),
        'maxPosDiff': round(max_pos, 6),
        'speedRmse': round(math.sqrt(sq_spd / max(1, n)), 6),
        'maxSpeedDiff': round(max_spd, 6),
        'maxRpmDiff': round(max_rpm, 3),
        'maxDamageDiff': round(max_dmg, 6),
        'gearMismatches': gear_mismatch,
        'maxCallsDiff': calls_diff,
    }


def write_html_report(run_dir: Path, report: dict):
    def esc(s):
        return html.escape(str(s))

    overall = report['scores']['overall']
    score_cls = 'good' if overall >= 90 else ('warn' if overall >= 70 else 'bad')
    rows_html = []

    for sec_key, sec in report['sections'].items():
        items = sec.get('items', [])
        rows_html.append(f'<h2>{esc(sec_key)} <small>(Score: {sec.get("score", 0):.1f})</small></h2>')
        rows_html.append('<table><tr><th>Test</th><th>Kennzahlen</th><th>Status</th><th>Bild</th></tr>')
        for it in items:
            st = '<span class="pill good">PASS</span>' if it.get('pass') else '<span class="pill bad">CHECK</span>'
            metrics_str = '<br>'.join(f'{esc(k)}: <b>{esc(v)}</b>' for k, v in it.get('metrics', {}).items())
            img_html = ''
            if it.get('sheet'):
                rel = 'images/' + it['sheet']
                img_html = f'<a href="{esc(rel)}"><img src="{esc(rel)}" loading="lazy" style="max-width:520px"></a>'
            rows_html.append(f'<tr><td>{esc(it["name"])}</td><td class="mono">{metrics_str}</td><td>{st}</td><td>{img_html}</td></tr>')
        rows_html.append('</table>')

    regressions = report.get('regressions', [])
    reg_html = ''.join(f'<li>{esc(r)}</li>' for r in regressions) or '<li>Keine Regressionen gegen Baseline gefunden.</li>'

    doc = f"""<!doctype html>
<html lang="de"><head><meta charset="utf-8"><title>Scandinavian Flick — Vergleichsreport {esc(report['runId'])}</title>
<style>
body{{background:#0f1417;color:#e8eef2;font-family:system-ui,-apple-system,sans-serif;margin:24px;line-height:1.4}}
h1,h2{{color:#fff}} h2{{margin-top:32px;border-bottom:2px solid #26323a;padding-bottom:6px}}
small{{font-weight:400;color:#9fb0ba}}
.score{{display:inline-block;font-size:52px;font-weight:900;padding:14px 28px;border-radius:12px;background:#1b252b;margin-right:20px}}
.score.good{{color:#4ade80}} .score.warn{{color:#fbbf24}} .score.bad{{color:#f87171}}
.pill{{padding:3px 10px;border-radius:999px;font-weight:700;font-size:12px}} .pill.good{{background:#14532d;color:#86efac}} .pill.bad{{background:#7f1d1d;color:#fecaca}}
table{{width:100%;border-collapse:collapse;font-size:13px}} td,th{{border:1px solid #26323a;padding:8px;text-align:left;vertical-align:top}}
th{{background:#182229}} .mono{{font-family:ui-monospace,monospace;white-space:normal}}
.cards{{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:16px 0}}
.card{{background:#182229;border-radius:10px;padding:14px}} .card b{{font-size:28px;display:block}}
</style></head><body>
<h1>Scandinavian Flick — Original vs Nachbau</h1>
<p>Lauf: <code>{esc(report['runId'])}</code> · Commit/Version Original: Upload 21895706 (eingefroren lokal) · Auflösung: {VIEW_W}×{VIEW_H}</p>
<div><span class="score {score_cls}">{overall:.2f}</span></div>
<div class="cards">
  <div class="card">Fahrphysik (30%)<b>{report['scores']['physics']:.2f}</b></div>
  <div class="card">Optik / Golden Shots (35%)<b>{report['scores']['visuals']:.2f}</b></div>
  <div class="card">Schaden &amp; Folgeschäden (20%)<b>{report['scores']['damage']:.2f}</b></div>
  <div class="card">UI, Steuerung &amp; Szene (15%)<b>{report['scores']['ui']:.2f}</b></div>
</div>
<h2>Baseline- &amp; Regressionsprüfung</h2>
<ul>{reg_html}</ul>
<p>Konsolen-/Seitenfehler Original: {len(report.get('errorsOriginal', []))}, Nachbau: {len(report.get('errorsClone', []))}</p>
{''.join(rows_html)}
</body></html>"""
    (run_dir / 'index.html').write_text(doc, encoding='utf-8')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--suite', default='all', help='all or comma-separated: physics,keyboard,scene,visuals,crashes,ui,perf')
    ap.add_argument('--set-baseline', action='store_true')
    ap.add_argument('--no-build', action='store_true')
    ap.add_argument('--quick', action='store_true')
    args = ap.parse_args()

    suites = set(['physics', 'keyboard', 'scene', 'visuals', 'crashes', 'ui', 'perf']) if args.suite == 'all' else set(args.suite.split(','))

    servers = ManagedServers()
    servers.ensure_ref()
    if not args.no_build:
        print('Building clone (tsc + vite build)...', flush=True)
        subprocess.run(['npm', 'run', 'build'], cwd=str(ROOT), check=True, capture_output=True)
    servers.ensure_clone()

    run_id = dt.datetime.now().strftime('%Y%m%d_%H%M%S')
    run_dir = ROOT / 'artifacts' / 'runs' / run_id
    img_dir = run_dir / 'images'
    img_dir.mkdir(parents=True, exist_ok=True)

    report = {
        'runId': run_id,
        'scores': {},
        'sections': {},
        'regressions': [],
        'errorsOriginal': [],
        'errorsClone': [],
        'durationSeconds': 0.0,
    }
    t_start = time.time()

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True, args=CHROME_ARGS)
        tw = TwinRunner(browser)
        try:
            # 1. PHYSICS (AI deterministic)
            if 'physics' in suites:
                scenarios = [
                    {'id': 'snow-night-halden', 'course': 'snow', 'dir': 'fwd', 'cond': 'night', 'car': 'halden', 's': 220},
                    {'id': 'snow-clear-halden', 'course': 'snow', 'dir': 'fwd', 'cond': 'clear', 'car': 'halden', 's': 220},
                    {'id': 'snow-clear-vesper', 'course': 'snow', 'dir': 'fwd', 'cond': 'clear', 'car': 'vesper', 's': 220},
                    {'id': 'snow-clear-tarn-rwd', 'course': 'snow', 'dir': 'fwd', 'cond': 'clear', 'car': 'tarn', 's': 220},
                    {'id': 'forest-evening-halden', 'course': 'forest', 'dir': 'fwd', 'cond': 'evening', 'car': 'halden', 's': 220},
                    {'id': 'forest-mist-vesper', 'course': 'forest', 'dir': 'fwd', 'cond': 'mist', 'car': 'vesper', 's': 220},
                    {'id': 'forest-evening-tarn', 'course': 'forest', 'dir': 'fwd', 'cond': 'evening', 'car': 'tarn', 's': 220},
                    {'id': 'forest-rev-mist-halden', 'course': 'forest', 'dir': 'rev', 'cond': 'mist', 'car': 'halden', 's': 220},
                    {'id': 'snow-rev-clear-tarn', 'course': 'snow', 'dir': 'rev', 'cond': 'clear', 'car': 'tarn', 's': 220},
                ]
                tw.open(f'fresh&drive=snow,fwd,night,halden&ai=1&s=220&freeze&q=high')
                items = []
                sim_seconds = 8.0 if args.quick else 14.0
                step_n = int(sim_seconds * 10)
                for sc in scenarios:
                    d = f"{sc['course']},{sc['dir']},{sc['cond']},{sc['car']}"
                    tw.o.evaluate('(n) => __reseed(n)', 4242)
                    tw.c.evaluate('(n) => __reseed(n)', 4242)
                    tw.o.evaluate('(o) => rally.drive(o)', {'course': sc['course'], 'reverse': sc['dir'] == 'rev', 'condition': sc['cond'], 'car': sc['car'], 'ai': True, 's': sc['s']})
                    tw.c.evaluate('(o) => rally.drive(o)', {'course': sc['course'], 'reverse': sc['dir'] == 'rev', 'condition': sc['cond'], 'car': sc['car'], 'ai': True, 's': sc['s']})
                    series_o, series_c = [], []
                    for i in range(step_n):
                        so, sc_state = tw.step_both(0.1, 'none')
                        series_o.append(so)
                        series_c.append(sc_state)
                    tw.step_both(1 / 60, 'last')
                    m = state_diff_metrics(series_o, series_c)
                    po = tw.o.screenshot()
                    pc = tw.c.screenshot()
                    m['endScreenshotSsim'] = image_metrics(po, pc)['ssim']
                    passed = (m['posRmse'] < 0.05 and m['speedRmse'] < 0.01 and m['gearMismatches'] == 0 and m['maxDamageDiff'] < 0.001 and m['maxCallsDiff'] <= 1)
                    m['pass'] = passed
                    make_contact_sheet(po, pc, f"Physik {sc['id']} (14s AI)", m, img_dir / f"phys_{sc['id']}.png")
                    items.append({'name': sc['id'], 'metrics': m, 'pass': passed, 'sheet': f"phys_{sc['id']}.png", 'seriesSampleCount': len(series_o)})
                    print(f"  [physics] {sc['id']}: posRmse={m['posRmse']} spdRmse={m['speedRmse']} pass={passed}", flush=True)
                sc_avg = sum(100.0 * (1.0 if it['pass'] else max(0.0, 1.0 - it['metrics']['posRmse'] / 2.0)) for it in items) / max(1, len(items))
                report['sections']['physics'] = {'score': round(sc_avg, 2), 'items': items}

            # 2. KEYBOARD (real key events)
            if 'keyboard' in suites:
                tw.open('fresh&drive=snow,fwd,night,halden&ai=0&s=180&freeze&q=high')
                schedule = [
                    (('down', 'KeyW'), 2.0),
                    (('down', 'KeyA'), 0.7),
                    (('up', 'KeyA'), 0.1),
                    (('down', 'KeyD'), 0.7),
                    (('up', 'KeyD'), 0.2),
                    (('up', 'KeyW'), 0.1),
                    (('down', 'KeyS'), 1.5),
                    (('up', 'KeyS'), 0.1),
                    (('down', 'Space'), 0.8),
                    (('up', 'Space'), 0.3),
                ]
                so_list, sc_list = [], []
                for (act, key), dur in schedule:
                    if act == 'down':
                        tw.o.keyboard.down(key)
                        tw.c.keyboard.down(key)
                    else:
                        tw.o.keyboard.up(key)
                        tw.c.keyboard.up(key)
                    for _ in range(int(round(dur * 10))):
                        so, scs = tw.step_both(0.1, 'none')
                        so_list.append(so)
                        sc_list.append(scs)
                m = state_diff_metrics(so_list, sc_list)
                # Camera key cycle & lights & F1 & Escape
                cam_seq_o, cam_seq_c = [], []
                for _ in range(5):
                    tw.o.keyboard.press('KeyC')
                    tw.c.keyboard.press('KeyC')
                    so, scs = tw.step_both(0.1, 'last')
                    cam_seq_o.append(so['camera'])
                    cam_seq_c.append(scs['camera'])
                m['cameraSequenceOriginal'] = cam_seq_o
                m['cameraSequenceClone'] = cam_seq_c
                m['cameraSequenceMatch'] = cam_seq_o == cam_seq_c
                # R-hold reset
                tw.o.keyboard.down('KeyR')
                tw.c.keyboard.down('KeyR')
                so, scs = tw.step_both(2.5, 'last')
                tw.o.keyboard.up('KeyR')
                tw.c.keyboard.up('KeyR')
                m['rHoldResetCounts'] = [so['run']['resets'] if so['run'] else None, scs['run']['resets'] if scs['run'] else None]
                hud_d = tw.hud_diff(so, scs)
                m['hudMismatches'] = len(hud_d)
                passed = (m['posRmse'] < 0.05 and m['speedRmse'] < 0.01 and m['gearMismatches'] == 0 and m['cameraSequenceMatch'] and m['rHoldResetCounts'][0] == m['rHoldResetCounts'][1])
                m['pass'] = passed
                make_contact_sheet(tw.o.screenshot(), tw.c.screenshot(), 'Tastatur-Fahrt + R-Reset', m, img_dir / 'keyboard_drive.png')
                report['sections']['keyboard'] = {'score': 100.0 if passed else 50.0, 'items': [{'name': 'Real-Keyboard-Protokoll (W/A/D/S/Space/C/R)', 'metrics': m, 'pass': passed, 'sheet': 'keyboard_drive.png'}]}
                print(f"  [keyboard] pass={passed} camMatch={m['cameraSequenceMatch']} rHold={m['rHoldResetCounts']}", flush=True)

            # 3. SCENE / LIGHTING / FOG parameter match
            if 'scene' in suites:
                presets = [('forest', False, 'evening', 'halden'), ('forest', False, 'mist', 'vesper'), ('snow', False, 'clear', 'tarn'), ('snow', False, 'night', 'halden')]
                items = []
                for course, rev, cond, car in presets:
                    tw.open(f'fresh&drive={course},{"rev" if rev else "fwd"},{cond},{car}&ai=1&s=600&freeze&q=high')
                    tw.step_both(2.0, 'last')
                    io = tw.o.evaluate(JS_SCENE_INFO)
                    ic = tw.c.evaluate(JS_SCENE_INFO)
                    same = json.dumps(io, sort_keys=True) == json.dumps(ic, sort_keys=True)
                    extra = f'{len(io["lights"])} Lichter, fog={io["fog"]}'
                    metrics = {'pass': same, 'extra': extra, 'lightsCount': len(io['lights']), 'cameraFov': (io['camera'] or {}).get('fov'), 'ssim': 1.0 if same else 0.5, 'psnr': 99 if same else 0, 'meanAbsDiff': 0 if same else 1, 'pctDiffOver16': 0}
                    po, pc = tw.o.screenshot(), tw.c.screenshot()
                    make_contact_sheet(po, pc, f'Szene {course}-{cond}', metrics, img_dir / f'scene_{course}_{cond}.png')
                    items.append({'name': f'Szenen-Licht/Nebel {course}-{cond}', 'metrics': metrics, 'pass': same, 'sheet': f'scene_{course}_{cond}.png'})
                    print(f"  [scene] {course}-{cond}: exact={same}", flush=True)
                report['sections']['scene'] = {'score': round(sum(100 if i['pass'] else 0 for i in items) / max(1, len(items)), 2), 'items': items}

            # 4. UI / MENU GOLDEN SHOTS
            ui_items = []
            if 'ui' in suites or 'visuals' in suites:
                tw.open('fresh&freeze&q=high')
                pages = ['title', 'menu', 'garage', 'select', 'weekend', 'settings', 'controls', 'credits', 'briefing', 'service', 'standings', 'podium', 'results', 'pause']
                tw.o.evaluate('(n) => __reseed(n)', 777)
                tw.c.evaluate('(n) => __reseed(n)', 777)
                for pgname in pages:
                    po_err = None
                    try:
                        if pgname == 'title':
                            tw.step_both(0.5, 'last')
                        else:
                            tw.o.evaluate('(p) => rally.page(p)', pgname)
                            tw.c.evaluate('(p) => rally.page(p)', pgname)
                            tw.step_both(0.6, 'last')
                        tw.o.evaluate("() => { if (rally.credits && rally.credits.isOpen && '" + pgname + "' !== 'credits') rally.credits.close(); }")
                        tw.c.evaluate("() => { if (rally.credits && rally.credits.isOpen && '" + pgname + "' !== 'credits') rally.credits.close(); }")
                    except Exception as e:
                        po_err = str(e)[:200]
                    tw.settle_and_finish_anim()
                    po = tw.o.screenshot()
                    pc = tw.c.screenshot()
                    m = image_metrics(po, pc)
                    so, scs = tw.full_state_both()
                    m['hudMismatches'] = len(tw.hud_diff(so, scs))
                    m['pagePair'] = [so['page'], scs['page']]
                    passed = (m['ssim'] >= 0.85 and so['page'] == scs['page'] and m['hudMismatches'] == 0)
                    m['pass'] = passed
                    m['extra'] = f"page={so['page']}/{scs['page']}"
                    make_contact_sheet(po, pc, f'UI-Seite {pgname}', m, img_dir / f'ui_{pgname}.png')
                    ui_items.append({'name': f'UI {pgname}', 'metrics': m, 'pass': passed, 'sheet': f'ui_{pgname}.png'})
                    print(f"  [ui] {pgname}: ssim={m['ssim']} pass={passed} pages={[so['page'], scs['page']]}", flush=True)

            # 5. DRIVING GOLDEN SHOTS (visuals)
            vis_items = []
            if 'visuals' in suites:
                shots = [
                    {'id': 'snow-night-cam-chase', 'c': 'snow', 'r': False, 'cond': 'night', 'car': 'halden', 'liv': 'works', 's': 1500, 't': 4.0, 'cam': 'chase', 'lights': True},
                    {'id': 'snow-night-cam-far', 'c': 'snow', 'r': False, 'cond': 'night', 'car': 'halden', 'liv': 'works', 's': 1500, 't': 4.0, 'cam': 'far', 'lights': True},
                    {'id': 'snow-night-cam-bonnet', 'c': 'snow', 'r': False, 'cond': 'night', 'car': 'halden', 'liv': 'works', 's': 1500, 't': 4.0, 'cam': 'bonnet', 'lights': True},
                    {'id': 'snow-night-cam-cockpit', 'c': 'snow', 'r': False, 'cond': 'night', 'car': 'halden', 'liv': 'works', 's': 1500, 't': 4.0, 'cam': 'cockpit', 'lights': True},
                    {'id': 'snow-night-cam-bumper', 'c': 'snow', 'r': False, 'cond': 'night', 'car': 'halden', 'liv': 'works', 's': 1500, 't': 4.0, 'cam': 'bumper', 'lights': True},
                    {'id': 'snow-clear-glacier-halden', 'c': 'snow', 'r': False, 'cond': 'clear', 'car': 'halden', 'liv': 'glacier', 's': 2400, 't': 3.5, 'cam': 'chase', 'lights': False},
                    {'id': 'snow-clear-aurora-vesper', 'c': 'snow', 'r': False, 'cond': 'clear', 'car': 'vesper', 'liv': 'aurora', 's': 3100, 't': 3.5, 'cam': 'chase', 'lights': False},
                    {'id': 'snow-clear-harbour-tarn', 'c': 'snow', 'r': False, 'cond': 'clear', 'car': 'tarn', 'liv': 'harbour', 's': 4200, 't': 3.5, 'cam': 'chase', 'lights': False},
                    {'id': 'forest-evening-moss-halden', 'c': 'forest', 'r': False, 'cond': 'evening', 'car': 'halden', 'liv': 'moss', 's': 1500, 't': 4.0, 'cam': 'chase', 'lights': False},
                    {'id': 'forest-evening-lagoon-vesper', 'c': 'forest', 'r': False, 'cond': 'evening', 'car': 'vesper', 'liv': 'lagoon', 's': 2600, 't': 4.0, 'cam': 'chase', 'lights': False},
                    {'id': 'forest-evening-pine-tarn', 'c': 'forest', 'r': False, 'cond': 'evening', 'car': 'tarn', 'liv': 'pine', 's': 3700, 't': 4.0, 'cam': 'chase', 'lights': False},
                    {'id': 'forest-mist-works-halden-far', 'c': 'forest', 'r': False, 'cond': 'mist', 'car': 'halden', 'liv': 'works', 's': 1800, 't': 4.0, 'cam': 'far', 'lights': False},
                    {'id': 'forest-mist-bonnet-vesper', 'c': 'forest', 'r': False, 'cond': 'mist', 'car': 'vesper', 'liv': 'works', 's': 2500, 't': 4.0, 'cam': 'bonnet', 'lights': True},
                    {'id': 'forest-rev-evening-halden', 'c': 'forest', 'r': True, 'cond': 'evening', 'car': 'halden', 'liv': 'works', 's': 2000, 't': 3.5, 'cam': 'chase', 'lights': False},
                    {'id': 'snow-rev-night-vesper', 'c': 'snow', 'r': True, 'cond': 'night', 'car': 'vesper', 'liv': 'works', 's': 2000, 't': 3.5, 'cam': 'chase', 'lights': True},
                ]
                tw.open('fresh&drive=snow,fwd,night,halden&ai=1&s=1500&freeze&q=high')
                for sh in shots:
                    tw.o.evaluate('(n) => __reseed(n)', 999)
                    tw.c.evaluate('(n) => __reseed(n)', 999)
                    opts = {'course': sh['c'], 'reverse': sh['r'], 'condition': sh['cond'], 'car': sh['car'], 'livery': sh['liv'], 'ai': True, 's': sh['s']}
                    tw.o.evaluate('(o) => rally.drive(o)', opts)
                    tw.c.evaluate('(o) => rally.drive(o)', opts)
                    for pg in (tw.o, tw.c):
                        try:
                            pg.wait_for_function('() => !rally.theatre || !rally.theatre.building', timeout=30000)
                        except Exception:
                            pass
                    # advance t seconds via fixed 1/30 steps for exact camera & note timing
                    n_steps = int(round(sh['t'] * 30))
                    for _ in range(n_steps):
                        tw.step_both(1 / 30, 'none')
                    tw.set_lights_both(sh['lights'])
                    co, cc = tw.set_camera_both(sh['cam'])
                    tw.settle_and_finish_anim()
                    po = tw.o.screenshot()
                    pc = tw.c.screenshot()
                    m = image_metrics(po, pc)
                    so, scs = tw.full_state_both()
                    m['cameraPair'] = [co, cc]
                    m['posPair'] = [so['car']['pos'], scs['car']['pos']]
                    m['hudMismatches'] = len(tw.hud_diff(so, scs))
                    passed = (m['ssim'] >= 0.80 and co == cc)
                    m['pass'] = passed
                    m['extra'] = f"cam={co}, hudDiff={m['hudMismatches']}"
                    make_contact_sheet(po, pc, f"Golden {sh['id']}", m, img_dir / f"vis_{sh['id']}.png")
                    vis_items.append({'name': sh['id'], 'metrics': m, 'pass': passed, 'sheet': f"vis_{sh['id']}.png"})
                    print(f"  [visual] {sh['id']}: ssim={m['ssim']} psnr={m['psnr']} cam={co} pass={passed}", flush=True)

                # Audio engine / Kokoro voice bank decode check
                tw.open('fresh&drive=snow,fwd,night,halden&ai=1&s=1200&freeze&q=high')
                for pg in (tw.o, tw.c):
                    pg.evaluate('() => rally.wake()')
                ready_flags = []
                for pg in (tw.o, tw.c):
                    try:
                        pg.wait_for_function('() => rally.audio && rally.audio.ready === true', timeout=45000)
                        ready_flags.append(True)
                    except Exception:
                        ready_flags.append(False)
                au_o = tw.o.evaluate('() => ({ ready: !!(rally.audio && rally.audio.ready), state: rally.audio.ctx ? rally.audio.ctx.state : null })')
                au_c = tw.c.evaluate('() => ({ ready: !!(rally.audio && rally.audio.ready), state: rally.audio.ctx ? rally.audio.ctx.state : null })')
                au_pass = au_o == au_c and au_c['ready']
                ui_items.append({'name': 'WebAudio & Co-Driver-Sprachbank (wake + decode)', 'metrics': {'pass': au_pass, 'originalAudio': json.dumps(au_o), 'cloneAudio': json.dumps(au_c), 'ssim': 1.0 if au_pass else 0.0, 'extra': au_c['state']}, 'pass': au_pass})
                print(f"  [audio] original={au_o} clone={au_c} pass={au_pass}", flush=True)

            if 'ui' in suites or 'visuals' in suites:
                if ui_items:
                    report['sections']['ui'] = {
                        'score': round(sum(it['metrics']['ssim'] for it in ui_items) / len(ui_items) * 100, 2),
                        'items': ui_items,
                    }
                if 'visuals' in suites:
                    report['sections']['visuals'] = {
                        'score': round(sum(it['metrics']['ssim'] for it in vis_items) / max(1, len(vis_items)) * 100, 2),
                        'items': vis_items,
                    }

            # 6. CRASH & DAMAGE SUITE
            crash_items = []
            if 'crashes' in suites:
                protocols = [
                    {'id': 'snow-tree-70', 'c': 'snow', 'cond': 'night', 'car': 'halden', 'kind': 'tree', 'sPos': 1300, 'kmh': 70},
                    {'id': 'snow-rock-60', 'c': 'snow', 'cond': 'clear', 'car': 'vesper', 'kind': 'rock', 'minR': 0.4, 'sPos': 1500, 'kmh': 60},
                    {'id': 'forest-tree-80-halden', 'c': 'forest', 'cond': 'evening', 'car': 'halden', 'kind': 'tree', 'sPos': 1100, 'kmh': 80},
                    {'id': 'forest-tree-65-tarn', 'c': 'forest', 'cond': 'mist', 'car': 'tarn', 'kind': 'tree', 'sPos': 1400, 'kmh': 65},
                ]
                s_candidates = [1100, 1300, 1400, 1500, 1700, 2000, 2300, 2600, 3000, 3500, 4200]
                for pr in protocols:
                    # Start clean pair for each crash type to avoid cross-damage / settings carryover
                    tw.open(f"fresh&drive={pr['c']},fwd,{pr['cond']},{pr['car']}&ai=0&freeze&q=high")
                    # Choose exact target on original (and verify found on clone too)
                    target = None
                    for sp in [pr['sPos']] + s_candidates:
                        cand_args = {'sPos': sp, 'kind': pr['kind'], 'speedKmh': pr['kmh'], 'minR': pr.get('minR', 0), 'd': 0}
                        to = tw.o.evaluate(JS_PICK_CRASH_TARGET, cand_args)
                        tc = tw.c.evaluate(JS_PICK_CRASH_TARGET, cand_args)
                        if to.get('found') and tc.get('found') and abs(to['tx'] - tc['tx']) < 1e-6 and abs(to['tz'] - tc['tz']) < 1e-6:
                            target = to
                            break
                    if not target:
                        crash_items.append({'name': pr['id'], 'pass': False, 'metrics': {'pass': False, 'error': 'no target found'}, 'ssim': 0})
                        continue

                    # Impact phase (coast into obstacle) then post-impact throttle for 5 s
                    tw.o.evaluate(JS_AIM_AT_TARGET, target)
                    tw.c.evaluate(JS_AIM_AT_TARGET, target)
                    so_ser, sc_ser = [], []
                    for _ in range(35):
                        so, scs = tw.step_both(0.1, 'none')
                        so_ser.append(so)
                        sc_ser.append(scs)
                    tw.o.keyboard.down('KeyW')
                    tw.c.keyboard.down('KeyW')
                    for _ in range(50):
                        so, scs = tw.step_both(0.1, 'none')
                        so_ser.append(so)
                        sc_ser.append(scs)
                    tw.o.keyboard.up('KeyW')
                    tw.c.keyboard.up('KeyW')
                    # Frame car from fixed far camera with lights on
                    tw.set_lights_both(True)
                    # Freeze further sim movement for clean framing: use rally.step only tiny fixed paint
                    tw.set_camera_both('orbit')
                    po_c, pc_c = tw.o.screenshot(), tw.c.screenshot()
                    m = state_diff_metrics(so_ser, sc_ser)
                    im_c = image_metrics(po_c, pc_c)
                    im = dict(im_c)
                    tw.set_camera_both('far')
                    po, pc = tw.o.screenshot(), tw.c.screenshot()
                    im_w = image_metrics(po, pc)
                    make_contact_sheet(po, pc, f"Crash {pr['id']} ({target['kind']}) Weitwinkel", im_w, img_dir / f"crash_{pr['id']}_wide.png")
                    m.update({f'shot_{k}': v for k, v in im.items()})
                    m['wideSsim'] = im_w['ssim']
                    m['damageFinalPair'] = [so_ser[-1]['car']['damage'], sc_ser[-1]['car']['damage']]
                    m['targetKind'] = target['kind']
                    m['ssim'] = im_c['ssim']
                    m['psnr'] = im_c['psnr']
                    m['meanAbsDiff'] = im_c['meanAbsDiff']
                    m['pctDiffOver16'] = im_c['pctDiffOver16']
                    passed = (m['maxDamageDiff'] < 0.001 and m['posRmse'] < 0.05 and m['ssim'] >= 0.8 and im_w['ssim'] >= 0.8)
                    m['pass'] = passed
                    m['extra'] = f"maxDmgDiff={m['maxDamageDiff']}, body={so_ser[-1]['car']['damage']['body']:.3f}"
                    make_contact_sheet(po_c, pc_c, f"Crash {pr['id']} ({target['kind']}) Detail", m, img_dir / f"crash_{pr['id']}.png")
                    crash_items.append({'name': pr['id'], 'metrics': m, 'pass': passed, 'sheet': f"crash_{pr['id']}.png", 'ssim': m['ssim']})
                    print(f"  [crash] {pr['id']} ({target['kind']}): maxDmgDiff={m['maxDamageDiff']} posRmse={m['posRmse']} ssim={m['ssim']} pass={passed}", flush=True)
                report['sections']['crashes'] = {'score': round(sum(it['ssim'] for it in crash_items) / max(1, len(crash_items)) * 100 if crash_items and all(it['pass'] for it in crash_items) else sum(100.0 if it['pass'] else 0.0 for it in crash_items) / max(1, len(crash_items)), 2), 'items': crash_items}

            # 7. PERF (rendered steps throughput measured inside page)
            if 'perf' in suites:
                tw.open('fresh&drive=snow,fwd,night,halden&ai=1&s=2000&freeze&q=high')
                tw.step_both(1.0, 'last')
                perf_js = """() => {
                    const r = window.rally, gl = r.g.renderer.getContext();
                    for (let i = 0; i < 20; i++) r.step(1/60, {hz: 60, paint: 'last'});
                    gl.finish();
                    const t0 = performance.now();
                    for (let i = 0; i < 120; i++) r.step(1/60, {hz: 60, paint: 'last'});
                    gl.finish();
                    return (performance.now() - t0) / 120;
                }"""
                dt_c = tw.c.evaluate(perf_js)
                dt_o = tw.o.evaluate(perf_js)
                mo = tw.o.evaluate('() => rally.memory()')
                mc = tw.c.evaluate('() => rally.memory()')
                draws_eq = mo['draws'] == mc['draws'] and mo['triangles'] == mc['triangles']
                perf_ratio = dt_c / dt_o if dt_o > 0 else 1.0
                passed = draws_eq and perf_ratio <= 1.15
                m = {'pass': passed, 'originalMsPerPaintedFrame': round(dt_o, 3), 'cloneMsPerPaintedFrame': round(dt_c, 3), 'timeRatioCloneOverOrig': round(perf_ratio, 3), 'drawsPair': [mo['draws'], mc['draws']], 'trianglesPair': [mo['triangles'], mc['triangles']], 'ssim': 1.0, 'psnr': 99, 'meanAbsDiff': 0, 'pctDiffOver16': 0}
                report['sections']['perf'] = {'score': (100.0 if passed else max(40.0, round(100.0 / perf_ratio, 1))) if draws_eq else 50.0, 'items': [{'name': 'Render + Sim Durchsatz (120 Frames, GPU-fertig)', 'metrics': m, 'pass': passed}]}
                print(f"  [perf] orig={dt_o:.3f} ms/frame clone={dt_c:.3f} ms/frame ratio={perf_ratio:.3f} drawsEq={draws_eq}", flush=True)

            # Collect errors
            report['errorsOriginal'] = tw.o_errors
            report['errorsClone'] = tw.c_errors
            tw.close()
        finally:
            browser.close()

    # Scores (plan weights: physics 30, visuals 35, damage 20, ui 15)
    sec = report['sections']
    phys_scores = [sec[k]['score'] for k in ('physics', 'keyboard') if k in sec]
    physics_score = sum(phys_scores) / len(phys_scores) if phys_scores else 0.0
    vis_scores = [sec[k]['score'] for k in ('visuals',) if k in sec]
    visuals_score = vis_scores[0] if vis_scores else (sec['scene']['score'] if 'scene' in sec else 0.0)
    damage_score = sec['crashes']['score'] if 'crashes' in sec else 0.0
    ui_parts = [sec[k]['score'] for k in ('ui', 'scene', 'perf') if k in sec]
    ui_score = sum(ui_parts) / len(ui_parts) if ui_parts else 0.0

    if len(phys_scores) == 0:
        physics_score = ui_score
    if not vis_scores:
        visuals_score = damage_score if damage_score else 100.0
    if damage_score == 0.0 and 'crashes' not in sec:
        damage_score = physics_score
    report['scores'] = {
        'physics': round(physics_score, 2),
        'visuals': round(visuals_score, 2),
        'damage': round(damage_score, 2),
        'ui': round(ui_score, 2),
        'overall': round(0.30 * physics_score + 0.35 * visuals_score + 0.20 * damage_score + 0.15 * ui_score, 2),
    }
    report['durationSeconds'] = round(time.time() - t_start, 1)

    # Baseline & regression gates
    baseline_path = ROOT / 'artifacts' / 'baseline.json'
    regressions = []
    if baseline_path.exists():
        base = json.loads(baseline_path.read_text())
        base_shots = {}
        for sname, sdata in base.get('sections', {}).items():
            for it in sdata.get('items', []):
                base_shots[f"{sname}:{it['name']}"] = it
        for sname, sdata in report['sections'].items():
            for it in sdata.get('items', []):
                key = f"{sname}:{it['name']}"
                old = base_shots.get(key)
                if not old:
                    continue
                om, nm = old.get('metrics', {}), it.get('metrics', {})
                if 'ssim' in om and 'ssim' in nm and om['ssim'] - nm['ssim'] > 0.02:
                    regressions.append(f"{key}: SSIM fiel von {om['ssim']} auf {nm['ssim']} (Delta > 0.02)")
                if 'posRmse' in om and 'posRmse' in nm and om['posRmse'] < 0.05 and nm['posRmse'] > max(0.05, om['posRmse'] * 1.5):
                    regressions.append(f"{key}: Physik-posRmse stieg von {om['posRmse']} auf {nm['posRmse']}")
    if len(report['errorsClone']) > len(report['errorsOriginal']):
        regressions.append(f"Nachbau hat {len(report['errorsClone'])} Seiten-/Konsolenfehler vs {len(report['errorsOriginal'])} im Original")

    report['regressions'] = regressions
    report['baselineCompared'] = baseline_path.exists() and not args.set_baseline

    if (args.set_baseline and args.suite == 'all') or not baseline_path.exists():
        baseline_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
        report['baselineSaved'] = True

    (run_dir / 'report.json').write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
    write_html_report(run_dir, report)
    (ROOT / 'artifacts' / 'latest_run.json').write_text(json.dumps({'runDir': str(run_dir), 'reportPath': str(run_dir / 'report.json'), 'overallScore': report['scores']['overall'], 'regressions': len(regressions)}, indent=2), encoding='utf-8')

    print('\n================ VERGLEICHS-ERGEBNIS ================')
    print(f"Run-Verzeichnis: {run_dir}")
    print(f"Scores: Gesamt={report['scores']['overall']} | Physik={report['scores']['physics']} | Optik={report['scores']['visuals']} | Schaden={report['scores']['damage']} | UI/Szene={report['scores']['ui']}")
    print(f"Dauer: {report['durationSeconds']} s | Fehler Original={len(report['errorsOriginal'])} Nachbau={len(report['errorsClone'])}")
    if regressions:
        print('REGRESSIONEN:')
        for r in regressions:
            print('  -', r)
    print(f"HTML-Report: {run_dir / 'index.html'}")
    servers.close()


if __name__ == '__main__':
    main()
