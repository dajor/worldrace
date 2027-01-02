import files from '../public/rally-files.json';
import { createRuntimeContext } from './runtime/engineRuntime';
import { SimulationApi } from './core/simulationApi';
import { installTouchControls } from './ui/touchControls';
import { installCloudSocial } from './ui/cloudSocial';
import { installKidsMode } from './ui/kidsMode';
import { installKidsGraphics } from './ui/kidsGraphics';
import { installI18nVoice } from './ui/i18nVoice';
import { installVersionBadges } from './ui/versionBadges';
import { installSoundPack } from './ui/soundPack';
import { installSpeedFeel } from './ui/speedFeel';
import { installArcadeTheme } from './ui/arcadeTheme';
import { installAuthGate } from './ui/authGate';
import { installGfxRecovery, resumeAfterGfxReload } from './ui/gfxRecovery';

declare global {
  interface Window {
    RALLY_FILES?: Array<[string, number]>;
    rally?: any;
    __engine?: Record<string, any>;
    __sim?: SimulationApi;
  }
}

window.RALLY_FILES = files as Array<[string, number]>;

function preseedMobileDefaults(): void {
  try {
    const hp = new URLSearchParams(location.hash.slice(1));
    if (hp.has('fresh')) return;
    const coarse = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      (('ontouchstart' in window || navigator.maxTouchPoints > 0) && navigator.maxTouchPoints > 0);
    const key = 'scandinavian-flick.3.settings';
    const cur = JSON.parse(localStorage.getItem(key) || '{}') || {};
    let changed = false;
    if (cur.damage == null) { cur.damage = 'hybrid'; changed = true; }
    if (!coarse) {
      if (changed) {
        localStorage.setItem(key, JSON.stringify(cur));
        if (localStorage.getItem('scandinavian-flick.3.crash') == null) localStorage.setItem('scandinavian-flick.3.crash', '1');
      }
      return;
    }
    if (cur.quality == null) { cur.quality = 'mobile'; changed = true; }
    if (cur.renderScale == null) { cur.renderScale = 85; changed = true; }
    if (localStorage.getItem('wr.mobileTuned') !== '1') {
      cur.quality = 'mobile';
      cur.renderScale = 85;
      if (cur.damage == null || cur.damage === 'full') cur.damage = 'hybrid';
      localStorage.setItem('wr.mobileTuned', '1');
      changed = true;
    }
    if (changed) {
      localStorage.setItem(key, JSON.stringify(cur));
      if (localStorage.getItem('scandinavian-flick.3.crash') == null) {
        try { localStorage.setItem('scandinavian-flick.3.crash', '1'); } catch {}
      }
    }
  } catch {}
}

function trackVisualViewport(): void {
  const apply = () => {
    try {
      const vv = window.visualViewport;
      const h = vv ? vv.height : window.innerHeight;
      const t = vv ? vv.offsetTop : 0;
      document.documentElement.style.setProperty('--wr-vh', Math.round(h) + 'px');
      document.documentElement.style.setProperty('--wr-vt', Math.round(t) + 'px');
    } catch {}
  };
  apply();
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', apply);
    window.visualViewport.addEventListener('scroll', apply);
  }
  window.addEventListener('resize', apply);
  setInterval(apply, 500);
  const st = document.createElement('style');
  st.textContent = '#boot{height:var(--wr-vh,100dvh);top:var(--wr-vt,0px);bottom:auto;padding-bottom:max(5vh,24px);box-sizing:border-box}';
  document.head.appendChild(st);
}

trackVisualViewport();
preseedMobileDefaults();

const ctx = createRuntimeContext();
window.__engine = ctx;
installGfxRecovery();

async function initSimApi(): Promise<void> {
  const deadline = performance.now() + 120000;
  while (!(window.rally && window.rally.ready)) {
    if (performance.now() > deadline) throw new Error('Game did not become ready in time');
    await new Promise((r) => setTimeout(r, 50));
  }
  window.__sim = new SimulationApi(ctx);
}

initSimApi().catch((err) => console.error('Sim API init failed:', err));

async function initWorldRaceExtras(): Promise<void> {
  const deadline = performance.now() + 120000;
  while (!(window.rally && window.rally.ready)) {
    if (performance.now() > deadline) return;
    await new Promise((r) => setTimeout(r, 50));
  }
  const w = window as any;
  if (!w.__wrExtrasInstalled) {
    w.__wrExtrasInstalled = true;
    installSoundPack(w.rally);
    installSpeedFeel(w.rally);
    installTouchControls(w.rally);
    const cloud = installCloudSocial(w.rally);
    installKidsMode(w.rally);
    installAuthGate(w.rally, cloud);
    installKidsGraphics(w.rally);
    installI18nVoice(w.rally);
    installVersionBadges(w.rally);
    installArcadeTheme(w.rally);
  }
  installGfxRecovery(w.rally);
  await resumeAfterGfxReload(w.rally);
}

initWorldRaceExtras().catch((err) => console.error('World Race extras init failed:', err));

function registerOfflineServiceWorker(): void {
  try {
    if (!('serviceWorker' in navigator)) return;
    const hp = new URLSearchParams(location.hash.slice(1));
    if (hp.has('fresh') || location.hash.includes('fresh')) return;
    if (location.port === '5173') return; // Vite dev server
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;

    const precache = () => {
      try {
        const origin = location.origin + '/';
        const scripts = Array.from(document.querySelectorAll('script[src]'))
          .map((s) => new URL(s.getAttribute('src') || '', location.href).href)
          .filter((u) => u.startsWith(location.origin) && !u.includes('/src/'));
        const cssLinks = Array.from(document.querySelectorAll('link[rel="stylesheet"][href]'))
          .map((l) => new URL(l.getAttribute('href') || '', location.href).href)
          .filter((u) => u.startsWith(location.origin) && !u.includes('/src/'));
        const active = navigator.serviceWorker.controller;
        const readyReg = navigator.serviceWorker.ready;
        const msg = { type: 'worldrace-precache', urls: [origin, ...scripts, ...cssLinks] };
        if (active) active.postMessage(msg);
        readyReg.then((reg) => { if (reg.active) reg.active.postMessage(msg); }).catch(() => {});
      } catch {}
    };

    navigator.serviceWorker.register('/sw.js', { scope: '/' })
      .then(() => { precache(); setTimeout(precache, 2500); })
      .catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { setTimeout(precache, 200); });
  } catch {}
}

registerOfflineServiceWorker();
