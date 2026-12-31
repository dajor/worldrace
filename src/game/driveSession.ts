// @ts-nocheck
export function init(__ctx: any): void {
function createStageRunController({ stage: s, targets: t = null, best: e = null, field: i = [], rules: n = {}, }) {
    let r = { ...__ctx.S2, ...n }, o = [...s.splits, s.finishS], a = (A) => {
        let L = s.hw;
        return L == null
            ? 2.6
            : typeof L == "number"
                ? L
                : L[Math.max(0, Math.min(L.length - 1, Math.round(A)))];
    }, l = (A, L) => {
        let O = s.k;
        if (!O)
            return 0;
        if (L < A)
            return -l(L, A);
        let N = (q) => O[Math.max(0, Math.min(O.length - 1, q))], H = 0;
        for (let q = Math.round(A); q <= Math.round(L); q++)
            H += N(q) * Math.max(0, Math.min(L, q + 0.5) - Math.max(A, q - 0.5));
        return H;
    }, h = Float32Array.from(s.k || [], (A) => Math.min(r.paceTop, Math.sqrt(r.paceSide / Math.max(1e-6, Math.abs(A)))));
    for (let A = h.length - 2; A >= 0; A--)
        h[A] = Math.min(h[A], Math.sqrt(h[A + 1] ** 2 + 2 * r.paceBrake));
    for (let A = 1; A < h.length; A++)
        h[A] = Math.min(h[A], Math.sqrt(h[A - 1] ** 2 + 2 * r.paceGas));
    let c = {
        phase: "arrive",
        clock: 0,
        countdown: r.countdown,
        lamp: 0,
        penalties: [],
        penalty: 0,
        splits: [],
        nextLine: 0,
        progress: 0,
        maxS: 0,
        stuck: !1,
        wrongWay: !1,
        offRoad: !1,
        cutting: !1,
        topSpeed: 0,
        distance: 0,
        resets: 0,
        events: [],
        result: null,
        rules: r,
        startSpot: s.startS - r.nose - 1,
        inBox: !1,
        overshoot: !1,
    }, f = null, u = 0, p = 0, g = !1, m = 0, d = 0, v = 0, x = 0, b = 0, y = 0, w = null, S = 0, M = 99, _ = 0, T = 0, E = (A, L) => c.events.push({ type: A, t: c.clock, ...L }), k = (A, L, O) => {
        let N = { type: A, sec: L, s: Math.round(O), at: __ctx._o(c.clock) };
        (c.penalties.push(N),
            (c.penalty += L),
            E("penalty", { kind: A, sec: L, s: O }));
    };
    function z(A) {
        (m > r.cutSaves &&
            (d
                ? k("shortcut", Math.min(120, 5 * Math.ceil((5 + d / r.jumpPace) / 5)), A)
                : k("cut", r.cutPenalty, A),
                (m = 0)),
            (d = 0));
    }
    function D(A) {
        c.phase === "retired" ||
            c.phase === "done" ||
            c.phase === "finished" ||
            ((c.phase = "retired"),
                (c.result = R("retired", A)),
                E("retired", { reason: A }));
    }
    function R(A, L) {
        let O = A === "done" ? __ctx._o(c.finishClock) : null;
        return {
            status: A,
            reason: L || null,
            clock: O,
            penalty: c.penalty,
            penalties: c.penalties.slice(),
            time: O == null ? null : __ctx.rs(O + c.penalty),
            splits: c.splits.map((N) => N.time),
            missed: c.splits.filter((N) => N.missed).map((N) => N.index),
            topSpeed: c.topSpeed,
            distance: c.distance,
            avgSpeed: c.clock > 0 ? (Math.min(c.maxS, s.finishS) - s.startS) / c.clock : 0,
            resets: c.resets,
        };
    }
    function I(A, L, O) {
        let N = A === o.length - 1;
        ((c.nextLine = A + 1),
            O && k(N ? "missed-finish" : "missed-control", r.missedControl, o[A]));
        let H = __ctx.rs(__ctx._o(L) + c.penalty), q = (Z, $) => Z && (N ? Z.time : Z.splits && Z.splits[$]), K = q(t, A), W = q(e, A), Y = i.filter((Z) => {
            let $ = N ? Z.time : Z.splits[A];
            return $ != null && $ < H;
        }).length, j = {
            index: A,
            finish: N,
            time: H,
            missed: !!O,
            diff: K != null ? __ctx.rs(H - K) : null,
            versus: (t && t.name) || null,
            diffBest: W != null ? __ctx.rs(H - W) : null,
            pos: i.length ? Y + 1 : null,
        };
        N
            ? ((c.finishClock = L),
                (c.phase = "finished"),
                (_ = 0),
                (c.finish = j),
                (c.result = R("done")),
                E("finish", j))
            : (c.splits.push(j), E("split", j));
    }
    c.update = (A, L) => {
        if (c.phase === "done" || c.phase === "retired" || A <= 0)
            return c;
        let O = L.s + r.nose;
        f == null && ((f = L.s), (c.maxS = L.s));
        let N = L.s - f, H = L.vs != null ? L.vs : N / A;
        if (((M += A),
            (c.topSpeed = Math.max(c.topSpeed, L.speed)),
            c.phase === "arrive")) {
            let lt = O <= s.startS + 0.2 && O >= s.startS - r.startBox;
            return ((c.inBox = lt),
                (p = lt && L.speed < 0.35 ? p + A : 0),
                O > s.startS + 0.2 ? (c.overshoot = !0) : (c.overshoot = !1),
                p >= r.settle && c.begin(),
                (f = L.s),
                c);
        }
        if (c.phase === "countdown") {
            let lt = Math.ceil(c.countdown);
            c.countdown -= A;
            let et = Math.ceil(c.countdown);
            return (!g &&
                O > s.startS + 0.35 &&
                ((g = !0), k("false-start", r.falseStart, L.s)),
                et < lt && et > 0 && E("count", { n: et }),
                c.countdown <= 0 &&
                    ((c.phase = "running"),
                        (c.clock = -c.countdown),
                        (c.countdown = 0),
                        (c.maxS = L.s),
                        E("go", {})),
                (f = L.s),
                c);
        }
        let q = c.clock;
        if (((c.clock += A), c.phase === "finished"))
            return ((_ += A),
                (L.speed < 0.5 || _ > r.stopZone) &&
                    ((c.phase = "done"), E("stop", {})),
                (f = L.s),
                c);
        let K = a(L.s), W = Math.abs(L.d) - K;
        ((c.offRoad = W > r.offRoadMargin),
            (c.distance += Math.min(L.speed * A, 5)));
        let Y = W > r.cutMargin, j = H < 0 ? 0 : L.speed;
        Y || (v = Math.max(L.speed, v - r.paceFades * A));
        let Z = Math.min(v, h.length
            ? h[Math.max(0, Math.min(h.length - 1, Math.round(L.s)))]
            : r.paceTop);
        (Y &&
            Math.abs(N) < r.jumpLength &&
            (m += (Math.sign(L.d) * W * l(f, L.s)) / Math.max(L.speed, r.cutPace)),
            j < Z && (m -= (1 - j / Z) * A));
        let $ = Math.max(6, L.speed * A * 3 + 4);
        if ((w == null && N > $ && ((w = f), (S = 0)), w != null)) {
            let lt = L.s - w;
            if (lt < r.jumpLength)
                w = null;
            else if (W < 1 && ((S += A), S > r.jumpHold)) {
                for (d += lt, m += lt / r.jumpPace, w = null, j >= Z && z(L.s); c.nextLine < o.length &&
                    o[c.nextLine] < L.s &&
                    c.phase === "running";)
                    (c.nextLine === o.length - 1 && z(L.s), I(c.nextLine, c.clock, !0));
                c.maxS = Math.max(c.maxS, L.s);
            }
        }
        else {
            for (; c.phase === "running" &&
                c.nextLine < o.length &&
                L.s >= o[c.nextLine];) {
                let lt = o[c.nextLine], et = N > 1e-6 ? Math.max(0, Math.min(1, (lt - f) / N)) : 1;
                (c.nextLine === o.length - 1 && !Y && z(L.s),
                    I(c.nextLine, q + A * et, W > r.controlMargin));
            }
            c.maxS = Math.max(c.maxS, L.s);
        }
        if (((c.progress = Math.max(0, Math.min(1, (c.maxS - s.startS) / (s.finishS - s.startS)))),
            c.phase !== "running"))
            return ((f = L.s), c);
        (!Y &&
            w == null &&
            (j >= Z && z(L.s),
                m <= r.cutSaves &&
                    ((m = Math.max(0, m - (r.cutSaves / r.cutFades) * A)), (d = 0))),
            (c.cutting = m + (w == null ? 0 : (L.s - w) / r.jumpPace) > r.cutSaves),
            (y = L.speed < r.stuckSpeed ? y + A : 0),
            (b = L.up != null && L.up < 0.25 && L.speed < 3 ? b + A : 0));
        let Q = y > r.stuckAfter || b > r.rolledAfter || (c.offRoad && C(L, A));
        (Q !== c.stuck && ((c.stuck = Q), E(Q ? "stuck" : "unstuck", {})),
            (x = H < r.wrongWaySpeed ? x + A : H > 0.5 || L.speed < 0.5 ? 0 : x));
        let J = x > r.wrongWayAfter;
        return (J !== c.wrongWay &&
            ((c.wrongWay = J), E(J ? "wrong-way" : "right-way", {})),
            (f = L.s),
            (u = H),
            c);
    };
    function C(A, L) {
        return ((T = A.speed < 2 ? T + L : 0), T > r.stuckAfter * 1.6);
    }
    return ((c.begin = () => {
        c.phase === "arrive" &&
            ((c.phase = "countdown"),
                (c.countdown = r.countdown),
                E("ready", {}),
                E("count", { n: r.countdown }));
    }),
        (c.reset = (A) => {
            if (c.phase === "arrive")
                return ((f = null),
                    (p = 0),
                    (c.overshoot = !1),
                    { s: c.startSpot, d: 0 });
            if (c.phase !== "running" || M < r.resetCooldown)
                return null;
            ((M = 0), c.resets++);
            let L = Math.max(s.startS + 1, Math.min(w ?? A.s, c.maxS) - r.resetBack);
            return ((w = null),
                (f = L),
                (m = d = v = 0),
                (c.cutting = !1),
                (y = 0),
                (b = 0),
                (x = 0),
                (T = 0),
                (c.stuck = c.wrongWay = !1),
                k("reset", r.resetPenalty, L),
                { s: L, d: 0 });
        }),
        (c.retire = (A = "Retired") => D(A)),
        (c.drain = () => c.events.splice(0)),
        (c.liveGap = (A) => {
            let L = A(c.maxS);
            return L == null || c.phase !== "running"
                ? null
                : c.clock + c.penalty - L;
        }),
        c);
}
__ctx.createStageRunController = createStageRunController;
function eh(s, t) {
    let e, i;
    if (t.s && t.t)
        ((e = t.s), (i = t.t));
    else {
        ((e = [s.startS, ...s.splits, s.finishS]),
            (i = [0, ...t.splits, t.time]));
        let r = i
            .map((o, a) => (o != null && isFinite(o) ? a : -1))
            .filter((o) => o >= 0);
        ((e = r.map((o) => e[o])), (i = r.map((o) => i[o])));
    }
    let n = 0;
    return (r) => {
        let o = e.length;
        if (o < 2)
            return null;
        if (r <= e[0])
            return i[0];
        if (r >= e[o - 1])
            return i[o - 1];
        for (e[n] > r && (n = 0); e[n + 1] < r;)
            n++;
        return i[n] + ((i[n + 1] - i[n]) * (r - e[n])) / (e[n + 1] - e[n]);
    };
}
__ctx.eh = eh;
function B0(s, t) {
    let e = t.s || [s.startS, ...s.splits, s.finishS], i = t.t || [0, ...t.splits, t.time], n = 0;
    return (r) => {
        let o = i.length;
        for (; o > 0 && i[o - 1] == null;)
            o--;
        if (o < 2 || r <= i[0])
            return e[0];
        if (r >= i[o - 1])
            return e[o - 1];
        for ((i[n] > r || n >= o - 1) && (n = 0); i[n + 1] < r;)
            n++;
        return e[n] + ((e[n + 1] - e[n]) * (r - i[n])) / (i[n + 1] - i[n]);
    };
}
__ctx.B0 = B0;
var V0 = "scandinavian-flick.", Ro = V0 + "3.", H0 = {
    "2.": ["settings", "crash", "choice", "wheels"],
    "1.": ["settings"],
};
function createGameStore(s) {
    let t = s;
    try {
        if ((t === void 0 && (t = globalThis.localStorage),
            t.setItem(Ro + "try", "1"),
            t.removeItem(Ro + "try"),
            t.getItem(Ro + "moved") == null)) {
            let a = Object.keys(H0).find((l) => H0[l].some((h) => t.getItem(V0 + l + h) != null));
            if (a)
                for (let l of H0[a]) {
                    let h = t.getItem(V0 + a + l);
                    h != null && t.setItem(Ro + l, h);
                }
            t.setItem(Ro + "moved", "1");
        }
    }
    catch {
        t = null;
    }
    let e = new Map(), i = (a, l = null) => {
        try {
            let h = t ? t.getItem(Ro + a) : e.get(a);
            return h == null ? l : JSON.parse(h);
        }
        catch {
            return l;
        }
    }, n = (a, l) => {
        let h = JSON.stringify(l);
        e.set(a, h);
        try {
            return (t && t.setItem(Ro + a, h), !0);
        }
        catch {
            return !1;
        }
    }, r = (a) => {
        e.delete(a);
        try {
            t && t.removeItem(Ro + a);
        }
        catch { }
    }, o = (a, l) => a + "/" + l;
    if (!i("crash")) {
        let a = i("settings");
        (a && n("settings", { ...a, damage: "full" }), n("crash", 1));
    }
    return {
        persistent: !!t,
        read: i,
        write: n,
        remove: r,
        record: (a, l) => i("records", {})[o(a, l)] || null,
        records: () => i("records", {}),
        bestOf(a) {
            let l = null, h = i("records", {});
            for (let c in h)
                c.startsWith(a + "/") &&
                    (!l || h[c].time < l.time) &&
                    (l = { ...h[c], car: c.split("/")[1] });
            return l;
        },
        submit(a, l, { time: h, splits: c, tyre: f = null, date: u = null }) {
            if (h == null)
                return { pb: !1, previous: null, sectors: [] };
            let p = i("records", {}), g = o(a, l), m = p[g] || null, d = [...c, h], v = d.map((w, S) => w == null || (S && d[S - 1] == null)
                ? null
                : Math.round((w - (S ? d[S - 1] : 0)) * 10) / 10), x = v.map((w, S) => {
                let M = m && m.sectors[S];
                return w != null && (M == null || w < M) ? w : (M ?? null);
            }), b = v
                .map((w, S) => w != null && (!m || m.sectors[S] == null || w < m.sectors[S])
                ? S
                : -1)
                .filter((w) => w >= 0), y = !m || h < m.time;
            return ((p[g] = {
                ...(y
                    ? { time: h, splits: c.slice(), tyre: f, date: u }
                    : { time: m.time, splits: m.splits, tyre: m.tyre, date: m.date }),
                sectors: x,
                runs: (m ? m.runs : 0) + 1,
            }),
                n("records", p),
                { pb: y, previous: m ? m.time : null, sectors: b });
        },
        ghost: (a, l) => i("ghosts", {})[o(a, l)] || null,
        ghostData: (a, l) => i("ghost." + o(a, l)),
        saveGhost(a, l, { time: h, hz: c, frames: f, date: u = null, livery: p = null }, g) {
            let m = i("ghosts", {}), d = g != null && n("ghost." + o(a, l), g);
            return ((m[o(a, l)] = {
                time: h,
                hz: c,
                frames: f,
                date: u,
                livery: p,
                stored: d,
            }),
                n("ghosts", m),
                d);
        },
        dropGhost(a, l) {
            let h = i("ghosts", {});
            (delete h[o(a, l)], n("ghosts", h), r("ghost." + o(a, l)));
        },
        settings: () => i("settings", {}),
        saveSettings: (a) => n("settings", a),
        weekend: () => i("weekend"),
        saveWeekend: (a) => n("weekend", a),
        dropWeekend: () => r("weekend"),
        clear() {
            for (let a of ["records", "ghosts", "settings", "weekend"])
                r(a);
        },
    };
}
__ctx.createGameStore = createGameStore;
__ctx._2 = 120;
__ctx.q_ = 300;
__ctx.E2 = () => ({ car: null, fixed: [] });
}
