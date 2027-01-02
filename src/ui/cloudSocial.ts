// @ts-nocheck
import { startRegistration, startAuthentication, browserSupportsWebAuthn } from '@simplewebauthn/browser';

const TOKEN_KEY = 'wr.session';
const USER_KEY = 'wr.user';
const NICK_KEY = 'wr.nickname';

const COURSE_LABELS: Record<string, string> = {
  bavaria: 'Bavarian Alps (Bayern)',
  srilanka: 'Colombo – Galle (Sri Lanka)',
  forest: 'Wald-Rallye (Forest)',
  snow: 'Schnee-Pass (Snow)',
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
  let boardState = { course: 'srilanka', reverse: '0', mode: 'classic' };
  let boardTouched = false;
  const lastSubmitByKey = new Map<string, number>();
  const drivePingedUsers = new Set<string>();

  let trophyState: any = { status: 'idle' };
  let trophyDismissedFor: string | null = null;
  let trophyLastPayload: any = null;
  let trophyMsgState: any = { kind: 'idle', text: '' };
  let trBtnResetTimer: any = null;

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
#wrModalRoot{position:fixed;left:0;right:0;top:var(--wr-vt,0px);height:var(--wr-vh,100dvh);z-index:148;display:none;align-items:center;justify-content:center;background:rgba(6,9,12,.84);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f2f0ea;padding:14px;overflow:hidden}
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
.wr-in{background:#0b0f13;border:1px solid rgba(255,255,255,.2);color:#f2f0ea;border-radius:8px;padding:10px 12px;font-size:14px;min-width:0;flex:1;outline:none;box-sizing:border-box}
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
.wr-stats-six{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:14px}
@media(max-width:520px){.wr-stats-six{grid-template-columns:repeat(2,minmax(0,1fr))}}
.wr-stat{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:12px}
.wr-stat b{display:block;font-size:22px;color:#f2c230;margin-bottom:3px}
.wr-stat span{font-size:11px;color:#9aa6ad;text-transform:uppercase;letter-spacing:.5px}
.wr-community{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px}
.wr-cbox{background:linear-gradient(180deg,rgba(242,194,48,.10),rgba(255,255,255,.03));border:1px solid rgba(242,194,48,.25);border-radius:10px;padding:10px 8px;text-align:center;min-width:0}
.wr-cbox.hi{background:rgba(242,194,48,.18);border-color:rgba(242,194,48,.55)}
.wr-cbox b{display:block;font-size:22px;font-weight:800;color:#f2c230;line-height:1.1}
.wr-cbox span{display:block;font-size:11px;font-weight:700;color:#f2f0ea;margin-top:4px}
.wr-cbox small{display:block;font-size:10px;color:#9aa6ad;margin-top:2px;line-height:1.2}
@media(max-width:600px){.wr-cbox{padding:8px 4px}.wr-cbox b{font-size:19px}.wr-cbox span{font-size:10px}.wr-cbox small{font-size:9px}}
.wr-save{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.08);flex-wrap:wrap}
.wr-save small{color:#9aa6ad;display:block;font-size:11px}
@media(max-width:600px){.wr-in{min-width:100%}.wr-body{padding:14px}}

.wr-top10-tag{display:inline-block;padding:1px 6px;border-radius:5px;background:rgba(242,194,48,.22);color:#f2c230;font-size:10px;font-weight:800;margin-left:4px}
.wr-table tr.top10 td{background:rgba(242,194,48,.05)}
.wr-table tr.me td{background:rgba(242,194,48,.2)!important;border-top:1px solid rgba(242,194,48,.45);border-bottom:1px solid rgba(242,194,48,.45)}
.wr-table tr.me td:first-child{border-left:3px solid #f2c230}
#wrTrophyCard{position:fixed;z-index:111;width:min(330px,calc(100vw - 20px));max-height:min(440px,calc(var(--wr-vh,100dvh) - 20px));background:linear-gradient(165deg,#1c232b,#10151a);border:2px solid #f2c230;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 0 4px rgba(242,194,48,.12);color:#f5f2ea;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;padding:14px 14px 12px;box-sizing:border-box;display:none;overflow:auto}
#wrTrophyCard.on{display:block}
.wr-tr-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.wr-tr-kicker{font:800 10px/1.2 system-ui,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:#f2c230}
.wr-tr-x{width:36px;height:36px;min-width:36px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-size:20px;cursor:pointer;line-height:1}
.wr-tr-title{font:800 20px/1.15 system-ui,sans-serif;margin:0 0 6px;color:#fff}
.wr-tr-medal{font-size:40px;line-height:1.05;text-align:center;margin:2px 0 4px;filter:drop-shadow(0 4px 10px rgba(242,194,48,.35))}
.wr-tr-name-big{text-align:center;font:900 19px/1.2 system-ui,sans-serif;color:#f2c230;word-break:break-word;margin:2px 0}
.wr-tr-time-big{text-align:center;font:800 15px/1.3 system-ui,sans-serif;color:#e7eef3;margin-bottom:8px}
.wr-tr-pills{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-bottom:8px}
.wr-tr-pill{background:rgba(35,163,74,.22);color:#b9f4cb;border:1px solid rgba(90,210,130,.4);border-radius:999px;padding:3px 9px;font-size:11px;font-weight:700}
.wr-tr-pill.gold{background:rgba(242,194,48,.2);color:#ffe28a;border-color:rgba(242,194,48,.5)}
.wr-tr-list{max-height:170px;overflow:auto;border-radius:10px;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.1);margin:6px 0 8px}
.wr-tr-row{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:6px;padding:6px 9px;font-size:12px;border-bottom:1px solid rgba(255,255,255,.06)}
.wr-tr-row:last-child{border-bottom:none}
.wr-tr-row.me{background:rgba(242,194,48,.22);font-weight:800;color:#ffe38c}
.wr-tr-row .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wr-tr-row .tm{font-variant-numeric:tabular-nums;font-weight:700}
.wr-tr-form{display:flex;gap:6px;margin:6px 0}
.wr-tr-form input{flex:1;min-width:0;font-size:16px;padding:9px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.25);background:#0b0f13;color:#fff;box-sizing:border-box}
.wr-tr-form button{border:none;border-radius:9px;background:#f2c230;color:#14181a;font:800 12px system-ui,sans-serif;padding:0 11px;min-height:40px;cursor:pointer;touch-action:manipulation}
.wr-tr-actions{display:flex;gap:6px;margin-top:6px}
.wr-tr-actions button{flex:1;border:none;border-radius:10px;padding:10px 8px;min-height:40px;font:800 12px system-ui,sans-serif;cursor:pointer;touch-action:manipulation;background:rgba(255,255,255,.12);color:#fff}
.wr-tr-actions button.pri{background:#23a34a;color:#fff}
.wr-tr-msg{font-size:12px;text-align:center;min-height:16px;margin:3px 0;color:#b7c3cb}
.wr-tr-msg.err{color:#ffb3a6}
.wr-tr-msg.ok{color:#9ce2a8}
.wr-tr-hint{font-size:11px;color:#aab6bf;text-align:center;margin:4px 0;line-height:1.35}
@media (max-height:500px){
  #wrTrophyCard{padding:9px 11px;width:min(310px,calc(100vw - 16px))}
  .wr-tr-medal{font-size:24px;display:inline-block;margin-right:6px}
  .wr-tr-title{font-size:15px;display:inline;margin:0}
  .wr-tr-name-big{font-size:15px;margin:1px 0}
  .wr-tr-time-big{font-size:12px;margin-bottom:4px}
  .wr-tr-pills{display:none}
  .wr-tr-list{max-height:88px;margin:4px 0}
  .wr-tr-row{padding:4px 7px;font-size:11px}
  .wr-tr-hint{display:none}
}

@media (orientation:landscape) and (max-height:540px){
  #wrKidsResult{padding:6px 10px}
  #wrKidsResult .kr-card{max-width:780px;padding:8px 12px;border-radius:16px}
  #wrKidsResult .kr-star{display:inline-block;font-size:18px;margin:0 5px 0 0;vertical-align:middle}
  #wrKidsResult .kr-card h2{display:inline;font-size:18px;margin:0;vertical-align:middle}
  #wrKidsResult .kr-time{font-size:13px;margin:1px 0 4px}
  .kr-trophy-slot{margin:2px 0 6px}
  .kr-trophy-slot .kr-tr-box{padding:6px 8px;border-width:2px}
  .kr-trophy-slot .wr-tr-medal-wrap{display:inline}
  .kr-trophy-slot .wr-tr-medal{font-size:16px;margin:0 4px 0 0;display:inline}
  .kr-trophy-slot .wr-tr-title{font-size:13px;display:inline;margin:0}
  .kr-trophy-slot .wr-tr-name-big{font-size:12px;display:inline;margin:0 5px}
  .kr-trophy-slot .wr-tr-time-big{font-size:12px;display:inline;margin:0}
  .kr-trophy-slot .wr-tr-pills,.kr-trophy-slot .wr-tr-hint,.kr-trophy-slot .wr-tr-msg{display:none}
  .kr-trophy-slot .wr-tr-body{display:grid;grid-template-columns:1.15fr 1fr;gap:8px;align-items:center;margin-top:3px}
  .kr-trophy-slot .wr-tr-list{grid-column:1;grid-row:1 / span 2;max-height:62px;margin:0}
  .kr-trophy-slot .wr-tr-row{font-size:10.5px;padding:2px 5px}
  .kr-trophy-slot .wr-tr-form{grid-column:2;margin:0}
  .kr-trophy-slot .wr-tr-form input{padding:5px 8px;font-size:16px}
  .kr-trophy-slot .wr-tr-form button{min-height:34px;padding:0 9px}
  .kr-trophy-slot .wr-tr-actions{grid-column:2;margin:0}
  .kr-trophy-slot .wr-tr-actions button{min-height:32px;padding:4px;font-size:12px}
  #wrKidsResult .kr-btns{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  #wrKidsResult .kr-btns button{padding:6px;font-size:12px;min-height:34px;line-height:1.15}
  #wrKidsResult .kr-card > div[style*="margin-top:10px"]{margin-top:6px!important}
  #wrKidsResult #krAccountBtn,#wrKidsResult #krBoardBtn{min-height:34px!important;padding:6px!important;font-size:12px!important}
}

@media (orientation:landscape) and (min-height:541px) and (max-height:860px){
  .kr-trophy-slot{margin:2px 0 8px}
  .kr-trophy-slot .wr-tr-medal{font-size:20px;display:inline;margin-right:6px}
  .kr-trophy-slot .wr-tr-title{font-size:15px;display:inline;margin:0}
  .kr-trophy-slot .wr-tr-name-big{font-size:14px;display:inline;margin:0 6px}
  .kr-trophy-slot .wr-tr-time-big{font-size:13px;display:inline;margin:0}
  .kr-trophy-slot .wr-tr-pills,.kr-trophy-slot .wr-tr-hint{display:none}
  .kr-trophy-slot .wr-tr-body{display:grid;grid-template-columns:1.15fr 1fr;gap:10px;align-items:center;margin-top:4px}
  .kr-trophy-slot .wr-tr-list{grid-column:1;grid-row:1 / span 2;max-height:76px;margin:0}
  .kr-trophy-slot .wr-tr-form{grid-column:2;margin:0}
  .kr-trophy-slot .wr-tr-actions{grid-column:2;margin:0}
  #wrKidsResult .kr-btns{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  #wrKidsResult .kr-btns button{padding:10px 8px;font-size:13px;min-height:40px}
}
@media (max-width:760px){
  .kr-card{padding:14px 14px!important}
  .kr-card .kr-star{font-size:30px!important;margin-bottom:2px!important}
  .kr-card h2{font-size:24px!important;margin:2px 0 4px!important}
  .kr-time{font-size:16px!important;margin:0 0 8px!important}
  .kr-trophy-slot{margin:2px 0 8px}
  .kr-trophy-slot .kr-tr-box{padding:9px 10px}
  .kr-trophy-slot .wr-tr-list{max-height:96px}
  .kr-trophy-slot .wr-tr-row{padding:5px 8px;font-size:12px}
  .kr-btns{gap:8px}
  .kr-btns button{padding:11px;font-size:15px}
}

#wrSocialBar.compact .wr-start-row{display:none!important}
#wrSocialBar.compact{padding:5px!important;min-width:270px!important}
#wrSocialBar.compact .wr-pill{padding:6px 8px!important;font-size:11px!important;min-height:38px!important}

/* Kids inline trophy slot */
.kr-trophy-slot{margin:4px 0 14px;text-align:left}
.kr-trophy-slot .kr-tr-box{background:rgba(255,255,255,.72);border:3px solid #f2c230;border-radius:18px;padding:12px;color:#1b2530}
.kr-trophy-slot .wr-tr-title{color:#1b2530;font-size:19px}
.kr-trophy-slot .wr-tr-kicker{color:#9b6a00}
.kr-trophy-slot .wr-tr-name-big{color:#b37900}
.kr-trophy-slot .wr-tr-time-big{color:#1e5d2a}
.kr-trophy-slot .wr-tr-list{background:#fff;border:2px solid rgba(242,194,48,.45);max-height:148px}
.kr-trophy-slot .wr-tr-row{font-size:13px;color:#1b2530;padding:7px 9px;border-color:rgba(0,0,0,.07)}
.kr-trophy-slot .wr-tr-row.me{background:#ffe27a;color:#5c3d00;font-weight:900}
.kr-trophy-slot .wr-tr-form input{background:#fff;color:#1b2530;border:2px solid #d4b13a}
.kr-trophy-slot .wr-tr-msg{color:#5b6470}
.kr-trophy-slot .wr-tr-msg.err{color:#b3261e}
.kr-trophy-slot .wr-tr-msg.ok{color:#1e7a32}
.kr-trophy-slot .wr-tr-actions button{background:#1b2530;color:#fff;font-size:13px;min-height:44px}
.kr-trophy-slot .wr-tr-actions button.pri{background:#23a34a}
.kr-trophy-slot .wr-tr-hint{color:#5b6470}
@media (max-height:520px){
  .kr-trophy-slot{margin:2px 0 8px}
  .kr-trophy-slot .kr-tr-box{padding:8px 10px}
  .kr-trophy-slot .wr-tr-list{max-height:96px}
  .kr-trophy-slot .wr-tr-title{font-size:15px}
  .kr-trophy-slot .wr-tr-name-big{font-size:15px}
}

@media (pointer:coarse){
  #wrSocialBar{grid-template-columns:minmax(0,1fr) minmax(0,1fr);width:max-content;max-width:calc(100vw - 24px);min-width:290px}
  #wrSocialBar.on{display:grid}
  #wrSocialBar .wr-start-row,#wrSocialBar .wr-sub-row{grid-column:1 / -1}
  #wrSocialBar .wr-start{min-height:48px;padding:10px 12px;font-size:15px}
  #wrSocialBar .wr-full{min-height:48px;padding:0 12px}
  #wrSocialBar .wr-pill{min-height:44px;display:flex;align-items:center;justify-content:center;padding:7px 8px;white-space:normal;line-height:1.15;font-size:12px;box-sizing:border-box}
  #wrSocialBar .wr-sub-row{grid-template-columns:repeat(3,minmax(0,1fr))}
}

/* Clean trophy + name save UX (overrides earlier compact 2-col collisions) */
.wr-tr-hd{display:flex;align-items:center;gap:10px;margin:2px 0 4px}
.wr-tr-hd-medal{font-size:32px;line-height:1;flex:none}
.wr-tr-hd-txt{flex:1;min-width:0}
.wr-tr-hd-txt .wr-tr-title{margin:1px 0 0;text-align:left}
.wr-tr-hd-time{flex:none;background:rgba(242,194,48,.18);border:1px solid rgba(242,194,48,.45);color:#ffe28a;border-radius:10px;padding:5px 9px;font:900 13px/1.15 system-ui,sans-serif;text-align:right;font-variant-numeric:tabular-nums}
.wr-tr-hd-time .rk{display:block;font-size:11px;opacity:.9}
.wr-tr-list{max-height:120px;margin:5px 0 6px}
.wr-tr-row{grid-template-columns:28px minmax(0,1fr) auto;gap:8px}
.wr-tr-label{font:700 12px/1.3 system-ui,sans-serif;color:#d5dee5;margin:5px 0 2px;text-align:left}
.wr-tr-form{display:flex;flex-direction:row;gap:8px;align-items:center;margin:3px 0 4px}
.wr-tr-form input{flex:1;min-width:0;min-height:44px;font-size:16px;padding:9px 12px;border-radius:11px}
.wr-tr-form button{flex:none;min-width:96px;min-height:44px;padding:0 14px;border-radius:11px;background:#23a34a;color:#fff;font:800 14px/1 system-ui,sans-serif}
.wr-tr-form button:disabled{opacity:.65;cursor:default}
.wr-tr-form button.saved-btn{background:#16a34a}
.wr-tr-name.tr-invalid{border:2px solid #ef4444!important}
.wr-tr-msg{display:block;min-height:20px;font:700 12px/1.35 system-ui,sans-serif;text-align:center;border-radius:10px;padding:5px 9px;margin:4px 0 5px;color:#b7c3cb;background:rgba(255,255,255,.05);box-sizing:border-box}
.wr-tr-msg.ok,.kr-trophy-slot .wr-tr-msg.ok{color:#14532d;background:#dcfce7;border:1.5px solid #22c55e;font-weight:800}
.wr-tr-msg.err,.kr-trophy-slot .wr-tr-msg.err{color:#7f1d1d;background:#fee2e2;border:1.5px solid #ef4444;font-weight:800}
.wr-tr-msg.saving,.kr-trophy-slot .wr-tr-msg.saving{color:#1e3a8a;background:#dbeafe;border:1.5px solid #60a5fa;font-weight:800}
.kr-trophy-slot .wr-tr-msg{display:block!important}
.kr-trophy-slot .wr-tr-body{display:block!important;margin:0!important}
.kr-trophy-slot .wr-tr-form{display:flex!important;margin:3px 0 4px!important}
.kr-trophy-slot .wr-tr-list{display:block!important;max-width:100%;overflow:auto;margin:4px 0 5px}
.kr-trophy-slot .wr-tr-label{color:#3b4752}
.kr-trophy-slot .wr-tr-msg{color:#4b5563}
.kr-trophy-slot .wr-tr-msg.ok{color:#14532d}
.kr-trophy-slot .wr-tr-msg.err{color:#7f1d1d}
.kr-trophy-slot .wr-tr-msg.saving{color:#1e3a8a}
.kr-trophy-slot .wr-tr-hint{color:#5b6470}
.kr-trophy-slot .wr-tr-hd-time{background:#fff4c2;border-color:#e5c445;color:#5c3d00}
.kr-trophy-slot .wr-tr-row.me{transition:background .2s,box-shadow .2s}
@keyframes trSavedFlash{0%,100%{box-shadow:0 0 0 0 rgba(242,194,48,0)}25%{box-shadow:0 0 0 4px rgba(242,194,48,.95);background:#ffd43b}65%{background:#fff3b0}}
.wr-tr-row.me.just-saved{animation:trSavedFlash 1.1s ease-in-out 2}
.kr-trophy-slot .wr-tr-actions{display:none}

@media (orientation:landscape) and (max-height:540px){
  .kr-trophy-slot{margin:2px 0 4px}
  .kr-trophy-slot .kr-tr-box{padding:6px 10px;border-width:2px;border-radius:14px}
  .kr-trophy-slot .wr-tr-hd{margin:0 0 3px;gap:7px}
  .kr-trophy-slot .wr-tr-hd-medal{font-size:20px}
  .kr-trophy-slot .wr-tr-hd-txt .wr-tr-kicker{font-size:9px;letter-spacing:1px}
  .kr-trophy-slot .wr-tr-hd-txt .wr-tr-title{font-size:13px;line-height:1.15;margin:0;display:block}
  .kr-trophy-slot .wr-tr-hd-time{padding:3px 7px;font-size:11px}
  .kr-trophy-slot .wr-tr-hd-time .rk{display:inline;margin-left:4px;font-size:10.5px}
  .kr-trophy-slot .wr-tr-list{max-height:42px;margin:3px 0 4px;padding:0}
  .kr-trophy-slot .wr-tr-row{grid-template-columns:22px minmax(0,1fr) auto;padding:2px 7px;font-size:11px;line-height:1.2;gap:6px}
  .kr-trophy-slot .wr-tr-label{display:none}
  .kr-trophy-slot .wr-tr-hint{display:none}
  .kr-trophy-slot .wr-tr-pills{display:none}
  .kr-trophy-slot .wr-tr-form{margin:2px 0}
  .kr-trophy-slot .wr-tr-form input{min-height:40px;padding:4px 10px;font-size:16px}
  .kr-trophy-slot .wr-tr-form button{min-height:40px;min-width:88px;padding:0 12px;font-size:13px}
  .kr-trophy-slot .wr-tr-msg{min-height:23px;font-size:11.5px;padding:3px 7px;margin:3px 0 0}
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
    <button type="button" class="wr-pill" id="wrBtnModeSwitch" style="width:100%;background:rgba(242,194,48,.14);border-color:rgba(242,194,48,.4);color:#f2c230">Kids-Modus wählen</button>
    <button type="button" class="wr-pill" id="wrBtnLogout" style="display:none;width:100%;min-height:44px;border-color:rgba(255,140,120,.5);color:#ffb3a6;font-weight:800">Abmelden</button>`;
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

  let loginPrewarm: { key: string; options: any; at: number } | null = null;
  let regPrewarm: { key: string; options: any; at: number; username: string; attach: boolean } | null = null;

  function friendlyPasskeyError(e: any): string {
    const name = (e && e.name) || '';
    const raw = (e && e.message) ? String(e.message) : String(e || 'Fehler');
    if (name === 'NotAllowedError' || /timed out or was not allowed/i.test(raw)) {
      return `Passkey / Face ID wurde nicht bestätigt oder ist abgelaufen. Tipp: Tippe das Feld kurz frei (Tastatur aus) und versuche es direkt nochmal. Auf einem neuen Gerät zuerst „Passkey anlegen“ wählen. Domain: ${location.hostname}`;
    }
    if (name === 'InvalidStateError' || /already registered/i.test(raw)) {
      return `Dieser Passkey ist auf diesem Gerät schon gespeichert – nutze einfach „Mit Passkey / Face ID einloggen“.`;
    }
    if (name === 'SecurityError' || /domain|rpID|origin/i.test(raw)) {
      return `Passkeys gelten nur für die Domain, auf der sie erstellt wurden. Aktuelle Domain: ${location.hostname} (Passkey dort anlegen oder einloggen).`;
    }
    if (name === 'NotSupportedError') {
      return 'Dieses Gerät / dieser Browser unterstützt diese Art von Passkey nicht – bitte Passwort nutzen.';
    }
    return raw;
  }

  async function prewarmLoginOptions(): Promise<boolean> {
    try {
      const d = await api('/api/auth/passkey/login/options', { method: 'POST', body: { username: '' } });
      loginPrewarm = { key: d.key, options: d.options, at: Date.now() };
      return true;
    } catch { return false; }
  }

  async function prewarmRegisterOptions(username: string, attach = false): Promise<boolean> {
    try {
      const body: any = attach ? { attach: true } : { username };
      if (attach) await ensureSession();
      const d = await api('/api/auth/passkey/register/options', { method: 'POST', body });
      regPrewarm = { key: d.key, options: d.options, at: Date.now(), username: username || '', attach };
      return true;
    } catch { return false; }
  }

  async function passkeyRegister(username: string, displayName?: string, attach = false, usePrewarm = false) {
    if (!browserSupportsWebAuthn()) throw new Error('Dieser Browser unterstützt keine Passkeys.');
    let uname = (username || '').trim();
    if (attach) await ensureSession();
    if (!attach && !uname) uname = 'fahrer_' + Math.random().toString(36).slice(2, 7);
    if (!attach && uname.length < 3) throw new Error('Bitte Benutzername mit mindestens 3 Zeichen eingeben – oder Feld leer lassen für automatischen Namen.');
    try {
      let chosen: any = null;
      if (usePrewarm && regPrewarm && Date.now() - regPrewarm.at < 90000 && regPrewarm.username === (attach ? regPrewarm.username : uname) && regPrewarm.attach === attach) {
        chosen = regPrewarm;
        regPrewarm = null;
      }
      if (!chosen) {
        const body = attach ? { attach: true } : { username: uname, displayName };
        const d = await api('/api/auth/passkey/register/options', { method: 'POST', body });
        chosen = { key: d.key, options: d.options };
      }
      const response = await startRegistration({ optionsJSON: chosen.options });
      const d = await api('/api/auth/passkey/register/verify', { method: 'POST', body: { key: chosen.key, response } });
      saveSession(d.token, d.user);
      return d;
    } catch (e: any) {
      if (e && e.status) throw e;
      throw new Error(friendlyPasskeyError(e));
    }
  }

  async function passkeyLogin(username?: string, usePrewarm = false) {
    if (!browserSupportsWebAuthn()) throw new Error('Dieser Browser unterstützt keine Passkeys.');
    try {
      let chosen: any = null;
      if (usePrewarm && loginPrewarm && Date.now() - loginPrewarm.at < 90000) {
        chosen = loginPrewarm;
        loginPrewarm = null;
      }
      if (!chosen) {
        const d = await api('/api/auth/passkey/login/options', { method: 'POST', body: { username: username || '' } });
        chosen = { key: d.key, options: d.options };
      }
      const response = await startAuthentication({ optionsJSON: chosen.options });
      const d = await api('/api/auth/passkey/login/verify', { method: 'POST', body: { key: chosen.key, response } });
      saveSession(d.token, d.user);
      prewarmLoginOptions().catch(() => {});
      return d;
    } catch (e: any) {
      if (e && e.status) throw e;
      throw new Error(friendlyPasskeyError(e));
    }
  }

  async function logoutToGate() {
    try { await api('/api/auth/logout', { method: 'POST' }); } catch {}
    saveSession(null, null);
    closeModal();
    try { window.__wrTouch && window.__wrTouch.releaseAll(); } catch {}
    try {
      if (rally.ui && rally.ui.screen === 'hud') rally.flow.handle({ type: 'command', name: 'pause' });
    } catch {}
    if (window.__wrAuthGate && window.__wrAuthGate.open) window.__wrAuthGate.open();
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
      const dn = user && user.displayName ? String(user.displayName).slice(0, 10) : '';
      btn.innerHTML = (user && !user.isGuest) ? `<span class="wr-dot"></span>👤 ${esc(dn)}` : (user ? `Gast (${esc(dn.slice(0, 7))})` : '🔐 Login');
      btn.title = user ? `Angemeldet als ${user.displayName} – Konto &amp; Spielstände` : 'Anmelden oder registrieren';
    }
    const lb = bar.querySelector('#wrBtnLogout') as HTMLElement;
    if (lb) lb.style.display = (token && user) ? 'block' : 'none';
    const tb = bar.querySelector('#wrBtnTouch') as HTMLElement;
    const t = (window as any).__wrTouch;
    if (tb && t) tb.textContent = t.isEnabled() ? 'Touch: an' : 'Touch: aus';
    const st = bar.querySelector('#wrBtnStart') as HTMLElement;
    const sr = bar.querySelector('#wrStartRow') as HTMLElement;
    if (st && sr) {
      const scr = rally.ui ? rally.ui.screen : '';
      sr.style.display = (scr === 'title' || scr === 'pause' || scr === 'menu') ? 'flex' : 'none';
      st.textContent = scr === 'pause' ? '▶ Weiter' : (scr === 'menu' ? '▶ Rennen starten' : '▶ Spiel starten');
    }
    const ms = bar.querySelector('#wrBtnModeSwitch') as HTMLElement;
    if (ms) {
      const kidsOn = window.__wrKids && window.__wrKids.isActive();
      ms.textContent = kidsOn ? 'Wechsel zu: World Race (normal)' : 'Kids-Modus wählen';
    }
  }

  bar.querySelector('#wrBtnAccount').addEventListener('click', () => openAccount());
  bar.querySelector('#wrBtnLogout').addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); logoutToGate(); });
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
    } else if (scr === 'menu') {
      try { await rally.page('select'); } catch (e) { try { rally.flow.go('select'); } catch {} }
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
    setTimeout(() => syncTrophyCard(), 50);
  }

  modal.querySelector('#wrModalClose').addEventListener('click', closeModal);
  modal.addEventListener('keydown', (ev: KeyboardEvent) => { ev.stopPropagation(); });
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
    let meData: any = null;
    if (token) {
      try {
        const [meR, st, sv] = await Promise.all([api('/api/me').catch(() => null), api('/api/me/stats'), api('/api/saves')]);
        meData = meR && meR.user;
        if (meData) saveSession(meR.token || token, meData);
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

    const pkCount = meData && typeof meData.passkeyCount === 'number' ? meData.passkeyCount : (user && user.passkeyCount || 0);
    const statusHtml = user
      ? `<div style="font-size:15px;margin-bottom:8px">${user.isGuest ? '<span class="wr-badge">Gast</span>' : '<span class="wr-badge">Eingeloggt ✓</span>'} <strong>${esc(user.displayName)}</strong> <span style="color:#9aa6ad">(@${esc(user.username)})</span></div>
         <p class="wr-hint" style="margin:0 0 10px">Passkeys für diese Domain (${esc(location.hostname)}): <strong>${pkCount}</strong> · Alle Bestzeiten und Spielstände laufen auf dieses Konto.</p>
         <div class="wr-row" style="margin-top:6px">
           <button type="button" class="wr-btn pri" data-act="pk-attach" style="flex:1;min-height:48px;font-size:14px">🔐 Face ID / Touch ID / Windows Hello für dieses Konto einrichten</button>
         </div>
         <div class="wr-row">
           <button type="button" class="wr-btn" data-act="logout" style="flex:1;min-height:46px;border-color:rgba(255,140,120,.55);color:#ffb3a6;font-weight:800">Abmelden (Logout) / Konto wechseln</button>
         </div>`
      : `<div style="margin-bottom:6px"><strong>Du bist aktuell nicht eingeloggt.</strong></div><p class="wr-hint" style="margin:0">Melde dich unten mit Passkey (Face ID / Windows Hello) oder Benutzername &amp; Passwort an, um Bestzeiten und Spielstände mit deinem Namen zu speichern. Ohne Konto kannst du auch als Gast spielen.</p>`;

    const pbList = myStats && myStats.pb && Object.keys(myStats.pb).length
      ? Object.entries(myStats.pb).map(([k, v]) => `<li>${esc(courseLabel(k.split(':')[0]))} (${k.endsWith(':rev') ? 'Zurück' : (k.endsWith(':kids') ? 'Kids' : 'Hin')}): <strong>${fmtTime(Number(v))}</strong></li>`).join('')
      : '<li>Noch keine bestätigten Bestzeiten.</li>';

    modalBody.innerHTML = `
      <div class="wr-msg" id="wrModalMsg"></div>
      <div class="wr-sec">${statusHtml}</div>
      <div class="wr-sec">
        <h3>${user ? 'Anderes Konto: Mit Passkey einloggen / neues Passkey-Konto' : 'Passkey (Face ID, Touch ID, Windows Hello)'}</h3>
        <div class="wr-row"><input class="wr-in" id="wrPkUsername" placeholder="Benutzername (für neues Konto)" autocomplete="username webauthn" value=""></div>
        <div class="wr-row">
          <button type="button" class="wr-btn pri" data-act="pk-login">Mit Passkey einloggen</button>
          <button type="button" class="wr-btn" data-act="pk-register">Neues Konto mit Passkey anlegen</button>
        </div>
        <p class="wr-hint">Beim Einloggen darfst du das Benutzername-Feld auch leer lassen – dein Gerät zeigt dir dann deine gespeicherten Passkeys für diese Domain (${esc(location.hostname)}). Funktioniert mit Face ID, Touch ID und Windows Hello. Für andere Domains (c9n.app vs. danieljordan.de) bitte den Passkey dort separat anlegen.</p>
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
          } else if (act === 'pk-attach') {
            const d = await passkeyRegister('', user ? user.displayName : undefined, true);
            saveSession(d.token || token, d.user);
            await renderAccount();
            setMsg(`Passkey (Face ID / Windows Hello) für ${d.user.displayName} gespeichert!`, 'ok');
          } else if (act === 'pk-login') {
            const u = (modalBody.querySelector('#wrPkUsername') as HTMLInputElement).value;
            const d = await passkeyLogin(u || undefined, false);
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
            setMsg('Abgemeldet. Du kannst dich hier direkt wieder anmelden.', 'ok');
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

  async function fetchBoard(course: string, reverse: string, condition = 'all', mode = 'classic') {
    const q = new URLSearchParams({ course, condition, mode });
    if (mode !== 'kids' && reverse !== 'all') q.set('reverse', reverse);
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

    modalBody.innerHTML = `${tabsHtml}<div class="wr-community" id="wrCommunityStrip" data-testid="wr-community"><div class="wr-cbox"><b>…</b><span>Lade Spielerzahlen</span></div><div class="wr-cbox hi"><b>…</b><span>Haben gefahren</span></div><div class="wr-cbox"><b>…</b><span>Gäste</span></div></div><div class="wr-msg" id="wrModalMsg">Lade Daten …</div><div id="wrTabContent"></div>`;

    const renderCommunityStrip = (c: any) => {
      const strip = modalBody.querySelector('#wrCommunityStrip') as HTMLElement | null;
      if (!strip || !c) return;
      const reg = Number(c.registeredUsers || 0);
      const drv = Number(c.driversCount || 0);
      const gst = Number(c.guestUsers || 0);
      const regDrv = Number(c.registeredDrivers || 0);
      strip.innerHTML = `
        <div class="wr-cbox" data-k="reg"><b>${reg}</b><span>Registrierte Spieler</span><small>mit eigenem Konto</small></div>
        <div class="wr-cbox hi" data-k="drv"><b>${drv}</b><span>Haben gefahren</span><small>davon ${regDrv} registriert</small></div>
        <div class="wr-cbox" data-k="gst"><b>${gst}</b><span>Gäste</span><small>ohne Registrierung</small></div>`;
    };
    const refreshCommunityStrip = async () => {
      try {
        const r = await api('/api/community');
        if (r.community) renderCommunityStrip(r.community);
      } catch {}
    };
    modalBody.querySelectorAll('[data-tab]').forEach((b: HTMLElement) => {
      b.addEventListener('click', () => renderBoardModal(b.dataset.tab));
    });

    const content = modalBody.querySelector('#wrTabContent') as HTMLElement;

    if (tab === 'board') {
      const opts = Object.keys(COURSE_LABELS).map((c) => `<option value="${c}" ${boardState.course === c ? 'selected' : ''}>${esc(courseLabel(c))}</option>`).join('');
      content.innerHTML = `
        <div class="wr-row" style="margin-top:0;margin-bottom:12px">
          <label>Modus <select class="wr-sel" id="wrModeSel">
            <option value="classic" ${boardState.mode !== 'kids' ? 'selected' : ''}>World Race</option>
            <option value="kids" ${boardState.mode === 'kids' ? 'selected' : ''}>World Race Kids</option>
          </select></label>
          <label>Strecke <select class="wr-sel" id="wrCourseSel">${opts}</select></label>
          <label id="wrDirLabel" style="${boardState.mode === 'kids' ? 'display:none' : ''}">Richtung <select class="wr-sel" id="wrDirSel">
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
        boardState.mode = (content.querySelector('#wrModeSel') as HTMLSelectElement).value;
        (content.querySelector('#wrDirLabel') as HTMLElement).style.display = boardState.mode === 'kids' ? 'none' : '';
        const box = content.querySelector('#wrBoardData') as HTMLElement;
        box.innerHTML = 'Lade …';
        try {
          const d = await fetchBoard(boardState.course, boardState.reverse, 'all', boardState.mode);
          if (d.community) renderCommunityStrip(d.community); else refreshCommunityStrip();
          const myId = user && user.id;
          const entries = (d.entries || []).slice();
          let totalEntries = d.totalEntries || entries.length;
          const revMatch = boardState.mode === 'kids' ? false : (boardState.reverse === 'all' ? trophyState.reverse : boardState.reverse === '1');
          if (trophyState.status === 'done' && myId && trophyState.myId === myId && trophyState.course === boardState.course && (trophyState.mode || 'classic') === boardState.mode && (trophyState.reverse === !!revMatch) && Date.now() - (trophyState.updatedAt || 0) < 120000) {
            const idx = entries.findIndex((e: any) => e.userId === myId);
            if (idx >= 0) {
              if (trophyState.timeSec <= entries[idx].timeSec || trophyState.myName !== entries[idx].name) {
                entries[idx] = { ...entries[idx], timeSec: Math.min(entries[idx].timeSec, trophyState.timeSec), name: trophyState.myName };
              }
            } else {
              entries.push({ userId: myId, name: trophyState.myName, timeSec: trophyState.timeSec, topSpeedKmh: 0, car: '', condition: '', reverse: !!trophyState.reverse, guest: user.guest });
            }
            entries.sort((a: any, b: any) => a.timeSec - b.timeSec);
            entries.forEach((e: any, i: number) => { e.rank = i + 1; });
            totalEntries = Math.max(totalEntries, entries.length);
          }
          const meInTop10 = entries.some((e: any) => e.userId === myId && e.rank <= 10);
          setMsg(`Beste Zeit pro Fahrer · ${totalEntries} eingetragene Fahrer${meInTop10 ? ' · Du bist in der Top 10! 🏆' : ''}`);
          const rows = entries.map((e: any) => {
            const isMe = !!(myId && e.userId === myId);
            const rk = e.rank === 1 ? '🥇' : e.rank === 2 ? '🥈' : e.rank === 3 ? '🥉' : `#${e.rank}`;
            const topTag = e.rank <= 10 ? '<span class="wr-top10-tag">TOP 10</span>' : '';
            const meTag = isMe ? ' <span class="wr-badge">DU</span>' : '';
            return `
            <tr class="${isMe ? 'me ' : ''}${e.rank <= 10 ? 'top10' : ''}">
              <td class="wr-rk">${rk}</td>
              <td>${esc(e.name)}${meTag}${e.guest ? ' <span class="wr-badge" style="background:rgba(255,255,255,.1);color:#9aa6ad">Gast</span>' : ''}${topTag}</td>
              <td><strong>${fmtTime(e.timeSec)}</strong></td>
              <td>${Math.round(e.topSpeedKmh || 0)} km/h</td>
              <td>${esc(e.car || '')}</td>
              <td>${esc(e.condition || '')} · ${e.reverse ? 'Zurück' : 'Hin'}</td>
            </tr>`;
          }).join('');
          box.innerHTML = rows
            ? `<table class="wr-table"><thead><tr><th>#</th><th>Fahrer</th><th>Zeit</th><th>Spitze</th><th>Auto</th><th>Bedingung</th></tr></thead><tbody>${rows}</tbody></table>`
            : '<p style="color:#9aa6ad;padding:16px 0">Für diese Auswahl gibt es noch keine Einträge. Sei die erste Person auf dieser Strecke!</p>';
        } catch (e: any) {
          setMsg(e.message, 'err');
        }
      };
      content.querySelector('#wrCourseSel').addEventListener('change', () => { boardTouched = true; load(); });
      content.querySelector('#wrDirSel').addEventListener('change', () => { boardTouched = true; load(); });
      content.querySelector('#wrModeSel').addEventListener('change', () => { boardTouched = true; load(); });
      content.querySelector('#wrBoardRefresh').addEventListener('click', load);
      await load();
    } else if (tab === 'global') {
      try {
        const d = await api('/api/stats');
        const g = d.global || { totalRuns: 0, totalUsers: 0, totalKm: 0, totalSeconds: 0, byCourse: {} };
        const c = d.community || { registeredUsers: g.totalUsers || 0, guestUsers: 0, driversCount: 0, registeredDrivers: 0 };
        if (d.community) renderCommunityStrip(d.community);
        setMsg('Live-Statistik: Registrierungen und tatsächliche Fahrer');
        const courses = Object.keys(g.byCourse || {});
        const topLists = await Promise.all(courses.slice(0, 6).map((c) => fetchBoard(c, 'all').then((r) => ({ c, top: (r.entries || []).slice(0, 3) })).catch(() => ({ c, top: [] }))));
        content.innerHTML = `
          <div class="wr-stats-six">
            <div class="wr-stat"><b>${c.registeredUsers || 0}</b><span>Registrierte Spieler</span></div>
            <div class="wr-stat"><b>${c.driversCount || 0}</b><span>Haben gefahren</span></div>
            <div class="wr-stat"><b>${c.guestUsers || 0}</b><span>Gäste</span></div>
            <div class="wr-stat"><b>${g.totalRuns || 0}</b><span>Gefahrene Läufe</span></div>
            <div class="wr-stat"><b>${Math.round(g.totalKm || 0)} km</b><span>Gesamtdistanz</span></div>
            <div class="wr-stat"><b>${fmtClockH(g.totalSeconds || 0)}</b><span>Fahrzeit gesamt</span></div>
          </div>
          <p class="wr-hint" style="margin:0 0 14px;font-size:12px;line-height:1.45;color:#b9c3cb">Registriert = Konto mit Passwort oder Passkey angelegt (Gäste extra gezählt). „Haben gefahren“ zählt jede Person nur einmal, sobald sie mindestens ein Rennen wirklich gestartet hat – auch wenn sie vor dem Ziel ausgestiegen ist.</p>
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
        refreshCommunityStrip();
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

  function openLeaderboard(tab = 'board', opts?: any) {
    if (opts && typeof opts === 'object') {
      if (opts.course && COURSE_LABELS[opts.course]) boardState.course = opts.course;
      if (opts.reverse != null) boardState.reverse = String(opts.reverse);
      if (opts.mode === 'kids' || opts.mode === 'classic') boardState.mode = opts.mode;
    } else if (!boardTouched) {
      const kidsOn = !!(window.__wrKids && window.__wrKids.isActive());
      boardState.mode = kidsOn ? 'kids' : 'classic';
      if (kidsOn) {
        const kc = window.__wrKids.currentCourse && window.__wrKids.currentCourse();
        if (kc && COURSE_LABELS[kc]) boardState.course = kc;
      }
    }
    if (boardState.mode === 'kids') boardState.reverse = '0';
    if (rally.ui.screen === 'hud') {
      try { rally.flow.handle({ type: 'command', name: 'pause' }); } catch {}
    }
    if (window.__wrTouch) window.__wrTouch.releaseAll();
    syncTrophyCard();
    modal.classList.add('on');
    renderBoardModal(tab).catch((e) => setMsg(e.message, 'err'));
  }

  function medalFor(rank: number): string {
    return rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '🏆';
  }

  function trophyTopTenRowsHtml(topTen: any[], myId: string | null, myName: string): string {
    const list = Array.isArray(topTen) ? topTen.slice(0, 10) : [];
    if (!list.length) return '<div class="wr-tr-hint">Bestenliste ist bereit – dein Lauf wird gleich eingetragen.</div>';
    return `<div class="wr-tr-list">${list.map((e: any) => {
      const isMe = (myId && e.userId === myId) || (!myId && e.name === myName);
      const rk = e.rank === 1 ? '🥇' : e.rank === 2 ? '🥈' : e.rank === 3 ? '🥉' : `#${e.rank}`;
      return `<div class="wr-tr-row${isMe ? ' me' : ''}" data-uid="${esc(e.userId || '')}"><span>${rk}</span><span class="nm">${esc(e.name)}${isMe ? ' ★ DU' : ''}</span><span class="tm">${fmtTime(e.timeSec)}</span></div>`;
    }).join('')}</div>`;
  }

  function buildTrophyInnerHtml(inKids: boolean): string {
    const st = trophyState;
    const msgClass = stMsgClass();
    const msgText = trophyMsgState.kind === 'idle' || !trophyMsgState.text
      ? 'Ändere oben deinen Namen und tippe auf Sichern – er erscheint sofort in der Liste.'
      : trophyMsgState.text;
    if (st.status === 'loading') {
      return `<div class="kr-tr-box"><div class="wr-tr-kicker">${inKids ? 'World Race Kids' : courseLabel(st.course)}</div>
        <div class="wr-tr-hd"><span class="wr-tr-hd-medal">⏱️</span><div class="wr-tr-hd-txt"><p class="wr-tr-title">Lauf wird in die Bestenliste eingetragen …</p></div></div>
        <div class="wr-tr-msg saving">${esc(st.myName || '')} · ${fmtTime(st.timeSec)}</div></div>`;
    }
    if (st.status === 'error') {
      return `<div class="kr-tr-box"><div class="wr-tr-kicker">Bestenliste</div>
        <div class="wr-tr-hd"><span class="wr-tr-hd-medal">⚠️</span><div class="wr-tr-hd-txt"><p class="wr-tr-title">Eintragen fehlgeschlagen</p></div></div>
        <div class="wr-tr-msg err">${esc(st.error || 'Verbindungsproblem')} – deine Zeit wurde noch nicht eingetragen.</div>
        <div class="wr-tr-actions" style="display:flex"><button type="button" class="pri" data-tr-act="retry">Erneut versuchen</button></div></div>`;
    }
    const rank = Number(st.rank) || 0;
    const inTop10 = rank >= 1 && rank <= 10;
    const medal = inTop10 ? medalFor(rank) : '🏁';
    const title = rank === 1 ? (st.isCourseRecord ? 'Neuer Streckenrekord!' : 'Platz 1 – Stark!') : inTop10 ? `Top 10 – Platz #${rank}!` : (rank > 10 ? `Rang #${rank} von ${st.totalEntries}` : 'Lauf gespeichert');
    const diffTxt = !inTop10 && st.topTenCutoffSec && Number.isFinite(st.topTenCutoffSec)
      ? `<p class="wr-tr-hint">Nur noch ${Math.max(0.1, (st.timeSec - st.topTenCutoffSec)).toFixed(1)} Sek. schneller für die Top 10.</p>`
      : `<p class="wr-tr-hint">Dein Lauf ist bereits in der Bestenliste gespeichert. Hier änderst du nur deinen Anzeigenamen.</p>`;
    return `<div class="kr-tr-box">
      <div class="wr-tr-kicker">${esc(courseLabel(st.course))}${st.mode === 'kids' ? ' · Kids' : ''} · ${st.totalEntries || 0} Fahrer</div>
      <div class="wr-tr-hd">
        <span class="wr-tr-hd-medal">${medal}</span>
        <div class="wr-tr-hd-txt"><p class="wr-tr-title">${esc(title)}</p></div>
        <div class="wr-tr-hd-time">${fmtTime(st.timeSec)}${rank ? `<span class="rk">#${rank}</span>` : ''}</div>
      </div>
      <div class="wr-tr-pills">
        ${inTop10 ? '<span class="wr-tr-pill gold">🏆 In der Top 10!</span>' : ''}
        ${st.isPersonalBest ? '<span class="wr-tr-pill">Neue Bestzeit</span>' : ''}
      </div>
      ${diffTxt}
      <div class="wr-tr-body">
      ${trophyTopTenRowsHtml(st.topTen || [], st.myId || null, st.myName || '')}
      <div class="wr-tr-label">Dein Name in der Bestenliste</div>
      <div class="wr-tr-form">
        <input type="text" class="wr-tr-name" maxlength="24" placeholder="Dein Name für die Bestenliste" value="${esc(st.myName || '')}" aria-label="Dein Name für die Bestenliste" />
        <button type="button" data-tr-act="save-name">Sichern</button>
      </div>
      <div class="wr-tr-msg ${msgClass}" data-tr-msg>${esc(msgText)}</div>
      ${inKids ? '' : `<div class="wr-tr-actions">
        <button type="button" class="pri" data-tr-act="open-board">🏆 Bestenliste</button>
        <button type="button" data-tr-act="hide">Verbergen</button>
      </div>`}
      </div>
    </div>`;
  }

  const trophyCard = document.createElement('div');
  trophyCard.id = 'wrTrophyCard';
  trophyCard.setAttribute('role', 'region');
  trophyCard.setAttribute('aria-label', 'Bestenlisten-Trophäe');
  document.body.appendChild(trophyCard);
  let trophyRenderSig = '';

  function scrollOwnTrophyRowIntoView(container: HTMLElement) {
    try {
      const list = container.querySelector('.wr-tr-list') as HTMLElement;
      const meRow = container.querySelector('.wr-tr-row.me') as HTMLElement;
      if (list && meRow && meRow.offsetParent === list || (list && meRow)) {
        const top = meRow.offsetTop - list.offsetTop;
        if (top < list.scrollTop || top + meRow.offsetHeight > list.scrollTop + list.clientHeight) {
          list.scrollTop = Math.max(0, top - Math.max(0, (list.clientHeight - meRow.offsetHeight) / 2));
        }
      }
    } catch {}
  }

  function renderKidsTrophySlot() {
    const slot = document.getElementById('krTrophySlot');
    if (!slot) return;
    if (trophyState.status === 'idle') { slot.innerHTML = ''; return; }
    const active = document.activeElement as HTMLElement | null;
    if (active && slot.contains(active) && active.classList.contains('wr-tr-name')) return;
    const sig = JSON.stringify(trophyState);
    if (slot.dataset.sig === sig) return;
    slot.dataset.sig = sig;
    slot.innerHTML = buildTrophyInnerHtml(true);
    scrollOwnTrophyRowIntoView(slot);
  }

  function syncTrophyCard() {
    renderKidsTrophySlot();
    const kidsResultOn = !!(document.getElementById('wrKidsResult') && document.getElementById('wrKidsResult').classList.contains('on'));
    const show = trophyState.status !== 'idle'
      && rally.ui && rally.ui.screen === 'results'
      && !kidsResultOn
      && !modalMode
      && !(window.__wrAuthGate && window.__wrAuthGate.isOpen())
      && !(trophyState.status !== 'loading' && trophyDismissedFor === (trophyState.key || ''));
    if (!show) { trophyCard.classList.remove('on'); return; }
    if (document.activeElement && trophyCard.contains(document.activeElement) && document.activeElement.classList.contains('wr-tr-name')) { trophyCard.classList.add('on'); return; }
    const sig = JSON.stringify(trophyState) + ':desktop';
    if (sig !== trophyRenderSig) {
      trophyRenderSig = sig;
      trophyCard.innerHTML = `<div class="wr-tr-head"><span class="wr-tr-kicker">🏆 Bestenliste Live</span><button type="button" class="wr-tr-x" data-tr-act="hide" aria-label="Schließen">×</button></div>` + buildTrophyInnerHtml(false);
      const inp = trophyCard.querySelector('.wr-tr-name') as HTMLInputElement;
      if (inp && trophyState.myName) inp.value = trophyState.myName;
    }
    trophyCard.classList.add('on');
    scrollOwnTrophyRowIntoView(trophyCard);
    placeTrophyFree();
  }

  function placeTrophyFree() {
    if (!trophyCard.classList.contains('on')) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const obstacles: Array<{ x: number; y: number; r: number; b: number }> = [];
    const sels = ['button', '.rlyBtn', '.rlyFull', '#wrSocialBar.on', '.z-clock', '.z-dash', '.z-notes', '#wtTopBar', '#wtGas', '#wtBrake', '#wtLeft', '#wtRight'];
    const seen = new Set<Element>();
    for (const s of sels) {
      document.querySelectorAll(s).forEach((el) => {
        if (el === trophyCard || trophyCard.contains(el) || seen.has(el)) return;
        seen.add(el);
        const cs = getComputedStyle(el as HTMLElement);
        if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return;
        const r = (el as HTMLElement).getBoundingClientRect();
        if (r.width < 10 || r.height < 8) return;
        if (r.width >= vw * 0.94 && r.height >= vh * 0.94) return;
        obstacles.push({ x: r.left, y: r.top, r: r.right, b: r.bottom });
      });
    }
    const cw = trophyCard.offsetWidth || 330;
    const ch = Math.min(trophyCard.offsetHeight || 360, vh - 16);
    const positions = [
      { left: 12, top: 70 }, { left: vw - cw - 12, top: 70 },
      { left: vw - cw - 12, top: 12 }, { left: 12, top: 12 },
      { left: 12, top: Math.max(8, vh - ch - 14) }, { left: vw - cw - 12, top: Math.max(8, vh - ch - 14) },
      { left: Math.max(8, (vw - cw) / 2), top: Math.max(8, vh - ch - 12) },
    ];
    let best = positions[0], bestArea = Infinity;
    for (const pos of positions) {
      const b = { x: pos.left, y: pos.top, r: pos.left + cw, b: pos.top + ch };
      if (b.x < 4 || b.y < 4 || b.r > vw - 4 || b.b > vh - 4) continue;
      let area = 0;
      for (const o of obstacles) {
        const ix = Math.max(0, Math.min(b.r, o.r) - Math.max(b.x, o.x));
        const iy = Math.max(0, Math.min(b.b, o.b) - Math.max(b.y, o.y));
        area += ix * iy;
      }
      if (area === 0) { best = pos; bestArea = 0; break; }
      if (area < bestArea) { bestArea = area; best = pos; }
    }
    trophyCard.style.left = Math.round(best.left) + 'px';
    trophyCard.style.top = Math.round(best.top) + 'px';
    trophyCard.style.right = 'auto';
    trophyCard.style.bottom = 'auto';
  }

  function stMsgClass(): string {
    const k = trophyMsgState.kind;
    return k === 'ok' ? 'ok' : k === 'err' ? 'err' : k === 'saving' ? 'saving' : '';
  }

  function setTrophyMsg(kind: string, text: string) {
    if (trBtnResetTimer) { clearTimeout(trBtnResetTimer); trBtnResetTimer = null; }
    trophyMsgState = { kind, text };
    const cls = stMsgClass();
    for (const el of Array.from(document.querySelectorAll('[data-tr-msg]')) as HTMLElement[]) {
      el.className = 'wr-tr-msg' + (cls ? ' ' + cls : '');
      el.textContent = kind === 'idle' ? 'Ändere oben deinen Namen und tippe auf Sichern – er erscheint sofort in der Liste.' : text;
    }
    for (const b of Array.from(document.querySelectorAll('[data-tr-act="save-name"]')) as HTMLButtonElement[]) {
      b.disabled = kind === 'saving';
      b.classList.toggle('saved-btn', kind === 'ok');
      b.textContent = kind === 'saving' ? 'Speichert …' : kind === 'ok' ? 'Gespeichert ✓' : 'Sichern';
      if (kind === 'ok') {
        trBtnResetTimer = setTimeout(() => {
          trBtnResetTimer = null;
          for (const b2 of Array.from(document.querySelectorAll('[data-tr-act="save-name"]')) as HTMLButtonElement[]) {
            if (!b2.disabled) { b2.textContent = 'Sichern'; b2.classList.remove('saved-btn'); }
          }
        }, 2600);
      }
    }
  }

  function flashOwnTrophyRow() {
    for (const r of Array.from(document.querySelectorAll('.wr-tr-row.me'))) {
      r.classList.remove('just-saved');
      void (r as HTMLElement).offsetWidth;
      r.classList.add('just-saved');
    }
    window.setTimeout(() => {
      for (const r of Array.from(document.querySelectorAll('.wr-tr-row.me.just-saved'))) r.classList.remove('just-saved');
    }, 2400);
  }

  async function triggerTrophySave(rootEl: HTMLElement) {
    if (trophyMsgState.kind === 'saving') return;
    const box = rootEl === trophyCard ? trophyCard : (document.getElementById('krTrophySlot') as HTMLElement);
    const inp = box && (box.querySelector('.wr-tr-name') as HTMLInputElement);
    if (!inp) return;
    const val = (inp.value || '').trim();
    if (!val) {
      setTrophyMsg('err', 'Bitte gib zuerst einen Namen ein (mindestens 1 Zeichen).');
      inp.classList.add('tr-invalid');
      try { inp.focus(); } catch {}
      return;
    }
    inp.classList.remove('tr-invalid');
    try { inp.blur(); } catch {}
    if (val === trophyState.myName) {
      setTrophyMsg('ok', `✓ Gespeichert: „${val}“ steht bereits in der Bestenliste${trophyState.rank ? ` (Platz #${trophyState.rank})` : ''}.`);
      flashOwnTrophyRow();
      try { rally.ui.toast('Name in Bestenliste gespeichert ✓', 2800); } catch {}
      return;
    }
    inp.disabled = true;
    setTrophyMsg('saving', `„${val}“ wird in der Bestenliste gespeichert …`);
    try {
      await saveTrophyName(val);
      for (const i2 of Array.from(box.querySelectorAll('.wr-tr-name')) as HTMLInputElement[]) { i2.disabled = false; i2.value = val; }
      setTrophyMsg('ok', `✓ Gespeichert: „${val}“ steht jetzt in der Bestenliste${trophyState.rank ? ` auf Platz #${trophyState.rank}` : ''}!`);
      flashOwnTrophyRow();
      try { rally.ui.toast(`Name „${val}“ in Bestenliste gespeichert ✓`, 3200); } catch {}
    } catch (e: any) {
      const msg = (e && e.message) ? String(e.message).slice(0, 90) : 'Verbindungsproblem';
      inp.disabled = false;
      if (document.activeElement !== inp) inp.value = val;
      setTrophyMsg('err', `Nicht gespeichert (${msg}). Bitte erneut auf Sichern tippen.`);
      try { rally.ui.toast('Speichern fehlgeschlagen – bitte erneut versuchen', 3600); } catch {}
    }
  }

  function handleTrophyClick(ev: Event, rootEl: HTMLElement) {
    const t = (ev.target as HTMLElement).closest('[data-tr-act]') as HTMLElement;
    if (!t) return;
    ev.preventDefault();
    ev.stopPropagation();
    const act = t.dataset.trAct;
    if (act === 'hide') {
      trophyDismissedFor = trophyState.key || '';
      syncTrophyCard();
    } else if (act === 'open-board') {
      openLeaderboard('board', { course: trophyState.course, reverse: trophyState.reverse ? '1' : '0', mode: trophyState.mode });
    } else if (act === 'retry') {
      doTrophySubmit(trophyLastPayload, true);
    } else if (act === 'save-name') {
      triggerTrophySave(rootEl);
    }
  }
  trophyCard.addEventListener('click', (ev) => handleTrophyClick(ev, trophyCard));
  const onTrInput = (ev: Event) => {
    const t = ev.target as HTMLElement;
    if (!t || !t.classList || !t.classList.contains('wr-tr-name')) return;
    t.classList.remove('tr-invalid');
    if (trophyMsgState.kind === 'ok' || trophyMsgState.kind === 'err') {
      trophyMsgState = { kind: 'idle', text: '' };
      for (const el of Array.from(document.querySelectorAll('[data-tr-msg]')) as HTMLElement[]) {
        el.className = 'wr-tr-msg';
        el.textContent = 'Tippe auf Sichern, um diesen Namen in der Bestenliste zu speichern.';
      }
      for (const b of Array.from(document.querySelectorAll('[data-tr-act="save-name"]')) as HTMLButtonElement[]) {
        b.textContent = 'Sichern'; b.classList.remove('saved-btn');
      }
    }
  };
  const onTrKeydown = (ev: KeyboardEvent) => {
    const t = ev.target as HTMLElement;
    if (!t || !t.classList || !t.classList.contains('wr-tr-name') || ev.key !== 'Enter') return;
    ev.preventDefault();
    ev.stopPropagation();
    const root = t.closest('#wrTrophyCard') ? trophyCard : (document.getElementById('krTrophySlot') as HTMLElement);
    if (root) triggerTrophySave(root as HTMLElement);
  };
  trophyCard.addEventListener('input', onTrInput);
  trophyCard.addEventListener('keydown', onTrKeydown);
  document.addEventListener('input', onTrInput);
  document.addEventListener('keydown', onTrKeydown);
  document.addEventListener('click', (ev) => {
    const slot = document.getElementById('krTrophySlot');
    if (slot && slot.contains(ev.target as Node)) handleTrophyClick(ev, slot);
  });
  window.addEventListener('wr-trophy', () => syncTrophyCard());
  setInterval(() => {
    if (trophyState.status === 'idle') return;
    placeTrophyFree();
    renderKidsTrophySlot();
  }, 500);

  function notifyTrophy() {
    try { window.dispatchEvent(new CustomEvent('wr-trophy')); } catch {}
    syncTrophyCard();
  }

  async function doTrophySubmit(payload: any, force = false) {
    if (!payload || !Number.isFinite(payload.timeSec)) return null;
    trophyLastPayload = payload;
    const dedupeKey = `${payload.mode}:${payload.course}:${payload.reverse}:${payload.timeSec}`;
    if (!force) {
      const prev = lastSubmitByKey.get(dedupeKey) || 0;
      if (Date.now() - prev < 60000) return null;
    }
    lastSubmitByKey.set(dedupeKey, Date.now());
    trophyMsgState = { kind: 'idle', text: '' };
    const key = `${dedupeKey}:${Date.now()}`;
    trophyState = {
      status: 'loading',
      key,
      course: payload.course,
      reverse: payload.reverse,
      mode: payload.mode,
      timeSec: payload.timeSec,
      myName: (user && user.displayName) || 'Fahrer',
      myId: user && user.id,
    };
    trophyDismissedFor = null;
    notifyTrophy();
    try {
      await ensureSession();
      trophyState.myName = (user && user.displayName) || trophyState.myName;
      trophyState.myId = (user && user.id) || trophyState.myId;
      notifyTrophy();
      const res = await api('/api/runs', { method: 'POST', body: payload });
      (window as any).__wrLastSubmit = { ...res, at: Date.now() };
      (window as any).__wrLastSubmitError = null;
      trophyState = {
        ...trophyState,
        status: 'done',
        updatedAt: Date.now(),
        myName: (res.entry && res.entry.name) || trophyState.myName,
        myId: (res.entry && res.entry.userId) || trophyState.myId,
        rank: res.rank,
        totalEntries: res.totalEntries,
        topTen: res.topTen || [],
        topTenCutoffSec: res.topTenCutoffSec,
        isCourseRecord: !!res.isCourseRecord,
        isPersonalBest: !!res.isPersonalBest,
      };
      notifyTrophy();
      const msg = res.rank === 1
        ? `🏆 Streckenrekord! Rang #1 in der Bestenliste`
        : res.rank && res.rank <= 10
          ? `🏆 Top 10! Dein Name steht auf Platz #${res.rank} (${res.isPersonalBest ? 'neue Bestzeit' : 'gespeichert'})`
          : res.rank
            ? `Bestenliste: Rang #${res.rank} – weiter so!`
            : 'Lauf in Bestenliste gespeichert';
      try { rally.ui.toast(msg, 4200); } catch {}
      return res;
    } catch (e: any) {
      const msg = (e && e.message) ? String(e.message) : String(e);
      console.warn('Cloud run upload failed:', msg);
      (window as any).__wrLastSubmitError = msg;
      trophyState = { ...trophyState, status: 'error', error: msg };
      notifyTrophy();
      return null;
    }
  }

  async function saveTrophyName(displayName: string) {
    await ensureSession();
    const ctx = { course: trophyState.course, reverse: trophyState.reverse ? '1' : '0', mode: trophyState.mode || 'classic' };
    const d = await api('/api/me', { method: 'PATCH', body: { displayName, context: ctx } });
    saveSession(d.token || token, d.user);
    if (d.contextBoard) {
      const cb = d.contextBoard;
      trophyState = {
        ...trophyState,
        status: 'done',
        updatedAt: Date.now(),
        myName: d.user.displayName,
        myId: d.user.id,
        rank: cb.rank,
        totalEntries: cb.totalEntries,
        topTen: cb.topTen || [],
        topTenCutoffSec: cb.topTenCutoffSec,
      };
    } else {
      trophyState = { ...trophyState, myName: d.user.displayName, myId: d.user.id };
    }
    notifyTrophy();
    return d;
  }

  // Count each driver once per tab session on real race start (even if they quit before finishing)
  function reportDriveStart() {
    try {
      if (!token || !user || !user.id) return;
      const uid = String(user.id);
      const key = `wrDrivePing:${uid}`;
      if (drivePingedUsers.has(uid)) return;
      try { if (sessionStorage.getItem(key)) { drivePingedUsers.add(uid); return; } } catch {}
      drivePingedUsers.add(uid);
      try { sessionStorage.setItem(key, String(Date.now())); } catch {}
      const flowStg: any = (rally.flow && rally.flow.stage) || {};
      const spec: any = (rally.state && rally.state().spec) || {};
      const course = String(flowStg.course || flowStg.id || spec.course || '').toLowerCase();
      const mode = (window.__wrKids && window.__wrKids.isActive()) ? 'kids' : 'classic';
      api('/api/drive', { method: 'POST', body: { course, mode } }).catch(() => {});
    } catch {}
  }

  // Auto-submit finished runs via exact game results hook (Classic AND Kids)
  if (rally.ui && typeof rally.ui.show === 'function') {
    const origShow = rally.ui.show.bind(rally.ui);
    rally.ui.show = function (name: string, data: any, ...rest: any[]) {
      const out = origShow(name, data, ...rest);
      try {
        if (name === 'hud') reportDriveStart();
        if (name === 'results' && data && data.result && data.result.me) {
          const me = data.result.me;
          const stg = data.result.stage || {};
          const t = Number(me.time);
          if (Number.isFinite(t) && t >= 15) {
            const isKids = !!(window.__wrKids && window.__wrKids.isActive());
            const flowStg: any = (rally.flow && rally.flow.stage) || {};
            const spec: any = (rally.state && rally.state().spec) || {};
            const course = stg.course || flowStg.course || flowStg.id || spec.course;
            if (course) {
              doTrophySubmit({
                course: String(course).toLowerCase(),
                reverse: isKids ? false : !!(stg.reverse ?? spec.reverse),
                condition: stg.condition || spec.condition || 'clear',
                car: me.car || stg.car || spec.car || 'vesper',
                timeSec: t,
                penaltySec: me.penalty || 0,
                topSpeedKmh: (me.topSpeed || 0) * 3.6,
                avgSpeedKmh: (me.avgSpeed || 0) * 3.6,
                lengthKm: (stg.length || spec.length || 6000) / 1000,
                mode: isKids ? 'kids' : 'classic',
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
    for (const el of document.querySelectorAll('#app .nav, #app button, .rlyBtn, .rlyFull')) {
      const cs = getComputedStyle(el as HTMLElement);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
      const r = (el as HTMLElement).getBoundingClientRect();
      if (r.width < 14 || r.height < 10) continue;
      if (r.width >= vw * 0.94 && r.height >= vh * 0.94) continue;
      obstacles.push({ x: r.left, y: r.top, r: r.right, b: r.bottom });
    }
    const candidates = [
      { left: '12px', top: '64px', right: 'auto', bottom: 'auto' },
      { left: '12px', top: '16px', right: 'auto', bottom: 'auto' },
      { left: 'auto', top: '64px', right: '12px', bottom: 'auto' },
      { left: 'auto', top: '16px', right: '12px', bottom: 'auto' },
      { left: '12px', top: 'auto', right: 'auto', bottom: '18px' },
      { left: 'auto', top: 'auto', right: '12px', bottom: '18px' },
      { left: 'auto', top: '36%', right: '12px', bottom: 'auto' },
      { left: '12px', top: '36%', right: 'auto', bottom: 'auto' },
    ];
    const measureHit = () => {
      const b = bar.getBoundingClientRect();
      let area = 0;
      for (const o of obstacles) {
        const ix = Math.max(0, Math.min(b.right, o.r) - Math.max(b.left, o.x));
        const iy = Math.max(0, Math.min(b.bottom, o.b) - Math.max(b.top, o.y));
        if (ix > 0 && iy > 0) area += ix * iy;
      }
      return area;
    };
    const inView = () => {
      const b = bar.getBoundingClientRect();
      return b.left >= 4 && b.top >= 4 && b.right <= vw - 4 && b.bottom <= vh - 4;
    };
    bar.classList.add('on');

    // Pass 1: full bar with zero overlap to native clickable buttons
    bar.classList.remove('compact');
    for (const c of candidates) {
      Object.assign(bar.style, c);
      if (inView() && measureHit() === 0) return true;
    }
    // Pass 2: compact bar (no Start row) with zero overlap
    bar.classList.add('compact');
    for (const c of candidates) {
      Object.assign(bar.style, c);
      if (inView() && measureHit() === 0) return true;
    }
    // Pass 3: compact bar at position inside viewport with minimal overlap – never hide navigation completely
    let bestC = candidates[0], bestArea = Infinity;
    for (const c of candidates) {
      Object.assign(bar.style, c);
      if (!inView()) continue;
      const area = measureHit();
      if (area < bestArea) { bestArea = area; bestC = c; }
    }
    Object.assign(bar.style, bestC);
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
    syncTrophyCard();
  }, 350);

  const apiObj = {
    getUser: () => user,
    getToken: () => token,
    ensureSession,
    loginPassword,
    loginGuest,
    passkeyRegister,
    passkeyLogin,
    prewarmLoginOptions,
    prewarmRegisterOptions,
    logoutToGate,
    openAccount,
    openLeaderboard,
    closeModal,
    api,
    fetchBoard,
    saveTrophyName,
    getTrophyState: () => ({ ...trophyState }),
    retryTrophySubmit: () => doTrophySubmit(trophyLastPayload, true),
  };
  (window as any).__wrCloud = apiObj;
  return apiObj;
}
