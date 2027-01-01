export function installSpeedFeel(rally: any): any {
  const hashParams = new URLSearchParams(location.hash.slice(1));
  if (hashParams.has('fresh')) return null;

  let enabled = true;
  try { enabled = localStorage.getItem('wr.speedLines') !== 'off'; } catch {}

  const canvas = document.createElement('canvas');
  canvas.id = 'wrSpeedLines';
  canvas.style.cssText = 'position:fixed;left:0;right:0;top:var(--wr-vt,0px);height:var(--wr-vh,100dvh);width:100%;pointer-events:none;z-index:18;opacity:0;transition:opacity .12s linear';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded deterministic streak field so reference tests never see RNG drift
  const N = 58;
  const particles: Array<{ a: number; r: number; sp: number; len: number; w: number }> = [];
  let seed = 77123;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < N; i++) {
    particles.push({ a: (i / N) * Math.PI * 2 + (rnd() - 0.5) * 0.09, r: rnd(), sp: 0.65 + rnd() * 0.7, len: 0.5 + rnd() * 0.8, w: 2.0 + rnd() * 2.1 });
  }

  let level = 0;
  let rafId = 0;
  let lastT = performance.now();

  function frame(t: number) {
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(0.08, Math.max(0.001, (t - lastT) / 1000));
    lastT = t;
    try {
      const screen = rally.ui && rally.ui.screen;
      const actor = rally.g && rally.g.actor && rally.g.actor.v;
      const kmh = actor ? Math.max(0, Number(actor.speed) || Math.hypot(actor.vel?.[0] || 0, actor.vel?.[2] || 0)) * 3.6 : 0;
      const kg: any = (window as any).__wrKidsGfx;
      const boost = kg && kg.getBoost ? kg.getBoost() : 0;
      const active = enabled && screen === 'hud' && !rally.paused && !document.hidden && (kmh > 72 || boost > 0.05);
      const kBase = Math.max(0, Math.min(1, (kmh - 72) / 95));
      const kBoost = boost > 0.05 ? 0.55 : 0;
      const target = active ? Math.min(1, kBase + kBoost) : 0;
      level += (target - level) * Math.min(1, dt * 7);
      if (level < 0.015) {
        if (canvas.style.opacity !== '0') canvas.style.opacity = '0';
        return;
      }

      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      const w = window.innerWidth, h = window.innerHeight;
      const bw = Math.round(w * dpr), bh = Math.round(h * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw; canvas.height = bh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      canvas.style.opacity = String(Math.min(1, level * 0.95));

      const cx = w * 0.5, cy = h * 0.43;
      const maxR = Math.hypot(w, h) * 0.56, minR = Math.min(w, h) * 0.37;
      const rate = (0.55 + kBase * 1.35 + kBoost * 0.8) * dt;
      for (const p of particles) {
        p.r += rate * p.sp;
        if (p.r > 1) p.r -= 1;
        const rad = minR + p.r * (maxR - minR);
        const streakLen = (0.045 + 0.13 * level) * p.len * maxR * (0.5 + p.r * 0.9);
        const r1 = rad, r2 = rad + streakLen;
        const ca = Math.cos(p.a), sa = Math.sin(p.a);
        const x1 = cx + ca * r1, y1 = cy + sa * r1, x2 = cx + ca * r2, y2 = cy + sa * r2;
        // Keep streaks inside viewport bounds and away from center
        if (Math.max(x1, x2) < 0 || Math.min(x1, x2) > w || Math.max(y1, y2) < 0 || Math.min(y1, y2) > h) continue;
        const alpha = (0.16 + 0.26 * p.r) * level;
        ctx.lineCap = 'round';
        ctx.strokeStyle = `rgba(14,20,30,${(alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = p.w + 2.2;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.strokeStyle = boost > 0.05
          ? `rgba(255,236,170,${(alpha * 1.2).toFixed(3)})`
          : `rgba(245,250,255,${(alpha * 1.1).toFixed(3)})`;
        ctx.lineWidth = p.w;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
    } catch {}
  }
  rafId = requestAnimationFrame(frame);

  const api = {
    isEnabled: () => enabled,
    setEnabled(v: boolean) {
      enabled = !!v;
      try { localStorage.setItem('wr.speedLines', enabled ? 'on' : 'off'); } catch {}
      if (!enabled) { level = 0; canvas.style.opacity = '0'; ctx && ctx.clearRect(0, 0, canvas.width, canvas.height); }
    },
    level: () => level,
    dispose() { if (rafId) cancelAnimationFrame(rafId); canvas.remove(); },
  };
  (window as any).__wrSpeedFeel = api;
  return api;
}
