// @ts-nocheck
import { hasFreshGfxResume } from './gfxRecovery';
export function installAuthGate(rally: any, cloud: any): any {
  const hashParams = new URLSearchParams(location.hash.slice(1));
  const skippedByHash = hashParams.has('drive') || hashParams.has('fresh') || hasFreshGfxResume();

  const I18N: Record<string, Record<string, string>> = {
    de: {
      eyebrow: 'Willkommen bei World Race',
      title: 'Anmelden oder registrieren',
      sub: 'Melde dich an, um Spielstände und Bestzeiten mit anderen zu teilen.',
      pkLogin: '🔐 Passkey / Face ID einloggen',
      pkReg: 'Neuen Passkey anlegen',
      orPass: 'oder mit Benutzername & Passwort',
      userPh: 'Benutzername',
      passPh: 'Passwort (mind. 6 Zeichen)',
      login: 'Einloggen',
      register: 'Registrieren',
      guest: 'Weiter ohne Konto (als Gast spielen)',
      board: '🏆 Bestenlisten',
      loggedInAs: 'Bereits angemeldet als',
      continueBtn: 'Weiter zum Spiel',
      working: 'Einen Moment …',
      needUser: 'Bitte Benutzername eingeben (mind. 3 Zeichen).',
      needPass: 'Bitte Passwort eingeben (mind. 6 Zeichen).',
      okLogin: 'Willkommen!',
    },
    en: {
      eyebrow: 'Welcome to World Race',
      title: 'Log in or sign up',
      sub: 'Sign in to share saves and best times on the leaderboards.',
      pkLogin: '🔐 Sign in with Passkey / Face ID',
      pkReg: 'Create new Passkey',
      orPass: 'or with username & password',
      userPh: 'Username',
      passPh: 'Password (min. 6 characters)',
      login: 'Log in',
      register: 'Sign up',
      guest: 'Continue without account (play as guest)',
      board: '🏆 Leaderboards',
      loggedInAs: 'Currently signed in as',
      continueBtn: 'Continue to game',
      working: 'One moment …',
      needUser: 'Please enter a username (min. 3 characters).',
      needPass: 'Please enter a password (min. 6 characters).',
      okLogin: 'Welcome!',
    },
    fr: {
      eyebrow: 'Bienvenue dans World Race',
      title: 'Connexion ou inscription',
      sub: 'Connecte-toi pour partager tes sauvegardes et records.',
      pkLogin: '🔐 Passkey / Face ID',
      pkReg: 'Créer une Passkey',
      orPass: 'ou nom d’utilisateur et mot de passe',
      userPh: 'Nom d’utilisateur',
      passPh: 'Mot de passe (6 caractères min.)',
      login: 'Connexion',
      register: 'S’inscrire',
      guest: 'Continuer sans compte (invité)',
      board: '🏆 Classements',
      loggedInAs: 'Déjà connecté en tant que',
      continueBtn: 'Continuer vers le jeu',
      working: 'Un instant …',
      needUser: 'Entre un nom d’utilisateur (3 caractères min.).',
      needPass: 'Entre un mot de passe (6 caractères min.).',
      okLogin: 'Bienvenue !',
    },
    it: {
      eyebrow: 'Benvenuto in World Race',
      title: 'Accedi o registrati',
      sub: 'Accedi per condividere salvataggi e record in classifica.',
      pkLogin: '🔐 Passkey / Face ID',
      pkReg: 'Crea nuova Passkey',
      orPass: 'oppure nome utente e password',
      userPh: 'Nome utente',
      passPh: 'Password (min. 6 caratteri)',
      login: 'Accedi',
      register: 'Registrati',
      guest: 'Continua senza account (ospite)',
      board: '🏆 Classifiche',
      loggedInAs: 'Già connesso come',
      continueBtn: 'Continua al gioco',
      working: 'Un momento …',
      needUser: 'Inserisci un nome utente (min. 3 caratteri).',
      needPass: 'Inserisci una password (min. 6 caratteri).',
      okLogin: 'Benvenuto!',
    },
    es: {
      eyebrow: 'Bienvenido a World Race',
      title: 'Iniciar sesión o registrarse',
      sub: 'Inicia sesión para compartir partidas guardadas y récords.',
      pkLogin: '🔐 Entrar con Passkey / Face ID',
      pkReg: 'Crear nueva Passkey',
      orPass: 'o con nombre de usuario y contraseña',
      userPh: 'Nombre de usuario',
      passPh: 'Contraseña (mín. 6 caracteres)',
      login: 'Entrar',
      register: 'Registrarse',
      guest: 'Continuar sin cuenta (invitado)',
      board: '🏆 Clasificaciones',
      loggedInAs: 'Ya conectado como',
      continueBtn: 'Continuar al juego',
      working: 'Un momento …',
      needUser: 'Introduce un nombre de usuario (mín. 3 caracteres).',
      needPass: 'Introduce una contraseña (mín. 6 caracteres).',
      okLogin: '¡Bienvenido!',
    },
  };

  function curLang(): string {
    try { const l = (window as any).__wrLang && (window as any).__wrLang.get(); return I18N[l] ? l : 'de'; } catch { return 'de'; }
  }

  const css = `
#wrAuthGate{position:fixed;left:0;right:0;top:var(--wr-vt,0px);height:var(--wr-vh,100dvh);z-index:126;background:linear-gradient(160deg,#182d44 0%,#0b1118 100%);display:none;flex-direction:column;align-items:center;justify-content:flex-start;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:max(14px,env(safe-area-inset-top)) 14px max(18px,env(safe-area-inset-bottom));font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f4f2ec;box-sizing:border-box}
#wrAuthGate.on{display:flex}
body.wr-auth-gate-open .rlyBtn,body.wr-auth-gate-open .rlyFull,body.wr-auth-gate-open #wrSocialBar,body.wr-auth-gate-open #wrModeChooser,body.wr-auth-gate-open #wrKidsMenu,body.wr-auth-gate-open #wrKidsResult,body.wr-auth-gate-open #wrTrophyCard{display:none!important}
#wrAuthGate .ag-banner-logout{background:rgba(210,60,45,.22)!important;border-color:rgba(255,120,105,.45)!important;color:#ffc4ba!important}
#wrAuthGate .ag-pk-hint{font-size:12px;color:#aab8c4;margin:-6px 0 12px;line-height:1.4;text-align:center}
#wrAuthGate .ag-card{width:100%;max-width:470px;margin:auto;background:rgba(18,24,31,.96);border:1px solid rgba(255,255,255,.2);border-radius:20px;padding:24px 24px 20px;box-shadow:0 26px 80px rgba(0,0,0,.55);flex:none;box-sizing:border-box}
#wrAuthGate .ag-eyebrow{margin:0 0 4px;font:800 11px/1.2 system-ui,sans-serif;letter-spacing:1.8px;text-transform:uppercase;color:#f2c230}
#wrAuthGate .ag-title{margin:0 0 6px;font-family:'Russo One',system-ui,sans-serif;font-weight:400;font-size:26px;line-height:1.15;color:#f4f2ec;letter-spacing:.01em}
#wrAuthGate .ag-sub{margin:0 0 16px;color:#b7c3cb;font-size:13px;line-height:1.45}
#wrAuthGate .ag-banner{background:rgba(35,163,74,.18);border:1px solid rgba(90,210,130,.45);color:#baf2cc;border-radius:10px;padding:9px 12px;font-size:13px;font-weight:600;margin-bottom:12px;display:none;align-items:center;justify-content:space-between;gap:8px}
#wrAuthGate .ag-banner button{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:8px;padding:6px 10px;font:700 11px system-ui,sans-serif;cursor:pointer;min-height:32px}
#wrAuthGate .ag-btn{width:100%;border:none;border-radius:12px;padding:13px 16px;min-height:50px;font:800 15px/1.2 system-ui,sans-serif;cursor:pointer;touch-action:manipulation;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;text-align:center;transition:filter .12s,transform .06s}
#wrAuthGate .ag-btn:active{transform:translateY(1px)}
#wrAuthGate .ag-btn:disabled{opacity:.6;cursor:wait}
#wrAuthGate .ag-pk-login{background:#f2c230;color:#14181a}
#wrAuthGate .ag-pk-reg{background:rgba(255,255,255,.1);color:#f4f2ec;border:1px solid rgba(255,255,255,.24);margin-top:8px;min-height:46px;font-size:14px}
#wrAuthGate .ag-divider{display:flex;align-items:center;gap:10px;margin:14px 0;color:#8d99a2;font-size:12px}
#wrAuthGate .ag-divider::before,#wrAuthGate .ag-divider::after{content:"";flex:1;height:1px;background:rgba(255,255,255,.14)}
#wrAuthGate .ag-in{width:100%;background:#0b1015;border:1.5px solid rgba(255,255,255,.24);color:#f4f2ec;border-radius:11px;padding:12px 14px;font-size:16px;line-height:1.2;min-height:48px;box-sizing:border-box;outline:none;margin-bottom:9px}
#wrAuthGate .ag-in:focus{border-color:#f2c230}
#wrAuthGate .ag-pair{display:grid;grid-template-columns:1fr;gap:0}
#wrAuthGate .ag-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:4px}
#wrAuthGate .ag-login{background:#23a34a;color:#fff}
#wrAuthGate .ag-reg{background:rgba(255,255,255,.11);color:#f4f2ec;border:1.5px solid rgba(255,255,255,.28)}
#wrAuthGate .ag-msg{min-height:0;margin-top:0;font-size:13px;line-height:1.4;color:#ffb3a6;display:none;padding:9px 12px;border-radius:10px;background:rgba(210,60,45,.16);border:1px solid rgba(255,120,105,.35)}
#wrAuthGate .ag-msg.show{display:block;margin-top:10px}
#wrAuthGate .ag-guest{margin-top:12px;background:transparent;color:#d4dde3;border:1.5px dashed rgba(255,255,255,.28);min-height:46px;font-size:13px;font-weight:700}
#wrAuthGate .ag-continue{display:none;margin-bottom:12px;background:#23a34a;color:#fff}
#wrAuthGate .ag-passive-note{margin:10px 0 0;text-align:center;color:#7f8c96;font-size:11px}
#wrAuthGate .ag-foot-row{margin:12px 0 0;display:flex;align-items:center;justify-content:space-between;gap:8px}
#wrAuthGate .ag-board-link{background:rgba(242,194,48,.14);color:#f2c230;border:1px solid rgba(242,194,48,.45);border-radius:10px;padding:8px 13px;min-height:40px;font:800 13px/1.2 system-ui,sans-serif;cursor:pointer;touch-action:manipulation;white-space:nowrap}
#wrAuthGate .ag-foot-hint{color:#7f8c96;font-size:11px;line-height:1.25;text-align:right}
@media (max-width:380px){#wrAuthGate .ag-foot-hint{display:none}}
@media (max-width:380px){#wrAuthGate .ag-card{padding:18px 16px}#wrAuthGate .ag-title{font-size:22px}}
@media (orientation:landscape) and (max-height:540px){
  #wrAuthGate{padding:8px 12px}
  #wrAuthGate .ag-card{max-width:760px;padding:12px 18px 10px;border-radius:16px}
  #wrAuthGate .ag-eyebrow{font-size:10px;margin:0}
  #wrAuthGate .ag-title{font-size:19px;display:inline-block;margin-right:12px}
  #wrAuthGate .ag-sub{display:inline;font-size:12px;margin:0}
  #wrAuthGate .ag-banner{padding:5px 10px;margin-bottom:6px;font-size:12px}
  #wrAuthGate .ag-continue{min-height:40px;margin-bottom:6px;padding:8px 12px;font-size:14px}
  #wrAuthGate .ag-pk-row{display:grid;grid-template-columns:1.35fr 1fr;gap:8px}
  #wrAuthGate .ag-pk-reg{margin-top:0;min-height:44px}
  #wrAuthGate .ag-btn{min-height:44px;padding:9px 12px;font-size:14px}
  #wrAuthGate .ag-divider{margin:7px 0;font-size:11px}
  #wrAuthGate .ag-pair{grid-template-columns:1fr 1fr;gap:8px}
  #wrAuthGate .ag-in{min-height:44px;padding:9px 11px;margin-bottom:6px;font-size:16px}
  #wrAuthGate .ag-guest{margin-top:7px;min-height:38px;padding:7px 10px;font-size:12px}
  #wrAuthGate .ag-msg.show{margin-top:6px;padding:6px 10px;font-size:12px}
  #wrAuthGate .ag-foot-row{margin-top:4px}
  #wrAuthGate .ag-board-link{min-height:40px;padding:5px 10px;font-size:12px}
  #wrAuthGate .ag-foot-hint{font-size:10px}
}
`;

  const style = document.createElement('style');
  style.id = 'wrAuthGateCss';
  style.textContent = css;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'wrAuthGate';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.innerHTML = `
    <div class="ag-card">
      <p class="ag-eyebrow" id="agEyebrow"></p>
      <h1 class="ag-title" id="agTitle"></h1>
      <p class="ag-sub" id="agSub"></p>
      <div class="ag-banner" id="agBanner"><span id="agBannerTxt" style="flex:1"></span><button type="button" id="agSwitchUser">Wechseln</button><button type="button" id="agBannerLogout" class="ag-banner-logout">Abmelden</button></div>
      <button type="button" class="ag-btn ag-continue" id="wrAuthContinue">Weiter</button>
      <div id="agFormWrap">
        <div class="ag-pk-row">
          <button type="button" class="ag-btn ag-pk-login" id="wrAuthPkLogin"></button>
          <button type="button" class="ag-btn ag-pk-reg" id="wrAuthPkRegister"></button>
        </div>
        <div class="ag-divider" id="agDivider"></div>
        <div class="ag-pair">
          <input class="ag-in" id="wrAuthUser" type="text" autocomplete="username webauthn" autocapitalize="none" autocorrect="off" spellcheck="false" />
          <input class="ag-in" id="wrAuthPass" type="password" autocomplete="current-password" />
        </div>
        <div class="ag-actions">
          <button type="button" class="ag-btn ag-login" id="wrAuthLogin"></button>
          <button type="button" class="ag-btn ag-reg" id="wrAuthRegister"></button>
        </div>
      </div>
      <div class="ag-msg" id="agMsg" role="alert"></div>
      <button type="button" class="ag-btn ag-guest" id="wrAuthSkip"></button>
      <div class="ag-foot-row">
        <button type="button" class="ag-board-link" id="wrAuthBoardBtn">🏆 Bestenlisten</button>
        <span class="ag-foot-hint">Face ID · Touch ID · Windows Hello</span>
      </div>
    </div>`;
  document.body.appendChild(root);

  let busy = false;
  const autoUser = 'fahrer_' + Math.random().toString(36).slice(2, 7);
  let prewarmTimer: any = null;

  function targetRegUsername(): string {
    return val('#wrAuthUser') || autoUser;
  }

  function prewarmAll() {
    try { cloud.prewarmLoginOptions && cloud.prewarmLoginOptions(); } catch {}
  }
  try { root.addEventListener('keydown', (ev: KeyboardEvent) => { ev.stopPropagation(); }); } catch {}
  root.querySelector('#wrAuthBoardBtn').addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    try { cloud.openLeaderboard && cloud.openLeaderboard('board'); } catch {}
  });

  root.querySelectorAll('.ag-in').forEach((el: any) => {
    el.addEventListener('focus', () => {
      setTimeout(() => { try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch {} }, 320);
    });
    el.addEventListener('input', () => {
      if (el.id === 'wrAuthUser') {
        clearTimeout(el.__pwT);
        el.__pwT = setTimeout(() => { try { cloud.prewarmRegisterOptions(targetRegUsername(), false); } catch {} }, 400);
      }
    });
  });

  function t() { return I18N[curLang()] || I18N.de; }

  function renderLabels() {
    const L = t();
    const set = (id: string, txt: string) => { const el = root.querySelector(id) as HTMLElement; if (el) el.textContent = txt; };
    set('#agEyebrow', L.eyebrow);
    set('#agTitle', L.title);
    set('#agSub', L.sub);
    set('#wrAuthPkLogin', L.pkLogin);
    set('#wrAuthPkRegister', L.pkReg);
    set('#agDivider', L.orPass);
    set('#wrAuthLogin', L.login);
    set('#wrAuthRegister', L.register);
    set('#wrAuthSkip', L.guest);
    set('#wrAuthBoardBtn', L.board || '🏆 Bestenlisten');
    set('#wrAuthContinue', L.continueBtn);
    (root.querySelector('#wrAuthUser') as HTMLInputElement).placeholder = L.userPh;
    (root.querySelector('#wrAuthPass') as HTMLInputElement).placeholder = L.passPh;
    try {
      const u = cloud.getUser && cloud.getUser();
      const banner = root.querySelector('#agBanner') as HTMLElement;
      const cont = root.querySelector('#wrAuthContinue') as HTMLElement;
      if (u && !u.isGuest && u.username) {
        (root.querySelector('#agBannerTxt') as HTMLElement).textContent = `${L.loggedInAs} ${u.displayName || u.username}`;
        banner.style.display = 'flex';
        cont.style.display = 'inline-flex';
      } else {
        banner.style.display = 'none';
        cont.style.display = 'none';
      }
    } catch {}
  }

  function showMsg(text: string) {
    const m = root.querySelector('#agMsg') as HTMLElement;
    if (!text) { m.classList.remove('show'); m.textContent = ''; return; }
    m.textContent = text;
    m.classList.add('show');
  }

  function setBusy(on: boolean) {
    busy = on;
    root.querySelectorAll('button').forEach((b) => { (b as HTMLButtonElement).disabled = on; });
    if (on) showMsg(t().working.replace('…', '').trim() + ' …');
    if (on) showMsg('');
  }

  function finish(): void {
    root.classList.remove('on');
    document.body.classList.remove('wr-auth-gate-open');
    clearInterval(prewarmTimer);
    prewarmTimer = null;
    try {
      const mc = document.getElementById('wrModeChooser');
      const kidsActive = (window as any).__wrKids && (window as any).__wrKids.isActive && (window as any).__wrKids.isActive();
      const scr = rally.ui ? rally.ui.screen : '';
      if (scr === 'pause' && kidsActive && (window as any).__wrKids) {
        (window as any).__wrKids.openKidsMenu();
      } else if (mc && !mc.classList.contains('on') && !kidsActive && (!rally.ui || (scr !== 'hud' && scr !== 'pause'))) {
        mc.classList.add('on');
      }
    } catch {}
    try { window.dispatchEvent(new CustomEvent('wr-auth-done')); } catch {}
  }

  function val(id: string): string {
    return ((root.querySelector(id) as HTMLInputElement)?.value || '').trim();
  }

  async function runAuth(fn: () => Promise<any>) {
    if (busy) return;
    setBusy(true);
    try {
      await fn();
      finish();
    } catch (e: any) {
      const msg = (e && e.message) ? String(e.message) : String(e || 'Fehler');
      showMsg(msg.replace(/^Error:\s*/i, ''));
    } finally {
      setBusy(false);
    }
  }

  root.querySelector('#wrAuthLogin').addEventListener('click', () => {
    const u = val('#wrAuthUser'), p = (root.querySelector('#wrAuthPass') as HTMLInputElement).value;
    if (u.length < 3) return showMsg(t().needUser);
    if (!p || p.length < 6) return showMsg(t().needPass);
    runAuth(() => cloud.loginPassword(u, p, false));
  });
  root.querySelector('#wrAuthRegister').addEventListener('click', () => {
    const u = val('#wrAuthUser'), p = (root.querySelector('#wrAuthPass') as HTMLInputElement).value;
    if (u.length < 3) return showMsg(t().needUser);
    if (!p || p.length < 6) return showMsg(t().needPass);
    runAuth(() => cloud.loginPassword(u, p, true));
  });
  function blurActive() {
    try { (document.activeElement as HTMLElement)?.blur(); } catch {}
  }
  root.querySelector('#wrAuthPkLogin').addEventListener('pointerdown', () => { prewarmAll(); });
  root.querySelector('#wrAuthPkLogin').addEventListener('click', () => {
    blurActive();
    runAuth(() => cloud.passkeyLogin(val('#wrAuthUser') || undefined, true));
  });
  root.querySelector('#wrAuthPkRegister').addEventListener('pointerdown', () => {
    blurActive();
    try { cloud.prewarmRegisterOptions(targetRegUsername(), false); } catch {}
  });
  root.querySelector('#wrAuthPkRegister').addEventListener('click', () => {
    const u = val('#wrAuthUser');
    blurActive();
    const tu = u || autoUser;
    runAuth(() => cloud.passkeyRegister(tu, u || undefined, false, true));
  });
  root.querySelector('#wrAuthSkip').addEventListener('click', () => {
    if (busy) return;
    finish();
    try {
      const u = cloud.getUser && cloud.getUser();
      if (!u) Promise.resolve(cloud.loginGuest()).catch(() => {});
    } catch {}
  });
  root.querySelector('#wrAuthContinue').addEventListener('click', finish);
  root.querySelector('#agSwitchUser').addEventListener('click', () => {
    (root.querySelector('#wrAuthUser') as HTMLInputElement).focus();
  });
  root.querySelector('#agBannerLogout').addEventListener('click', () => {
    if (cloud.logoutToGate) cloud.logoutToGate();
  });

  root.querySelector('#wrAuthPass').addEventListener('keydown', (ev: KeyboardEvent) => {
    if (ev.code === 'Enter') {
      ev.preventDefault();
      (root.querySelector('#wrAuthLogin') as HTMLButtonElement).click();
    }
  });

  window.addEventListener('wr-lang-change', renderLabels);

  function open() {
    renderLabels();
    showMsg('');
    root.classList.add('on');
    root.scrollTop = 0;
    document.body.classList.add('wr-auth-gate-open');
    prewarmAll();
    clearInterval(prewarmTimer);
    prewarmTimer = setInterval(() => { if (root.classList.contains('on')) prewarmAll(); }, 30000);
  }

  renderLabels();
  if (!skippedByHash) open();

  const api = {
    isOpen: () => root.classList.contains('on'),
    open,
    close: finish,
  };
  (window as any).__wrAuthGate = api;
  return api;
}
