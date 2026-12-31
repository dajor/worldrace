// @ts-nocheck
export function init(__ctx: any): void {
function createRallyWeekend(s, t = null) {
    let e = {
        mode: "single",
        car: "halden",
        level: "national",
        seed: 1,
        carBalance: 0.2,
        driver: { driver: "You", num: 27 },
        tyres: {},
        ...s,
    }, i = { ...e.driver, car: e.car }, n = e.stageInfo || (() => ({})), r = __ctx.s2(e.car).diff.split === 0, o = e.refTime || ((m) => __ctx.estimateStageDuration({ ...m, length: n(m).length })), a = e.mode === "weekend"
        ? __ctx.WEEKEND_STAGE_SPECS : [
        {
            course: e.course || "forest",
            reverse: !!e.reverse,
            condition: e.condition ||
                Object.keys(__ctx.COURSES[e.course || "forest"].conditions)[0],
        },
    ], l = {}, h = a.map((m, d) => {
        let v = __ctx.COURSES[m.course], x = v.conditions[m.condition], b = __ctx.Kv(m);
        return ((l[b] = (l[b] || 0) + 1),
            {
                ...m,
                no: d + 1,
                key: __ctx.As(m),
                name: b,
                label: "SS" + (d + 1),
                courseName: v.name,
                conditionName: x.name,
                surface: v.surface,
                pass: l[b],
                clock: m.clock ?? x.clock,
                temp: x.temp,
                sky: x.sky,
                power: !!m.power,
                length: n(m).length || v.length,
            });
    });
    for (let m of h)
        l[m.name] > 1 ? (m.title = m.name + " " + m.pass) : (m.title = m.name);
    let c = t
        ? { ...t.state }
        : {
            index: 0,
            results: [],
            service: [],
            damage: __ctx.E2(),
            tyre: __ctx.Ao(e.tyres, h[0].course, h[0].condition),
            setup: __ctx.Qc(),
            status: "running",
            field: null,
        };
    if (((!c.damage || !c.damage.car || c.damage.car.v !== 1) &&
        (c.damage = __ctx.E2()),
        t)) {
        let { course: m, condition: d } = h[c.index];
        !e.tyres[m] && c.tyre !== __ctx.defaultTyreForCondition(m, d) && (e.tyres[m] = c.tyre);
    }
    let f = e.mode === "weekend" ? __ctx.t2(e.seed) : {}, u = {
        options: e,
        stages: h,
        state: c,
        mode: e.mode,
        player: i,
        get index() {
            return c.index;
        },
        get stage() {
            return h[c.index];
        },
        get last() {
            return c.index === h.length - 1;
        },
        crew: (m) => __ctx.i2(m, i),
    }, p = (m) => {
        let d = u.crew(m.id);
        return {
            ...m,
            num: d.num,
            driver: d.driver,
            co: d.co,
            nat: d.nat,
            coNat: d.coNat,
            car: d.car,
            carName: __ctx.n2(d.car),
            player: m.id === __ctx.ys,
        };
    }, g = (m) => {
        let d = new Set();
        for (let v = 0; v < m; v++)
            for (let x of c.results[v] || [])
                x.id !== __ctx.ys && x.status !== "done" && d.add(x.id);
        return [...d];
    };
    return ((u.field = () => {
        if (!c.field || c.field.no !== h[c.index].no) {
            let m = h[c.index];
            c.field = {
                no: m.no,
                rows: __ctx.e2({
                    course: m.course,
                    condition: m.condition,
                    seed: e.seed,
                    stageNo: e.mode === "weekend" ? m.no : (__ctx.hashStringSeed(m.key) % 97) + 100,
                    level: e.level,
                    playerCar: e.car,
                    carBalance: e.carBalance,
                    form: f,
                    out: g(c.index),
                    refTime: (d) => o({
                        car: d,
                        course: m.course,
                        reverse: m.reverse,
                        condition: m.condition,
                        key: m.key,
                        length: m.length,
                    }),
                    splitFractions: n(m).splitFractions,
                }),
            };
        }
        return c.field.rows;
    }),
        (u.targets = () => {
            let m = __ctx.sortStageResults(u.field().filter((x) => x.time != null)), d = m[0], v = (x) => m[Math.min(x, m.length) - 1] && m[Math.min(x, m.length) - 1].time;
            return {
                id: d.id,
                name: u.crew(d.id).driver,
                time: d.time,
                splits: d.splits,
                podium: v(3),
                ten: v(10),
            };
        }),
        (u.startOrder = () => {
            let m = g(c.index), d;
            return (c.index
                ? (d = u
                    .overall()
                    .filter((v) => v.time != null)
                    .map((v) => v.id)
                    .reverse())
                : (d = [...__ctx.RIVAL_DRIVERS.map((v) => v.id), __ctx.ys]),
                d
                    .filter((v) => !m.includes(v))
                    .map((v, x) => ({
                    ...p({ id: v }),
                    order: x + 1,
                    start: h[c.index].clock * 60 + x * __ctx._2,
                })));
        }),
        (u.boardAt = (m, d) => {
            let v = u.field()[0].splits.length, x = (y) => (m >= v ? y.time : y.splits[m]), b = u
                .field()
                .filter((y) => y.status !== "out")
                .map((y) => ({
                id: y.id,
                time: x(y),
                status: x(y) == null ? "retired" : "done",
            }));
            if (d) {
                let y = m >= v ? d.time : d.splits[m];
                y != null && b.push({ id: __ctx.ys, time: y, status: "done" });
            }
            return __ctx.sortStageResults(b).map(p);
        }),
        (u.liveBoard = (m, d) => {
            let v = u.field(), x = u.startOrder(), b = v[0].splits.length, y = x.map((_) => {
                let T = _.id === __ctx.ys
                    ? {
                        splits: d ? d.splits : [],
                        time: d ? d.time : null,
                        status: "done",
                    }
                    : v.find((R) => R.id === _.id), E = m - (_.order - 1) * __ctx._2, k = [...T.splits];
                for (; k.length < b;)
                    k.push(null);
                k.push(T.time);
                let z = -1;
                k.forEach((R, I) => {
                    R != null && R <= E && (z = I);
                });
                let D = T.status === "retired" && (z >= 0 ? E > k[z] + 90 : E > 120);
                return {
                    ..._,
                    state: E < 0
                        ? "waiting"
                        : z === b
                            ? "done"
                            : D
                                ? "retired"
                                : "running",
                    split: z,
                    at: z >= 0 ? k[z] : null,
                    time: z === b ? k[b] : null,
                };
            }), w = Array.from({ length: b + 1 }, (_, T) => Math.min(...y.map((E) => {
                if (E.split < T)
                    return 1 / 0;
                let k = E.id === __ctx.ys ? d : v.find((D) => D.id === E.id);
                return (T === b ? k.time : k.splits[T]) ?? 1 / 0;
            }))), S = __ctx.sortStageResults(y.filter((_) => _.state === "done")), M = y
                .filter((_) => _.state !== "done")
                .sort((_, T) => T.split - _.split || _.order - T.order)
                .map((_) => ({
                ..._,
                pos: null,
                gap: _.split >= 0 ? __ctx.rs(_.at - w[_.split]) : null,
            }));
            return [...S, ...M];
        }),
        (u.finishStage = (m) => {
            let d = c.index;
            if (c.results[d])
                return u.stageResult(d);
            let v = u.field().map((x) => ({ ...x }));
            return (v.push({
                id: __ctx.ys,
                status: m.status === "done" ? "done" : "retired",
                time: m.time ?? null,
                clock: m.clock ?? null,
                splits: m.splits || [],
                penalty: m.penalty || 0,
                penalties: m.penalties || [],
                reason: m.reason || null,
                incidents: [],
                topSpeed: m.topSpeed,
                avgSpeed: m.avgSpeed,
            }),
                (c.results[d] = v),
                (c.damage = { car: m.car || null, fixed: [] }),
                m.status !== "done" && (c.status = "stopped"),
                u.stageResult(d));
        }),
        (u.stageResult = (m = c.index) => {
            let d = __ctx.sortStageResults((c.results[m] || []).filter((w) => w.status !== "out")).map(p), v = d.find((w) => w.player), x = __ctx.COURSES[h[m].course].splitsAt.length, b = Math.max(x, ...d.map((w) => w.splits.length)), y = Array.from({ length: b + 1 }, (w, S) => {
                let M = (R) => (S === b ? R.time : R.splits[S]), _ = (R) => {
                    let I = M(R), C = S ? R.splits[S - 1] : 0;
                    return I == null || C == null ? null : __ctx.rs(I - C);
                }, T = __ctx.sortStageResults(d.map((R) => ({ id: R.id, t: M(R) })), "t")[0], E = __ctx.sortStageResults(d.map((R) => ({ id: R.id, t: _(R) })), "t")[0], k = v && M(v) != null ? M(v) : null, z = d
                    .filter((R) => !R.player)
                    .map(M)
                    .filter((R) => R != null), D = Math.min(...z);
                return {
                    index: S,
                    finish: S === b,
                    time: k,
                    sector: v ? _(v) : null,
                    best: T.t,
                    bestBy: u.crew(T.id).driver,
                    diff: k == null ? null : __ctx.rs(k - D),
                    pos: k == null ? null : 1 + z.filter((R) => R < k).length,
                    fastestSector: !!v && E.t != null && E.id === __ctx.ys,
                };
            });
            return {
                stage: h[m],
                rows: d,
                me: v,
                splits: y,
                count: b,
                canRejoin: c.status === "stopped" && e.mode === "weekend" && m < h.length - 1,
            };
        }),
        (u.overall = (m = c.results.length - 1) => {
            let d = [...__ctx.RIVAL_DRIVERS.map((w) => w.id), __ctx.ys], v = Object.fromEntries(d.map((w, S) => [w, S])), x = (w) => __ctx.sortStageResults(d.map((S) => {
                let M = 0, _ = 0, T = null, E = [];
                for (let k = 0; k <= w; k++) {
                    let z = (c.results[k] || []).find((R) => R.id === S), D = z && z.time != null ? z.time : null;
                    (D == null &&
                        !T &&
                        (T = {
                            stage: h[k].label,
                            reason: (z &&
                                (z.reason ||
                                    (z.incidents.find((R) => R.type === "retire") || {})
                                        .text)) ||
                                "Retired",
                        }),
                        E.push(D),
                        D != null && (M += D),
                        S === __ctx.ys &&
                            k < w &&
                            c.service[k] &&
                            (_ += c.service[k].penalty));
                }
                return {
                    id: S,
                    order: v[S],
                    time: T ? null : __ctx.rs(M + _),
                    servicePenalty: _,
                    times: E,
                    stopped: T,
                };
            }));
            if (m < 0)
                return x(-1).map((w) => p({ ...w, time: 0, pos: null }));
            let b = x(m), y = m > 0 ? x(m - 1) : null;
            return b.map((w) => {
                let S = y && y.find((M) => M.id === w.id);
                return p({ ...w, moved: S && S.pos && w.pos ? S.pos - w.pos : 0 });
            });
        }),
        (u.rejoin = () => {
            if (c.status !== "stopped")
                return !1;
            let m = c.results[c.index], d = m.find((y) => y.id === __ctx.ys), v = Math.min(...m.filter((y) => y.time != null).map((y) => y.time));
            Object.assign(d, {
                time: __ctx.rs(__ctx._o(v) + __ctx.q_),
                status: "done",
                rejoined: !0,
                splits: [],
            });
            let { car: x, fixed: b } = c.damage;
            return (x &&
                (c.damage = {
                    car: x,
                    fixed: [
                        ...b,
                        ...__ctx.I0(c.damage, { rwd: r })
                            .filter((y) => y.stops)
                            .map((y) => y.id),
                    ],
                }),
                (c.status = "running"),
                !0);
        }),
        (u.service = () => {
            if (e.mode !== "weekend" ||
                u.last ||
                c.status !== "running" ||
                !c.results[c.index])
                return null;
            let m = h[c.index + 1], d = __ctx.I0(c.damage, { night: m.condition === "night", rwd: r });
            return {
                after: h[c.index],
                next: m,
                items: d,
                budget: __ctx.gr.budget,
                suggested: __ctx.u2(d),
                tyre: __ctx.Ao(e.tyres, m.course, m.condition),
                setup: { ...c.setup },
            };
        }),
        (u.leaveService = ({ repairs: m = [], tyre: d, setup: v } = {}) => {
            let x = u.service();
            if (!x)
                return !1;
            let b = __ctx.Zc(x.items, m);
            return b.allowed
                ? ((c.service[c.index] = {
                    penalty: b.penalty,
                    used: b.used,
                    repaired: m.slice(),
                }),
                    (c.damage = {
                        car: c.damage.car,
                        fixed: [...c.damage.fixed, ...m],
                    }),
                    (c.tyre = d || x.tyre),
                    v && (c.setup = { ...v }),
                    c.index++,
                    (c.field = null),
                    !0)
                : !1;
        }),
        (u.final = () => {
            let m = u.overall(), d = h.findIndex((w) => w.power), v = {};
            m.forEach((w) => {
                w.pos && (v[w.id] = __ctx.Qv[w.pos - 1] || 0);
            });
            let x = [];
            if (d >= 0 && c.results[d]) {
                x = u
                    .stageResult(d)
                    .rows.filter((w) => w.pos && w.pos <= __ctx.T0.length)
                    .map((w) => ({ ...w, points: __ctx.T0[w.pos - 1] }));
                for (let w of x)
                    v[w.id] = (v[w.id] || 0) + w.points;
            }
            let b = m.map((w) => ({ ...w, points: v[w.id] || 0 })), y = {};
            return (c.results.forEach((w, S) => {
                let M = u.stageResult(S).rows[0];
                M && M.pos && (y[M.id] = (y[M.id] || 0) + 1);
            }),
                {
                    rows: b.map((w) => ({ ...w, stageWins: y[w.id] || 0 })),
                    podium: b.slice(0, 3),
                    power: x,
                    me: b.find((w) => w.player),
                });
        }),
        (u.done = () => c.results.length === h.length || c.status === "stopped"),
        (u.toJSON = () => ({
            v: 1,
            options: {
                mode: e.mode,
                car: e.car,
                level: e.level,
                seed: e.seed,
                carBalance: e.carBalance,
                driver: e.driver,
                course: e.course,
                reverse: e.reverse,
                condition: e.condition,
            },
            state: c,
        })),
        u);
}
__ctx.createRallyWeekend = createRallyWeekend;
function T2(s, t = {}) {
    try {
        return !s || s.v !== 1 || !s.state
            ? null
            : createRallyWeekend({ ...s.options, ...t }, { state: s.state });
    }
    catch {
        return null;
    }
}
var G_ = 3.5, X_ = 12, j_ = [];
function createFlowController(s, t = __ctx.createGameStore()) {
    let e = null, i = null, n = null, r = null, o = null, a = null, l = null, h = null, c = null, f = 0, u = 0, p = 0, g = !1, m = "menu", d = "results", v = 0, x = {
        car: "halden",
        livery: {},
        level: "national",
        single: { course: "forest", reverse: !1, condition: "evening" },
        ...t.read("choice", {}),
    };
    if (!x.tyres) {
        let W = x.single.tyre;
        ((x.tyres = {}),
            delete x.single.tyre,
            W && W !== "gravelMedium" && W !== "snowStud" && __ctx.Jc(x.tyres, W));
    }
    let b = () => t.write("choice", x), y = (W, ...Y) => (s[W] ? s[W](...Y) : void 0), w = () => e.settings, S = { refTime: s.refTime, stageInfo: s.stageInfo, tyres: x.tyres }, M = () => ({ driver: w().driver || "You", num: w().num }), _ = (W) => y("liveries", W) || [], T = (W) => x.livery[W] || (_(W)[0] || {}).id, E = () => {
        let W = {};
        if (s.map)
            for (let Y of Object.keys(__ctx.COURSES))
                for (let j of [!1, !0])
                    W[Y + (j ? "-rev" : "")] = s.map(Y, j);
        return W;
    }, k = () => T2(t.weekend(), S), z = (W) => !W.done() || W.stageResult().canRejoin, D = (W, Y, j) => {
        (y("scene", W, {
            car: x.car,
            livery: T(x.car),
            stage: o,
            rally: i,
            ...j,
        }),
            e.show(W, Y));
    }, R = () => Object.fromEntries((s.cars || []).map((W) => [
        W.id,
        W.about || (W.stats && W.stats.blurb) || "",
    ])), I = {
        title: () => D("title"),
        menu() {
            let W = k();
            D("menu", {
                car: x.car,
                weekend: W && z(W)
                    ? {
                        label: W.stage.label,
                        title: W.stage.title,
                        pos: (W.overall().find((Y) => Y.player) || {}).pos,
                    }
                    : null,
            });
        },
        garage: () => D("garage", {
            car: x.car,
            cars: s.cars,
            liveries: _(x.car),
            livery: T(x.car),
            num: w().num,
        }),
        select: () => D("select", {
            ...x.single,
            tyre: __ctx.Ao(x.tyres, x.single.course, x.single.condition),
            tyres: x.tyres,
            car: x.car,
            level: x.level,
            maps: E(),
            carAbout: R(),
            record: (W, Y) => t.record(W, Y),
        }),
        weekend() {
            let W = k(), Y = W || createRallyWeekend({ mode: "weekend", car: x.car, level: x.level, ...S });
            D("weekend", {
                maps: E(),
                car: Y.options.car,
                level: Y.options.level,
                running: W ? W.stage.label : null,
                stages: Y.stages.map((j, Z) => ({
                    ...j,
                    pos: Y.state.results[Z] ? Y.stageResult(Z).me.pos : null,
                    next: Z === Y.index,
                })),
            });
        },
        settings: () => e.show("settings", { tab: 0 }),
        controls: () => e.show("controls"),
        briefing() {
            let W = i.stage, Y = i.startOrder().find((Z) => Z.player), j = t.record(W.key, i.options.car);
            D("briefing", {
                stage: W,
                weekend: i.mode === "weekend" ? i.stages.length : 0,
                map: s.map && s.map(W.course, W.reverse),
                targets: i.targets(),
                tyre: i.state.tyre,
                start: { time: Y.start, order: Y.order },
                best: j && j.time,
            });
        },
        results: () => D("results", {
            result: a.result,
            record: a.record,
            weekend: i.mode === "weekend",
            units: w().units,
            next: i.mode === "weekend" ? "Overall standings" : "Another stage",
            canReplay: !!y("replayInfo"),
        }),
        standings() {
            let W = i.done();
            D("standings", {
                rows: W ? i.final().rows : i.overall(),
                stages: i.state.results.length,
                total: i.stages.length,
                final: W,
                next: W ? "Podium" : "To service",
            });
        },
        service() {
            let W = i.service();
            D("service", { service: W, repairs: W.suggested, tyre: W.tyre, setup: W.setup }, { damage: i.state.damage });
        },
        podium: () => D("podium", { final: i.final() }),
        pause() {
            (y("pause", !0),
                e.show("pause", {
                    parked: g,
                    canReplay: !!y("replayInfo"),
                    rejoin: i.mode === "weekend" && !i.last,
                    label: i.mode === "weekend" ? i.stage.label : "",
                    title: i.stage.title,
                    weekend: i.mode === "weekend",
                    clock: n && n.phase === "running" ? n.clock : null,
                    penalty: n ? n.penalty : 0,
                    splits: n ? n.splits : [],
                }));
        },
        replay() {
            let W = y("replayInfo") || {
                duration: 1,
                splits: [],
                cameras: ["Trackside"],
            };
            D("replay", { t: 0, playing: !0, speed: 1, camera: 0, ...W });
        },
    }, C = (W) => I[W](), A = () => {
        i && i.mode === "weekend" && t.saveWeekend(i.toJSON());
    };
    async function L() {
        let W = i.stage, Y = i.state;
        ((o = {
            ...W,
            car: i.options.car,
            livery: T(i.options.car),
            tyre: Y.tyre,
            setup: Y.setup,
            damage: Y.damage,
        }),
            y("scene", "loading", { stage: o }),
            e.show("loading", {
                title: W.title,
                label: i.mode === "weekend" ? W.label : "",
                conditionName: W.conditionName,
                car: o.car,
                map: s.map && s.map(W.course, W.reverse),
                progress: 0,
            }),
            (r = await s.load(o, (j, Z) => e.progress(j, Z))),
            C("briefing"));
    }
    function O() {
        let W = i.targets(), Y = t.record(i.stage.key, o.car), j = w().compare === "best" && Y, Z = j ? { name: "Your best", ...Y } : W;
        ((n = __ctx.createStageRunController({
            stage: r,
            targets: Z,
            best: Y,
            field: i.field(),
            rules: s.rules,
        })),
            (f = 0),
            (v = 0),
            (u = p = 0),
            (g = !1),
            (l = __ctx.eh(r, Z)),
            (h = __ctx.B0(r, W)),
            (c = null));
        let $ = t.ghost(i.stage.key, o.car);
        ($ && (c = $),
            y("place", r, o, n),
            y("scene", "drive", { stage: o }),
            e.show("hud", {
                stage: {
                    label: i.mode === "weekend" ? i.stage.label : "",
                    title: i.stage.title,
                    startS: r.startS,
                    finishS: r.finishS,
                    splits: Array.from(r.splits),
                    redline: s.redline ? s.redline(o.car) : 7500,
                    vsName: Z.name,
                },
            }));
    }
    function N() {
        let W = n.result, Y = y("carState"), j = i.finishStage({ ...W, car: Y ? Y.car : null }), Z = t.record(i.stage.key, o.car), $ = Z ? { time: Z.time } : null;
        if (W.status === "done") {
            let Q = t.submit(i.stage.key, o.car, {
                time: W.time,
                splits: W.splits,
                tyre: o.tyre,
                date: Date.now(),
            });
            (($ = { ...Q, time: Z ? Z.time : W.time }),
                Q.pb && y("saveGhost", i.stage.key, o.car, W.time, t));
        }
        ((a = { result: j, record: $ }), A(), (n = null), C("results"));
    }
    let H = {
        start: () => C("menu"),
        open(W) {
            ((m = e.screen === "pause" ? "pause" : "menu"), C(W.to));
        },
        back() {
            let W = e.screen;
            if (W === "briefing")
                return ((i = null), y("leave"), C("menu"));
            let Y = m;
            ((m = "menu"), C(W === "settings" || W === "controls" ? Y : "menu"));
        },
        change(W) {
            if (W.screen === "garage")
                (W.field === "car"
                    ? ((x.car = W.value),
                        (W.data.liveries = _(x.car)),
                        (W.data.livery = T(x.car)))
                    : W.field === "livery" && (x.livery[x.car] = W.value),
                    y("scene", "garage", { car: x.car, livery: T(x.car) }));
            else if (W.screen === "select") {
                let { course: Y, reverse: j, condition: Z, car: $, level: Q, } = W.data;
                (Object.assign(x, {
                    car: $,
                    level: Q,
                    single: { course: Y, reverse: j, condition: Z },
                }),
                    W.field === "tyre" && __ctx.Jc(x.tyres, W.value));
            }
            else
                W.screen === "weekend"
                    ? ((x.car = W.data.car), (x.level = W.data.level))
                    : W.screen === "briefing"
                        ? ((i.state.tyre = o.tyre = W.value),
                            __ctx.Jc(x.tyres, W.value),
                            A(),
                            y("fit", { tyre: W.value }))
                        : W.screen === "service" &&
                            (W.field === "tyre"
                                ? __ctx.Jc(x.tyres, W.value)
                                : W.field === "setup" && ((i.state.setup = W.value), A()),
                                y("serviceChange", W.field, W.value));
            b();
        },
        drive(W) {
            ((i = createRallyWeekend({
                mode: "single",
                course: W.course,
                reverse: W.reverse,
                condition: W.condition,
                car: W.car,
                level: W.level,
                seed: Math.floor(Math.random() * 1e9),
                driver: M(),
                ...S,
            })),
                W.tyre && (i.state.tyre = W.tyre),
                L());
        },
        "weekend-start"(W) {
            ((i = createRallyWeekend({
                mode: "weekend",
                car: W.car,
                level: W.level,
                seed: Math.floor(Math.random() * 1e9),
                driver: M(),
                ...S,
            })),
                A(),
                L());
        },
        "weekend-continue"() {
            if (((i = k()), !i))
                return C("weekend");
            (b(),
                i.state.results[i.index]
                    ? ((a = { result: i.stageResult(), record: null }),
                        C(a.result.canRejoin
                            ? "results"
                            : i.done()
                                ? "podium"
                                : "service"))
                    : L());
        },
        "weekend-drop": () => t.dropWeekend(),
        go(W) {
            ((i.state.tyre = o.tyre = W.tyre), O());
        },
        resume() {
            (e.show("hud"), y("pause", !1));
        },
        restart() {
            (y("pause", !1), O());
        },
        leave() {
            y("pause", !1);
            let W = y("carState");
            i.mode === "weekend" || (W && W.car)
                ? (n.retire(g
                    ? "The car would not drive any more"
                    : "Stopped by the driver"),
                    N())
                : ((n = null), y("leave"), C("select"));
        },
        next() {
            let W = e.screen, Y = i.mode === "weekend";
            if (W === "results")
                return Y
                    ? i.state.status === "stopped"
                        ? (t.dropWeekend(), C("podium"))
                        : C("standings")
                    : C("select");
            if (W === "standings") {
                if (i.done())
                    return (t.dropWeekend(), C("podium"));
                C("service");
            }
        },
        rejoin() {
            (i.rejoin(), A(), C("standings"));
        },
        again() {
            ((i = createRallyWeekend(i.options)), (i.state.tyre = o.tyre), L());
        },
        "leave-service"(W) {
            i.leaveService(W) && (A(), L());
        },
        save() {
            (A(), C("menu"));
        },
        menu() {
            (i && i.done() && i.mode === "weekend" && t.dropWeekend(),
                (i = null),
                y("leave"),
                C("menu"));
        },
        standings: () => C("standings"),
        replay(W) {
            if (!W.op)
                return ((d = e.screen), C("replay"));
            if (W.op === "exit")
                return (y("replay", "exit"), C(d));
            if (W.op === "photo")
                return (y("replay", "play", !1),
                    (d = "replay:" + d),
                    e.show("photo", {}));
            y("replay", W.op, W.value);
        },
        photo(W) {
            if (!W.op)
                return ((d = "pause"), y("photo", "enter"), e.show("photo", {}));
            (y("photo", W.op, W.value),
                W.op === "exit" &&
                    (d.startsWith("replay:")
                        ? ((d = d.slice(7)), C("replay"))
                        : C("pause")));
        },
        command(W) {
            if (W.name === "pause")
                n && C("pause");
            else if (W.name === "photo")
                n &&
                    (y("pause", !0),
                        (d = "pause"),
                        y("photo", "enter"),
                        e.show("photo", {}));
            else if (W.name === "reset") {
                let Y = n && q && n.reset(q);
                Y && (y("reset", Y), (v = 0));
            }
            else
                y("command", W.name);
        },
        setting(W) {
            (t.saveSettings(W.settings),
                i &&
                    (W.key === "driver" || W.key === "num") &&
                    Object.assign(i.player, M()),
                y("setting", W.key, W.value, W.settings));
        },
        sound: (W) => y("sound", W.name),
        hidden: (W) => y("hidden", W.value),
    }, q = null, K = {
        store: t,
        get rally() {
            return i;
        },
        get run() {
            return n;
        },
        get stage() {
            return r;
        },
        me: x,
        go: C,
        attach(W) {
            return ((e = W), K);
        },
        handle: (W) => H[W.type] && H[W.type](W),
        notes(W, Y = 2) {
            let j = r.notes || [];
            for (v && j[v - 1] && j[v - 1].s > W + 40 && (v = 0); v < j.length && j[v].s < W - 4;)
                v++;
            let Z = [];
            for (let $ = v; $ < j.length && Z.length < Y; $++)
                Z.push({ id: $, tokens: j[$].tokens, dist: j[$].s - W });
            return Z;
        },
        drive(W, Y) {
            if (!n)
                return null;
            ((q = Y), n.update(W, Y));
            for (let Q of n.drain())
                (e.event(Q), y("event", Q, n));
            let j = n.phase === "running", Z = w();
            ((u =
                j && Y.status && Y.speed < 1.5 && __ctx.Au(Y.status, Y.rwd, j_).length
                    ? u + W
                    : 0),
                u > G_ !== g && ((g = !g), g && y("event", { type: "parked" }, n)));
            let $ = Y.status;
            return ((p =
                j &&
                    $ &&
                    Y.speed < 1.5 &&
                    (($.h && $.h.steering > 0.9) ||
                        ($.lost && $.lost.indexOf(1) >= 0))
                    ? p + W
                    : 0),
                e.hud({
                    ...Y,
                    phase: n.phase,
                    clock: n.phase === "finished" || n.phase === "done"
                        ? n.finishClock
                        : n.clock,
                    countdown: n.countdown,
                    penalty: n.penalty,
                    gap: j ? n.liveGap(l) : n.finish ? n.finish.diff : null,
                    rivalS: j ? h(n.clock) : null,
                    wrongWay: n.wrongWay,
                    stuck: n.stuck && !g,
                    parked: g || p > X_,
                    inBox: n.inBox,
                    overshoot: n.overshoot,
                    notes: Z.notes ? Y.notes || K.notes(Y.s) : [],
                    subtitle: (Z.subtitles && Y.subtitle) || Y.remark || "",
                }),
                (n.phase === "done" || n.phase === "retired") &&
                    ((f += W), f > (n.phase === "done" ? 1.2 : 3) && N()),
                n);
        },
        name: (W) => __ctx.CAR_NAMES[W],
        stageKey: __ctx.As,
    };
    return K;
}
__ctx.createFlowController = createFlowController;
__ctx.A2 = (s) => s.replace(/(<(?!text\b)[a-z][^<>]*? style=")([^"]*)"/g, (t, e, i) => e +
    i.replace(/(-?\d*\.?\d+)px/g, (n, r) => +r == 0 ? "0" : `calc(var(--u)*${+r})`) +
    '"');
}
