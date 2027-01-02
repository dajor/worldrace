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
        if (spdKmh > 35) {
          windTarget = Math.min(0.34, Math.pow((spdKmh - 35) / 105, 1.28) * 0.32);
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

  // Biome ambient soundscape: surf, alpine wind + cowbells, alpine whistles, forest canopy & birdsong.
  // Runs through n.live (respects master volume/pause) and ducks down while the co-driver speaks.
  const isAmbFresh = typeof location !== 'undefined' && location.hash.includes('fresh');
  let ambEnabled = true;
  try { ambEnabled = localStorage.getItem('wr.ambient') !== 'off'; } catch {}

  function makePanOut(ctx, outNode, pan) {
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan || 0));
      p.connect(outNode);
      return p;
    }
    return outNode;
  }

  function buildAmbience(a) {
    if (a.__wrAmbience && a.__wrAmbience.ctx === a.ctx) return a.__wrAmbience;
    const ctx = a.ctx, n = a.n, nb = noiseFor(ctx);
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(n.live);

    const src = (buf, rate, offset) => {
      const s = ctx.createBufferSource();
      s.buffer = buf; s.loop = true; s.playbackRate.value = rate;
      s.start(ctx.currentTime, offset || 0);
      return s;
    };
    const loopChain = (buf, rate, off, filterType, freq, q) => {
      const s = src(buf, rate, off);
      const f = ctx.createBiquadFilter();
      f.type = filterType; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = 0;
      s.connect(f); f.connect(g); g.connect(master);
      return { s, f, g };
    };

    const surfDeep = loopChain(nb.pink, 0.72, 0.3, 'lowpass', 340, 0.5);
    const surfFoam = loopChain(nb.pink, 1.35, 1.1, 'bandpass', 1950, 0.7);
    const breeze = loopChain(nb.pink, 0.85, 0.7, 'bandpass', 620, 0.9);
    const rustle = loopChain(nb.pink, 1.2, 1.7, 'highpass', 2700, 0.6);

    a.__wrAmbience = {
      ctx, master,
      surfDeep, surfFoam, breeze, rustle,
      courseSeen: '', nextBirdAt: 0, nextBellAt: 0, nextAlpineAt: 0,
      birdsPlayed: 0, bellsPlayed: 0, activeNow: false, lastMasterTarget: 0,
      targets: { surfDeep: 0, surfFoam: 0, breeze: 0, rustle: 0 },
    };
    return a.__wrAmbience;
  }

  function toneSyllable(ctx, dest, t0, fA, fB, dur, peak, type = 'sine') {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(40, fA), t0);
    if (fB && fB !== fA) o.frequency.exponentialRampToValueAtTime(Math.max(40, fB), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest);
    o.start(t0); o.stop(t0 + dur + 0.02);
    o.onended = () => { try { o.disconnect(); g.disconnect(); } catch {} };
  }

  function playBirdMotif(ctx, outNode, now, kind, flavor) {
    const pan = (Math.random() * 2 - 1) * 0.78;
    const dest = makePanOut(ctx, outNode, pan);
    const hasPan = dest !== outNode;
    const mult = flavor === 'tropical' ? 1.32 : 1;
    if (kind === 'alpine') {
      const f = 2500 + Math.random() * 700;
      toneSyllable(ctx, dest, now, f, f * 0.68, 0.32, 0.022, 'sine');
      toneSyllable(ctx, dest, now + 0.42, f * 0.95, f * 0.64, 0.26, 0.016, 'sine');
      if (hasPan) setTimeout(() => { try { dest.disconnect(); } catch {} }, 1100);
      return;
    }
    if (kind === 'trill') {
      const f = (2100 + Math.random() * 1100) * mult;
      const syll = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < syll; i++) toneSyllable(ctx, dest, now + i * 0.068, f * (i % 2 ? 1.18 : 0.95), f * (i % 2 ? 1.0 : 1.25), 0.055, 0.03);
    } else if (kind === 'sweep') {
      const f = (1750 + Math.random() * 700) * mult;
      toneSyllable(ctx, dest, now, f, f * 1.62, 0.2, 0.03);
      toneSyllable(ctx, dest, now + 0.28, f * 1.45, f * 0.85, 0.24, 0.026);
    } else {
      const f = (1950 + Math.random() * 900) * mult;
      toneSyllable(ctx, dest, now, f, f * 0.78, 0.13, 0.03);
      toneSyllable(ctx, dest, now + 0.19, f * 0.92, f * 0.72, 0.15, 0.028);
    }
    if (hasPan) setTimeout(() => { try { dest.disconnect(); } catch {} }, 1900);
  }

  function playCowbellBurst(ctx, outNode, t0) {
    const pan = (Math.random() * 2 - 1) * 0.75;
    const dest = makePanOut(ctx, outNode, pan);
    const f0 = 470 + Math.random() * 260;
    const strikes = 2 + Math.floor(Math.random() * 3);
    for (let s = 0; s < strikes; s++) {
      const ts = t0 + s * (0.115 + Math.random() * 0.05);
      const decay = 0.24 + Math.random() * 0.12, pk = 0.05 * (1 - s * 0.13);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f0 * 1.8; bp.Q.value = 1.9;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, ts);
      env.gain.exponentialRampToValueAtTime(pk, ts + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, ts + decay);
      const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), og2 = ctx.createGain();
      o1.type = 'triangle'; o1.frequency.value = f0 * (0.98 + Math.random() * 0.04);
      o2.type = 'square'; o2.frequency.value = f0 * 1.41;
      og2.gain.value = 0.32;
      o1.connect(bp); o2.connect(og2); og2.connect(bp);
      bp.connect(env); env.connect(dest);
      o1.start(ts); o2.start(ts); o1.stop(ts + decay + 0.03); o2.stop(ts + decay + 0.03);
      if (s === strikes - 1) o1.onended = () => { try { bp.disconnect(); env.disconnect(); o1.disconnect(); o2.disconnect(); og2.disconnect(); } catch {} };
    }
    if (dest !== outNode) setTimeout(() => { try { dest.disconnect(); } catch {} }, Math.ceil((strikes * 0.2 + 0.5) * 1000));
  }

  setInterval(() => {
    try {
      const a = rally && rally.audio;
      if (!a || !a.ready || !a.ctx || !a.n) return;
      const A = buildAmbience(a), ctx = a.ctx, now = ctx.currentTime;
      const screen = rally.ui && rally.ui.screen;
      const paused = !!rally.paused || document.hidden || ctx.state !== 'running';
      const stage = (rally.flow && rally.flow.stage && rally.flow.stage.id) || '';
      const active = !!(ambEnabled && !isAmbFresh && !paused && screen === 'hud' && stage);
      A.activeNow = active;

      if (A.courseSeen !== stage) {
        A.courseSeen = stage;
        A.nextBirdAt = now + 0.85;
        A.nextBellAt = now + 0.7;
        A.nextAlpineAt = now + 5.5;
      }

      const gust = 0.5 + 0.5 * Math.sin(now * 0.27) * Math.sin(now * 0.11 + 0.8);
      const wave = Math.pow(Math.max(0, 0.52 + 0.34 * Math.sin(now * 0.62) + 0.18 * Math.sin(now * 0.93 + 1.4)), 1.6);
      let surfDeep = 0, surfFoam = 0, breeze = 0, rustle = 0, breezeFreq = 620;
      if (active) {
        if (stage === 'srilanka') {
          surfDeep = 0.08 + 0.08 * wave;
          surfFoam = 0.032 * Math.pow(wave, 1.5);
          breeze = 0.05; breezeFreq = 520; rustle = 0.015;
          if (now >= A.nextBirdAt) {
            playBirdMotif(ctx, A.master, now + 0.02, Math.random() < 0.5 ? 'trill' : 'sweep', 'tropical');
            A.nextBirdAt = now + 3.6 + Math.random() * 4.5;
            A.birdsPlayed++;
          }
        } else if (stage === 'bavaria') {
          breeze = 0.05 + 0.04 * gust; breezeFreq = 430; rustle = 0.011;
          if (now >= A.nextBellAt) {
            playCowbellBurst(ctx, A.master, now + 0.02);
            if (Math.random() < 0.5) playCowbellBurst(ctx, A.master, now + 0.95 + Math.random() * 0.8);
            A.nextBellAt = now + 3.8 + Math.random() * 5.5;
            A.bellsPlayed++;
          }
          if (now >= A.nextAlpineAt) {
            playBirdMotif(ctx, A.master, now + 0.02, 'alpine', 'alpine');
            A.nextAlpineAt = now + 11 + Math.random() * 12;
          }
        } else if (stage === 'snow') {
          breeze = 0.075 + 0.05 * gust; breezeFreq = 560; rustle = 0.005;
          if (now >= A.nextAlpineAt) {
            playBirdMotif(ctx, A.master, now + 0.02, 'alpine', 'alpine');
            A.nextAlpineAt = now + 13 + Math.random() * 14;
          }
        } else {
          breeze = 0.048 + 0.03 * gust; breezeFreq = 820; rustle = 0.016;
          if (now >= A.nextBirdAt) {
            const r = Math.random();
            playBirdMotif(ctx, A.master, now + 0.02, r < 0.4 ? 'twoTone' : r < 0.75 ? 'trill' : 'sweep', 'forest');
            A.nextBirdAt = now + 2.2 + Math.random() * 4.0;
            A.birdsPlayed++;
          }
        }
      }
      const vSpeaking = (a.voice && a.voice.speaking) || (window.__wrLang && window.__wrLang.isDeSpeaking && window.__wrLang.isDeSpeaking());
      const masterT = active ? (vSpeaking ? 0.45 : 1.0) : 0;
      A.lastMasterTarget = masterT;
      A.targets = { surfDeep, surfFoam, breeze, rustle };

      const tc = active ? 0.45 : 0.2;
      A.master.gain.setTargetAtTime(masterT, now, active ? (vSpeaking ? 0.18 : 0.4) : 0.2);
      A.surfDeep.g.gain.setTargetAtTime(surfDeep, now, tc);
      A.surfDeep.f.frequency.setTargetAtTime(260 + 240 * wave, now, 0.5);
      A.surfFoam.g.gain.setTargetAtTime(surfFoam, now, 0.3);
      A.breeze.g.gain.setTargetAtTime(breeze, now, tc);
      A.breeze.f.frequency.setTargetAtTime(breezeFreq, now, 0.5);
      A.rustle.g.gain.setTargetAtTime(rustle, now, tc);
    } catch {}
  }, 180);

  function setAmbientEnabled(on) {
    ambEnabled = !!on;
    try { localStorage.setItem('wr.ambient', ambEnabled ? 'on' : 'off'); } catch {}
  }

  function ambientDiag() {
    const a = rally && rally.audio, A = a && a.__wrAmbience;
    return {
      ambientEnabled: ambEnabled,
      ambientSkippedFresh: isAmbFresh,
      ambientCourse: A ? A.courseSeen : '',
      ambientActive: !!(A && A.activeNow),
      ambientMasterTarget: A ? A.lastMasterTarget : 0,
      ambientMasterGain: A ? +A.master.gain.value.toFixed(4) : 0,
      ambientLevels: A ? A.targets : {},
      birdsPlayed: A ? A.birdsPlayed : 0,
      bellsPlayed: A ? A.bellsPlayed : 0,
    };
  }

  wrapInitOnce();
  setTimeout(ensureLoops, 1000);

  const api = {
    unlock,
    setRadio,
    radioOn: () => radioOn,
    pttClick,
    setHiss,
    setAmbientEnabled,
    ambientOn: () => ambEnabled,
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
        ...ambientDiag(),
      };
    },
  };
  (window as any).__wrSound = api;
  return api;
}
