// @ts-nocheck
export function init(__ctx: any): void {
var du = (s) => Math.round(s * 10) / 10, _v = (s) => s.map((t) => du(t[0]) + " " + du(t[1])).join("L"), pu = (s, t = "0 0 100 100", e = "") => `<svg class="ic ${e}" viewBox="${t}" aria-hidden="true">${s}</svg>`, c_ = {
    6: [20, 150],
    5: [36, 92],
    4: [55, 58],
    3: [76, 38],
    2: [98, 25],
    1: [124, 17],
    hairpin: [180, 17],
    square: [90, 0],
}, Vc = {
    l: "left",
    r: "right",
    acute: "hairpin",
    opening: "opens",
    open: "opens",
    tightening: "tightens",
    tight: "tightens",
    bumpy: "bumps",
    bump: "bumps",
    sq: "square",
    narrow: "narrows",
    "dont cut": "dontcut",
    "don't cut": "dontcut",
    "do not cut": "dontcut",
    splash: "watersplash",
    ford: "watersplash",
    icy: "ice",
    slippy: "slippery",
    brow: "crest",
    "double caution": "doublecaution",
    "triple caution": "triplecaution",
    "!": "caution",
    "!!": "doublecaution",
    "!!!": "triplecaution",
    "water splash": "watersplash",
    "over jump": "jump",
    "over crest": "overcrest",
    "over finish": "overfinish",
    flatout: "flat",
    "flat out": "flat",
    "very long": "verylong",
    "keep left": "keepleft",
    "keep right": "keepright",
    "keep middle": "keepmiddle",
    "big jump": "bigjump",
    "loose gravel": "loosegravel",
    tarmac: "asphalt",
}, hu = {
    jump: ["jump"],
    bigjump: ["jump", "big jump"],
    jumpmaybe: ["jump", "jump, maybe"],
    water: ["water"],
    watersplash: ["water", "water splash"],
    bridge: ["bridge"],
    narrows: ["narrows"],
    gate: ["narrows", "through gate"],
    caution: ["caution"],
    doublecaution: ["caution2", "double caution"],
    triplecaution: ["caution2", "triple caution"],
    crest: ["crest"],
    overcrest: ["crest", "over crest"],
    flatovercrest: ["crest", "flat over crest"],
    finish: ["finish"],
    overfinish: ["finish", "over finish"],
    ice: ["ice"],
    slippery: ["ice", "slippery"],
    bumps: ["bumps"],
    ruts: ["bumps", "ruts"],
    dip: ["dip"],
    keepleft: ["keepleft", "keep left"],
    keepright: ["keepright", "keep right"],
    keepmiddle: ["straight", "keep middle"],
}, Ev = {
    dontcut: "don't cut",
    verylong: "very long",
    loosegravel: "loose gravel",
    asphalt: "tarmac",
    snow: "deep snow",
    rocks: "rocks inside",
    logs: "logs inside",
    trees: "trees outside",
    flat: "flat out",
};
function So(s) {
    let t = {
        kind: null,
        dir: null,
        sev: null,
        to: null,
        mods: [],
        features: [],
        link: null,
        gap: null,
        words: [],
    }, e = [], i = [];
    for (let o = 0; o < s.length; o++) {
        let a = String(s[o]).toLowerCase().replace(/[_-]/g, " ").trim(), l = o + 1 < s.length ? a + " " + String(s[o + 1]).toLowerCase() : "";
        if (Vc[l])
            (i.push(Vc[l]), o++);
        else
            for (let h of Vc[a] || hu[a] || Ev[a] ? [Vc[a] || a] : a.split(" "))
                i.push(Vc[h] || h);
    }
    let n = null;
    for (let o = 0; o < i.length; o++) {
        let a = i[o], l = i[o - 1];
        if (a === "left" || a === "right")
            ((t.dir = t.dir || a), (t.kind = t.kind || "corner"));
        else if (/^[1-6]$/.test(a) && (l === "tightens" || l === "opens"))
            t.to = +a;
        else if (/^[1-6]$/.test(a) && t.sev == null)
            ((t.sev = +a), (t.kind = t.kind || "corner"));
        else if (/^d?\d+$/.test(a))
            t.gap = +a.replace("d", "");
        else if (a === "hairpin" || a === "square")
            t.kind = a;
        else if (a === "into" || a === "and") {
            if (!t.kind && !t.mods.length && !t.features.length)
                continue;
            if (((t.link = a),
                i.slice(o + 1).some((h) => h === "left" || h === "right"))) {
                n = So(i.slice(o + 1)).text;
                break;
            }
        }
        else {
            if (a === "over" || a === "to" || a === "")
                continue;
            hu[a]
                ? (t.features.push(hu[a][0]), e.push(hu[a][1] || a))
                : t.mods.push(a);
        }
    }
    !t.dir && t.kind === "corner" && (t.kind = null);
    let r = t.mods.map((o) => t.to && (o === "tightens" || o === "opens")
        ? `${o} to ${t.to}`
        : Ev[o] || o);
    return (t.kind
        ? (t.name =
            t.kind === "corner"
                ? `${t.dir} ${t.sev ?? ""}`.trim()
                : `${t.kind} ${t.dir || ""}`.trim())
        : ((t.kind =
            t.features.shift() ||
                (t.mods.length &&
                    !t.mods.every((o) => o === "flat" || o === "straight")
                    ? "text"
                    : "straight")),
            (t.name =
                t.kind === "text"
                    ? ""
                    : e.shift() ||
                        (r.length ? "" : t.gap ? t.gap + " m" : "straight"))),
        (t.words = [...r, ...e]),
        (t.text =
            [[t.name, ...r].filter(Boolean).join(" "), ...e]
                .filter(Boolean)
                .join(", ") + (n ? ` ${t.link} ${n}` : t.link ? ", " + t.link : "")),
        t);
}
__ctx.So = So;
function h_(s, t, { tightens: e, opens: i, long: n } = {}) {
    let r = [[0, 0]], o = (s * Math.PI) / 180, a = s >= 180 ? 34 : 30, l = s >= 180 ? 26 : 30, h = 0, c = -a, f = 0;
    if ((r.push([h, c]), !t))
        return ((h += 38), r.push([h, c]), { p: r, h: Math.PI / 2 });
    let u = 28;
    for (let p = 0; p < u; p++) {
        let g = (p + 0.5) / u, m = t * (n ? 1.5 : 1);
        (e && (m *= 1.75 - 1.35 * g), i && (m *= 0.4 + 1.35 * g), (f += o / u));
        let d = (m * o) / u;
        ((h += Math.sin(f - o / u / 2) * d),
            (c -= Math.cos(f - o / u / 2) * d),
            r.push([h, c]));
    }
    return ((h += Math.sin(f) * l),
        (c -= Math.cos(f) * l),
        r.push([h, c]),
        { p: r, h: f });
}
function kv(s, t, { box: e = 100, pad: i = 8, w: n = 13, head: r = 1, flip: o = !1, ball: a = 0, } = {}) {
    o && ((s = s.map(([d, v]) => [-d, v])), (t = -t));
    let l = n * 2.05 * r, h = n * 1.5 * r, c = i + Math.max(n / 2, a), f = s, u = 1, p;
    for (let d = 0; d < 3; d++) {
        let [v, x] = f[f.length - 1];
        p = [
            [v + Math.sin(t) * l, x - Math.cos(t) * l],
            [v + Math.cos(t) * h, x + Math.sin(t) * h],
            [v - Math.cos(t) * h, x - Math.sin(t) * h],
        ];
        let b = [...f.map((z) => z[0]), ...p.map((z) => z[0])], y = [...f.map((z) => z[1]), ...p.map((z) => z[1])], w = Math.min(...b), S = Math.max(...b), M = Math.min(...y), _ = Math.max(...y), T = e - 2 * c;
        u = d === 2 ? 1 : Math.min(T / (S - w), T / (_ - M));
        let E = (w + S) / 2, k = (M + _) / 2;
        f = f.map(([z, D]) => [e / 2 + (z - E) * u, e / 2 + (D - k) * u]);
    }
    let [g, m] = f[f.length - 1];
    return ((p = [
        [g + Math.sin(t) * l, m - Math.cos(t) * l],
        [g + Math.cos(t) * h, m + Math.sin(t) * h],
        [g - Math.cos(t) * h, m - Math.sin(t) * h],
    ]),
        `<path d="M${_v(f)}" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linejoin="round"/><path d="M${_v(p)}Z" fill="currentColor"/>` +
            (a
                ? `<circle cx="${du(f[0][0])}" cy="${du(f[0][1])}" r="${a}" fill="currentColor"/>`
                : ""));
}
var Oi = (s, t = 9, e = "") => `<path d="${s}" fill="none" stroke="currentColor" stroke-width="${t}" ${e}/>`, Tv = {
    crest: Oi("M6 74C28 74 34 44 50 44S72 74 94 74", 11) +
        '<path d="M50 8l15 19H56v9H44v-9H35z" fill="currentColor"/>',
    jump: Oi("M4 88C22 88 28 62 42 54", 11) +
        Oi("M64 88h32", 11) +
        Oi("M36 36C46 16 66 16 76 40", 10) +
        '<path d="M82 64L62 42l30-9z" fill="currentColor"/>',
    water: Oi("M8 44q10.500-13 21 0t21 0 21 0 21 0", 9) +
        Oi("M8 64q10.500-13 21 0t21 0 21 0 21 0", 9) +
        Oi("M8 84q10.500-13 21 0t21 0 21 0 21 0", 9) +
        '<path d="M50 6c8 10 11 14 11 19a11 11 0 0 1-22 0c0-5 3-9 11-19z" fill="currentColor"/>',
    bridge: Oi("M20 8q14 12 14 26v32q0 14-14 26", 9) +
        Oi("M80 8q-14 12-14 26v32q0 14 14 26", 9) +
        Oi("M50 92V34", 9) +
        '<path d="M50 12l14 24H36z" fill="currentColor"/>',
    narrows: Oi("M16 94V66L36 42V8", 10) +
        Oi("M84 94V66L64 42V8", 10) +
        '<path d="M8 40l16-2-5 15zM92 40l-16-2 5 15z" fill="currentColor"/>',
    caution: '<path d="M41 8h18l-4 54H45z" fill="currentColor"/><circle cx="50" cy="82" r="10" fill="currentColor"/>',
    caution2: '<path d="M22 8h18l-4 54H26zM60 8h18l-4 54H64z" fill="currentColor"/><circle cx="31" cy="82" r="10" fill="currentColor"/><circle cx="69" cy="82" r="10" fill="currentColor"/>',
    ice: Oi("M50 8v84M13.600 29l72.800 42M86.400 29L13.600 71", 7) +
        Oi("M38 14l12 11 12-11M38 86l12-11 12 11M17 45l15-5-3-16M83 55l-15 5 3 16M83 45l-15-5 3-16M17 55l15 5-3 16", 6),
    finish: '<path d="M16 6h9v88h-9z" fill="currentColor"/><path d="M25 10h60v42H25z" fill="none" stroke="currentColor" stroke-width="5"/><path d="M25 10h20v21H25zM65 10h20v21H65zM45 31h20v21H45z" fill="currentColor"/>',
    straight: Oi("M50 94V34", 13) + '<path d="M50 8l19 27H31z" fill="currentColor"/>',
    text: Oi("M50 94V34", 13) + '<path d="M50 8l19 27H31z" fill="currentColor"/>',
    dontcut: Oi("M22 92C22 52 42 34 84 30", 9) + Oi("M58 62l26 26M84 62L58 88", 9),
    dip: Oi("M6 30C26 30 32 62 50 62S74 30 94 30", 11) +
        '<path d="M50 96L35 77h9V72h12v5h9z" fill="currentColor"/>',
    keepleft: Oi("M66 94V72L34 50V36", 13) +
        '<path d="M34 8l19 29H15z" fill="currentColor"/>' +
        Oi("M88 94V8", 7),
    keepright: Oi("M34 94V72L66 50V36", 13) +
        '<path d="M66 8l19 29H47z" fill="currentColor"/>' +
        Oi("M12 94V8", 7),
    bumps: Oi("M6 66q11-26 22 0t22 0 22 0 22 0", 11),
};
__ctx.ml = (s, t = "") => pu(Tv[s] || Tv.text, "0 0 100 100", t);
function Cv(s, t = "") {
    if (s.kind !== "corner" && s.kind !== "hairpin" && s.kind !== "square")
        return __ctx.ml(s.kind, t);
    let [e, i] = c_[s.kind === "corner" ? s.sev || 4 : s.kind], n = {
        tightens: s.mods.includes("tightens"),
        opens: s.mods.includes("opens"),
        long: s.mods.includes("long") || s.mods.includes("verylong"),
    }, r = h_(e, i, n);
    return pu(kv(r.p, r.h, { flip: s.dir === "left", w: 13, pad: 5 }), "0 0 100 100", t);
}
__ctx.Cv = Cv;
__ctx.Iv = {
    tightens: '<svg class="ic" viewBox="0 0 60 40"><path d="M8 5l44 15L8 35" fill="none" stroke="currentColor" stroke-width="7"/></svg>',
    opens: '<svg class="ic" viewBox="0 0 60 40"><path d="M52 5L8 20l44 15" fill="none" stroke="currentColor" stroke-width="7"/></svg>',
};
var pl = (s, t, e = "", i = "") => pu((e ? Oi(e, 5) : "") +
    Oi(s, 10, 'stroke-linejoin="round"') +
    `<circle cx="${t[3]}" cy="${t[4]}" r="11" fill="currentColor"/><path transform="translate(${t[0]} ${t[1]}) rotate(${t[2]})" d="M0-22L15 4H-15z" fill="currentColor"/>` +
    i, "0 0 160 120", "tulip");
__ctx.p0 = {
    weekend: pl("M34 102V78C34 40 62 62 80 42S126 16 126 52V60", [126, 74, 180, 34, 104], "M34 78V14M80 42L64 10M126 40V8", ""),
    single: pl("M62 104V70C62 46 98 58 98 36V34", [98, 28, 0, 62, 104], "M62 70V12M98 52L136 74"),
    garage: pl("M54 104V58H92", [100, 58, 90, 54, 104], "M54 58V12", '<path d="M128 34v48M128 34l-10 0M128 82l-10 0" fill="none" stroke="currentColor" stroke-width="5"/>'),
    settings: pl("M80 106V84A26 26 0 0 0 100 42L110 33", [118, 26, 48, 80, 106], "M80 32V6M54 58H18M80 84A26 26 0 1 1 100 42"),
    controls: pl("M80 106V36", [80, 30, 0, 80, 106], "M20 60H140"),
    quit: pl("M80 106V60H36", [28, 60, -90, 80, 106], "M80 60V12M80 60H140"),
    flick: '<svg viewBox="0 0 392 412" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M92 424V262C92 130 156 78 300 78H410M262 424V296C262 262 278 246 314 246H410" fill="none" stroke="currentColor" stroke-width="9"/><path d="M184 338C184 262 128 268 128 212C128 140 196 162 276 162" fill="none" stroke="currentColor" stroke-width="31" stroke-linejoin="round"/><path d="M350 162L268 113V211Z" fill="currentColor"/><circle cx="184" cy="342" r="35" fill="currentColor"/></svg>',
};
function Lv(s) {
    let [t, e] = [s[0], s[Math.min(s.length - 1, 4)]], i = Math.atan2(e[0] - t[0], e[1] - t[1]), n = Math.cos(i), r = Math.sin(i), o = s.map(([f, u]) => {
        let p = f - t[0], g = u - t[1];
        return [-(p * n - g * r), -(p * r + g * n)];
    }), a = o.length, l = o[a - 1], h = o[Math.max(0, a - 5)], c = Math.atan2(l[0] - h[0], -(l[1] - h[1]));
    return `<svg class="ic tulip" viewBox="0 0 120 120" aria-hidden="true">${kv(o, c, { box: 120, pad: 6, w: 9, head: 1, ball: 10 })}</svg>`;
}
__ctx.Lv = Lv;
var zv = {
    engine: '<path d="M26 34h12v-8h22v8h8l8 10h10v28H76l-8 10H34l-8-10V60H14v10H6V38h8v10h12z" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/>',
    gearbox: '<path d="M22 24v52M50 24v52M78 24v26H22" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="22" cy="18" r="8" fill="currentColor"/><circle cx="50" cy="18" r="8" fill="currentColor"/><circle cx="78" cy="18" r="8" fill="currentColor"/><circle cx="22" cy="82" r="8" fill="currentColor"/><circle cx="50" cy="82" r="8" fill="currentColor"/>',
    suspension: '<path d="M50 6v12M50 82v12M32 18h36M32 82h36M32 26l36 10-36 10 36 10-36 10 36 10" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/>',
    steering: '<circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="8"/><path d="M14 46h72M50 50v36" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="50" cy="50" r="9" fill="currentColor"/>',
    body: '<path d="M6 66V52l16-6 14-18h32l14 18 12 4v16" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/><circle cx="27" cy="68" r="10" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="75" cy="68" r="10" fill="none" stroke="currentColor" stroke-width="7"/><path d="M40 68h22" stroke="currentColor" stroke-width="7"/>',
    lights: '<path d="M50 20c-26 0-34 14-34 30s8 30 34 30z" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/><path d="M62 26l30-8M62 42l32-3M62 58l32 3M62 74l30 8" stroke="currentColor" stroke-width="7"/>',
    tyre: '<circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="13"/><circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="7"/>',
    radiator: '<path d="M14 28h72v46H14zM32 28v46M50 28v46M68 28v46M26 28V14M74 74v14" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    intercooler: '<path d="M8 34h14v32H8M92 34H78v32h14M22 26h56v48H22zM36 26l-8 24 8 24M52 26l-8 24 8 24M68 26l-8 24 8 24" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    driveline: '<path d="M8 32v36M92 32v36M8 50h22M70 50h22M30 38h40v24H30zM50 38v24" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    fuel_cell: '<path d="M18 88V18q0-6 6-6h22q6 0 6 6v70M10 88h50M28 26h14v16H28zM52 50h10v18a9 9 0 0 0 18 0V38L66 24" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    battery: '<path d="M8 32h84v48H8zM20 32V20h16v12M64 32V20h16v12M20 56h18M62 56h18M71 47v18" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    airbox: '<path d="M12 46h76v38H12zM22 46l10-28h36l10 28M12 62h76" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    exhaust: '<path d="M6 62h20M26 46h44v32H26zM70 62h10M88 36q-9-8 0-16M74 32q-9-8 0-16" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    front: '<path d="M14 80V54l9-28q27-8 54 0l9 28v26zM14 54h72M25 67h9M66 67h9" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    rear: '<path d="M14 80V56l9-24q27-8 54 0l9 24v24zM14 56h72M8 18h84M28 18v13M72 18v13M22 68h14M64 68h14" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    glass: '<path d="M8 78L24 24q26-8 52 0l16 54q-42-12-84 0zM46 36L34 58M62 40L50 62" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    temp: '<path d="M46 12v38M46 16h18M46 31h18M8 78q10-10 21 0t21 0 21 0 21 0" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><circle cx="46" cy="56" r="11" fill="currentColor"/>',
    oil: '<path d="M8 40l14 6 12 24h32l22-32-20 8-10-8H34l-12 8M46 38V27M36 27h20" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M90 52q8 12 0 17-8-5 0-17z" fill="currentColor"/>',
    brake: '<circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" stroke-width="7"/><path d="M50 35v18M50 63v2M17 21a42 42 0 0 0 0 58M83 21a42 42 0 0 1 0 58" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
    flat: '<path d="M27 12Q6 48 28 74h44Q94 48 73 12M50 24v26M50 61v2M30 76v11M43 76v11M57 76v11M70 76v11" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
    clock: '<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="8"/><path d="M50 24v27l17 11" fill="none" stroke="currentColor" stroke-width="8"/>',
};
__ctx.Fv = (s) => __ctx.mu(s.startsWith("corner_") ? "suspension" : zv[s] ? s : "body");
__ctx.mu = (s, t = "") => pu(zv[s] || "", "0 0 100 100", t);
__ctx.Pv = `<svg class="plan" viewBox="0 0 110 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"><path d="M22 30Q22 12 38 9Q55 6 72 9Q88 12 88 30V168Q88 184 76 188Q55 193 34 188Q22 184 22 168Z"/><path d="M31 76Q55 64 79 76L73 96H37ZM37 146H73L78 164Q55 172 32 164ZM37 96V146M73 96V146"/><path d="M26 197H84"/></g>
<g fill="currentColor"><rect data-w="0" x="5" y="30" width="14" height="34" rx="3"/><rect data-w="1" x="91" y="30" width="14" height="34" rx="3"/><rect data-w="2" x="5" y="138" width="14" height="34" rx="3"/><rect data-w="3" x="91" y="138" width="14" height="34" rx="3"/></g></svg>`;
var f_ = (() => {
    let s = (t, e, i) => `<path d="M${t + 25} ${i}" class="ln"/><rect x="${t}" y="${e}" width="50" height="25" rx="6"/>`;
    return {
        roof: '<rect x="206" y="77" width="104" height="86" rx="10"/>',
        glass: '<path d="M176 70Q166 120 176 170L201 159V81zM315 82V158L334 166Q341 120 334 74z"/>',
        front: '<path d="M80 49H58Q22 51 17 84V156Q22 189 58 191H80V176H62Q36 174 33 152V88Q36 66 62 64H80z"/>',
        rear: '<path d="M370 49H392Q420 53 424 84V156Q420 187 392 191H370V176H388Q405 172 408 152V88Q405 68 388 64H370z"/>',
        side_R: '<path d="M86 49H364V63H86z"/>',
        side_L: '<path d="M86 177H364V191H86z"/>',
        exhaust: '<path d="M130 160H356" class="ln"/><rect x="350" y="152" width="40" height="16" rx="7"/>',
        driveline: '<path d="M176 120H346" class="ln"/><circle cx="350" cy="120" r="13"/>',
        intercooler: '<rect x="40" y="84" width="9" height="72" rx="2"/>',
        radiator: '<rect x="54" y="80" width="12" height="80" rx="2"/>',
        engine: '<path d="M76 94H86V88H112V94H122V146H112V152H86V146H76z"/>',
        airbox: '<rect x="78" y="68" width="34" height="15" rx="3"/>',
        battery: '<rect x="126" y="68" width="28" height="18" rx="2"/>',
        gearbox: '<path d="M127 98H146L172 110V130L146 142H127z"/>',
        fuel_cell: '<rect x="370" y="92" width="29" height="56" rx="4"/>',
        steering: '<circle cx="226" cy="143" r="21" class="halo"/><circle cx="226" cy="143" r="13" class="ring"/><path d="M212 143H178" class="ln"/>',
        corner_FR: s(78, 17, "42V62"),
        corner_FL: s(78, 198, "198V178"),
        corner_RR: s(325, 17, "42V62"),
        corner_RL: s(325, 198, "198V178"),
        lights: '<path d="M26 72L40 58L50 62L34 80zM26 168L40 182L50 178L34 160zM402 58H414L418 78H408zM402 182H414L418 162H408z"/>',
    };
})();
__ctx.Dv = (s) => `<svg class="map" viewBox="0 6 440 228" aria-hidden="true"><path class="hull" d="M58 49H392Q420 53 424 84V156Q420 187 392 191H58Q22 189 17 156V84Q22 51 58 49z"/>${Object.entries(f_)
    .map(([t, e]) => `<g data-i="${t}" class="${s(t)}">${e}</g>`)
    .join("")}</svg>`;
__ctx.Nv = '<svg class="ic" viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="8"/><path d="M43 67V34H53A9 9 0 0 1 53 53H43" fill="none" stroke="currentColor" stroke-width="8"/><path d="M15 22A45 45 0 0 0 15 78M85 22A45 45 0 0 1 85 78" fill="none" stroke="currentColor" stroke-width="8"/></svg>';
var fu = (...s) => s
    .map((t, e) => `<path fill="${t}" d="M${e * 12} 0h12v24h-12z"/>`)
    .join(""), uu = (...s) => s
    .map((t, e) => `<path fill="${t}" d="M0 ${(e * 24) / s.length}h36v${24 / s.length}H0z"/>`)
    .join(""), d0 = (s, t, e) => `<path fill="${s}" d="M0 0h36v24H0z"/><path fill="${t}" d="M10 0h6v24h-6zM0 9h36v6H0z"/>` +
    (e ? `<path fill="${e}" d="M11.500 0h3v24h-3zM0 10.500h36v3H0z"/>` : ""), Av = {
    FIN: d0("#fff", "#16407f"),
    SWE: d0("#0b5fa5", "#fdc500"),
    NOR: d0("#c1272d", "#fff", "#16305f"),
    FRA: fu("#1d3a8f", "#fff", "#d8202c"),
    ITA: fu("#0c8a48", "#fff", "#cc2434"),
    IRL: fu("#148f55", "#fff", "#f28a2e"),
    BEL: fu("#17181a", "#f8d12f", "#dd2f36"),
    EST: uu("#1b76c0", "#17181a", "#fff"),
    LAT: '<path fill="#97293a" d="M0 0h36v24H0z"/><path fill="#fff" d="M0 9.600h36v4.800H0z"/>',
    AUT: uu("#d8202c", "#fff", "#d8202c"),
    POL: uu("#fff", "#d3203f"),
    GER: uu("#17181a", "#d5202a", "#f7c92c"),
    JPN: '<path fill="#fff" d="M0 0h36v24H0z"/><circle cx="18" cy="12" r="6.500" fill="#c81432"/>',
    SUI: '<path fill="#d5202a" d="M0 0h36v24H0z"/><path fill="#fff" d="M15.500 5h5v14h-5zM11 9.500h14v5H11z"/>',
};
__ctx.Wc = (s) => Av[s]
    ? `<svg class="flag" viewBox="0 0 36 24" role="img" aria-label="${s}">${Av[s]}</svg>`
    : '<span class="flag none"></span>';
var u_ = {
    A: "A",
    B: "B",
    X: "X",
    Y: "Y",
    LB: "LB",
    RB: "RB",
    LT: "LT",
    RT: "RT",
    start: '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" stroke-width="2.500"/></svg>',
    view: '<svg viewBox="0 0 24 24"><path d="M4 5h11v9H4zM9 10h11v9H9z" fill="none" stroke="currentColor" stroke-width="2.500"/></svg>',
    LS: "L",
    RS: "R",
    dpad: '<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M9 3h6v6H9z" fill="currentColor"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M9 15h6v6H9z" fill="currentColor"/></svg>',
    left: '<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M3 9h6v6H3z" fill="currentColor"/></svg>',
    right: '<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M15 9h6v6h-6z" fill="currentColor"/></svg>',
}, Rv = {
    "←": "M19 12H6M11 6l-6 6 6 6",
    "→": "M5 12h13M13 6l6 6-6 6",
    "↑": "M12 19V6M6 11l6-6 6 6",
    "↓": "M12 5v13M6 13l6 6 6-6",
};
__ctx.ur = (s) => `<kbd class="key${s.length > 2 ? " wide" : ""}">${Rv[s] ? `<svg viewBox="0 0 24 24"><path d="${Rv[s]}" fill="none" stroke="currentColor" stroke-width="2.800"/></svg>` : s}</kbd>`;
__ctx.dr = (s) => `<kbd class="btn ${/^[ABXY]$/.test(s) ? "face" : /^(L|R)[BT]$/.test(s) ? "shoulder" : /^[LR]S$/.test(s) ? "stick" : "aux"}">${u_[s] || s}</kbd>`;
var Ov = (s = "right") => `<svg class="ic chev" viewBox="0 0 24 40"><path d="${s === "right" ? "M4 4l15 16L4 36" : "M20 4L5 20l15 16"}" fill="none" stroke="currentColor" stroke-width="6"/></svg>`;
__ctx.gu = '<svg class="ic ud" viewBox="0 0 20 40"><path data-step="1" d="M10 4l9 13H1z" fill="currentColor"/><path data-step="-1" d="M10 36L1 23h18z" fill="currentColor"/></svg>';
__ctx.Uv = '<svg class="ic" viewBox="0 0 40 40"><path d="M6 21l10 10L35 9" fill="none" stroke="currentColor" stroke-width="7"/></svg>';
__ctx.vu = {
    play: '<svg class="ic" viewBox="0 0 40 40"><path d="M10 5l25 15-25 15z" fill="currentColor"/></svg>',
    pause: '<svg class="ic" viewBox="0 0 40 40"><path d="M9 6h8v28H9zM23 6h8v28h-8z" fill="currentColor"/></svg>',
    restart: '<svg class="ic" viewBox="0 0 40 40"><path d="M6 6h6v28H6zM35 6v28L14 20z" fill="currentColor"/></svg>',
};
__ctx._o = (s) => Math.floor(s * 10 + 1e-4) / 10;
__ctx.rs = (s) => Math.round(s * 10) / 10;
var qc = (s) => (s < 10 ? "0" + s : "" + s);
function ua(s, t = 1) {
    if (s == null || !isFinite(s))
        return "";
    let e = s < 0;
    e && (s = -s);
    let i = 10 ** t, n = Math.floor(s * i + 1e-4), r = n % i;
    n = (n - r) / i;
    let o = n % 60, a = ((n - o) / 60) % 60, l = Math.floor(n / 3600);
    return ((e ? "−" : "") +
        (l ? l + ":" + qc(a) : a) +
        ":" +
        qc(o) +
        (t ? "." + String(r).padStart(t, "0") : ""));
}
__ctx.ua = ua;
function gl(s, t = 1) {
    if (s == null || !isFinite(s))
        return "";
    let e = 10 ** t, i = Math.round(s * e), n = i < 0 ? "−" : "+", r = Math.abs(i) / e;
    return r < 60 ? n + r.toFixed(t) : n + ua(r + 1e-6, t);
}
__ctx.gl = gl;
__ctx.vl = (s) => Math.floor(s / 60) + ":" + qc(Math.round(s % 60));
__ctx.m0 = (s) => qc(Math.floor((((s % 1440) + 1440) % 1440) / 60)) +
    ":" +
    qc(Math.floor(((s % 60) + 60) % 60));
__ctx.pr = (s) => s +
    (s % 100 > 10 && s % 100 < 14
        ? "th"
        : ["th", "st", "nd", "rd"][s % 10] || "th");
__ctx.Ce = (s) => String(s ?? "").replace(/[&<>"]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t]);
__ctx.Kr = Ov;
__ctx.Ti = (s, t, e, i = "") => `<span class="hint"${i ? ` data-hint="${i}"` : ""}><i class="k">${[].concat(s).map(__ctx.ur).join("")}</i><i class="p">${[].concat(t).map(__ctx.dr).join("")}</i>${__ctx.Ce(e)}</span>`;
__ctx.En = (...s) => `<footer class="hints">${s.filter(Boolean).join("")}</footer>`;
__ctx.ai = {
    move: () => __ctx.Ti(["↑", "↓"], "dpad", "Move"),
    adjust: () => __ctx.Ti(["←", "→"], "dpad", "Change"),
    ok: (s = "Select") => __ctx.Ti("Enter", "A", s, "ok"),
    back: (s = "Back") => __ctx.Ti("Esc", "B", s, "back"),
    tabs: (s = "Page") => __ctx.Ti(["Q", "E"], ["LB", "RB"], s),
    hide: () => __ctx.Ti("H", "view", "Hide interface", "hide"),
};
__ctx.js = (s, t = "") => `<header class="head"><h1>${__ctx.Ce(s)}</h1>${t ? `<div class="fact">${t}</div>` : ""}</header>`;
__ctx.vs = (s, t, e, { first: i = !1, about: n = "" } = {}) => `<div class="row nav" data-id="${s}" data-adj${i ? " data-first" : ""}${n ? ` data-about="${__ctx.Ce(n)}"` : ""}><span class="lab">${__ctx.Ce(t)}</span><span class="val"><i data-step="-1">${__ctx.Kr("left")}</i><span>${e}</span><i data-step="1">${__ctx.Kr()}</i></span></div>`;
__ctx.g0 = (s, t, e = !1) => `<div class="go nav" data-id="${s}"${e ? " data-first" : ""}><span>${__ctx.Ce(t)}</span>${__ctx.Kr()}</div>`;
__ctx.v0 = (s, t = "") => `<div class="acts" data-wrap>${s
    .filter(Boolean)
    .map(([e, i], n) => `<div class="act nav" data-id="${e}"${n ? "" : " data-first"}><span>${__ctx.Ce(i)}</span>${n ? "" : __ctx.Kr()}</div>`)
    .join("")}${t}</div>`;
__ctx.Gc = (s) => `<span class="no">${s ?? ""}</span>`;
__ctx.x0 = (s) => (s == null ? "" : s < 0 ? "up" : s > 0 ? "down" : "");
__ctx.Hv = (s) => `<span class="who"><b>${__ctx.Ce(s.driver)}</b><span>${__ctx.Ce(s.co || "")}</span></span>`;
__ctx.Ln = ua;
__ctx.y0 = (s) => gl(Math.abs(s)).slice(1) + (Math.abs(s) < 59.95 ? " s" : "");
__ctx.xl = gl;
__ctx.da = (s) => (s / 1e3).toFixed(2) + " km";
__ctx.xu = (s, t, e, i) => `<div class="tr ${t}" style="--i:${e};grid-template-columns:${i}">${s.join("")}</div>`;
var Eo = (s) => s + " %";
__ctx.mr = [
    {
        tab: "Driving",
        rows: [
            {
                id: "autoGear",
                name: "Gears",
                options: [
                    [!0, "Automatic"],
                    [!1, "Manual"],
                ],
                def: !0,
                about: "Manual: E/Q keys or the + / - touch buttons above gas and brake.",
            },
            {
                id: "steerAssist",
                name: "Steering help",
                options: [
                    [0, "Off"],
                    [1, "Low"],
                    [2, "High"],
                ],
                def: 2,
                about: "Eases the steering at speed and adds a little opposite lock in a slide.",
            },
            {
                id: "abs",
                name: "ABS",
                options: [
                    [!1, "Off"],
                    [!0, "On"],
                ],
                def: !0,
                about: "Keeps the wheels turning when you brake hard.",
            },
            {
                id: "tc",
                name: "Traction control",
                options: [
                    [0, "Off"],
                    [1, "Low"],
                    [2, "High"],
                ],
                def: 1,
                about: "Cuts power when the driven wheels spin.",
            },
            {
                id: "stability",
                name: "Stability control",
                options: [
                    [0, "Off"],
                    [1, "Low"],
                    [2, "High"],
                ],
                def: 1,
                about: "Brakes single wheels to stop a spin. Makes big slides harder.",
            },
            {
                id: "damage",
                name: "Damage",
                options: [
                    ["off", "Off"],
                    ["reduced", "Reduced"],
                    ["full", "Full"],
                    ["hybrid", "Hybrid"],
                ],
                def: "full",
                about: "Hybrid: metal still dents, but engine, brakes and steering never leave you crawling. Reduced: twice as much strength. Full: realistic failures.",
            },
            {
                id: "ghost",
                name: "Ghost car",
                options: [
                    ["off", "Off"],
                    ["best", "Your best run"],
                ],
                def: "best",
                about: "Drives along with you on stages you have finished before.",
            },
            {
                id: "compare",
                name: "Split times against",
                options: [
                    ["leader", "Stage leader"],
                    ["best", "Your best"],
                ],
                def: "leader",
                about: "What the green and red differences at the splits refer to.",
            },
        ],
    },
    {
        tab: "Co-driver",
        rows: [
            {
                id: "voice",
                name: "Voice",
                options: [
                    [!0, "On"],
                    [!1, "Off"],
                ],
                def: !0,
                about: "Reads the pace notes.",
            },
            {
                id: "callTiming",
                name: "Call timing",
                options: [
                    [-1, "Later"],
                    [0, "Normal"],
                    [1, "Earlier"],
                    [2, "Much earlier"],
                ],
                def: 0,
                about: "How far ahead of the corner each note is read.",
            },
            {
                id: "volVoice",
                name: "Voice volume",
                range: [0, 100, 5],
                show: Eo,
                def: 90,
            },
            {
                id: "notes",
                name: "Pace notes on screen",
                options: [
                    [!0, "Show"],
                    [!1, "Hide"],
                ],
                def: !0,
                about: "The next corners as arrows at the top of the screen.",
            },
            {
                id: "subtitles",
                name: "Subtitles",
                options: [
                    [!1, "Off"],
                    [!0, "On"],
                ],
                def: !1,
                about: "Writes out each note as it is read.",
            },
        ],
    },
    {
        tab: "Picture",
        rows: [
            {
                id: "quality",
                name: "Quality",
                options: [
                    ["low", "Low"],
                    ["mobile", "Mobile"],
                    ["medium", "Medium"],
                    ["high", "High"],
                    ["ultra", "Ultra"],
                ],
                def: "high",
                about: "Shadows, trees, dust and reflections together.",
            },
            {
                id: "bars",
                name: "Ultrawide screens",
                options: [
                    [!1, "Full width"],
                    [!0, "16:9"],
                ],
                def: !1,
                about: "Full width shows more at the sides. 16:9 has black bars instead. Other screens are not affected.",
            },
            {
                id: "renderScale",
                name: "Render scale",
                range: [50, 200, 10],
                show: Eo,
                def: 100,
                about: "Below 100 is faster and softer. Above 100 is sharper and slower.",
            },
            {
                id: "autoScale",
                name: "Automatic resolution",
                options: [
                    [!0, "On"],
                    [!1, "Off"],
                ],
                def: !0,
                about: "Goes below the render scale for a while when the game runs under 60 pictures a second.",
            },
            {
                id: "camera",
                name: "Camera",
                options: [
                    ["chase", "Behind, near"],
                    ["far", "Behind, far"],
                    ["bonnet", "Bonnet"],
                    ["driver", "Driver"],
                    ["bumper", "Bumper"],
                ],
                def: "chase",
                about: "C changes it while driving.",
            },
            {
                id: "hud",
                name: "Interface while driving",
                options: [
                    [!0, "Show"],
                    [!1, "Hide"],
                ],
                def: !0,
                about: "H switches it at any time.",
            },
            {
                id: "uiScale",
                name: "Interface size",
                range: [80, 120, 5],
                show: Eo,
                def: 100,
            },
            {
                id: "units",
                name: "Speed in",
                options: [
                    ["kmh", "km/h"],
                    ["mph", "mph"],
                ],
                def: "kmh",
            },
        ],
    },
    {
        tab: "Sound",
        rows: [
            {
                id: "volMaster",
                name: "Everything",
                range: [0, 100, 5],
                show: Eo,
                def: 80,
            },
            {
                id: "volEngine",
                name: "Engine",
                range: [0, 100, 5],
                show: Eo,
                def: 85,
            },
            {
                id: "volEffects",
                name: "Effects",
                range: [0, 100, 5],
                show: Eo,
                def: 80,
                about: "Gravel, wind, impacts, crowd.",
            },
            {
                id: "volVoice2",
                alias: "volVoice",
                name: "Co-driver",
                range: [0, 100, 5],
                show: Eo,
            },
            {
                id: "volMusic",
                name: "Music",
                range: [0, 100, 5],
                show: Eo,
                def: 50,
                about: "Plays in the menus only.",
            },
        ],
    },
    {
        tab: "Crew",
        rows: [
            {
                id: "driver",
                name: "Driver",
                text: 18,
                def: "You",
                about: "The name on the timing sheets.",
            },
            {
                id: "num",
                name: "Start number",
                range: [16, 99, 1],
                show: String,
                def: 27,
                about: "Numbers 1 to 15 are taken.",
            },
            {
                id: "rumble",
                name: "Gamepad rumble",
                options: [
                    [!0, "On"],
                    [!1, "Off"],
                ],
                def: !0,
            },
        ],
    },
];
var Vv = Object.fromEntries(__ctx.mr.flatMap((s) => s.rows)
    .filter((s) => !s.alias)
    .map((s) => [s.id, s.def]));
__ctx.yu = (s) => ({
    abs: s.abs ? 1 : 0,
    tc: s.tc / 2,
    stability: s.stability / 2,
    steerAssist: s.steerAssist / 2,
    autoGear: s.autoGear,
    damage: { off: 0, reduced: 0.5, hybrid: 0.62, full: 1 }[s.damage] ?? 1,
    damageMode: s.damage || "full",
});
__ctx.b0 = (s) => ({ ...Vv, ...s });
function Wv(s, t) {
    let e = t[s.alias || s.id];
    return s.options
        ? (s.options.find((i) => i[0] === e) || s.options[0])[1]
        : s.range
            ? s.show(e)
            : String(e);
}
__ctx.Wv = Wv;
function w0(s, t, e) {
    let i = s.alias || s.id, n = t[i];
    if (s.options) {
        let r = s.options.findIndex((a) => a[0] === n), o = s.options.length;
        return s.options[((r < 0 ? 0 : r) + e + o) % o][0];
    }
    if (s.range) {
        let [r, o, a] = s.range;
        return Math.max(r, Math.min(o, Math.round((n + e * a) / a) * a));
    }
    return n;
}
__ctx.w0 = w0;
__ctx.Qe = (s) => Math.round(s * 10) / 10;
}
