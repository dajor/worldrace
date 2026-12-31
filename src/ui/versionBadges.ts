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

  const api = {
    version: versionData.version,
    data: versionData,
  };
  (window as any).__wrVersion = api;
  return api;
}
