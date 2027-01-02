const KEY_RESUME = 'wr.gfxResume';
const KEY_COUNTS = 'wr.gfxReloads';
const RESUME_MAX_AGE_MS = 120000;
const RELOAD_WINDOW_MS = 60000;
const MAX_AUTO_RELOADS = 2;

let phase: 'idle' | 'recovering' | 'manual-only' | 'resumed' = 'idle';
let handling = false;
let overlayEl: HTMLDivElement | null = null;
let reloadTimer: any = null;
let stableResetTimer: any = null;
let lastDriveSpec: any = null;
let driveWrapped = false;
let lastAutoCount = 0;
let lastResumeResult: any = null;
let currentResumeData: any = null;

function nowMs(): number {
  return Date.now();
}

export function hasFreshGfxResume(): boolean {
  try {
    const raw = sessionStorage.getItem(KEY_RESUME);
    if (!raw) return false;
    const d = JSON.parse(raw);
    return !!(d && d.ts && nowMs() - d.ts >= 0 && nowMs() - d.ts < RESUME_MAX_AGE_MS);
  } catch {
    return false;
  }
}

function uiLang(): string {
  try {
    const l = (window as any).__wrLang && (window as any).__wrLang.get ? (window as any).__wrLang.get() : null;
    return l || localStorage.getItem('wr.lang') || 'de';
  } catch {
    return 'de';
  }
}

function ensureOverlay(): HTMLDivElement {
  if (overlayEl && overlayEl.isConnected) return overlayEl;
  const old = document.getElementById('wrGfxRecover') as HTMLDivElement | null;
  if (old) {
    overlayEl = old;
    return old;
  }
  if (!document.getElementById('wrGfxRecoverStyle')) {
    const st = document.createElement('style');
    st.id = 'wrGfxRecoverStyle';
    st.textContent = `
#wrGfxRecover{position:fixed;left:0;right:0;top:var(--wr-vt,0px);height:var(--wr-vh,100dvh);z-index:250;background:#12161d;color:#f5f7fb;display:flex;align-items:center;justify-content:center;font:600 17px/1.5 system-ui,-apple-system,sans-serif;padding:24px;box-sizing:border-box;touch-action:manipulation}
#wrGfxRecover .wr-gr-box{max-width:440px;width:100%;text-align:center;background:#1b2230;border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:28px 24px;box-shadow:0 20px 60px rgba(0,0,0,.45)}
#wrGfxRecover .wr-gr-spin{width:44px;height:44px;margin:0 auto 18px;border-radius:50%;border:4px solid rgba(255,210,63,.2);border-top-color:#ffd23f;animation:wrGrSpin .85s linear infinite}
#wrGfxRecover.manual .wr-gr-spin{display:none}
#wrGfxRecover h2{margin:0 0 10px;font-size:22px;font-weight:800;line-height:1.2}
#wrGfxRecover p{margin:0 0 12px;font-size:15px;color:#c8d1e0}
#wrGfxRecover .wr-gr-tip{font-size:13px;color:#98a6bb;margin-top:14px}
#wrGfxReloadBtn{display:inline-block;margin-top:10px;min-height:48px;padding:12px 24px;border:0;border-radius:12px;background:#ffd23f;color:#14181a;font:800 16px system-ui,-apple-system,sans-serif;cursor:pointer}
@keyframes wrGrSpin{to{transform:rotate(360deg)}}
`;
    document.head.appendChild(st);
  }
  const d = document.createElement('div');
  d.id = 'wrGfxRecover';
  d.setAttribute('role', 'alert');
  d.setAttribute('aria-live', 'assertive');
  d.innerHTML = '<div class="wr-gr-box"><div class="wr-gr-spin"></div><h2 id="wrGfxRecoverTitle"></h2><p id="wrGfxRecoverText"></p><button type="button" id="wrGfxReloadBtn"></button><p class="wr-gr-tip" id="wrGfxRecoverTip"></p></div>';
  document.body.appendChild(d);
  overlayEl = d;
  return d;
}

