// @ts-nocheck
export function installSoundPack(rally: any): any {
  let radioOn = true;
  try { radioOn = localStorage.getItem('wr.radioFx') !== 'off'; } catch {}

  function makeNoiseBuffer(ctx: AudioContext, seconds = 2, pinkish = true): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (pinkish) {
        b0 = 0.99765 * b0 + w * 0.099046;
        b1 = 0.963 * b1 + w * 0.2965164;
        b2 = 0.57 * b2 + w * 1.0526913;
        d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.16;
      } else {
        d[i] = w * 0.5;
      }
    }
    // Crossfade tail into start so looping is click-free
    const fade = Math.floor(ctx.sampleRate * 0.05);
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      d[len - fade + i] = d[len - fade + i] * (1 - t) + d[i] * t;
    }
    return buf;
  }

  function makeDriveCurve(drive: number): Float32Array {
    const n = 1024;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / (n - 1) - 1;
      curve[i] = Math.tanh(x * drive) / Math.tanh(drive);
    }
    return curve;
  }

  let noiseCache: { ctx: AudioContext; pink: AudioBuffer; white: AudioBuffer } | null = null;
  function noiseFor(ctx: AudioContext) {
    if (!noiseCache || noiseCache.ctx !== ctx) {
      noiseCache = { ctx, pink: makeNoiseBuffer(ctx, 2.4, true), white: makeNoiseBuffer(ctx, 1.2, false) };
    }
    return noiseCache;
  }

  function ensureAudioReady(): boolean {
    const a = rally && rally.audio;
    return !!(a && a.ready && a.ctx && a.n && a.ctx.state !== 'closed');
  }

  function ensureLoops() {
    const a = rally.audio;
    if (!ensureAudioReady()) return;
    const ctx = a.ctx;
    if (!a.__wrSoundLoops || a.__wrSoundLoops.ctx !== ctx) {
      const nb = noiseFor(ctx);
      const n = a.n;
      // Speed wind loop -> live bus (respects master volume & pause ducking)
      const wSrc = ctx.createBufferSource();
      wSrc.buffer = nb.pink; wSrc.loop = true;
      const wBp = ctx.createBiquadFilter(); wBp.type = 'bandpass'; wBp.frequency.value = 600; wBp.Q.value = 0.75;
      const wGain = ctx.createGain(); wGain.gain.value = 0;
      wSrc.connect(wBp); wBp.connect(wGain); wGain.connect(n.live);
      wSrc.start(0);

      // Waterfall proximity roar -> live bus
      const fSrc = ctx.createBufferSource();
      fSrc.buffer = nb.pink; fSrc.loop = true; fSrc.playbackRate.value = 0.78;
      const fLp = ctx.createBiquadFilter(); fLp.type = 'lowpass'; fLp.frequency.value = 820; fLp.Q.value = 0.6;
      const fGain = ctx.createGain(); fGain.gain.value = 0;
      fSrc.connect(fLp); fLp.connect(fGain); fGain.connect(n.live);
      fSrc.start(0);

      // Radio static hiss during TTS -> voice bus (respects voice volume)
      const hSrc = ctx.createBufferSource();
      hSrc.buffer = nb.white; hSrc.loop = true;
      const hBp = ctx.createBiquadFilter(); hBp.type = 'bandpass'; hBp.frequency.value = 2200; hBp.Q.value = 1.3;
      const hGain = ctx.createGain(); hGain.gain.value = 0;
      hSrc.connect(hBp); hBp.connect(hGain); hGain.connect(n.voiceV);
      hSrc.start(0);

      a.__wrSoundLoops = { ctx, wGain, wBp, fGain, fLp, hGain };
    }

    const n = a.n;
    const vi = n.voiceIn;
    if (vi && !vi.__wrRadioBuilt) {
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 370; hp.Q.value = 0.8;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3550; lp.Q.value = 0.75;
      const peak = ctx.createBiquadFilter(); peak.type = 'peaking'; peak.frequency.value = 1850; peak.Q.value = 1.1; peak.gain.value = 5.5;
      const shaper = ctx.createWaveShaper(); shaper.curve = makeDriveCurve(2.3); shaper.oversample = '2x';
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -19; comp.knee.value = 10; comp.ratio.value = 8; comp.attack.value = 0.003; comp.release.value = 0.12;
      const outGain = ctx.createGain(); outGain.gain.value = 1.15;
      hp.connect(lp); lp.connect(peak); peak.connect(shaper); shaper.connect(comp); comp.connect(outGain);
      vi.__wrRadioBuilt = { hp, outGain };
    }
    if (vi && vi.__wrRadioBuilt && vi.__wrRadioOn !== radioOn) {
      try { vi.disconnect(); } catch {}
      const r = vi.__wrRadioBuilt;
      if (radioOn) {
        vi.connect(r.hp);
        r.outGain.connect(n.voiceV);
      } else {
        vi.connect(n.voiceV);
      }
      vi.__wrRadioOn = radioOn;
    }
  }

  function setRadio(on: boolean) {
    radioOn = !!on;
    try { localStorage.setItem('wr.radioFx', radioOn ? 'on' : 'off'); } catch {}
    if (ensureAudioReady()) {
      const vi = rally.audio.n.voiceIn;
      if (vi) vi.__wrRadioOn = null; // force rewire
      ensureLoops();
    }
  }

  function pttClick(end = false) {
    if (!ensureAudioReady() || !radioOn) return;
    try {
      const a = rally.audio, ctx = a.ctx, t = ctx.currentTime + 0.005;
      const nb = noiseFor(ctx);
      const src = ctx.createBufferSource(); src.buffer = nb.white;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = end ? 1800 : 2300; bp.Q.value = 2.2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(end ? 0.09 : 0.13, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (end ? 0.055 : 0.075));
      src.connect(bp); bp.connect(g); g.connect(a.n.voiceV);
      src.start(t, Math.random() * 0.5, 0.12);
      // Short radio beep tail (Roger-beep / squelch tone)
      const osc = ctx.createOscillator(); osc.type = 'sine';
      osc.frequency.setValueAtTime(end ? 1620 : 1240, t + 0.01);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.0001, t);
      og.gain.exponentialRampToValueAtTime(0.045, t + 0.008);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      osc.connect(og); og.connect(a.n.voiceV);
      osc.start(t); osc.stop(t + 0.07);
    } catch {}
  }

  function setHiss(on: boolean) {
    if (!ensureAudioReady()) return;
    ensureLoops();
    const hGain = rally.audio.__wrSoundLoops?.hGain;
    if (hGain) {
      try {
        hGain.gain.cancelScheduledValues(rally.audio.ctx.currentTime);
        hGain.gain.setTargetAtTime(on ? 0.018 : 0, rally.audio.ctx.currentTime, on ? 0.02 : 0.05);
      } catch {}
    }
  }

  // Deduplicate audio.init so concurrent gesture events cannot build two graphs
  function wrapInitOnce() {
    const a = rally && rally.audio;
    if (!a || a.__wrInitDedup || typeof a.init !== 'function') return;
    const origInit = a.init.bind(a);
    let pending: Promise<any> | null = null;
    a.init = function (...args: any[]) {
      if (a.ready) return Promise.resolve(a);
      if (!pending) {
        pending = origInit(...args).catch((e) => { pending = null; throw e; });
      }
      return pending;
    };
    a.__wrInitDedup = true;
  }

  function unlock() {
    if (typeof document !== 'undefined' && document.hidden) return;
    const a = rally && rally.audio;
    if (!a) return;
    wrapInitOnce();
    try {
      if (a.ctx) {
        a._held = false;
        if (a.ctx.state !== 'running' && a.ctx.resume) a.ctx.resume().catch(() => {});
      } else if (!a.ready && !a.__wrWakeKicked && typeof rally.wake === 'function') {
        a.__wrWakeKicked = true;
        try {
          const r = rally.wake();
          if (r && r.then) r.catch(() => { a.__wrWakeKicked = false; });
        } catch { a.__wrWakeKicked = false; }
      }
    } catch {}
  }

  for (const ev of ['touchstart', 'touchend', 'pointerdown', 'click', 'keydown']) {
    window.addEventListener(ev, unlock, { capture: true, passive: true });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) unlock(); });
  window.addEventListener('focus', unlock);

  // Unlock chip only appears if browser still holds AudioContext suspended
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.id = 'wrSoundChip';
  chip.textContent = '🔊 Ton einschalten';
  chip.style.cssText = 'position:fixed;z-index:160;top:max(50px,calc(env(safe-area-inset-top) + 46px));left:50%;transform:translateX(-50%);padding:9px 16px;border-radius:999px;border:2px solid #12181b;background:#ffc800;color:#12181b;font:800 13px system-ui,-apple-system,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.35);cursor:pointer;display:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  chip.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); unlock(); setTimeout(syncChip, 250); });
  document.body.appendChild(chip);

  function syncChip() {
    const a = rally && rally.audio;
    const suspended = !!(a && a.ctx && a.ctx.state !== 'running' && !document.hidden);
    chip.style.display = suspended ? 'block' : 'none';
  }

  let lastWind = 0, lastWf = 0;
  setInterval(() => {
    try {
      wrapInitOnce();
      if (rally.audio && rally.audio.ready) ensureLoops();
      syncChip();
      if (!ensureAudioReady()) return;
      const a = rally.audio, ctx = a.ctx, L = a.__wrSoundLoops;
      if (!L) return;
      const now = ctx.currentTime;
      let windTarget = 0, wfTarget = 0;
      const screen = rally.ui && rally.ui.screen;
      const paused = !!rally.paused || document.hidden || ctx.state !== 'running';
      const actor = (rally.g && rally.g.actor) || (rally as any).actor;
      const v = actor && actor.v;
      if (!paused && screen === 'hud' && v) {
        const spdKmh = Math.max(0, Number(v.speed) || Math.hypot(v.vel?.[0] || 0, v.vel?.[2] || 0)) * 3.6;
        if (spdKmh > 32) {
          windTarget = Math.min(0.26, Math.pow((spdKmh - 32) / 110, 1.35) * 0.24);
        }
        const ws = window.__wrScenery;
        if (ws && typeof ws.waterfallDist === 'number' && isFinite(ws.waterfallDist)) {
          const d = ws.waterfallDist;
          if (d < 135) wfTarget = Math.min(0.4, 0.42 * Math.pow(Math.max(0, 1 - d / 135), 1.7));
        }
      }
      if (Math.abs(windTarget - lastWind) > 0.004) {
        L.wGain.gain.setTargetAtTime(windTarget, now, 0.12);
        L.wBp.frequency.setTargetAtTime(420 + windTarget * 5200, now, 0.15);
        lastWind = windTarget;
      }
      if (Math.abs(wfTarget - lastWf) > 0.004) {
        L.fGain.gain.setTargetAtTime(wfTarget, now, 0.18);
        lastWf = wfTarget;
      }
      // Engine punch: keep engine bus at healthy level on mobile (never exceed 1)
      if (screen === 'hud' && !paused && !L._engBoosted) {
        L._engBoosted = true;
      }
    } catch {}
  }, 110);

  wrapInitOnce();
  setTimeout(ensureLoops, 1000);

  const api = {
    unlock,
    setRadio,
    radioOn: () => radioOn,
    pttClick,
    setHiss,
    diag: () => {
      const a = rally && rally.audio;
      return {
        ready: !!(a && a.ready),
        state: a && a.ctx ? a.ctx.state : null,
        worklet: a ? a.worklet : null,
        buffers: a && a.buf ? Object.keys(a.buf) : [],
        m4a: a && a.__m4a ? Object.keys(a.__m4a) : [],
        radioOn,
        windGain: lastWind,
        waterfallGain: lastWf,
      };
    },
  };
  (window as any).__wrSound = api;
  return api;
}
