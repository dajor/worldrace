// @ts-nocheck
export function init(__ctx: any): void {
var qy = Math.PI * 2, Gy = 36, Nd = () => ({
    h: {},
    temp: 88,
    coolant: 1,
    oil: 1,
    goil: 1,
    fuel: 1,
    fluid: 1,
    gasket: 0,
    bearing: 0,
    dead: "",
    stalled: !1,
    noStart: !1,
    stuck: !1,
    misfire: 0,
    lost: [0, 0, 0, 0],
    flat: [0, 0, 0, 0],
    rub: [0, 0, 0, 0],
    shred: [0, 0, 0, 0],
    crush: [0, 0, 0, 0, 0, 0, 0, 0],
});
function Dm(s, t) {
    let e = t.dmg.faults, i = e.K, n = t.dmg.frame.zoneCrush;
    ((s.h = e.h),
        (s.temp = e.temp),
        (s.coolant = e.coolant),
        (s.oil = e.oil),
        (s.goil = e.goil),
        (s.fuel = e.fuel),
        (s.fluid = e.fluid),
        (s.gasket = e.gasket),
        (s.bearing = e.bearing),
        (s.dead = e.dead),
        (s.stalled = e.stallT > 0),
        (s.noStart = s.stalled && e.noStart),
        (s.stuck = !!i.stuck),
        (s.misfire = i.misfire));
    for (let r = 0; r < 4; r++)
        ((s.lost[r] = i.lost[r]),
            (s.flat[r] = i.flat[r]),
            (s.rub[r] = i.rub[r]),
            (s.shred[r] = e.shred[r]));
    for (let r = 0; r < 8; r++)
        s.crush[r] = n[r];
    return s;
}
function Xy(s) {
    let t = Object.create(s), e = new Float64Array(Gy), i = new Float64Array(Gy);
    ((t.v = s),
        (t.pos = new Float64Array(3)),
        (t.quat = new Float64Array(4)),
        (t.quat[3] = 1),
        (t.wheels = s.wheels.map((r) => {
            let o = Object.create(r);
            return ((o.comp = o.spin = o.steer = o.px = o.py = o.pz = 0), o);
        })),
        (t.steer = 0),
        (t.rpm = 0),
        (t.gear = 0),
        (t.boost = 0),
        (t.throttle = 0),
        (t.lights = !1),
        (t.engineOn = !0),
        (t.limiter = t.als = t.braking = t.reversing = !1),
        (t.status = Nd()));
    let n = (r) => {
        ((r[0] = s.pos[0]), (r[1] = s.pos[1]), (r[2] = s.pos[2]));
        for (let o = 0; o < 4; o++)
            r[3 + o] = s.quat[o];
        for (let o = 0; o < 4; o++) {
            let a = s.wheels[o], l = 8 + o * 7;
            ((r[l] = a.comp),
                (r[l + 1] = a.spin),
                (r[l + 2] = a.steer),
                (r[l + 3] = a.px),
                (r[l + 4] = a.py),
                (r[l + 5] = a.pz));
        }
    };
    return ((t.snap = () => {
        (n(i), e.set(i), t.blend(1));
    }),
        (t.take = () => {
            (e.set(i), n(i));
        }),
        (t.blend = (r) => {
            let o = (e[0] - i[0]) ** 2 + (e[2] - i[2]) ** 2 > 9, a = o ? 1 : r, l = 1 - a;
            for (let p = 0; p < 3; p++)
                t.pos[p] = e[p] * l + i[p] * a;
            let h = 0, c = 0;
            for (let p = 3; p < 7; p++)
                h += e[p] * i[p];
            let f = h < 0 ? -1 : 1;
            for (let p = 0; p < 4; p++) {
                let g = e[3 + p] * l + i[3 + p] * a * f;
                ((t.quat[p] = g), (c += g * g));
            }
            c = 1 / Math.sqrt(c || 1);
            for (let p = 0; p < 4; p++)
                t.quat[p] *= c;
            for (let p = 0; p < 4; p++) {
                let g = t.wheels[p], m = 8 + p * 7;
                ((g.comp = e[m] * l + i[m] * a),
                    (g.steer = e[m + 2] * l + i[m + 2] * a));
                let d = i[m + 1] - e[m + 1];
                (d > Math.PI ? (d -= qy) : d < -Math.PI && (d += qy),
                    (g.spin = e[m + 1] + d * a),
                    (g.px = e[m + 3] * l + i[m + 3] * a),
                    (g.py = e[m + 4] * l + i[m + 4] * a),
                    (g.pz = e[m + 5] * l + i[m + 5] * a));
            }
            let u = s.engine;
            return ((t.steer = Math.max(-1, Math.min(1, s.steerWheel / 6))),
                (t.rpm = u.rpm),
                (t.gear = u.gear),
                (t.boost = u.boost),
                (t.throttle = u.throttle),
                (t.limiter = !!u.limiter),
                (t.als = !!u.als),
                (t.engineOn = !s.stalled && (s.damage.engine || 0) < 1),
                (t.braking = s.brake > 0.06),
                (t.reversing = u.gear < 0),
                Dm(t.status, s),
                t);
        }),
        t.snap(),
        t);
}
__ctx.Xy = Xy;
var RA = 1 / 30 + 0.004, kA = 96e6, $s = 8, CA = (s, t, e) => (s < t ? t : s > e ? e : s);
function Od(s, t, e, i = 1) {
    let n = -1, r = t - 1;
    for (; n < r;) {
        let o = (n + r + 1) >> 1;
        s[o * i] <= e ? (n = o) : (r = o - 1);
    }
    return n;
}
var jy = (s, t, e) => {
    let i = Math.max(s, t - RA);
    return t > i ? CA((e - i) / (t - i), 0, 1) : 1;
};
function Yy() {
    let s = null, t = null, e = null, i = [], n = [], r = 0, o = [], a = new Map(), l = [], h = [], c = [], f = Nd(), u = 0, p = new Float64Array(4), g = { n: 0 };
    function m() {
        ((s = t = e = null),
            (i = []),
            (n = []),
            (r = 0),
            (o = []),
            (a = new Map()),
            (l = []),
            (h = []),
            (c = []),
            (u = 0));
    }
    function d(R) {
        (m(),
            (s = R),
            (t = R.dmg.skin || null),
            (e = R.dmg.parts || null),
            (c = Object.keys(R.dmg.faults.h)),
            (u = 36 + c.length),
            t &&
                ((i = t.parts.map(() => ({ t: [], b: [] }))),
                    (n = t.parts.map((I) => (t.damaged ? -1 : I.version)))));
    }
    function v(R, I) {
        if ((s !== I && d(I), T(R), !t))
            return;
        if ((g.n++, t.damaged))
            for (let A of t.parts) {
                if (n[A.i] === A.version)
                    continue;
                let L = i[A.i], O = n[A.i] < 0;
                n[A.i] = A.version;
                let N = t.pack(A);
                (O && N.every((H) => H === 0)) ||
                    (L.t.push(R), L.b.push(N), (r += N.length));
            }
        r > kA && E();
        let C = l[l.length - 1];
        (e.any || t.damaged || C) && !(C && S(C)) && l.push(w(R));
        for (let A of e.bodies) {
            let L = a.get(A);
            (L && !x(L, A) && (b(L, R, A), (L.end = R), a.delete(A), (L = null)),
                L ||
                    ((L = {
                        list: A.list.map((O) => O.i),
                        wheel: A.wheel,
                        c0: Array.from(A.c0),
                        rel: A.state === 1,
                        hidden: A.hidden,
                        from: R,
                        end: 1 / 0,
                        a: new Float32Array($s * 32),
                        n: 0,
                        idle: -1,
                        at: 0,
                    }),
                        o.push(L),
                        a.set(A, L)),
                (L.at = g.n),
                L.hidden || b(L, R, A));
        }
        for (let [A, L] of a)
            L.at !== g.n && ((L.end = R), a.delete(A));
    }
    let x = (R, I) => R.rel === (I.state === 1) &&
        R.hidden === I.hidden &&
        R.list.length === I.list.length &&
        I.list.every((C, A) => C.i === R.list[A]);
    function b(R, I, C) {
        if (R.hidden)
            return;
        let A = C.X[0], L = C.X[1], O = C.X[2];
        if (((p[0] = C.Q[0]),
            (p[1] = C.Q[1]),
            (p[2] = C.Q[2]),
            (p[3] = C.Q[3]),
            R.rel)) {
            let K = s.pos, W = s.quat;
            ((A -= K[0]), (L -= K[1]), (O -= K[2]));
            let Y = -W[0], j = -W[1], Z = -W[2], $ = W[3], Q = 2 * (j * O - Z * L), J = 2 * (Z * A - Y * O), lt = 2 * (Y * L - j * A);
            [A, L, O] = [
                A + $ * Q + j * lt - Z * J,
                L + $ * J + Z * Q - Y * lt,
                O + $ * lt + Y * J - j * Q,
            ];
            let et = p[0], B = p[1], xt = p[2], yt = p[3];
            ((p[0] = $ * et + Y * yt + j * xt - Z * B),
                (p[1] = $ * B - Y * xt + j * yt + Z * et),
                (p[2] = $ * xt + Y * B - j * et + Z * yt),
                (p[3] = $ * yt - Y * et - j * B - Z * xt));
        }
        let N = (R.n - 1) * $s, H = R.a;
        if (R.n) {
            let K = H[N + 4] * p[0] + H[N + 5] * p[1] + H[N + 6] * p[2] + H[N + 7] * p[3];
            if (Math.abs(H[N + 1] - A) +
                Math.abs(H[N + 2] - L) +
                Math.abs(H[N + 3] - O) <
                8e-4 &&
                Math.abs(K) > 1 - 2e-7) {
                R.idle = I;
                return;
            }
            if ((R.idle >= 0 &&
                (y(R),
                    R.a.copyWithin(R.n * $s, N, N + $s),
                    (R.a[R.n * $s] = R.idle),
                    R.n++,
                    (R.idle = -1)),
                K < 0))
                for (let W = 0; W < 4; W++)
                    p[W] = -p[W];
        }
        (y(R), (N = R.n++ * $s));
        let q = R.a;
        ((q[N] = I), (q[N + 1] = A), (q[N + 2] = L), (q[N + 3] = O));
        for (let K = 0; K < 4; K++)
            q[N + 4 + K] = p[K];
    }
    function y(R) {
        if ((R.n + 1) * $s > R.a.length) {
            let I = new Float32Array(R.a.length * 2);
            (I.set(R.a), (R.a = I));
        }
    }
    function w(R) {
        let I = t.parts.length, C = new Float32Array(I);
        for (let A = 0; A < I; A++)
            C[A] = e.T[A * 8 + 3];
        return {
            t: R,
            state: Uint8Array.from(e.state),
            w: C,
            off: Array.from(e.off),
            bare: e.wheelOf.map((A, L) => !!e.off[L] && !A),
            crack: e.view.crack ? Float32Array.from(e.crack) : null,
            any: e.any,
            hurt: t.damaged,
        };
    }
    function S(R) {
        if (R.any !== e.any ||
            R.hurt !== t.damaged ||
            !!R.crack != !!e.view.crack)
            return !1;
        for (let I = 0; I < R.w.length; I++)
            if (R.w[I] !== e.T[I * 8 + 3] || R.state[I] !== e.state[I])
                return !1;
        for (let I = 0; I < 4; I++)
            if (R.off[I] !== e.off[I] ||
                R.bare[I] !== (!!e.off[I] && !e.wheelOf[I]))
                return !1;
        if (R.crack) {
            for (let I = 0; I < 12; I++)
                if (R.crack[I] !== e.crack[I])
                    return !1;
        }
        return !0;
    }
    let M = [
        "temp",
        "coolant",
        "oil",
        "goil",
        "fuel",
        "fluid",
        "gasket",
        "bearing",
        "misfire",
    ], _ = ["lost", "flat", "rub", "shred"];
    function T(R) {
        let I = Dm(f, s), C = h[h.length - 1], A = !C ||
            C.dead !== I.dead ||
            C.stalled !== I.stalled ||
            C.stuck !== I.stuck, L = !1;
        if (!A) {
            for (let N = 0; N < 4; N++)
                (C.a[12 + N] !== I.lost[N] || C.a[16 + N] !== I.flat[N]) && (A = !0);
            if (!A && R - C.t < 0.25)
                return;
            for (let N = 0; N < M.length; N++)
                Math.abs(C.a[N] - I[M[N]]) > (N ? 0.004 : 0.5) && (L = !0);
            for (let N = 0; N < 4; N++)
                Math.abs(C.a[20 + N] - I.rub[N]) +
                    Math.abs(C.a[24 + N] - I.shred[N]) >
                    0.02 && (L = !0);
            for (let N = 0; N < 8; N++)
                Math.abs(C.a[28 + N] - I.crush[N]) > 0.004 && (L = !0);
            for (let N = 0; N < c.length; N++)
                Math.abs(C.a[36 + N] - (I.h[c[N]] || 0)) > 0.004 && (L = !0);
            if (!A && !L)
                return;
        }
        let O = new Float32Array(u);
        (M.forEach((N, H) => {
            O[H] = I[N];
        }),
            _.forEach((N, H) => O.set(I[N], 12 + H * 4)),
            O.set(I.crush, 28),
            c.forEach((N, H) => {
                O[36 + H] = I.h[N] || 0;
            }),
            h.push({
                t: R,
                a: O,
                dead: I.dead,
                stalled: I.stalled,
                stuck: I.stuck,
            }));
    }
    function E() {
        r = 0;
        for (let R of i) {
            let I = [], C = [];
            for (let A = 0; A < R.t.length; A++)
                (A % 2 === 0 || A === R.t.length - 1 || R.t[A + 1] - R.t[A] > 0.2) &&
                    (I.push(R.t[A]), C.push(R.b[A]), (r += R.b[A].length));
            ((R.t = I), (R.b = C));
        }
    }
    function k() {
        let R = Nd(), I = (R.h = {}), C = t ? t.twin() : null, A = C ? C.parts.length : 0, L = new Float32Array(32), O = new Float32Array(A * 8), N = new Float32Array(12), H = new Float64Array(A).fill(-1), q = new Float64Array(4), K = -2, W = C && {
            skin: C,
            T: O,
            state: new Uint8Array(A),
            wheel: null,
            wheelT: L,
            crack: null,
            any: !1,
        };
        function Y(Q) {
            let J = Math.max(0, Od(D(h), h.length, Q));
            if (J === K || !h.length)
                return;
            K = J;
            let lt = h[J], et = lt.a;
            (M.forEach((B, xt) => {
                R[B] = et[xt];
            }),
                _.forEach((B, xt) => {
                    for (let yt = 0; yt < 4; yt++)
                        R[B][yt] = et[12 + xt * 4 + yt];
                }));
            for (let B = 0; B < 8; B++)
                R.crush[B] = et[28 + B];
            (c.forEach((B, xt) => {
                I[B] = et[36 + xt];
            }),
                (R.dead = lt.dead),
                (R.stalled = lt.stalled),
                (R.stuck = lt.stuck));
        }
        function j(Q) {
            let J = !1;
            for (let lt of C.parts) {
                let et = i[lt.i], B = Od(et.t, et.t.length, Q), xt = B + 1 < et.t.length, yt = xt ? jy(B < 0 ? -1e9 : et.t[B], et.t[B + 1], Q) : 0, it = B + yt;
                it !== H[lt.i] &&
                    ((H[lt.i] = it),
                        (J = !0),
                        C.blend(lt, B < 0 ? null : et.b[B], xt && yt > 0 ? et.b[B + 1] : null, yt));
            }
            J && C.version++;
        }
        function Z(Q, J, lt, et) {
            if (Q.hidden || !Q.n) {
                if (Q.wheel < 0)
                    for (let Nt of Q.list)
                        O[Nt * 8 + 3] = 0;
                else
                    L[Q.wheel * 8 + 3] = 0;
                return;
            }
            let B = Q.a, xt = Math.max(0, Od(B, Q.n, J, $s)), yt = xt * $s, it = xt + 1 < Q.n ? jy(B[yt], B[yt + $s], J) : 0, at = it > 0 ? yt + $s : yt, dt = 0;
            for (let Nt = 0; Nt < 4; Nt++)
                ((q[Nt] = B[yt + 4 + Nt] + (B[at + 4 + Nt] - B[yt + 4 + Nt]) * it),
                    (dt += q[Nt] * q[Nt]));
            dt = 1 / Math.sqrt(dt || 1);
            let ft = B[yt + 1] + (B[at + 1] - B[yt + 1]) * it, Vt = B[yt + 2] + (B[at + 2] - B[yt + 2]) * it, It = B[yt + 3] + (B[at + 3] - B[yt + 3]) * it, G = q[0] * dt, P = q[1] * dt, F = q[2] * dt, X = q[3] * dt;
            if (!Q.rel) {
                ((ft -= lt[0]), (Vt -= lt[1]), (It -= lt[2]));
                let Nt = -et[0], mt = -et[1], Mt = -et[2], gt = et[3], Yt = 2 * (mt * It - Mt * Vt), Xt = 2 * (Mt * ft - Nt * It), Ht = 2 * (Nt * Vt - mt * ft), At = ft + gt * Yt + mt * Ht - Mt * Xt, ht = Vt + gt * Xt + Mt * Yt - Nt * Ht;
                ((It += gt * Ht + Nt * Xt - mt * Yt), (ft = At), (Vt = ht));
                let Ut = gt * G + Nt * X + mt * F - Mt * P, Gt = gt * P - Nt * F + mt * X + Mt * G, Rt = gt * F + Nt * P - mt * G + Mt * X;
                ((X = gt * X - Nt * G - mt * P - Mt * F),
                    (G = Ut),
                    (P = Gt),
                    (F = Rt));
            }
            let tt = Q.c0, ot = 2 * (P * tt[2] - F * tt[1]), wt = 2 * (F * tt[0] - G * tt[2]), Bt = 2 * (G * tt[1] - P * tt[0]);
            ((ft -= tt[0] + X * ot + P * Bt - F * wt),
                (Vt -= tt[1] + X * wt + F * ot - G * Bt),
                (It -= tt[2] + X * Bt + G * wt - P * ot));
            let kt = (Nt, mt) => {
                ((Nt[mt] = ft),
                    (Nt[mt + 1] = Vt),
                    (Nt[mt + 2] = It),
                    (Nt[mt + 4] = G),
                    (Nt[mt + 5] = P),
                    (Nt[mt + 6] = F),
                    (Nt[mt + 7] = X));
            };
            if (Q.wheel >= 0)
                (kt(L, Q.wheel * 8), (L[Q.wheel * 8 + 3] = 1));
            else
                for (let Nt of Q.list)
                    kt(O, Nt * 8);
        }
        return {
            view: W,
            status: R,
            dmg: s ? s.dmg : null,
            at(Q, J, lt) {
                if ((Y(Q), !W))
                    return null;
                let et = l[Od(D(l), l.length, Q)];
                for (let B = 0; B < A * 8; B += 8)
                    ((O[B] = O[B + 1] = O[B + 2] = O[B + 4] = O[B + 5] = O[B + 6] = 0),
                        (O[B + 3] = O[B + 7] = 1));
                for (let B = 0; B < 4; B++)
                    (L.fill(0, B * 8, B * 8 + 7),
                        (L[B * 8 + 7] = 1),
                        (L[B * 8 + 3] = et && et.bare[B] ? 0 : 1));
                if (((C.damaged = !!et && et.hurt),
                    (W.any = !!et && et.any),
                    (W.crack = null),
                    W.state.fill(0),
                    !et))
                    return W;
                W.state.set(et.state);
                for (let B = 0; B < A; B++)
                    O[B * 8 + 3] = et.w[B];
                (et.crack && (N.set(et.crack), (W.crack = N)), j(Q));
                for (let B of o)
                    B.from <= Q && Q < B.end && Z(B, Q, J, lt);
                return W;
            },
        };
    }
    let z = new WeakMap();
    function D(R) {
        let I = z.get(R);
        return ((!I || I.length !== R.length) && ((I = R.map((C) => C.t)), z.set(R, I)),
            I);
    }
    return {
        start: m,
        add: v,
        player: k,
        get size() {
            let R = r;
            for (let I of o)
                R += I.a.byteLength;
            return {
                bytes: R,
                shapes: i.reduce((I, C) => I + C.t.length, 0),
                segs: o.length,
                keys: l.length,
                status: h.length,
            };
        },
    };
}
var IA = 42, Oo = 1 + __ctx.Wu + IA, ts = 1 + __ctx.Wu, fs = {
    contact: 1,
    punctured: 16,
    limiter: 256,
    als: 512,
    shifting: 1024,
    lights: 2048,
    off: 4096,
}, LA = ["body", "engine", "gearbox", "suspension", "steering", "lights"];
function Nm({ hz: s = 30, minutes: t = 8 } = {}) {
    let e = Math.ceil(s * 60 * t) + 2, i = new Float32Array(e * Oo), n = 1 / s, r = 0, o = 0, a = 0, l = -1e9, h = {
        hz: s,
        stride: Oo,
        lights: !1,
        events: [],
        track: Yy(),
        get count() {
            return o;
        },
        get start0() {
            return a;
        },
        get from() {
            return o ? i[((r - o + e) % e) * Oo] : 0;
        },
        get to() {
            return o ? i[((r - 1 + e) % e) * Oo] : 0;
        },
        get duration() {
            return h.to - h.from;
        },
        start(c = 0) {
            ((r = o = 0),
                (a = c),
                (l = -1e9),
                (h.events.length = 0),
                h.track.start());
        },
        push(c, f, u) {
            let p = c - a;
            if (p < l)
                return p < l - 0.5 ? (h.start(c), h.push(c, f, !0)) : !1;
            if (!u && p < l + n - 1e-4)
                return !1;
            l = u || p - l > 2 * n ? p : l + n;
            let g = r * Oo;
            ((i[g] = p), f.writePose(i, g + 1));
            let m = g + ts, d = f.engine, v = f.damage;
            for (let y = 0; y < 3; y++)
                i[m++] = f.vel[y];
            for (let y = 0; y < 3; y++)
                i[m++] = f.accel[y];
            for (let y = 0; y < 3; y++)
                i[m++] = f.angvel[y];
            let x = 0, b = 0;
            for (let y = 0; y < 4; y++) {
                let w = f.wheels[y];
                ((i[m + y] = w.omega),
                    (i[m + 4 + y] = w.slide),
                    (x |= (w.surf & 15) << (y * 4)),
                    w.contact && (b |= fs.contact << y),
                    w.punctured && (b |= fs.punctured << y));
            }
            ((m += 8),
                (i[m++] = v.body),
                (i[m++] = v.engine),
                (i[m++] = v.gearbox),
                (i[m++] = v.suspension),
                (i[m++] = v.steering),
                (i[m++] = v.lights),
                d.limiter && (b |= fs.limiter),
                d.als && (b |= fs.als),
                d.shifting && (b |= fs.shifting),
                h.lights && (b |= fs.lights),
                f.stalled && (b |= fs.off),
                (i[m++] = x),
                (i[m++] = b),
                (i[m++] = f.airTime));
            for (let y = 0; y < 4; y++) {
                let w = f.dmg.frame.wheel[y];
                ((i[m++] = f.wheels[y].camber),
                    (i[m++] = w.dx),
                    (i[m++] = w.dy),
                    (i[m++] = w.dz));
            }
            return (h.track.add(p, f), (r = (r + 1) % e), o < e && o++, !0);
        },
        event(c, f) {
            h.events.length < 4e4 &&
                f.type !== "shift" &&
                h.events.push({
                    ...f,
                    t: c - a,
                    pos: f.pos ? Array.from(f.pos) : null,
                    normal: f.normal ? Array.from(f.normal) : null,
                    launch: f.launch ? Array.from(f.launch) : null,
                    spin: f.spin ? Array.from(f.spin) : null,
                });
        },
        restore(c, f, u = []) {
            (h.start(0),
                (f = Math.min(f, e)),
                i.set(c.subarray(0, f * Oo)),
                (r = f % e),
                (o = f),
                (l = f ? i[(f - 1) * Oo] : -1e9),
                (h.events = u));
        },
        at: (c) => ((r - o + c + e) % e) * Oo,
        data: i,
        find(c) {
            let f = 0, u = o - 1;
            for (; f < u;) {
                let p = (f + u + 1) >> 1;
                i[h.at(p)] <= c ? (f = p) : (u = p - 1);
            }
            return f;
        },
    };
    return h;
}
__ctx.Nm = Nm;
function Om(s) {
    let t = s.data, e = () => new Float64Array(3), i = () => ({
        steer: 0,
        spin: 0,
        omega: 0,
        comp: 0,
        slide: 0,
        surf: 0,
        contact: !1,
        punctured: !1,
        hub: e(),
        px: 0,
        py: 0,
        pz: 0,
        load: 0,
        slipRatio: 0,
        slipAngle: 0,
        nx: 0,
        ny: 1,
        nz: 0,
        camber: 0,
    }), n = {
        pos: e(),
        quat: Float64Array.of(0, 0, 0, 1),
        vel: e(),
        accel: e(),
        angvel: e(),
        wheels: [i(), i(), i(), i()],
        engine: {
            rpm: 0,
            throttle: 0,
            gear: 0,
            boost: 0,
            limiter: !1,
            als: !1,
            shifting: !1,
            load: 0,
            idle: 0,
            redline: 1,
        },
        damage: {
            body: 0,
            engine: 0,
            gearbox: 0,
            suspension: 0,
            steering: 0,
            lights: 0,
        },
        steerWheel: 0,
        steer: 0,
        rpm: 0,
        gear: 0,
        speed: 0,
        forwardSpeed: 0,
        beta: 0,
        yawRate: 0,
        upY: 1,
        throttle: 0,
        brake: 0,
        handbrake: 0,
        boost: 0,
        lights: !1,
        engineOn: !0,
        braking: !1,
        reversing: !1,
        als: !1,
        limiter: !1,
        airTime: 0,
        grounded: 4,
        events: [],
    }, r = s.from, o = 0, a = n.events, l = s.track.player(), h = [0, 1, 2, 3].map(() => ({ dx: 0, dy: 0, dz: 0 }));
    ((n.status = l.status), (n.dmg = l.dmg), l.view && (l.view.wheel = h));
    let c = {
        state: n,
        events: a,
        playing: !0,
        speed: 1,
        ended: !1,
        seeks: 0,
        get time() {
            return r - s.from;
        },
        get duration() {
            return s.duration;
        },
        get t() {
            return r;
        },
        seek(g) {
            for (r = __ctx.De(g + s.from, s.from, s.to), a.length = 0, o = 0; o < s.events.length && s.events[o].t <= r;)
                o++;
            return ((c.ended = !1), c.seeks++, p(r), n);
        },
        update(g) {
            a.length = 0;
            let m = c.playing ? g * c.speed : 0;
            if (m > 0) {
                for (r = Math.min(s.to, r + m); o < s.events.length && s.events[o].t <= r;)
                    a.push(s.events[o++]);
                c.ended = r >= s.to;
            }
            return (p(r), n);
        },
        damage: (g, m) => l.at(r, g, m),
        eventsUntil(g, m) {
            let d = g + s.from;
            for (let v of s.events) {
                if (v.t > d)
                    break;
                m(v);
            }
        },
        setCar(g) {
            ((f = g),
                (n.engine.idle = g.engine.idle),
                (n.engine.redline = g.engine.redline));
            for (let m = 0; m < 4; m++) {
                let d = n.wheels[m].hub;
                ((d[0] = ((m & 1 ? -1 : 1) * (m < 2 ? g.trackF : g.trackR)) / 2),
                    (d[1] = g.wheel.radius),
                    (d[2] = ((m < 2 ? 1 : -1) * g.wheelbase) / 2));
            }
        },
    }, f = null, u = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 };
    function p(g) {
        if (s.count < 2)
            return;
        let m = s.count, d = __ctx.De(s.find(g), 0, m - 2), v = s.at(d), x = s.at(d + 1), b = s.at(Math.max(0, d - 1)), y = s.at(Math.min(m - 1, d + 2)), w = Math.max(1e-4, t[x] - t[v]), S = __ctx.De((g - t[v]) / w, 0, 1), M = S * S, _ = M * S, T = (ft) => t[v + ft] + (t[x + ft] - t[v + ft]) * S, E = Math.hypot(t[x + 1] - t[v + 1], t[x + 3] - t[v + 3]) > 4 + w * 90, k = 2 * _ - 3 * M + 1, z = _ - 2 * M + S, D = 3 * M - 2 * _, R = _ - M;
        for (let ft = 0; ft < 3; ft++) {
            let Vt = t[v + ts + ft], It = t[x + ts + ft];
            ((n.pos[ft] = E
                ? t[(S < 0.5 ? v : x) + 1 + ft]
                : k * t[v + 1 + ft] + z * w * Vt + D * t[x + 1 + ft] + R * w * It),
                (n.vel[ft] = T(ts + ft)),
                (n.accel[ft] = T(ts + 3 + ft)),
                (n.angvel[ft] = T(ts + 6 + ft)));
        }
        let I = 0, C = 0, A = 0;
        for (let ft = 4; ft < 8; ft++)
            ((I += t[b + ft] * t[v + ft]), (C += t[x + ft] * t[v + ft]));
        ((I = I < 0 ? -1 : 1), (C = C < 0 ? -1 : 1));
        for (let ft = 4; ft < 8; ft++)
            A += t[y + ft] * t[x + ft] * C;
        A = A < 0 ? -1 : 1;
        let L = 0, O = !E &&
            Math.abs(t[y] - t[x] - w) < w * 0.7 &&
            Math.abs(t[v] - t[b] - w) < w * 0.7;
        for (let ft = 0; ft < 4; ft++) {
            let Vt = t[v + 4 + ft], It = t[x + 4 + ft] * C, G = t[b + 4 + ft] * I, P = t[y + 4 + ft] * A, F = O ? (It - G) / 2 : It - Vt, X = O ? (P - Vt) / 2 : It - Vt, tt = E ? (S < 0.5 ? Vt : It) : k * Vt + z * F + D * It + R * X;
            ((n.quat[ft] = tt), (L += tt * tt));
        }
        L = 1 / Math.sqrt(L || 1);
        for (let ft = 0; ft < 4; ft++)
            n.quat[ft] *= L;
        let N = S < 0.5 ? v : x, H = t[N + ts + 24] | 0, q = t[N + ts + 23] | 0, K = 0;
        for (let ft = 0; ft < 4; ft++) {
            let Vt = n.wheels[ft], It = 8 + ft * 3;
            ((Vt.steer = T(It)),
                (Vt.comp = T(It + 2)),
                (Vt.omega = T(ts + 9 + ft)),
                (Vt.slide = T(ts + 13 + ft)),
                (Vt.surf = (q >> (ft * 4)) & 15),
                (Vt.contact = !!(H & (fs.contact << ft))),
                (Vt.punctured = !!(H & (fs.punctured << ft))),
                Vt.contact && K++);
            {
                let X = ts + 26 + ft * 4, tt = h[ft];
                ((Vt.camber = T(X)),
                    (tt.dx = T(X + 1)),
                    (tt.dy = T(X + 2)),
                    (tt.dz = T(X + 3)));
            }
            let G = t[v + It + 1], P = (t[v + ts + 9 + ft] + t[x + ts + 9 + ft]) * 0.5 * w, F = t[x + It + 1] - G;
            ((F += Math.round((P - F) / 6.283185307) * 6.283185307),
                (Vt.spin = G + F * S));
        }
        let W = n.engine, Y = n.damage;
        ((n.steerWheel = T(20)),
            (n.steer = __ctx.De(n.steerWheel / 6, -1, 1)),
            (n.rpm = W.rpm = T(21)),
            (n.throttle = W.throttle = W.load = T(22)),
            (n.brake = T(23)),
            (n.gear = W.gear = t[N + 24]),
            (n.speed = T(25)),
            (n.handbrake = T(27)),
            (n.boost = W.boost = T(28)));
        for (let ft = 0; ft < 6; ft++)
            Y[LA[ft]] = T(ts + 17 + ft);
        ((n.limiter = W.limiter = !!(H & fs.limiter)),
            (n.als = W.als = !!(H & fs.als)),
            (W.shifting = !!(H & fs.shifting)),
            (n.lights = !!(H & fs.lights)),
            (n.engineOn = !(H & fs.off)),
            (n.airTime = t[N + ts + 25]),
            (n.grounded = K),
            (n.braking = n.brake > 0.03),
            (n.reversing = n.gear < 0));
        let j = n.quat, Z = j[0], $ = j[1], Q = j[2], J = j[3], lt = 2 * (Z * Q + J * $), et = 2 * ($ * Q - J * Z), B = 1 - 2 * (Z * Z + $ * $), xt = n.vel;
        ((n.forwardSpeed = xt[0] * lt + xt[1] * et + xt[2] * B),
            (n.upY = 1 - 2 * (Z * Z + Q * Q)),
            (n.yawRate = n.angvel[1]));
        let yt = 1 - 2 * ($ * $ + Q * Q), it = 2 * (Z * $ + J * Q), at = 2 * (Z * Q - J * $), dt = xt[0] * yt + xt[1] * it + xt[2] * at;
        if (((n.beta = n.speed > 2 ? Math.atan2(-dt, Math.abs(n.forwardSpeed)) : 0),
            f)) {
            let ft = 2 * (Z * $ - J * Q), Vt = n.upY, It = 2 * ($ * Q + J * Z);
            for (let G = 0; G < 4; G++) {
                let P = n.wheels[G], F = P.hub[0], X = P.comp;
                P.hub[1] = f.wheel.radius + P.comp;
                let tt = P.hub[2];
                ((P.px = n.pos[0] + yt * F + ft * X + lt * tt),
                    (P.py = n.pos[1] + it * F + Vt * X + et * tt),
                    (P.pz = n.pos[2] + at * F + It * X + B * tt),
                    c.stage &&
                        P.contact &&
                        (c.stage.ground(P.px, P.pz, u),
                            (P.py = u.h),
                            (P.nx = u.nx),
                            (P.ny = u.ny),
                            (P.nz = u.nz)),
                    (P.load = P.contact ? 3400 : 0));
            }
        }
    }
    return (c.seek(0), c);
}
__ctx.Om = Om;
function Um(s, t) {
    if (t === __ctx.Wp)
        return (console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),
            s);
    if (t === __ctx.al || t === __ctx.Oc) {
        let e = s.getIndex();
        if (e === null) {
            let o = [], a = s.getAttribute("position");
            if (a !== void 0) {
                for (let l = 0; l < a.count; l++)
                    o.push(l);
                (s.setIndex(o), (e = s.getIndex()));
            }
            else
                return (console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),
                    s);
        }
        let i = e.count - 2, n = [];
        if (t === __ctx.al)
            for (let o = 1; o <= i; o++)
                (n.push(e.getX(0)), n.push(e.getX(o)), n.push(e.getX(o + 1)));
        else
            for (let o = 0; o < i; o++)
                o % 2 === 0
                    ? (n.push(e.getX(o)), n.push(e.getX(o + 1)), n.push(e.getX(o + 2)))
                    : (n.push(e.getX(o + 2)), n.push(e.getX(o + 1)), n.push(e.getX(o)));
        n.length / 3 !== i &&
            console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
        let r = s.clone();
        return (r.setIndex(n), r.clearGroups(), r);
    }
    else
        return (console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t),
            s);
}
__ctx.Um = Um;
__ctx.Ud = class extends __ctx.ar {
    constructor(t) {
        (super(t),
            (this.dracoLoader = null),
            (this.ktx2Loader = null),
            (this.meshoptDecoder = null),
            (this.pluginCallbacks = []),
            this.register(function (e) {
                return new __ctx.Xm(e);
            }),
            this.register(function (e) {
                return new __ctx.jm(e);
            }),
            this.register(function (e) {
                return new __ctx.i1(e);
            }),
            this.register(function (e) {
                return new __ctx.n1(e);
            }),
            this.register(function (e) {
                return new __ctx.s1(e);
            }),
            this.register(function (e) {
                return new __ctx.Km(e);
            }),
            this.register(function (e) {
                return new __ctx.Zm(e);
            }),
            this.register(function (e) {
                return new __ctx.Jm(e);
            }),
            this.register(function (e) {
                return new __ctx.Qm(e);
            }),
            this.register(function (e) {
                return new __ctx.Gm(e);
            }),
            this.register(function (e) {
                return new __ctx.$m(e);
            }),
            this.register(function (e) {
                return new __ctx.Ym(e);
            }),
            this.register(function (e) {
                return new __ctx.e1(e);
            }),
            this.register(function (e) {
                return new __ctx.t1(e);
            }),
            this.register(function (e) {
                return new __ctx.Wm(e);
            }),
            this.register(function (e) {
                return new __ctx.r1(e);
            }),
            this.register(function (e) {
                return new __ctx.o1(e);
            }));
    }
    load(t, e, i, n) {
        let r = this, o;
        if (this.resourcePath !== "")
            o = this.resourcePath;
        else if (this.path !== "") {
            let h = __ctx.Yr.extractUrlBase(t);
            o = __ctx.Yr.resolveURL(h, this.path);
        }
        else
            o = __ctx.Yr.extractUrlBase(t);
        this.manager.itemStart(t);
        let a = function (h) {
            (n ? n(h) : console.error(h),
                r.manager.itemError(t),
                r.manager.itemEnd(t));
        }, l = new __ctx.tl(this.manager);
        (l.setPath(this.path),
            l.setResponseType("arraybuffer"),
            l.setRequestHeader(this.requestHeader),
            l.setWithCredentials(this.withCredentials),
            l.load(t, function (h) {
                try {
                    r.parse(h, o, function (c) {
                        (e(c), r.manager.itemEnd(t));
                    }, a);
                }
                catch (c) {
                    a(c);
                }
            }, i, a));
    }
    setDRACOLoader(t) {
        return ((this.dracoLoader = t), this);
    }
    setKTX2Loader(t) {
        return ((this.ktx2Loader = t), this);
    }
    setMeshoptDecoder(t) {
        return ((this.meshoptDecoder = t), this);
    }
    register(t) {
        return (this.pluginCallbacks.indexOf(t) === -1 && this.pluginCallbacks.push(t),
            this);
    }
    unregister(t) {
        return (this.pluginCallbacks.indexOf(t) !== -1 &&
            this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t), 1),
            this);
    }
    parse(t, e, i, n) {
        let r, o = {}, a = {}, l = new TextDecoder();
        if (typeof t == "string")
            r = JSON.parse(t);
        else if (t instanceof ArrayBuffer)
            if (l.decode(new Uint8Array(t, 0, 4)) === __ctx.$y) {
                try {
                    o[__ctx.ci.KHR_BINARY_GLTF] = new __ctx.a1(t);
                }
                catch (f) {
                    n && n(f);
                    return;
                }
                r = JSON.parse(o[__ctx.ci.KHR_BINARY_GLTF].content);
            }
            else
                r = JSON.parse(l.decode(t));
        else
            r = t;
        if (r.asset === void 0 || r.asset.version[0] < 2) {
            n &&
                n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
            return;
        }
        let h = new __ctx.p1(r, {
            path: e || this.resourcePath || "",
            crossOrigin: this.crossOrigin,
            requestHeader: this.requestHeader,
            manager: this.manager,
            ktx2Loader: this.ktx2Loader,
            meshoptDecoder: this.meshoptDecoder,
        });
        h.fileLoader.setRequestHeader(this.requestHeader);
        for (let c = 0; c < this.pluginCallbacks.length; c++) {
            let f = this.pluginCallbacks[c](h);
            (f.name ||
                console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),
                (a[f.name] = f),
                (o[f.name] = !0));
        }
        if (r.extensionsUsed)
            for (let c = 0; c < r.extensionsUsed.length; ++c) {
                let f = r.extensionsUsed[c], u = r.extensionsRequired || [];
                switch (f) {
                    case __ctx.ci.KHR_MATERIALS_UNLIT:
                        o[f] = new __ctx.qm();
                        break;
                    case __ctx.ci.KHR_DRACO_MESH_COMPRESSION:
                        o[f] = new __ctx.l1(r, this.dracoLoader);
                        break;
                    case __ctx.ci.KHR_TEXTURE_TRANSFORM:
                        o[f] = new __ctx.c1();
                        break;
                    case __ctx.ci.KHR_MESH_QUANTIZATION:
                        o[f] = new __ctx.h1();
                        break;
                    default:
                        u.indexOf(f) >= 0 &&
                            a[f] === void 0 &&
                            console.warn('THREE.GLTFLoader: Unknown extension "' + f + '".');
                }
            }
        (h.setExtensions(o), h.setPlugins(a), h.parse(i, n));
    }
    parseAsync(t, e) {
        let i = this;
        return new Promise(function (n, r) {
            i.parse(t, e, n, r);
        });
    }
};
function zA() {
    let s = {};
    return {
        get: function (t) {
            return s[t];
        },
        add: function (t, e) {
            s[t] = e;
        },
        remove: function (t) {
            delete s[t];
        },
        removeAll: function () {
            s = {};
        },
    };
}
__ctx.zA = zA;
}
