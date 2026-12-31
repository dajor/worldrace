// @ts-nocheck
export function init(__ctx: any): void {
var $E = {
    l: "left",
    r: "right",
    one: "1",
    two: "2",
    three: "3",
    four: "4",
    five: "5",
    six: "6",
    hp: "hairpin",
    dont: "dontcut",
    "don'tcut": "dontcut",
    nocut: "dontcut",
    donotcut: "dontcut",
    over: "overcrest",
    crestover: "overcrest",
    overjump: "jump",
    caution2: "doublecaution",
    caution3: "triplecaution",
    "!": "caution",
    "!!": "doublecaution",
    "!!!": "triplecaution",
    splash: "watersplash",
    ford: "watersplash",
    bump: "bumps",
    bumpy: "bumps",
    narrow: "narrows",
    open: "opens",
    tighten: "tightens",
    tight: "tightens",
    slippy: "slippery",
    deepsnow: "snow",
    tarmac: "asphalt",
    gravel: "loosegravel",
    flatout: "flat",
    rock: "rocks",
    tree: "trees",
    log: "logs",
    rut: "ruts",
    "&": "and",
}, Zu = {
    "dont cut": "dontcut",
    "don't cut": "dontcut",
    "over crest": "overcrest",
    "big jump": "bigjump",
    "triple caution": "triplecaution",
    "double caution": "doublecaution",
    "keep left": "keepleft",
    "keep right": "keepright",
    "keep middle": "keepmiddle",
    "very long": "verylong",
    "flat out": "flat",
    "over finish": "overfinish",
    "water splash": "watersplash",
    "deep snow": "snow",
    "loose gravel": "loosegravel",
    "rocks inside": "rocks",
    "logs inside": "logs",
    "trees outside": "trees",
    "through gate": "gate",
    "flat crest": "flatovercrest",
    "flat overcrest": "flatovercrest",
    "jump maybe": "jumpmaybe",
}, tT = [
    30, 40, 50, 60, 70, 80, 90, 100, 120, 150, 180, 200, 250, 300, 400, 500,
], eT = (s) => s === "left" || s === "right";
function iT(s) {
    let t = (Array.isArray(s) ? s : String(s).split(/\s+/))
        .map((n) => String(n).toLowerCase().trim().replace(/[_-]/g, " "))
        .filter(Boolean), e = [];
    for (let n = 0; n < t.length; n++) {
        let r = n + 1 < t.length ? t[n] + " " + t[n + 1] : "";
        if (Zu[r])
            (e.push(Zu[r]), n++);
        else if (Zu[t[n]])
            e.push(Zu[t[n]]);
        else
            for (let o of t[n].includes(" ") ? t[n].split(" ") : [t[n]])
                e.push($E[o] || o);
    }
    let i = [];
    for (let n = 0; n < e.length; n++) {
        let r = e[n], o = e[n + 1], a = i[i.length - 1];
        if (!(r === "to" && (a === "tightens" || a === "opens"))) {
            if ((r === "square" || r === "hairpin") && eT(o)) {
                (i.push(o, r), n++);
                continue;
            }
            if (/^d?\d+$/.test(r)) {
                let l = +r.replace("d", "");
                if (l <= 6 && r[0] !== "d") {
                    i.push(String(l));
                    continue;
                }
                if (l < 25)
                    continue;
                i.push("d" +
                    tT.reduce((h, c) => (Math.abs(c - l) < Math.abs(h - l) ? c : h)));
                continue;
            }
            i.push(r);
        }
    }
    return i;
}
function nT(s, t) {
    let e = iT(s), i = e.length, n = t.has ? (a) => t.has(a) : (a) => a in t, r = Array(i + 1);
    r[i] = { c: 0, l: null };
    for (let a = i - 1; a >= 0; a--) {
        let l = { c: 100 + r[a + 1].c, k: null, j: a + 1 };
        for (let h = Math.min(5, i - a); h > 0; h--) {
            let c = e.slice(a, a + h).join(" ");
            if (n(c)) {
                let f = 1 + r[a + h].c;
                f < l.c && (l = { c: f, k: c, j: a + h });
            }
        }
        r[a] = l;
    }
    let o = [];
    for (let a = 0; a < i; a = r[a].j)
        r[a].k && o.push(r[a].k);
    return o;
}
var Ju = class {
    constructor(t, e, i, n, r = Math.random, o = null) {
        ((this.c = t),
            (this.b = [e, o]),
            (this.ix = i),
            (this.out = n),
            (this.rand = r),
            (this.q = []),
            (this.end = 0),
            (this.last = {}),
            (this.onduck = null),
            (this.held = !1),
            (this.vars = new Map()));
        for (let a in i) {
            let l = a.split("~")[0];
            (this.vars.has(l) || this.vars.set(l, []), this.vars.get(l).push(a));
        }
    }
    pick(t, e) {
        let i = this.vars.get(t);
        if (!i)
            return null;
        if (e) {
            let r = i.filter((o) => !e.includes(o));
            r.length && (i = r);
        }
        if (i.length === 1)
            return i[0];
        let n = Math.floor(this.rand() * i.length);
        return (n === this.last[t] && (n = (n + 1) % i.length),
            (this.last[t] = n),
            i[n]);
    }
    gap(t, e) {
        return t
            ? /^(into|and)$/.test(t)
                ? -0.015
                : /^d\d/.test(e)
                    ? 0.07
                    : /^(left|right|into)/.test(e)
                        ? /^d\d/.test(t)
                            ? 0.05
                            : 0.09
                        : 0.015
            : 0;
    }
    plan(t, e) {
        let i = [], n = 0, r = null;
        for (let o of nT(t, this.vars)) {
            let a = this.pick(o, e), [l, h, c = 0] = this.ix[a];
            ((n += this.gap(r, o)),
                i.push({ k: o, key: a, at: l, len: h, b: c, t: n }),
                (n += h),
                (r = o));
        }
        return { list: i, len: n };
    }
    estimate(t) {
        return this.plan(t).len;
    }
    say(t, e = {}) {
        if (!this.b[0])
            return null;
        let i = this.c.currentTime, { list: n, len: r } = this.plan(t, e.not);
        if (!n.length)
            return null;
        let o = e.rate || (e.urgent ? 1.05 : 1), a = r / o, l = n.map((f) => f.key).join("|"), h = this.last;
        if (((this.last = { id: l, now: i }),
            h && h.id === l && i - h.now < 0.25 && this.end > i))
            return { start: Math.max(0, this.end - a - i), duration: a };
        this.q = this.q.filter((f) => f.end > i);
        let c = Math.max(i + 0.015, this.end > i ? this.end + 0.11 : 0);
        if (e.urgent && c > i + 0.1)
            (this.clear(), (c = i + 0.06));
        else if (c - i > (e.wait || 2.2)) {
            let f = i;
            ((this.q = this.q.filter((u) => u.start <= i + 0.02
                ? ((f = Math.max(f, u.end)), !0)
                : (u.s.stop(i), !1))),
                (this.dropped = (this.dropped || 0) + 1),
                (c = Math.max(i + 0.015, f + 0.09)),
                c - i > (e.wait || 2.2) && (this.clear(), (c = i + 0.06)));
        }
        for (let f of n)
            this._play(f, c + f.t / o, o);
        return ((this.end = c + a),
            this.onduck && this.onduck(c, this.end),
            (this.lastPhrases = n.map((f) => f.key)),
            { start: c - i, duration: a });
    }
    _play(t, e, i) {
        let n = this.c.createBufferSource(), r = this.c.createGain();
        ((n.buffer = this.b[t.b]),
            (n.playbackRate.value = i),
            n.connect(r),
            r.connect(this.out),
            n.start(e, t.at, t.len),
            this.q.push({
                s: n,
                g: r,
                p: t,
                rate: i,
                start: e,
                end: e + t.len / i,
            }));
    }
    clear() {
        let t = this.c.currentTime;
        for (let e of this.q)
            if (e.start > t) {
                try {
                    e.s.stop(t);
                }
                catch { }
                e.g.disconnect();
            }
            else
                e.end > t &&
                    (e.g.gain.setValueAtTime(1, t),
                        e.g.gain.linearRampToValueAtTime(0, t + 0.04),
                        e.s.stop(t + 0.05));
        ((this.q = []), (this.end = t));
    }
    pause(t) {
        if (t === this.held)
            return;
        this.held = t;
        let e = this.c.currentTime;
        if (t) {
            let i = this.q.filter((n) => n.end > e + 0.05);
            ((this.rest = i.map((n) => ({
                p: n.p,
                rate: n.rate,
                dt: Math.max(0, n.start - (i[0] ? i[0].start : 0)),
            }))),
                this.clear());
        }
        else if (this.rest && this.rest.length) {
            let i = e + 0.25;
            for (let r of this.rest)
                this._play(r.p, i + r.dt, r.rate);
            let n = this.rest[this.rest.length - 1];
            ((this.end = i + n.dt + n.p.len / n.rate),
                this.onduck && this.onduck(i, this.end),
                (this.rest = null));
        }
    }
    get speaking() {
        return this.end > this.c.currentTime;
    }
};
var Hi = (s, t = 0, e = 1) => (s < t ? t : s > e ? e : s), Li = (s, t, e) => Hi((s - t) / (e - t)), Ye = (s, t = 0) => ((s = +s), s === s && Math.abs(s) < 1e9 ? s : t), sx = {};
var dh = ["FL", "FR", "RL", "RR"], sT = dh.map((s) => "arm_" + s), rT = dh.map((s) => "rod_" + s), oT = dh.map((s) => "strut_" + s), aT = dh.map((s) => "shaft_" + s), lT = [
    [/bale|snow_pile|hay|cow/, "soft"],
    [
        /tree|trunk|spruce|pine|birch|stump|log|wood|fence|stake|sapling/,
        "wood",
    ],
    [/snow_pole|cone|marker|barrier|^ad_|flag|tape|arch/, "plastic"],
    [
        /guard|rail|lattice|van|pickup|tractor|gantry|gazebo|tripod|vehicle/,
        "rail",
    ],
    [/sign|dist|ctrl|chevron|arrow|post|board|pole/, "post"],
    [/house|barn|shed|chalet/, "house"],
    [/snow|bank/, "snow"],
], rx = new Map(), Qu = (s) => {
    s = String(s || "rock");
    let t = rx.get(s);
    return (t ||
        ((t = (lT.find((e) => e[0].test(s.toLowerCase())) || [0, "rock"])[1]),
            rx.set(s, t)),
        t);
}, J0 = {
    wood: { w: 0.014, metal: 0.78, lp: 3400, br: 0.7, gr: 10 },
    rock: { w: 0.006, metal: 1, lp: 0, br: 1.15, gr: 9 },
    rail: { w: 0.012, metal: 1, lp: 0, br: 1, gr: 8 },
    house: { w: 0.01, metal: 0.9, lp: 0, br: 1, gr: 9 },
    post: { w: 0.01, metal: 0.7, lp: 0, br: 1, gr: 8 },
    plastic: { w: 0.014, metal: 0.3, lp: 0, br: 0.8, gr: 10 },
    soft: { w: 0.022, metal: 0.3, lp: 1400, br: 0.3, gr: 2 },
    snow: { w: 0.025, metal: 0.34, lp: 1100, br: 0.22, gr: 5 },
    ground: { w: 0.015, metal: 0.5, lp: 2600, br: 0.75, gr: 0 },
}, cT = [0.8, 0.7, 0.5, 0.65, 0.95, 0.35, 1, 0.5], Il = {
    steel: 0,
    alu: 1,
    plastic: 2,
    carbon: 2,
    glass: 2,
    cast: 3,
    rubber: 4,
}, $u = (s) => {
    let t = s.sheet, e = s.name || "";
    return typeof t == "string"
        ? t
        : /wheel/.test(e)
            ? "rubber"
            : /engine|gearbox|diff|hub|brake/.test(e)
                ? "cast"
                : /glass|windscreen|window/.test(e)
                    ? "glass"
                    : /mudflap/.test(e)
                        ? "rubber"
                        : /bumper|lamp|light|mirror|splitter|wing|spoiler|grille|skirt|flap|scoop|vent|liner|fan|airbox|battery/.test(e)
                            ? "plastic"
                            : /bonnet|hood|radiator|intercooler|fuel_cell/.test(e)
                                ? "alu"
                                : t === !1
                                    ? "plastic"
                                    : "steel";
}, td = class {
    constructor(t = 4711) {
        ((this.rs = t | 1),
            (this.out = new Float32Array(1280)),
            (this.n = 0),
            (this.ci = {}),
            (this.has = !1),
            (this.now = 0),
            (this.v = null),
            (this.cam = null),
            (this.carD = 6),
            (this.far = !1),
            (this.rate = 1),
            (this.sp = { g: 1, d: 0, pan: 0, i: 1 }),
            (this.slots = Array.from({ length: 6 }, () => ({
                key: "",
                until: -1,
                lev: 0,
                v: 0,
                pan: 0,
                gr: 0,
                mat: 0,
                tune: 1,
                hot: !1,
            }))),
            (this.F = {
                mis: 0,
                knk: 0,
                brk: 0,
                exh: 0,
                exl: 0,
                leak: 0,
                air: 0,
                gbx: 0,
                jam: 0,
                fan: 0,
                det: 0,
                dif: 0,
                crank: 0,
                lev: 1,
            }),
            (this.W = new Float32Array(20)),
            (this.par = new Float32Array(7)),
            (this.sent = new Float32Array(7)),
            (this.hab = {}),
            this.clear());
    }
    rnd() {
        let t = this.rs;
        return ((t ^= t << 13),
            (t ^= t >>> 17),
            (t ^= t << 5),
            (this.rs = t),
            (t >>> 0) * 23283064365386963e-26);
    }
    clear() {
        ((this.hitT = this.propT = this.landT = this.lampT = this.boltT = -9),
            (this.hitX = 0),
            (this.dz = 0),
            (this.stun = 0),
            (this.stunT = 0),
            (this.hole = 0),
            (this.stT = 0),
            (this.crk = 0),
            (this.rest = 0),
            (this.fanOn = !1),
            (this.wheelT = [-9, -9, -9, -9]),
            (this.clanks = 0));
        for (let t in this.hab)
            ((this.hab[t].x = 0), (this.hab[t].t = 0));
        for (let t of this.slots)
            ((t.until = -1), (t.hot = !1), (t.key = ""));
    }
    bank(t, e, i) {
        let n = [], r = [];
        for (let a in t) {
            let l = a.replace(/_\d+$/, ""), h = n.indexOf(l);
            h < 0 && ((h = n.push(l) - 1), r.push([]), (this.ci[l] = h));
            let c = Math.round(t[a][0] * i), f = Math.min(Math.round(t[a][1] * i), e.length - c);
            f > 64 && r[h].push(c, f);
        }
        let o = e;
        if (!(e instanceof Int16Array)) {
            o = new Int16Array(e.length);
            for (let a = 0; a < o.length; a++) {
                let l = e[a] * 32767;
                o[a] = l > 32767 ? 32767 : l < -32767 ? -32767 : l;
            }
        }
        return ((this.has = !0), { bank: { pcm: o, names: n, list: r } });
    }
    put(t, e, i, n, r, o, a, l) {
        if (this.n >= 160)
            return;
        let h = this.out, c = this.n++ * 8;
        ((h[c] = t),
            (h[c + 1] = e),
            (h[c + 2] = i),
            (h[c + 3] = n),
            (h[c + 4] = r),
            (h[c + 5] = o),
            (h[c + 6] = a),
            (h[c + 7] = l));
    }
    play(t, e, { rate: i = 1, delay: n = 0, lp: r = 0, ing: o = 0.7, spread: a = 0.08, wide: l = 0.25, } = {}) {
        let h = this.ci[t], c = this.sp;
        if (h === void 0 || e * Math.max(c.g, c.i * Math.abs(o)) < 0.004)
            return;
        let f = Math.max(c.g, 0.05);
        this.put(1, h, e * f, i * (1 + (this.rnd() - 0.5) * 2 * a), Hi(c.pan + (this.rnd() - 0.5) * l, -1, 1), n + c.d, r, (o * c.i) / f);
    }
    crunch(t, e, i) {
        this.put(2, t, this.sp.pan, e, i, 0, 0, 0);
    }
    push(t, e, i = 0) {
        this.put(3, t, e, i, 0, 0, 0, 0);
    }
    slide(t, e, i, n, r, o, a = 0.14, l = 1.03) {
        let h = null, c = null;
        for (let f of this.slots) {
            if (f.key === t && this.now < f.until + 0.3) {
                h = f;
                break;
            }
            let u = this.now > f.until ? -1 : f.lev;
            (!c || u < c.k) && (c = { q: f, k: u });
        }
        if (!h) {
            if (c.k > n)
                return;
            ((h = c.q), (h.key = t), (h.lev = 0), (h.hot = !1));
        }
        ((!h.hot || n > h.lev) &&
            ((h.lev = n),
                (h.v = r),
                (h.pan = o),
                (h.gr = i),
                (h.mat = e),
                (h.tune = l)),
            (h.hot = !0),
            (h.until = this.now + a / this.rate));
    }
    place(t) {
        let e = this.sp, i = this.v, n = this.cam;
        if (((e.g = 1), (e.d = 0), (e.i = 1), (e.pan = 0), !t.pos || !i || !i.pos))
            return e;
        let r = Math.min(1, 7 / this.carD), o = t.pos, a = o[0] - i.pos[0], l = o[1] - i.pos[1], h = o[2] - i.pos[2], c = Math.hypot(a, l, h), f = n && n.right;
        if (f)
            e.pan = Hi((a * f[0] + l * f[1] + h * f[2]) / 1.1, -1, 1) * 0.55 * r;
        else if (i.quat) {
            let [u, p, g, m] = i.quat;
            e.pan =
                Hi(-(a * (1 - 2 * (p * p + g * g)) + h * (2 * (u * g - m * p))) /
                    1.1, -1, 1) * 0.55;
        }
        if (c > 3.2 && c < 400) {
            let u = Hi((c - 3.2) / 3), p = Math.max(0.5, this.carD), g = n && n.pos
                ? Math.hypot(o[0] - n.pos[0], o[1] - n.pos[1], o[2] - n.pos[2])
                : p + c;
            ((e.g =
                1 +
                    (Math.min(1.6, Math.pow(Math.max(7, p) / Math.max(5, g), 0.92)) -
                        1) *
                        u),
                (e.d = Hi((g - p) / 343, 0, 0.6)),
                (e.i = 1 / (1 + (c - 3.2) / 7)),
                f &&
                    n.pos &&
                    (e.pan =
                        Hi(((o[0] - n.pos[0]) * f[0] +
                            (o[1] - n.pos[1]) * f[1] +
                            (o[2] - n.pos[2]) * f[2]) /
                            Math.max(4, g), -1, 1) * 0.8));
        }
        return e;
    }
    event(t, e) {
        if (!this.has)
            return !1;
        switch (t.type) {
            case "hit":
                return (this.place(t), this.hit(t, e), !0);
            case "crunch":
                return (this.place(t), this.fold(t), !0);
            case "scrape": {
                this.place(t);
                let i = Ye(t.speed, e * 25), n = t.solid && Qu(t.solid.kind), r = n ? J0[n].gr : Ye(t.surf);
                return (this.slide(t.steel ? "s" : "p", t.steel ? 0 : 2, r, t.steel ? 0.8 : 0.5, i, this.sp.pan),
                    !0);
            }
            case "drag": {
                this.place(t);
                let i = t.name || "", n = /wheel|rim|hub/.test(i), r = $u(t), o = Ye(t.mass, 6) * (t.state === 1 ? 0.5 : 1), a = dh.findIndex((l) => i.endsWith(l));
                return (n && a >= 0 && (this.wheelT[a] = this.now),
                    this.slide(i || "drag", n ? 3 : (Il[r] ?? 0), Ye(t.surf), (n
                        ? 0.7
                        : Hi(0.16 + 0.13 * Math.log2(1 + Math.max(0, o) / 2), 0.16, 0.62)) * this.sp.g, Ye(t.v), this.sp.pan, 0.14, Hi(1.45 - 0.42 * Ye(t.size, 1), 0.68, 1.5)),
                    !0);
            }
            case "part":
                return (this.place(t), this.part(t), !0);
            case "glass":
                return (this.place(t), this.glass(t), !0);
            case "clank":
                return (this.place(t), this.clank(t), !0);
            case "rattle":
                return (this.place(t), this.rattle(t), !0);
            case "fault":
                return (this.place(t), this.fault(t), !0);
            case "roll":
                return (this.place(t),
                    this.play("groan", 0.55, { delay: 0.05, ing: 1.2 }),
                    this.play("loose", 0.16, { ing: 5, delay: 0.1 }),
                    this.crunch(7, 0.8, 0.8),
                    !0);
            case "start":
                return (t.fail && ((this.rest = 0.8), (this.crk = 0)), !0);
            case "land":
                return (e > 0.3 &&
                    (this.place(sx),
                        this.push(0.5 * e, 0.022),
                        e > 0.55 &&
                            this.now > this.landT + 0.3 &&
                            ((this.landT = this.now),
                                this.play("loose", 0.06 * e, { ing: 6 }),
                                e > 0.7 && this.play("bangl", 0.5 * e, { lp: 1500 }))),
                    !1);
        }
        return !1;
    }
    hit(t, e) {
        let i = t.solid, n = i ? Qu(i.kind) : t.surf === 5 ? "snow" : "ground", r = J0[n], o = Math.abs(Ye(t.speed, e * 16));
        if (i && i.mass > 0 && !t.structure) {
            this.prop(n, i.mass, o);
            return;
        }
        let a = Ye(t.dv, e * 14), l = this.now - this.hitT < 0.1;
        if (l && a < this.hitX * 1.35)
            return;
        let h = Math.pow(Hi(a / 22, 0.004, 2.2), 0.8), c = l ? 0.75 : 1;
        ((this.hitT = this.now), (this.hitX = a));
        let f = 1 - Li(a, 3, 8), u = Li(a, 9, 20), p = Math.max(0, 1 - f - u), g = r.metal, m = r.lp && r.lp * (1 + a / 14), d = Math.pow(h, 0.78) * c * (1 + 0.5 * f), v = n === "snow" || n === "soft", x = n === "ground", b = 1.06 - 0.12 * Math.min(1.3, h);
        if ((this.push((v ? 1.25 : x ? 0.8 : 0.95) * Math.pow(h, 0.85) * c * (1 + 0.5 * f), r.w * (1.25 - 0.3 * Math.min(1, h))),
            a > 9 && this.push(0.5 * h * c, r.w * 1.9, 0.035 + 0.03 * this.rnd()),
            f > 0.05 &&
                this.play("bangl", 0.85 * d * f * g, { rate: b, lp: m, ing: 1.1 }),
            p > 0.05 && this.play("bangm", 0.95 * d * p * g, { rate: b, lp: m }),
            u > 0.05 &&
                this.play("bangh", 0.9 * Math.min(1.15, d) * u * g, {
                    rate: b + 0.03,
                    lp: m,
                    ing: 0.85,
                }),
            n === "wood"
                ? (this.play("wood", 1.05 * d, {
                    rate: 1.14 - 0.24 * Math.min(1.2, h),
                    ing: 0.7,
                }),
                    a > 7 &&
                        this.play("wood", 0.6 * d, {
                            rate: 0.74,
                            delay: 0.03 + 0.05 * this.rnd(),
                        }),
                    a > 12 &&
                        this.play("wood", 0.5 * d, {
                            rate: 1.3,
                            delay: 0.12 + 0.25 * this.rnd(),
                        }),
                    a > 2 &&
                        this.play("leaves", 0.42 * Math.sqrt(h), {
                            delay: 0.06 + 0.1 * this.rnd(),
                            ing: 0.18,
                        }))
                : n === "rock"
                    ? (this.play("rock", 1.15 * d, {
                        rate: 1.12 - 0.22 * Math.min(1.2, h),
                        ing: 0.7,
                    }),
                        a > 6 &&
                            this.play("rock", 0.6 * d, {
                                rate: 0.8,
                                delay: 0.02 + 0.05 * this.rnd(),
                            }),
                        a > 5 &&
                            this.play("stones", 0.45 * Math.sqrt(h), {
                                delay: 0.08 + 0.12 * this.rnd(),
                                ing: 0.4,
                            }))
                    : n === "rail"
                        ? this.play("rail", 0.85 * d, {
                            rate: 1.08 - 0.16 * Math.min(1.2, h),
                            ing: 0.6,
                        })
                        : n === "house"
                            ? (this.play("rock", 0.7 * d, { rate: 0.85, lp: 3800 }),
                                this.play("wood", 0.6 * d, { rate: 0.72, delay: 0.01 }))
                            : v
                                ? (this.play("snow", 1.05 * d, {
                                    rate: 1.1 - 0.2 * Math.min(1, h),
                                    ing: 0.8,
                                }),
                                    a > 8 &&
                                        this.play("snow", 0.6 * d, {
                                            rate: 0.8,
                                            delay: 0.09 + 0.08 * this.rnd(),
                                        }))
                                : (this.play("ground", 0.95 * d, {
                                    rate: 1.12 - 0.2 * Math.min(1, h),
                                    lp: t.surf === 6 || t.surf === 4 ? 0 : 2800,
                                }),
                                    this.crunch(1.6 * a * a, r.br, 0.5),
                                    t.surf < 2 &&
                                        this.play("stones", 0.3 * d, {
                                            delay: 0.05,
                                            ing: 0.5,
                                        })),
            a < 8 &&
                this.play("knock", 0.6 * d * f, { lp: m, rate: 0.95, ing: 1.2 }),
            a > 3 && !x))
            for (let y = 1 + Math.min(3, (a / 9) | 0); y--;)
                this.play("snap", (0.35 + 0.4 * this.rnd()) * d * (v ? 0.45 : 1), {
                    delay: 0.004 + (0.07 * this.rnd() * (y + 1)) / 2,
                    rate: 0.85 + 0.4 * this.rnd(),
                    lp: v ? 2600 : 0,
                });
        (a > 2 && this.play("loose", 0.1 * d, { ing: 6, delay: 0.01 }),
            a > 11 &&
                (this.play("groan", 0.42 * d, {
                    delay: 0.22 + 0.35 * this.rnd(),
                    ing: 1,
                }),
                    v ||
                        this.play("tear", 0.55 * d, { delay: 0.03 + 0.05 * this.rnd() })),
            a > 12 && this.daze(Li(a, 10, 32)));
    }
    prop(t, e, i) {
        if (this.now - this.propT < 0.05)
            return;
        this.propT = this.now;
        let n = Math.min(1.2, 1.35 * Math.pow(Math.min(1, e / 60), 0.3) * Math.pow(i / 22, 0.6)), r = Math.min(1, e / 30);
        n < 0.02 ||
            (this.push(0.45 * n * (0.4 + 0.6 * r), 0.013),
                this.play("knock", 0.75 * n, { rate: 1.05 - 0.15 * r, ing: 1.2 }),
                t === "wood"
                    ? this.play("wood", 0.8 * n, { rate: 1.55 - 0.45 * r })
                    : t === "plastic"
                        ? this.play("lplastic", 0.9 * n, { rate: 1.25 - 0.3 * r })
                        : t === "soft"
                            ? (this.play("snow", 0.8 * n, { rate: 1.25, lp: 1800 }),
                                this.push(0.5 * n, 0.024))
                            : t === "rail"
                                ? this.play("rail", 0.75 * n, { rate: 1.1 })
                                : this.play("post", 0.85 * n, { rate: 1.18 - 0.3 * r }),
                i > 2 &&
                    t !== "soft" &&
                    this.play("snap", 0.6 * n, { delay: 0.006, rate: 1.1, ing: 0.8 }),
                i > 7 &&
                    t !== "soft" &&
                    (e > 5 && this.play("bangl", 0.55 * n, { rate: 1.12 }),
                        this.crunch((0.5 * e * i * i) / 1250, 1, 0.5)));
    }
    fold(t) {
        let e = Ye(t.dv), i = Math.max(0, Ye(t.speed)), n = t.solid ? Qu(t.solid.kind) : t.surf === 5 ? "snow" : "ground", r = J0[n], o = e * (i + e * 0.5);
        if (!(o > 0.25))
            return;
        let a = Math.pow(o / 90, 0.35);
        (this.crunch(o * (0.45 + 0.55 * r.metal), r.br, 1),
            this.push(0.3 * Math.pow(e / 8, 0.7) * Math.min(1, o), 0.017 + 0.008 * this.rnd()),
            this.rnd() < Math.min(0.6, e / 7) &&
                this.play("snap", 0.45 * a * r.metal, {
                    delay: 0.03 * this.rnd(),
                    rate: 0.8 + 0.5 * this.rnd(),
                }),
            e > 2.5 &&
                this.rnd() < 0.4 &&
                this.play(this.rnd() < 0.5 ? "tear" : "groan", 0.4 * a * r.metal, {
                    delay: 0.05 + 0.12 * this.rnd(),
                }),
            Ye(t.slide) > 2 &&
                this.slide("c", 0, t.solid ? r.gr : Ye(t.surf), 0.7, t.slide, this.sp.pan),
            e > 12 && this.daze(Li(e, 9, 34)));
    }
    daze(t) {
        ((this.dz = Math.max(this.dz, t)),
            t > this.stun && ((this.stun = t), (this.stunT = 0.22 + 0.25 * t)));
    }
    part(t) {
        let e = t.name || "", i = Ye(t.mass, /wheel/.test(e) ? 19.5 : 5) || 5, n = Ye(t.size, 0.7) || 0.7, r = $u(t), o = 1.5 * Hi(0.42 + 0.22 * Math.log2(1 + i / 5), 0.3, 1.1);
        if (!(t.state !== 1)) {
            (this.play("bolt", 0.45 * o),
                Il[r] < 2
                    ? this.play("groan", 0.3 * o, { rate: 1.25 })
                    : this.play("snap", 0.5 * o));
            return;
        }
        if (r === "glass") {
            this.glass({ kind: "shattered", area: n * n * 0.5, name: e });
            return;
        }
        if (r === "cast" || /wheel/.test(e)) {
            (this.play("bolt", 0.95, { rate: 0.8 }),
                this.play("bolt", 0.7, {
                    rate: 0.72,
                    delay: 0.02 + 0.04 * this.rnd(),
                }),
                this.play("lheavy", 0.7, { rate: 0.85, delay: 0.01 }),
                this.play("tear", 0.45, { delay: 0.02 }),
                this.push(0.35, 0.012));
            return;
        }
        if (Il[r] < 2) {
            this.play("tear", 0.75 * o, {
                rate: Hi(1.25 - 0.22 * n, 0.75, 1.2),
                delay: 0.01,
            });
            for (let l = 1 + (i > 6) + (i > 13); l--;)
                this.play("bolt", (0.4 + 0.3 * this.rnd()) * o, {
                    delay: 0.02 + 0.16 * this.rnd() * l,
                    rate: 0.9 + 0.35 * this.rnd(),
                });
        }
        else
            (this.play("snap", 0.8 * o, { rate: Hi(1.2 - 0.2 * n, 0.8, 1.25) }),
                this.play("snap", 0.5 * o, { delay: 0.02 + 0.06 * this.rnd() }),
                i > 3 && this.play("bolt", 0.3 * o, { delay: 0.03 }),
                /lamp|light/.test(e) && this.lamp(0.6));
    }
    lamp(t) {
        this.now - this.lampT < 0.25 ||
            ((this.lampT = this.now), this.play("lamp", t, { ing: 0.3 }));
    }
    glass(t) {
        let e = t.name || "";
        if (/lamp|light|mirror/.test(e)) {
            this.lamp(0.7);
            return;
        }
        let i = Hi(Math.sqrt(Ye(t.area, 0.35) / 0.35), 0.5, 1.35);
        t.kind === "crazed"
            ? this.play("lam", 0.85 * i, { ing: 1.5, rate: 1.1 - 0.12 * i })
            : (this.play("temp", 0.62 * i, { ing: 1.15, rate: 1.08 - 0.1 * i }),
                this.play("trickle", 0.35 * i, {
                    delay: 0.3 + 0.25 * this.rnd(),
                    ing: 1.2,
                }),
                (this.hole = Math.min(1, this.hole + (/wind/.test(e) ? 0.7 : 0.35))));
    }
    clank(t) {
        if (++this.clanks > 4)
            return;
        let e = t.name || "", i = /wheel/.test(e), n = Ye(t.mass, i ? 19.5 : 5) || 5, r = Hi(Ye(t.size, 0.7) || 0.7, 0.1, 2.2), o = Ye(t.v), a = i ? "rubber" : $u(t), l = t.solid && Qu(t.solid.kind), h = l ? (l === "soft" ? 0.5 : 1) : (cT[Ye(t.surf)] ?? 0.8), c = 1.6 *
            Math.pow(Hi(o / 8, 0, 2.2), 0.75) *
            Hi(0.36 + 0.24 * Math.log2(1 + n / 4), 0.2, 1.25) *
            (0.55 + 0.45 * h), f = h < 0.9 ? 900 + 7e3 * h * h : 0;
        c < 0.02 ||
            (i || a === "rubber"
                ? (this.play("lwheel", 0.95 * c, {
                    rate: Hi(1.25 - n / 80, 0.85, 1.3),
                    lp: f,
                }),
                    i &&
                        h > 0.75 &&
                        o > 2.5 &&
                        this.play("lheavy", 0.3 * c, { rate: 1.3, lp: f }))
                : a === "cast"
                    ? (this.play("lheavy", 1.05 * c, {
                        rate: Hi(1.25 - 0.16 * Math.log2(1 + n / 12), 0.6, 1.25),
                        lp: f,
                    }),
                        n > 40 && this.push(0.25 * c, 0.02))
                    : a === "glass"
                        ? this.play("trickle", 0.6 * c, { lp: f })
                        : Il[a] < 2
                            ? (this.play("lsheet", 0.95 * c, {
                                rate: Hi(1.45 - 0.42 * r, 0.68, 1.6),
                                lp: f,
                            }),
                                h > 0.75 && o > 3 && this.crunch(0.4 * o, h, 0.3))
                            : this.play("lplastic", 0.9 * c, {
                                rate: Hi(1.4 - 0.3 * r, 0.8, 1.6),
                                lp: f && f * 0.8,
                            }),
                h < 0.55 && o > 3
                    ? this.play("snow", 0.22 * c, { rate: 1.6, lp: 2200 })
                    : Ye(t.surf, 9) < 2 &&
                        o > 4 &&
                        !l &&
                        this.play("stones", 0.2 * c, { delay: 0.02 }));
    }
    rattle(t) {
        let e = Ye(t.mass, 4) || 4, i = Ye(t.v, 1), n = $u(t), r = 1.5 *
            Math.pow(Hi(i / 4, 0, 1.8), 0.8) *
            Hi(0.3 + 0.2 * Math.log2(1 + e / 4), 0.2, 0.8);
        r < 0.02 ||
            ++this.clanks > 5 ||
            (Il[n] < 2 && e > 5
                ? (this.play("slap", 0.8 * r, {
                    ing: 1.1,
                    rate: Hi(1.2 - e / 60, 0.85, 1.2),
                }),
                    this.play("lsheet", 0.3 * r, { rate: 1.1 + 0.3 * this.rnd() }))
                : Il[n] < 2
                    ? this.play("lsheet", 0.4 * r, { rate: 1.35 })
                    : n === "cast"
                        ? this.play("lheavy", 0.5 * r, { rate: 1.2 })
                        : this.play("knock", 0.7 * r, { rate: 1.2 }));
    }
    fault(t) {
        let e = t.id || "", i = Ye(t.level, 1);
        if (/^lamp/.test(e)) {
            i > 1 && this.lamp(0.55);
            return;
        }
        if (e === "gear") {
            (this.play("bolt", 0.3, { ing: 2.2, rate: 0.75 }),
                this.play("lheavy", 0.2, { ing: 2, rate: 1.4, delay: 0.05 }));
            return;
        }
        if (e === "engine_dead") {
            t.why !== "fuel" &&
                (this.play("lheavy", 0.75, { rate: 0.75, ing: 1.2 }),
                    this.play("bolt", 0.6, { rate: 0.7, delay: 0.03 }),
                    this.push(0.35, 0.014),
                    t.why === "seized" &&
                        this.play("groan", 0.4, { rate: 1.5, ing: 1.2 }));
            return;
        }
        this.now - this.boltT < 0.08 ||
            ((this.boltT = this.now),
                /^(arm|rod|shaft|strut|steering|brake|driveshaft|diff)/.test(e)
                    ? this.play("bolt", 0.22 + 0.2 * i, {
                        rate: 0.9 - 0.06 * i,
                        ing: 1.2,
                    })
                    : e === "exhaust" && i > 1
                        ? (this.play("lsheet", 0.5, { rate: 1.3 }),
                            this.play("bolt", 0.4, { delay: 0.04 }))
                        : e === "intercooler" && i > 1
                            ? this.play("snap", 0.5, { rate: 0.8 })
                            : (e === "radiator" || e === "fan") &&
                                this.play("snap", 0.25 * i, { rate: 0.75 }));
    }
    _hab(t, e, i, n = 0.55) {
        let r = this.hab[t] || (this.hab[t] = { x: 0, t: 0 });
        return e < 0.02
            ? ((r.x = Math.max(0, r.x - i * 0.1)), 0)
            : (e > r.x + 0.15 && ((r.x = e), (r.t = 0)),
                (r.t += i),
                e * (1 - (1 - n) * Li(r.t, 8, 16)));
    }
    frame(t, e, i, n, r, o) {
        let a = i - this.now;
        (a > 1e-4 &&
            a < 0.5 &&
            (this.rate += (Hi(n / a, 0.1, 1) - this.rate) * 0.25),
            (this.v = t),
            (this.cam = e),
            (this.carD = o),
            (this.now = i),
            (this.clanks = 0));
        let l = this.F, h = this.W, c = this.par, f = t.status, u = t.wheels || [];
        if ((this.stunT > 0
            ? (this.stunT -= n)
            : (this.stun =
                this.stun < 0.01 ? 0 : this.stun * Math.exp(-n / 0.55)),
            (l.lev = 1 - 0.72 * Math.min(1, this.stun)),
            f && f.h)) {
            let g = f.h, m = Ye(f.temp, 88), d = Ye(f.coolant, 1), v = Ye(t.engine && t.engine.rpm), x = !!f.dead || !!f.stalled || v < 250, b = t.quat ? 1 - 2 * (t.quat[0] ** 2 + t.quat[2] ** 2) : 1;
            if (((l.mis = Hi(Ye(f.misfire))),
                (l.knk = this._hab("knk", Math.pow(Li(Ye(f.bearing), 0.1, 0.95), 0.75), n, 0.6)),
                (l.brk = this._hab("brk", Li(Ye(g.engine), 0.3, 0.95), n)),
                (l.exh = Li(Ye(g.exhaust), 0.35, 0.9)),
                (l.exl = this._hab("exh", l.exh, n, 0.5)),
                (l.leak = this._hab("leak", Li(Ye(g.intercooler), 0.1, 0.9), n, 0.6)),
                (l.air = this._hab("air", Li(Ye(g.airbox), 0.3, 0.9), n)),
                (l.gbx = this._hab("gbx", Li(Ye(g.gearbox), 0.15, 0.9), n, 0.5)),
                (l.jam = f.stuck ? 1 : 0),
                (l.det = Li(m, 111, 127)),
                (l.dif = this._hab("dif", Math.max(Li(Ye(g.diff_R), 0.2, 0.95), 0.8 * Li(Ye(g.driveshaft), 0.3, 0.9)), n)),
                (this.fanOn =
                    !f.dead && (m > (this.fanOn ? 86 : 94) || (m > 84 && r < 6))),
                (l.fan =
                    this.fanOn && g.fan > 0.1 && g.fan < 0.97
                        ? this._hab("fan", 0.4 + 0.6 * Li(g.fan, 0.1, 0.5), n)
                        : 0),
                f.stalled && !f.dead)) {
                ((this.stT += n), this.rest > 0 && (this.rest -= n));
                let _ = this.stT > 0.5 + 0.6 * this.dz && this.rest <= 0 && r < 4.5;
                (_ &&
                    !this.crk &&
                    (this.place(sx),
                        this.play("bolt", 0.14, { ing: 1.6, rate: 1.1 })),
                    (this.crk = _ ? 1 : 0));
            }
            else
                ((this.stT = 0),
                    (this.crk = 0),
                    (this.rest = 0),
                    this.stun < 0.05 && (this.dz = 0));
            l.crank = this.crk * (1 - 0.4 * Li(Ye(g.battery), 0.3, 1));
            for (let _ = 0; _ < 4; _++) {
                let T = u[_] || {}, E = Ye(f.lost && f.lost[_]), k = E ? 0 : Ye(f.shred && f.shred[_]), z = _ * 5;
                ((h[z] = E
                    ? 0
                    : this._hab("rub" + _, Ye(f.rub && f.rub[_]), n, 0.5)),
                    (h[z + 1] = k),
                    (h[z + 2] = E
                        ? 0
                        : this._hab("sh" + _, Li(Ye(g[aT[_]]), 0.25, 0.85), n, 0.5)),
                    (h[z + 3] = this._hab("st" + _, Math.max(Li(Ye(g[oT[_]]), 0.15, 0.8), 0.7 * Li(Ye(g[sT[_]]), 0.3, 0.9), 0.6 * Li(Ye(g[rT[_]]), 0.3, 0.9)), n, 0.6)),
                    (h[z + 4] = E ? 1 : 0));
                let D = E ? b > 0.3 : T.contact !== !1 && T.contact !== 0;
                if ((E || k > 0.3) && D && r > 0.6 && i - this.wheelT[_] > 0.25) {
                    let R = this._hab("rim" + _, E ? 0.75 : 0.3 + 0.45 * Li(k, 0.3, 1), n, 0.55);
                    this.slide("rim" + _, 3, Ye(T.surf), R, r, _ & 1 ? 0.4 : -0.4);
                }
            }
            let y = Ye(g.radiator), w = Li(y, 0.05, 0.55), S = 0.25 + 0.75 * Li(m, 70, 108), M = m > 60
                ? Math.max(w * S * Math.min(1, d * 2.6 + 0.04) * Li(m, 60, 78), 0.8 * Li(m, 114, 130) * Math.min(1, d * 3), d < 0.05 && m > 100 ? 0.12 : 0)
                : 0;
            ((c[0] = this._hab("steam", M, n, 0.5)),
                (c[1] =
                    0.7 *
                        Li(m, 109, 119) *
                        (1 - Li(m, 122, 130)) *
                        (d > 0.05 ? 1 : 0)),
                (c[2] = Li(m, 104, 119) * Math.min(1, d * 3)),
                (c[3] = x && m > 58 ? Li(m, 58, 105) * (r < 4 ? 1 : 0.3) : 0),
                (c[4] =
                    r < 1.5
                        ? 0.85 *
                            Math.max(d > 0 ? w : 0, Ye(g.engine) > 0.25 && Ye(f.oil, 1) > 0 ? 0.6 : 0, Ye(g.fuel_cell) > 0.3 && Ye(f.fuel, 1) > 0 ? 0.7 : 0)
                        : 0));
        }
        else {
            for (let g in l)
                g !== "lev" && (l[g] = 0);
            (h.fill(0), c.fill(0));
        }
        c[5] = this.hole * Math.pow(Math.min(1.2, r / 38), 2);
        let p = !1;
        for (let g = 0; g < 7; g++)
            (Math.abs(c[g] - this.sent[g]) > 0.015 ||
                (c[g] === 0) != (this.sent[g] === 0)) &&
                (p = !0);
        p &&
            (this.sent.set(c),
                this.put(5, c[0], c[1], c[2], c[3], c[4], c[5], c[6]));
        for (let g = 0; g < 6; g++) {
            let m = this.slots[g];
            m.hot &&
                ((m.hot = !1),
                    this.put(4, g, m.mat + m.tune / 2, m.gr, m.lev, m.v, m.pan, Math.min(1.5, 0.14 / this.rate)));
        }
    }
    take() {
        if (!this.n)
            return null;
        let t = this.out.slice(0, this.n * 8);
        return ((this.n = 0), t);
    }
};
var An = (s, t, e) => (s < t ? t : s > e ? e : s), Ei = (s, t = 0) => ((s = +s), s === s && Math.abs(s) < 1e9 ? s : t), hT = (s) => 10 ** (s / 20), Q0 = (s, t) => Math.hypot(s[0] - t[0], s[1] - t[1], s[2] - t[2]), ed = {
    cockpit: {
        oEx: 0.05,
        oBay: 0.02,
        oGear: 0,
        oTy: 0.05,
        iEx: 0.95,
        iBay: 0.85,
        iGear: 0.26,
        iFloor: 0.37,
        iTy: 0.23,
        iAir: 0.32,
        bed: 0.1,
        rev: 0.1,
        shotIn: 1,
        shotOut: 0.12,
        inside: 1,
    },
    bonnet: {
        oEx: 0.3,
        oBay: 0.85,
        oGear: 0.12,
        oTy: 0.3,
        iEx: 0.3,
        iBay: 0.25,
        iGear: 0.1,
        iFloor: 0.16,
        iTy: 0.08,
        iAir: 0.6,
        bed: 0.25,
        rev: 0.18,
        shotIn: 0.45,
        shotOut: 0.7,
        inside: 0,
    },
    chase: {
        oEx: 0.92,
        oBay: 0.44,
        oGear: 0.11,
        oTy: 0.5,
        iEx: 0,
        iBay: 0,
        iGear: 0.015,
        iFloor: 0.07,
        iTy: 0,
        iAir: 0.22,
        bed: 0.45,
        rev: 0.28,
        shotIn: 0.12,
        shotOut: 1,
        inside: 0,
    },
    trackside: {
        oEx: 1.12,
        oBay: 0.75,
        oGear: 0.13,
        oTy: 0.6,
        iEx: 0,
        iBay: 0,
        iGear: 0,
        iFloor: 0,
        iTy: 0,
        iAir: 0,
        bed: 1,
        rev: 0.55,
        shotIn: 0,
        shotOut: 1.1,
        inside: 0,
    },
}, fT = (s) => ((s = String(s || "chase").toLowerCase()),
    /cock|driver|dash|inside|interior|cabin/.test(s)
        ? "cockpit"
        : /bonnet|hood|bumper|roof|wheel/.test(s)
            ? "bonnet"
            : /track|tv|spect|heli|drone|static|side/.test(s)
                ? "trackside"
                : /chase|far|behind|orbit/.test(s)
                    ? "chase"
                    : "auto"), $0 = {
    halden: { ex: 0.8, bay: 0.95, gear: 0.85 },
    vesper: { ex: 0.8, bay: 1, gear: 0.72 },
    tarn: { ex: 0.72, bay: 1.18, gear: 0.8 },
}, uT = {
    "packed gravel": 0,
    "loose gravel": 1,
    grass: 2,
    "packed snow": 3,
    ice: 4,
    "deep snow": 5,
    asphalt: 6,
    water: 7,
};
__ctx.id = class {
    constructor(t = {}) {
        ((this.ctx = t.context || null),
            (this.ready = !1),
            (this.car = "halden"),
            (this.stage = "forest"),
            (this.meter = { reduction: 1, rms: 0 }),
            (this.worklet = null),
            (this.now = { mode: "chase" }),
            (this.rs = t.seed || 4711));
        let e = this;
        ((this.crash = new td(t.seed || ((Math.random() * 1e9) | 0) + 1)),
            (this._vol = {
                master: 0.8,
                engine: 0.85,
                effects: 0.8,
                voice: 0.9,
                music: 0.5,
                ui: 0.8,
            }),
            (this.volumes = {}));
        for (let i in this._vol)
            Object.defineProperty(this.volumes, i, {
                enumerable: !0,
                get: () => e._vol[i],
                set: (n) => {
                    ((e._vol[i] = An(Ei(n, e._vol[i]), 0, 1)), e._volumes());
                },
            });
        ((this._st = { rpm: 0 }),
            (this._wheels = new Float32Array(60)),
            (this._comp = [0, 0, 0, 0]),
            (this._last = {}),
            (this._cool = {}),
            (this._musicOn = null),
            (this.mode = "chase"),
            (this._prevCam = null),
            (this._at = [0, 0, 0]),
            (this._live = !1),
            (this.voiceOn = !0));
    }
    rand() {
        let t = this.rs;
        return ((t ^= t << 13),
            (t ^= t >>> 17),
            (t ^= t << 5),
            (this.rs = t),
            (t >>> 0) / 4294967296);
    }
    async init(t = {}) {
        if (this.ready)
            return this;
        if (!this.ctx) {
            let a = globalThis.AudioContext || globalThis.webkitAudioContext;
            if (!a)
                return ((this.dead = !0), this);
            this.ctx = new a({ latencyHint: "interactive" });
        }
        let e = this.ctx;
        (await this._loadWorklet(e), this._graph(e));
        let i = (a) => {
            let l = a.replace(/\.\w+$/, ""), h = null;
            for (let c in t) {
                let f = c.split("/").pop();
                if (f === a)
                    return t[c];
                f.replace(/\.\w+$/, "") === l && (h = t[c]);
            }
            return h;
        }, n = (a) => {
            let l = i(a);
            return l && (l instanceof ArrayBuffer || ArrayBuffer.isView(l))
                ? JSON.parse(new TextDecoder().decode(l))
                : typeof l == "string"
                    ? JSON.parse(l)
                    : l;
        };
        ((this.index = n("audio.json") || { voice: {}, sfx: {}, loops: {} }),
            (this.buf = {}));
        let decodeBuf = (ab) => new Promise((res, rej) => {
            let settled = !1;
            try {
                let p = e.decodeAudioData(ab, (b) => { if (!settled) { settled = !0; res(b); } }, (err) => { if (!settled) { settled = !0; rej(err); } });
                p && p.then && p.then((b) => { if (!settled) { settled = !0; res(b); } }, (err) => { if (!settled) { settled = !0; rej(err); } });
            }
            catch (err) {
                if (!settled) { settled = !0; rej(err); }
            }
        });
        let r = async (a) => {
            let l = i(a + ".ogg"), ok = !1;
            if (l) {
                let h = ArrayBuffer.isView(l)
                    ? l.buffer.slice(l.byteOffset, l.byteOffset + l.byteLength)
                    : l.slice(0);
                try {
                    this.buf[a] = await decodeBuf(h);
                    ok = !0;
                }
                catch (c) { }
            }
            if (!ok) {
                try {
                    let u = new URL("assets/audio/" + a + ".m4a", location.href), resp = await fetch(u);
                    if (resp.ok) {
                        let ab = await resp.arrayBuffer();
                        this.buf[a] = await decodeBuf(ab);
                        (this.__m4a || (this.__m4a = {}))[a] = !0;
                    }
                }
                catch (c) {
                    console.warn("audio: cannot decode", a, c && c.message);
                }
            }
        };
        await Promise.all([
            "voice",
            "crew",
            "sfx",
            "crash",
            "bed_forest",
            "bed_alpine",
            "bed_crowd",
            "music_menu",
            "music_replay",
        ].map(r));
        let o = n("crash.json");
        if (o && this.buf.crash) {
            let a = this.crash.bank(o, this.buf.crash.getChannelData(0), e.sampleRate);
            (this.C.post(a, [a.bank.pcm.buffer]), (this.buf.crash = null));
        }
        for (let a in this.index.loops || {}) {
            let l = this.buf[a], [h, c] = this.index.loops[a];
            if (!l)
                continue;
            let f = Math.round(h * l.sampleRate), u = Math.round(c * l.sampleRate), p = Math.min(f, Math.round(0.012 * l.sampleRate));
            for (let g = 0; g < l.numberOfChannels; g++) {
                let m = l.getChannelData(g);
                for (let d = 1; d <= p; d++) {
                    let v = 1 - (d - 1) / p;
                    m[u - d] += (m[f - d] - m[u - d]) * v;
                }
            }
        }
        if (((this.voice = new Ju(e, this.buf.voice, this.index.voice || {}, this.n.voiceIn, () => this.rand(), this.buf.crew)),
            (this.voice.onduck = (a, l) => this._duck(a, l)),
            (this.ready = !0),
            this.setCar(this.car, this.spec),
            this.setStage(this.stage, this.cond),
            this._musicWant !== void 0 && this.music(this._musicWant),
            e.state === "suspended" &&
                globalThis.addEventListener &&
                e.resume &&
                !this._offline())) {
            let a = () => {
                if ((this._held || e.resume(), e.state === "running"))
                    for (let l of ["pointerdown", "keydown", "touchend"])
                        removeEventListener(l, a, !0);
            };
            for (let l of ["pointerdown", "keydown", "touchend"])
                addEventListener(l, a, !0);
        }
        return this;
    }
    _offline() {
        return (typeof OfflineAudioContext < "u" &&
            this.ctx instanceof OfflineAudioContext);
    }
    async _loadWorklet(t) {
        let e = typeof location < "u" && location.protocol === "file:", i = [
            () => URL.createObjectURL(new Blob([__ctx.Ku], { type: "application/javascript" })),
            () => "data:application/javascript;charset=utf-8," +
                encodeURIComponent(__ctx.Ku),
        ];
        if ((e && i.reverse(), t.audioWorklet))
            for (let n of i)
                try {
                    let r = n();
                    (await t.audioWorklet.addModule(r),
                        r.startsWith("blob:") && URL.revokeObjectURL(r),
                        (this.worklet = r.startsWith("blob:") ? "blob" : "data"));
                    return;
                }
                catch (r) {
                    this.workletError = String((r && r.message) || r);
                }
        ((this.worklet = "fallback"), (0, eval)(__ctx.Ku));
    }
    _node(t, e, i, n) {
        if (this.worklet !== "fallback") {
            let u = new AudioWorkletNode(t, e, {
                numberOfInputs: i,
                numberOfOutputs: n.length,
                outputChannelCount: n,
                channelCount: 2,
                channelCountMode: "explicit",
            });
            return {
                post: (p, g) => u.port.postMessage(p, g || []),
                on: (p) => {
                    u.port.onmessage = (g) => p(g.data);
                },
                input: u,
                out: (p, g) => u.connect(g, p),
            };
        }
        let r = globalThis.__rallyCores, o = n.reduce((u, p) => u + p), a;
        try { a = t.createScriptProcessor(1024, i ? 2 : 0, o); }
        catch (err) { a = t.createScriptProcessor(1024, 1, o); }
        let l = t.sampleRate, h = e === "rally-engine"
            ? new r.EngineCore(l)
            : e === "rally-surface"
                ? new r.SurfaceCore(l)
                : e === "rally-crash"
                    ? new r.CrashCore(l)
                    : new r.MasterCore(l);
        a.onaudioprocess = (u) => {
            let p = [];
            for (let g = 0; g < o; g++)
                p.push(u.outputBuffer.getChannelData(g));
            if (e === "rally-engine")
                for (let g = 0; g < 1024; g += 128)
                    h.process(...p.map((m) => m.subarray(g, g + 128)), 128);
            else if (i === 0)
                for (let g = 0; g < 1024; g += 128)
                    h.process(p.map((m) => m.subarray(g, g + 128)), 128);
            else
                h.process(u.inputBuffer.getChannelData(0), u.inputBuffer.getChannelData(1), p[0], p[1], 1024);
        };
        let c = t.createGain();
        ((c.gain.value = 0), i || (a.connect(c), c.connect(t.destination)));
        let f = t.createChannelSplitter(o);
        return (a.connect(f),
            {
                post: (u) => {
                    e === "rally-surface"
                        ? h.set(u)
                        : e === "rally-crash"
                            ? h.msg(u)
                            : e === "rally-engine" &&
                                (u.car && h.setCar(u.car),
                                    u.s && h.set(u.s),
                                    u.bang && h.bang(u.bang));
                },
                on: () => { },
                input: a,
                out: (u, p) => {
                    let g = n.slice(0, u).reduce((m, d) => m + d, 0);
                    if (n[u] === 1)
                        f.connect(p, g);
                    else {
                        let m = t.createChannelMerger(2);
                        (f.connect(m, g, 0), f.connect(m, g + 1, 1), m.connect(p));
                    }
                },
            });
    }
    _graph(t) {
        let e = (this.n = {}), i = (c = 1, f) => {
            let u = t.createGain();
            return ((u.gain.value = c), f && u.connect(f), u);
        }, n = (c, f, u = 0.707, p = 0, g) => {
            let m = t.createBiquadFilter();
            m.type = c;
            for (let d of ["frequency", "Q", "gain", "detune"])
                m[d].automationRate = "k-rate";
            return ((m.frequency.value = f),
                (m.Q.value = u),
                (m.gain.value = p),
                g && m.connect(g),
                m);
        }, r = (...c) => {
            for (let f = 0; f < c.length - 1; f++)
                c[f].connect(c[f + 1]);
            return c[0];
        };
        e.out = i(this._vol.master ** 1.6, t.destination);
        let o = this._node(t, "rally-master", 1, [2]);
        ((e.masterIn = o.input),
            o.out(0, e.out),
            o.on((c) => {
                this.meter = { reduction: c.red, rms: c.rms };
            }),
            (e.sum = i(1, e.masterIn)),
            (e.world = i(1, e.sum)),
            (e.live = i(0, e.world)),
            (e.engV = i(1)),
            (e.fxV = i(1)),
            (e.uiV = i(1, e.sum)),
            (e.musicV = i(0, e.sum)),
            (e.voiceV = i(1, e.sum)),
            (e.voiceIn = i(1, e.voiceV)));
        let a = (this.E = this._node(t, "rally-engine", 0, [1, 1, 1])), l = (this.S = this._node(t, "rally-surface", 0, [2, 2, 2])), h = (this.C = this._node(t, "rally-crash", 0, [2, 2]));
        ((e.ex = i(1)),
            (e.bay = i(1)),
            (e.gear = i(1)),
            a.out(0, e.ex),
            a.out(1, e.bay),
            a.out(2, e.gear),
            (e.ty = i(1)),
            (e.floor = i(1)),
            (e.air = i(1)),
            l.out(0, e.ty),
            l.out(1, e.floor),
            l.out(2, e.air),
            (e.outBus = i(1)),
            (e.outEng = i(1, e.outBus)),
            (e.outFx = i(1, e.outBus)),
            (e.exLP = n("lowpass", 15e3, 0.5, 0)),
            (e.exSh = n("peaking", 2400, 0.6, 2.5)),
            (e.oEx = i(0, e.outEng)),
            r(e.ex, e.exSh, e.exLP, e.oEx),
            (e.bayLP = n("lowpass", 9e3, 0.5)),
            (e.oBay = i(0, e.outEng)),
            r(e.bay, e.bayLP, e.oBay),
            (e.oGear = i(0, e.outEng)),
            r(e.gear, n("highpass", 250), e.oGear),
            (e.oTy = i(0, e.outFx)),
            e.ty.connect(e.oTy),
            (e.shotOut = i(1, e.outFx)),
            (e.rev = i(0)),
            (e.near = i(0)),
            (e.taps = [0, 1].map(() => {
                let c = t.createDelay(3), f = t.createDelay(3), u = n("lowpass", 18e3, 0.5), p = n("highshelf", 4500, 0.7, 0), g = t.createStereoPanner(), m = i(0), d = i(0.38), v = n("lowpass", 2200, 0.5);
                return (e.outBus.connect(c),
                    e.outBus.connect(f),
                    c.connect(u),
                    f.connect(v),
                    v.connect(d),
                    d.connect(u),
                    r(u, p, m, g),
                    g.connect(e.live),
                    { d: c, g: f, lp: u, hs: p, p: g, gain: m, refl: d, D: 0, on: 0 });
            })),
            (e.sendIn = i(0)),
            e.outBus.connect(e.sendIn),
            (e.sendDelay = t.createDelay(3)),
            r(e.sendIn, e.sendDelay, n("highpass", 160), e.rev),
            (e.conv = t.createConvolver()),
            (e.convN = t.createConvolver()),
            (e.revE = i(0.95, e.live)),
            (e.revN = i(0, e.live)),
            r(e.rev, e.conv, e.revE),
            r(e.sendDelay, e.convN, e.revN),
            (e.convN.buffer = this._ir("tunnel")),
            (e.inBus = i(1)),
            (e.cab = t.createConvolver()),
            (e.cab.buffer = this._ir("cabin")),
            (e.cabG = i(0.42, e.live)),
            (e.inDry = i(0.86, e.live)),
            e.inBus.connect(e.inDry),
            r(e.inBus, e.cab, e.cabG),
            (e.iEx = i(0, e.inBus)),
            r(e.ex, n("lowpass", 520, 0.6), n("peaking", 92, 1.1, 5), n("peaking", 178, 1.4, 4), n("peaking", 1150, 0.8, -3), e.iEx),
            (e.iEx2 = i(0, e.inBus)),
            r(e.ex, n("bandpass", 1500, 0.45), e.iEx2),
            (e.iBay = i(0, e.inBus)),
            r(e.bay, n("highpass", 90), n("peaking", 420, 1, 3), n("lowpass", 3600, 0.5), e.iBay),
            (e.iGear = i(0, e.inBus)),
            r(e.gear, n("highpass", 220), n("lowpass", 6500, 0.5), e.iGear),
            (e.iFloor = i(0, e.inBus)),
            e.floor.connect(e.iFloor),
            (e.iTy = i(0, e.inBus)),
            r(e.ty, n("lowpass", 1300, 0.5), e.iTy),
            (e.iAir = i(0, e.live)),
            (e.airLP = n("lowpass", 9e3, 0.5)),
            r(e.air, e.airLP, e.iAir),
            (e.shotIn = i(0, e.inBus)),
            (e.crOut = i(1, e.shotOut)),
            (e.crIn = i(1, e.shotIn)),
            h.out(0, e.crOut),
            h.out(1, e.crIn),
            (e.bed = i(0, e.live)),
            (e.crowd = i(0, e.live)),
            (e.crowdLP = n("lowpass", 6e3, 0.5, 0, e.crowd)),
            (e.rainOut = i(1)),
            this._volumes(),
            this._mix(!0),
            this._setTap(0, 6, 0, !0));
    }
    _ir(t) {
        let e = this.ctx, i = e.sampleRate, n = {
            forest: [1.3, 0.62, 2600, 0.022, 5200],
            mountain: [2.7, 1.6, 1700, 0.05, 3800],
            tunnel: [0.8, 0.65, 3800, 0.004, 7e3],
            cabin: [0.09, 0.035, 2600, 8e-4, 5200],
        }[t], r = Math.ceil(n[0] * i), o = e.createBuffer(2, r, i), a = 1234567 + t.length * 991, l = () => ((a ^= a << 13),
            (a ^= a >>> 17),
            (a ^= a << 5),
            (a >>> 0) / 2147483648 - 1);
        for (let h = 0; h < 2; h++) {
            let c = o.getChannelData(h), f = 0, u = 0, p = (n[3] * i) | 0;
            for (let m = p; m < r; m++) {
                let d = (m - p) / i, v = 1 -
                    Math.exp((-6.2832 *
                        (n[2] + (n[4] - n[2]) * Math.exp(-d / (n[1] * 0.35)))) /
                        i), x = l();
                (t === "forest" &&
                    (x *=
                        Math.abs(l()) < 0.1 + 0.9 * Math.min(1, d / 0.28) ? 1 : 0.12),
                    (f += (x - f) * v),
                    (u += (f - u) * 0.004),
                    (c[m] =
                        (f - u) *
                            Math.exp((-6.9 * d) / (n[1] * 1.35)) *
                            Math.min(1, d / (t === "mountain" ? 0.12 : 0.004)) *
                            Math.min(1, (r - m) / (i * 0.02))));
            }
            if (t === "mountain")
                for (let [m, d] of [
                    [0.34, 0.9],
                    [0.61, 0.7],
                    [0.97, 0.55],
                    [1.42, 0.4],
                ]) {
                    let v = ((m + h * 0.021) * i) | 0, x = 0;
                    for (let b = 0; b < i * 0.05 && v + b < r; b++)
                        ((x += (l() - x) * 0.12),
                            (c[v + b] += x * d * 2.2 * Math.exp(-b / (i * 0.014))));
                }
            if (t === "forest")
                for (let m = 0; m < 14; m++) {
                    let d = ((0.018 + 0.3 * Math.abs(l()) ** 1.4) * i) | 0, v = 0;
                    for (let x = 0; x < 160; x++)
                        ((v += (l() - v) * 0.3),
                            (c[d + x] +=
                                v * 0.9 * Math.exp(-x / 40) * Math.exp((-d / i) * 4)));
                }
            let g = 0;
            for (let m = 0; m < r; m++)
                g += c[m] * c[m];
            g = 1 / Math.sqrt(g);
            for (let m = 0; m < r; m++)
                c[m] *= g;
            t === "cabin" && (c[0] += 0.2);
        }
        return o;
    }
    _t() {
        return this.ctx.currentTime;
    }
    _to(t, e, i = 0.06) {
        e = Ei(e);
        let n = this._pv || (this._pv = new Map()), r = n.get(t);
        (r !== void 0 &&
            Math.abs(r - e) <= 1e-4 * Math.max(0.001, Math.abs(e))) ||
            (n.set(t, e),
                i <= 0
                    ? t.setValueAtTime(e, this._t())
                    : t.setTargetAtTime(e, this._t(), i));
    }
    _volumes() {
        let t = this.n;
        if (!t)
            return;
        let e = this._vol;
        (this._to(t.out.gain, e.master ** 1.6, 0.03),
            this._to(t.voiceV.gain, e.voice ** 1.6 * 1.25, 0.03),
            this._to(t.uiV.gain, e.ui ** 1.6, 0.03));
        let i = e.engine ** 1.6 * 1.25, n = e.effects ** 1.6 * 1.35, r = $0[this.car] || $0.halden;
        (this._to(t.ex.gain, i * r.ex, 0.03),
            this._to(t.bay.gain, i * r.bay, 0.03),
            this._to(t.gear.gain, i * r.gear, 0.03),
            this._to(t.ty.gain, n, 0.03),
            this._to(t.floor.gain, n, 0.03),
            this._to(t.air.gain, n, 0.03),
            this._to(t.crOut.gain, n, 0.03),
            this._to(t.crIn.gain, n, 0.03),
            this._musicOn && this._to(t.musicV.gain, e.music ** 1.6 * 1.4, 0.1),
            (this._fx = n));
    }
    applySettings(t = {}) {
        for (let [e, i] of [
            ["volMaster", "master"],
            ["volEngine", "engine"],
            ["volEffects", "effects"],
            ["volVoice", "voice"],
            ["volMusic", "music"],
        ])
            t[e] != null && (this.volumes[i] = t[e] / 100);
        t.voice != null &&
            ((this.voiceOn = !!t.voice),
                !this.voiceOn && this.voice && this.voice.clear(!0));
    }
    setCar(t, e) {
        ((this.car = $0[t] ? t : "halden"), (this.spec = e || null));
        let i = e && e.gears;
        ((this._ratios = i && i.ratios),
            (this._final = (i && i.final) || 4.2),
            this.ready && (this.E.post({ car: this.car }), this._volumes()));
    }
    setStage(t, e = {}) {
        if (((this.stage = /snow|alp|winter|mount|ice|bavaria/.test(String(t))
            ? "snow"
            : "forest"),
            (this.cond = e || {}),
            !this.ready))
            return;
        let i = this.n;
        if (this._bed) {
            let a = this._bed;
            (a.g.gain.setTargetAtTime(0, this._t(), 0.3),
                a.s.stop(this._t() + 2),
                (this._bed = null));
        }
        let n = this.stage === "snow" ? "bed_alpine" : "bed_forest";
        ((this._bed = this._loop(n, i.bed, 1)),
            this._crowd || (this._crowd = this._loop("bed_crowd", i.crowdLP, 1)));
        let r = this.cond.night && this.stage === "forest";
        this._bed && r && (this._bed.g.gain.value = 0.5);
        let o = this.stage === "snow" ? "mountain" : "forest";
        this._irOn !== o && ((this._irOn = o), (i.conv.buffer = this._ir(o)));
    }
    _loop(t, e, i = 1, n = 0.4) {
        let r = this.buf[t], o = (this.index.loops || {})[t];
        if (!r)
            return null;
        let a = this.ctx, l = a.createBufferSource();
        ((l.buffer = r),
            (l.loop = !0),
            (l.loopStart = o ? o[0] : 0),
            (l.loopEnd = o ? o[1] : r.duration));
        let h = a.createGain();
        return ((h.gain.value = 0),
            h.gain.setTargetAtTime(i, this._t(), n),
            l.connect(h),
            h.connect(e),
            l.start(this._t(), l.loopStart),
            { s: l, g: h });
    }
    shot(t, { gain: e = 1, rate: i = 1, to: n, delay: r = 0, lp: o = 0, pan: a = 0, spread: l = 0.05, } = {}) {
        if (!this.ready || !this.buf.sfx)
            return null;
        let h = this.index.sfx, c = t;
        if (!h[c]) {
            let x = this._var || (this._var = {}), b = x[t];
            if ((b ||
                (b = x[t] =
                    {
                        l: Object.keys(h).filter((w) => w.replace(/_\d+$/, "") === t),
                        i: -1,
                    }),
                !b.l.length))
                return null;
            let y = Math.floor(this.rand() * b.l.length);
            (y === b.i && (y = (y + 1) % b.l.length), (b.i = y), (c = b.l[y]));
        }
        let [f, u] = h[c], p = this.ctx, g = p.createBufferSource(), m = p.createGain();
        ((g.buffer = this.buf.sfx),
            (g.playbackRate.value = i * (1 + (this.rand() - 0.5) * 2 * l)),
            (m.gain.value = e));
        let d = g;
        if (o) {
            let x = p.createBiquadFilter();
            ((x.type = "lowpass"),
                (x.frequency.value = o),
                (x.Q.value = 0.6),
                d.connect(x),
                (d = x));
        }
        d.connect(m);
        let v = m;
        if (a) {
            let x = p.createStereoPanner();
            ((x.pan.value = An(a, -1, 1)), m.connect(x), (v = x));
        }
        return (v.connect(n || this.n.uiV),
            g.start(this._t() + r, f, u),
            { s: g, g: m });
    }
    _hit(t, e, i = {}) {
        let n = e * (this._fx || 1);
        (this.shot(t, { ...i, gain: n, to: this.n.shotOut }),
            ed[this.mode].shotIn > 0 &&
                this.shot(t, {
                    ...i,
                    gain: n * (i.inGain || 1),
                    lp: i.inLP || 2600,
                    to: this.n.shotIn,
                }));
    }
    _ok(t, e) {
        let i = this._t();
        return i < (this._cool[t] || 0) ? !1 : ((this._cool[t] = i + e), !0);
    }
    _side(t) {
        let e = this._v, i = e && e.quat;
        if (!t.pos || !e || !e.pos || !i)
            return 0;
        let n = t.pos[0] - e.pos[0], r = t.pos[2] - e.pos[2], [o, a, l, h] = i, c = 1 - 2 * (a * a + l * l), f = 2 * (o * l - h * a);
        return An(-(n * c + r * f) / 1.1, -1, 1) * 0.6;
    }
    event(t) {
        if (!this.ready || !t)
            return;
        typeof t == "string" && (t = { type: t });
        let e = An(Ei(t.strength, 0.5), 0, 1), i = String((t.solid && t.solid.kind) || t.kind || "").toLowerCase(), n = this._side(t), r = this.n;
        if (!this.crash.event(t, e))
            switch (t.type) {
                case "reset":
                    this._still();
                    break;
                case "land": {
                    if (!this._ok("land", 0.12))
                        return;
                    let o = 0.3 + 1.15 * e ** 0.7;
                    (this._hit("land", o, {
                        rate: 1.08 - 0.16 * e,
                        lp: 4200,
                        inGain: 1.15,
                        inLP: 2800,
                    }),
                        e > 0.35 &&
                            this._hit("spray", 0.6 * e, {
                                delay: 0.06,
                                lp: 2400,
                                inLP: 1700,
                            }));
                    break;
                }
                case "shift":
                    this._ok("shift", 0.05) &&
                        (this.shot("gear", {
                            gain: 0.42 *
                                (this._fx || 1) *
                                (this.car === "halden" ? 1.1 : 0.9),
                            rate: this.car === "tarn" ? 0.92 : 1.03,
                            to: r.shotIn,
                        }),
                            this.shot("gear", {
                                gain: 0.16 * (this._fx || 1),
                                to: r.shotOut,
                                lp: 3e3,
                            }));
                    break;
                case "handbrake":
                    this._ok("hb", 0.25) &&
                        (this.shot("handbrake", {
                            gain: 0.55 * (this._fx || 1),
                            to: r.shotIn,
                        }),
                            this.shot("handbrake", {
                                gain: 0.12 * (this._fx || 1),
                                to: r.shotOut,
                                lp: 2500,
                            }));
                    break;
                case "puncture":
                    this._hit("puncture", 0.95, { pan: n, lp: 5200, inLP: 4200 });
                    break;
                case "pop":
                    this.E.post({
                        bang: (3e4 + 95e3 * e) *
                            (this.car === "tarn" ? 0.4 : this.car === "vesper" ? 0.7 : 1),
                    });
                    break;
                case "splash":
                    this._ok("splash", 0.5) &&
                        this._hit("splash", 0.5 + 0.9 * e, { lp: 3200, inLP: 2400 });
                    break;
                case "count":
                    t.n <= 5 && t.n > 0
                        ? (this.ui("beep_lo"), this.say(["c" + t.n], { urgent: !0 }))
                        : t.n === 10
                            ? this.say(["c10"])
                            : t.n === 30 && this.say(["c30"]);
                    break;
                case "go":
                    (this.ui("beep_hi"),
                        this.say(["go"], { urgent: !0 }),
                        this.crowd(0.6));
                    break;
                case "ready":
                    this.say(["ready"]);
                    break;
                case "split":
                    this.ui("split");
                    {
                        let o = t.gap ?? t.delta;
                        Number.isFinite(o) &&
                            this.say([
                                o < -0.4
                                    ? "goodsplit"
                                    : o > 0.4
                                        ? "slowsplit"
                                        : "evensplit",
                            ], { wait: 3 });
                    }
                    break;
                case "finish":
                    (this.crowd(1),
                        t.record || t.best || t.place === 1
                            ? this.say(["finishbest"], { wait: 4 })
                            : this.say([(t.gap ?? 0) > 3 ? "finishbad" : "finishgood"], {
                                wait: 4,
                            }));
                    break;
                case "wrong-way":
                    this.say(["wrongway"], { urgent: !0 });
                    break;
                case "penalty":
                    /jump|false|early/.test(i) && this.say(["falsestart"]);
                    break;
            }
    }
    crowd(t = 1) {
        if (!this.ready)
            return;
        let e = An(this._near ?? 0, 0, 1) * t;
        e < 0.03 ||
            (this.shot("cheer", {
                gain: e * 0.8 * (this._fx || 1),
                to: this.n.live,
                spread: 0.06,
                pan: (this.rand() - 0.5) * 0.8,
            }),
                this.rand() < 0.7 &&
                    this.shot("horn", {
                        gain: e * 0.34 * (this._fx || 1),
                        to: this.n.live,
                        delay: 0.2 + this.rand(),
                        pan: this.rand() * 1.4 - 0.7,
                        spread: 0.08,
                    }));
    }
    ui(t) {
        let e = {
            ok: "ui_select",
            select: "ui_select",
            move: "ui_move",
            back: "ui_back",
            error: "ui_error",
            split: "ui_split",
            whoosh: "ui_whoosh",
        }[t] || t;
        this.shot(e + (this.index && this.index.sfx[e + "_0"] ? "_0" : ""), {
            gain: /beep/.test(e) ? 0.5 : 0.6,
            spread: /beep|split/.test(e) ? 0 : 0.03,
            to: this.n && this.n.uiV,
        });
    }
    music(t) {
        if (((this._musicWant = t || null),
            !this.ready || this._musicOn === (t || null)))
            return;
        let e = this.ctx, i = this.n, n = this._t(), r = this._mus;
        (r &&
            (r.g.gain.cancelScheduledValues(n),
                r.g.gain.setTargetAtTime(0, n, 0.35),
                r.s.stop(n + 2.5),
                (this._mus = null)),
            (this._musicOn = t || null),
            t &&
                this.buf["music_" + t] &&
                (this._to(i.musicV.gain, this._vol.music ** 1.6 * 1.4, 0.05),
                    (this._mus = this._loop("music_" + t, i.musicV, 1, 0.5))));
    }
    say(t, e = {}) {
        return !this.ready || !this.voiceOn ? null : this.voice.say(t, e);
    }
    estimate(t) {
        return this.ready ? this.voice.estimate(t) : 0;
    }
    _duck(t, e) {
        let i = this.n.world.gain, n = Math.max(this._t(), t - 0.05);
        (i.cancelScheduledValues && i.cancelScheduledValues(n),
            i.setTargetAtTime(hT(-4.2), n, 0.045),
            i.setTargetAtTime(1, Math.max(n + 0.1, e), 0.16));
    }
    update(t, e = 1 / 60) {
        if (!this.ready)
            return;
        let i = this.n;
        if (((e = An(Ei(e, 1 / 60), 0.001, 0.1)), !t)) {
            (this._live && this._still(), this._setLive(!1));
            return;
        }
        let n = (this._v = t.vehicle || t), r = n.engine || {}, o = t.camera || {}, a = n.wheels || [], l = t.input || n.input || {}, h = !!t.paused;
        if ((this._setLive(!h), this.voice.pause(h || !!t.hush), h))
            return;
        let c = o.pos || t.camPos, f = n.pos || t.carPos || [0, 0, 0], u = n.vel || t.carVel || [0, 0, 0], p = fT(o.mode || t.cameraMode), g = c
            ? Math.max(0.5, Q0(c, f))
            : p === "trackside"
                ? Ei(t.distance, 20)
                : 6;
        p === "auto" && (p = g < 14 ? "chase" : "trackside");
        let m = p !== this.mode ||
            (c &&
                this._prevCam &&
                Q0(c, this._prevCam) > 6 + Math.max(Ei(n.speed), 5) * e * 3);
        (m && ((this.mode = p), this._mix(!1)),
            c ? (this._prevCam = [c[0], c[1], c[2]]) : (this._prevCam = null),
            (this.now = { mode: p, dist: g }));
        let d = Math.abs(Ei(n.speed, Math.hypot(u[0], u[1], u[2]))), v = Ei(r.rpm), x = 0;
        for (let Q = 0; Q < 4; Q++)
            x += Math.abs(Ei(a[Q] && a[Q].omega)) / 4;
        a.length || (x = d / 0.32);
        let b = this.crash, y = b.F, w = n.status;
        Q0(f, this._at) > 5 + d * e * 4 && this._still();
        for (let Q = 0; Q < 3; Q++)
            this._at[Q] = f[Q];
        b.frame(n, o, this._t(), e, d, g);
        let M = Ei(r.gear, 1), _ = this._ratios, T = _ && M > 0 ? _[Math.min(_.length, M) - 1] : 0, E = this._st;
        ((E.rpm = v),
            (E.thr = An(Ei(r.throttle, Ei(l.throttle)), 0, 1)),
            (E.load = An(Ei(r.load, E.thr), 0, 1)),
            (E.boost = An(Ei(r.boost), 0, 1.2)),
            (E.gear = M),
            (E.shifting = r.shifting ? 1 : 0),
            (E.limiter = r.limiter ? 1 : 0),
            (E.als = r.als ? 1 : 0),
            (E.shaft = x * 9.5493 * this._final),
            (E.on = (w && (w.dead || w.stalled)) || v < 250 ? 0 : 1),
            Object.assign(E, y),
            (E.idle = Ei(r.idle, 1200)),
            (E.redline = Ei(r.redline, 7500)),
            (E.ratio = T || 0),
            this.E.post({ s: E }));
        let k = this._wheels;
        k[0] = d;
        let z = An(Ei(t.rain, Ei(this.cond.rain)), 0, 1);
        ((k[1] = z), (k[2] = ed[p].inside), (k[3] = y.lev));
        let D = An(Ei(l.brake, Ei(n.brake)), 0, 1), R = An(Ei(l.handbrake, Ei(n.handbrake)), 0, 1), I = !1, C = !0, A = 0;
        for (let Q = 0; Q < 4; Q++) {
            let J = a[Q] || {
                surf: 0,
                contact: !0,
                omega: d / 0.32,
                slide: 0,
                load: 1,
                comp: 0,
            }, lt = 4 + Q * 9, et = Ei(J.load, 1);
            et > 6 && (et /= 3e3);
            let B = Ei(J.comp), xt = (B - this._comp[Q]) / e;
            this._comp[Q] = B;
            let yt = J.contact === !1 || J.contact === 0 || b.W[Q * 5 + 4] ? 0 : 1;
            (yt && (C = !1),
                yt && J.surf === 7 && (I = !0),
                (A = Math.max(A, Math.abs(xt))),
                (k[lt] = typeof J.surf == "number" ? J.surf : (uT[J.surf] ?? 0)),
                (k[lt + 1] = Math.max(d * yt, Math.abs(Ei(J.omega)) * 0.32 * yt * 0.7)),
                (k[lt + 2] = yt ? Ei(J.slide) : 0),
                (k[lt + 3] = An(et, 0, 2)),
                (k[lt + 4] = yt),
                (k[lt + 5] = Math.min(6, Math.abs(xt))),
                (k[lt + 6] = Math.max(D, Q > 1 ? R : 0)),
                (k[lt + 7] = J.punctured ? 1 : 0),
                (k[lt + 8] = Ei(J.omega)));
        }
        (k.set(b.W, 40), this.S.post(k));
        let L = b.take();
        (L && this.C.post({ ev: L }, [L.buffer]),
            I &&
                !this._wet &&
                d > 4 &&
                this.event({ type: "splash", strength: An(d / 30, 0.1, 1) }),
            (this._wet = I),
            R > 0.5 && !(this._hb > 0.5) && this.event({ type: "handbrake" }),
            (this._hb = R));
        let O = n.quat, N = 0, H = 1;
        O
            ? ((N = 2 * (O[0] * O[2] + O[3] * O[1])),
                (H = 1 - 2 * (O[0] * O[0] + O[1] * O[1])))
            : d > 1 && ((N = u[0] / d), (H = u[2] / d));
        let q = -1, K = 0;
        if (c) {
            let Q = c[0] - f[0], J = c[2] - f[2], lt = Math.hypot(Q, J) || 1;
            q = (Q * N + J * H) / lt;
            let et = o.right;
            et &&
                (K = An(-(Q * et[0] + J * et[2]) / Math.max(g, 4), -1, 1) * 0.75);
        }
        (m ? this._swap(g, K) : this._setTap(this._tap || 0, g, K, !1),
            this._to(i.exLP.frequency, q > 0 ? 9e3 - 6200 * q : 16e3, 0.08));
        let W = ed[p];
        (this._to(i.oEx.gain, W.oEx * (q > 0 ? 1 - 0.45 * q : 1), 0.08),
            this._to(i.oBay.gain, W.oBay * (1 + 0.7 * Math.max(-0.5, q)), 0.08));
        let Y = An(Ei(t.forest, this.stage === "forest" ? 0.8 : 0.25), 0, 1), j = An(Ei(t.tunnel), 0, 1);
        (this._to(i.sendIn.gain, (W.rev * 1.5) / (1 + g / 45), 0.1),
            this._to(i.sendDelay.delayTime, Math.min(2.8, g / 343), 0.15),
            this._to(i.rev.gain, 0.3 + 0.7 * Y, 0.2),
            this._to(i.revN.gain, (p === "cockpit" ? 1.6 : 2.2) * j + 0.1 * Y, 0.12));
        let Z = Ei(t.spectators, 1 / 0), $ = (this._near = An(1 - (Z - 8) / 95, 0, 1) ** 1.6);
        (this._to(i.bed.gain, W.bed *
            (this._fx || 1) *
            (1 - 0.8 * j) *
            (this.stage === "snow" ? 1.15 : 0.85) *
            y.lev, y.lev < 0.9 ? 0.04 : 0.25),
            this._to(i.crowd.gain, $ *
                (p === "cockpit" ? 0.16 : p === "trackside" ? 0.95 : 0.42) *
                (this._fx || 1), 0.2),
            this._to(i.crowdLP.frequency, 1400 + 7e3 * $, 0.2),
            $ > 0.35 && d > 7 && g < 60 && this._ok("cheer", 6 + 5 * this.rand())
                ? this.crowd(p === "cockpit" ? 0.25 : p === "trackside" ? 0.9 : 0.5)
                : $ > 0.12 &&
                    this._ok("horn", 5 + 9 * this.rand()) &&
                    this.shot("horn", {
                        gain: $ * 0.22 * (p === "cockpit" ? 0.3 : 1) * (this._fx || 1),
                        lp: 1500 + 3500 * $,
                        to: i.live,
                        pan: this.rand() * 1.6 - 0.8,
                        spread: 0.09,
                    }),
            b.stun > (this._ear || 0) && (this._ear = b.stun),
            this._ear > 0 &&
                ((this._ear = Math.max(0, this._ear - e * 0.9)),
                    this._to(i.exSh.gain, 4 - 12 * this._ear, 0.03)));
    }
    _setLive(t) {
        t !== this._live &&
            ((this._live = t),
                this.n.live.gain.setTargetAtTime(t ? 1 : 0, this._t(), t ? 0.06 : 0.035));
    }
    _still() {
        (this.crash.clear(), (this.crash.n = 0), this.C.post({ reset: 1 }));
    }
    _mix(t) {
        let e = this.n, i = ed[this.mode], n = t ? 0 : 0.035;
        for (let r of [
            "oEx",
            "oBay",
            "oGear",
            "oTy",
            "iEx",
            "iBay",
            "iGear",
            "iFloor",
            "iTy",
            "iAir",
            "shotIn",
            "shotOut",
        ])
            this._to(e[r].gain, i[r], n);
        (this._to(e.iEx2.gain, i.iEx * 0.16, n),
            this._to(e.airLP.frequency, i.inside ? 2400 + 3500 * Ei(this.cond && this.cond.rain) : 11e3, n));
    }
    _setTap(t, e, i, n, r) {
        let o = this.n.taps[t], a = this._t(), l = Math.max(0, e - 7), h = n ? 0 : 0.045, c = Math.min(2.9, e / 343);
        this._tap = t;
        let f = (1.5 * 0.5 * 2) / Math.max(3, e), u = Math.min(2.95, c + (f / 343) * 2);
        n
            ? (o.d.delayTime.cancelScheduledValues(a),
                o.g.delayTime.cancelScheduledValues(a),
                o.d.delayTime.setValueAtTime(c, a),
                o.g.delayTime.setValueAtTime(u, a),
                this._pv &&
                    (this._pv.delete(o.d.delayTime), this._pv.delete(o.g.delayTime)))
            : (o.d.delayTime.setTargetAtTime(c, a, 0.05),
                o.g.delayTime.setTargetAtTime(u, a, 0.05));
        let p = Math.pow(7 / Math.max(7, e), 0.92);
        ((o.G = p),
            this._to(o.gain.gain, p, r ? 0.02 : h),
            this._to(o.lp.frequency, Math.max(700, 19e3 / (1 + (l / 85) ** 1.15)), h),
            this._to(o.hs.gain, -Math.min(14, l * 0.05), h),
            this._to(o.p.pan, i, h || 0),
            this._to(o.refl.gain, 0.16 + 0.28 * Math.min(1, l / 20), h));
    }
    _swap(t, e) {
        let i = this._tap || 0, n = 1 - i, r = this.n.taps[i];
        (this._to(r.gain.gain, 0, 0.018), this._setTap(n, t, e, !0, !0));
    }
    async suspend() {
        ((this._held = !0),
            this.ctx && this.ctx.suspend && (await this.ctx.suspend()));
    }
    async resume() {
        ((this._held = !1),
            this.ctx &&
                this.ctx.resume &&
                (await Promise.race([
                    this.ctx.resume(),
                    new Promise((t) => setTimeout(t, 250)),
                ])));
    }
    dispose() {
        if (this.ready) {
            for (let t of [this.E, this.S, this.C])
                t.post({ stop: 1 });
            ((this.ready = !1), this.ctx.close && this.ctx.close());
        }
    }
};
}
