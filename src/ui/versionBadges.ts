// @ts-nocheck
import versionData from '../data/version.json';

export function installVersionBadges(rally: any): any {
  const addButtons = () => {
    const mcBox = document.querySelector('#wrModeChooser .mc-box');
    if (mcBox && !document.getElementById('mcVersionBtn')) {
      const b = document.createElement('button');
      b.type = 'button';
      b.id = 'mcVersionBtn';
      b.textContent = `v${versionData.version} · Versionshistorie`;
      b.style.cssText = 'display:block;margin:18px auto 0;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(16,20,24,.8);color:#d7e0e5;font:600 12px system-ui,sans-serif;cursor:pointer;touch-action:manipulation';
      b.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        try { rally.credits.open(true); } catch (e) { console.error('Open credits failed:', e); }
      });
      mcBox.appendChild(b);
    }
    const kmBtns = document.getElementById('kmFootBtns') || document.querySelector('#wrKidsMenu .km-top-btns');
    if (kmBtns && !document.getElementById('kmVersionBtn')) {
      const b = document.createElement('button');
      b.type = 'button';
      b.id = 'kmVersionBtn';
      b.className = 'km-toggle';
      b.textContent = `v${versionData.version} · History`;
      b.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        try { rally.credits.open(true); } catch (e) { console.error('Open credits failed:', e); }
      });
      kmBtns.appendChild(b);
    }
  };

  setInterval(addButtons, 500);
  addButtons();

  // Live version check: never let an open tab silently play an old version
  let banner: HTMLElement | null = null;
  let reloadTimer: any = null;
  let laterDismissedFor: string | null = null;

  function showUpdateBanner(liveVer: string) {
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'wrUpdateBanner';
      banner.style.cssText = 'position:fixed;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:146;max-width:calc(100vw - 20px);background:#16283a;border:2px solid #f2c230;color:#fff;border-radius:14px;padding:10px 14px;font:600 13px system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center';
      banner.innerHTML = '<span id="wrUpdText"></span><button type="button" id="wrUpdNow" style="background:#f2c230;color:#14181a;border:none;border-radius:9px;padding:9px 14px;min-height:40px;font:800 13px system-ui,sans-serif;cursor:pointer;touch-action:manipulation">Jetzt aktualisieren</button><button type="button" id="wrUpdLater" style="background:transparent;color:#c7d3dd;border:1px solid rgba(255,255,255,.3);border-radius:9px;padding:9px 12px;min-height:40px;font:600 12px system-ui,sans-serif;cursor:pointer;touch-action:manipulation">Später</button>';
      document.body.appendChild(banner);
      banner.querySelector('#wrUpdNow')!.addEventListener('click', () => location.reload());
      banner.querySelector('#wrUpdLater')!.addEventListener('click', () => {
        laterDismissedFor = (banner!.dataset.liveVer || '');
        clearTimeout(reloadTimer);
        banner!.style.display = 'none';
      });
    }
    banner.dataset.liveVer = liveVer;
    banner.querySelector('#wrUpdText')!.textContent = `Neue Version v${liveVer} ist live – dein offener Tab hat noch v${versionData.version}.`;
    banner.style.display = 'flex';
  }

  async function checkLiveVersion() {
    try {
      const hp = new URLSearchParams(location.hash.slice(1));
      if (hp.has('fresh')) return;
      const r = await fetch('/api/version', { cache: 'no-store' });
      if (!r.ok) return;
      const d = await r.json();
      const liveVer = d && d.version;
      if (!liveVer || liveVer === versionData.version) return;
      showUpdateBanner(liveVer);
      const scr = rally.ui ? rally.ui.screen : '';
      const focusedInput = document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA');
      clearTimeout(reloadTimer);
      if (!(window as any).__wrDisableAutoReload && laterDismissedFor !== liveVer && (scr === 'title' || scr === 'menu') && !focusedInput) {
        reloadTimer = setTimeout(() => {
          const scrNow = rally.ui ? rally.ui.screen : '';
          const focusNow = document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA');
          if (scrNow !== 'hud' && scrNow !== 'pause' && !focusNow) location.reload();
          else reloadTimer = null;
        }, 6000);
      }
    } catch {}
  }

  setTimeout(checkLiveVersion, 5000);
  setInterval(checkLiveVersion, 60000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') setTimeout(checkLiveVersion, 800);
  });

  const api = {
    version: versionData.version,
    data: versionData,
  };
  (window as any).__wrVersion = api;
  return api;
}
