// @ts-nocheck
export function init(__ctx: any): void {
function buildStage(s, t = {}) {
    return stageBuilderRunner(s, t, null, !0);
}
__ctx.buildStage = buildStage;
function stageBuilderRunner(s, t, e, i) {
    let n = stageGenerationSteps(s, t);
    if (i) {
        let r;
        for (; !(r = n.next()).done;)
            ;
        return r.value;
    }
    return (async () => {
        let r;
        for (; !(r = n.next()).done;)
            await e(r.value[0], r.value[1]);
        return r.value;
    })();
}
__ctx.stageBuilderRunner = stageBuilderRunner;
function* stageGenerationSteps(s, { reverse: t = !1, place: e = !0 } = {}) {
    let i = __ctx.TRACK_TERRAIN_LAYOUTS[s], n = s === "snow", ta = !!i.tarmac;
    yield [0.02, "Road"];
    let r = i.verts || __ctx.ZE(i.guide, i.seed), { n: o, x: a, z: l, h } = __ctx.JE(r), c = new Float64Array(o);
    for (let G = 0; G < o; G++)
        c[G] = i.natural(a[G], l[G]);
    for (let G = 0; G < 3; G++)
        c = __ctx.Tn(c, i.smooth);
    if (i.water > -900)
        for (let G = 0; G < o; G++)
            c[G] = Math.max(c[G], i.water + 1.5);
    {
        let G = Float64Array.from(c), P = Float64Array.from(c);
        for (let F = 1; F < o; F++)
            G[F] = __ctx.$e(G[F], G[F - 1] - i.grade, G[F - 1] + i.grade);
        for (let F = o - 2; F >= 0; F--)
            P[F] = __ctx.$e(P[F], P[F + 1] - i.grade, P[F + 1] + i.grade);
        for (let F = 0; F < o; F++)
            c[F] = (G[F] + P[F]) / 2;
    }
    c = __ctx.Tn(__ctx.Tn(c, 7), 7);
    let f = new Float32Array(o);
    for (let G = 0; G < o; G++)
        f[G] = -(h[Math.min(o - 1, G + 1)] - h[Math.max(0, G - 1)]) / 2;
    let u = __ctx.Tn(__ctx.Tn(Float32Array.from(f, Math.abs), 6), 6), p = 60, g = o - (n ? 190 : 170), m = (G, P, F) => {
        let X = 0;
        for (let tt = Math.max(0, G - P); tt < Math.min(o, G + F); tt++)
            X = Math.max(X, u[tt]);
        return X;
    }, d = [], v = new Uint8Array(o).fill(n ? 3 : ta ? 6 : 0), x = [], b = (G, P, F, X = 170) => {
        let tt = -1, ot = 1e9, wt = p + (g - p) * G;
        for (let Bt = p + 160; Bt < g - 200; Bt += 4) {
            if (x.some((Nt) => Math.abs(Nt.i - Bt) < X))
                continue;
            let kt = m(Bt, P, F) * 9e3 + Math.abs(Bt - wt) * 0.22;
            kt < ot && ((ot = kt), (tt = Bt));
        }
        return tt;
    };
    if (n) {
        for (let [G, P] of [
            [0.18, 1.7],
            [0.45, 1.9],
            [0.86, 1.7],
        ]) {
            let F = b(G, 44, 62);
            (d.push(F), x.push({ i: F, t: "jump" }));
            for (let X = -40; X <= 40; X++) {
                let tt = F + X;
                tt >= 0 &&
                    tt < o &&
                    (c[tt] +=
                        P * (X <= 0 ? Math.pow((X + 40) / 40, 1.7) : 1 - __ctx.Gi(0, 26, X)));
            }
        }
        for (let G of [0.1, 0.24, 0.38, 0.55, 0.66, 0.79, 0.91]) {
            let P = Math.round(p + (g - p) * G), F = 22 + 14 * (__ctx.xa(G * 40, 3) + 1);
            x.push({ i: P, t: "ice" });
            for (let X = -F; X <= F; X++)
                v[Math.round(P + X)] = 4;
        }
    }
    else if (!ta) {
        for (let [G, P] of [
            [0.2, 1.75],
            [0.47, 1.45],
            [0.71, 2],
            [0.9, 1.5],
        ]) {
            let F = b(G, 90, 120);
            (d.push(F), x.push({ i: F, t: "jump" }));
            for (let X = -46; X <= 46; X++) {
                let tt = F + X;
                tt < 0 ||
                    tt >= o ||
                    (c[tt] +=
                        P * (X <= 0 ? Math.pow((X + 46) / 46, 1.7) : 1 - __ctx.Gi(0, 30, X)));
            }
        }
        {
            let G = b(0.6, 40, 40);
            x.push({ i: G, t: "water" });
            for (let P = -30; P <= 30; P++)
                c[G + P] -= 0.75 * (1 - __ctx.Gi(6, 30, Math.abs(P)));
        }
        {
            let G = b(0.36, 60, 60, 260);
            x.push({ i: G, t: "asphalt" });
            for (let P = -95; P <= 95; P++)
                v[G + P] !== void 0 && (v[G + P] = 6);
        }
    }
    if (s === "bavaria") {
        for (let G of [0.24, 0.63]) {
            let F = b(G, 70, 80);
            for (let X = -38; X <= 38; X++) {
                let tt = F + X;
                tt >= 0 && tt < o && (c[tt] += 0.7 * (X <= 0 ? Math.pow((X + 38) / 38, 1.6) : 1 - __ctx.Gi(0, 26, X)));
            }
        }
    }
    if (((c = __ctx.Tn(c, 2)), t)) {
        let G = (F, X = 1) => {
            let tt = new F.constructor(o);
            for (let ot = 0; ot < o; ot++)
                tt[ot] = X * F[o - 1 - ot];
            return tt;
        };
        ((a = G(a)), (l = G(l)), (c = G(c)));
        for (let F = 0; F < o; F++)
            f[F] = f[F];
        let P = G(f, -1);
        (f.set(P), (h = G(h)));
        for (let F = 0; F < o; F++)
            h[F] += Math.PI;
        (v.set(G(v)),
            x.forEach((F) => (F.i = o - 1 - F.i)),
            x.sort((F, X) => F.i - X.i),
            u.set(G(u)));
    }
    x.sort((G, P) => G.i - P.i);
    let y = t ? o - 1 - g : p, w = t ? o - 1 - 170 : g, S = (G) => Float32Array.from(G), M = new Float32Array(o), _ = new Float32Array(o), T = new Float32Array(o), E = new Float32Array(o), k = S(c);
    for (let G = 0; G < o; G++)
        ((M[G] = Math.sin(h[G])), (_[G] = Math.cos(h[G])));
    {
        let G = __ctx.Tn(__ctx.Tn(f, 8), 8);
        for (let P = 0; P < o; P++)
            ((T[P] = __ctx.$e(G[P] * (n ? 1.3 : ta ? 0.5 : 2.2), -0.055, 0.055)),
                (E[P] = i.hw + (ta ? 0.1 : 0.35) * __ctx.xa(P * 0.012, 5.5) + __ctx.$e(u[P] * 26 * (ta ? 0.12 : 1), 0, 1.15)));
    }
    yield [0.08, "Terrain"];
    let z = i.gs, D = Math.round(i.size / z) + 1, R = -i.size / 2, I = -i.size / 2, C = new Float32Array(D * D);
    {
        let P = Math.ceil((D - 1) / 4) + 4, F = new Float32Array(P * P);
        for (let ot = 0; ot < P; ot++) {
            for (let wt = 0; wt < P; wt++)
                F[ot * P + wt] = i.natural(R + (wt - 1) * z * 4, I + (ot - 1) * z * 4);
            ot % 90 === 89 && (yield [0.08 + (0.1 * ot) / P, "Terrain"]);
        }
        let X = [];
        for (let ot = 0; ot < 4; ot++) {
            let wt = ot / 4, Bt = wt * wt, kt = Bt * wt;
            X.push([
                -0.5 * wt + Bt - 0.5 * kt,
                1 - 2.5 * Bt + 1.5 * kt,
                0.5 * wt + 2 * Bt - 1.5 * kt,
                -0.5 * Bt + 0.5 * kt,
            ]);
        }
        let tt = new Float32Array(P * D);
        for (let ot = 0; ot < P; ot++)
            for (let wt = 0; wt < D; wt++) {
                let Bt = (wt / 4) | 0, kt = X[wt % 4], Nt = ot * P + Bt;
                tt[ot * D + wt] =
                    F[Nt] * kt[0] +
                        F[Nt + 1] * kt[1] +
                        F[Nt + 2] * kt[2] +
                        F[Nt + 3] * kt[3];
            }
        for (let ot = 0; ot < D; ot++) {
            let wt = ((ot / 4) | 0) * D, Bt = X[ot % 4];
            for (let kt = 0; kt < D; kt++) {
                let Nt = wt + kt;
                C[ot * D + kt] =
                    tt[Nt] * Bt[0] +
                        tt[Nt + D] * Bt[1] +
                        tt[Nt + 2 * D] * Bt[2] +
                        tt[Nt + 3 * D] * Bt[3] +
                        0.35 * __ctx.xa((R + kt * z) * 0.13, (I + ot * z) * 0.13);
            }
        }
    }
    yield [0.24, "Cutting the road"];
    let A = new Float32Array(D * D).fill(99), L = new Int32Array(D * D).fill(-1), O = new Float32Array(D * D).fill(-1e6), N = new Float32Array(D * D).fill(1e6), H = 56, q = Math.ceil(H / z), K = n ? 0.55 : ta ? 0.14 : 0.12;
    for (let G = 0; G < o; G += 1) {
        let P = Math.round((a[G] - R) / z), F = Math.round((l[G] - I) / z), X = E[G] + (n ? 2.4 : 2.6), tt = k[G] + K;
        for (let ot = Math.max(0, F - q); ot <= Math.min(D - 1, F + q); ot++) {
            let wt = I + ot * z - l[G];
            for (let Bt = Math.max(0, P - q); Bt <= Math.min(D - 1, P + q); Bt++) {
                let kt = R + Bt * z - a[G], Nt = kt * kt + wt * wt;
                if (Nt > H * H)
                    continue;
                let mt = ot * D + Bt, Mt = Math.sqrt(Nt);
                Mt < A[mt] && ((A[mt] = Mt), (L[mt] = G));
                let gt = Mt > X ? Mt - X : 0, kCut = ta ? 0.0016 : 0.004, Yt = tt - i.down * gt - kCut * gt * gt, Xt = tt + i.up * gt + kCut * gt * gt;
                if (s === "srilanka" && Mt > X + 1.4 && -_[G] * kt + M[G] * wt > 0)
                    continue;
                (Yt > O[mt] && (O[mt] = Yt), Xt < N[mt] && (N[mt] = Xt));
            }
        }
        G % 1500 === 1499 && (yield [0.24 + (0.22 * G) / o, "Cutting the road"]);
    }
    for (let G = 0; G < D * D; G++)
        if (L[G] >= 0) {
            let P = O[G], F = N[G], X = C[G];
            if (P > F)
                X = (P + F) / 2;
            else {
                let tt = Math.min(3, (F - P) / 2 + 0.01), ot = X - P, wt = F - X;
                ot < tt
                    ? (X =
                        P + Math.max(0, (ot + tt) ** 2 / (4 * tt)) * (ot > -tt ? 1 : 0))
                    : wt < tt &&
                        (X =
                            F -
                                Math.max(0, (wt + tt) ** 2 / (4 * tt)) * (wt > -tt ? 1 : 0));
            }
            C[G] = X;
        }
    let W = (G, P) => {
        let F = __ctx.$e((G - R) / z, 0, D - 1.001), X = __ctx.$e((P - I) / z, 0, D - 1.001), tt = F | 0, ot = X | 0, wt = F - tt, Bt = X - ot, kt = ot * D + tt;
        return ((C[kt] * (1 - wt) + C[kt + 1] * wt) * (1 - Bt) +
            (C[kt + D] * (1 - wt) + C[kt + D + 1] * wt) * Bt);
    }, Y = Float32Array.from(C);
    for (let G = 0; G < D * D; G++)
        if (L[G] >= 0) {
            let P = A[G] - E[L[G]];
            P < 3.4 &&
                (Y[G] = Math.min(C[G], k[L[G]] - 0.55 - 0.35 * __ctx.Gi(3.4, 0, P)));
        }
    let j = (G, P) => {
        if (P <= 0)
            return G[0];
        if (P >= o - 1)
            return G[o - 1];
        let F = P | 0;
        return G[F] + (G[F + 1] - G[F]) * (P - F);
    }, Z = n ? 1.7 : 2.1, $ = 5.2, Q = new Float32Array(o).fill(1), J = new Float32Array(o);
    for (let G of x) {
        if (G.t === "water")
            for (let P = -14; P <= 14; P++)
                J[G.i + P] = 1 - __ctx.Gi(5, 13, Math.abs(P));
        if (G.t === "jump")
            for (let P = -30; P <= 30; P++)
                Q[G.i + P] = 0.35;
    }
    let lt = __ctx.Tn(__ctx.Tn(Float32Array.from(v, (G) => (G === 6 ? 1 : 0)), 2), 2), et = __ctx.Tn(__ctx.Tn(Float32Array.from(v, (G) => (G === 4 ? 1 : 0)), 4), 4), B = new Float32Array(o * 2);
    for (let G = 0; G < o; G++) {
        let P = t ? o - 1 - G : G, F = 0.5 + 0.5 * __ctx.xa(P * 0.021, 11.3), X = 0.5 + 0.5 * __ctx.xa(P * 0.021, 57.9);
        ((B[G * 2] = t ? X : F), (B[G * 2 + 1] = t ? F : X));
    }
    function xt(G, P, F, X) {
        let tt = G < 0 ? 0 : G > o - 2 ? o - 2 : G | 0, ot = __ctx.$e(G - tt), wt = E[tt] + (E[tt + 1] - E[tt]) * ot, Bt = Math.abs(P), kt = Bt - wt, Nt = lt[tt], mt = Q[tt] * (1 - Nt), Mt = k[tt] +
            (k[tt + 1] - k[tt]) * ot -
            (T[tt] + (T[tt + 1] - T[tt]) * ot) * __ctx.$e(P, -wt - 0.4, wt + 0.4), gt = Math.min(Bt, wt);
        if (((Mt -= (ta ? 0.003 : 0.0055) * gt * gt), kt < 0.6)) {
            let Yt = (P - 0.79) / 0.27, Xt = (P + 0.79) / 0.27, Ht = P / 0.3, At = (Bt - wt + 0.35) / 0.3, amp = ta ? 0.16 : 1;
            ((Mt +=
                amp *
                    mt *
                    (n ? -0.022 : -0.034) *
                    (Math.exp(-Yt * Yt) + Math.exp(-Xt * Xt)) +
                    amp * mt * (n ? 0 : 0.018) * Math.exp(-Ht * Ht) +
                    amp * mt * (n ? 0.02 : 0.035) * Math.exp(-At * At)),
                (Mt +=
                    amp *
                        ((n ? 0.011 : 0.02) * (0.35 + 0.65 * mt) * __ctx.Yu(F, X) +
                            (n ? 0.018 : 0.026) *
                                (0.3 + 0.7 * mt) *
                                __ctx.Yu(F * 0.23 + 9, X * 0.23))));
        }
        if (kt > 0) {
            let Yt = B[tt * 2 + (P > 0 ? 1 : 0)];
            if (n)
                Mt +=
                    (0.42 + 0.42 * Yt) * __ctx.Gi(0.05, 1.25, kt) +
                        0.05 * __ctx.Yu(F * 0.5, X * 0.5) * __ctx.Gi(0.1, 0.8, kt);
            else if (ta)
                Mt += 0.04 * __ctx.Gi(0, 2.2, kt) * Math.min(kt, 3) + 0.02 * __ctx.Yu(F * 0.5, X * 0.5) * Math.min(kt, 4);
            else {
                let Xt = 0.05 + 0.17 * Yt;
                Mt +=
                    -Xt * __ctx.Gi(0.1, 1.4, kt) +
                        (Xt + 0.12) * __ctx.Gi(1.4, 3, kt) +
                        0.05 * __ctx.Yu(F * 0.4 + 3, X * 0.4) * __ctx.Gi(0, 0.8, kt);
            }
        }
        return Mt;
    }
    function yt(G, P, F, X) {
        let tt = G < 0 ? 0 : G > o - 1 ? o - 1 : G | 0, ot = Math.abs(P) - E[tt];
        if (ot < Z)
            return xt(G, P, F, X);
        let wt = W(F, X);
        if (ot > $)
            return wt;
        let Bt = __ctx.Gi(Z, $, ot);
        return __ctx.cs(xt(G, P, F, X), wt, Bt);
    }
    let it = (G, P) => {
        let F = Math.round((G - R) / z), X = Math.round((P - I) / z);
        return F < 0 || X < 0 || F >= D || X >= D ? -1 : L[X * D + F];
    };
    function at(G, P, F, X) {
        for (let Yt = 0; Yt < 6; Yt++) {
            let Xt = (G - a[F]) * M[F] + (P - l[F]) * _[F], Ht = 1 - f[F] * ((G - a[F]) * -_[F] + (P - l[F]) * M[F]), At = Math.round(Xt / Math.max(0.35, Ht));
            if (!At)
                break;
            At = __ctx.$e(At, -3, 3);
            let ht = __ctx.$e(F + At, 0, o - 1);
            if (ht === F)
                break;
            let Ut = (G - a[F]) ** 2 + (P - l[F]) ** 2;
            if ((G - a[ht]) ** 2 + (P - l[ht]) ** 2 >= Ut) {
                let Rt = __ctx.$e(F + Math.sign(At), 0, o - 1);
                if ((G - a[Rt]) ** 2 + (P - l[Rt]) ** 2 < Ut) {
                    F = Rt;
                    continue;
                }
                break;
            }
            F = ht;
        }
        let tt = G - a[F], ot = P - l[F], wt = tt * -_[F] + ot * M[F], Bt = tt * M[F] + ot * _[F], kt = __ctx.$e(F + Bt / Math.max(0.3, 1 - f[F] * wt), 0, o - 1), Nt = Math.min(o - 2, kt | 0), mt = kt - Nt, Mt = M[Nt] + (M[Nt + 1] - M[Nt]) * mt, gt = _[Nt] + (_[Nt + 1] - _[Nt]) * mt;
        return ((X.s = kt),
            (X.d =
                ((G - a[Nt] - (a[Nt + 1] - a[Nt]) * mt) * -gt +
                    (P - l[Nt] - (l[Nt + 1] - l[Nt]) * mt) * Mt) /
                    Math.hypot(Mt, gt)),
            X);
    }
    let dt = (G, P, F, X = {}) => {
        let tt = it(G, P);
        if (tt < 0) {
            let ot = 1e12;
            if (F != null) {
                tt = __ctx.$e(Math.round(F), 0, o - 1);
                for (let wt = Math.max(0, tt - 80); wt < Math.min(o, tt + 80); wt += 2) {
                    let Bt = (G - a[wt]) ** 2 + (P - l[wt]) ** 2;
                    Bt < ot && ((ot = Bt), (tt = wt));
                }
            }
            else
                for (let wt = 0; wt < o; wt += 2) {
                    let Bt = (G - a[wt]) ** 2 + (P - l[wt]) ** 2;
                    Bt < ot && ((ot = Bt), (tt = wt));
                }
        }
        return at(G, P, tt, X);
    }, ft = { s: 0, d: 0 };
    function Vt(G, P, F) {
        let X = it(G, P);
        if (X >= 0) {
            at(G, P, X, ft);
            let Nt = ft.s, mt = ft.d, Mt = Nt | 0, gt = E[Mt], Yt = Math.abs(mt), Xt = Yt - gt;
            if (((F.s = Nt), (F.d = mt), Xt < $)) {
                let At = M[Mt], ht = _[Mt], Ut = yt(Nt, mt, G, P), Gt = Math.max(0.3, 1 - f[Mt] * mt), Rt = (yt(Nt + 0.12 / Gt, mt, G + At * 0.12, P + ht * 0.12) - Ut) /
                    0.12, U = (yt(Nt, mt + 0.12, G - ht * 0.12, P + At * 0.12) - Ut) / 0.12, Ot = Rt * At - U * ht, ie = Rt * ht + U * At, Dt = 1 / Math.sqrt(1 + Ot * Ot + ie * ie);
                ((F.h = Ut), (F.nx = -Ot * Dt), (F.ny = Dt), (F.nz = -ie * Dt));
                let oe = v[Mt];
                return ((F.surf =
                    Xt > 0.25
                        ? n
                            ? 5
                            : 2
                        : J[Mt] > 0.4
                            ? 7
                            : oe === 4
                                ? Yt < gt - 0.5
                                    ? 4
                                    : 3
                                : oe === 0 && (Xt > -0.55 || Yt < 0.3)
                                    ? 1
                                    : oe),
                    F);
            }
        }
        else
            ((F.s = -1), (F.d = 99));
        let tt = 1.2, ot = W(G, P), wt = (W(G + tt, P) - ot) / tt, Bt = (W(G, P + tt) - ot) / tt, kt = 1 / Math.sqrt(1 + wt * wt + Bt * Bt);
        return ((F.h = ot),
            (F.nx = -wt * kt),
            (F.ny = kt),
            (F.nz = -Bt * kt),
            (F.surf = n ? 5 : ot < i.water - 0.15 ? 7 : 2),
            F);
    }
    let It = {
        id: s,
        name: i.name,
        reverse: t,
        ds: 1,
        n: o,
        x: a,
        y: k,
        z: l,
        tx: M,
        tz: _,
        k: f,
        bank: T,
        hw: E,
        startS: y,
        finishS: w,
        splits: [0.27, 0.52, 0.77].map((G) => Math.round(y + (w - y) * G)),
        length: w - y,
        surfaces: __ctx.KE,
        ground: Vt,
        project: dt,
        terr: W,
        H2: yt,
        notes: [],
        feats: x,
        surfC: v,
        wet: J,
        tar: lt,
        ice: et,
        S2: $,
        water: i.water,
        natural: i.natural,
        terrain: { N: D, gs: z, x0: R, z0: I, H: C, HR: Y, D: A, I: L },
        size: i.size,
    };
    return (yield [0.5, "Pace notes"],
        (It.notes = __ctx.J2(It)),
        e
            ? (yield [0.55, "Trees and people"], yield* __ctx.tx(It))
            : (It.solids = () => { }),
        It);
}
__ctx.Ku = `(function(Gi){const ms=.37163029525032093,Xt=590,_s={halden:{vd:.0016/4,cr:9.5,order:[0,540,180,360],redline:8500,idle:2100,evo:126,evc:384,ivo:338,ivc:590,exA:76e-5,inA:95e-5,runner:[.28,.36,.31,.4],runD:.038,throat:.1,throatD:.05,turbine:{r:.3,t:.92,lp:4600},pipe1:.85,pipe1D:.07,box:.24,boxD:.105,boxLoss:.94,boxLP:6500,tail:.62,tailD:.07,steep:1.5,valveNoise:.022,jet:.55,cylSpread:[1,.89,1.08,.95],cyc:.04,cycIdle:.16,maxBoost:1.75,inRunner:.3,inD:.04,inMode:"plenum",inGain:.55,inLP:1500,struct:[[430,5,.7],[880,6,.9],[1460,7,1],[2150,8,.85],[3150,9,.6],[4700,9,.35]],mech:1,turbo:{f:2350,whistle:1,rush:1,inertia:.16,blow:"vent",blowGain:1},als:1,pops:.9,fuelCut:1,gears:{in:[14,16,19,21,23,25],ratio:[2.86,2.11,1.66,1.34,1.12,.96],pinion:11,drop:37,dropRatio:1.15,level:1.15,prim:.55},ref:.45,gEx:1,gBay:1,gGear:1},vesper:{vd:.002/4,cr:8.6,order:[0,540,180,360],redline:7500,idle:1150,evo:122,evc:378,ivo:346,ivc:588,exA:8e-4,inA:98e-5,runner:[.34,.74,.4,.83],runD:.04,throat:.22,throatD:.052,turbine:{r:.36,t:.86,lp:2300},pipe1:1.35,pipe1D:.066,box:.42,boxD:.165,boxLoss:.86,boxLP:3e3,tail:.95,tailD:.076,steep:1,valveNoise:.018,jet:.4,cylSpread:[1.05,.9,1.04,.93],cyc:.04,cycIdle:.14,maxBoost:1.35,inRunner:.36,inD:.042,inMode:"plenum",inGain:.6,inLP:1100,struct:[[330,4,.9],[690,5,1],[1180,6,.9],[1820,7,.7],[2700,8,.45],[4100,8,.25]],mech:.8,mechTone:.82,turbo:{f:1900,whistle:.8,rush:.9,inertia:.3,blow:"flutter",blowGain:1.25},als:.55,pops:.6,fuelCut:1,gears:{in:[13,15,18,20,23,25],ratio:[3.1,2.2,1.68,1.32,1.07,.9],pinion:9,drop:0,dropRatio:1,level:.8,prim:.4},ref:.35,gEx:1.25,gBay:1,gGear:1},tarn:{vd:.0018/4,cr:11.6,order:[0,540,180,360],redline:9e3,idle:1250,evo:104,evc:402,ivo:318,ivc:616,exA:86e-5,inA:.0011,runner:[.66,.7,.68,.73],runD:.041,throat:.16,throatD:.056,turbine:null,pipe1:1.05,pipe1D:.057,box:.34,boxD:.12,boxLoss:.9,boxLP:5200,tail:.78,tailD:.057,steep:1.5,valveNoise:.022,jet:.6,cylSpread:[1,.96,1.05,.93],cyc:.04,cycIdle:.24,maxBoost:0,inRunner:.31,inD:.045,inMode:"trumpets",inGain:1.5,inLP:9e3,struct:[[520,5,.6],[1050,6,.8],[1700,7,1],[2500,8,.9],[3700,9,.7],[5600,9,.4]],mech:1.5,mechTone:1.13,turbo:null,als:0,pops:.42,fuelCut:0,gears:{in:[17,20,23,26,28,29],ratio:[2.4,1.8,1.45,1.2,1,.9],pinion:8,drop:0,dropRatio:1,level:.95,prim:.5},ref:.1,gEx:4,gBay:1,gGear:1}};class Si{constructor(i){let t=16;for(;t<i+8;)t<<=1;this.b=new Float32Array(t),this.m=t-1,this.w=0}}const Bi={rpm:[0,13e3],thr:[0,1],load:[0,1],boost:[0,1.2],gear:[-1,8],shifting:[0,1],limiter:[0,1],als:[0,1],shaft:[-9e3,9e3],on:[0,1],idle:[0,4e3],redline:[0,13e3],ratio:[0,8],mis:[0,1],knk:[0,1],brk:[0,1],exh:[0,1],exl:[0,1],leak:[0,1],air:[0,1],gbx:[0,1],jam:[0,1],fan:[0,1],det:[0,1],dif:[0,1],crank:[0,1],lev:[0,1]};function Ot(G,i){const t=G.w-i,n=Math.floor(t),u=t-n,l=G.b,a=G.m;return l[n&a]*(1-u)+l[n+1&a]*u}function Rt(G,i,t){return i>G?G<t&&i>=t:i<G&&(t>=G||t<i)}const Oi=13,Ci=.9,Vi=2.5,Ui=2.3,zi=.8,Is=[3.6,3.2,1.2],Xi=[1,.16,.08,.62,.12,.05,.34];class Ns{constructor(i){this.sr=i,this.dt=1/i,this.seed=123456789,this.t={rpm:0,thr:0,load:0,boost:0,gear:0,shifting:0,limiter:0,als:0,shaft:0,on:1,clutch:1,mis:0,knk:0,brk:0,exh:0,exl:0,leak:0,air:0,gbx:0,jam:0,fan:0,det:0,dif:0,crank:0,lev:1},this.rpm=0,this.rpmFrom=0,this.rpmTo=0,this.rampN=1,this.rampI=1,this.sinceMsg=1e9,this.msgInt=i/60,this.thr=0,this.boost=0,this.load=0,this.on=1,this.setCar("halden")}setCar(i){const t=_s[i]||_s.halden,n=this.sr;this.id=i,this.v=t,this.red=t.redline,this.idl=t.idle;const u=t.vd/(t.cr-1),l=.29;this.Vt=new Float64Array(1442),this.Et=new Float64Array(1442),this.It=new Float64Array(1442);for(let x=0;x<1442;x++){const S=x*.5*Math.PI/180,O=1-Math.cos(S)+(1-Math.sqrt(1-l*l*Math.sin(S)**2))/l;this.Vt[x]=u+t.vd*O/2;const H=(K,z)=>{const v=x*.5%720;if(v<=K||v>=z)return 0;const C=Math.sin(Math.PI*(v-K)/(z-K));return Math.min(1,1.25*C*C)};this.Et[x]=t.exA*H(t.evo,t.evc),this.It[x]=t.inA*H(t.ivo,t.ivc)}const a=x=>Math.PI*x*x/4,p=ms*Xt;this.Zr=p/a(t.runD),this.Yr=1/this.Zr,this.Y0=a(t.throatD)/p,this.Y1=a(t.pipe1D)/p,this.Yb=a(t.boxD)/p,this.Yt=a(t.tailD)/p,this.tailA=a(t.tailD),this.Zi=1.2*343/a(t.inD);const y=(x,S)=>x/S*n;this.rD=t.runner.map(x=>y(x,Xt)),this.d0=Math.max(2,y(t.throat,Xt)),this.d1=y(t.pipe1,Xt*.95),this.db=y(t.box,Xt*.88),this.dt2=y(t.tail,Xt*.85),this.iD=[1,1.05,.975,1.03].map(x=>x*t.inRunner/343*n);const b=x=>new Si(x*1.35+64);this.rf=this.rD.map(b),this.rb=this.rD.map(b),this.p0f=b(this.d0),this.p0b=b(this.d0),this.p1f=b(this.d1),this.p1b=b(this.d1),this.bf=b(this.db),this.bb=b(this.db),this.tf=b(this.dt2),this.tb=b(this.dt2),this.if=this.iD.map(b),this.ib=this.iD.map(b);const m=4;this.P=new Float64Array(m).fill(101325),this.m=new Float64Array(m),this.V0=new Float64Array(m),this.Ue=new Float64Array(m),this.Ui=new Float64Array(m),this.bp=new Float64Array(m).fill(-1),this.bd=new Float64Array(m).fill(60),this.bq=new Float64Array(m),this.bs=new Float64Array(m).fill(690),this.unb=new Float64Array(m),this.off=Float64Array.from(t.order),this.ph=13.7,this.pTh=new Float64Array(m),this.lr=new Float64Array(m),this.li=new Float64Array(m),this.lrb=new Float64Array(m),this.dcT=new Float64Array(m);for(let x=0;x<m;x++)this.V0[x]=u+t.vd/2,this.m[x]=101325*this.V0[x]/(287*400),this.pTh[x]=(this.ph+this.off[x])%720;const L=x=>1-Math.exp(-2*Math.PI*x/n);this.kRun=L(7500),this.kPipe=L(8500),this.kTurb=t.turbine?L(t.turbine.lp):1,this.kBox=L(t.boxLP),this.kMouth=L(Xt*.85/(Math.PI*t.tailD)*.62),this.kRad=this.kMouth,this.kIn=L(Math.min(9e3,t.inLP)),this.kInRad=L(343/(Math.PI*t.inD)*.5),this.lT=0,this.lTb=0,this.lb=0,this.lbb=0,this.lm=0,this.lrad=0,this.lp1=0,this.lp1b=0,this.lt=0,this.ltb=0,this.lin=0,this.linr=0,this.dcx=0,this.dcy=0,this.hpN=0,this.hpN2=0,this.jetE=0,this.lj=0,this.lj2=0,this.lj3=0,this.turbN=0,this.nIn1=0,this.nIn2=0,this.inEnv=0;const A=x=>{const S={n:x.length,g:new Float64Array(x.length),a1:new Float64Array(x.length),a2:new Float64Array(x.length),y1:new Float64Array(x.length),y2:new Float64Array(x.length)};return x.forEach(([O,H,K],z)=>{const v=2*Math.PI*Math.min(O,n*.45)/n,C=Math.exp(-v/(2*H));S.a1[z]=2*C*Math.cos(v),S.a2[z]=-C*C,S.g[z]=K*Math.sin(v)*(1-C)*2}),S};this.sb=A(t.struct);const d=t.mechTone||1;this.mb=A([[1850*d,8,.5],[2900*d,10,.8],[4300*d,11,1],[6100*d,12,.8],[8300*d,12,.45]]),this.cb=A([[310,4,.5],[640,5,.8],[1130,6,.9],[1720,6,1],[2480,7,.9],[3560,7,.6],[5200,7,.32]]),this.dPl=new Float64Array(m),this.mechX=0,this.sx=0,this.fuel=0,this.e1=0,this.e2=0,this.e3=0,this.ke1=Math.exp(-1/(n*12e-5)),this.ke2=Math.exp(-1/(n*.0011)),this.ke3=Math.exp(-1/(n*.007)),this.limT=0,this.cutN=0,this.wasThr=0,this.lift=0,this.spool=0,this.tph=0,this.tph2=0,this.tfm=0,this.tb1=0,this.tb2=0,this.fl=0,this.flPh=0,this.flB1=0,this.flB2=0,this.bov=0,this.bv1=0,this.bv2=0,this.rush1=0,this.rush2=0,this.g1=0,this.g2=0,this.g3=0,this.gIn=0,this.gOut=0,this.shaft=0,this.gLoad=0,this.gj=0,this.gN=14,this.gR=2.8,this.gl1=0,this.gate=0,this.wob=0,this.wob2=0,this.T0=0,this.kb=A([[168,5,.5],[296,6,.8],[515,7,1],[905,8,1.05],[1480,8,.85],[2350,9,.55]]),this.fb=A([[640,4,.7],[1150,5,1],[1900,5,.9],[3100,5,.6],[4700,5,.35]]),this.kx=0,this.kl=0,this.fx=0,this.fz=0,this.fanP=0,this.fanV=0,this.fanA=0,this.exo=0,this.lb2=0,this.lr2=0,this.lk1=0,this.lk2=0,this.lkP=0,this.gr1=0,this.gr2=0,this.grE=0,this.stE=0,this.stP=0,this.stF=0,this.lv=1,this.exlS=0,this.wasT=0,this.lvl=.05,this.lvb=.003,this.alsOn=!1,this.bx=0,this.by=0,this.dc1=0,this.dc2=0}set(i){const t=this.t;for(const n in i){const u=+i[n],l=Bi[n];u===u&&l&&(t[n]=u<l[0]?l[0]:u>l[1]?l[1]:u)}if(t.redline>2e3&&(this.red=t.redline),t.idle>300&&(this.idl=t.idle),i.rpm!==void 0&&+i.rpm==+i.rpm){t.crank>.02&&(t.rpm=Math.max(t.rpm,140+95*t.crank));const n=this.sinceMsg;n<this.sr*.2&&n>0&&(this.msgInt+=(n-this.msgInt)*.15),this.rpmFrom=this.rpmTo&&n<this.sr*.5?this.rpmNow():t.rpm,this.rpmTo=t.rpm,this.rampN=Math.max(64,this.msgInt*1.15),this.rampI=0,this.sinceMsg=0}}rpmNow(){const i=Math.min(1,this.rampI/this.rampN);return this.rpmFrom+(this.rpmTo-this.rpmFrom)*i}plan(i){const t=this.t,n=this.v,u=this.rpm/this.red,l=this.thr;let a=1,p=0;const y=l<.06&&this.rpm>this.idl*1.45;t.on||(a=0),(t.limiter||this.rpm>this.red*1.07)&&(this.limT=Math.max(this.limT,1)),this.limT>0&&this.cutN>0&&(a=0),t.shifting&&l>.4&&(a=0);const b=t.als&&n.als>0&&l<.35&&this.rpm>2700;y&&!b&&(n.fuelCut?a=0:a=this.rand()<.3?.3+.45*this.rand():0),b&&(p=1,a=this.rand()<.82?(.55+.5*this.rand())*n.als:0),t.mis>0&&a>.3&&this.rand()<t.mis*(i===2?1.25:.38)&&(a=this.rand()<.3?.35:0,this.fuel=Math.min(1.5,this.fuel+.05+.16*l));const m=Math.max(0,1-this.rpm/(this.idl*2.1))*(1-l),L=n.cyc*(1-.4*l)+n.cycIdle*m+.22*t.brk+.25*t.mis*m;let A=n.cylSpread[i]*(1+L*this.gauss());m>.2&&this.rand()<.035&&(A*=.25),m>.4&&n.als>.5&&this.rand()<.05&&this.bang(2600+6400*this.rand()**2),a<.3&&t.on&&(l>.3||!n.fuelCut||t.limiter||t.shifting)&&(this.fuel=Math.min(1.5,this.fuel+(y?.008+.13*this.lift:.08+.22*l))),this.bq[i]=Math.max(0,a*A),this.bs[i]=p?28+26*this.rand():720-(18+14*u)+3*this.gauss(),this.bd[i]=p?95:48+14*m*2+5*this.gauss(),this.late=p}rand(){let i=this.seed;return i^=i<<13,i^=i>>>17,i^=i<<5,this.seed=i,(i>>>0)*23283064365386963e-26}gauss(){return(this.rand()+this.rand()+this.rand()-1.5)*2}bang(i){this.e1-=i,this.e2+=i,this.e3+=i*.22}process(i,t,n,u){const l=this.v,a=this.t,p=this.sr,y=this.dt,b=this.Vt,m=this.Et,L=this.It,A=this.P,d=this.m,x=this.V0,{Zr:S,Yr:O,Y0:H,Y1:K,Yb:z,Yt:v,Zi:C}=this,j=this.off,nt=1-Math.exp(-u/(p*.014)),I=1-Math.exp(-u/(p*.05));this.sinceMsg+=u;const B=a.limiter?Math.max(a.thr,.6):a.thr;a.thr<.4&&this.wasThr-a.thr>.42&&(this.lift=1,this.onLift(),this.wasThr=a.thr),this.wasThr+=(a.thr-this.wasThr)*(1-Math.exp(-u/(p*.09))),this.lift*=Math.exp(-u/(p*1.1)),this.thr+=(B-this.thr)*nt,this.boost+=((l.maxBoost?a.boost:0)-this.boost)*I,this.load+=(a.load-this.load)*nt,this.gate+=((a.on||this.rpmTo>60?1:0)-this.gate)*I,a.on||(this.fuel=0),this.limT>0?(this.limT-=u/p*9,this.cutPh=(this.cutPh||0)+u/p*15,this.cutPh>1&&(this.cutPh-=1),this.cutN=this.cutPh<.58?1:0):(this.cutN=0,this.cutPh=0);const st=Math.max(.02,this.rpm/this.red),rt=this.thr,o=Math.min(1,.02+rt**1.4),X=101325*(.2+.8*(1-Math.exp(-3*o/(st+.05)))+(l.maxBoost?this.boost*l.maxBoost*(.25+.75*rt):0)),T=X/(287*315),V=a.als&&l.als>0&&rt<.35&&this.rpm>2700,c=.65+(-.92-.65)*Math.pow(o,.55),w=Math.pow(o,.7),e=st*(.25+.75*rt)+(V?.45:0),g=l.turbo?Math.min(1.05,.12+.72*Math.max(this.boost,e*.62)+.2*e):0;l.turbo&&(this.spool+=(g-this.spool)*(1-Math.exp(-u/(p*(g>this.spool?l.turbo.inertia*1.5:l.turbo.inertia*3.6)))));const E=l.gears,R=Math.max(0,Math.min(5,(a.gear||1)-1)),F=a.gear!==0&&!a.shifting?1:0;this.gN=E.in[R],this.gR=a.gear<0?3.2:a.ratio>.3?a.ratio:E.ratio[R];const tt=F||!a.shaft?a.gear===0?a.shaft||0:this.rpmNow()/this.gR:a.shaft;this.shaft+=(tt-this.shaft)*(F?nt:I),this.gLoad+=((F?.13+.87*Math.min(1,Math.abs(a.load)*(.35+.65*rt)+(rt<.1?.34*st:0)):.05)-this.gLoad)*nt;const pt=Math.min(1,this.shaft/5200+st*.35),ot=l.steep*1,dt=1/(101325*.35);this.lv+=(a.lev-this.lv)*nt,this.exo+=(a.exh-this.exo)*I,this.exlS+=(a.exl-this.exlS)*I;const gt=this.exo>.004?this.exo:0,Yt=l.gEx*this.gate*this.lv*(1+1.5*this.exlS),Ft=l.gBay*this.gate*this.lv,jt=l.gGear*this.lv*(a.crank>.02?1:1+Is[0]*a.gbx+Is[1]*a.dif+Is[2]*a.jam),ut=this.fuel>.02?1:0,N=l.pops,U=l.jet,it=l.valveNoise,J=this.sb,ht=this.mb,lt=this.cb,Pt=l.mech*(.35+1.5*st*st)*this.gate;let Y=this.seed;const Mt=Math.PI*2/p,Q=l.turbo,It=Q?Q.f*(.3+.7*this.spool):0,ct=Q?Q.whistle*Math.pow(this.spool,2.4)*.06*(1-.6*a.leak):0,D=Q?Q.rush*this.spool*this.spool*(.25+.75*rt)*.11:0,mt=a.knk*(.4+1.6*st)*(.45+.55*rt),vt=a.brk*(.35+1.1*st),Kt=a.det*Math.max(0,rt-.25)*Vi,f=a.leak*Math.min(1.1,this.boost)*(.35+.65*rt)*zi,s=2.6*a.air,M=1-Math.exp(-u/(p*(a.crank>.02?.05:.16))),W=a.fan>.01;this.stE+=((a.crank>.02?.5+.5*a.crank:0)-this.stE)*M;const q=this.stE>.004?this.stE*this.lv:0;q||(this.stE=0),this.fanA+=(a.fan*(a.on?1:.5)-this.fanA)*I,this.fanV+=((W?34:0)-this.fanV)*(1-Math.exp(-u/(p*1.1)));const _=this.fanA>.01?this.fanA*this.lv:0;a.gbx>.12&&Math.abs(a.shifting-this.wasT)>.5&&(this.grE=Math.min(1,.35+a.gbx)),this.wasT=a.shifting,this.grE*=Math.exp(-u/(p*.11));const Wt=a.gbx>.12?this.grE*a.gbx*1.5+Math.max(0,a.gbx-.45)*.42*this.gLoad*Math.min(1,st*1.6):0,gs=Yt*.5*Math.min(5,Math.pow(Math.max(1e-6,this.lvl)/(l.ref*l.ref),-.22)),Ms=Ft*.5*Math.min(5,Math.pow(Math.max(1e-6,this.lvb)/.03,-.22)),Es=1-.66*Math.max(0,1-rt*2.2)*Math.min(1,Math.max(0,(st-.24)*4))*(V?.5:1),hs=Q?1-Math.exp(-Mt*(800+1500*this.spool)):0,Ds=31-15*(1-Math.min(1,this.fl));for(let Ct=0;Ct<u;Ct++){this.rampI++;const us=this.rampI<this.rampN?this.rampI/this.rampN:1;this.rpm+=(this.rpmFrom+(this.rpmTo-this.rpmFrom)*us-this.rpm)*.006,Y^=Y<<13,Y^=Y>>>17,Y^=Y<<5;const Z=Y*4656612873077393e-25;Y^=Y<<13,Y^=Y>>>17,Y^=Y<<5;const at=Y*4656612873077393e-25;this.wob+=(Z-this.wob)*25e-5,this.wob2+=(this.wob-this.wob2)*4e-4;const ns=Math.max(0,this.rpm)*(1+this.wob2*(st<.3?5:1.1)),Lt=ns*6*y;let Et=this.ph+Lt;Et>=720&&(Et-=720),this.ph=Et;let Ht=0,as=0,Zt=0,_t=0,P=0;for(let r=0;r<4;r++){let k=Et+j[r];k>=720&&(k-=720);const $=this.pTh[r];this.pTh[r]=k;const xt=k*2,wt=xt|0,zs=xt-wt,Jt=b[wt]+(b[wt+1]-b[wt])*zs,wi=m[wt]+(m[wt+1]-m[wt])*zs,ki=L[wt]+(L[wt+1]-L[wt])*zs;let et=A[r];const yi=x[r];if(x[r]=Jt,et*=1+1.33*2*(yi-Jt)/(yi+Jt),Lt>0){if(Rt($,k,l.ivc)&&(this.seed=Y,this.plan(r),Y=this.seed,P+=(.7+.6*Z)*l.cylSpread[r]**6),Rt($,k,l.evc%720)&&(P+=.6+.5*at),mt>0&&(Rt($,k,14)?this.kx+=mt*(r===1?1:r===2?.7*a.knk:.12)*(.75+.5*at*at):Rt($,k,372)&&(this.kx+=mt*(r===1?.42:.1)*(.6+.5*Z*Z))),vt>0&&Rt($,k,l.ivo)){const ft=Z*Z;this.kx+=vt*ft*Ci,P+=vt*(.5+5*ft*Math.abs(at))}if(Kt>0&&Rt($,k,22)&&at>-.35&&(this.fx+=Kt*(.3+Z*Z)),Rt($,k,this.bs[r]%720)&&this.bq[r]>0&&(this.bp[r]=0),Rt($,k,l.evo)&&this.fuel>.02){const ft=this.fuel;if(this.seed=Y,this.rand()<.03+.22*ft){const At=ft*(.35+1*this.rand())*N;this.bang(At*95e3*(a.mis>0?Math.min(1,.1+4*st*st):1)),this.fuel*=.3+.3*this.rand()}else this.fuel*=.985;Y=this.seed}if(V&&Rt($,k,l.evo+30)){this.seed=Y;const ft=this.rand();this.rand()<(this.alsOn?.13:.1)&&(this.alsOn=!this.alsOn),ft<(this.alsOn?.22:.025)*(.4+.6*l.als)&&this.bang((22e3+15e4*Math.pow(this.rand(),2.4))*l.als*(.45+.55*Math.min(1,st*1.4))),Y=this.seed}}let Xs=this.bp[r];if(Xs>=0){const ft=this.bd[r],qt=Xs/ft;if(qt>=1)this.bp[r]=-1;else{const At=Math.min(d[r],.004);et+=(1.33-1)*this.bq[r]*At*155e4*6*qt*(1-qt)*Lt/ft/Jt,this.bp[r]=Xs+Lt}}let ss=et*Jt/(d[r]*287);ss>260?ss>3200&&(ss=3200):ss=260;const vi=this.rD[r],fs=this.rb[r],mh=fs.w,qi=mh-vi,Ys=Math.floor(qi),Ai=qi-Ys;let is=fs.b[Ys&fs.m]*(1-Ai)+fs.b[Ys+1&fs.m]*Ai;this.lrb[r]+=(is-this.lrb[r])*this.kRun,is=this.lrb[r]*.985;let Ps;if(wi>0){const ft=Math.max(8e3,101325+2*is+S*this.Ue[r]),qt=et-ft;let At,zt,Bt,Qt;qt>=0?(zt=et,Bt=ss,Qt=ft/et):(zt=ft,Bt=950,Qt=et/ft);const Fs=Qt<.54?0:(Qt-.54)*2.1739,js=.67*Math.sqrt(Math.max(0,1-Fs*Fs));At=.78*wi*zt/Math.sqrt(287*Bt)*js/(ms*(Math.abs(qt)+600));const ps=1.33*287*Bt*ms*y/Jt,yt=At*(et-101325-2*is)/(1+At*(S+ps));this.Ue[r]=yt,et-=ps*yt,d[r]-=yt*ms*y,Ps=is+S*yt,Ps+=Z*it*S*Math.abs(yt)*(qt>0?1:.4)}else Ps=is*.97,this.Ue[r]=0;const Dt=this.rf[r];Dt.b[Dt.w&Dt.m]=Ps;const Gt=this.ib[r],Pi=Gt.w-this.iD[r],Ks=Math.floor(Pi),Ri=Pi-Ks,Rs=Gt.b[Ks&Gt.m]*(1-Ri)+Gt.b[Ks+1&Gt.m]*Ri;let Ts;if(ki>0){const ft=Math.max(6e3,X+2*Rs-C*this.Ui[r]),qt=ft-et;let At,zt,Bt;qt>=0?(At=ft,zt=315,Bt=et/ft):(At=et,zt=ss,Bt=ft/et);const Qt=Bt<.54?0:(Bt-.54)*2.1739,Fs=.67*Math.sqrt(Math.max(0,1-Qt*Qt)),js=.74*ki*At/Math.sqrt(287*zt)*Fs/(T*(Math.abs(qt)+600)),ps=1.33*287*zt*T*y/Jt,yt=js*(X+2*Rs-et)/(1+js*(C+ps));this.Ui[r]=yt,et+=ps*yt,d[r]+=yt*T*y,Ts=Rs-C*yt,_t+=Math.abs(yt),Ts+=at*.03*C*Math.abs(yt)}else Ts=Rs*.96,this.Ui[r]=0;const St=this.if[r];St.b[St.w&St.m]=Ts,St.w++;const Ti=St.w-this.iD[r],Ws=Math.floor(Ti),Fi=Ti-Ws,ji=St.b[Ws&St.m]*(1-Fi)+St.b[Ws+1&St.m]*Fi;this.li[r]+=(ji-this.li[r])*.55;const Ii=this.li[r];Gt.b[Gt.w&Gt.m]=Ii*c,Gt.w++,Zt+=(ji-Ii*c)*w,d[r]<2e-6&&(d[r]=2e-6),et>4e3?et>26e6&&(et=26e6):et=4e3;const Li=et-A[r];A[r]=et;const Hs=this.dPl[r];this.dPl[r]=Hs+(Li-Hs)*.35,as+=Li-Hs,Dt.w++;const Ei=Dt.w-vi,Zs=Math.floor(Ei),Di=Ei-Zs,bh=Dt.b[Zs&Dt.m]*(1-Di)+Dt.b[Zs+1&Dt.m]*Di;this.lr[r]+=(bh-this.lr[r])*this.kRun,Ht+=this.lr[r]*.985}this.e1*=this.ke1,this.e2*=this.ke2,this.e3*=this.ke3;const bt=(this.e2+this.e1)*(1+.55*at)+this.e3*(.5+Z);Ht=Ht*Es+bt*.5;const es=Ot(this.p0b,this.d0),xs=2*(O*Ht+H*es)/(4*O+H);for(let r=0;r<4;r++){const k=this.rb[r];k.b[k.w&k.m]=xs-this.lr[r]*.985,k.w++}this.p0f.b[this.p0f.w++&this.p0f.m]=xs-es;const Vt=Ot(this.p0f,this.d0),rs=Ot(this.p1b,this.d1);this.lp1b+=(rs-this.lp1b)*this.kPipe;const Nt=this.lp1b*.97;let Gs,Ss;if(l.turbine)this.lT+=(Vt-this.lT)*this.kTurb,Gs=this.lT*l.turbine.t-l.turbine.r*Nt+bt*.3,Ss=Vt*l.turbine.r+Nt*(1-l.turbine.r)*.75;else{const r=2*(H*Vt+K*Nt)/(H+K);Ss=r-Vt,Gs=r-Nt+bt*.25}this.p0b.b[this.p0b.w++&this.p0b.m]=Ss,this.p1f.b[this.p1f.w++&this.p1f.m]=Gs,this.dc1+=(this.lp1-this.dc1)*3e-4;let ws=(this.lp1-this.dc1)*dt*ot;ws=ws/(1+Math.abs(ws))*this.d1*.42;const th=Ot(this.p1f,this.d1-ws);this.lp1+=(th-this.lp1)*this.kPipe;const ks=this.lp1*.975,sh=Ot(this.bb,this.db);this.lbb+=(sh-this.lbb)*this.kBox;const hi=this.lbb*l.boxLoss,ni=2*(K*ks+z*hi)/(K+z);let Bs=ni-ks,ai=ni-hi,ys=0;if(gt){this.lb2+=(ks-this.lb2)*this.kMouth;const r=-.9*this.lb2;Bs+=(r-Bs)*gt,ai*=1-.92*gt;const k=(ks-r)*K*gt;this.lr2+=(k-this.lr2)*this.kRad,ys=k-this.lr2*.985}this.p1b.b[this.p1b.w++&this.p1b.m]=Bs,this.bf.b[this.bf.w++&this.bf.m]=ai;const ih=Ot(this.bf,this.db);this.lb+=(ih-this.lb)*this.kBox;const ei=this.lb*l.boxLoss,hh=Ot(this.tb,this.dt2);this.ltb+=(hh-this.ltb)*this.kPipe;const ri=this.ltb*.975,oi=2*(z*ei+v*ri)/(z+v);this.bb.b[this.bb.w++&this.bb.m]=oi-ei,this.tf.b[this.tf.w++&this.tf.m]=oi-ri,this.dc2+=(this.lt-this.dc2)*3e-4;let vs=(this.lt-this.dc2)*dt*ot;vs=vs/(1+Math.abs(vs))*this.dt2*.42;const nh=Ot(this.tf,this.dt2-vs);this.lt+=(nh-this.lt)*this.kPipe;const li=this.lt*.98;this.lm+=(li-this.lm)*this.kMouth;const ci=-.93*this.lm;this.tb.b[this.tb.w++&this.tb.m]=ci;const Os=(li-ci)*v;this.lrad+=(Os-this.lrad)*this.kRad;const ah=Os-this.lrad*.985,fi=Os/this.tailA*.0045,eh=fi*fi;this.jetE+=(eh-this.jetE)*.25,this.lj+=(Z-this.lj)*.2,this.lj2+=(this.lj-this.lj2)*.06;const pi=this.lj-this.lj2;let ts=ah*15+pi*Math.min(1.6,this.jetE)*U*.34;gt&&(ts+=ys*17+pi*Math.min(1.2,ys*ys*40)*U*.5),ts=ts/(1+.16*Math.abs(ts)),this.dcy=ts-this.dcx+.9985*this.dcy,this.dcx=ts,this.lvl+=(this.dcy*this.dcy-this.lvl)*16e-5;const Cs=this.dcy*gs;i[Ct]=Cs/Math.sqrt(1+Cs*Cs*.75),this.lin+=(Zt-this.lin)*this.kIn,this.linr+=(this.lin-this.linr)*this.kInRad;const Ut=(this.lin-this.linr*.97)*26e-6,rh=Ut*1.25+.55*Ut*Math.abs(Ut)-.1*Ut*Ut*Ut/(1+Ut*Ut*.15);this.inEnv+=(_t-this.inEnv)*.08,this.nIn1+=(at-this.nIn1)*.2,this.nIn2+=(this.nIn1-this.nIn2)*.055;const oh=(this.nIn1-this.nIn2)*this.inEnv*(.25+.75*w)*(l.inMode==="trumpets"?1.5:1);let mi=0,os=0;const lh=as*26e-7*(.5+Z*.12);for(let r=0;r<J.n;r++){const k=J.g[r]*lh+J.a1[r]*J.y1[r]+J.a2[r]*J.y2[r];J.y2[r]=J.y1[r],J.y1[r]=k,mi+=k}this.mechX=this.mechX*.6+P*Pt;let bi=0;const ch=this.mechX*(.6+.5*at)+Z*Pt*.012;for(let r=0;r<ht.n;r++){const k=ht.g[r]*ch+ht.a1[r]*ht.y1[r]+ht.a2[r]*ht.y2[r];ht.y2[r]=ht.y1[r],ht.y1[r]=k,bi+=k}if(this.kx>1e-5||mt+vt+q>0||this.kl>1e-5){this.kl+=(this.kx-this.kl)*.1,this.kx*=.9;const r=this.kl*(1+.35*Z);for(let k=0;k<6;k++){const $=this.kb.g[k]*r+this.kb.a1[k]*this.kb.y1[k]+this.kb.a2[k]*this.kb.y2[k];this.kb.y2[k]=this.kb.y1[k],this.kb.y1[k]=$,os+=$}os*=Oi,os/=1+.8*Math.abs(os)}let ls=0,di=0;if(f>.002&&(this.lkP+=(22+9*this.tfm)/p,this.lkP>1&&(this.lkP-=1),this.lk1+=(Z-this.lk1)*.62,this.lk2+=(this.lk1-this.lk2)*.2,di+=(this.lk1-this.lk2)*f*(.8+.35*Math.sin(6.2832*this.lkP)*a.leak)),Q){this.tfm+=(Z-this.tfm)*.002,this.tph+=It*(1+this.tfm*.1)*Mt,this.tph>6.283185307&&(this.tph-=6.283185307),this.rush1+=(at-this.rush1)*hs,this.rush2+=(this.rush1-this.rush2)*hs*.3;const r=Math.sin(this.tph);if(ls+=(r+.22*Math.sin(2*this.tph+.6))*ct*(1+this.tfm*5)+(this.rush1-this.rush2)*D,this.fl>.02){this.flPh+=Ds/p,this.flPh>=1&&(this.flPh-=1);const k=this.flPh<.08?this.flPh/.08:Math.exp(-(this.flPh-.08)*5.2),$=.045+.17*this.fl*(1-this.flPh*.6);this.flB1+=$*(Z-this.flB1*.55-this.flB2),this.flB2+=$*this.flB1,ls+=this.flB1*k*Math.pow(this.fl,.8)*.75*Q.blowGain,this.fl*=1-2.1*y}if(this.bov>.01){const k=.1+.32*this.bov;this.bv1+=k*(at-this.bv1*.9-this.bv2),this.bv2+=k*this.bv1,ls+=this.bv1*this.bov*.42*Q.blowGain,this.bov*=1-7.5*y}}const gi=(rh+oh)*l.inGain;let kt=gi+mi*11+bi*2.6+ls;if(this.lvb+=(kt*kt-this.lvb)*16e-5,kt=(kt+(gi*(l.inMode==="trumpets"?1:3)+ls)*s)*Ms,kt=kt/(1+.12*Math.abs(kt)),kt+=(os*this.gate+di)*this.lv,q){const r=.5+.5*Math.cos(Et*.069813),k=(a.crank>.02?1:0)*(1-.24*r);this.stF+=(k-this.stF)*(a.crank>.02?.0016:18e-5),this.stP+=(300+130*this.stF)*this.stF*Mt,this.stP>6.283185307&&(this.stP-=6.283185307);const $=this.stP;kt+=q*(.45+.75*r)*((Math.sin($)+.7*Math.sin(2*$+.5)+.55*Math.sin(3*$+1.7)+.3*Math.sin(5*$)+.22*Math.sin(8*$+1))*.05+(Z*.6+at*.4)*.022*(1+Math.sin($)))}else this.stF=0;if(_+Kt>0||this.fx>1e-5){const r=this.fanP;this.fanP+=this.fanV*7*y,this.fanP>=7&&(this.fanP-=7);const k=this.fanP|0;k!==(r|0)&&(this.fx+=_*Xi[k]*(.7+.5*Z*Z)*(this.fanV/34)),this.fx*=.9,this.fz+=(this.fx-this.fz)*.12;let $=0;for(let xt=0;xt<5;xt++){const wt=this.fb.g[xt]*this.fz*(1+.5*at)+this.fb.a1[xt]*this.fb.y1[xt]+this.fb.a2[xt]*this.fb.y2[xt];this.fb.y2[xt]=this.fb.y1[xt],this.fb.y1[xt]=wt,$+=wt}kt+=$*Ui}this.by=kt-this.bx+.9975*this.by,this.bx=kt,t[Ct]=this.by;const Mi=ns/60,Vs=this.shaft/60,Us=this.gLoad;this.gj+=(at-this.gj)*.004,this.gl1+=(Z-this.gl1)*.05;let cs=0;this.gIn+=Mi*Mt,this.gIn>6.283185307&&(this.gIn-=6.283185307,a.gbx>.3&&(cs+=(a.gbx-.3)*(.8+.8*Z*Z)*(.25+Us)*3.4),a.jam&&(cs+=.8*(.25+Us))),this.gOut+=Vs*Mt,this.gOut>6.283185307&&(this.gOut-=6.283185307,a.dif>.02&&(cs+=a.dif*(.5+1.4*at*at)*(.3+Us)*4.5)),this.g1+=Mi*this.gN*Mt*(1+this.gj*.004),this.g1>6.283185307&&(this.g1-=6.283185307),this.g2+=Vs*E.pinion*Mt*(1+this.gj*.003),this.g2>6.283185307&&(this.g2-=6.283185307);const ui=1+(.2+.5*a.gbx)*Math.sin(this.gIn)+(.12+.5*a.dif)*Math.sin(this.gOut+1.1)+this.gj*3+this.gl1*.5,qs=this.gLoad;let As=ui*qs*(Math.sin(this.g1)+.55*Math.sin(2*this.g1+.4)+.3*Math.sin(3*this.g1+1.3)+.14*Math.sin(4*this.g1+2.1))*.8;As+=(1+.25*Math.sin(this.gOut))*(qs*.7+.08)*(Math.sin(this.g2)+.5*Math.sin(2*this.g2)+.3*Math.sin(3*this.g2+.7))*.55,E.drop&&(this.g3+=Vs*E.dropRatio*E.drop*Mt,this.g3>6.283185307&&(this.g3-=6.283185307),As+=ui*qs*(Math.sin(this.g3)+.3*Math.sin(2*this.g3))*.5);const fh=Math.max(0,.5-qs)*P*(.5+Z)*(st<.45?1:.4)*3;if(Wt>.004){this.gr1+=(at-this.gr1)*.45,this.gr2+=(this.gr1-this.gr2)*.1;const r=Math.max(0,Math.sin(this.g1*.5+this.gj*30));cs+=(this.gr1-this.gr2)*Wt*(.35+2.6*r*r)*2.4}let xi=0;const ph=As*pt+fh+cs;for(let r=0;r<lt.n;r++){const k=lt.g[r]*ph+lt.a1[r]*lt.y1[r]+lt.a2[r]*lt.y2[r];lt.y2[r]=lt.y1[r],lt.y1[r]=k,xi+=k}n[Ct]=(xi*1.5+As*pt*.035*E.prim)*E.level*jt*.5}this.seed=Y}onLift(){const i=this.v,t=i.turbo,n=this.boost;this.rpm>this.red*.45&&(this.fuel=Math.min(1.4,this.fuel+.5*i.pops)),!(!t||n<.22)&&(t.blow==="flutter"?(this.fl=Math.min(1,.35+n),this.flPh=0):(this.bov=Math.min(1,.3+n),this.fl=Math.min(.45,n*.4),this.flPh=0))}}const Yi=[{lo:[.5,190],mid:[.46,430,.9],gr:[9,1150,.55,.95],hiss:0,sl:[1.75,520,1,1.9,.45],top:2200,tex:5,loose:.3,stud:0,sq:0},{lo:[.58,165],mid:[.62,350,1],gr:[13,950,.65,1.35],hiss:0,sl:[2.2,410,1.1,2.4,.55],top:2e3,tex:6,loose:.6,stud:0,sq:0},{lo:[.5,120],mid:[.34,330,1.1],gr:[5,700,.7,.26],hiss:.1,sl:[.95,390,1.1,.65,.3],top:1900,tex:5,loose:.06,stud:0,sq:0},{lo:[.56,135],mid:[.46,360,.9],gr:[10,700,.5,.85],hiss:0,sl:[1.35,440,.9,1.5,.35],top:1600,tex:4,loose:.06,stud:.45,sq:.5},{lo:[.32,160],mid:[.24,620,.8],gr:[4,1500,.4,.14],hiss:.06,sl:[.8,900,.7,.5,.2],top:2600,tex:3,loose:0,stud:1,sq:.1},{lo:[.7,105],mid:[.62,290,1.2],gr:[9,460,.6,.55],hiss:.06,sl:[1.2,320,1.2,.9,.25],top:1400,tex:5,loose:.06,stud:0,sq:.32},{lo:[.44,170],mid:[.42,700,.7],gr:[2,1300,.4,.08],hiss:.04,sl:[.7,820,.6,.08,.15],top:2100,tex:2,loose:.02,stud:0,sq:0,squeal:1},{lo:[.52,130],mid:[.5,480,1.1],gr:[9,850,.7,.4],hiss:.22,sl:[1,470,1.1,.75,.4],top:2500,tex:4,loose:.15,stud:0,sq:0,wet:1}],Ki=["lo0","lo1","mid0","mid1","mid2","gr0","gr1","gr2","gr3","hiss","sl0","sl1","sl2","sl3","sl4","top","tex","loose","stud","sq","squeal","wet"],Wi=Ki.length,Js=Yi.map(G=>[...G.lo,...G.mid,...G.gr,G.hiss,...G.sl,G.top,G.tex,G.loose,G.stud,G.sq,G.squeal||0,G.wet||0]),bs=60;class Qs{constructor(i){this.sr=i,this.seed=987654321,this.msg=new Float32Array(bs),this.fresh=0,this.has=!1;const t=()=>({p:Float64Array.from(Js[0]),v:0,s:0,load:0,con:0,brake:0,punct:0,comp:0,ph:Math.random()*6,l1:0,l2:0,b1:0,b2:0,gx:0,gk:.1,g1:0,g2:0,gf:.1,n1:0,n2:0,cv:0,sx:0,tx:0,s1:0,s2:0,sg1:0,sg2:0,sgf:.1,st1:0,st2:0,stx:0,stf:.3,h:0,ch:0,cht:0,wet:0,wn:0,q1:0,q2:0,qp:0,sqp:0,sqf:760,sqn:0,sqa:0,bl:0,bl2:0,brp:0,flap:0,fn:0,om:0,rub:0,shr:0,clk:0,stk:0,r1:0,r2:0,rp:0,cp:0,sp2:0,fs:0,f1:0,f2:0});this.w=[t(),t(),t(),t()];const n=p=>{const y=p.length,b={n:y,a1:new Float64Array(y),a2:new Float64Array(y),g:new Float64Array(y),y1:new Float64Array(y),y2:new Float64Array(y)};return p.forEach(([m,L,A],d)=>{const x=Math.exp(-6.9/(L*i)),S=2*Math.PI*Math.min(m,i*.45)/i;b.a1[d]=2*x*Math.cos(S),b.a2[d]=-x*x,b.g[d]=A*Math.sin(S)}),b},u=p=>n([[182,.075,.55],[267,.06,.6],[391,.055,.8],[548,.045,.9],[790,.04,1],[1130,.035,1],[1610,.026,.8],[2280,.02,.55],[3150,.014,.34],[4600,.01,.16]].map(([y,b,m])=>[y*p,b,m]));this.arch=[u(1),u(1.063)];const l=p=>n([[47,.16,1.2],[71,.15,1.2],[104,.12,1],[149,.1,.8],[221,.08,.55],[333,.06,.4],[515,.05,.28]].map(([y,b,m])=>[y*p,b,m]));this.thud=[l(1),l(1.045)],this.roof=n([[320,.03,.4],[610,.028,.7],[980,.024,.9],[1520,.018,1],[2350,.012,.9],[3700,.008,.7],[5400,.006,.5]]);const a=p=>n([[205,.06,.9],[424,.07,1],[790,.06,.9],[1270,.05,.7],[2150,.035,.55],[3480,.02,.35]].map(([y,b,m])=>[y*p,b,m]));this.clonk=[a(1),a(1.09)],this.cq=[0,0],this.cs=[0,0],this.con=0,this.mw=[new Float64Array(10).fill(1),new Float64Array(10).fill(1)],this.rattle=0,this.rt1=0,this.rt2=0,this.speed=0,this.rain=0,this.inside=0,this.level=0,this.wL=[0,0,0,0],this.wR=[0,0,0,0],this.gust=0,this.gust2=0,this.pend=new Float64Array(8),this.hp=new Float64Array(12),this.pt=Array.from({length:3},()=>({x:1,a:0,b:0,y:0})),this.rh=0,this.rh2=0,this.wt=new Float64Array(4),this.stoneL=0,this.stoneR=0,this.kick=1}rand(){let i=this.seed;return i^=i<<13,i^=i>>>17,i^=i<<5,this.seed=i,(i>>>0)*23283064365386963e-26}patch(i,t){return i.x+=t,i.x>=1&&(i.x-=Math.floor(i.x),i.a=i.b,i.b=2*this.rand()-1),i.y=i.a+(i.b-i.a)*i.x*i.x*(3-2*i.x)}set(i){this.msg.set(i.length>bs?i.subarray(0,bs):i);for(let t=0;t<bs;t++)Math.abs(this.msg[t])<1e3||(this.msg[t]=0);this.has=!0,this.fresh=1}process(i,t){const[n,u,l,a,p,y]=i,b=this.sr,m=this.msg,L=this.w,A=6.283185307/b,d=1-Math.exp(-t/(b*.022)),x=1-Math.exp(-t/(b*.035));this.speed+=(m[0]-this.speed)*d,this.rain+=(m[1]-this.rain)*d*.3,this.inside+=(m[2]-this.inside)*d,this.level+=(m[3]-this.level)*d;const S=Math.max(0,Math.min(90,this.speed)),O=Math.max(0,Math.min(1,this.level));for(let w=0;w<4;w++){const e=L[w],g=4+w*9,E=Js[Math.max(0,Math.min(7,m[g]|0))];for(let F=0;F<Wi;F++)e.p[F]+=(E[F]-e.p[F])*x;e.v+=(Math.abs(m[g+1])-e.v)*d,e.s+=(Math.min(25,Math.abs(m[g+2]))-e.s)*d,e.load+=(Math.min(2,m[g+3])-e.load)*d,e.con+=(m[g+4]-e.con)*Math.min(1,d*2),e.brake+=(m[g+6]-e.brake)*d,e.punct=m[g+7],e.om=Math.abs(m[g+8]||e.v*3.1);const R=40+w*5;if(e.rub+=(Math.min(1,m[R])-e.rub)*d,e.shr+=(Math.min(1,m[R+1])-e.shr)*d,e.clk=m[R+2],e.stk=m[R+3],e.rub<.003&&(e.rub=0),e.cv+=(Math.min(1.5,Math.abs(m[g+5])*2.2)-e.cv)*d,this.fresh){const F=Math.abs(m[g+5]);if(F>.3){const tt=Math.min(2.4,(F-.3)*.8);this.pend[w]=Math.max(this.pend[w],tt)}e.stk>.03&&F>.16&&(this.pend[4+w]=Math.max(this.pend[4+w],e.stk*Math.min(1.5,.2+(F-.16)*.75)))}}this.fresh=0;const[H,K]=this.arch,[z,v]=this.thud,C=this.roof,j=this.hp,nt=Math.pow(Math.min(1.4,S/40),2.1)*.36,I=Math.min(.25,A*(170+S*13)),B=Math.min(.5,A*(600+S*26)),st=A*2600,rt=S*t/b,o=this.patch(this.pt[0],rt/24),h=[this.patch(this.pt[1],rt/3.1),this.patch(this.pt[2],rt/3.7)],X=new Array(4),T=this.mw[0],V=this.mw[1];for(let w=0;w<4;w++){const e=L[w],g=e.p,E=Math.min(1.5,e.v/28),R=Math.sqrt(Math.max(0,e.load))*e.con*(1-.75*e.shr),F=Math.min(1.3,e.s*e.s/(e.s+3+.1*e.v)/6.2),tt=Math.pow(10,g[16]*(o*.55+h[w&1]*.45)/20),pt=tt*tt,ot=1/(1+.45*E),dt=Math.pow(E,.9)*ot;X[w]={lo:g[0]*dt*R*1.3*(.7+.55*e.cv)*Math.sqrt(tt),klo:Math.min(.4,A*g[1]*(.7+.6*E)),mid:g[2]*Math.pow(E,1.15)*ot*R*1.6*tt,km:Math.min(.6,A*g[3]*(.75+.5*E)),qm:g[4],gp:Math.min(.06,g[5]*e.v/b),gf:A*g[6],gs:g[7],gg:g[8]*R*(.25+.75*Math.sqrt(E))*ot*6*pt,top:Math.min(.8,A*g[15]*(1+.45*Math.min(1,F))),hiss:g[9]*Math.pow(E,1.4)*R*.5,sl:g[10]*Math.pow(F,.8)*R*2.6,ksl:Math.min(.7,A*g[11]*(.8+.45*F)),qsl:g[12],sgp:Math.min(.08,(60+34*e.s)*g[13]/b*(F>.02?1:0)),sgg:g[13]*Math.sqrt(F)*F**.3*R*3.2,chat:g[14],stone:Math.min(.004,g[17]*(e.v*.75+e.s*2.6*(e.v>.5||e.s>1.5?1:0))*e.con/b*.85),stA:.25+.75*Math.min(1.2,(e.v+e.s)/24),stud:Math.min(.12,g[18]*e.v*36/b),stg:g[18]*R*(.35+.65*Math.min(1,E+F))*.3,sq:g[19]*R*Math.min(1,e.s/2.5)*Math.max(0,1-e.s/14),squeal:g[20]*R*Math.max(0,Math.min(1,(e.s-1.2)/3))*.5,wet:g[21]*e.con*Math.min(1.6,(e.v/14)**1.4),brk:e.brake*Math.min(1,e.v/6)*(e.v>.3?1:0),rub:e.rub*Math.min(1,e.om/18)*.55,kr:Math.min(.5,A*(420+22*Math.min(60,e.om))),rw:1.3-1.9*e.rub,fa:e.shr>.9?0:(1+.6*e.shr)*(e.v<3?e.v/3:1)*(.62+.38*E),rag:e.shr>.15&&e.shr<.93?e.shr:0,clk:e.clk*Math.min(1,e.om/5)*(.45+.55*Math.min(1,e.load))}}let c=this.seed;for(let w=0;w<t;w++){let e=0,g=0,E=0,R=0,F=0,tt=0,pt=0,ot=0;for(let f=0;f<4;f++){const s=L[f],M=X[f];c^=c<<13,c^=c>>>17,c^=c<<5;const W=c*4656612873077393e-25;c^=c<<13,c^=c>>>17,c^=c<<5;const q=(c>>>0)*23283064365386963e-26;s.l1+=(W-s.l1)*M.klo,s.l2+=(s.l1-s.l2)*M.klo;const _=s.l2*M.lo*5.5;s.b1+=M.km*(2*q-1-s.b1*M.qm-s.b2),s.b2+=M.km*s.b1;const Wt=s.b1*M.mid;if(q<M.gp){const P=q/M.gp,bt=P*P;s.gx+=(.22+2.6*bt*bt)*(W>0?1:-1),s.gk=.3-.2*P,s.gf=M.gf*(1.35-.75*P)*(1-M.gs*.5+M.gs*Math.abs(W))}const gs=s.gx*s.gk;s.gx-=gs,s.g1+=s.gf*(gs-s.g1*.8-s.g2),s.g2+=s.gf*s.g1;const Ms=s.g1*M.gg,Es=W*M.hiss;s.cht-=1,s.cht<=0&&(s.cht=b*(.016+.07*q),s.cta=.35+1.1*Math.abs(W)),s.ch+=((s.cta||1)-s.ch)*.0022;let hs=0;if(1-q<M.sgp){const P=(1-q)/M.sgp;hs=(.4+3*P*P*P)*(W>0?1:-1),s.sgf=M.ksl*(.7+1.3*Math.abs(W))}s.sg1+=s.sgf*(hs-s.sg1*.8-s.sg2),s.sg2+=s.sgf*s.sg1,s.s1+=M.ksl*(W-s.s1*M.qsl-s.s2),s.s2+=M.ksl*s.s1;const Ds=(s.s1*M.sl+s.sg1*M.sgg)*(1-M.chat+M.chat*s.ch);let Ct=0;q>.5&&(q-.5)*2<M.stud&&(Ct=.4+1.2*Math.abs(W),s.stf=.2+.14*Math.abs(W)),s.stx+=(Ct-s.stx)*.3,s.st1+=s.stf*(s.stx*5-s.st1*.5-s.st2),s.st2+=s.stf*s.st1;const us=s.st1*M.stg;let Z=0;if(M.sq>.005){s.sqp+=(38+70*s.ch)/b;let P=0;s.sqp>=1&&(s.sqp-=1,P=.6+.8*Math.abs(W),s.q0=A*(820+700*q));const bt=s.q0||.15;s.q1+=bt*(P-s.q1*.14-s.q2),s.q2+=bt*s.q1,Z=s.q1*M.sq*.8}let at=0;M.squeal>.003&&(s.sqn+=(W-s.sqn)*.01,s.sqa+=A*(620+160*s.ch+26*f)*(1+s.sqn*.5),s.sqa>6.283185307&&(s.sqa-=6.283185307),at=(Math.sin(s.sqa)+.5*Math.sin(2*s.sqa+.5)+.28*Math.sin(3*s.sqa))*M.squeal*.2*s.ch);let ns=0;M.wet>.004&&(s.wet+=(W-s.wet)*.3,s.wn+=(s.wet-s.wn)*.03,ns=(s.wet-s.wn)*M.wet*(.55+.6*s.ch)*.5);let Lt=0;if(M.brk>.01&&(s.ph+=s.om/b,s.ph>6.283185307&&(s.ph-=6.283185307),s.bl+=(W-s.bl)*.13,s.bl2+=(s.bl-s.bl2)*.16,Lt=s.bl2*M.brk*.135*(1+.6*Math.sin(s.ph)),s.v<7&&(s.brp+=A*(2240+f*170),s.brp>6.283185307&&(s.brp-=6.283185307),Lt+=(Math.sin(s.brp)+.15*Math.sin(2*s.brp))*M.brk*.013*(1-s.v/7)*s.ch)),s.punct>.5&&s.v>.4){if(s.flap+=s.om/6.283185307/b,s.flap>=1){s.flap-=1,s.fn=Math.min(1,M.fa);const P=(.55+.5*q)*M.fa;f&1?(ot+=P*3.2,tt+=P*1.3):(pt+=P*3.2,F+=P*1.3)}s.fn*=1-26/b}else s.fn&&(s.fn*=1-60/b,s.fn<.002&&(s.fn=0));if(M.rag&&s.v>.4){if(s.sp2+=s.om/b*(2.3+1.2*s.ch)/6.283185307,s.sp2>=1&&(s.sp2-=1,q<.8)){const P=M.rag*(.2+1.1*q*q);s.fs=P,f&1?(tt+=P*1.9,ot+=P*.8):(F+=P*1.9,pt+=P*.8)}s.fs*=1-60/b}else s.fs=0;let Et=0;if(M.rub>.002){s.rp+=s.om/b,s.rp>6.283185307&&(s.rp-=6.283185307);const P=Math.cos(s.rp)+.25*Math.cos(3*s.rp+f)-M.rw+.6;P>0&&(s.r1+=(W-s.r1)*M.kr,s.r2+=(s.r1-s.r2)*M.kr,Et=(s.r1*.7+s.r2*1.5)*Math.min(1,P)*M.rub*5)}if(M.clk>.02&&(s.cp+=s.om/6.283185307*(2.6+.9*s.ch)/b,s.cp>=1&&(s.cp-=1,q<.82))){const P=M.clk*(.35+.9*q)*1.9;this.cq[f&1]+=P,this.con=1}this.pend[4+f]>0&&q<.006&&(this.cq[f&1]+=this.pend[4+f]*1.9,f&1?ot+=this.pend[4+f]*.7:pt+=this.pend[4+f]*.7,this.pend[4+f]=0,this.con=1),s.f1+=((s.fn>.002?s.fn*s.fn*W:0)-s.f1)*.1,s.f2+=(s.f1-s.f2)*.1;const Ht=s.fs>.002?s.fs*W*.5*s.con:(s.f1*8+s.f2*6)*s.con;if(q>.2&&q-.2<M.stone){const P=(q-.2)/M.stone,bt=(.16+1.15*P*P*P*P)*M.stA,es=.5+.5*W,xs=this.mw[f&1];let Vt=c;for(let rs=0;rs<10;rs++){Vt=Math.imul(Vt,1103515245)+12345|0;const Nt=(Vt>>>12&1023)/1023;xs[rs]=.12+1.6*Nt*Nt}f&1?(tt+=bt,F+=bt*.25*es,ot+=bt*.25):(F+=bt,tt+=bt*.25*es,pt+=bt*.25)}if(this.pend[f]>0&&q<.004){const P=this.pend[f];this.pend[f]=0,f&1?(ot+=P,pt+=P*.4,tt+=P*.1):(pt+=P,ot+=P*.4,F+=P*.1),this.rattle=Math.min(1,this.rattle+P*.4)}s.n1+=(Wt+Es+Ds+ns-s.n1)*M.top,s.n2+=(s.n1-s.n2)*M.top;const as=s.n2,Zt=_*.95+as+Ms+us+Z+at+Lt+Ht+Et,_t=_*1+as*.42+Ms*.3+us*.28+Z*.5+at*.4+Lt*.8+Ht*1.2+Et*.75;f&1?(g+=Zt,e+=Zt*.32,R+=_t,E+=_t*.45):(e+=Zt,g+=Zt*.32,E+=_t,R+=_t*.45)}this.stoneL+=(F*.75-this.stoneL)*.19,this.stoneR+=(tt*.75-this.stoneR)*.19;let dt=0,gt=0;const Yt=this.stoneL,Ft=this.stoneR;for(let f=0;f<10;f++){let s=H.g[f]*T[f]*Yt+H.a1[f]*H.y1[f]+H.a2[f]*H.y2[f];H.y2[f]=H.y1[f],H.y1[f]=s,dt+=s,s=K.g[f]*V[f]*Ft+K.a1[f]*K.y1[f]+K.a2[f]*K.y2[f],K.y2[f]=K.y1[f],K.y1[f]=s,gt+=s}this.t0=(this.t0||0)+(pt*1-(this.t0||0))*.025,this.t1=(this.t1||0)+(ot*1-(this.t1||0))*.025;let jt=0,ut=0;for(let f=0;f<7;f++){let s=z.g[f]*this.t0+z.a1[f]*z.y1[f]+z.a2[f]*z.y2[f];z.y2[f]=z.y1[f],z.y1[f]=s,jt+=s,s=v.g[f]*this.t1+v.a1[f]*v.y1[f]+v.a2[f]*v.y2[f],v.y2[f]=v.y1[f],v.y1[f]=s,ut+=s}c^=c<<13,c^=c>>>17,c^=c<<5;const N=c*4656612873077393e-25;c^=c<<13,c^=c>>>17,c^=c<<5;const U=c*4656612873077393e-25;let it=0,J=0;if(this.con){const f=this.clonk[0],s=this.clonk[1],M=this.cs,W=this.cq;M[0]+=(W[0]-M[0])*.16,M[1]+=(W[1]-M[1])*.16,W[0]*=.8,W[1]*=.8;for(let q=0;q<6;q++){let _=f.g[q]*M[0]+f.a1[q]*f.y1[q]+f.a2[q]*f.y2[q];f.y2[q]=f.y1[q],f.y1[q]=_,it+=_,_=s.g[q]*M[1]+s.a1[q]*s.y1[q]+s.a2[q]*s.y2[q],s.y2[q]=s.y1[q],s.y1[q]=_,J+=_}}let ht=0;this.rattle>.003&&(this.rattle*=1-22/b,this.rt1+=.42*(N*(U>.75?1:0)-this.rt1*.3-this.rt2),this.rt2+=.42*this.rt1,ht=this.rt1*this.rattle*.5);const lt=e+dt*.16+jt*.25+it*.42+J*.15,Pt=g+gt*.16+ut*.25+J*.42+it*.15,Y=E+dt*.95+jt*1.15+ht+it+J*.5,Mt=R+gt*.95+ut*1.15+ht*.8+J+it*.5;j[0]=lt-j[1]+.996*j[0],j[1]=lt,j[2]=Pt-j[3]+.996*j[2],j[3]=Pt,j[4]=Y-j[5]+.996*j[4],j[5]=Y,j[6]=Mt-j[7]+.996*j[6],j[7]=Mt;let Q=j[0]*.55;n[w]=O*Q/(1+.28*Math.abs(Q)),Q=j[2]*.55,u[w]=O*Q/(1+.28*Math.abs(Q)),Q=j[4]*.55,l[w]=O*Q/(1+.28*Math.abs(Q)),Q=j[6]*.55,a[w]=O*Q/(1+.28*Math.abs(Q)),this.gust+=(N-this.gust)*6e-4,this.gust2+=(this.gust-this.gust2)*6e-4;const It=1+Math.max(-.6,Math.min(.9,this.gust2*38)),ct=this.wL,D=this.wR;ct[0]+=(N-ct[0])*I,ct[1]+=(ct[0]-ct[1])*I,ct[2]+=(U-ct[2])*B,ct[3]+=(ct[2]-ct[3])*B*.35,D[0]+=(U-D[0])*I,D[1]+=(D[0]-D[1])*I,D[2]+=(N-D[2])*B,D[3]+=(D[2]-D[3])*B*.35;const mt=this.wt;mt[0]+=(ct[2]-ct[3]-mt[0])*st,mt[1]+=(D[2]-D[3]-mt[1])*st;let vt=(ct[1]*7+mt[0]*.75)*nt*It,Kt=(D[1]*7+mt[1]*.75)*nt*It;if(this.rain>.004){const f=(60+1500*this.rain)*(1+S*.02)/b;c^=c<<13,c^=c>>>17,c^=c<<5;const s=(c>>>0)*23283064365386963e-26;let M=0;if(s<f){const _=s/f;M=(.2+2.2*_*_*_*_)*(.5+.5*this.rain)}let W=0;for(let _=0;_<7;_++){const Wt=C.g[_]*M*.085+C.a1[_]*C.y1[_]+C.a2[_]*C.y2[_];C.y2[_]=C.y1[_],C.y1[_]=Wt,W+=Wt}this.rh+=(N-this.rh)*.15,this.rh2+=(this.rh-this.rh2)*.06;const q=(this.rh-this.rh2)*this.rain*.3;vt+=W*this.inside*.8+q*(1-.75*this.inside),Kt+=W*this.inside*.62+q*(1-.75*this.inside)*.9}j[8]=vt-j[9]+.995*j[8],j[9]=vt,j[10]=Kt-j[11]+.995*j[10],j[11]=Kt,p[w]=O*j[8],y[w]=O*j[10]}if(this.seed=c,this.con){let w=this.cq[0]+this.cq[1];for(const e of this.clonk)for(let g=0;g<6;g++)w+=Math.abs(e.y1[g])+Math.abs(e.y2[g]);w<1e-5&&(this.con=0)}}}class $s{constructor(i){this.sr=i,this.la=Math.round(i*.004);const t=this.la+1;this.bl=new Float32Array(t),this.br=new Float32Array(t),this.i=0,this.env=0,this.g=1,this.gs=1,this.hold=1,this.cnt=0,this.rel=1-Math.exp(-1/(i*.11)),this.att=1-Math.exp(-1/(i*.0011)),this.hx=[0,0,0,0],this.rms=0,this.ceil=.891,this.th=.16,this.out=1,this.q=new Float32Array(t).fill(1),this.maxRed=1}process(i,t,n,u,l){const a=this.bl.length,p=1-Math.exp(-1/(this.sr*.12));for(let y=0;y<l;y++){let b=i?i[y]:0,m=t?t[y]:b;Math.abs(b)<64||(b=0),Math.abs(m)<64||(m=0);const L=this.hx,A=1-82/this.sr;let d=b-L[0]+A*L[1];L[0]=b,L[1]=d,b=d,d=m-L[2]+A*L[3],L[2]=m,L[3]=d,m=d,this.rms+=((b*b+m*m)*.5-this.rms)*p;const x=Math.sqrt(this.rms),S=x>this.th?Math.pow(this.th/x,.45):1;b*=S,m*=S;const O=this.i,H=this.bl[O],K=this.br[O];this.bl[O]=b,this.br[O]=m;const z=Math.max(Math.abs(b),Math.abs(m)),v=z>this.ceil?this.ceil/z:1;if(this.q[O]=v,this.i=O+1===a?0:O+1,v<this.hold||this.cnt<=0)if(v<this.hold)this.hold=v,this.cnt=a;else{let I=1;for(let B=0;B<a;B++)this.q[B]<I&&(I=this.q[B]);this.hold=I,this.cnt=I<1?a>>2:64}else this.cnt--;this.gs+=(this.hold-this.gs)*(this.hold<this.gs?this.att*1.6:this.rel);let C=H*this.gs,j=K*this.gs;const nt=.985;C=C>nt?nt:C<-nt?-nt:C,j=j>nt?nt:j<-nt?-nt:j,n[y]=C,u[y]=j,this.gs<this.maxRed&&(this.maxRed=this.gs)}}}const $t=72,Hi=56,ti=6,Tt=14,Zi=[[44,.34,.95],[57,.32,1.05],[71,.28,1],[88,.24,.85],[118,.2,.62],[149,.17,.5],[196,.14,.4],[255,.12,.32],[330,.1,.25],[410,.09,.19]],Ls=[{m:[[238,.05,.35],[412,.07,.5],[694,.08,.7],[1083,.07,.85],[1722,.06,.95],[2684,.05,.85],[4105,.035,.6],[6120,.02,.35]],ring:.8,raw:.62,sq:1,low:1,h:1.5},{m:[[310,.04,.4],[540,.05,.6],[905,.06,.9],[1410,.055,1],[2230,.045,.95],[3480,.035,.7],[5250,.025,.5],[7600,.015,.3]],ring:.75,raw:.6,sq:.6,low:.6,h:1.5},{m:[[176,.022,.8],[333,.018,1],[561,.015,1],[905,.012,.8],[1503,.009,.55],[2610,.006,.35],[4200,.004,.15],[6e3,.003,.05]],ring:.62,raw:.72,sq:0,low:.5,h:1.1},{m:[[205,.1,.5],[405,.2,.9],[720,.22,1],[1130,.2,.9],[1780,.16,.8],[2650,.12,.6],[3700,.08,.4],[5200,.05,.25]],ring:1,raw:.5,sq:.8,low:1.5,h:1.1},{m:[[95,.03,1],[170,.025,.9],[290,.02,.6],[480,.014,.4],[800,.01,.2],[1300,.007,.1],[2100,.005,.05],[3300,.004,.02]],ring:.8,raw:.3,sq:0,low:1,h:.25}],si=[{n:[.55,1900],g:[55,1,.55],h:.2,s:.1,r:.8},{n:[.68,1350],g:[80,1,.42],h:.22,s:.03,r:1},{n:[.42,850],g:[9,.35,.35],h:.16,s:0,r:.7},{n:[.5,1150],g:[8,.25,.4],h:.14,s:.03,r:.5},{n:[.38,3e3],g:[5,.3,.7],h:.4,s:.16,r:.25},{n:[.55,620],g:[3,.18,.3],h:.2,s:0,r:.55},{n:[.74,3800],g:[150,.36,.75],h:.32,s:.55,r:.5},{n:[.45,700],g:[16,.4,.45],h:.3,s:0,r:.8},{n:[.6,3200],g:[14,.5,.75],h:.18,s:1,r:.45},{n:[.62,2600],g:[42,.85,.7],h:.22,s:.32,r:.8},{n:[.55,1500],g:[20,.7,.5],h:.1,s:.05,r:.7}];function ds(G){const i=G<0?-G:G;if(i<=.85)return G;const t=.85+.75*(1-Math.exp((.85-i)/.75));return G<0?-t:t}class ii{constructor(i){this.sr=i,this.seed=24036583,this.pcm=null,this.cls=[],this.own={},this.last=[];const t=l=>new Float64Array(l),n=$t;this.on=new Uint8Array(n),this.pos=t(n),this.end=t(n),this.rate=t(n),this.wait=t(n),this.lp=t(n),this.z=t(n),this.gl=t(n),this.gr=t(n),this.gi=t(n),this.bus=new Uint8Array(n),this.k=t(n),this.fi=t(n),this.fo=t(n),this.fd=t(n),this.rel=t(n),this.rs=t(n),this.lev=t(n),this.pan=t(n),this.live=0,this.stolen=0,this.most=0,this.B=Array.from({length:8},()=>new Float64Array(128));const u=l=>{const a=l.length,p={n:a,a1:t(a),a2:t(a),g:t(a),y1:t(a),y2:t(a)};return l.forEach(([y,b,m],L)=>{const A=2*Math.PI*Math.min(y,i*.45)/i,d=Math.exp(-6.9/(b*i));p.a1[L]=2*d*Math.cos(A),p.a2[L]=-d*d,p.g[L]=m*Math.sin(A)}),p};this.shell=u(Zi),this.pk=t(16),this.pn=t(16).fill(1),this.pa=t(16),this.pw=0,this.pl=0,this.pushOn=0,this.mats=Ls.map(l=>{const a=u(l.m);for(let p=0;p<a.n;p++)a.g[p]=1.41*l.m[p][2]*Math.sqrt(1-Math.exp(-13.8/(l.m[p][1]*i)))*Math.sin(6.2832*Math.min(l.m[p][0],i*.45)/i);return a}),this.sl=Array.from({length:ti},()=>({mat:0,gr:0,lev:0,v:0,pan:0,hold:0,env:0,sp:0,ing:1,y1:t(8),y2:t(8),c:t(8),g:t(8),ft:t(8).fill(1),gt:t(8).fill(1),f:t(8).fill(1),a:t(8).fill(1),tune:1,n1:0,n2:0,g1:0,g2:0,gk:.3,r1:0,r2:0,h:0,ch:.6,ct:.6,cn:0,sq:0,sf:900,sa:0,st:0})),this.Rf=0,this.Rs=0,this.cp=0,this.cl=1,this.soft=0,this.par=t(8),this.ps=t(8),this.bp=t(Tt),this.bi=t(Tt),this.bk=t(Tt),this.ba=t(Tt),this.bd=t(Tt),this.bg=t(Tt),this.nb=0,this.s1=0,this.s2=0,this.w1=0,this.w2=0,this.fl=0,this.wd=0,this.d=t(12),this.hp=t(8),this.idle=!0}rand(){let i=this.seed;return i^=i<<13,i^=i>>>17,i^=i<<5,this.seed=i,(i>>>0)*23283064365386963e-26}msg(i){if(i.bank){const t=i.bank;this.pcm=t.pcm,this.cls=t.list,this.own={},t.names.forEach((n,u)=>{this.own[n]=u}),this.last=t.list.map(()=>-1)}if(i.reset&&this.reset(),i.seed&&(this.seed=i.seed|1),i.ev)for(let t=0;t+8<=i.ev.length;t+=8)this.run(i.ev,t)}reset(){for(let i=0;i<$t;i++)this.on[i]&&!this.rs[i]&&(this.rs[i]=1/(this.sr*.02));this.Rf=this.Rs=0;for(const i of this.sl)i.hold=0;this.par.fill(0),this.pa.fill(0)}run(i,t){for(let n=t;n<t+8;n++)Math.abs(i[n])<1e6||(i[n]=0);switch(i[t]){case 1:this.play(i[t+1]|0,i[t+2],i[t+3],i[t+4],i[t+5],i[t+6],i[t+7]);break;case 2:this.crunch(i[t+1],i[t+2],i[t+3],i[t+4]);break;case 3:this.push(i[t+1],i[t+2],i[t+3]);break;case 4:{const n=this.sl[i[t+1]|0];if(!n)break;const u=Math.max(0,Math.min(Ls.length-1,i[t+2]|0));n.mat!==u&&(n.env<.01&&(n.y1.fill(0),n.y2.fill(0)),n.mat=u),n.env<.001&&(n.tune=Math.max(.6,Math.min(1.6,2*(i[t+2]-u)))*(.82+.36*this.rand())),n.gr=Math.max(0,Math.min(si.length-1,i[t+3]|0)),n.lev=i[t+4],n.v=Math.max(0,i[t+5]),n.pan=i[t+6],n.hold=i[t+7]*this.sr,this.idle=!1;break}case 5:for(let n=0;n<7;n++)this.par[n]=Math.max(0,i[t+1+n]);this.idle=!1;break}}play(i,t,n,u,l,a,p,y=-1,b=0){const m=this.cls[i];if(!this.pcm||!m||!(t>.0015))return-1;let L=m.length>>1,A=this.rand()*L|0;if(A===this.last[i]&&(A=(A+1)%L),this.last[i]=A,this.live>=Hi){let K=-1,z=1e9;for(let v=0;v<$t;v++)if(this.on[v]&&!this.rs[v]){const C=this.lev[v];C<z&&(z=C,K=v)}if(K>=0&&z<t*.5)this.rs[K]=1/(this.sr*.004),this.live--,this.stolen++;else return this.stolen++,-1}let d=0;for(;d<$t&&this.on[d];)d++;if(d===$t)return-1;const x=this.sr;this.idle=!1,this.live++,this.live>this.most&&(this.most=this.live),n=Math.max(.3,Math.min(3,n||1));const S=m[A*2],O=m[A*2+1];this.on[d]=1,this.rate[d]=n,this.pos[d]=S,this.end[d]=S+O-2,this.k[d]=0,this.fi[d]=0,this.fo[d]=1e12,this.fd[d]=1,this.rel[d]=1,this.rs[d]=0,this.z[d]=0,this.wait[d]=Math.max(0,l)*x|0,this.lev[d]=t,y>=0&&(this.pos[d]=S+y*Math.max(0,O-b*x*n-4),this.fi[d]=x*.004,this.fo[d]=b*x*.35,this.fd[d]=b*x*.65),this.lp[d]=a>0&&a<x*.3?1-Math.exp(-2*Math.PI*a/x):1,u=Math.max(-1,Math.min(1,u));const H=t/32768;return this.gl[d]=H*Math.min(1,1-u*.8),this.gr[d]=H*Math.min(1,1+u*.8),this.pan[d]=u*.6,this.gi[d]=H*Math.abs(p),this.bus[d]=p<0?1:0,d}crunch(i,t,n,u){if(!(i>0))return;this.Rf+=Math.min(2500,i),this.Rs+=Math.min(400,i*.13),this.cp=t,this.cl=n,this.idle=!1;const l=Math.pow(i/250,.4);u>0&&l>.1&&this.own.crush!==void 0&&this.play(this.own.crush,Math.min(1.5,l)*.55*u,.8+.35*this.rand(),t*.6,0,n>.9?0:900+5200*n,.8,this.rand(),.1+.24*Math.min(1.3,l)*(.7+.6*this.rand()))}push(i,t,n){let u=0;for(let l=0;l<16;l++)if(this.pk[l]>=this.pn[l]){u=l;break}this.pn[u]=Math.max(16,t*this.sr),this.pk[u]=-Math.max(0,n)*this.sr|0,this.pa[u]=i,this.pushOn=1,this.idle=!1}blip(i,t,n,u,l){const a=this.nb=(this.nb+1)%Tt,p=this.sr;this.bp[a]=0,this.bi[a]=6.2832*i/p,this.bk[a]=1+t/(n*p),this.bd[a]=Math.exp(-6.9/(n*p)),this.ba[a]=u,this.bg[a]=l}process(i,t){const[n,u,l,a]=i,p=this.sr;if(this.idle){n.fill(0),u.fill(0),l.fill(0),a.fill(0);return}const[y,b,m,L,A,d,x,S]=this.B;for(let o=0;o<8;o++)this.B[o].fill(0,0,t);let O=!1;const H=this.own;if(this.Rf+this.Rs>.02){O=!0;const o=this.Rf/.07+this.Rs/.55;this.Rf*=Math.exp(-t/(p*.07)),this.Rs*=Math.exp(-t/(p*.55));const h=Math.min(330,12*Math.pow(o,.36))*t/p,X=Math.pow(o/3500,.38);o<1&&(this.Rf=0,this.Rs<.3&&(this.Rs=0));let T=-Math.log(1-this.rand()*.999999)/h,V=0,c=1;for(;T<1&&V<12;){V++;const w=Math.min(5.5,Math.pow(1-this.rand()*.9999,-.435))/2.1*c,e=X*w,g=e>1.1?H.gb:e>.42?H.gm:H.gs,E=Math.max(-1,Math.min(1,this.cp+(this.rand()-.5)*1.1)),R=this.rand(),F=this.cl>.9?0:700+6500*this.cl;g!==void 0&&this.play(g,e>1.1?.62*Math.min(1.5,e):e>.42?.6*e:.55*e,(e>1.1?.74:.82)+.5*R,E,T*t/p,F,e>.42?.85:.45),this.rand()<.42?(c=.45+.5*this.rand(),T+=-Math.log(1-this.rand()*.999)*.006*p/t*.5):(c=1,T+=-Math.log(1-this.rand()*.999999)/h)}}const K=this.pcm,z=this.on;for(let o=0;o<$t;o++){if(!z[o])continue;O=!0;let h=0,X=this.wait[o];if(X>=t){this.wait[o]=X-t;continue}h=X|0,this.wait[o]=0;let T=this.pos[o],V=this.k[o],c=this.z[o],w=this.rel[o],e=0;const g=this.rate[o],E=this.end[o],R=this.lp[o],F=this.gl[o],tt=this.gr[o],pt=this.pan[o],ot=this.gi[o],dt=this.fi[o],gt=this.fo[o],Yt=this.fd[o],Ft=this.rs[o],jt=this.bus[o]?m:A,ut=this.bus[o]?L:d,N=ot*(1-Math.max(0,pt)),U=ot*(1+Math.min(0,pt));let it=!1;for(;h<t;h++){if(T>=E){it=!0;break}const J=T|0,ht=K[J];let lt=ht+(K[J+1]-ht)*(T-J);if(T+=g,V<dt&&(lt*=V/dt),V>gt){const Y=1-(V-gt)/Yt;if(Y<=0){it=!0;break}lt*=Y*Y}if(V++,Ft){if(w-=Ft,w<=0){it=!0;break}lt*=w}c+=(lt-c)*R;const Pt=c<0?-c:c;Pt>e&&(e=Pt),y[h]+=c*F,b[h]+=c*tt,jt[h]+=c*N,ut[h]+=c*U}it?(z[o]=0,Ft||this.live--):(this.pos[o]=T,this.k[o]=V,this.z[o]=c,this.rel[o]=w,this.lev[o]=Math.max(e*Math.max(F,tt),this.lev[o]*.6))}if(this.pushOn){const o=this.shell;O=!0;let h=!1;for(let T=0;T<16;T++){let V=this.pk[T];const c=this.pn[T],w=this.pa[T];if(!(V>=c)){h=!0;for(let e=0;e<t;e++,V++)if(V>=0&&V<c){const g=w*(.5-.5*Math.cos(6.283185307*V/c));S[e]+=g,x[e]+=g*2/c}this.pk[T]=V}}let X=0;for(let T=0;T<t;T++){const V=x[T];let c=0;for(let w=0;w<o.n;w++){const e=o.g[w]*V+o.a1[w]*o.y1[w]+o.a2[w]*o.y2[w];o.y2[w]=o.y1[w],o.y1[w]=e,c+=e}this.pl+=(S[T]-this.pl)*.006,c=c*.6+(S[T]-this.pl)*.3,X+=Math.abs(c),y[T]+=c*.62,b[T]+=c*.62,m[T]+=c*1.15,L[T]+=c*1.15}!h&&X/t<1e-5&&(this.pushOn=0,o.y1.fill(0),o.y2.fill(0))}for(let o=0;o<ti;o++){const h=this.sl[o];h.hold-=t;const X=h.hold>0?1:0;if(!X&&h.env<8e-4){h.env=0;continue}O=!0;const T=Ls[h.mat],V=this.mats[h.mat],c=si[h.gr],w=1-Math.exp(-1/(p*(X?.014:.045))),e=1-Math.exp(-t/(p*.05));h.sp+=(h.v-h.sp)*e,h.st+=(h.lev-h.st)*e;const g=Math.min(45,h.sp),E=Math.min(1.2,g/22),R=1-Math.exp(-6.2832*c.n[1]*(.35+.75*E)/p),F=.5,tt=Math.min(.25,c.g[0]*g/p),pt=h.st*(.036+.09*Math.sqrt(E)),ot=1-Math.exp(-6.2832*(45+60*E)/p),dt=c.s*T.sq*Math.min(1,g/5)*.8,gt=Math.min(1,1-h.pan*.8)*.8,Yt=Math.min(1,1+h.pan*.8)*.8,Ft=Math.min(1,1-h.pan*.5),jt=Math.min(1,1+h.pan*.5);let ut=h.env;for(let U=0;U<8;U++){h.f[U]+=(h.ft[U]-h.f[U])*e,h.a[U]+=(h.gt[U]-h.a[U])*Math.min(1,e*3);const it=6.2832*Math.min(T.m[U][0]*h.tune*h.f[U],p*.45)/p;h.c[U]=2*Math.sqrt(-V.a2[U])*Math.cos(it),h.g[U]=V.g[U]*h.a[U]}let N=this.seed;for(let U=0;U<t;U++){N^=N<<13,N^=N>>>17,N^=N<<5;const it=N*4656612873077393e-25;N^=N<<13,N^=N>>>17,N^=N<<5;const J=(N>>>0)*23283064365386963e-26;if(--h.cn<=0){h.cn=p*(.022+.1*J)/(.5+.7*E),h.ct=J<.16?.12:.4+1*Math.abs(it),Math.abs(it)>.55&&(h.sf=640+1500*J*J+380*E);let D=N;for(let mt=0;mt<8;mt++){D=Math.imul(D,1664525)+1013904223;const vt=(D>>>8)/16777216;h.gt[mt]=.15+1.9*vt*vt,h.ft[mt]=1+.16*((D>>>3&1023)/1023-.5)}}h.ch+=(h.ct-h.ch)*.0016,ut+=(X-ut)*w;const ht=h.ch;h.n1+=(it-h.n1)*R,h.n2+=(h.n1-h.n2)*R;let lt=0;if(J<tt){const D=J/tt;lt=(.25+3*D*D*D*D)*(it>0?1:-1),h.gk=Math.min(.9,c.g[2]*(.25+.75*Math.abs(it)))}h.g1+=(lt-h.g1)*h.gk,h.g2+=(h.g1-h.g2)*h.gk,h.h+=(it-h.h)*F;const Pt=(it-h.h)*c.h*ht;h.r1+=(it-h.r1)*ot,h.r2+=(h.r1-h.r2)*ot;const Y=(h.n2*c.n[0]*2.2*ht+h.g2*c.g[1]*1.5*(.4+.6*ht))*ut*pt;let Mt=0;for(let D=0;D<8;D++){const mt=h.g[D]*Y+h.c[D]*h.y1[D]+V.a2[D]*h.y2[D];h.y2[D]=h.y1[D],h.y1[D]=mt,Mt+=mt}let Q=0;if(dt>.004){h.sa+=(h.sf-h.sa)*4e-4,h.sq+=6.2832*h.sa*(1+h.r2*2.5)/p,h.sq>6.2832&&(h.sq-=6.2832);const D=Math.max(0,ht-.55);Q=(Math.sin(h.sq)+.6*Math.sin(2*h.sq+.7)+.4*Math.sin(3*h.sq+1.9)+.25*Math.sin(5*h.sq))*dt*D*D*1.6}const It=h.r2*c.r*T.low*5*(.5+.5*ht)*ut*pt,ct=Mt*T.ring*1.6+((h.n1*c.n[0]*1.6*ht+h.g1*c.g[1])*T.raw*1.6+Pt*T.h+Q)*ut*pt;y[U]+=(ct+It*.5)*gt,b[U]+=(ct+It*.5)*Yt,A[U]+=(ct*.55+It)*Ft,d[U]+=(ct*.55+It)*jt}this.seed=N,h.env=ut}const v=this.ps,C=1-Math.exp(-t/(p*.12));let j=0;for(let o=0;o<7;o++)v[o]+=(Math.min(1.5,this.par[o])-v[o])*C,v[o]<1e-4&&(v[o]=0),j+=v[o];if(j>0){O=!0;const o=t/p;if(this.rand()<v[2]*26*o){const h=130+480*this.rand()**2;this.blip(h,.5+.6*this.rand(),.03+.05*this.rand(),(.05+.17*this.rand()**2)*Math.sqrt(v[2]),.8)}if(this.rand()<v[3]*3.2*o){const h=2300+3900*this.rand(),X=(.012+.07*this.rand()**3)*(.5+.5*v[3]);this.blip(h,0,.02+.03*this.rand(),X,.35),this.blip(h*1.47,0,.012,X*.7,.3),this.rand()<.25&&this.blip(700+500*this.rand(),0,.03,X*1.2,.8)}if(this.rand()<v[4]*5*o){const h=900+1500*this.rand(),X=.018+.05*this.rand()**2;this.blip(h,.7,.025,X,.15),this.blip(5200,0,.004,X*.8,.05)}}let nt=0;for(let o=0;o<Tt;o++)this.ba[o]>1e-5&&(nt=1);if(j>0||nt){O=!0;const o=v[0],h=v[1],X=v[5],T=v[6],V=6.2832*2380/p;let c=this.seed;for(let w=0;w<t;w++){c^=c<<13,c^=c>>>17,c^=c<<5;const e=c*4656612873077393e-25;let g=0,E=0;if(o+T+X>0){this.fl+=(e-this.fl)*9e-4;const R=1+this.fl*16;this.s1+=(e-this.s1)*.3,this.s2+=(this.s1-this.s2)*.16;const F=this.s1-this.s2;g+=F*(o*.23+T*.24)*(R<.2?.2:R),this.wd+=(e-this.wd)*.03,E+=this.wd*X*.9*R+F*X*.1}if(h>0&&(this.w1+=V*(1+this.fl*.5)*(e*.5-this.w1*.035-this.w2),this.w2+=V*this.w1,g+=this.w1*h*.06),nt)for(let R=0;R<Tt;R++){const F=this.ba[R];if(F>1e-5){this.bp[R]+=this.bi[R],this.bi[R]*=this.bk[R],this.ba[R]=F*this.bd[R];const tt=Math.sin(this.bp[R])*F;g+=tt,E+=tt*this.bg[R]*.8}}y[w]+=g,b[w]+=g*.93,A[w]+=g*.16+E,d[w]+=g*.16+E}this.seed=c}const I=this.d,B=this.hp,st=1-Math.exp(-6.2832*1100/p),rt=1-Math.exp(-6.2832*3e3/p);for(let o=0;o<t;o++){I[0]+=(m[o]-I[0])*st,I[1]+=(I[0]-I[1])*st,I[2]+=(L[o]-I[2])*st,I[3]+=(I[2]-I[3])*st,I[4]+=(A[o]-I[4])*rt,I[5]+=(I[4]-I[5])*rt,I[6]+=(d[o]-I[6])*rt,I[7]+=(I[6]-I[7])*rt;let h=y[o];B[0]=h-B[1]+.997*B[0],B[1]=h,h=b[o],B[2]=h-B[3]+.997*B[2],B[3]=h,h=I[1]+I[5]+A[o]*.1,B[4]=h-B[5]+.997*B[4],B[5]=h,h=I[3]+I[7]+d[o]*.1,B[6]=h-B[7]+.997*B[6],B[7]=h,n[o]=ds(B[0]),u[o]=ds(B[2]),l[o]=ds(B[4]),a[o]=ds(B[6])}O||(this.idle=!0,I.fill(0),B.fill(0))}}const _i={EngineCore:Ns,SurfaceCore:Qs,CrashCore:ii,MasterCore:$s};if(typeof registerProcessor>"u"){Gi.__rallyCores=_i;return}class Ni extends AudioWorkletProcessor{constructor(i){super(),this.c=new Ns(sampleRate),this.d=!0,this.port.onmessage=t=>{const n=t.data;n.car&&this.c.setCar(n.car),n.s&&this.c.set(n.s),n.lift&&this.c.onLift(),n.bang&&this.c.bang(n.bang),n.stop&&(this.d=!1)}}process(i,t){const n=t[0][0].length;return this.c.process(t[0][0],t[1][0],t[2][0],n),this.d}}class Ji extends AudioWorkletProcessor{constructor(){super(),this.c=new Qs(sampleRate),this.d=!0,this.port.onmessage=i=>{const t=i.data;t.stop?this.d=!1:this.c.set(t)}}process(i,t){return this.c.process([t[0][0],t[0][1],t[1][0],t[1][1],t[2][0],t[2][1]],t[0][0].length),this.d}}class Qi extends AudioWorkletProcessor{constructor(){super(),this.c=new ii(sampleRate),this.d=!0,this.port.onmessage=i=>{const t=i.data;t.stop?this.d=!1:this.c.msg(t)}}process(i,t){return this.c.process([t[0][0],t[0][1],t[1][0],t[1][1]],t[0][0].length),this.d}}class $i extends AudioWorkletProcessor{constructor(){super(),this.c=new $s(sampleRate),this.d=!0,this.n=0,this.port.onmessage=i=>{i.data.stop&&(this.d=!1)}}process(i,t){const n=i[0];return this.c.process(n[0],n[1]||n[0],t[0][0],t[0][1],t[0][0].length),(this.n=this.n+1&127)===0&&(this.port.postMessage({red:this.c.maxRed,rms:Math.sqrt(this.c.rms)}),this.c.maxRed=1),this.d}}registerProcessor("rally-engine",Ni),registerProcessor("rally-surface",Ji),registerProcessor("rally-crash",Qi),registerProcessor("rally-master",$i)})(typeof globalThis<"u"?globalThis:self);
`;
}
