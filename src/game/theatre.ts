// @ts-nocheck
export function init(__ctx: any): void {
function createTheatre({ renderer: s, assets: t, quality: e, onCut: i = () => { }, onCar: n = () => { }, }) {
    let r = null, o = null, a = () => { }, l = "", h = "", c = "", f = null, u = null, p = "", g = new Map(), m = {
        stage: null,
        world: null,
        fx: null,
        cams: null,
        car: null,
        ghost: null,
        spec: null,
        damage: null,
        builds: { stage: 0, world: 0, car: 0 },
        ensure(y, w = null) {
            return ((r = { ...(r || {}), ...y }),
                w && (a = w),
                o ||
                    (o = x().finally(() => {
                        ((o = null), (a = () => { }));
                    })),
                o);
        },
        get building() {
            return !!o;
        },
        get whole() {
            return !!(m.world && m.car && m.cams);
        },
        async ensureGhost(y) {
            let w = y ? c : "";
            if (w === p && !!m.ghost == !!y)
                return m.ghost;
            if ((m.ghost && (m.ghost.dispose(), (m.ghost = null)),
                (p = w),
                !y || !m.world))
                return null;
            let S = m.spec.car, M = await t.gltf(`assets/cars/${S}_low.glb`), _ = m.world;
            return p !== w || !m.world || m.world !== _
                ? null
                : ((m.ghost = await __ctx.createCarView({
                    id: S,
                    gltf: null,
                    gltfLow: M,
                    renderer: s,
                    world: _,
                    quality: e(),
                    livery: f,
                    ghost: !0,
                    stage: m.stage,
                })),
                    m.ghost.ghost(!1),
                    _.scene.add(m.ghost.group),
                    m.ghost);
        },
        restoreProps() {
            let y = m.world;
            if (!y || !y.reset)
                return !1;
            for (let w of m.stage.allSolids || [])
                w.down && ((w.down = !1), w.item && (w.item.down = !1));
            return (y.reset(), !0);
        },
        keepProps() {
            let y = m.world, w = (m.stage.allSolids || []).filter((M) => M.down), S = y && y.keep && y.keep();
            return () => {
                if (m.restoreProps()) {
                    S && S();
                    for (let M of w)
                        ((M.down = !0), M.item && (M.item.down = !0));
                }
            };
        },
        setQuality(y) {
            for (let w of [m.world, m.fx, m.car])
                w && w.setQuality && w.setQuality(y);
        },
        dispose() {
            (d(),
                v(),
                m.cams && m.cams.dispose && m.cams.dispose(),
                (m.cams = null),
                (m.stage = null),
                (l = ""));
        },
    };
    function d() {
        (m.ghost && (m.ghost.dispose(), (m.ghost = null), (p = "")),
            m.car &&
                (m.car.group.removeFromParent(), m.car.dispose(), (m.car = null)),
            (m.damage = null),
            (c = ""));
    }
    function v() {
        (m.fx && (m.fx.dispose(), (m.fx = null)),
            m.world && (m.world.dispose(), (m.world = null)),
            (h = ""));
    }
    async function x() {
        for (; r && !(c === __ctx.Sh(r) && f === r.livery && u === r.num);)
            await b({ ...r });
        ((m.spec = { ...r }), a(1, "Ready"));
    }
    async function b(y) {
        let w = e(), S = y.car, M = h !== __ctx.Hd(y);
        if ((M && (i(), d(), v(), await new Promise((z) => setTimeout(z, 0))),
            !(l !== __ctx.m1(y) &&
                ((m.stage = null),
                    (l = ""),
                    m.cams && m.cams.setStage(null),
                    a(0, "Building the road"),
                    (m.stage = await __ctx.ex(y.course, { reverse: !!y.reverse }, (_, T) => a(_ * 0.12, T))),
                    (l = __ctx.m1(y)),
                    (await new Promise((z) => setTimeout(z, 0))),
                    m.builds.stage++,
                    m.cams ? m.cams.setStage(m.stage) : (m.cams = __ctx.createCameraRig({ stage: m.stage })),
                    (m.cams.snowing = 0),
                    r.course !== y.course || !!r.reverse != !!y.reverse)) &&
                !(M &&
                    ((m.world = await __ctx.im({
                        renderer: s,
                        stage: m.stage,
                        condition: y.condition,
                        quality: w,
                        assets: t,
                        progress: (_, T) => a(0.12 + _ * 0.68, T),
                    })),
                        (h = __ctx.Hd(y)),
                        m.builds.world++,
                        (m.world.stage ||= m.stage),
                        (m.cams.snowing = m.world.look.snowing || 0),
                        (m.fx = await __ctx.createWorldFxLayer({
                            renderer: s,
                            world: m.world,
                            stage: m.stage,
                            quality: w,
                            assets: t,
                        })),
                        __ctx.Hd(r) !== h))))
            if ((m.cams.prepare &&
                (a(0.8, "Placing the cameras"),
                    await m.cams.prepare((_) => a(0.8 + 0.1 * _))),
                c !== __ctx.Sh(y))) {
                a(0.9, "Unloading the car");
                let _ = `assets/cars/${S}`, [T, E] = await Promise.all([
                    t.gltf(`${_}.glb`),
                    t.gltf(`${_}_low.glb`),
                ]);
                if (__ctx.Sh(r) !== __ctx.Sh(y))
                    return;
                g.has(S) ||
                    g.set(S, {
                        json: t.json(`${_}.damage.json`),
                        data: __ctx.N2(await t.open(`${_}.skin.bin`)),
                    });
                let k = g.get(S), z = await __ctx.createCarView({
                    id: S,
                    gltf: T,
                    gltfLow: E,
                    renderer: s,
                    world: m.world,
                    quality: w,
                    livery: y.livery,
                    number: y.num,
                    stage: m.stage,
                    damage: k,
                });
                (d(),
                    (m.car = z),
                    (m.damage = k),
                    m.world.scene.add(z.group),
                    (c = __ctx.Sh(y)),
                    (f = y.livery),
                    (u = y.num),
                    m.builds.car++,
                    (m.spec = { ...y }),
                    n(z, y),
                    a(0.97, "Warming up"),
                    m.stage && __ctx.nb(__ctx._a(S), m.stage, k));
            }
            else
                (f !== y.livery && (m.car.setLivery(y.livery), (f = y.livery)),
                    u !== y.num && (m.car.setNumber(y.num), (u = y.num)));
    }
    return m;
}
__ctx.createTheatre = createTheatre;
var GA = { "-1": -0.6, 0: 0, 1: 0.8, 2: 1.6 }, XA = new Set([
    "left",
    "right",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "hairpin",
    "square",
    "jump",
    "watersplash",
    "water",
    "caution",
    "into",
]), jA = (s) => {
    let t = [];
    for (let e of s)
        if (XA.has(e))
            t.push(e);
        else if (t.length > 1)
            break;
    return t[t.length - 1] === "into" ? t.slice(0, -1) : t;
}, YA = (s) => s.reduce((t, e) => t +
    (/^\d\d+$/.test(e)
        ? 0.55
        : /^(left|right|into|\d)$/.test(e)
            ? 0.27
            : 0.5), 0.08), Ds = {
    knock: {
        rank: 0,
        every: 25,
        hold: 1.2,
        lines: [
            { clip: "smallhit" },
            "Just a touch.",
            "That's nothing.",
            "Fine. Carry on.",
        ],
    },
    running: {
        rank: 1,
        every: 15,
        hold: 3,
        lines: [
            "It's running. Go.",
            "There it is. Off we go.",
            "Good, it's back. Go on.",
        ],
    },
    broken: { rank: 1, every: 60, hold: 4, lines: [{ clip: "damage" }] },
    battery: {
        rank: 2,
        every: 120,
        hold: 20,
        lines: [
            "Battery's damaged. Don't stall it.",
            "No charge. Keep the engine running.",
            "Don't let it stall. It won't start again.",
        ],
    },
    fuel: {
        rank: 2,
        every: 120,
        hold: 20,
        lines: [
            "We're losing fuel. Keep going.",
            "Fuel's nearly out. Save what you can.",
            "Tank's leaking. Just get us there.",
        ],
    },
    stalled: { rank: 2, every: 20, hold: 4, lines: [{ clip: "stalled" }] },
    push: {
        rank: 3,
        every: 30,
        hold: 4,
        lines: ["Battery's dead. We'll push it."],
    },
    roll: {
        rank: 3,
        every: 60,
        hold: 6,
        lines: ["It won't catch. Let it roll, or call it a day."],
    },
    dark: { rank: 3, every: 120, hold: 8, lines: [{ clip: "lights" }] },
    hot: {
        rank: 3,
        every: 60,
        hold: 20,
        lines: [
            "Water temperature's coming up. Ease it.",
            "It's getting hot. Short shift.",
            "Watch the temperature. Lift where you can.",
        ],
    },
    brakes: {
        rank: 4,
        every: 90,
        hold: 15,
        lines: [
            "Brakes are going. Brake early.",
            "Soft pedal. Leave yourself room.",
            "Careful, not much brake left.",
        ],
    },
    bent: {
        rank: 4,
        every: 60,
        hold: 15,
        lines: [
            "Steering's bent. It'll pull, hold it.",
            "Wheel's not straight. Leave more room.",
            "Steering's off. Turn in early.",
        ],
    },
    bonnet: {
        rank: 5,
        every: 60,
        hold: 12,
        lines: [
            "Bonnet's up. Slow down, listen to me.",
            "You can't see. Ease off, I've got the notes.",
            "Bonnet's blocking the view. Lift.",
        ],
    },
    stuck: {
        rank: 5,
        every: 90,
        hold: 20,
        lines: [
            "It's stuck in gear. Use what you've got.",
            "Gearbox is jammed. Stay in this one.",
            "No more shifts. Keep it rolling.",
        ],
    },
    oil: {
        rank: 6,
        every: 90,
        hold: 20,
        lines: [
            "Oil pressure's gone. Keep the revs down.",
            "Oil light's on. Gently now.",
            "No oil pressure. It won't last like this.",
        ],
    },
    boil: {
        rank: 6,
        every: 45,
        hold: 15,
        lines: [
            "It's boiling. Low revs now.",
            "That's steam. Nurse it.",
            "Too hot. Back off or we lose the engine.",
        ],
    },
    fail: {
        rank: 7,
        every: 60,
        hold: 20,
        lines: [
            { clip: "enginedamage", text: "Engine's not happy. Look after it." },
            "Hear that knock? It won't last.",
            "Engine's going. Just get us there.",
        ],
    },
    hit: {
        rank: 9,
        every: 25,
        hold: 4,
        lines: [
            "You okay? Good. Keep going.",
            "Hard one. It's still running, go on.",
            "Shake it off. On we go.",
        ],
    },
    huge: {
        rank: 9,
        every: 25,
        hold: 12,
        any: !0,
        lines: [
            "You okay? I'm fine. Take a breath.",
            "Big one. We're both fine. See if it drives.",
            "I'm okay. You? Good. Check the lamps.",
        ],
    },
    puncture: {
        rank: 9.5,
        every: 6,
        hold: 6,
        lines: [
            { clip: "puncture" },
            "Tyre's gone. Steady, we'll nurse it.",
            "Flat tyre. Easy on that side.",
        ],
    },
    lost: {
        rank: 9.7,
        every: 20,
        hold: 15,
        lines: [
            "Wheel's gone. Slowly, keep it straight.",
            "We've lost a wheel. Crawl it home.",
            "Three wheels. No hurry now.",
        ],
    },
    parked: {
        rank: 10,
        every: 60,
        hold: 60,
        any: !0,
        lines: [
            "It won't drive any more. We're done here.",
            "That's as far as it goes.",
            "No drive. We stop here.",
        ],
    },
    dry: {
        rank: 10,
        every: 1e9,
        hold: 60,
        any: !0,
        lines: [
            "Out of fuel. That's the end of it.",
            "Tank's empty. We're done here.",
        ],
    },
    dead: {
        rank: 10,
        every: 1e9,
        hold: 60,
        any: !0,
        lines: [
            "That's it. Engine's gone. We're fine.",
            "It's dead. Nothing more to do here.",
            "Engine's finished. We're both okay.",
        ],
    },
}, KA = new Set(["offroad", "spin", "landing", "hardlanding"]), rb = new Set(["hit", "huge"]), ZA = ["crash~1", "crash~3"], JA = 0.8, QA = 1.6;
function ob({ notes: s, voice: t = null, text: e = (r) => r.join(" "), finishS: i = 1 / 0, rand: n = Math.random, }) {
    let r = 0, o = 0, a = 0, l = null, h = 0, c = !1, f = new Map(), u = [], p = {}, g = (it, at) => {
        if (at != null && f.has(at))
            return f.get(at);
        let dt = t && t.estimate ? t.estimate(it) : 0, ft = dt || YA(it);
        return (at != null && dt && f.set(at, ft), ft);
    }, m = (it, at) => {
        let dt = at < 24 ? 4.5 * (1 - at / 24) : 0;
        if (dt < 0.05)
            return it / Math.max(at, 0.1);
        let ft = 24, Vt = (ft - at) / dt, It = at * Vt + (dt * Vt * Vt) / 2;
        return it < It
            ? (-at + Math.sqrt(at * at + 2 * dt * it)) / dt
            : Vt + (it - It) / ft;
    }, d = (it, at, dt, ft) => {
        let Vt = dt.reduce((X, tt) => X + tt, 0), It = t ? t.say(at, { wait: 9 }) : null, G = It ? It.start : Math.max(0, a - o), P = It ? It.duration : Vt, F = o + G;
        (it.forEach((X, tt) => {
            let ot = (dt[tt] / Vt) * P;
            (u.push({
                id: X.id,
                note: X,
                tokens: X.tokens,
                s: X.s,
                at: F,
                until: F + ot,
                text: e(ft ? at : X.tokens),
            }),
                (F += ot));
        }),
            (a = o + G + P),
            yt.calls++,
            yt.log &&
                yt.log.push({
                    t: o,
                    s: l,
                    ids: it.map((X) => X.id),
                    tokens: at,
                    start: G,
                    dur: P,
                    cut: !!ft,
                }));
    }, v = [], x = {}, b = {}, y = 0, w = "", S = 0, M = !1, _ = !1, T = { up: 1, wheels: 4, slip: 0, gear: 1, off: !1, live: !0 }, E = -99, k = -99, z = -99, D = -99, R = 0, I = 0, C = 0, A = 0, L = null, O = [], N = (it) => {
        let at = v.findIndex((dt) => dt.key === it);
        at >= 0 && v.splice(at, 1);
    }, H = () => T.up > 0.7 && T.wheels > 1, q = () => !b.dead && !b.dry && !b.push && !b.fail && !R, K = (it) => o - E > 0.9 && (o - k > 0.9 || (yt.speed < 2 && !!Ds[it].any)), W = () => q() && H() && o - E > 3, Y = {
        offroad: () => H() && o - E > 3,
        spin: () => H() && T.gear >= 0,
        lastkm: () => q() && o - E > 8,
        goodsplit: W,
        slowsplit: W,
        evensplit: W,
    }, j = (it) => {
        let at = xt[r], dt = yt.speed;
        return !at || l == null || dt < 2
            ? 1 / 0
            : m(at.s - l, dt) - g(at.tokens, at.id) - it;
    }, Z = (it, at = 0) => {
        M ||
            ((b.dead || b.dry) && Ds[it].rank < 10) ||
            o < (p[it] || 0) ||
            v.some((dt) => dt.key === it) ||
            v.push({ key: it, from: o + at, until: o + at + Ds[it].hold });
    }, $ = (it, at, dt = it) => {
        (at && !b[it] && _ && Z(dt), (b[it] = at));
    }, Q = (it, at) => {
        let dt = Ds[it].lines[at];
        return !!t && t.estimate([dt.clip || it + (at + 1)]) > 0;
    }, J = (it) => {
        let at = Ds[it].lines, dt = at
            .map((It, G) => G)
            .filter((It) => !((it === "lost" && It === 2 && R > 1) ||
            (it === "huge" && It === 1 && !H())))
            .filter((It) => It !== x[it] ||
            (at[It].clip && !at[It].text) ||
            at.length === 1)
            .filter((It) => Q(it, It) || !at[It].clip), ft = dt.filter((It) => Q(it, It)), Vt = ft.length ? ft : dt;
        return Vt.length ? Vt[Math.floor(n() * Vt.length)] : -1;
    };
    function lt() {
        let it = null;
        for (let X = v.length - 1; X >= 0; X--) {
            let tt = v[X];
            o > tt.until || b[tt.key] === !1 || (tt.key === "knock" && o - z < 3)
                ? v.splice(X, 1)
                : o >= tt.from &&
                    K(tt.key) &&
                    (!it || Ds[tt.key].rank > Ds[it.key].rank) &&
                    (it = tt);
        }
        if (!it ||
            o < y - (it.key === "lost" || it.key === "puncture" ? 2 : 0) ||
            o < a + 0.15 ||
            j(1.7) < 1.2)
            return;
        let { key: at } = it, dt = J(at);
        if (dt < 0) {
            v.splice(v.indexOf(it), 1);
            return;
        }
        let ft = Ds[at].lines[dt], Vt = typeof ft == "string" ? ft : ft.text || "", It = Q(at, dt), G = [ft.clip || at + (dt + 1)], P = It ? t.estimate(G) : 0.5 + Vt.length * 0.055;
        if (j(It && Ds[at].rank > 4 && !rb.has(at) ? 1.7 : 2.75) < P)
            return;
        let F = It ? t.say(G, { wait: 1 }) : { start: 0, duration: P };
        F &&
            (v.splice(v.indexOf(it), 1),
                (x[at] = dt),
                (p[at] = o + Ds[at].every),
                It && (a = Math.max(a, o + F.start + F.duration)),
                (w = Vt),
                (S = o + F.start + F.duration + 1.2),
                (y = o + F.start + F.duration + (at === "stalled" ? 0.5 : 3)),
                et(at),
                yt.log &&
                    yt.log.push({
                        t: o,
                        s: l,
                        crew: at,
                        line: dt,
                        dur: P,
                        loud: It,
                        gap: j(0),
                    }));
    }
    function et(it) {
        (it === "puncture"
            ? (A = C)
            : it === "lost"
                ? (I = R)
                : it === "boil"
                    ? (N("hot"), (p.hot = o + 60))
                    : Ds[it].rank === 10 && ((M = !0), (v.length = 0)),
            Ds[it].rank > 1 &&
                !rb.has(it) &&
                (N("broken"), (p.broken = Math.max(p.broken || 0, o + 6))));
    }
    function B() {
        let it = o - L.at;
        (D >= L.from ||
            it > QA ||
            (it >= JA &&
                T.wheels > 2 &&
                T.slip < 0.26 &&
                !T.off &&
                yt.speed > 0.75 * L.speed &&
                yt.react(L.hard ? "hardlanding" : "landing", { every: 25 }))) &&
            (L = null);
    }
    let xt = s.map((it, at) => ({
        id: at,
        s: it.s,
        end: it.end ?? it.s,
        tokens: it.tokens,
    })), yt = {
        calls: 0,
        dropped: 0,
        shortened: 0,
        log: null,
        set timing(it) {
            h = GA[it] || 0;
        },
        reset(it) {
            for (r = 0; r < xt.length && xt[r].s < it + 4;)
                r++;
            ((u.length = 0),
                (a = o),
                (l = it),
                (L = null),
                (w = ""),
                (y = o + 3));
            for (let at of ["knock", "hit", "huge", "broken", "running"])
                N(at);
        },
        opening(it) {
            yt.reset(it);
            let at = xt.find((ft) => ft.s > it - 4);
            if (!at)
                return;
            r = at.id;
            let dt = g(at.tokens, at.id);
            m(Math.max(0, at.s - it), 0) - dt - 0.6 < 2.75 - 0.4 &&
                ((r = at.id + 1), d([at], at.tokens, [dt]));
        },
        update(it, at, dt) {
            ((o += it), l != null && at < l - 25 && yt.reset(at), (l = at));
            for (let It = u.length - 1; It >= 0; It--)
                at > u[It].s + (u[It].id ? 1 : 8) && u.splice(It, 1);
            if ((L && B(), v.length && lt(), dt < 1.5 && at > xt[0]?.s))
                return;
            let ft = Math.max(0, dt), Vt = 2.75 + h;
            for (; r < xt.length;) {
                let It = xt[r], G = m(It.s - at, ft), P = Math.max(0, a - o);
                if (It.s <= at + 1) {
                    (r++, yt.dropped++);
                    continue;
                }
                let F = g(It.tokens, It.id);
                if (G - P - F > Vt)
                    break;
                let X = [It], tt = [F], ot = F;
                for (; X.length < 4 && r + X.length < xt.length;) {
                    let kt = xt[r + X.length], Nt = m(kt.s - at, ft), mt = g(kt.tokens, kt.id);
                    if (Nt - mt - Vt > P + ot + 0.35 || ot + mt > 6.2)
                        break;
                    (X.push(kt), tt.push(mt), (ot += mt));
                }
                if (G - P - F < Math.min(1.7, Vt - 0.6)) {
                    let kt = jA(It.tokens), Nt = kt.length ? g(kt) : 9;
                    if ((r++, !kt.length || G - P - Nt < 0.9)) {
                        yt.dropped++;
                        continue;
                    }
                    (yt.shortened++, d([It], kt, [Nt], !0));
                    continue;
                }
                let Bt = [];
                (X.forEach((kt, Nt) => {
                    for (let mt of kt.tokens)
                        (mt === "into" &&
                            Nt === X.length - 1 &&
                            r + X.length < xt.length &&
                            kt.tokens[kt.tokens.length - 1] === mt) ||
                            Bt.push(mt);
                }),
                    (r += X.length),
                    d(X, Bt, tt));
            }
            !c && at > i - 1e3 && at < i - 700 && yt.react("lastkm") && (c = !0);
        },
        react(it, { every: at = 12, force: dt = !1, not: ft = null } = {}) {
            if (!T.live ||
                (Y[it] && !Y[it]()) ||
                (KA.has(it) && (M || o < y || v.length)))
                return !1;
            let Vt = "!" + it;
            if (!t || o < (p[Vt] || 0) || (!dt && o < a + 0.2))
                return !1;
            let It = xt[r], G = t.estimate([it]) || 1.6;
            if (!dt &&
                It &&
                l != null &&
                m(It.s - l, yt.speed || 20) - g(It.tokens, It.id) - 2.75 < G + 0.3)
                return !1;
            let P = t.say([it], { wait: 1, not: ft });
            return P
                ? ((p[Vt] = o + at),
                    (a = Math.max(a, o + P.start + P.duration)),
                    !0)
                : !1;
        },
        event(it) {
            if (!T.live)
                return;
            let at = it.dv || 0;
            if (it.type === "hit") {
                if (at <= (it.solid ? 3.5 : 5))
                    return;
                ((E = D = o),
                    at > 8
                        ? ((z = o),
                            O.push({ key: "crash", every: 15, small: at <= 14 }),
                            Z(at > 14 ? "huge" : "hit", at > 14 ? 2.6 : 1.8))
                        : o > (p.knock || 0) &&
                            (n() < 0.4 ? Z("knock", 0.8) : (p.knock = o + 8)));
            }
            else
                it.type === "roll"
                    ? ((E = D = z = o),
                        O.push({ key: "roll", every: 20 }),
                        Z("huge", 3))
                    : it.type === "land"
                        ? it.air > 0.45 &&
                            (L = {
                                at: o,
                                from: o - it.air,
                                speed: yt.speed,
                                hard: it.strength > 0.6,
                            })
                        : it.type === "puncture"
                            ? (D = z = o)
                            : it.type === "start" && !it.fail
                                ? Z("running", 0.3)
                                : it.type === "push"
                                    ? Z("push")
                                    : it.type === "fault" &&
                                        it.level > 1 &&
                                        ((D = z = o), /^lamp/.test(it.id) || Z("broken", 1.5));
        },
        watch(it, at = 0, dt = !1, ft = T) {
            if (((T = ft), _ && !T.live)) {
                O.length = 0;
                return;
            }
            let Vt = it.h, It = it.temp > (b.hot ? 98 : 106), G = it.dead ? (it.dead === "fuel" ? "dry" : "dead") : "", P = 0, F = 0;
            for (let X = 0; X < 4; X++)
                it.lost[X] ? P++ : it.flat[X] > 0.5 && F++;
            (T.up < 0.7 && (k = o),
                P > R && (z = o),
                (T.up < 0.85 || T.slip > 0.52 || P > R) && (D = o),
                (R = P),
                (C = F),
                (I = _ ? Math.min(I, P) : P),
                (A = _ ? Math.min(A, F) : F),
                (b.parked = yt.speed < 2),
                M && !G && yt.speed > 4 && (M = !1),
                G
                    ? (b[G] || (v.length = 0), $(G, !0))
                    : ((b.dead = b.dry = !1),
                        $("hot", It),
                        $("boil", it.temp > (b.boil ? 110 : 118)),
                        $("oil", it.oil < 0.35),
                        $("fail", it.bearing > 0.45 || it.gasket > 0.5),
                        $("fuel", it.fuel < 0.2),
                        $("battery", Vt.battery > 0.7),
                        $("stalled", it.stalled && !it.noStart),
                        $("roll", it.noStart),
                        $("stuck", it.stuck),
                        $("bent", Vt.steering > 0.4 || Vt.rod_FL > 0.85 || Vt.rod_FR > 0.85),
                        $("brakes", it.fluid < 0.7 || Vt.brake_FL > 0.7 || Vt.brake_FR > 0.7),
                        $("bonnet", at > 0.4),
                        $("dark", dt && Vt.lamp_HL > 0.8 && Vt.lamp_HR > 0.8)),
                (b.push = it.stalled),
                (b.running = !it.stalled),
                (b.hit = q()),
                (b.lost = P > I),
                (b.puncture = F > A),
                b.lost && Z("lost", 0.8),
                b.puncture && Z("puncture", 0.3),
                (_ = !0));
            for (let X of O)
                yt.react(X.key, {
                    every: X.every,
                    force: !0,
                    not: X.small && q() && H() ? null : ZA,
                });
            O.length = 0;
        },
        parked() {
            Z("parked");
        },
        speed: 20,
        hud(it, at = []) {
            at.length = 0;
            for (let dt of u)
                o >= dt.at - 0.05 &&
                    dt.s > it &&
                    at.length < 2 &&
                    at.push({ id: dt.id, tokens: dt.tokens, dist: dt.s - it });
            return at;
        },
        get subtitle() {
            for (let it = u.length - 1; it >= 0; it--)
                if (o >= u[it].at && o < u[it].until + 0.5)
                    return u[it].text;
            return "";
        },
        get remark() {
            return o < S ? w : "";
        },
        get next() {
            return r;
        },
        get clock() {
            return o;
        },
        get busy() {
            return o < a;
        },
    };
    return yt;
}
__ctx.ob = ob;
__ctx.Vd = class {
    constructor() {
        ((this.buf = new ArrayBuffer(12600 * 4)), this.reset());
    }
    reset() {
        ((this.n = 0),
            (this.time = 0),
            (this.view = new DataView(this.buf)),
            (this.origin = null),
            (this.last = [0, 0, 0]),
            (this.was = null));
    }
    add(t, e, i, n = 0) {
        let r = this.was ||
            (this.was = { t, p: Array.from(e), q: Array.from(i), s: n }), o = this.P || (this.P = [0, 0, 0]), a = this.Q || (this.Q = [0, 0, 0, 1]);
        for (; this.n / 15 <= t;) {
            let l = t > r.t
                ? Math.max(0, Math.min(1, (this.n / 15 - r.t) / (t - r.t)))
                : 1, h = r.s + (n - r.s) * l;
            for (let m = 0; m < 3; m++)
                o[m] = r.p[m] + (e[m] - r.p[m]) * l;
            {
                let m = 0;
                for (let d = 0; d < 4; d++)
                    ((a[d] = r.q[d] + (i[d] - r.q[d]) * l), (m += a[d] * a[d]));
                m = 1 / Math.sqrt(m || 1);
                for (let d = 0; d < 4; d++)
                    a[d] *= m;
            }
            if ((this.n + 1) * 14 > this.buf.byteLength) {
                let m = new ArrayBuffer(this.buf.byteLength * 2);
                (new Uint8Array(m).set(new Uint8Array(this.buf)),
                    (this.buf = m),
                    (this.view = new DataView(m)));
            }
            this.origin ||
                ((this.origin = [o[0], o[1], o[2]]),
                    (this.last = this.origin.slice()));
            let c = this.n * 14, f = this.view;
            for (let m = 0; m < 3; m++) {
                let d = Math.max(-32767, Math.min(32767, Math.round((o[m] - this.last[m]) / 0.002)));
                (f.setInt16(c + m * 2, d, !0), (this.last[m] += d * 0.002));
            }
            let u = 0;
            for (let m = 1; m < 4; m++)
                Math.abs(a[m]) > Math.abs(a[u]) && (u = m);
            let p = a[u] < 0 ? -1 : 1, g = 0;
            for (let m = 0; m < 4; m++)
                if (m !== u) {
                    let d = Math.round((a[m] * p * Math.SQRT2 * 0.5 + 0.5) * 32767);
                    (f.setUint16(c + 6 + g * 2, (g === 0 ? (u & 1) << 15 : g === 1 ? (u >> 1) << 15 : 0) | d, !0),
                        g++);
                }
            (f.setInt8(c + 12, Math.round(Math.max(-1, Math.min(1, h)) * 127)),
                f.setInt8(c + 13, 0),
                this.n++);
        }
        ((r.t = t), (r.s = n));
        for (let l = 0; l < 3; l++)
            r.p[l] = e[l];
        for (let l = 0; l < 4; l++)
            r.q[l] = i[l];
    }
    encode() {
        let t = new Uint8Array(this.buf, 0, this.n * 14), e = "";
        for (let i = 0; i < t.length; i += 8190)
            e += btoa(String.fromCharCode.apply(null, t.subarray(i, i + 8190)));
        return JSON.stringify({
            o: (this.origin || [0, 0, 0]).map((i) => Math.round(i * 1e3) / 1e3),
            n: this.n,
            d: e,
        });
    }
};
__ctx.Wd = class {
    constructor(t, e = 15) {
        let i = JSON.parse(t), n = atob(i.d), r = Math.min(i.n, Math.floor(n.length / 14)), o = new Uint8Array(n.length);
        for (let h = 0; h < n.length; h++)
            o[h] = n.charCodeAt(h);
        let a = new DataView(o.buffer);
        ((this.n = r),
            (this.hz = e),
            (this.duration = Math.max(0, (r - 1) / e)),
            (this.P = new Float32Array(r * 3)),
            (this.Q = new Float32Array(r * 4)),
            (this.S = new Float32Array(r)),
            (this.D = new Float32Array(r)));
        let l = i.o.slice();
        for (let h = 0; h < r; h++) {
            let c = h * 14, f = 0;
            for (let b = 0; b < 3; b++) {
                let y = a.getInt16(c + b * 2, !0) * 0.002;
                ((l[b] += y), (f += y * y), (this.P[h * 3 + b] = l[b]));
            }
            this.D[h] = (h ? this.D[h - 1] : 0) + Math.sqrt(f);
            let u = a.getUint16(c + 6, !0), p = a.getUint16(c + 8, !0), g = a.getUint16(c + 10, !0), m = (u >> 15) | ((p >> 15) << 1), d = [u & 32767, p & 32767, g & 32767].map((b) => (b / 32767 - 0.5) * Math.SQRT2), v = 0, x = 0;
            for (let b = 0; b < 4; b++)
                b !== m && ((this.Q[h * 4 + b] = d[v]), (x += d[v] * d[v]), v++);
            if (((this.Q[h * 4 + m] = Math.sqrt(Math.max(0, 1 - x))),
                (this.S[h] = a.getInt8(c + 12) / 127),
                h)) {
                let b = 0;
                for (let y = 0; y < 4; y++)
                    b += this.Q[h * 4 + y] * this.Q[h * 4 - 4 + y];
                if (b < 0)
                    for (let y = 0; y < 4; y++)
                        this.Q[h * 4 + y] *= -1;
            }
        }
        ((this.pos = [0, 0, 0]),
            (this.quat = [0, 0, 0, 1]),
            (this.speed = 0),
            (this.steer = 0),
            (this.spin = 0),
            (this.done = !1));
    }
    at(t, e = 0.32) {
        let i = Math.max(0, Math.min(this.n - 1.001, t * this.hz)), n = i | 0, r = i - n, o = r * r, a = o * r, l = this.P, h = Math.max(0, n - 1), c = n, f = Math.min(this.n - 1, n + 1), u = Math.min(this.n - 1, n + 2);
        this.done = t > this.duration;
        for (let g = 0; g < 3; g++) {
            let m = l[h * 3 + g], d = l[c * 3 + g], v = l[f * 3 + g], x = l[u * 3 + g];
            this.pos[g] =
                0.5 *
                    (2 * d +
                        (v - m) * r +
                        (2 * m - 5 * d + 4 * v - x) * o +
                        (3 * d - m - 3 * v + x) * a);
        }
        let p = 0;
        for (let g = 0; g < 4; g++) {
            let m = this.Q[c * 4 + g] * (1 - r) + this.Q[f * 4 + g] * r;
            ((this.quat[g] = m), (p += m * m));
        }
        p = 1 / Math.sqrt(p || 1);
        for (let g = 0; g < 4; g++)
            this.quat[g] *= p;
        return ((this.steer = this.S[c] * (1 - r) + this.S[f] * r),
            (this.speed = (this.D[f] - this.D[c]) * this.hz),
            (this.spin = (this.D[c] * (1 - r) + this.D[f] * r) / e),
            this);
    }
};
function ab(s, t, e = {}, i = null) {
    if (((e.steer = s.steer),
        (e.throttle = s.throttle),
        (e.brake = s.brake),
        (e.handbrake = s.handbrake),
        (e.clutch = s.clutch || 0),
        (e.gearUp = s.gearUp),
        (e.gearDown = s.gearDown),
        (e.analog = s.analog),
        (e.raw = !1),
        s.analog || t.device === "pad"))
        return (i && (e.steer = Math.max(-1, Math.min(1, i.axes[0]))), e);
    let n = t.held;
    return ((e.steer = (n.has("right") ? 1 : 0) - (n.has("left") ? 1 : 0)),
        (e.throttle = n.has("gas") ? 1 : 0),
        (e.brake = n.has("brake") ? 1 : 0),
        e);
}
__ctx.ab = ab;
}