function renderOverlay(mode: 'recovering' | 'manual-only') {
  const ov = ensureOverlay();
  ov.classList.toggle('manual', mode === 'manual-only');
  const lang = uiLang();
  const de = lang === 'de';
  const kids = !!(window as any).__wrKids && (window as any).__wrKids.isActive && (window as any).__wrKids.isActive();
  const title = ov.querySelector('#wrGfxRecoverTitle') as HTMLElement;
  const text = ov.querySelector('#wrGfxRecoverText') as HTMLElement;
  const btn = ov.querySelector('#wrGfxReloadBtn') as HTMLElement;
  const tip = ov.querySelector('#wrGfxRecoverTip') as HTMLElement;
  if (mode === 'recovering') {
    title.textContent = kids ? 'Kurz durchatmen …' : (de ? 'Grafik wird neu geladen …' : 'Reloading graphics …');
    text.textContent = kids
      ? 'Das Rennen startet gleich automatisch weiter.'
      : (de ? 'Der Grafikspeicher wurde kurz neu gestartet. Das Spiel geht gleich automatisch weiter.' : 'The graphics driver restarted. Your game continues automatically in a moment.');
    btn.textContent = de ? 'Jetzt weiter' : 'Continue now';
    tip.textContent = '';
  } else {
    title.textContent = de ? 'Grafik braucht kurz Luft' : 'Graphics need a breather';
    text.textContent = de
      ? 'Die automatische Wiederherstellung hat nicht gereicht. Bitte kurz andere Browser-Tabs oder Apps schließen und hier tippen.'
      : 'Automatic recovery did not finish. Close other browser tabs or apps for a moment, then tap below.';
    btn.textContent = de ? 'Jetzt neu laden' : 'Reload now';
    tip.textContent = de ? 'Deine Zeiten, Einstellungen und Punkte bleiben gespeichert.' : 'Your times, settings and scores stay saved.';
  }
  btn.onclick = () => {
    try {
      if (reloadTimer) clearTimeout(reloadTimer);
      reloadTimer = null;
      if (currentResumeData) sessionStorage.setItem(KEY_RESUME, JSON.stringify({ ...currentResumeData, ts: nowMs() }));
    } catch {}
    location.reload();
  };
}

function computeResumeData(): any {
  const w = window as any;
  const r = w.rally;
  if (!r) return null;
  const kidsApi = w.__wrKids;
  const kidsActive = !!(kidsApi && kidsApi.isActive && kidsApi.isActive());
  const spec = (r.theatre && r.theatre.spec) || {};
  const stageId = (r.flow && r.flow.stage && r.flow.stage.id) || (r.theatre && r.theatre.stage && r.theatre.stage.id) || spec.course;
  const now = nowMs();
  const recentDrive = lastDriveSpec && now - lastDriveSpec.at < 20000 ? lastDriveSpec : null;
  const building = !!(r.theatre && r.theatre.building);
  const targetCourse = recentDrive && (building || recentDrive.course !== stageId) ? recentDrive.course : (stageId || (recentDrive && recentDrive.course));
  const course = targetCourse || 'forest';
  const screen = (r.ui && r.ui.screen) || '';
  const inRunState = kidsApi && kidsApi.state ? !!kidsApi.state().inRun : false;
  const wasInRun = screen === 'hud' || screen === 'pause' || screen === 'results' || inRunState;
  const target = recentDrive || wasInRun ? 'run' : (kidsActive ? 'kidsMenu' : 'menu');
  return {
    mode: kidsActive ? 'kids' : 'classic',
    target,
    course,
    reverse: !!(recentDrive && recentDrive.course === course ? recentDrive.reverse : spec.reverse),
    condition: (recentDrive && recentDrive.course === course && recentDrive.condition) || spec.condition || 'clear',
    car: (recentDrive && recentDrive.course === course && recentDrive.car) || spec.car || (recentDrive && recentDrive.car) || 'vesper',
    livery: spec.livery || (recentDrive && recentDrive.livery) || null,
    prevScreen: screen,
    building,
  };
}

function recentReloadCount(now: number): number[] {
  try {
    const arr = JSON.parse(sessionStorage.getItem(KEY_COUNTS) || '[]');
    if (!Array.isArray(arr)) return [];
    return arr.filter((t) => typeof t === 'number' && now - t >= 0 && now - t < RELOAD_WINDOW_MS);
  } catch {
    return [];
  }
}

