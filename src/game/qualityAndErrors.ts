// @ts-nocheck
import versionData from '../data/version.json';
export function init(__ctx: any): void {
function hb(s) {
    let t = "";
    try {
        let e = s.getExtension("WEBGL_debug_renderer_info");
        t = String(s.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : s.RENDERER));
    }
    catch { }
    if (typeof navigator !== "undefined" && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || ""))
        return "mobile";
    return /swiftshader|llvmpipe|basic render|software/i.test(t)
        ? "low"
        : /RTX\s*(40[789]0|50[789]0)|RX\s*(79|90)\d0|Apple M\d+ (Max|Ultra)/i.test(t)
            ? "ultra"
            : /Intel.*(U?HD Graphics|Iris)|Radeon\(TM\) Graphics|Vega \d+|Mali|Adreno|GTX (6|7|8|9)\d0|GTX 10[35]0|MX\d{3}/i.test(t)
                ? /U?HD Graphics|Mali|Adreno/i.test(t)
                    ? "low"
                    : "medium"
                : "high";
}
__ctx.hb = hb;
var fb = { club: 0.195, national: 0.125, works: 0.062, master: 0.01 };
function ub() {
    for (let s of __ctx.os)
        fb[s.id] != null && (s.shift = fb[s.id]);
}
__ctx.ub = ub;
var i4 = {
    "forest-fwd": {
        halden: {
            gravelSoft: [333.4, 83.5, 170, 253.6],
            gravelMedium: [337.2, 84.4, 171.8, 256.5],
            gravelHard: [340.1, 85.3, 173, 258.6],
        },
        vesper: {
            gravelSoft: [354.9, 88.5, 181.3, 270.3],
            gravelMedium: [358.5, 89.3, 183, 273],
            gravelHard: [361.6, 90.3, 184.1, 275.2],
        },
        tarn: {
            gravelSoft: [362.6, 90.1, 184.9, 276],
            gravelMedium: [366.8, 91.3, 187.2, 279.4],
            gravelHard: [368.6, 92.4, 188.5, 280.9],
        },
    },
    "forest-rev": {
        halden: {
            gravelSoft: [329.1, 96.1, 178.1, 261.1],
            gravelMedium: [333, 97.4, 180.4, 264.2],
            gravelHard: [336.2, 98.4, 182.3, 266.7],
        },
        vesper: {
            gravelSoft: [349.9, 102.4, 189.4, 277.6],
            gravelMedium: [353.6, 103.5, 191.6, 280.6],
            gravelHard: [357.7, 104.8, 193.8, 283.8],
        },
        tarn: {
            gravelSoft: [354.4, 103.6, 191.9, 281.3],
            gravelMedium: [359, 105.2, 194.5, 284.9],
            gravelHard: [363, 106.8, 196.9, 288.1],
        },
    },
    "snow-fwd": {
        halden: {
            snowStud: [285.2, 76.4, 151.5, 221.8],
            snowShort: [292.6, 78.1, 154.9, 227.5],
            snowSoft: [319.8, 85, 167.8, 248.5],
        },
        vesper: {
            snowStud: [303.2, 81.1, 160.9, 236.1],
            snowShort: [311, 82.8, 164.9, 242.2],
            snowSoft: [337.9, 90.1, 177.7, 263.1],
        },
        tarn: {
            snowStud: [313.2, 84.2, 167.3, 244.2],
            snowShort: [322.7, 86.9, 172.4, 251.8],
            snowSoft: [360.4, 96.6, 190, 282.4],
        },
    },
    "snow-rev": {
        halden: {
            snowStud: [283.4, 79.5, 146.7, 220.9],
            snowShort: [290.5, 81.5, 150.8, 226.5],
            snowSoft: [316.2, 88.4, 165.2, 246.5],
        },
        vesper: {
            snowStud: [299.8, 84, 155.4, 233.6],
            snowShort: [307.4, 86.2, 159.6, 239.7],
            snowSoft: [334.4, 93.9, 175, 260.8],
        },
        tarn: {
            snowStud: [309.7, 88.6, 161.7, 242.4],
            snowShort: [319.1, 91.7, 167.4, 249.9],
            snowSoft: [353.7, 101.7, 187.4, 276.7],
        },
    },
};
function Kl({ car: s, course: t, reverse: e, condition: i, tyre: n }) {
    let k = `${t}-${e ? "rev" : "fwd"}`, row = i4[k];
    if (!row || !row[s]) {
        let c = __ctx.COURSES[t] || { length: 7500, splitsAt: [0.27, 0.52, 0.77] }, len = (n4[k] && n4[k].length) || c.length, base = len / (t === "bavaria" ? 23.5 : 26.0), carF = ({ halden: 1, vesper: 1.03, tarn: 0.95 })[s] || 1, ty = n || __ctx.defaultTyreForCondition(t, i), tyF = ty === "tarmacSoft" ? 0.995 : ty === "tarmacHard" ? 1.012 : 1, time = Math.round(base * carF * tyF * (e ? 1.012 : 1) * 10) / 10, fr = c.splitsAt || [0.27, 0.52, 0.77];
        return { time, splits: fr.map((f) => Math.round(time * f * 10) / 10) };
    }
    let r = row[s][n || __ctx.defaultTyreForCondition(t, i)] || row[s].gravelMedium;
    return { time: r[0], splits: r.slice(1) };
}
__ctx.Kl = Kl;
var n4 = {
    "forest-fwd": { length: 9939, splits: [0.27005, 0.51997, 0.77] },
    "forest-rev": { length: 9829, splits: [0.27002, 0.51999, 0.76997] },
    "snow-fwd": { length: 7358, splits: [0.27005, 0.51998, 0.77005] },
    "snow-rev": { length: 7248, splits: [0.27001, 0.52001, 0.77001] },
    "bavaria-fwd": { length: 6781, splits: [0.27, 0.52, 0.77] },
    "bavaria-rev": { length: 6671, splits: [0.27, 0.52, 0.77] },
    "srilanka-fwd": { length: 6348, splits: [0.27, 0.52, 0.77] },
    "srilanka-rev": { length: 6238, splits: [0.27, 0.52, 0.77] },
};
__ctx.Zl = ({ course: s, reverse: t }) => {
    let e = n4[`${s}-${t ? "rev" : "fwd"}`], c = (__ctx.COURSES || {})[s];
    if (!e && c)
        return { length: c.length, splitFractions: c.splitsAt };
    return { length: e.length, splitFractions: e.splits };
};
var v1 = (s) => document.getElementById(s);
__ctx.Ea = {
    progress(s, t) {
        let e = v1("boot");
        if (!e)
            return;
        let i = e.querySelector("i"), n = e.querySelector("span");
        (i &&
            (i.style.width =
                (Math.max(0, Math.min(1, s)) * 100).toFixed(1) + "%"),
            n && t && (n.textContent = t));
    },
    done() {
        let s = v1("boot");
        s &&
            ((s.style.transition = "opacity .5s"),
                (s.style.opacity = 0),
                setTimeout(() => s.remove(), 600));
    },
};
var qd = null;
function Gd({ title: s, text: t, detail: e = "", button: i = "Start again", }) {
    if (qd)
        return qd;
    let n = (qd = document.createElement("div"));
    ((n.id = "failed"),
        n.setAttribute("role", "alert"),
        (n.style.cssText =
            'position:fixed;inset:0;z-index:99;background:#f2f0ea;color:#14181a;font:400 18px/1.5 "Archivo Variable",system-ui,sans-serif;display:grid;place-content:center;justify-items:start;padding:40px;overflow:auto'));
    let r = document.createElement("div");
    r.style.maxWidth = "680px";
    let o = (h, c, f = "") => {
        let u = document.createElement(h);
        return ((u.textContent = c), (u.style.cssText = f), r.append(u), u);
    };
    (o("h1", s, "font-size:clamp(28px,8vw,38px);line-height:1.1;font-weight:800;margin:0 0 16px"),
        o("p", t, "margin:0 0 20px"));
    const tip = document.createElement("div");
    tip.id = "failedRetryHint";
    tip.style.cssText = "background:#fff4cc;border-left:5px solid #d6a300;border-radius:8px;padding:14px 16px;margin:0 0 20px;font:600 15px/1.55 system-ui,-apple-system,sans-serif;color:#1d241d";
    tip.innerHTML = "<div><strong>Hinweis:</strong> Falls das Spiel gerade aktualisiert wurde, bitte kurz warten – am besten <strong>in einer Minute nochmal versuchen</strong>. Klicke danach einfach unten auf den Button oder lade die Seite neu.</div><div style=\"font-size:12px;font-weight:400;margin-top:6px;color:#4a524a\">If the game was just updated, please try again in about a minute.</div>";
    r.append(tip);
    let a = o("button", "Start again / Neu laden", 'font:700 18px "Archivo Variable",system-ui,sans-serif;background:#14181a;color:#f2f0ea;border:0;padding:15px 26px;border-radius:8px;cursor:pointer;touch-action:manipulation');
    if (((a.onclick = () => location.reload()), e)) {
        let h = document.createElement("details");
        h.style.marginTop = "28px";
        let c = document.createElement("summary");
        ((c.textContent = "Technical details"), (c.style.cursor = "pointer"));
        let f = document.createElement("pre");
        ((f.textContent = e),
            (f.style.cssText =
                "white-space:pre-wrap;font:13px/1.4 ui-monospace,Consolas,monospace;max-height:40vh;overflow:auto"),
            h.append(c, f),
            r.append(h));
    }
    const verP = o("p", `World Race Version ${versionData.version} (SemVer)`, "margin:18px 0 0;font-size:13px;color:#6a7268;font-weight:600");
    verP.id = "failedVersion";
    (n.append(r), document.body.append(n));
    let l = v1("boot");
    return (l && l.remove(), a.focus(), n);
}
__ctx.db = () => !!qd;
function x1() {
    return Gd({
        title: "This game needs WebGL 2",
        text: 'Your browser cannot draw 3D graphics on this computer. Open the game in a current version of Chrome or Edge and check that "Use graphics acceleration when available" is switched on in the browser settings under System.',
    });
}
__ctx.x1 = x1;
function ro(s, t = "") {
    if (typeof window !== "undefined" && window.__wrGfxRecovery && /graphics driver stopped|context lost/i.test(String((s && s.message) || s)))
        return window.__wrGfxRecovery.handleLoss(s);
    console.error(s);
    let e = String((s && s.message) || s);
    if (/Download failed for|Load failed|Failed to fetch|HTTP 5\d\d/i.test(e) && !window.rally?.ready)
        return Gd({
            title: "Verbindung beim Laden unterbrochen",
            text: "Eine Spieledatei konnte nicht vollständig geladen werden. Bitte kurz warten, Netzwerk prüfen und unten auf neu laden tippen – deine Zeiten und Einstellungen sind gespeichert.",
            detail: `${t ? t + ": " : ""}${e}\n${navigator.userAgent}\nbuild 2026-12-25T03:05`,
        });
    return /WebGL/i.test(e) && /creat|context/i.test(e)
        ? x1()
        : /allocat|out of memory|could not be decoded/i.test(e)
            ? Gd({
                title: "Not enough memory",
                text: "Your computer has no memory left for the game. Close other programs or browser tabs, then start again. Your times and settings are saved.",
                detail: `${t}: ${e}
${navigator.userAgent}`,
            })
            : /file is damaged|No such file|Missing file|Cannot read assets/.test(e)
                ? Gd({
                    title: "The game file is not complete",
                    text: "A part of it is missing or damaged. Download the file again and open the new copy.",
                    detail: `${t}: ${e}`,
                })
                : Gd({
                    title: "The game has stopped",
                    text: "Something went wrong and the game cannot go on. Your times and settings are saved.",
                    detail: `${t ? t + ": " : ""}${e}
${(s && s.stack) || ""}
${navigator.userAgent}
build 2026-12-25T03:05`,
                });
}
__ctx.ro = ro;
}
