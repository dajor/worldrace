// @ts-nocheck
export function installTouchControls(rally: any): any {
  const STORAGE_KEY = 'wr.touch';
  const isTouchDevice = () =>
    (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) ||
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

  const savedPref = () => {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  };
  let enabled = savedPref() ? savedPref() === 'on' : !!isTouchDevice();
  let portraitHintDismissed = false;

  const triL = `<svg viewBox="0 0 24 24" width="42" height="42" aria-hidden="true"><path d="M16.5 3.5L6 12l10.5 8.5z" fill="currentColor"/></svg>`;
  const triR = `<svg viewBox="0 0 24 24" width="42" height="42" aria-hidden="true"><path d="M7.5 3.5L18 12l-10.5 8.5z" fill="currentColor"/></svg>`;

  const css = `
html,body{overscroll-behavior:none}
body.wr-touch-on .z-dash{position:fixed!important;top:max(98px,calc(env(safe-area-inset-top) + 94px))!important;right:max(16px,env(safe-area-inset-right))!important;bottom:auto!important;left:auto!important;margin:0!important}
body.wr-touch-on.portrait .z-dash{top:max(58px,calc(env(safe-area-inset-top) + 54px))!important}
#wrTouch{--lstart:max(78px,calc(env(safe-area-inset-left) + 68px));position:fixed;inset:0;pointer-events:none;z-index:28;display:none;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
#wrTouch.on{display:block}
#wrTouch .wt-btn{position:absolute;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;border-radius:50%;background:rgba(18,22,27,.46);color:#f7f5ee;border:2px solid rgba(255,255,255,.38);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.28);padding:0;margin:0;-webkit-tap-highlight-color:transparent}
#wrTouch .wt-btn.pressed{background:#f2c230;color:#121619;border-color:#f2c230;transform:scale(.93);box-shadow:0 0 0 6px rgba(242,194,48,.28),0 4px 14px rgba(0,0,0,.3)}
#wtLeft{left:var(--lstart);bottom:max(18px,env(safe-area-inset-bottom));width:110px;height:110px}
#wtRight{left:calc(var(--lstart) + 122px);bottom:max(18px,env(safe-area-inset-bottom));width:110px;height:110px}
#wtHand{left:calc(var(--lstart) + 30px);bottom:calc(max(18px,env(safe-area-inset-bottom)) + 120px);width:82px;height:42px;font-size:13px;border-radius:21px;letter-spacing:.6px}
#wtGas{right:max(20px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));width:116px;height:116px;font-size:25px;letter-spacing:.8px;background:rgba(242,194,48,.88);color:#14181a;border-color:#f2c230}
#wtGas.pressed{background:#ffd63d;color:#101316}
#wtBrake{right:calc(max(20px,env(safe-area-inset-right)) + 130px);bottom:max(24px,env(safe-area-inset-bottom));width:94px;height:94px;font-size:13px;letter-spacing:.3px;background:rgba(178,36,32,.52);border-color:rgba(255,120,110,.55);color:#fff}
#wtBrake.pressed{background:#e33129;color:#fff;border-color:#ff8c84;box-shadow:0 0 0 6px rgba(227,49,41,.3)}
#wtTopBar{position:absolute;left:0;top:0;width:100%;height:0;pointer-events:none}
#wtTopBar .wt-cluster{position:absolute;display:flex;gap:6px;align-items:center;flex-wrap:nowrap;pointer-events:none;touch-action:manipulation;will-change:left,top}
#wtTopBar button{pointer-events:auto;touch-action:manipulation;background:rgba(16,20,24,.78);color:#f4f2ea;border:1.5px solid rgba(255,255,255,.32);border-radius:10px;padding:8px 10px;min-height:40px;min-width:42px;font:700 12px system-ui,-apple-system,sans-serif;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.25)}
#wtTopBar button:active{background:rgba(242,194,48,.92);color:#14181a}
#wtTopBar button.wt-accent{background:rgba(242,194,48,.92);color:#14181a;border-color:#ffc800}
#wtTopBar button[data-cmd="gearbox"].manual{background:rgba(242,194,48,.92);color:#14181a;border-color:#ffc800}
#wtTopBar button .kbd-sub{font-size:10px;opacity:.85;margin-left:2px}
#wrTouch .wt-shift{width:74px;height:56px;border-radius:16px;font-size:30px;font-weight:900;line-height:1;background:rgba(16,22,28,.72);border:2px solid rgba(242,194,48,.8);color:#ffd94a;display:none;flex-direction:column}
#wrTouch .wt-shift small{font-size:9px;font-weight:700;letter-spacing:.4px;opacity:.85;margin-top:-2px}
#wrTouch .wt-shift.pressed{background:#f2c230;color:#121619;border-color:#f2c230}
#wrTouch.manual-on .wt-shift{display:flex}
#wrKidsHud.wt-placed{transform:none!important;flex-wrap:wrap!important;align-items:center;justify-content:center;row-gap:5px;box-sizing:border-box}
body.wr-touch-on #wrKidsHud button,body.wr-touch-on #wrKidsCoins{padding:7px 9px!important;font-size:11px!important;min-height:40px!important;box-sizing:border-box;display:inline-flex;align-items:center}
body.wr-kids-active.wr-touch-on #wtTopBar [data-cmd="repair"],body.wr-kids-active.wr-touch-on #wtTopBar [data-cmd="gearbox"]{display:none!important}
#wtPortraitHint{position:absolute;top:max(52px,calc(env(safe-area-inset-top) + 48px));left:50%;transform:translateX(-50%);pointer-events:auto;background:rgba(242,194,48,.94);color:#14181a;border-radius:999px;padding:6px 12px;min-height:40px;box-sizing:border-box;font:700 12px system-ui,sans-serif;display:none;align-items:center;gap:8px;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.25)}
#wrTouch.portrait #wtPortraitHint.show{display:flex}
#wtPortraitHint button{border:none;background:rgba(0,0,0,.12);color:#14181a;border-radius:50%;width:20px;height:20px;font-weight:800;line-height:18px;padding:0;cursor:pointer}
@media (orientation:portrait){
  #wrTouch{--lstart:max(24px,calc(env(safe-area-inset-left) + 20px))}
  #wtLeft{width:86px;height:86px}
  #wtRight{width:86px;height:86px;left:calc(var(--lstart) + 100px)}
  #wtHand{left:var(--lstart);width:78px;height:38px;bottom:calc(max(18px,env(safe-area-inset-bottom)) + 96px);font-size:12px}
  #wtGas{width:98px;height:98px;right:max(14px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));font-size:22px}
  #wtBrake{width:80px;height:80px;right:max(22px,env(safe-area-inset-right));bottom:calc(max(18px,env(safe-area-inset-bottom)) + 112px);font-size:11px}
  #wtPortraitHint{top:max(126px,calc(env(safe-area-inset-top) + 122px))}
  #wtTopBar button{padding:7px 9px;font-size:11px;min-height:40px}
  #wrTouch .wt-shift{width:62px;height:48px;font-size:24px;border-radius:14px}
}
@media (max-height:430px) and (orientation:landscape){
  #wtLeft{width:96px;height:96px}
  #wtRight{width:96px;height:96px;left:calc(var(--lstart) + 108px)}
  #wtHand{bottom:calc(max(18px,env(safe-area-inset-bottom)) + 104px);height:38px;width:76px}
  #wtGas{width:104px;height:104px;font-size:22px}
  #wtBrake{width:86px;height:86px;right:calc(max(20px,env(safe-area-inset-right)) + 116px);font-size:12px}
}
#wrTouchPill{position:fixed;z-index:29;pointer-events:auto;top:max(8px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));padding:7px 11px;border-radius:10px;border:1.5px solid rgba(255,255,255,.3);background:rgba(16,20,24,.7);color:#f4f2ea;font:700 12px system-ui,sans-serif;cursor:pointer;display:none;touch-action:manipulation}
#wrTouchPill.on{display:block}
`;

  const styleEl = document.createElement('style');
  styleEl.id = 'wrTouchCss';
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.id = 'wrTouch';
  root.setAttribute('aria-label', 'Touch-Steuerung');
  root.innerHTML = `
    <button type="button" class="wt-btn" id="wtLeft" data-act="left" aria-label="Links lenken">${triL}</button>
    <button type="button" class="wt-btn" id="wtRight" data-act="right" aria-label="Rechts lenken">${triR}</button>
    <button type="button" class="wt-btn" id="wtHand" data-act="hand" aria-label="Handbremse">HB</button>
    <button type="button" class="wt-btn" id="wtGas" data-act="gas" aria-label="Gas">GAS</button>
    <button type="button" class="wt-btn" id="wtBrake" data-act="brake" aria-label="Bremsen">BREMSE</button>
    <button type="button" class="wt-btn wt-shift" id="wtShiftDown" data-shift="down" aria-label="Runterschalten">−<small>GANG</small></button>
    <button type="button" class="wt-btn wt-shift" id="wtShiftUp" data-shift="up" aria-label="Hochschalten">+<small>GANG</small></button>
    <div id="wtTopBar">
      <div class="wt-cluster" id="wtClusterL">
        <button type="button" data-cmd="pause" aria-label="Pause">Pause</button>
        <button type="button" data-cmd="cam" aria-label="Kamera wechseln">Cam</button>
      </div>
      <div class="wt-cluster" id="wtClusterR">
        <button type="button" data-cmd="reset" aria-label="Zurück zur Straße" title="Auto zurück auf die Straße">↺ Auto</button>
        <button type="button" data-cmd="repair" aria-label="Auto reparieren" title="Auto vor Ort komplett reparieren">🔧</button>
        <button type="button" data-cmd="restart" aria-label="Strecke neu starten" title="Strecke sofort von vorn neu starten">⟲ Neu</button>
        <button type="button" data-cmd="gearbox" aria-label="Schaltung Auto oder Manuell umschalten" title="Schaltung: Auto oder Manuell">G:A</button>
        <button type="button" data-cmd="full" aria-label="Vollbild" title="Vollbild / Querformat">⛶</button>
      </div>
    </div>
    <div id="wtPortraitHint"><span>Quer halten zum Fahren</span><button type="button" id="wtHintClose" aria-label="Hinweis schließen">×</button></div>`;
  document.body.appendChild(root);

  const pill = document.createElement('button');
  pill.type = 'button';
  pill.id = 'wrTouchPill';
  pill.textContent = 'Touch-Steuerung an';
  document.body.appendChild(pill);

  root.querySelector('#wtHintClose').addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    portraitHintDismissed = true;
    root.querySelector('#wtPortraitHint').classList.remove('show');
  });

  const touchActions = new Set<string>();
  const touchIds = new Map<string, Set<number>>();
  let diag = { touchStart: 0, touchEnd: 0, touchCancel: 0, restarts: 0, repairs: 0, shifts: 0 };

  function getVehicle() {
    try { return (rally.g && rally.g.actor && rally.g.actor.v) || (rally.actor && rally.actor.v) || null; } catch { return null; }
  }

  function getAutoGear(): boolean {
    try {
      const s = (rally.ui && rally.ui.settings) || (rally.store && rally.store.settings && rally.store.settings()) || {};
      return s.autoGear !== false;
    } catch { return true; }
  }

  function applySetting(key: string, value: any) {
    try {
      const merged = Object.assign({}, (rally.store && rally.store.settings && rally.store.settings()) || {}, (rally.ui && rally.ui.settings) || {}, { [key]: value });
      if (rally.store && rally.store.saveSettings) rally.store.saveSettings(merged);
      if (rally.ui && rally.ui.settings) rally.ui.settings[key] = value;
      if (rally.flow && rally.flow.handle) rally.flow.handle({ type: 'setting', key, value, settings: merged });
      const v = getVehicle();
      if (v && (window as any).__engine && typeof (window as any).__engine.yu === 'function') {
        Object.assign(v.settings, (window as any).__engine.yu(merged));
      }
    } catch {}
    syncGearButtons();
  }

  function syncGearButtons() {
    const auto = getAutoGear();
    const gb = root.querySelector('#wtTopBar [data-cmd="gearbox"]') as HTMLButtonElement;
    if (gb) {
      gb.textContent = auto ? 'G:A' : 'G:M';
      gb.classList.toggle('manual', !auto);
      gb.title = auto ? 'Schaltung: Automatik (tippen für Manuell)' : 'Schaltung: Manuell (tippen für Automatik)';
    }
    root.classList.toggle('manual-on', !auto && isDrivingInputActive());
    const gearEl = document.querySelector('.z-dash .gear');
    const gearTxt = gearEl ? gearEl.textContent.trim() : '';
    const shSmall = root.querySelectorAll('.wt-shift small');
    shSmall.forEach((el) => { el.textContent = gearTxt ? 'G' + gearTxt : 'GANG'; });
  }

  function restartStage() {
    releaseAll();
    try {
      if (rally.flow && rally.flow.handle) {
        rally.flow.handle({ type: 'restart' });
        diag.restarts++;
        try { rally.ui && rally.ui.toast && rally.ui.toast('Strecke neu gestartet', 1500); } catch {}
      }
    } catch {}
    sync();
  }

  function repairCar() {
    releaseAll();
    try {
      const v = getVehicle();
      if (v && v.dmg && typeof v.dmg.repair === 'function') {
        v.dmg.repair();
        diag.repairs++;
        try { rally.audio && rally.audio.ui && rally.audio.ui('split'); } catch {}
        try { rally.ui && rally.ui.toast && rally.ui.toast('Auto komplett repariert', 1800); } catch {}
      }
    } catch {}
  }

  function toggleFullscreen() {
    try {
      const fs = rally.fullscreen;
      if (fs && fs.can) {
        fs.toggle();
      } else if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (document.documentElement.requestFullscreen) {
        const p = document.documentElement.requestFullscreen({ navigationUI: 'hide' });
        if (p && p.then) p.then(() => {
          try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch {}
        }).catch(() => {
          try { rally.ui && rally.ui.toast && rally.ui.toast('Tipp: Zum Home-Bildschirm hinzufügen für echtes Vollbild', 4000); } catch {}
        });
      } else {
        try { rally.ui && rally.ui.toast && rally.ui.toast('Tipp: Teilen → Zum Home-Bildschirm für Vollbild', 4200); } catch {}
      }
      try {
        if (!document.fullscreenElement && screen.orientation && screen.orientation.lock && window.innerWidth > window.innerHeight) {
          screen.orientation.lock('landscape').catch(() => {});
        }
      } catch {}
    } catch {}
  }

  function isDrivingInputActive() {
    try {
      const page = rally.ui && rally.ui.screen;
      const creditsOpen = !!(rally.credits && rally.credits.isOpen);
      const modalOpen = !!document.querySelector('#wrModalRoot.on') || !!document.getElementById('failed');
      return page === 'hud' && !creditsOpen && !modalOpen && rally.input && rally.input.mode === 'drive';
    } catch {
      return false;
    }
  }

  function addHeld(act: string) {
    touchActions.add(act);
    if (rally.input && rally.input.held) rally.input.held.add(act);
  }

  function removeHeld(act: string) {
    touchActions.delete(act);
    if (rally.input && rally.input.held) rally.input.held.delete(act);
  }

  function pressBtn(btn: HTMLElement) {
    const act = btn.dataset.act;
    btn.classList.add('pressed');
    addHeld(act);
  }

  function releaseBtn(btn: HTMLElement) {
    const act = btn.dataset.act;
    btn.classList.remove('pressed');
    removeHeld(act);
    const set = touchIds.get(act);
    if (set) set.clear();
  }

  function releaseAll() {
    for (const act of Array.from(touchActions)) removeHeld(act);
    touchActions.clear();
    root.querySelectorAll('.wt-btn.pressed').forEach((el) => el.classList.remove('pressed'));
    for (const set of touchIds.values()) set.clear();
  }

  function setEnabled(on: boolean) {
    enabled = !!on;
    try { localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off'); } catch {}
    if (!enabled) releaseAll();
    sync();
  }

  root.querySelectorAll('.wt-btn[data-act]').forEach((btn: HTMLElement) => {
    const act = btn.dataset.act;
    const ids = new Set<number>();
    touchIds.set(act, ids);

    btn.addEventListener('touchstart', (ev: TouchEvent) => {
      if (ev.cancelable) ev.preventDefault();
      ev.stopPropagation();
      const wasEmpty = ids.size === 0;
      for (let i = 0; i < ev.changedTouches.length; i++) ids.add(ev.changedTouches[i].identifier);
      diag.touchStart++;
      if (wasEmpty || ids.size > 0) {
        btn.classList.add('pressed');
        addHeld(act);
      }
    }, { passive: false });

    const handleEnd = (ev: TouchEvent) => {
      if (ev.cancelable) ev.preventDefault();
      ev.stopPropagation();
      for (let i = 0; i < ev.changedTouches.length; i++) ids.delete(ev.changedTouches[i].identifier);
      if (ev.type === 'touchcancel') diag.touchCancel++; else diag.touchEnd++;
      if (ids.size === 0) {
        btn.classList.remove('pressed');
        removeHeld(act);
      }
    };
    btn.addEventListener('touchend', handleEnd, { passive: false });
    btn.addEventListener('touchcancel', handleEnd, { passive: false });

    btn.addEventListener('pointerdown', (ev: PointerEvent) => {
      if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
      ev.preventDefault();
      ev.stopPropagation();
      pressBtn(btn);
      const onUp = (ue: PointerEvent) => {
        if (ue.pointerId !== ev.pointerId) return;
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        btn.classList.remove('pressed');
        removeHeld(act);
      };
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });

    btn.addEventListener('contextmenu', (e) => e.preventDefault());
    btn.addEventListener('dragstart', (e) => e.preventDefault());
  });

  // Shift buttons: immediate trigger on touchstart (manual mode only)
  root.querySelectorAll('.wt-shift[data-shift]').forEach((btn: HTMLElement) => {
    const dir = btn.dataset.shift;
    const trigger = () => {
      diag.shifts++;
      sendNativeKey(dir === 'up' ? 'KeyE' : 'KeyQ', dir === 'up' ? 'e' : 'q');
      btn.classList.add('pressed');
      setTimeout(() => { if (!btn.classList.contains('pressed')) return; btn.classList.remove('pressed'); }, 140);
      setTimeout(syncGearButtons, 120);
    };
    btn.addEventListener('touchstart', (ev: TouchEvent) => {
      if (ev.cancelable) ev.preventDefault();
      ev.stopPropagation();
      trigger();
    }, { passive: false });
    const end = (ev: TouchEvent) => {
      if (ev.cancelable) ev.preventDefault();
      ev.stopPropagation();
      btn.classList.remove('pressed');
    };
    btn.addEventListener('touchend', end, { passive: false });
    btn.addEventListener('touchcancel', end, { passive: false });
    btn.addEventListener('pointerdown', (ev: PointerEvent) => {
      if (ev.pointerType !== 'mouse') return;
      ev.preventDefault();
      ev.stopPropagation();
      trigger();
    });
  });

  root.addEventListener('touchmove', (ev: TouchEvent) => {
    if (ev.cancelable) ev.preventDefault();
  }, { passive: false });
  window.addEventListener('touchcancel', () => releaseAll(), { passive: true });

  root.querySelectorAll('#wtTopBar button[data-cmd]').forEach((btn: HTMLElement) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const cmd = btn.dataset.cmd;
      if (cmd !== 'restart') releaseAll();
      if (cmd === 'pause') {
        try { rally.flow.handle({ type: 'command', name: 'pause' }); } catch {}
      } else if (cmd === 'cam') {
        sendNativeKey('KeyC', 'c');
      } else if (cmd === 'reset') {
        sendNativeKey('KeyR', 'r');
      } else if (cmd === 'repair') {
        repairCar();
      } else if (cmd === 'restart') {
        restartStage();
      } else if (cmd === 'gearbox') {
        applySetting('autoGear', !getAutoGear());
      } else if (cmd === 'full') {
        toggleFullscreen();
      }
    });
  });

  pill.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    setEnabled(true);
  });

  function sendNativeKey(code: string, key: string) {
    for (const target of [window, document]) {
      target.dispatchEvent(new KeyboardEvent('keydown', { code, key, bubbles: true, cancelable: true }));
      target.dispatchEvent(new KeyboardEvent('keyup', { code, key, bubbles: true, cancelable: true }));
    }
  }

  // Desktop shortcuts: T or Shift+R restarts the stage immediately; Shift+D cycles damage mode
  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (rally.ui && rally.ui.screen === 'hud') {
      if (e.code === 'KeyT' || (e.code === 'KeyR' && e.shiftKey)) {
        e.preventDefault();
        restartStage();
      }
    }
  }, true);

  window.addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });

  interface R { left: number; right: number; top: number; bottom: number }
  function rectLocal(el: Element | null, origin: DOMRect): R | null {
    if (!el) return null;
    const cs = getComputedStyle(el as HTMLElement);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') < 0.08) return null;
    const r = (el as HTMLElement).getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return null;
    return { left: r.left - origin.left, right: r.right - origin.left, top: r.top - origin.top, bottom: r.bottom - origin.top };
  }
  function overlap(a: R, b: R, pad = 4): boolean {
    return a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;
  }
  function sizeOfCluster(el: HTMLElement): { w: number; h: number } {
    if (el.tagName === 'BUTTON') return { w: el.offsetWidth || 74, h: el.offsetHeight || 56 };
    let w = 0, h = 0;
    let visN = 0;
    for (const b of Array.from(el.children) as HTMLElement[]) {
      if (getComputedStyle(b).display === 'none') continue;
      const bw = b.offsetWidth || 52, bh = b.offsetHeight || 40;
      w += bw;
      h = Math.max(h, bh);
      visN++;
    }
    if (visN > 1) w += (visN - 1) * 6;
    return { w, h };
  }

  function sortedCands(areaW: number, areaH: number, w: number, h: number, preferred: Array<[number, number]>, yMaxFrac = 1): Array<[number, number]> {
    const cands: Array<[number, number]> = preferred.map((p) => [p[0], p[1]]);
    for (let y = 6; y <= Math.max(8, areaH * yMaxFrac - h); y += 8) {
      for (let x = 6; x <= Math.max(8, areaW - w - 6); x += 14) cands.push([x, y]);
    }
    const anchor = preferred[0] || [areaW / 2, areaH / 2];
    const dist = (p: [number, number]) => {
      const dx = p[0] - anchor[0], dy = p[1] - anchor[1];
      return dx * dx + dy * dy;
    };
    cands.sort((a, b) => dist(a) - dist(b));
    return cands;
  }

  function placeInFreeSpace(el: HTMLElement, obstacles: R[], areaW: number, areaH: number, preferred: Array<[number, number]>) {
    const { w, h } = sizeOfCluster(el);
    const cands = sortedCands(areaW, areaH, w, h, preferred);
    for (const [cx, cy] of cands) {
      const clampedX = Math.max(4, Math.min(areaW - w - 4, cx));
      const clampedY = Math.max(4, Math.min(areaH - h - 4, cy));
      const box: R = { left: clampedX, right: clampedX + w, top: clampedY, bottom: clampedY + h };
      if (clampedX < 3 || clampedY < 3 || box.right > areaW - 2 || box.bottom > areaH - 2) continue;
      let ok = true;
      for (const ob of obstacles) {
        if (ob && overlap(box, ob, 4)) { ok = false; break; }
      }
      if (ok) {
        el.style.left = Math.round(clampedX) + 'px';
        el.style.top = Math.round(clampedY) + 'px';
        el.style.width = Math.round(w) + 'px';
        el.style.height = Math.round(h) + 'px';
        return box;
      }
    }
    // Last resort: place at preferred[0] without overlap guarantee
    const [px, py] = preferred[0] || [6, 6];
    el.style.left = Math.round(px) + 'px';
    el.style.top = Math.round(py) + 'px';
    el.style.width = Math.round(w) + 'px';
    el.style.height = Math.round(h) + 'px';
    return { left: px, right: px + w, top: py, bottom: py + h };
  }

  let lastLayoutKey = '';
  function searchRect(obstacles: Array<R | null>, w: number, h: number, areaW: number, areaH: number, preferred: Array<[number, number]>): { box: R; ok: boolean } {
    const cands = sortedCands(areaW, areaH, w, h, preferred);
    for (const [cx, cy] of cands) {
      const lx = Math.max(4, Math.min(areaW - w - 4, cx)), ly = Math.max(4, Math.min(areaH - h - 4, cy));
      if (lx < 3 || ly < 3 || lx + w > areaW - 2 || ly + h > areaH - 2) continue;
      const box: R = { left: lx, right: lx + w, top: ly, bottom: ly + h };
      if (obstacles.every((ob) => !ob || !overlap(box, ob, 3))) return { box, ok: true };
    }
    const [px, py] = preferred[0] || [6, 6];
    const lx = Math.max(4, Math.min(areaW - w - 4, px)), ly = Math.max(4, Math.min(areaH - h - 4, py));
    return { box: { left: lx, right: lx + w, top: ly, bottom: ly + h }, ok: false };
  }

  function layoutTopAndShift(showDriving: boolean) {
    const bar = root.querySelector('#wtTopBar') as HTMLElement;
    const clL = root.querySelector('#wtClusterL') as HTMLElement;
    const clR = root.querySelector('#wtClusterR') as HTMLElement;
    if (!bar || !clL || !clR) return;
    bar.style.display = showDriving ? 'block' : 'none';
    const manual = showDriving && !getAutoGear();
    root.classList.toggle('manual-on', manual);
    syncGearLabelsOnly();

    const origin = root.getBoundingClientRect();
    const areaW = root.clientWidth || window.innerWidth;
    const areaH = root.clientHeight || window.innerHeight;
    const clock = rectLocal(document.querySelector('.z-clock'), origin);
    const dash = rectLocal(document.querySelector('.z-dash'), origin);
    const pnRects: R[] = [];
    document.querySelectorAll('.z-notes .pn').forEach((el) => {
      const r = rectLocal(el, origin);
      if (r && r.right - r.left > 8) pnRects.push(r);
    });
    const ndRects: R[] = [];
    document.querySelectorAll('.z-notes .nd').forEach((el) => {
      const r = rectLocal(el, origin);
      if (r && r.right - r.left > 8) ndRects.push(r);
    });
    const cx = areaW * 0.5, halfNote = Math.min(52, areaW * 0.075);
    const noteBox: R = { left: cx - 46, right: cx + 46, top: 6, bottom: 134 };
    if (pnRects.length) {
      noteBox.left = Math.min(noteBox.left, ...pnRects.map((r) => r.left));
      noteBox.right = Math.max(noteBox.right, ...pnRects.map((r) => r.right));
      noteBox.bottom = Math.max(noteBox.bottom, ...pnRects.map((r) => r.bottom));
    }
    if (ndRects.length) noteBox.bottom = Math.max(noteBox.bottom, ...ndRects.map((r) => r.bottom) + 2);

    const hintEl = document.getElementById('wtPortraitHint');
    const hintR = hintEl && hintEl.classList.contains('show') ? rectLocal(hintEl, origin) : null;
    const stripBox = rectLocal(document.querySelector('.z-strip'), origin);
    const lL = rectLocal(document.getElementById('wtLeft'), origin);
    const rL = rectLocal(document.getElementById('wtRight'), origin);
    const hL = rectLocal(document.getElementById('wtHand'), origin);
    const gL = rectLocal(document.getElementById('wtGas'), origin);
    const bL = rectLocal(document.getElementById('wtBrake'), origin);
    const fixedObs: Array<R | null> = [clock, noteBox, dash, stripBox, hintR, lL, rL, hL, gL, bL];

    const kidsHud = document.getElementById('wrKidsHud');
    const kidsHudOn = !!(kidsHud && kidsHud.classList.contains('on'));
    const key = JSON.stringify([areaW, areaH, showDriving, manual, kidsHudOn, origin.left, origin.top, fixedObs, getAutoGear() ? 1 : 0]);
    if (key === lastLayoutKey) return;
    lastLayoutKey = key;

    // 1) Kids HUD first: natural single row (or two widths fallback) avoiding every fixed control
    let kidsBox: R | null = null;
    if (kidsHud) {
      if (kidsHudOn) {
        kidsHud.classList.add('wt-placed');
        kidsHud.style.left = '0px';
        kidsHud.style.top = '0px';
        kidsHud.style.right = 'auto';
        kidsHud.style.maxWidth = 'none';
        kidsHud.style.width = 'max-content';
        const naturalW = kidsHud.offsetWidth || 340;
        const preferredY = Math.round(areaH - (kidsHud.offsetHeight || 40) - 8);
        const tries = [Math.min(naturalW, areaW - 20), Math.min(250, areaW - 20)];
        let placed: { box: R; ok: boolean } | null = null;
        for (const wTry of tries) {
          kidsHud.style.width = Math.round(wTry) + 'px';
          const kw = kidsHud.offsetWidth || wTry, kh = kidsHud.offsetHeight || 40;
          const res = searchRect(fixedObs, kw, kh, areaW, areaH, [
            [Math.round((areaW - kw) / 2), preferredY],
            [Math.round((areaW - kw) / 2), Math.round(noteBox.bottom + 8)],
          ]);
          placed = { box: { ...res.box }, ok: res.ok };
          if (res.ok) break;
        }
        const fb = placed!.box;
        kidsHud.style.left = Math.round(origin.left + fb.left) + 'px';
        kidsHud.style.top = Math.round(origin.top + fb.top) + 'px';
        kidsHud.style.width = Math.round(fb.right - fb.left) + 'px';
        kidsBox = fb;
      } else if (kidsHud.classList.contains('wt-placed')) {
        kidsHud.classList.remove('wt-placed');
        kidsHud.style.left = '';
        kidsHud.style.top = '';
        kidsHud.style.width = '';
        kidsHud.style.maxWidth = '';
      }
    }

    if (!showDriving) return;
    const cW = clock || { left: 48, right: 190, top: 14, bottom: 96 };
    const dashTop = dash ? dash.top : areaH;
    const prefL: Array<[number, number]> = [
      [cW.right + 8, safeTopVal()],
      [Math.max(6, noteBox.left - sizeOfCluster(clL).w - 8), safeTopVal()],
      [cW.left, cW.bottom + 6],
      [cW.right + 8, Math.min(dashTop + 4, safeTopVal() + 52)],
    ];
    const boxL = placeInFreeSpace(clL, [cW, noteBox, dash, stripBox, hintR, kidsBox].filter(Boolean) as R[], areaW, areaH, prefL);
    const prefR: Array<[number, number]> = [
      [Math.max(noteBox.right + 8, areaW - sizeOfCluster(clR).w - 8), safeTopVal()],
      [noteBox.right + 8, safeTopVal()],
      [boxL.right + 8, safeTopVal()],
      [Math.max(6, areaW - sizeOfCluster(clR).w - 8), dash ? dash.top - sizeOfCluster(clR).h - 8 : safeTopVal()],
    ];
    const boxR = placeInFreeSpace(clR, [cW, noteBox, boxL, dash, stripBox, hintR, kidsBox].filter(Boolean) as R[], areaW, areaH, prefR);

    const shUp = document.getElementById('wtShiftUp') as HTMLElement;
    const shDn = document.getElementById('wtShiftDown') as HTMLElement;
    const dashBox = dash || { left: areaW - 180, right: areaW, top: 98, bottom: 190 };
    const gBox = gL || { left: areaW - 120, right: areaW - 10, top: areaH - 120, bottom: areaH - 10 };
    const bBox = bL || { left: areaW - 230, right: areaW - 130, top: areaH - 110, bottom: areaH - 20 };
    const stripOb = stripBox || { left: -999, right: -990, top: 0, bottom: 0 };
    if (manual) {
      const wS = shUp.offsetWidth || 74, hS = shUp.offsetHeight || 56;
      const shObs = [dashBox, cW, noteBox, gBox, bBox, boxL, boxR, kidsBox, stripOb].filter(Boolean) as R[];
      placeInFreeSpace(shUp, shObs, areaW, areaH, [
        [gBox.right - wS, Math.max(dashBox.bottom + 6, gBox.top - hS - 10)],
        [gBox.right - wS, gBox.top - hS - 10],
      ]);
      placeInFreeSpace(shDn, [...shObs, { left: shUp.offsetLeft, right: shUp.offsetLeft + shUp.offsetWidth, top: shUp.offsetTop, bottom: shUp.offsetTop + shUp.offsetHeight }], areaW, areaH, [
        [bBox.left + (bBox.right - bBox.left - wS) / 2, Math.max(dashBox.bottom + 6, bBox.top - hS - 10)],
        [bBox.left, bBox.top - hS - 10],
      ]);
    }
  }

  function safeTopVal(): number { return 8; }

  function syncGearLabelsOnly() {
    const gearEl = document.querySelector('.z-dash .gear');
    const gearTxt = gearEl ? gearEl.textContent.trim() : '';
    const txt = gearTxt ? 'G' + gearTxt : 'GANG';
    root.querySelectorAll('.wt-shift small').forEach((el) => { if (el.textContent !== txt) el.textContent = txt; });
  }

  function sync() {
    const screen = rally.ui ? rally.ui.screen : '';
    const showDriving = enabled && isDrivingInputActive();
    root.classList.toggle('on', showDriving);
    document.body.classList.toggle('wr-touch-on', showDriving);
    document.body.classList.toggle('portrait', window.innerHeight > window.innerWidth);
    root.classList.toggle('portrait', window.innerHeight > window.innerWidth);

    // Push steering buttons clear of the left road-strip gauge if present
    const stripElDyn = document.querySelector('.z-strip');
    if (stripElDyn) {
      const r = stripElDyn.getBoundingClientRect();
      const rootL = root.getBoundingClientRect().left;
      const minLeft = Math.round((r.width > 4 ? r.right - rootL : 60) + 12);
      const baseMin = window.innerHeight > window.innerWidth ? 24 : 78;
      root.style.setProperty('--lstart', Math.max(baseMin, minLeft) + 'px');
    }

    // Anchor touch overlay to the visual viewport so mobile browser address bars never cut off buttons
    if (window.visualViewport) {
      const vv = window.visualViewport;
      root.style.left = vv.offsetLeft + 'px';
      root.style.top = vv.offsetTop + 'px';
      root.style.width = vv.width + 'px';
      root.style.height = vv.height + 'px';
      root.style.right = 'auto';
      root.style.bottom = 'auto';
    }

    const hint = root.querySelector('#wtPortraitHint');
    if (hint) hint.classList.toggle('show', showDriving && window.innerHeight > window.innerWidth && !portraitHintDismissed);

    pill.classList.toggle('on', !enabled && !!isTouchDevice() && (screen === 'hud' || screen === 'title' || screen === 'menu'));
    if (!showDriving && touchActions.size > 0) releaseAll();
    if (showDriving && touchActions.size > 0 && rally.input && rally.input.held) {
      for (const act of touchActions) rally.input.held.add(act);
    }
    layoutTopAndShift(showDriving);
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => { lastLayoutKey = ''; sync(); });
    window.visualViewport.addEventListener('scroll', () => { lastLayoutKey = ''; sync(); });
  }
  window.addEventListener('resize', () => { lastLayoutKey = ''; sync(); });

  // Direct analog touch steering: fast response (~0.08s) instead of keyboard wheel ramp (~0.45s)
  let curSteer = 0;
  const inputMgr = rally.input;
  if (inputMgr && typeof inputMgr.update === 'function' && !inputMgr.__wrTouchSteerWrapped) {
    const origInputUpdate = inputMgr.update.bind(inputMgr);
    inputMgr.update = function (dt: number, spd: number) {
      const out = origInputUpdate(dt, spd);
      try {
        const screen = rally.ui && rally.ui.screen;
        if (enabled && screen === 'hud' && inputMgr.mode === 'drive' && dt > 0) {
          const leftOn = touchActions.has('left');
          const rightOn = touchActions.has('right');
          const dir = (rightOn ? 1 : 0) - (leftOn ? 1 : 0);
          const spdMs = Math.max(0, Number(spd) || (rally.g && rally.g.actor && rally.g.actor.v ? rally.g.actor.v.speed : 0) || 0);
          const spdKmh = spdMs * 3.6;
          const maxLock = 1 / (1 + Math.max(0, spdKmh - 35) * 0.0065);
          const target = dir * maxLock;
          const rate = dir === 0 ? 18 : (Math.abs(curSteer) < 0.2 && dir !== 0 ? 22 : 13);
          const step = rate * Math.min(0.05, dt);
          if (curSteer < target) curSteer = Math.min(target, curSteer + step);
          else if (curSteer > target) curSteer = Math.max(target, curSteer - step);
          else curSteer = 0;
          if (dir !== 0 || Math.abs(curSteer) > 0.004) {
            out.steer = curSteer;
            out.analog = true;
          } else {
            curSteer = 0;
          }
        } else {
          curSteer = 0;
        }
      } catch {}
      return out;
    };
    inputMgr.__wrTouchSteerWrapped = true;
  }

  setInterval(() => { sync(); }, 150);
  sync();

  const api = {
    enable: () => setEnabled(true),
    disable: () => setEnabled(false),
    isEnabled: () => enabled,
    releaseAll,
    sync: () => { lastLayoutKey = ''; sync(); },
    restartStage,
    repairCar,
    setAutoGear: (auto: boolean) => applySetting('autoGear', !!auto),
    setDamageMode: (mode: string) => applySetting('damage', mode),
    diag: () => ({ ...diag, manual: !getAutoGear() }),
  };
  (window as any).__wrTouch = api;
  return api;
}
