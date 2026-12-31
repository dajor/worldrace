// @ts-nocheck
export function installArcadeTheme(rally: any): any {
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.has('fresh')) {
    const api = { enabled: () => false, skipped: true };
    (window as any).__wrArcadeTheme = api;
    return api;
  }

  const css = `
@font-face{font-family:'Russo One';font-style:normal;font-weight:400;font-display:swap;src:url('fonts/russo-one-latin.woff2') format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Russo One';font-style:normal;font-weight:400;font-display:swap;src:url('fonts/russo-one-latin-ext.woff2') format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
#wrModeChooser .mc-title{font-family:'Russo One',system-ui,sans-serif;font-weight:400;color:#ffc800;letter-spacing:.03em;text-shadow:0 3px 0 #12181b,0 8px 24px rgba(0,0,0,.55)}
body.wr-arcade-menu .sf h1,body.wr-arcade-menu .sf h2{font-family:'Russo One','Archivo SF',Archivo,sans-serif;font-weight:400;letter-spacing:.02em}
body.wr-arcade-menu .sf .head{background:#12181b;color:#f4f2ea;border-bottom:6px solid #ffc800;box-shadow:inset 0 -2px 0 #c81e27}
body.wr-arcade-menu .sf .head h1,body.wr-arcade-menu .sf .head h2{color:#ffc800;transform:skew(-3deg);transform-origin:left bottom}
body.wr-arcade-menu .sf .head .fact{color:#c9d3d8}
body.wr-arcade-menu .sf .head .fact b{color:#ffc800}
body.wr-arcade-menu .sf .go{font-family:'Russo One','Archivo SF',sans-serif;font-weight:400;background:#12181b;color:#ffc800;border-left:10px solid #c81e27;letter-spacing:.02em}
body.wr-arcade-menu .sf .go .chev{color:#ffc800}
body.wr-arcade-menu .sf .acts .act:first-child{font-family:'Russo One','Archivo SF',sans-serif;font-weight:400;background:#c81e27;color:#fff;letter-spacing:.02em}
body.wr-arcade-menu .sf .acts .act[data-focus="1"],body.wr-arcade-menu .sf .acts .act.on{outline:4px solid #ffc800;outline-offset:-4px}
body.wr-arcade-menu .sf .tag{background:#ffc800;color:#12181b;font-weight:800}
body.wr-arcade-menu .sf .side h2 .tag{background:#0a7d42;color:#fff;padding:4px 12px;border-radius:6px}
body.wr-arcade-menu .sf .side h2 .tag::before{content:"🏆 ";font-size:15px}
body.wr-arcade-menu .sf .sec > h2{border-left:7px solid #ffc800;padding-left:14px}
`;

  const st = document.createElement('style');
  st.id = 'wrArcadeCss';
  st.textContent = css;
  document.head.appendChild(st);

  const menuScreens = new Set(['title', 'menu', 'garage', 'select', 'weekend', 'settings', 'controls', 'briefing', 'service', 'standings', 'podium', 'results', 'pause']);

  function sync() {
    try {
      const sc = rally.ui && rally.ui.screen;
      const inKids = !!document.body.classList.contains('wr-kids-active');
      const on = menuScreens.has(sc) && !inKids && !document.getElementById('wrKidsMenu')?.classList.contains('on');
      document.body.classList.toggle('wr-arcade-menu', !!on);
    } catch {}
  }

  setInterval(sync, 250);
  sync();

  const api = {
    enabled: () => document.body.classList.contains('wr-arcade-menu'),
    skipped: false,
    sync,
  };
  (window as any).__wrArcadeTheme = api;
  return api;
}
