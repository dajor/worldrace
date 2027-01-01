// @ts-nocheck
const KIDS_LEVELS = [
  {
    id: 'bavaria',
    title: 'Berge & Kühe',
    sub: 'Bayerische Alpen · sonnig · Asphalt',
    img: '/kids/bavaria.webp',
    badge: 'Alm & Gipfel',
  },
  {
    id: 'srilanka',
    title: 'Strand & Palmen',
    sub: 'Sri Lanka · sonnig · direkt am Meer',
    img: '/kids/srilanka.webp',
    badge: 'Meer & Palmen',
  },
  {
    id: 'forest',
    title: 'Wald-Abenteuer',
    sub: 'Waldstrecke · sonnig · viele Bäume',
    img: '/kids/forest.webp',
    badge: 'Grün & schnell',
  },
];

export function installKidsMode(rally: any): any {
  const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

  const kids = {
    active: false,
    autoGas: true,
    assist: true,
    currentCourse: null as string | null,
    lastTime: null as number | null,
    chooserOpen: false,
    menuOpen: false,
    inRun: false,
  };

  const css = `
body.wr-kids-active [data-r="wrong"],body.wr-kids-active [data-r="stuck"],body.wr-kids-active [data-r="arr"],body.wr-kids-active [data-r="pen"]{display:none!important}

#wrModeChooser{position:fixed;left:0;right:0;top:var(--wr-vt,0px);height:var(--wr-vh,100dvh);z-index:120;background:#101c28;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:none;flex-direction:column;align-items:center;justify-content:flex-start;padding:max(12px,env(safe-area-inset-top)) 14px max(16px,env(safe-area-inset-bottom));font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f4f2ec;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#wrModeChooser.on{display:flex}
.mc-box{width:100%;max-width:880px;margin:auto 0;flex:none}
.wr-lang-bar .wl-short{display:none}
@media (max-width:560px){.wr-lang-bar .wl-full{display:none}.wr-lang-bar .wl-short{display:inline}}
.mc-eyebrow{text-align:center;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#f2c230;font-weight:800;margin:0 0 10px}
.mc-title{text-align:center;font:800 clamp(26px,4.5vw,42px)/1.15 system-ui,sans-serif;margin:0 0 8px}
.mc-sub{text-align:center;color:#b9c4c9;font-size:14px;margin:0 0 24px}
.mc-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.mc-card{border-radius:20px;padding:24px;border:2px solid rgba(255,255,255,.16);background:#151d26;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 18px 50px rgba(0,0,0,.4)}
.mc-card.classic{background:linear-gradient(160deg,#162230,#10161d);border-color:rgba(120,170,230,.35)}
.mc-card.kids{background:linear-gradient(160deg,#fff4c2,#ffe37a);border-color:#f2c230;color:#1b220f}
.mc-tag{display:inline-block;align-self:flex-start;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;padding:5px 10px;border-radius:999px;background:rgba(120,170,230,.2);color:#a9d0ff;margin-bottom:14px}
.mc-card.kids .mc-tag{background:rgba(38,140,55,.16);color:#1d6b2e}
.mc-card h2{margin:0 0 8px;font-size:clamp(24px,3.4vw,34px);line-height:1.1}
.mc-card p.desc{margin:0 0 14px;font-size:14px;line-height:1.55;color:#b9c4c9}
.mc-card.kids p.desc{color:#3c461c}
.mc-card ul{margin:0 0 22px;padding-left:19px;font-size:14px;line-height:1.65}
.mc-card.kids ul{color:#28330f}
.mc-btn{width:100%;border:none;border-radius:12px;padding:15px 18px;font:800 17px system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.mc-btn.classic-btn{background:#f2c230;color:#14181a}
.mc-btn.kids-btn{background:#23a34a;color:#fff;box-shadow:0 5px 0 #167535}
.mc-btn:active{transform:translateY(2px)}

#wrKidsMenu{position:fixed;left:0;right:0;top:var(--wr-vt,0px);height:var(--wr-vh,100dvh);z-index:115;background:linear-gradient(165deg,#12324a,#0c1c2b);display:none;flex-direction:column;align-items:center;padding:max(14px,env(safe-area-inset-top)) 14px max(16px,env(safe-area-inset-bottom));overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff}
#wrKidsMenu.on{display:flex}
.km-wrap{width:100%;max-width:1040px;margin:auto 0}
.km-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.km-logo{margin:0;font:900 clamp(28px,5vw,48px)/1 system-ui,sans-serif;letter-spacing:-.5px;color:#f2c230;text-shadow:0 3px 0 #0b1a26}
.km-logo span{color:#fff}
.km-sub{margin:6px 0 0;font-size:15px;color:#c7dced}
.km-top-btns{display:flex;gap:8px;flex-wrap:wrap}
.km-ghost{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:10px;padding:10px 14px;font:700 13px system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.km-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.km-card{background:#fff;color:#172531;border-radius:20px;overflow:hidden;box-shadow:0 14px 36px rgba(0,0,0,.35);display:flex;flex-direction:column;border:4px solid transparent;cursor:pointer;transition:transform .12s}
.km-card:hover,.km-card:focus-visible{transform:translateY(-4px);border-color:#f2c230}
.km-card img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;background:#8ab6d4}
.km-body{padding:15px 16px 16px;display:flex;flex-direction:column;flex:1}
.km-badge{align-self:flex-start;background:#e6f6d8;color:#236428;font-weight:800;font-size:11px;padding:4px 9px;border-radius:999px;margin-bottom:8px}
.km-body h3{margin:0 0 4px;font-size:24px;line-height:1.15}
.km-body p{margin:0 0 14px;color:#52616c;font-size:13px;line-height:1.45;flex:1}
.km-go{background:#23a34a;color:#fff;border:none;border-radius:12px;padding:14px;font:800 17px system-ui,sans-serif;cursor:pointer;touch-action:manipulation;width:100%}
.km-foot{margin-top:20px;background:rgba(255,255,255,.09);border-radius:12px;padding:12px 16px;color:#d7ebf8;font-size:13px;display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}
.km-toggle{background:#23a34a;color:#fff;border:none;border-radius:9px;padding:9px 13px;font:700 13px system-ui,sans-serif;cursor:pointer}
.km-toggle.off{background:rgba(255,255,255,.22);color:#fff}

#wrKidsHud{position:fixed;z-index:32;left:50%;transform:translateX(-50%);top:max(52px,calc(env(safe-area-inset-top) + 48px));display:none;gap:7px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;flex-wrap:nowrap}
#wrKidsHud.on{display:flex}
#wrKidsHud button{pointer-events:auto;border:2px solid rgba(255,255,255,.5);border-radius:999px;padding:9px 13px;font:800 12px system-ui,sans-serif;background:#23a34a;color:#fff;cursor:pointer;touch-action:manipulation;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.25)}
#wrKidsHud button.off{background:rgba(22,28,34,.82);color:#dce6ec}
#wrKidsHud button.menu{background:#f2c230;color:#14181a;border-color:#f2c230}

#wrKidsResult{position:fixed;left:0;right:0;top:var(--wr-vt,0px);height:var(--wr-vh,100dvh);z-index:112;background:#0e2233;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding:18px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#1b2530;overflow:auto}
#wrKidsResult.on{display:flex}
.kr-card{background:linear-gradient(165deg,#fffbe8,#ffe99a);border:4px solid #f2c230;border-radius:24px;padding:20px 20px;max-width:480px;width:100%;margin:auto;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.45)}
.kr-star{font-size:38px;line-height:1;color:#f2a900;text-shadow:0 2px 0 #fff;margin-bottom:6px}
.kr-card h2{margin:2px 0 5px;font-size:28px}
.kr-time{font-size:20px;font-weight:800;color:#226329;margin:0 0 20px}
.kr-btns{display:grid;gap:10px}
.kr-btns button{border:none;border-radius:12px;padding:15px;font:800 16px system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.kr-b1{background:#23a34a;color:#fff}
.kr-b2{background:#f2c230;color:#14181a}
.kr-b3{background:#fff;color:#1b2530;border:2px solid #d4c27a}

@media(max-width:760px){
  .mc-box{max-width:460px}
  .mc-eyebrow{margin:0 0 4px;font-size:11px}
  .mc-title{font-size:clamp(20px,5.6vw,25px);margin:0 0 5px;line-height:1.15}
  .mc-sub{font-size:13px;margin:0 0 12px;line-height:1.35}
  .mc-grid{grid-template-columns:1fr;gap:11px}
  .mc-card{padding:14px;border-radius:16px}
  .mc-card ul{display:none}
  .mc-tag{margin-bottom:8px;padding:4px 9px;font-size:10px}
  .mc-card h2{font-size:21px;margin-bottom:4px}
  .mc-card p.desc{font-size:13px;margin-bottom:11px;line-height:1.4}
  .mc-btn{padding:13px 14px;font-size:16px;min-height:48px}
  #mcVersionBtn{margin-top:10px!important;padding:6px 12px!important}
  .km-top{margin-bottom:12px}
  .km-logo{font-size:clamp(24px,7vw,32px)}
  .km-sub{font-size:13px;margin:4px 0 0;line-height:1.35}
  .km-top-btns{gap:6px}
  .km-ghost{padding:9px 11px;font-size:12px;min-height:40px}
  .km-cards{grid-template-columns:1fr;gap:11px}
  .km-card{display:grid;grid-template-columns:36% 1fr;border-radius:16px}
  .km-card img{height:100%;aspect-ratio:auto}
  .km-card .km-body{padding:10px 12px 11px}
  .km-badge{font-size:10px;padding:3px 8px;margin-bottom:5px}
  .km-body h3{font-size:20px;margin-bottom:2px}
  .km-body p{font-size:12px;margin-bottom:8px;line-height:1.3}
  .km-go{padding:10px;font-size:15px;min-height:44px}
  .km-foot{margin-top:12px;padding:10px 12px;gap:8px}
  .km-foot > span{font-size:11px;line-height:1.3}
}
@media (orientation:landscape) and (max-height:540px){
  #wrModeChooser{padding:8px 12px}
  .mc-box{max-width:840px}
  .mc-eyebrow{margin:0;font-size:10px}
  .mc-title{font-size:20px;margin:0 0 2px}
  .mc-sub{font-size:12px;margin:0 0 5px}
  .mc-grid{grid-template-columns:1fr 1fr!important;gap:12px}
  .mc-card{padding:9px 12px!important;border-radius:14px}
  .mc-card ul{display:none}
  .mc-tag{margin-bottom:5px;padding:3px 8px;font-size:10px}
  .mc-card h2{font-size:19px!important;margin-bottom:3px}
  .mc-card p.desc{font-size:12px!important;margin-bottom:8px!important;line-height:1.3}
  .mc-btn{padding:9px 12px!important;font-size:15px;min-height:40px}
  #mcVersionBtn{margin-top:4px!important;padding:3px 10px!important;font-size:11px!important}
  #wrKidsMenu{padding:8px 12px}
  .km-top{margin-bottom:8px;flex-wrap:nowrap}
  .km-logo{font-size:23px}
  .km-sub{display:none}
  .km-ghost{padding:8px 10px;font-size:12px}
  .km-cards{grid-template-columns:repeat(3,1fr)!important;gap:10px}
  .km-card{display:flex!important;flex-direction:column;border-width:3px}
  .km-card img{height:74px!important;aspect-ratio:auto!important}
  .km-card .km-body{padding:7px 10px 9px!important}
  .km-badge{font-size:10px;padding:3px 7px;margin-bottom:4px}
  .km-body h3{font-size:16px!important}
  .km-body p{display:none}
  .km-go{padding:9px;font-size:14px;min-height:38px}
  .km-foot{margin-top:8px;padding:7px 10px;font-size:11px}
  .km-toggle{padding:7px 10px;font-size:12px}
  #wrKidsResult{padding:10px}
  .kr-card{padding:14px 18px;border-radius:18px}
  .kr-star{font-size:34px;margin-bottom:2px}
  .kr-card h2{font-size:24px;margin:2px 0 4px}
  .kr-time{font-size:17px;margin:0 0 10px}
  .kr-btns{gap:7px}
  .kr-btns button{padding:10px;font-size:14px;min-height:40px}
}
@media (pointer:coarse){
  #wrModeChooser,#wrKidsResult{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
  #wrModeChooser{background:#101c28}
}
.mc-account-strip{display:flex;align-items:center;justify-content:center;flex-wrap:nowrap;overflow:hidden;gap:8px;margin-top:14px;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);font-size:12px;color:#d6e0e8}
.mc-account-strip button{border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;border-radius:8px;padding:6px 12px;min-height:34px;font:700 12px system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.mc-account-strip button.danger{border-color:rgba(255,140,120,.45);color:#ffb3a6}
.mc-account-strip #mcAcctLabel{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;text-align:left}
.mc-account-strip #mcBackKids{background:#23a34a;border-color:#23a34a;color:#fff}
.km-top-btns{flex-wrap:wrap;justify-content:flex-end}
@media (orientation:landscape) and (max-height:540px){
  .mc-account-strip{margin-top:4px;padding:3px 10px}
  .mc-account-strip button{padding:3px 9px;min-height:28px}
}
`;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // Mode chooser overlay
  const chooser = document.createElement('div');
  chooser.id = 'wrModeChooser';
  chooser.setAttribute('role', 'dialog');
  chooser.setAttribute('aria-modal', 'true');
  chooser.innerHTML = `
    <div class="mc-box">
      <p class="mc-eyebrow">World Race</p>
      <h1 class="mc-title">Welches Spiel möchtest du fahren?</h1>
      <p class="mc-sub">Wähle zwischen dem normalen Rennspiel oder der einfachen Kids-Version.</p>
      <div class="mc-grid">
        <div class="mc-card classic">
          <span class="mc-tag">Original</span>
          <h2>World Race</h2>
          <p class="desc">Das volle Rallye-Spiel mit echter Physik und allen Menüs.</p>
          <ul>
            <li>Alle Strecken, Autos und Wetterbedingungen</li>
            <li>Zeitmessung, Strafen, Schäden und Bestenlisten</li>
            <li>Tastatur, Gamepad und Touch-Steuerung</li>
          </ul>
          <button type="button" class="mc-btn classic-btn" id="mcPickClassic">World Race spielen</button>
        </div>
        <div class="mc-card kids">
          <span class="mc-tag">Einfacher &amp; fröhlicher</span>
          <h2>World Race Kids</h2>
          <p class="desc">Extra leicht gemacht für Kinder – auch ganz ohne Fahrerfahrung.</p>
          <ul>
            <li><strong>Auto-Gas:</strong> Das Auto fährt von allein – nur noch lenken!</li>
            <li><strong>Starke Lenkhilfe:</strong> Hält das Auto am Straßenrand.</li>
            <li><strong>Keine Zeitstrafen</strong> und sanfteres Tempo.</li>
            <li><strong>Bunter Mario-Kart-Stil</strong> mit Wolken, ?-Itemboxen &amp; Turbo!</li>
            <li>Große Bild-Karten zum Auswählen der Strecke.</li>
          </ul>
          <button type="button" class="mc-btn kids-btn" id="mcPickKids">Kids-Modus starten</button>
        </div>
      </div>
      <div class="mc-account-strip" id="mcAccountStrip">
        <span id="mcAcctLabel">Nicht eingeloggt</span>
        <button type="button" id="mcBackKids" style="display:none">← Kids-Menü</button>
        <button type="button" id="mcBoardBtn" style="white-space:nowrap">🏆 Bestenliste</button>
        <button type="button" id="mcAcctBtn">Konto / Passkey</button>
        <button type="button" id="mcLogoutBtn" class="danger" style="display:none">Abmelden</button>
      </div>
    </div>`;
  document.body.appendChild(chooser);

  // Kids level menu
  const menu = document.createElement('div');
  menu.id = 'wrKidsMenu';
  menu.innerHTML = `
    <div class="km-wrap">
      <div class="km-top">
        <div>
          <h1 class="km-logo">WORLD RACE <span>KIDS</span></h1>
          <p class="km-sub">Tippe eine Strecke an – im bunten Kart-Stil mit Münzen und Turbo-Boxen!</p>
        </div>
        <div class="km-top-btns">
          <button type="button" class="km-ghost" id="kmAccountBtn">👤 Konto</button>
          <button type="button" class="km-ghost" id="kmLogoutBtn" style="display:none">Abmelden</button>
          <button type="button" class="km-ghost" id="kmBoardBtn">🏆 Bestenliste</button>
          <button type="button" class="km-ghost" id="kmModeChooserBtn">Modus wechseln</button>
          <button type="button" class="km-ghost" id="kmCloseMenuBtn">Weiterfahren</button>
        </div>
      </div>
      <div class="km-cards">
        ${KIDS_LEVELS.map((l) => `
          <div class="km-card" data-course="${l.id}" role="button" tabindex="0" aria-label="${l.title} starten">
            <img src="${l.img}" alt="${l.title}" loading="lazy">
            <div class="km-body">
              <span class="km-badge">${l.badge}</span>
              <h3>${l.title}</h3>
              <p>${l.sub}</p>
              <button type="button" class="km-go" data-go="${l.id}">▶ Los geht’s!</button>
            </div>
          </div>`).join('')}
      </div>
      <div class="km-foot">
        <span>Tipp: Lenken mit ◀ ▶ am Bildschirm. GAS und Kurvenhilfe lassen sich hier umschalten:</span>
        <div id="kmFootBtns" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button type="button" class="km-toggle" id="kmToggleGas">Auto-Gas: AN</button>
          <button type="button" class="km-toggle" id="kmToggleAssist">Lenkhilfe: AN</button>
          <button type="button" class="km-toggle" id="kmToggleGfx">Comic-Look: AN</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(menu);

  // Kids HUD buttons during drive
  const hudBar = document.createElement('div');
  hudBar.id = 'wrKidsHud';
  hudBar.innerHTML = `
    <button type="button" data-k="gas">Auto-Gas: AN</button>
    <button type="button" data-k="assist">Lenkhilfe: AN</button>
    <span id="wrKidsCoins" style="pointer-events:auto;border-radius:999px;padding:8px 12px;font:800 12px system-ui,sans-serif;background:#ffd21f;color:#14181a;border:2px solid #fff;white-space:nowrap;display:inline-flex;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,.25)">Münzen: 0</span>
    <button type="button" class="menu" data-k="menu">Kids-Menü</button>`;
  document.body.appendChild(hudBar);

  // Kids result overlay
  const resultOverlay = document.createElement('div');
  resultOverlay.id = 'wrKidsResult';
  resultOverlay.innerHTML = `
    <div class="kr-card">
      <div class="kr-star">★</div>
      <h2>Geschafft!</h2>
      <p class="kr-time" id="krTime">Super gefahren!</p>
      <div class="kr-trophy-slot" id="krTrophySlot"></div>
      <div class="kr-btns">
        <button type="button" class="kr-b1" id="krAgain">Nochmal fahren</button>
        <button type="button" class="kr-b2" id="krOther">Anderes Level wählen</button>
        <button type="button" class="kr-b3" id="krClassic">Zu World Race (normal)</button>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button type="button" id="krAccountBtn" style="flex:1;background:#121c26;color:#fff;border-radius:10px;border:none;padding:11px;font:700 13px system-ui,sans-serif;cursor:pointer;min-height:40px">👤 Konto / Login</button>
        <button type="button" id="krBoardBtn" style="flex:1;background:#121c26;color:#f2c230;border-radius:10px;border:none;padding:11px;font:700 13px system-ui,sans-serif;cursor:pointer;min-height:40px">🏆 Bestenliste</button>
      </div>
    </div>`;
  document.body.appendChild(resultOverlay);

  function updateToggles() {
    const gasTxt = kids.autoGas ? 'Auto-Gas: AN' : 'Auto-Gas: aus';
    const asTxt = kids.assist ? 'Lenkhilfe: AN' : 'Lenkhilfe: aus';
    menu.querySelector('#kmToggleGas').textContent = gasTxt;
    menu.querySelector('#kmToggleAssist').textContent = asTxt;
    menu.querySelector('#kmToggleGas').classList.toggle('off', !kids.autoGas);
    menu.querySelector('#kmToggleAssist').classList.toggle('off', !kids.assist);
    const gfxOn = window.__wrKidsGfx ? window.__wrKidsGfx.isEnabled() : true;
    const gb = menu.querySelector('#kmToggleGfx');
    if (gb) {
      gb.textContent = gfxOn ? 'Comic-Look: AN' : 'Comic-Look: aus';
      gb.classList.toggle('off', !gfxOn);
    }
    hudBar.querySelector('[data-k="gas"]').textContent = gasTxt;
    hudBar.querySelector('[data-k="assist"]').textContent = asTxt;
    hudBar.querySelector('[data-k="gas"]').classList.toggle('off', !kids.autoGas);
    hudBar.querySelector('[data-k="assist"]').classList.toggle('off', !kids.assist);
  }

  // Engine session rules override for Kids (0 penalties, short countdown, no off-road/wrong-way flags)
  const eng = (window as any).__engine;
  if (eng && eng.createStageRunController && !eng.__wrKidsWrapped) {
    const origFactory = eng.createStageRunController;
    eng.createStageRunController = function (opts: any) {
      if (kids.active && opts) {
        opts = {
          ...opts,
          rules: {
            ...(opts.rules || {}),
            countdown: 2.2,
            resetPenalty: 0,
            falseStart: 0,
            offRoadMargin: 500,
            controlMargin: 99999,
            cutMargin: 99999,
            cutSaves: 1e9,
            jumpLength: 1e9,
            wrongWayAfter: 1e9,
            wrongWaySpeed: -1e9,
            stuckAfter: 1e9,
            stuckSpeed: -1,
            rolledAfter: 1e9,
            resetCooldown: 0,
          },
        };
      }
      return origFactory(opts);
    };
    eng.__wrKidsWrapped = true;
  }

  // Input update hook for Auto-Gas + Smart Steering (pure pursuit on track centerline)
  function purePursuitSteer(out: any) {
    const actor = rally.g && rally.g.actor;
    const st = rally.flow && rally.flow.stage;
    const v = actor && actor.v;
    if (!actor || !v || !st || !st.x || !st.z) return 0;
    const q = v.quat;
    if (!q) return 0;
    const fx = 2 * (q[0] * q[2] + q[3] * q[1]);
    const fz = 1 - 2 * (q[0] * q[0] + q[1] * q[1]);
    const speed = Math.max(0, v.speed || 0);
    // Max curvature over next 25 m for braking BEFORE hairpins
    let maxK = 0;
    if (st.k) {
      for (let d = 5; d <= 26; d += 3) {
        const ii = clamp(Math.round((actor.s || 0) + d), 0, st.k.length - 1);
        const ak = Math.abs(st.k[ii] || 0);
        if (ak > maxK) maxK = ak;
      }
    }
    const look = clamp(speed * 0.85 + 6, maxK > 0.012 ? 9 : 11, maxK > 0.012 ? 14 : 24);
    const idx = clamp(Math.round((actor.s || 0) + look), 0, (st.n || st.x.length) - 1);
    const tx = st.x[idx], tz = st.z[idx];
    const dx = tx - v.pos[0], dz = tz - v.pos[2];
    const wantYaw = Math.atan2(dx, dz), curYaw = Math.atan2(fx, fz);
    let diff = wantYaw - curYaw;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    const steerCmd = clamp(-diff * 2.3, -1, 1);
    const d = Number(actor.d) || 0;
    const blend = 0.24 + 0.76 * clamp(Math.abs(d) / 4.5, 0, 1);
    out.steer = clamp((out.steer || 0) * (1 - blend) + steerCmd * blend, -1, 1);
    out.analog = true;
    // Target cornering speed from lateral accel budget ~3.2 m/s^2 (gentle & safe)
    const cap = maxK > 0.0015 ? Math.sqrt(3.2 / maxK) : 25;
    return clamp(cap, 8.5, 25);
  }

  const input = rally.input;
  if (input && typeof input.update === 'function' && !input.__wrKidsWrapped) {
    const origUpdate = input.update.bind(input);
    input.update = function (dt: number, spd: number) {
      const out = origUpdate(dt, spd);
      if (kids.active && rally.ui && rally.ui.screen === 'hud') {
        const v = rally.g && rally.g.actor && rally.g.actor.v;
        if (v) {
          const boost = window.__wrKidsGfx && window.__wrKidsGfx.getBoost ? window.__wrKidsGfx.getBoost() : 0;
          let cap = boost > 0 ? 33 : 25;
          if (kids.assist) {
            const curveCap = purePursuitSteer(out) || 25;
            cap = boost > 0 ? Math.max(curveCap * 1.3, 24) : curveCap;
          }
          if (kids.autoGas && (out.brake || 0) < 0.1) {
            if (v.settings && v.settings.autoGear === false) v.settings.autoGear = true;
            const thr = boost > 0 ? Math.max(0.7, speedCapThrottle(v.speed || 0, cap)) : speedCapThrottle(v.speed || 0, cap);
            out.throttle = Math.max(out.throttle || 0, thr);
            out.analog = true;
          }
        }
      }
      return out;
    };
    input.__wrKidsWrapped = true;
  }

  let lastPersistedAutoGear = true;
  function ensureKidsAutoGear(persist = false) {
    if (!kids.autoGas) return;
    try {
      if (rally.ui && rally.ui.settings) rally.ui.settings.autoGear = true;
      const v = rally.g && rally.g.actor && rally.g.actor.v;
      if (v && v.settings) v.settings.autoGear = true;
      if (persist || lastPersistedAutoGear !== true) {
        lastPersistedAutoGear = true;
        if (rally.store && rally.store.settings && rally.store.saveSettings) {
          const cur = Object.assign({}, rally.store.settings(), { autoGear: true });
          rally.store.saveSettings(cur);
        }
      }
    } catch {}
  }

  function speedCapThrottle(speed: number, cap: number): number {
    if (speed < cap - 1.5) return 0.85;
    return clamp(0.85 * (1 - (speed - (cap - 1.5)) / 4), 0, 0.85);
  }

  // Auto-recovery when stuck for a while (0 penalty via rules)
  let stuckT = 0;
  let lastS = 0;
  function tickRecovery(dt: number) {
    if (!kids.active || !rally.ui || rally.ui.screen !== 'hud' || kids.menuOpen || chooser.classList.contains('on') || resultOverlay.classList.contains('on')) {
      stuckT = 0;
      return;
    }
    try {
      const actor = rally.g && rally.g.actor;
      const run = rally.state() && rally.state().run;
      if (!actor || !actor.v || !run || run.phase !== 'running') { stuckT = 0; return; }
      const v = actor.v;
      const slowCrawl = Math.abs(v.speed || 0) < 3.2 && (v.throttle || 0) < 0.2;
      if (Math.abs(actor.s - lastS) < 0.9 || slowCrawl || Math.abs(v.speed || 0) < 0.8) stuckT += dt;
      else stuckT = 0;
      lastS = actor.s;
      if (stuckT >= 2.4) {
        stuckT = 0;
        v.hold = false;
        if (rally.flow && rally.flow.handle) rally.flow.handle({ type: 'command', name: 'reset' });
        try { rally.theatre && rally.theatre.cams && rally.theatre.cams.snap && rally.theatre.cams.snap(); } catch {}
        lastS = rally.g && rally.g.actor ? rally.g.actor.s : 0;
      }
    } catch {}
  }
  setInterval(() => tickRecovery(0.25), 250);

  function syncKidsVisibility() {
    kids.menuOpen = menu.classList.contains('on');
    kids.chooserOpen = chooser.classList.contains('on');
    document.body.classList.toggle('wr-kids-active', kids.active);
    const onHud = kids.active && rally.ui && rally.ui.screen === 'hud' && !kids.menuOpen && !chooser.classList.contains('on') && !resultOverlay.classList.contains('on');
    hudBar.classList.toggle('on', onHud);
    if (kids.active && rally.ui && rally.ui.screen === 'results') kids.inRun = false;
    if (kids.active && rally.ui && rally.ui.screen === 'results' && !kids.menuOpen && !chooser.classList.contains('on')) {
      if (!resultOverlay.classList.contains('on')) showKidsResult();
    } else {
      resultOverlay.classList.remove('on');
    }
  }
  setInterval(syncKidsVisibility, 300);

  function clearHeldKeys() {
    try { if (rally.input && rally.input.held && rally.input.held.clear) rally.input.held.clear(); } catch {}
    try { (window as any).__wrTouch && (window as any).__wrTouch.releaseAll(); } catch {}
  }

  function openChooser() {
    kids.chooserOpen = true;
    kids.menuOpen = false;
    menu.classList.remove('on');
    resultOverlay.classList.remove('on');
    if (rally.ui && rally.ui.screen === 'hud') holdCar(true);
    clearHeldKeys();
    chooser.classList.add('on');
    chooser.setAttribute('tabindex', '-1');
    try { chooser.focus({ preventScroll: true }); } catch {}
  }

  function closeChooser() {
    kids.chooserOpen = false;
    chooser.classList.remove('on');
  }

  function holdCar(on: boolean) {
    try {
      if (rally.g && rally.g.actor && rally.g.actor.v) {
        rally.g.actor.v.hold = on;
        if (!on) rally.g.actor.v.hold = false;
      }
    } catch {}
  }

  async function setMode(mode: 'classic' | 'kids') {
    kids.active = mode === 'kids';
    kids.currentCourse = null;
    kids.inRun = false;
    if (mode === 'kids') {
      closeChooser();
      ensureKidsAutoGear(true);
      const t = (window as any).__wrTouch;
      const isTouch = navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
      if (isTouch && t) t.enable();
      if (rally.ui.screen === 'hud' || rally.ui.screen === 'pause') {
        try { rally.flow.handle({ type: 'menu' }); } catch {}
      }
      openKidsMenu(false);
    } else {
      closeChooser();
      kids.menuOpen = false;
      menu.classList.remove('on');
      resultOverlay.classList.remove('on');
      hudBar.classList.remove('on');
      holdCar(false);
      try { await rally.page('menu'); } catch (e) { try { rally.flow.go('menu'); } catch {} }
    }
  }

  function openKidsMenu(hold = true) {
    kids.menuOpen = true;
    kids.currentCourse = kids.currentCourse || null;
    resultOverlay.classList.remove('on');
    const scr = rally.ui ? rally.ui.screen : '';
    const fromRun = !!(kids.active && kids.inRun && (scr === 'hud' || scr === 'pause'));
    menu.dataset.resume = fromRun ? '1' : '0';
    if (fromRun && hold && scr === 'hud') holdCar(true);
    clearHeldKeys();
    (menu.querySelector('#kmCloseMenuBtn') as HTMLElement).style.display = fromRun ? '' : 'none';
    updateToggles();
    menu.classList.add('on');
    menu.setAttribute('tabindex', '-1');
    try { menu.focus({ preventScroll: true }); } catch {}
  }

  async function startKidsLevel(courseId: string) {
    kids.currentCourse = courseId;
    kids.active = true;
    kids.menuOpen = false;
    menu.classList.remove('on');
    chooser.classList.remove('on');
    resultOverlay.classList.remove('on');
    holdCar(false);
    updateToggles();
    try {
      await rally.drive({ course: courseId, reverse: false, condition: 'clear', car: 'vesper' });
      kids.active = true;
      kids.inRun = true;
      lastPersistedAutoGear = false;
      ensureKidsAutoGear(true);
      // Ensure clean road placement slightly after line & skip long arrival if holding
      const isTouch = navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
      if (isTouch && (window as any).__wrTouch) (window as any).__wrTouch.enable();
    } catch (e) {
      console.error('Kids level start failed:', e);
      openKidsMenu(false);
    }
  }

  function showKidsResult() {
    resultOverlay.classList.add('on');
    let timeTxt = 'Super gefahren – starke Fahrt!';
    if (Number.isFinite(kids.lastTime)) {
      const s = kids.lastTime;
      const m = Math.floor(s / 60);
      const rem = (s - m * 60).toFixed(1).padStart(4, '0');
      timeTxt = `Deine Zeit: ${m}:${rem} Min – starke Fahrt!`;
    }
    resultOverlay.querySelector('#krTime').textContent = timeTxt;
    try { window.dispatchEvent(new CustomEvent('wr-trophy')); } catch {}
  }

  const BLOCKED_CLASSIC_SCREENS = new Set(['menu', 'select', 'garage', 'weekend', 'service', 'standings', 'podium', 'settings', 'controls']);
  if (rally.ui && typeof rally.ui.show === 'function') {
    const prevShow = rally.ui.show.bind(rally.ui);
    rally.ui.show = function (name: string, data: any, ...rest: any[]) {
      const out = prevShow(name, data, ...rest);
      try {
        if (name === 'results' && data && data.result && data.result.me && Number.isFinite(data.result.me.time)) {
          kids.lastTime = data.result.me.time;
        }
        if (kids.active && !menu.classList.contains('on') && !chooser.classList.contains('on') && !(window as any).__wrAuthGate?.isOpen?.()) {
          const modalOpen = document.getElementById('wrModalRoot') && document.getElementById('wrModalRoot').classList.contains('on');
          if (!modalOpen && name === 'pause') {
            // Kids mode uses Kids menu as pause screen, never classic "Einzelrennen/Abandon" sheet
            openKidsMenu(true);
          } else if (!modalOpen && BLOCKED_CLASSIC_SCREENS.has(name)) {
            kids.inRun = false;
            openKidsMenu(false);
          }
        }
      } catch {}
      return out;
    };
  }

  function closeKidsMenuAndResume() {
    kids.menuOpen = false;
    menu.classList.remove('on');
    if (rally.ui && rally.ui.screen === 'pause') {
      try { rally.flow.handle({ type: 'resume' }); } catch {}
    }
    holdCar(false);
  }

  chooser.querySelector('#mcPickClassic').addEventListener('click', () => setMode('classic'));
  chooser.querySelector('#mcPickKids').addEventListener('click', () => setMode('kids'));

  menu.querySelector('#kmModeChooserBtn').addEventListener('click', () => { openChooser(); });
  menu.querySelector('#kmCloseMenuBtn').addEventListener('click', closeKidsMenuAndResume);

  const openKidsAccount = () => {
    try { (window as any).__wrCloud && (window as any).__wrCloud.openAccount(); } catch {}
  };
  const openKidsBoard = () => {
    try {
      const c = (window as any).__wrCloud;
      if (c) c.openLeaderboard('board', { course: kids.currentCourse || 'bavaria', reverse: '0', mode: 'kids' });
    } catch {}
  };
  menu.querySelector('#kmAccountBtn').addEventListener('click', openKidsAccount);
  menu.querySelector('#kmBoardBtn').addEventListener('click', openKidsBoard);
  resultOverlay.querySelector('#krAccountBtn').addEventListener('click', openKidsAccount);
  resultOverlay.querySelector('#krBoardBtn').addEventListener('click', openKidsBoard);
  setInterval(() => {
    try {
      const c = (window as any).__wrCloud;
      const u = c && c.getUser ? c.getUser() : null;
      const label = u && u.displayName ? `👤 ${u.displayName}` : '👤 Konto / Login';
      const b1 = menu.querySelector('#kmAccountBtn') as HTMLElement;
      if (b1 && b1.textContent !== label) b1.textContent = label;
      const b2 = resultOverlay.querySelector('#krAccountBtn') as HTMLElement;
      if (b2 && b2.textContent !== label) b2.textContent = label;
      (menu.querySelector('#kmLogoutBtn') as HTMLElement).style.display = u ? '' : 'none';
      const ml = chooser.querySelector('#mcAcctLabel') as HTMLElement;
      if (ml) ml.textContent = u ? (u.isGuest ? `Gast: ${u.displayName}` : `Angemeldet als ${u.displayName}`) : 'Nicht eingeloggt';
      (chooser.querySelector('#mcLogoutBtn') as HTMLElement).style.display = u ? '' : 'none';
      (chooser.querySelector('#mcBackKids') as HTMLElement).style.display = kids.active ? '' : 'none';
    } catch {}
  }, 500);

  chooser.querySelector('#mcAcctBtn').addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); openKidsAccount(); });
  chooser.querySelector('#mcBoardBtn').addEventListener('click', (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    try { const c = (window as any).__wrCloud; if (c && c.openLeaderboard) c.openLeaderboard('board'); } catch {}
  });
  chooser.querySelector('#mcBackKids').addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); closeChooser(); openKidsMenu(false); });
  chooser.querySelector('#mcLogoutBtn').addEventListener('click', (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    try { (window as any).__wrCloud && (window as any).__wrCloud.logoutToGate(); } catch {}
  });
  menu.querySelector('#kmLogoutBtn').addEventListener('click', (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    try { (window as any).__wrCloud && (window as any).__wrCloud.logoutToGate(); } catch {}
  });

  menu.querySelectorAll('.km-card').forEach((card: HTMLElement) => {
    card.addEventListener('click', (ev: MouseEvent) => {
      const c = card.dataset.course;
      if (c) startKidsLevel(c);
    });
    card.addEventListener('keydown', (ev: KeyboardEvent) => {
      if (ev.code === 'Enter' || ev.code === 'Space') {
        ev.preventDefault();
        startKidsLevel(card.dataset.course);
      }
    });
  });

  menu.querySelector('#kmToggleGas').addEventListener('click', (e) => {
    e.stopPropagation();
    kids.autoGas = !kids.autoGas;
    if (kids.autoGas) ensureKidsAutoGear(true);
    updateToggles();
  });
  menu.querySelector('#kmToggleAssist').addEventListener('click', (e) => {
    e.stopPropagation();
    kids.assist = !kids.assist;
    updateToggles();
  });
  menu.querySelector('#kmToggleGfx').addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.__wrKidsGfx) {
      window.__wrKidsGfx.isEnabled() ? window.__wrKidsGfx.disable() : window.__wrKidsGfx.enable();
      window.__wrKidsGfx.reapply && window.__wrKidsGfx.reapply();
    }
    updateToggles();
  });

  hudBar.querySelectorAll('button[data-k]').forEach((b: HTMLElement) => {
    b.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const k = b.dataset.k;
      if (k === 'gas') { kids.autoGas = !kids.autoGas; if (kids.autoGas) ensureKidsAutoGear(true); }
      else if (k === 'assist') kids.assist = !kids.assist;
      else if (k === 'menu') openKidsMenu(true);
      updateToggles();
    });
  });

  resultOverlay.querySelector('#krAgain').addEventListener('click', () => {
    if (kids.currentCourse) startKidsLevel(kids.currentCourse);
    else openKidsMenu(false);
  });
  resultOverlay.querySelector('#krOther').addEventListener('click', () => {
    kids.inRun = false;
    openKidsMenu(false);
  });
  resultOverlay.querySelector('#krClassic').addEventListener('click', () => { resultOverlay.classList.remove('on'); openChooser(); });
  resultOverlay.querySelector('#krClassic').textContent = 'Spielart wählen (Kids / Classic)';

  // Wire "Modus wechseln" button in social card to chooser (button added by cloudSocial)
  const wireSwitchBtn = () => {
    const sw = document.getElementById('wrBtnModeSwitch');
    if (sw && !sw.__wrKidsWired) {
      sw.__wrKidsWired = true;
      sw.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        openChooser();
      });
    }
  };
  setInterval(wireSwitchBtn, 400);
  wireSwitchBtn();

  // Keyboard shield: native menu/key handlers on window never fire while a custom shell overlay is open
  function isTypingTarget(t: any): boolean {
    return !!(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable));
  }
  for (const rootEl of [chooser, menu, resultOverlay]) {
    rootEl.addEventListener('keydown', (ev: KeyboardEvent) => {
      ev.stopPropagation();
      if (rootEl === menu && ev.code === 'Escape') {
        ev.preventDefault();
        if (menu.dataset.resume === '1') closeKidsMenuAndResume();
      }
    });
  }
  window.addEventListener('keydown', (ev: KeyboardEvent) => {
    const modal = document.getElementById('wrModalRoot');
    const auth = document.getElementById('wrAuthGate');
    const top: HTMLElement | null = (modal && modal.classList.contains('on')) ? modal
      : (auth && auth.classList.contains('on')) ? auth
      : chooser.classList.contains('on') ? chooser
      : menu.classList.contains('on') ? menu
      : resultOverlay.classList.contains('on') ? resultOverlay : null;
    if (!top) return;
    try { if (rally.credits && rally.credits.isOpen) return; } catch {}
    if (top.contains(ev.target as Node)) return;
    if (ev.code === 'Tab') return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
  }, true);

  const SITEMAP_NODES = {
    auth: 'Anmeldung / Registrierung (#wrAuthGate) – erster Bildschirm',
    chooser: 'Spielart wählen (#wrModeChooser): World Race oder World Race Kids',
    classicMenu: 'Klassik-Hauptmenü (Einzelrennen, Rallye-Wochenende, Garage, Einstellungen, Steuerung)',
    classicSelect: 'Einzelrennen – Strecke & Bedingungen (select)',
    classicWeekend: 'Rallye-Wochenende (weekend)',
    garage: 'Garage (garage)',
    briefing: 'Start-/Streckenvorschau (briefing)',
    kidsMenu: 'Kids-Streckenauswahl / Kids-Pause (#wrKidsMenu)',
    hud: 'Fahrt auf der Strecke (hud; im Kids-Modus mit Kids-HUD)',
    pause: 'Klassische Pause (pause – im Kids-Modus automatisch durch Kids-Menü ersetzt)',
    results: 'Ergebnis (Classic: natives Ergebnis + #wrTrophyCard; Kids: #wrKidsResult)',
    podium: 'Wochenend-Podium / Gesamtwertung (standings/service/podium)',
    accountModal: 'Konto, Passkey (Face ID/Windows Hello), Logout & Cloud-Saves (#wrModalRoot)',
    boardModal: 'Bestenlisten (Classic/Kids) & Statistiken (#wrModalRoot)',
  };
  const SITEMAP_LINKS = [
    ['auth', 'Weiter / Login / Registrieren / Gast', 'chooser (oder Kids-Menü/Pause, wenn aus Pause aufgerufen)'],
    ['auth', 'Bestenlisten (#wrAuthBoardBtn)', 'boardModal (liegt mit z 148 über AuthGate z 126; Schließen kehrt zu auth zurück)'],
    ['auth', 'Abmelden (aus eingeloggtem Zustand)', 'auth (Session gelöscht)'],
    ['chooser', 'World Race spielen (#mcPickClassic)', 'classicMenu (kids.active=false)'],
    ['chooser', 'Kids-Modus starten (#mcPickKids)', 'kidsMenu (kids.active=true, kids.inRun=false)'],
    ['chooser', 'Konto / Passkey (#mcAcctBtn)', 'accountModal'],
    ['chooser', 'Bestenliste (#mcBoardBtn)', 'boardModal (über Chooser, Schließen kehrt zum Chooser zurück)'],
    ['chooser', 'Abmelden (#mcLogoutBtn)', 'auth'],
    ['kidsMenu', 'Level-Karte / Los geht’s (#data-go / km-card)', 'hud (Kids-Strecke startKidsLevel, kids.inRun=true)'],
    ['kidsMenu', 'Weiterfahren (#kmCloseMenuBtn, nur aus laufender Kids-Fahrt)', 'hud (resume, kids.menuOpen=false)'],
    ['kidsMenu', 'Strecken / Auto-Gas / Lenkhilfe im Kids-HUD', 'bleibt Kids (kids.inRun unverändert)'],
    ['kidsMenu', 'Modus wechseln (#kmModeChooserBtn)', 'chooser'],
    ['kidsMenu', 'Konto (#kmAccountBtn) / Abmelden (#kmLogoutBtn)', 'accountModal / auth'],
    ['hud (Kids)', 'Escape oder Pause', 'Kids-Menü (Kids-Pause) – klassisches Pause-Sheet wird abgefangen'],
    ['hud (Kids)', 'Ziel erreicht (results)', 'Kids-Ergebnis (#wrKidsResult) + automatischer Leaderboard-Upload (mode=kids)'],
    ['results (Kids)', 'Nochmal fahren (#krAgain)', 'hud (gleiche Kids-Strecke)'],
    ['results (Kids)', 'Anderes Level wählen (#krOther)', 'kidsMenu (OHNE native leave/select!)'],
    ['results (Kids)', 'Spielart wählen (#krClassic)', 'chooser (kids.active bleibt true; #mcBackKids -> kidsMenu, explizites #mcPickClassic -> classicMenu)'],
    ['results (Classic)', 'Trophäe: Bestenliste öffnen', 'boardModal (Kurs & Modus vorgewählt)'],
    ['results (Classic)', 'Nächste Strecke / Wiederholen (nativ)', 'classicSelect / briefing (Classic)'],
    ['classicMenu', 'Einzelrennen', 'classicSelect'],
    ['classicMenu', 'Rallye-Wochenende', 'classicWeekend'],
    ['classicMenu', 'Garage / Einstellungen / Steuerung', 'garage / settings / controls'],
    ['classicSelect', 'Fahren (drive)', 'briefing -> hud'],
    ['hud (Classic)', 'Ziel / Aufgeben', 'results'],
    ['pause (Classic)', 'Weiter', 'hud (Classic)'],
    ['pause (Classic)', 'Prüfung aufgeben (Abandon)', 'results (oder classicSelect bei Startabbruch ohne Schaden)'],
    ['accountModal', 'Logout im Dialog ([data-act=logout])', 'bleibt accountModal mit Login-Formular (kontoübergreifendes Wechseln)'],
    ['accountModal', 'Face ID/Windows Hello für dieses Konto ([data-act=pk-attach])', 'bleibt im selben Konto (Passkey angehängt)'],
  ];
  function computeNavScreen(): string {
    const on = (id: string) => { const el = document.getElementById(id); return !!(el && el.classList.contains('on')); };
    if (on('wrModalRoot')) {
      const t = document.getElementById('wrModalTitle');
      return t && /Bestenlisten/.test(t.textContent || '') ? 'boardModal' : 'accountModal';
    }
    if (on('wrAuthGate')) return 'auth';
    if (on('wrModeChooser')) return 'chooser';
    if (on('wrKidsMenu')) return 'kidsMenu';
    if (on('wrKidsResult')) return 'results (Kids)';
    const scr = (rally.ui && rally.ui.screen) || 'title';
    if (scr === 'hud') return kids.active ? 'hud (Kids)' : 'hud (Classic)';
    if (scr === 'results') return kids.active ? 'results (Kids)' : 'results (Classic)';
    return scr;
  }

  const api = {
    isActive: () => kids.active,
    openChooser,
    openKidsMenu: () => openKidsMenu(true),
    setMode,
    startKidsLevel,
    currentCourse: () => kids.currentCourse,
    tickRecovery,
    suppressSocialBar: () => kids.active || kids.chooserOpen,
    state: () => ({ ...kids }),
    sitemap: () => ({ current: computeNavScreen(), nodes: SITEMAP_NODES, links: SITEMAP_LINKS, kidsActive: kids.active }),
  };
  (window as any).__wrKids = api;
  (window as any).__wrSitemap = api.sitemap;

  // Show chooser on load unless direct #drive= link was used
  const directDrive = (location.hash || '').includes('drive=');
  if (!directDrive) openChooser();

  return api;
}