function handleGfxContextLost(reason?: any): HTMLElement | null {
  const w = window as any;
  try {
    const failed = document.getElementById('failed');
    if (failed && /context lost|graphics driver stopped/i.test(String((reason && reason.message) || reason || ''))) failed.remove();
  } catch {}
  if (handling) return overlayEl;
  handling = true;
  if (stableResetTimer) {
    clearTimeout(stableResetTimer);
    stableResetTimer = null;
  }
  try {
    const failed = document.getElementById('failed');
    if (failed) failed.remove();
  } catch {}

  currentResumeData = computeResumeData();
  renderOverlay('recovering');

  try {
    const r = w.rally;
    if (r && r.audio && r.audio.ctx && r.audio.ctx.suspend) r.audio.ctx.suspend().catch(() => {});
  } catch {}

  const now = nowMs();
  const list = recentReloadCount(now);
  lastAutoCount = list.length;
  if (list.length < MAX_AUTO_RELOADS) {
    phase = 'recovering';
    list.push(now);
    try {
      sessionStorage.setItem(KEY_COUNTS, JSON.stringify(list));
      if (currentResumeData) sessionStorage.setItem(KEY_RESUME, JSON.stringify({ ...currentResumeData, ts: now }));
    } catch {}
    reloadTimer = setTimeout(() => {
      reloadTimer = null;
      location.reload();
    }, 1000);
  } else {
    phase = 'manual-only';
    try {
      sessionStorage.removeItem(KEY_RESUME);
    } catch {}
    renderOverlay('manual-only');
  }
  return overlayEl;
}

function wrapDriveForTracking(rally: any) {
  if (driveWrapped || !rally || typeof rally.drive !== 'function') return;
  const orig = rally.drive.bind(rally);
  const wrapped = function (opts: any) {
    if (opts && opts.course) {
      lastDriveSpec = {
        course: opts.course,
        reverse: !!opts.reverse,
        condition: opts.condition || 'clear',
        car: opts.car || null,
        livery: opts.livery || null,
        at: nowMs(),
      };
    }
    return orig(opts);
  };
  rally.drive = wrapped;
  // Theatre/other callers use automation object's drive reference via rally object; keep __sim path untouched.
  driveWrapped = true;
}

export function installGfxRecovery(rally?: any): void {
  const ctx = (window as any).__engine;
  if (ctx) {
    ctx.onGfxContextLost = (ev: any) => handleGfxContextLost(ev && ev.reason ? ev.reason : ev);
  }
  if (rally) wrapDriveForTracking(rally);
  (window as any).__wrGfxRecovery = {
    get phase() {
      return phase;
    },
    state: () => ({ phase, lastAutoCount, handling, lastResumeResult, currentResumeData, resumeStored: hasFreshGfxResume() }),
    handleLoss: (reason?: any) => handleGfxContextLost(reason),
    resumeData: () => computeResumeData(),
    hasFreshGfxResume,
  };
}

export async function resumeAfterGfxReload(rally: any): Promise<boolean> {
  const w = window as any;
  wrapDriveForTracking(rally);
  let data: any = null;
  try {
    const raw = sessionStorage.getItem(KEY_RESUME);
    sessionStorage.removeItem(KEY_RESUME);
    if (raw) data = JSON.parse(raw);
  } catch {
    data = null;
  }
  if (!data || !data.ts || nowMs() - data.ts < 0 || nowMs() - data.ts >= RESUME_MAX_AGE_MS) {
    return false;
  }

  try {
    phase = 'recovering';
    const failed = document.getElementById('failed');
    if (failed) failed.remove();
    if (w.__wrAuthGate && w.__wrAuthGate.isOpen && w.__wrAuthGate.isOpen()) w.__wrAuthGate.close();
    const kids = w.__wrKids;
    if (data.target === 'run' && data.course) {
      if (data.mode === 'kids' && kids) {
        if (data.car && kids.setCar) {
          try { kids.setCar(data.car, data.livery || undefined); } catch {}
        }
        await kids.startKidsLevel(data.course);
      } else {
        if (kids && kids.isActive && kids.isActive()) {
          try { await kids.setMode('classic'); } catch {}
        }
        const opts: any = {
          course: data.course,
          reverse: !!data.reverse,
          condition: data.condition || 'clear',
          car: data.car || 'vesper',
        };
        if (data.livery) opts.livery = data.livery;
        await rally.drive(opts);
      }
    } else if (data.target === 'kidsMenu' && kids) {
      kids.setMode('kids');
    } else if (kids && data.mode === 'kids') {
      kids.openKidsMenu();
    } else {
      await rally.page('menu');
    }
    phase = 'resumed';
    lastResumeResult = { ok: true, course: data.course, mode: data.mode, target: data.target, screen: rally.ui && rally.ui.screen };
    if (stableResetTimer) clearTimeout(stableResetTimer);
    stableResetTimer = setTimeout(() => {
      stableResetTimer = null;
      try { sessionStorage.removeItem(KEY_COUNTS); } catch {}
    }, 25000);
    return true;
  } catch (err) {
    phase = 'manual-only';
    lastResumeResult = { ok: false, error: String((err && (err as any).message) || err) };
    currentResumeData = data;
    renderOverlay('manual-only');
    return false;
  }
}
