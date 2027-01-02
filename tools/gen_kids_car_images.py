import base64, io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

"""Render all Classic car + livery thumbnails for Kids from the real game scene.
Usage: start a local Wrangler on port 8795, then run `python3 tools/gen_kids_car_images.py`."""
import argparse

ap = argparse.ArgumentParser()
ap.add_argument("--base", default="http://127.0.0.1:8795")
ap.add_argument("--out", default=str(Path(__file__).resolve().parents[1] / "public" / "kids" / "cars"))
args = ap.parse_args()
out = Path(args.out)
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal','--enable-webgl','--ignore-gpu-blocklist','--disable-quic','--mute-audio','--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 960, 'height': 600}, device_scale_factor=1)
    ctx.add_init_script("try{localStorage.setItem('wr.silentTts','1');}catch(e){}")
    pg = ctx.new_page()
    pg.goto(args.base + '/', wait_until='domcontentloaded')
    pg.wait_for_function("() => window.rally && window.rally.ready === true", timeout=180000)
    pg.evaluate("""async () => {
      if (window.__wrAuthGate && window.__wrAuthGate.isOpen()) window.__wrAuthGate.close();
      const r = window.rally;
      const st = Object.assign({}, r.store.settings(), { quality: 'high', renderScale: 100 });
      r.flow.handle({ type: 'setting', key: 'quality', value: 'high', settings: st });
      if (document.getElementById('wrModeChooser')?.classList.contains('on')) await window.__wrKids.setMode('classic');
      const cams = r.theatre.cams;
      const orig = cams.update.bind(cams);
      window.__thumbAngle = 0.62;
      cams.update = function(dt, ht) {
        orig(dt, ht);
        if (!window.__thumbOn) return;
        const car = r.theatre.car;
        if (!car) return;
        const g = car.group;
        // local +Z or -Z nose? compute world forward from car quaternion
        const v = g.position.clone();
        // use local (0,0,1) rotated by quaternion
        const q = g.quaternion;
        const fx = 2*(q.x*q.z + q.w*q.y), fz = 1 - 2*(q.x*q.x + q.y*q.y);
        // local (0,0,1) rotated by q: (2*(x*z + w*y), 2*(y*z - w*x), 1 - 2*(x*x + y*y))
        const fy = 2*(q.y*q.z - q.w*q.x);
        // side vector local (1,0,0): (1 - 2*(y*y+z*z), 2*(x*y+w*z), 2*(x*z-w*y))
        const sx = 1 - 2*(q.y*q.y + q.z*q.z), sz = 2*(q.x*q.z - q.w*q.y);
        const dist = 5.2, height = 1.85;
        const ang = window.__thumbAngle; // blend between forward and side
        const dx = fx*Math.cos(ang) + sx*Math.sin(ang), dz = fz*Math.cos(ang) + sz*Math.sin(ang);
        cams.camera.position.set(g.position.x + dx*dist, g.position.y + height, g.position.z + dz*dist);
        cams.camera.up.set(0,1,0);
        cams.camera.lookAt(g.position.x, g.position.y + 0.62, g.position.z);
        cams.camera.updateMatrixWorld(true);
      };
    }""")
    models = pg.evaluate('() => window.__engine.CAR_SPECS.map(s => [s.id, window.__engine.zo(s.id).map(l => l.id)])')
    imgs = {}
    for car, livs in models:
        pg.evaluate("""async ({car, liv}) => {
          const r = window.rally;
          window.__thumbOn = false;
          await r.drive({ course: 'forest', reverse: false, condition: 'clear', car, livery: liv, s: 820 });
          r.g.drive.auto = false;
          r.theatre.car.clean && r.theatre.car.clean();
          r.theatre.car.pose(r.theatre.car.group.position, r.theatre.car.group.quaternion);
          window.__thumbOn = true;
        }""", {'car': car, 'liv': livs[0]})
        for liv in livs:
            data = pg.evaluate("""(liv) => {
              const r = window.rally;
              r.theatre.car.setLivery(liv);
              r.theatre.car.clean && r.theatre.car.clean();
              window.__thumbOn = true;
              for (let i = 0; i < 14; i++) r.g.frame(1/60, true);
              return document.getElementById('view').toDataURL('image/png');
            }""", liv)
            im = Image.open(io.BytesIO(base64.b64decode(data.split(',')[1]))).convert('RGB')
            w, h = im.size
            im = im.crop((int(w*0.06), int(h*0.12), int(w*0.94), int(h*0.90)))
            im.save(f'/tmp/wr_heic/raw_{car}-{liv}.png')
            im2 = im.resize((360, round(im.height*360/im.width)), Image.Resampling.LANCZOS)
            im2.save(out / f'{car}-{liv}.webp', 'WEBP', quality=88, method=6)
            imgs[f'{car}-{liv}'] = im2
            print(car, liv, im2.size, (out / f'{car}-{liv}.webp').stat().st_size//1024, 'KB', flush=True)
    b.close()

# contact sheet 3x3
keys = [f'{c}-{l}' for c, ls in models for l in ls]
cell_w, cell_h = 370, 200
sheet = Image.new('RGB', (cell_w*3, cell_h*3), (20,26,36))
from PIL import ImageDraw
dr = ImageDraw.Draw(sheet)
for idx, k in enumerate(keys):
    x, y = (idx%3)*cell_w, (idx//3)*cell_h
    im = imgs[k]
    sheet.paste(im, (x+5, y+22))
    dr.text((x+8, y+4), k, fill=(255,255,255))
sheet.save('/tmp/wr_heic/thumbs_sheet.jpg', 'JPEG', quality=88)
