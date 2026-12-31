// @ts-nocheck
import { startRegistration, startAuthentication, browserSupportsWebAuthn } from '@simplewebauthn/browser';

const TOKEN_KEY = 'wr.session';
const USER_KEY = 'wr.user';
const NICK_KEY = 'wr.nickname';

const COURSE_LABELS: Record<string, string> = {
  bavaria: 'Bavarian Alps (Bayern)',
  srilanka: 'Colombo – Galle (Sri Lanka)',
  kaarnajoki: 'Kaarnajoki',
  sarvaz: 'Col de Sarvaz',
};

function courseLabel(id: string) {
  return COURSE_LABELS[id] || id;
}

function fmtTime(sec: number): string {
  if (!Number.isFinite(sec)) return '–';
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const rem = (s - m * 60).toFixed(3).padStart(6, '0');
  return `${m}:${rem}`;
}

function fmtClockH(sec: number): string {
  const h = sec / 3600;
  return h >= 1 ? `${h.toFixed(1)} h` : `${Math.round(sec / 60)} min`;
}

function esc(s: any): string {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function installCloudSocial(rally: any): any {
  let token: string | null = null;
  let user: any | null = null;
  try {
    token = localStorage.getItem(TOKEN_KEY);
    user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  } catch {}

  let guestPromise: Promise<string> | null = null;
  let modalMode: string | null = null;
  let boardTab = 'board';
  let boardState = { course: 'srilanka', reverse: '0' };
  const lastSubmitByKey = new Map<string, number>();

  const css = `
#wrSocialBar{position:fixed;left:12px;top:16px;z-index:34;display:none;flex-direction:column;gap:6px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:rgba(14,18,22,.9);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:7px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 8px 28px rgba(0,0,0,.32)}
#wrSocialBar.on{display:flex}
.wr-start-row{display:flex;gap:6px}
.wr-start{flex:1;background:#f2c230;color:#14181a;border:none;border-radius:9px;padding:11px 16px;font:800 15px/1.2 system-ui,sans-serif;cursor:pointer;touch-action:manipulation;white-space:nowrap}
.wr-start:active{background:#ffd64a;transform:scale(.98)}
.wr-full{background:rgba(255,255,255,.12);color:#f2f0ea;border:1px solid rgba(255,255,255,.22);border-radius:9px;padding:0 12px;font:700 13px system-ui,sans-serif;cursor:pointer;touch-action:manipulation;white-space:nowrap}
.wr-sub-row{display:grid;grid-template-columns:repeat(3,minmax(78px,1fr));gap:6px}
.wr-pill{padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#f2f0ea;font:600 12px/1.2 system-ui,sans-serif;cursor:pointer;white-space:nowrap;text-align:center;touch-action:manipulation}
.wr-pill:hover{border-color:#f2c230;color:#f2c230}
.wr-pill .wr-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#f2c230;margin-right:5px;vertical-align:1px}
body.wr-touch-ui .rlyBtn{position:fixed!important;top:max(10px,env(safe-area-inset-top))!important;right:max(10px,env(safe-area-inset-right))!important;bottom:auto!important;transform:none!important;font-size:12px!important;padding:8px 11px!important;z-index:33!important;min-height:44px!important}
body.wr-touch-on .rlyBtn,body.wr-overlay-open .rlyBtn,body.wr-touch-on .rlyFull,body.wr-overlay-open .rlyFull{display:none!important}
@media (pointer:coarse){.rlyBtn{min-height:44px!important;padding:10px 16px!important}.rlyFull{min-height:44px}}
body.wr-touch-ui .rlyBtn kbd{display:none}
#wrModalRoot{position:fixed;inset:0;height:var(--wr-vh,100dvh);z-index:148;display:none;align-items:center;justify-content:center;background:rgba(6,9,12,.84);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f2f0ea;padding:14px;overflow:hidden}
#wrModalRoot.on{display:flex}
.wr-card{width:100%;max-width:640px;max-height:calc(var(--wr-vh,100dvh) - 28px);background:#12171c;border:1px solid rgba(255,255,255,.16);border-radius:16px;box-shadow:0 24px 80px rgba(0,0,0,.55);display:flex;flex-direction:column;overflow:hidden}
@media (pointer:coarse){#wrModalRoot{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:rgba(6,9,12,.88)}}
.wr-card.wide{max-width:860px}
.wr-head{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid rgba(255,255,255,.12)}
.wr-head h2{margin:0;font:700 20px/1.2 system-ui,sans-serif;color:#f2f0ea}
.wr-close{background:rgba(255,255,255,.08);color:#f2f0ea;border:none;border-radius:8px;width:34px;height:34px;font-size:20px;cursor:pointer}
.wr-body{padding:18px 22px 24px;overflow:auto;font-size:14px;line-height:1.5}
.wr-sec{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:15px 16px;margin-bottom:14px}
.wr-sec h3{margin:0 0 8px;font-size:14px;color:#f2c230;font-weight:700}
.wr-sec p.wr-hint{margin:6px 0 0;color:#9aa6ad;font-size:12px;line-height:1.55}
.wr-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center}
.wr-in{background:#0b0f13;border:1px solid rgba(255,255,255,.2);color:#f2f0ea;border-radius:8px;padding:10px 12px;font-size:14px;min-width:0;flex:1;outline:none}
.wr-in:focus{border-color:#f2c230}
.wr-btn{background:rgba(255,255,255,.09);color:#f2f0ea;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:10px 14px;font:600 13px system-ui,sans-serif;cursor:pointer}
.wr-btn:hover{border-color:#f2c230}
.wr-btn.pri{background:#f2c230;color:#14181a;border-color:#f2c230;font-weight:700}
.wr-btn.pri:hover{background:#ffd54a}
.wr-btn:disabled{opacity:.5;cursor:wait}
.wr-tabs{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap}
.wr-tabs button{padding:8px 14px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:transparent;color:#f2f0ea;font:600 13px system-ui,sans-serif;cursor:pointer}
.wr-tabs button.act{background:#f2c230;color:#14181a;border-color:#f2c230}
.wr-sel{background:#0b0f13;color:#f2f0ea;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:9px 10px;font-size:13px}
.wr-msg{min-height:20px;margin-bottom:10px;font-size:13px}
.wr-msg.err{color:#ff9d8f}
.wr-msg.ok{color:#9ce2a8}
.wr-table{width:100%;border-collapse:collapse;font-size:13px}
.wr-table th{text-align:left;color:#9aa6ad;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.4px;padding:8px 6px;border-bottom:1px solid rgba(255,255,255,.14)}
.wr-table td{padding:9px 6px;border-bottom:1px solid rgba(255,255,255,.07);vertical-align:middle}
.wr-table tr.me td{background:rgba(242,194,48,.1)}
.wr-rk{font-weight:800;color:#f2c230}
.wr-badge{display:inline-block;padding:2px 7px;border-radius:5px;background:rgba(242,194,48,.18);color:#f2c230;font-size:11px;font-weight:700}
.wr-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:14px}
.wr-stat{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:12px}
.wr-stat b{display:block;font-size:22px;color:#f2c230;margin-bottom:3px}
.wr-stat span{font-size:11px;color:#9aa6ad;text-transform:uppercase;letter-spacing:.5px}
.wr-save{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.08);flex-wrap:wrap}
.wr-save small{color:#9aa6ad;display:block;font-size:11px}
@media(max-width:600px){.wr-in{min-width:100%}.wr-body{padding:14px}}
@media (pointer:coarse){
  #wrSocialBar{grid-template-columns:minmax(0,1fr) minmax(0,1fr);width:max-content;max-width:calc(100vw - 24px);min-width:290px}
  #wrSocialBar.on{display:grid}
  #wrSocialBar .wr-start-row,#wrSocialBar .wr-sub-row{grid-column:1 / -1}
  #wrSocialBar .wr-start{min-height:48px;padding:10px 12px;font-size:15px}
  #wrSocialBar .wr-full{min-height:48px;padding:0 12px}
  #wrSocialBar .wr-pill{min-height:44px;display:flex;align-items:center;justify-content:center;padding:7px 8px;white-space:normal;line-height:1.15;font-size:12px;box-sizing:border-box}
  #wrSocialBar .wr-sub-row{grid-template-columns:repeat(3,minmax(0,1fr))}
}
`;
  const styleEl = document.createElement('style');
  styleEl.id = 'wrSocialCss';
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  const bar = document.createElement('div');
  bar.id = 'wrSocialBar';
  bar.innerHTML = `
    <div class="wr-start-row" id="wrStartRow">
      <button type="button" class="wr-start" id="wrBtnStart">▶ Spiel starten</button>
      <button type="button" class="wr-full" id="wrBtnFull" title="Vollbildmodus">Vollbild</button>
    </div>
    <div class="wr-sub-row">
      <button type="button" class="wr-pill" id="wrBtnAccount">Konto</button>
      <button type="button" class="wr-pill" id="wrBtnBoard" title="Bestenliste und Statistiken">Bestenliste</button>
      <button type="button" class="wr-pill" id="wrBtnTouch" title="Touch-Steuerung ein-/ausschalten">Touch</button>
    </div>
    <button type="button" class="wr-pill" id="wrBtnModeSwitch" style="width:100%;background:rgba(242,194,48,.14);border-color:rgba(242,194,48,.4);color:#f2c230">Kids-Modus wählen</button>`;
  document.body.appendChild(bar);

  const modal = document.createElement('div');
  modal.id = 'wrModalRoot';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `
    <div class="wr-card" id="wrModalCard">
      <div class="wr-head"><h2 id="wrModalTitle">Konto</h2><button type="button" class="wr-close" id="wrModalClose" aria-label="Schließen">×</button></div>
      <div class="wr-body" id="wrModalBody"></div>
    </div>`;
  document.body.appendChild(modal);

  const modalBody = modal.querySelector('#wrModalBody');
  const modalTitle = modal.querySelector('#wrModalTitle');
  const modalCard = modal.querySelector('#wrModalCard');

  async function api(path: string, { method = 'GET', body, authToken }: { method?: string; body?: any; authToken?: string } = {}) {
    const headers: Record<string, string> = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const tk = authToken !== undefined ? authToken : token;
    if (tk) headers['Authorization'] = `Bearer ${tk}`;
    const res = await fetch(path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
    const text = await res.text();
    let data: any = {};
    try { data = JSON.parse(text); } catch { data = { error: text.slice(0, 200) }; }
    if (!res.ok) {
      const err: any = new Error(data.error || `Fehler ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function saveSession(tk: string | null, u: any) {
    token = tk;
    user = u;
    try {
      if (tk) localStorage.setItem(TOKEN_KEY, tk); else localStorage.removeItem(TOKEN_KEY);
      if (u) localStorage.setItem(USER_KEY, JSON.stringify(u)); else localStorage.removeItem(USER_KEY);
    } catch {}
    updateBar();
  }

  async function ensureSession(): Promise<string> {
    if (token) {
      try {
        const d = await api('/api/me');
        saveSession(d.token || token, d.user);
        return token!;
      } catch (e: any) {
        if (e.status === 401) saveSession(null, null);
        else return token;
      }
    }
    if (!guestPromise) {
      let nick = '';
      try { nick = localStorage.getItem(NICK_KEY) || ''; } catch {}
      guestPromise = api('/api/auth/guest', { method: 'POST', body: { nickname: nick || undefined } })
        .then((d) => {
          saveSession(d.token, d.user);
          return d.token as string;
        })
        .finally(() => { guestPromise = null; });
    }
    return guestPromise;
  }

  async function loginPassword(username: string, password: string, register = false) {
    const d = await api(`/api/auth/password/${register ? 'register' : 'login'}`, { method: 'POST', body: { username, password } });
    saveSession(d.token, d.user);
    return d;
  }

  async function loginGuest(nickname?: string) {
    const d = await api('/api/auth/guest', { method: 'POST', body: { nickname } });
    saveSession(d.token, d.user);
    return d;
  }

  async function passkeyRegister(username: string, displayName?: string) {
    if (!browserSupportsWebAuthn()) throw new Error('Dieser Browser unterstützt keine Passkeys.');
    const { key, options } = await api('/api/auth/passkey/register/options', { method: 'POST', body: { username, displayName } });
    const response = await startRegistration({ optionsJSON: options });
    const d = await api('/api/auth/passkey/register/verify', { method: 'POST', body: { key, response } });
    saveSession(d.token, d.user);
    return d;
  }

  async function passkeyLogin(username?: string) {
    if (!browserSupportsWebAuthn()) throw new Error('Dieser Browser unterstützt keine Passkeys.');
    const { key, options } = await api('/api/auth/passkey/login/options', { method: 'POST', body: { username: username || '' } });
    const response = await startAuthentication({ optionsJSON: options });
    const d = await api('/api/auth/passkey/login/verify', { method: 'POST', body: { key, response } });
    saveSession(d.token, d.user);
    return d;
  }

  function setMsg(text: string, kind: 'ok' | 'err' = 'ok') {
    const el = modalBody.querySelector('#wrModalMsg');
    if (el) {
      el.textContent = text || '';
      el.className = `wr-msg ${kind}`;
    }
  }

  function updateBar() {
    const touchUi = (navigator.maxTouchPoints > 0) || (window.__wrTouch && window.__wrTouch.isEnabled());
    document.body.classList.toggle('wr-touch-ui', !!touchUi);
    const btn = bar.querySelector('#wrBtnAccount') as HTMLElement;
    if (btn) {
      btn.innerHTML = (user && !user.isGuest) ? `<span class="wr-dot"></span>Konto` : (user ? `Gast` : 'Login');
      btn.title = user ? `Angemeldet als ${user.displayName} – Konto &amp; Spielstände` : 'Anmelden oder registrieren';
    }
    const tb = bar.querySelector('#wrBtnTouch') as HTMLElement;
    const t = (window as any).__wrTouch;
    if (tb && t) tb.textContent = t.isEnabled() ? 'Touch: an' : 'Touch: aus';
    const st = bar.querySelector('#wrBtnStart') as HTMLElement;
    const sr = bar.querySelector('#wrStartRow') as HTMLElement;
    if (st && sr) {
      const scr = rally.ui ? rally.ui.screen : '';
      sr.style.display = (scr === 'title' || scr === 'pause') ? 'flex' : 'none';
      st.textContent = scr === 'pause' ? '▶ Weiter' : '▶ Spiel starten';
    }
    const ms = bar.querySelector('#wrBtnModeSwitch') as HTMLElement;
    if (ms) {
      const kidsOn = window.__wrKids && window.__wrKids.isActive();
      ms.textContent = kidsOn ? 'Wechsel zu: World Race (normal)' : 'Kids-Modus wählen';
    }
  }

  bar.querySelector('#wrBtnAccount').addEventListener('click', () => openAccount());
  bar.querySelector('#wrBtnBoard').addEventListener('click', () => openLeaderboard('board'));
  bar.querySelector('#wrBtnTouch').addEventListener('click', () => {
    const t = (window as any).__wrTouch;
    if (t) { t.isEnabled() ? t.disable() : t.enable(); updateBar(); }
  });
  bar.querySelector('#wrBtnStart').addEventListener('click', async (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const scr = rally.ui ? rally.ui.screen : '';
    if (scr === 'pause') {
      const r = document.querySelector('[data-id="resume"]') as HTMLElement;
      if (r) r.click();
    } else {
      try { await rally.page('menu'); } catch (e) { try { rally.flow.go('menu'); } catch {} }
    }
  });
  bar.querySelector('#wrBtnFull').addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    toggleFullscreen();
  });

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        const el = document.documentElement;
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (!req) throw new Error('unsupported');
        await req.call(el, { navigationUI: 'hide' });
        try {
          if (screen.orientation && screen.orientation.lock && window.innerWidth < window.innerHeight) await screen.orientation.lock('landscape');
        } catch {}
      }
      setTimeout(() => window.dispatchEvent(new Event('resize')), 250);
    } catch (e) {
      openFullscreenTip();
    }
  }

  function openFullscreenTip() {
    if (rally.ui.screen === 'hud') { try { rally.flow.handle({ type: 'command', name: 'pause' }); } catch {} }
    modalMode = 'tip';
    modalTitle.textContent = 'Vollbild auf iPhone & iPad';
    modalCard.classList.remove('wide');
    modalBody.innerHTML = `
      <div class="wr-sec">
        <h3>1. Echtes Vollbild über das Home-Bildschirm-Symbol (empfohlen auf iPhone)</h3>
        <p>Apple erlaubt Webseiten im normalen Safari-Tab kein echtes Vollbild per Knopfdruck. So geht es auf dem iPhone trotzdem komplett ohne Adress- und Lesezeichenleiste:</p>
        <ol style="padding-left:20px;line-height:1.75">
          <li>In Safari auf das <strong>Teilen-Symbol</strong> tippen (Viereck mit Pfeil nach oben).</li>
          <li><strong>„Zum Home-Bildschirm“</strong> / <strong>„Add to Home Screen“</strong> wählen und auf <strong>„Hinzufügen“</strong> tippen.</li>
          <li>Das Spiel über das neue <strong>World Race</strong>-Symbol auf dem Home-Bildschirm öffnen – es läuft dann wie eine App im Vollbild.</li>
        </ol>
      </div>
      <div class="wr-sec">
        <h3>2. Direkt im geöffneten Safari-Tab</h3>
        <p>Tippe links in der Adressleiste auf das Seitenmenü-Symbol (<strong>≡ / aA</strong>) und wähle <strong>„Symbolleisten ausblenden“</strong> („Hide Toolbars“). Für große Lenk- und GAS-Knöpfe das Gerät <strong>quer halten</strong>.</p>
      </div>
      <div class="wr-row"><button type="button" class="wr-btn pri" id="wrTipOk" style="width:100%;padding:14px">Alles klar</button></div>`;
    modal.classList.add('on');
    modalBody.querySelector('#wrTipOk').addEventListener('click', closeModal);
  }


  function closeModal() {
    modalMode = null;
    modal.classList.remove('on');
  }

  modal.querySelector('#wrModalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (ev) => { if (ev.target === modal) closeModal(); });
  window.addEventListener('keydown', (ev) => {
    if (modalMode && ev.code === 'Escape') {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      closeModal();
    }
  }, true);

  async function renderAccount() {
    modalMode = 'account';
    modalTitle.textContent = 'Konto, Passkey & Cloud-Spielstände';
    modalCard.classList.remove('wide');
    modalBody.innerHTML = '<div class="wr-msg">Lade Konto-Daten …</div>';

    let myStats: any = null;
    let saves: any[] = [];
    if (token) {
      try {
        const [st, sv] = await Promise.all([api('/api/me/stats'), api('/api/saves')]);
        myStats = st.stats;
        saves = sv.saves || [];
      } catch (e) {
        // Session expired or offline: drop silently for guest view
      }
    }

    const spec = rally.state && rally.state().spec;
    const canSaveNow = !!(spec && rally.g && rally.g.actor && rally.ui.screen === 'pause');
    const hasActor = !!(spec && rally.g && rally.g.actor);
    const sPos = hasActor ? Math.round(rally.g.actor.s * 10) / 10 : 0;
    const clk = rally.state()?.run?.clock || 0;

    const statusHtml = user
      ? user.isGuest
        ? `<span class="wr-badge">Gastprofil</span> Aktiv als <strong>${esc(user.displayName)}</strong> (${esc(user.username)}). Deine Ergebnisse erscheinen unter diesem Namen.`
        : `<span class="wr-badge">Konto</span> Eingeloggt als <strong>${esc(user.username)}</strong> (${esc(user.displayName)}).`
      : `<strong>Noch nicht angemeldet.</strong> Du kannst sofort ohne Konto spielen; Ergebnisse werden dann automatisch als Gast eingetragen.`;

    const pbList = myStats && myStats.pb && Object.keys(myStats.pb).length
      ? Object.entries(myStats.pb).map(([k, v]) => `<li>${esc(courseLabel(k.split(':')[0]))} (${k.endsWith(':rev') ? 'Zurück' : 'Hin'}): <strong>${fmtTime(Number(v))}</strong></li>`).join('')
      : '<li>Noch keine bestätigten Bestzeiten.</li>';

    modalBody.innerHTML = `
      <div class="wr-msg" id="wrModalMsg"></div>
      <div class="wr-sec">${statusHtml}</div>
      <div class="wr-sec">
        <h3>Passkey (Face ID, Touch ID oder Fingerabdruck)</h3>
        <div class="wr-row"><input class="wr-in" id="wrPkUsername" placeholder="Benutzername" autocomplete="username webauthn" value="${user && !user.isGuest ? esc(user.username) : ''}"></div>
        <div class="wr-row">
          <button type="button" class="wr-btn pri" data-act="pk-login">Mit Passkey einloggen</button>
          <button type="button" class="wr-btn" data-act="pk-register">Neuen Passkey registrieren</button>
        </div>
        <p class="wr-hint">Beim Einloggen darfst du das Benutzername-Feld auch leer lassen – dein Gerät zeigt dir dann deine gespeicherten Passkeys für diese Domain (${esc(location.hostname)}). Für andere Domains (c9n.app vs. danieljordan.de) bitte den jeweiligen Passkey auf dieser Domain anlegen.</p>
      </div>
      <div class="wr-sec">
        <h3>Benutzername &amp; Passwort</h3>
        <div class="wr-row">
          <input class="wr-in" id="wrPwUsername" placeholder="Benutzername (3–24 Zeichen)" autocomplete="username">
          <input class="wr-in" id="wrPwPass" type="password" placeholder="Passwort (mind. 6 Zeichen)" autocomplete="current-password">
        </div>
        <div class="wr-row">
          <button type="button" class="wr-btn pri" data-act="pw-login">Einloggen</button>
          <button type="button" class="wr-btn" data-act="pw-register">Konto registrieren</button>
        </div>
      </div>
      <div class="wr-sec">
        <h3>Gast &amp; Anzeigename</h3>
        <div class="wr-row">
          <input class="wr-in" id="wrDispName" placeholder="Dein Anzeigename in Bestenlisten" value="${user ? esc(user.displayName) : ''}">
          <button type="button" class="wr-btn" data-act="guest-save">${user ? 'Anzeigenamen speichern' : 'Gastprofil mit diesem Namen starten'}</button>
        </div>
      </div>
      <div class="wr-sec">
        <h3>Cloud-Spielstände ${user ? '' : '(für Gast &amp; Konto)'}</h3>
        <div class="wr-row">
          <button type="button" class="wr-btn" data-act="save-now" ${hasActor ? '' : 'disabled'}>Aktuellen Stand in Cloud speichern</button>
          ${!token ? '<button type="button" class="wr-btn" data-act="load-cloud">Meine Cloud-Saves laden</button>' : ''}
        </div>
        <p class="wr-hint">${hasActor ? `Aktuelle Position auf der Strecke: ${Math.round(sPos)} m (während einer Fahrt am besten über „Pause“ speichern).` : 'Starte zuerst eine Strecke, dann kannst du deine Position hier sichern.'}</p>
        <div id="wrSavesList">
          ${saves.length ? saves.map((s) => `
            <div class="wr-save">
              <div><strong>${esc(s.label)}</strong><small>${esc(courseLabel(s.course))} · ${s.reverse ? 'Rückrichtung' : 'Vorwärts'} · Position ${Math.round(s.sPos)} m · ${new Date(s.createdAt).toLocaleString('de-DE')}</small></div>
              <div class="wr-row" style="margin:0">
                <button type="button" class="wr-btn pri" data-load="${esc(s.id)}">Laden</button>
                <button type="button" class="wr-btn" data-delsave="${esc(s.id)}">Löschen</button>
              </div>
            </div>`).join('') : (token ? '<p class="wr-hint">Noch keine Cloud-Spielstände gespeichert.</p>' : '')}
        </div>
      </div>
      ${myStats ? `
      <div class="wr-sec">
        <h3>Meine Statistik (Kurzfassung)</h3>
        <p>Läufe: <strong>${myStats.runs || 0}</strong> · Distanz: <strong>${(myStats.totalKm || 0).toFixed(1)} km</strong> · Fahrzeit: <strong>${fmtClockH(myStats.totalSeconds || 0)}</strong></p>
        <ul style="margin:8px 0 0;padding-left:18px">${pbList}</ul>
      </div>` : ''}
      ${user ? `<div class="wr-row"><button type="button" class="wr-btn" data-act="logout">Abmelden</button></div>` : ''}
    `;

    modalBody.querySelectorAll('[data-act]').forEach((btn: HTMLElement) => {
      btn.addEventListener('click', async () => {
        const act = btn.dataset.act;
        try {
          setMsg('Bitte warten …');
          if (act === 'pw-login' || act === 'pw-register') {
            const u = (modalBody.querySelector('#wrPwUsername') as HTMLInputElement).value;
            const p = (modalBody.querySelector('#wrPwPass') as HTMLInputElement).value;
            const d = await loginPassword(u, p, act === 'pw-register');
            await renderAccount();
            setMsg(`Willkommen, ${d.user.displayName}! Eingeloggt.`, 'ok');
          } else if (act === 'pk-register') {
            const u = (modalBody.querySelector('#wrPkUsername') as HTMLInputElement).value;
            await passkeyRegister(u);
            await renderAccount();
            setMsg('Passkey-Konto erstellt und eingeloggt!', 'ok');
          } else if (act === 'pk-login') {
            const u = (modalBody.querySelector('#wrPkUsername') as HTMLInputElement).value;
            const d = await passkeyLogin(u || undefined);
            await renderAccount();
            setMsg(`Mit Passkey eingeloggt als ${d.user.displayName}!`, 'ok');
          } else if (act === 'guest-save') {
            const name = (modalBody.querySelector('#wrDispName') as HTMLInputElement).value;
            try { localStorage.setItem(NICK_KEY, name); } catch {}
            if (!token) {
              await loginGuest(name || undefined);
            } else {
              const d = await api('/api/me', { method: 'PATCH', body: { displayName: name } });
              saveSession(d.token || token, d.user);
            }
            await renderAccount();
            setMsg('Anzeigename gespeichert.', 'ok');
          } else if (act === 'logout') {
            try { await api('/api/auth/logout', { method: 'POST' }); } catch {}
            saveSession(null, null);
            await renderAccount();
            setMsg('Abgemeldet. Du spielst weiter lokal.', 'ok');
          } else if (act === 'save-now') {
            await ensureSession();
            const sp = rally.state().spec;
            const d = await api('/api/saves', {
              method: 'POST',
              body: {
                course: sp.course,
                reverse: !!sp.reverse,
                condition: sp.condition || 'clear',
                car: sp.car || 'vesper',
                sPos,
                clock: Number(clk.toFixed(2)),
                label: `${courseLabel(sp.course)} @ ${Math.round(sPos)} m`,
              },
            });
            await renderAccount();
            setMsg('Spielstand in der Cloud gespeichert.', 'ok');
          } else if (act === 'load-cloud') {
            await ensureSession();
            await renderAccount();
            setMsg('Cloud-Spielstände geladen.', 'ok');
          }
        } catch (e: any) {
          setMsg(e.message || String(e), 'err');
        }
      });
    });

    modalBody.querySelectorAll('[data-load]').forEach((btn: HTMLElement) => {
      btn.addEventListener('click', async () => {
        const s = saves.find((x) => x.id === btn.dataset.load);
        if (!s) return;
        closeModal();
        try {
          await rally.drive({ course: s.course, reverse: !!s.reverse, condition: s.condition || 'clear', car: s.car || 'vesper', s: s.sPos });
          rally.ui.toast(`Cloud-Stand geladen: ${s.label}`, 3200);
        } catch (e: any) {
          rally.ui.toast(`Laden fehlgeschlagen: ${e.message || e}`, 4000);
        }
      });
    });

    modalBody.querySelectorAll('[data-delsave]').forEach((btn: HTMLElement) => {
      btn.addEventListener('click', async () => {
        try {
          await api('/api/saves/delete', { method: 'POST', body: { id: btn.dataset.delsave } });
          saves = saves.filter((x) => x.id !== btn.dataset.delsave);
          await renderAccount();
          setMsg('Spielstand gelöscht.', 'ok');
        } catch (e: any) {
          setMsg(e.message, 'err');
        }
      });
    });
  }

  function openAccount() {
    if (rally.ui.screen === 'hud') {
      try { rally.flow.handle({ type: 'command', name: 'pause' }); } catch {}
    }
    if (window.__wrTouch) window.__wrTouch.releaseAll();
    modal.classList.add('on');
    renderAccount().catch((e) => setMsg(e.message, 'err'));
  }

  async function fetchBoard(course: string, reverse: string, condition = 'all') {
    const q = new URLSearchParams({ course, condition });
    if (reverse !== 'all') q.set('reverse', reverse);
    return api(`/api/leaderboard?${q.toString()}`);
  }

  async function renderBoardModal(tab = boardTab) {
    boardTab = tab;
    modalMode = 'board';
    modalTitle.textContent = 'Bestenlisten & Statistiken';
    modalCard.classList.add('wide');

    const tabsHtml = `
      <div class="wr-tabs">
        <button type="button" data-tab="board" class="${tab === 'board' ? 'act' : ''}">Bestenliste</button>
        <button type="button" data-tab="global" class="${tab === 'global' ? 'act' : ''}">Statistik</button>
        <button type="button" data-tab="mine" class="${tab === 'mine' ? 'act' : ''}">Meine Statistik</button>
      </div>`;

    modalBody.innerHTML = `${tabsHtml}<div class="wr-msg" id="wrModalMsg">Lade Daten …</div><div id="wrTabContent"></div>`;
    modalBody.querySelectorAll('[data-tab]').forEach((b: HTMLElement) => {
      b.addEventListener('click', () => renderBoardModal(b.dataset.tab));
    });

    const content = modalBody.querySelector('#wrTabContent') as HTMLElement;

    if (tab === 'board') {
      const opts = Object.keys(COURSE_LABELS).map((c) => `<option value="${c}" ${boardState.course === c ? 'selected' : ''}>${esc(courseLabel(c))}</option>`).join('');
      content.innerHTML = `
        <div class="wr-row" style="margin-top:0;margin-bottom:12px">
          <label>Strecke <select class="wr-sel" id="wrCourseSel">${opts}</select></label>
          <label>Richtung <select class="wr-sel" id="wrDirSel">
            <option value="0" ${boardState.reverse === '0' ? 'selected' : ''}>Hin</option>
            <option value="1" ${boardState.reverse === '1' ? 'selected' : ''}>Zurück</option>
            <option value="all" ${boardState.reverse === 'all' ? 'selected' : ''}>Alle</option>
          </select></label>
          <button type="button" class="wr-btn" id="wrBoardRefresh">Aktualisieren</button>
        </div>
        <div id="wrBoardData">Lade …</div>`;
      const load = async () => {
        boardState.course = (content.querySelector('#wrCourseSel') as HTMLSelectElement).value;
        boardState.reverse = (content.querySelector('#wrDirSel') as HTMLSelectElement).value;
        const box = content.querySelector('#wrBoardData') as HTMLElement;
        box.innerHTML = 'Lade …';
        try {
          const d = await fetchBoard(boardState.course, boardState.reverse);
          setMsg(`Beste Zeit pro Fahrer · ${d.totalEntries} eingetragene Fahrer`);
          const rows = (d.entries || []).map((e: any) => `
            <tr class="${user && e.userId === user.id ? 'me' : ''}">
              <td class="wr-rk">#${e.rank}</td>
              <td>${esc(e.name)}${e.guest ? ' <span class="wr-badge" style="background:rgba(255,255,255,.1);color:#9aa6ad">Gast</span>' : ''}</td>
              <td><strong>${fmtTime(e.timeSec)}</strong></td>
              <td>${Math.round(e.topSpeedKmh || 0)} km/h</td>
              <td>${esc(e.car || '')}</td>
              <td>${esc(e.condition || '')} · ${e.reverse ? 'Zurück' : 'Hin'}</td>
            </tr>`).join('');
          box.innerHTML = rows
            ? `<table class="wr-table"><thead><tr><th>#</th><th>Fahrer</th><th>Zeit</th><th>Spitze</th><th>Auto</th><th>Modus</th></tr></thead><tbody>${rows}</tbody></table>`
            : '<p style="color:#9aa6ad;padding:16px 0">Für diese Auswahl gibt es noch keine Einträge. Sei die erste Person auf dieser Strecke!</p>';
        } catch (e: any) {
          setMsg(e.message, 'err');
        }
      };
      content.querySelector('#wrCourseSel').addEventListener('change', load);
      content.querySelector('#wrDirSel').addEventListener('change', load);
      content.querySelector('#wrBoardRefresh').addEventListener('click', load);
      await load();
    } else if (tab === 'global') {
      try {
        const d = await api('/api/stats');
        const g = d.global || { totalRuns: 0, totalUsers: 0, totalKm: 0, totalSeconds: 0, byCourse: {} };
        setMsg('Live-Statistik aller gespeicherten Läufe');
        const courses = Object.keys(g.byCourse || {});
        const topLists = await Promise.all(courses.slice(0, 6).map((c) => fetchBoard(c, 'all').then((r) => ({ c, top: (r.entries || []).slice(0, 3) })).catch(() => ({ c, top: [] }))));
        content.innerHTML = `
          <div class="wr-stats">
            <div class="wr-stat"><b>${g.totalRuns || 0}</b><span>Gefahrene Läufe</span></div>
            <div class="wr-stat"><b>${g.totalUsers || 0}</b><span>Spielerprofile</span></div>
            <div class="wr-stat"><b>${Math.round(g.totalKm || 0)} km</b><span>Gesamtdistanz</span></div>
            <div class="wr-stat"><b>${fmtClockH(g.totalSeconds || 0)}</b><span>Fahrzeit gesamt</span></div>
          </div>
          ${topLists.length ? topLists.map(({ c, top }) => `
            <div class="wr-sec">
              <h3>${esc(courseLabel(c))}</h3>
              ${top.length ? `<ol style="margin:6px 0 0;padding-left:22px">${top.map((e: any) => `<li>${esc(e.name)} – <strong>${fmtTime(e.timeSec)}</strong> (${e.reverse ? 'Zurück' : 'Hin'})</li>`).join('')}</ol>` : '<p class="wr-hint">Noch keine Einträge.</p>'}
            </div>`).join('') : '<p style="color:#9aa6ad">Noch keine Strecken gefahren.</p>'}
        `;
      } catch (e: any) {
        setMsg(e.message, 'err');
      }
    } else {
      try {
        await ensureSession();
        const [st, u] = await Promise.all([api('/api/me/stats'), api('/api/me')]);
        if (u.token) saveSession(u.token, u.user);
        const s = st.stats || {};
        setMsg(`Persönliche Statistik von ${esc(user.displayName)}`);
        const pbs = Object.entries(s.pb || {});
        content.innerHTML = `
          <div class="wr-stats">
            <div class="wr-stat"><b>${s.runs || 0}</b><span>Läufe gesamt</span></div>
            <div class="wr-stat"><b>${(s.totalKm || 0).toFixed(1)} km</b><span>Distanz</span></div>
            <div class="wr-stat"><b>${fmtClockH(s.totalSeconds || 0)}</b><span>Fahrzeit</span></div>
            <div class="wr-stat"><b>${Math.round(s.bestTopSpeedKmh || 0)} km/h</b><span>Top-Speed</span></div>
          </div>
          <div class="wr-sec">
            <h3>Persönliche Bestzeiten</h3>
            ${pbs.length ? `<table class="wr-table"><tbody>${pbs.map(([k, v]) => `<tr><td>${esc(courseLabel(k.split(':')[0]))}</td><td>${k.endsWith(':rev') ? 'Rückrichtung' : 'Vorwärts'}</td><td><strong>${fmtTime(Number(v))}</strong></td></tr>`).join('')}</tbody></table>` : '<p class="wr-hint">Noch keine Läufe eingetragen.</p>'}
          </div>
          <div class="wr-sec">
            <h3>Letzte Läufe</h3>
            ${(s.recent || []).length ? `<table class="wr-table"><tbody>${(s.recent || []).map((r: any) => `<tr><td>${esc(courseLabel(r.course))}</td><td>${fmtTime(r.timeSec)}</td><td>${Math.round(r.topSpeedKmh)} km/h</td><td>${new Date(r.createdAt).toLocaleDateString('de-DE')}</td></tr>`).join('')}</tbody></table>` : '<p class="wr-hint">Beende eine Strecke, dann erscheint dein Lauf hier automatisch.</p>'}
          </div>
        `;
      } catch (e: any) {
        setMsg(e.message, 'err');
      }
    }
  }

  function openLeaderboard(tab = 'board') {
    if (rally.ui.screen === 'hud') {
      try { rally.flow.handle({ type: 'command', name: 'pause' }); } catch {}
    }
    if (window.__wrTouch) window.__wrTouch.releaseAll();
    modal.classList.add('on');
    renderBoardModal(tab).catch((e) => setMsg(e.message, 'err'));
  }

  // Auto-submit finished runs via exact game results hook
  if (rally.ui && typeof rally.ui.show === 'function') {
    const origShow = rally.ui.show.bind(rally.ui);
    rally.ui.show = function (name: string, data: any, ...rest: any[]) {
      const out = origShow(name, data, ...rest);
      try {
        if (name === 'results' && !(window.__wrKids && window.__wrKids.isActive()) && data && data.result && data.result.me) {
          const me = data.result.me;
          const stg = data.result.stage || {};
          if (me.status === 'done' && Number.isFinite(me.time)) {
            const dedupeKey = `${stg.key || stg.course}:${me.time}:${(me.splits || []).length}`;
            const prev = lastSubmitByKey.get(dedupeKey) || 0;
            if (Date.now() - prev > 60000) {
              lastSubmitByKey.set(dedupeKey, Date.now());
              (async () => {
                await ensureSession();
                const res = await api('/api/runs', {
                  method: 'POST',
                  body: {
                    course: stg.course || rally.state()?.spec?.course,
                    reverse: !!(stg.reverse ?? rally.state()?.spec?.reverse),
                    condition: stg.condition || rally.state()?.spec?.condition || 'clear',
                    car: me.car || stg.car || rally.state()?.spec?.car || 'vesper',
                    timeSec: me.time,
                    penaltySec: me.penalty || 0,
                    topSpeedKmh: (me.topSpeed || 0) * 3.6,
                    avgSpeedKmh: (me.avgSpeed || 0) * 3.6,
                    lengthKm: (stg.length || 6000) / 1000,
                  },
                });
                (window as any).__wrLastSubmit = { ...res, at: Date.now() };
                const msg = res.isCourseRecord
                  ? `Streckenrekord in der Bestenliste! Rang #${res.rank}`
                  : res.rank
                    ? `Bestenliste: Rang #${res.rank}${res.isPersonalBest ? ' (neue Bestzeit)' : ''}`
                    : 'Lauf in Bestenliste gespeichert';
                try { rally.ui.toast(msg, 3600); } catch {}
              })().catch((e) => {
                console.warn('Cloud run upload failed:', e && e.message);
                (window as any).__wrLastSubmitError = (e && e.message) || String(e);
              });
            }
          }
        }
      } catch (e) {}
      return out;
    };
  }

  // Initial session validation + bar visibility polling
  if (token) {
    api('/api/me').then((d) => saveSession(d.token || token, d.user)).catch(() => {});
  }
  function placeBarFree() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const obstacles: Array<{ x: number; y: number; r: number; b: number }> = [];
    for (const el of document.querySelectorAll('#app *, .rlyBtn')) {
      const cs = getComputedStyle(el as HTMLElement);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
      const r = (el as HTMLElement).getBoundingClientRect();
      if (r.width < 14 || r.height < 10) continue;
      if (r.width >= vw * 0.94 && r.height >= vh * 0.94) continue;
      obstacles.push({ x: r.left, y: r.top, r: r.right, b: r.bottom });
    }
    const candidates = [
      { left: '12px', top: '16px', right: 'auto', bottom: 'auto' },
      { left: '12px', top: '64px', right: 'auto', bottom: 'auto' },
      { left: 'auto', top: '64px', right: '12px', bottom: 'auto' },
      { left: 'auto', top: '16px', right: '12px', bottom: 'auto' },
      { left: '12px', top: 'auto', right: 'auto', bottom: '18px' },
      { left: 'auto', top: 'auto', right: '12px', bottom: '18px' },
      { left: 'auto', top: '36%', right: '12px', bottom: 'auto' },
      { left: '12px', top: '36%', right: 'auto', bottom: 'auto' },
    ];
    let chosen = null;
    bar.classList.add('on');
    for (const c of candidates) {
      Object.assign(bar.style, c);
      const b = bar.getBoundingClientRect();
      if (b.left < 4 || b.top < 4 || b.right > vw - 4 || b.bottom > vh - 4) continue;
      let hitArea = 0;
      for (const o of obstacles) {
        const ix = Math.max(0, Math.min(b.right, o.r) - Math.max(b.left, o.x));
        const iy = Math.max(0, Math.min(b.bottom, o.b) - Math.max(b.top, o.y));
        if (ix > 0 && iy > 0) hitArea += ix * iy;
      }
      if (hitArea === 0) { chosen = c; break; }
      if (!chosen) chosen = null;
    }
    if (!chosen) {
      bar.classList.remove('on');
      return false;
    }
    Object.assign(bar.style, chosen);
    bar.classList.add('on');
    return true;
  }

  setInterval(() => {
    const s = rally.ui ? rally.ui.screen : '';
    const kidsSuppress = window.__wrKids && window.__wrKids.suppressSocialBar && window.__wrKids.suppressSocialBar();
    const chooserOn = document.getElementById('wrModeChooser') && document.getElementById('wrModeChooser').classList.contains('on');
    const wantBar = ['title', 'menu', 'pause', 'results'].includes(s) && !modalMode && !kidsSuppress && !chooserOn;
    const langOv = document.getElementById('wrLangModal');
    document.body.classList.toggle('wr-overlay-open', !!(modalMode || kidsSuppress || chooserOn || (langOv && langOv.style.display === 'flex')));
    updateBar();
    if (wantBar) placeBarFree();
    else bar.classList.remove('on');
  }, 350);

  const apiObj = {
    getUser: () => user,
    getToken: () => token,
    ensureSession,
    loginPassword,
    loginGuest,
    passkeyRegister,
    passkeyLogin,
    openAccount,
    openLeaderboard,
    closeModal,
    api,
  };
  (window as any).__wrCloud = apiObj;
  return apiObj;
}
