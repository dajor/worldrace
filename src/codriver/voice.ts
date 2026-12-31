// @ts-nocheck
export function init(__ctx: any): void {
var _A = {
    pine_a: [0.2, 0.2, 0.5, 0.7, 0.7, 2.9, 2.94, 2.99, 2.68, 1.05],
    pine_b: [0.2, 0.4, 0.3, 0.5, 2.27, 2.66, 2.9, 2.6, 2.02, 0.85],
    pine_c: [0.2, 0.2, 0.4, 0.5, 0.5, 0.7, 2.4, 2.88, 2.38, 1.06],
    spruce_a: [2.29, 2.53, 2.3, 2.23, 2.16, 2.08, 1.73, 1.34, 0.92, 0.54],
    spruce_b: [2.02, 2.06, 1.95, 1.96, 1.6, 1.53, 1.2, 1, 0.75, 0.41],
    spruce_c: [0.6, 1.1, 2.04, 2.19, 2.17, 1.98, 1.97, 1.43, 1.03, 0.57],
    birch_a: [0.2, 1.33, 2.47, 2.47, 2.61, 2.5, 2.55, 2.31, 2.2, 1.59],
    birch_b: [0.2, 2.07, 2.47, 2.4, 2.6, 2.44, 2.32, 2.16, 1.99, 1.62],
    birch_c: [0.2, 0.4, 1.85, 2.42, 2.73, 2.79, 2.66, 2.57, 2.35, 1.82],
}, Uy = new WeakMap(), Ar = 8;
function Xl(s) {
    let t = Uy.get(s);
    if (t)
        return t;
    let e = s.trees;
    if (!e)
        return null;
    let i = e.n, n = e.data, r = e.names.map((x) => {
        let b = __ctx.hs[x], y = _A[x.replace("_snow", "")], w = Float32Array.from(y ||
            Array.from({ length: 10 }, (S, M) => b.c *
                (/birch/.test(x) ? (M < 1 ? 0.3 : 0.85) : 1 - M * 0.085)));
        return { h: b.h, r: b.r, max: Math.max(...w), w };
    }), o = 1e9, a = 1e9, l = -1e9, h = -1e9, c = (x) => r[e.kind[x]].h * n[x * 5 + 3] > 2;
    for (let x = 0; x < i; x++) {
        let b = n[x * 5], y = n[x * 5 + 2];
        (b < o && (o = b), b > l && (l = b), y < a && (a = y), y > h && (h = y));
    }
    let f = Math.max(1, Math.floor((l - o) / Ar) + 1), u = Math.max(1, Math.floor((h - a) / Ar) + 1), p = new Uint32Array(f * u + 1), g = (x) => Math.floor((n[x * 5 + 2] - a) / Ar) * f +
        Math.floor((n[x * 5] - o) / Ar), m = 0;
    for (let x = 0; x < i; x++)
        c(x) && (p[g(x) + 1]++, m++);
    for (let x = 0; x < f * u; x++)
        p[x + 1] += p[x];
    let d = p.slice(), v = new Uint32Array(m);
    for (let x = 0; x < i; x++)
        c(x) && (v[d[g(x)]++] = x);
    return ((t = {
        nx: f,
        nz: u,
        x0: o,
        z0: a,
        start: p,
        list: v,
        kinds: r,
        data: n,
        kind: e.kind,
        CELL: Ar,
    }),
        Uy.set(s, t),
        t);
}
function wh(s, t) {
    let e = t * 10 - 0.5, i = s.w;
    if (e <= 0)
        return i[0];
    if (e >= 9)
        return i[9] * (1 - Math.min(1, (e - 9) * 1.6));
    let n = e | 0;
    return i[n] + (i[n + 1] - i[n]) * (e - n);
}
function By(s, t, e, i, n, r, o) {
    let a = Math.hypot(n - t, r - e, o - i), l = 9, h = Math.max(0.2, 1 - 1.6 / Math.max(a, 0.1)), c = s.data, f = s.nx, u = s.nz, p = 0;
    for (let g = 0; g < l; g++) {
        let m = (g / (l - 1)) * h, d = t + (n - t) * m, v = e + (r - e) * m, x = i + (o - i) * m, b = Math.floor((d - s.x0) / Ar), y = Math.floor((x - s.z0) / Ar), w = !1;
        for (let S = Math.max(0, y - 1); S <= y + 1 && S < u && !w; S++)
            for (let M = Math.max(0, b - 1); M <= b + 1 && M < f && !w; M++) {
                let _ = S * f + M;
                for (let T = s.start[_]; T < s.start[_ + 1]; T++) {
                    let E = s.list[T], k = E * 5, z = s.kinds[s.kind[E]], D = c[k + 3], R = Math.hypot(d - c[k], x - c[k + 2]);
                    if (R > z.max * D)
                        continue;
                    let I = (v - c[k + 1]) / (z.h * D);
                    if (I >= 0 && I <= 1 && R < wh(z, I) * D) {
                        w = !0;
                        break;
                    }
                }
            }
        w && (p += g < 3 ? 2 : 1);
    }
    return (p * a * h) / l;
}
function Lm(s, t, e, i, n, r, o, a = 1, l = 0) {
    let h = n - t, c = r - e, f = o - i, u = h * h + f * f || 1e-6, p = Math.sqrt(u), g = s.nx, m = s.nz, d = Math.ceil(p / Ar) + 1, v = -9, x = -9;
    for (let b = 0; b <= d; b++) {
        let y = 1 - b / d, w = e + c * y;
        if ((w > Math.max(r, e) + 1 && c < 0) || (c < 0 && w > r + 30))
            break;
        let S = Math.floor((t + h * y - s.x0) / Ar), M = Math.floor((i + f * y - s.z0) / Ar);
        if (!(S === v && M === x)) {
            ((v = S), (x = M));
            for (let _ = M - 1; _ <= M + 1; _++)
                if (!(_ < 0 || _ >= m))
                    for (let T = S - 1; T <= S + 1; T++) {
                        if (T < 0 || T >= g)
                            continue;
                        let E = _ * g + T;
                        for (let k = s.start[E]; k < s.start[E + 1]; k++) {
                            let z = s.list[k], D = z * 5, R = s.data, I = R[D] - t, C = R[D + 2] - i, A = (I * h + C * f) / u;
                            if (A < 0 || A > 0.985)
                                continue;
                            let L = s.kinds[s.kind[z]], O = R[D + 3], N = Math.abs(I * f - C * h) / p;
                            if (N > L.max * O * a + l * A)
                                continue;
                            let H = (e + c * A - R[D + 1]) / (L.h * O);
                            if (!(H < 0 || H > 1) &&
                                N < Math.max(L.r * O, wh(L, H) * O * a + l * A))
                                return !1;
                        }
                    }
        }
    }
    return !0;
}
var EA = (s) => () => {
    s = (s + 1831565813) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
        ((t ^ (t >>> 14)) >>> 0) / 4294967296);
}, Rr = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 }, zm = class {
    constructor(t) {
        ((this.st = t),
            (this.n = 0),
            (this.a = new Float64Array(7 * 6e3)),
            (this.seen = new Set()));
    }
    add(t, e, i, n, r, o, a) {
        if ((this.n + 1) * 7 > this.a.length) {
            let c = new Float64Array(this.a.length * 2);
            (c.set(this.a), (this.a = c));
        }
        let l = this.n++ * 7, h = this.a;
        ((h[l] = t),
            (h[l + 1] = e),
            (h[l + 2] = i),
            (h[l + 3] = n),
            (h[l + 4] = r),
            (h[l + 5] = o),
            (h[l + 6] = a));
    }
    around(t, e, i = 26) {
        let n = this.st, r = Xl(n), o = (a) => {
            this.seen.has(a) ||
                (this.seen.add(a),
                    a.kind !== "tree" &&
                        a.kind !== "vehicle" &&
                        a.h > 0.9 &&
                        this.add(a.x, a.z, a.y - 1, a.y + a.h, a.r, 1, 0));
        };
        ((this.n = 0), this.seen.clear(), (this.I = r));
        for (let a = t; a <= e; a += 14) {
            let l = __ctx.De(Math.round(a), 0, n.n - 1);
            n.solids(n.x[l], n.z[l], i, o);
        }
        if (r)
            for (let a = t; a <= e; a += r.CELL * 0.7) {
                let l = __ctx.De(Math.round(a), 0, n.n - 1), h = Math.ceil(i / r.CELL), c = Math.floor((n.x[l] - r.x0) / r.CELL), f = Math.floor((n.z[l] - r.z0) / r.CELL);
                for (let u = Math.max(0, f - h); u <= Math.min(r.nz - 1, f + h); u++)
                    for (let p = Math.max(0, c - h); p <= Math.min(r.nx - 1, c + h); p++) {
                        let g = u * r.nx + p;
                        if (!this.seen.has(g)) {
                            this.seen.add(g);
                            for (let m = r.start[g]; m < r.start[g + 1]; m++) {
                                let d = r.list[m], v = d * 5, x = r.data, b = r.kinds[r.kind[d]], y = x[v + 3];
                                this.add(x[v], x[v + 2], x[v + 1] - 0.3, x[v + 1] + b.h * y, b.max * y, y, 10 + r.kind[d]);
                            }
                        }
                    }
            }
        if (((this.people = this.n), n.people)) {
            let a = n.x, l = n.z;
            for (let h of n.people) {
                let c = !1;
                for (let f = t; f <= e && !c; f += 12) {
                    let u = __ctx.De(Math.round(f), 0, n.n - 1);
                    c = (h.x - a[u]) ** 2 + (h.z - l[u]) ** 2 < 900;
                }
                c && this.add(h.x, h.z, h.y - 0.5, h.y + 1.85, 0.34, 0.34, 2);
            }
        }
        return this;
    }
    free(t, e, i, n) {
        let r = this.a;
        for (let o = 0, a = 0; o < this.n; o++, a += 7) {
            if (e > r[a + 3] + 0.35 || e < r[a + 2] - 0.4)
                continue;
            let l = r[a] - t, h = r[a + 1] - i, c = r[a + 6], f = __ctx.De((e - r[a + 2]) / (r[a + 3] - r[a + 2]), 0, 1), u = c >= 10
                ? Math.max(wh(this.I.kinds[c - 10], f) * r[a + 5] + 0.35, this.I.kinds[c - 10].r * r[a + 5] + n)
                : r[a + 4] + (c === 2 ? 0.85 : n);
            if (l * l + h * h < u * u)
                return !1;
        }
        return !0;
    }
    inLens(t, e, i, n, r, o = 9) {
        let a = this.st, l = this.a, h = 0;
        for (let c = 0, f = 0; c < this.n; c++, f += 7) {
            if (e > l[f + 3] || e < l[f + 2])
                continue;
            let u = l[f] - t, p = l[f + 1] - i, g = Math.hypot(u, p), m = l[f + 6];
            if (g > o || g < 0.1)
                continue;
            let d = m >= 10 ? this.I.kinds[m - 10].r * l[f + 5] : l[f + 4], v = d / g;
            if (!(v <= h))
                for (let x = n; x <= r; x += 3) {
                    let b = __ctx.De(Math.round(x), 0, a.n - 1), y = a.x[b] - t, w = a.z[b] - i, S = Math.hypot(y, w);
                    if (S > g &&
                        u * y + p * w > 0 &&
                        Math.abs(u * w - p * y) / (S * g) < v + 0.02) {
                        h = v;
                        break;
                    }
                }
        }
        return h;
    }
    sees(t, e, i, n, r, o, a = !0) {
        let l = this.st, h = n - t, c = r - e, f = o - i, u = Math.hypot(h, f), p = Math.max(3, Math.ceil(u / 3));
        for (let d = 1; d < p; d++) {
            let v = d / p;
            if (l.terr(t + h * v, i + f * v) > e + c * v + 0.02)
                return 0;
        }
        let g = this.a, m = u * u || 1;
        for (let d = 0, v = 0; d < this.n; d++, v += 7) {
            let x = g[v] - t, b = g[v + 1] - i, y = (x * h + b * f) / m;
            if (y < 0.01 || y > 0.985)
                continue;
            let w = Math.abs(x * f - b * h) / (u || 1);
            if (w > g[v + 4])
                continue;
            let S = e + c * y;
            if (S > g[v + 3] || S < g[v + 2])
                continue;
            let M = (S - g[v + 2]) / (g[v + 3] - g[v + 2]), _ = g[v + 6];
            if (_ < 10)
                return 0;
            let T = this.I.kinds[_ - 10];
            if (w < (a ? Math.max(T.r, wh(T, M)) : T.r) * g[v + 5])
                return 0;
        }
        return 1;
    }
};
function* Fm(s, { seed: t = 9 } = {}) {
    let e = EA(t + (s.reverse ? 5 : 0) + s.name.length), i = new zm(s), n = [], { x: r, y: o, z: a, tx: l, tz: h, k: c, hw: f, n: u } = s, p = Math.min(u - 6, s.finishS + 130), g = Math.max(4, s.startS - 30), m = (M) => s.feats.filter((_) => _.t === M), d = m("jump"), v = m("water"), x = new Float32Array(u);
    if (s.people)
        for (let M of s.people) {
            s.project(M.x, M.z, null, Rr);
            let _ = __ctx.De(Math.round(Rr.s), 0, u - 1);
            for (let T = -14; T <= 14; T++)
                x[_ + T] !== void 0 && (x[_ + T] += 1 / 12);
        }
    let b = g, y = 1, w = 0, S = 0;
    for (; b < p - 12;) {
        i.around(b - 60, b + 210);
        let M = [], _ = 72 + 78 * e(), T = [...d, ...v].find((N) => N.i - 34 > b + 30 && N.i - 34 < b + _), E = d.find((N) => N.i + 26 > b + 10 && N.i + 26 < b + 110), k = v.find((N) => N.i > b + 8 && N.i < b + 100), z = [14, 26, 38, 50, 64, 78, 92];
        (E && z.push(E.i + 22 - b, E.i + 32 - b),
            k && z.push(k.i + 9 - b, k.i + 14 - b));
        for (let N of z) {
            let H = Math.round(b + N);
            if (N < 6 || H > u - 4)
                continue;
            let q = f[H];
            for (let K of [-1, 1])
                for (let W of [2, 2.9, 4, 6, 9, 13]) {
                    if (W < 2.5 && Math.abs(c[H]) < 1 / 70 && !(E && H > E.i))
                        continue;
                    let Y = K * (q + W + e() * 0.5), j = r[H] - h[H] * Y, Z = a[H] + l[H] * Y;
                    if ((s.ground(j, Z, Rr),
                        (Math.abs(Math.abs(Rr.d) - Math.abs(Y)) > 1.6 &&
                            Math.abs(Rr.d) < 90 &&
                            Math.abs(Rr.d) - f[__ctx.De(Math.round(Rr.s), 0, u - 1)] < 1.6) ||
                            Rr.ny < 0.55 ||
                            Rr.h < s.water + 0.25))
                        continue;
                    let $ = Rr.h;
                    for (let Q of [1.05, 1.7, 2.7, 4.2, 5.8]) {
                        let J = $ + Q;
                        if (J < o[H] + 0.5 || J > o[H] + 13 || !i.free(j, J, Z, 0.55))
                            continue;
                        let lt = 0;
                        for (let et = -48; et <= 108; et += 12) {
                            let B = __ctx.De(Math.round(H + et), 0, u - 1);
                            (i.st.terr === void 0 ||
                                TA(s, j, J, Z, r[B], o[B] + 0.8, a[B])) &&
                                lt++;
                        }
                        lt > 4 &&
                            M.push({
                                i: H,
                                a: N,
                                sd: K,
                                e: W,
                                up: Q,
                                px: j,
                                py: J,
                                pz: Z,
                                d: Y,
                                rough: lt + e() * 1.5 - W * 0.12,
                            });
                    }
                }
        }
        M.sort((N, H) => H.rough - N.rough);
        let D = null, R = -1e9;
        for (let N of M.slice(0, 90)) {
            let H = (B) => {
                let xt = (((B >> 2) % 3) - 1) * 1.25;
                return i.sees(N.px, N.py, N.pz, r[B] - h[B] * xt, o[B] + 0.85, a[B] + l[B] * xt);
            }, q = N.i, K = N.i, W = 0, Y = 0;
            for (let B = N.i; B < Math.min(u - 1, N.i + 130); B += 4)
                if (H(B))
                    ((K = B), (W = 0), Y++);
                else if (++W > 2)
                    break;
            W = 0;
            for (let B = N.i; B > Math.max(0, N.i - 120); B -= 4)
                if (H(B))
                    ((q = B), (W = 0), Y++);
                else if (++W > 2)
                    break;
            let j = 1 - Y / ((K - q) / 4 + 2), Z = Math.max(0, q - b), $ = Math.min(K - b, _);
            if ($ < 24)
                continue;
            let Q = c[N.i], J = Math.abs(Q) > 1 / 160 ? (Q > 0 ? -1 : 1) : 0, lt = Math.abs(Q) > 1 / 24, et = $ * 0.75 +
                Math.min(50, N.i - Math.max(q, b)) * 0.35 -
                Z * 2.4 -
                j * 110;
            if ((J && (et += N.sd === J ? 12 : 5),
                (et += N.sd !== y ? 9 : 0),
                (et += Math.abs(N.up - w) > 1.4 ? 9 : 0),
                (et += Math.abs(N.e - S) > 1.4 ? 5 : 0),
                (et += 9 * __ctx.De(x[N.i], 0, 1.4)),
                N.e > 7 && (et -= 6),
                N.up < 1.4 && (et += N.e < 2.5 ? 3 : -9),
                E)) {
                let B = N.i - E.i;
                B > 14 && B < 40 && N.up < 2 && N.e < 5 && (et += 45);
            }
            if (k) {
                let B = N.i - k.i;
                Math.abs(B) < 18 && B > 3 && N.up < 2 && (et += 34);
            }
            if ((lt
                ? (et += N.up > 3.5 ? 26 : 0)
                : (et -= N.up > 2 ? (N.up - 1.7) * 3.2 : 0),
                (et += e() * 9),
                et > R)) {
                let B = i.inLens(N.px, N.py, N.pz, Math.max(q, b), Math.min(K, b + _));
                B > 0.035 && (et -= Math.min(150, (B - 0.035) * 1300));
            }
            et > R && ((R = et), (D = N), (N.from = q), (N.to = K));
        }
        if (!D) {
            ((b += 24), n.length && (n.at(-1).to = b), yield n);
            continue;
        }
        let I = D, C = Math.abs(c[I.i]), A = E && I.i > E.i && I.i < E.i + 40
            ? "jump"
            : k && Math.abs(I.i - k.i) < 18
                ? "water"
                : C > 1 / 24
                    ? "hairpin"
                    : C > 1 / 110
                        ? "corner"
                        : "straight", L = Math.min(I.to, b + _, p, T ? T.i - 34 : 1e9), O = I.e < 3.5 ? 1 : 0;
        (n.push({
            x: I.px,
            y: I.py,
            z: I.pz,
            s: I.i,
            d: I.d,
            from: b,
            to: Math.max(L, b + 20),
            sees: [I.from, I.to],
            kind: A,
            side: I.sd,
            high: I.up,
            frame: A === "jump"
                ? 7.5
                : A === "hairpin"
                    ? 9.5
                    : (O ? 7.5 : 5.6) + e() * 3.2,
            hand: I.up > 4 ? 0.35 : 0.6 + e() * 0.7,
            zoom: e() < 0.24 ? 0 : 1,
            crowd: x[I.i],
            seed: e() * 100,
        }),
            (y = I.sd),
            (w = I.up),
            (S = I.e),
            (b = n.at(-1).to),
            yield n);
    }
    return (n.length && (n.at(-1).to = u), n);
}
function TA(s, t, e, i, n, r, o) {
    let a = Math.hypot(n - t, o - i), l = Math.max(3, Math.ceil(a / 7));
    for (let h = 1; h < l; h++) {
        let c = h / l;
        if (s.terr(t + (n - t) * c, i + (o - i) * c) > e + (r - e) * c)
            return !1;
    }
    return !0;
}
function Pm(s, t) {
    let e = Fm(s, t), i;
    for (; !(i = e.next()).done;)
        ;
    return i.value;
}
function Hy({ stage: s, tv: t, recorder: e, min: i = 2.4, open: n = null }) {
    let r = [];
    if (!e || e.count < 10 || !t.length)
        return r;
    let o = e.count, a = e.data, l = e.from, h = e.duration, c = 0.2, f = Math.floor(h / c) + 1, u = new Float32Array(f), p = new Float32Array(f), g = { s: 0, d: 0 }, m = null, d = 0;
    for (let k = 0; k < f; k++) {
        let z = l + k * c;
        for (; d < o - 1 && a[e.at(d + 1)] <= z;)
            d++;
        let D = e.at(d);
        (s.project(a[D + 1], a[D + 3], m, g),
            (m = g.s),
            (u[k] = g.s),
            (p[k] = a[D + 25]));
    }
    let v = e.events
        .filter((k) => (k.type === "land" && k.air > 0.32) ||
        (k.type === "hit" && k.strength > 0.3) ||
        k.type === "roll")
        .map((k) => ({ t: k.t - l, big: k.type !== "land" })), x = (k) => !v.some((z) => k > z.t - 1.3 && k < z.t + (z.big ? 2.2 : 0.9)), b = (k) => u[__ctx.De(Math.round(k / c), 0, f - 1)], y = (k) => p[__ctx.De(Math.round(k / c), 0, f - 1)], w = (k) => {
        let z = 0, D = t.length - 1;
        for (; z < D;) {
            let R = (z + D + 1) >> 1;
            t[R].from <= k ? (z = R) : (D = R - 1);
        }
        return z;
    }, S = 0;
    for (; S < f;) {
        let k = w(u[S]), z = S * c, D = S;
        for (; D < f && (w(u[D]) === k || (D - S) * c < 0.4);)
            D++;
        (r.push({ t0: z, t1: Math.min(h, D * c), mode: "tv", cam: k }),
            (S = Math.max(D, S + 1)));
    }
    for (let k = 0; k < r.length; k++) {
        let z = r[k];
        if (z.t1 - z.t0 >= i || r.length < 2)
            continue;
        let D = r[k - 1], R = r[k + 1], I = (C, A) => {
            let L = t[C.cam].sees, O = b(A);
            return O >= L[0] - 6 && O <= L[1] + 6;
        };
        (D && I(D, z.t1)) || !R
            ? D && ((D.t1 = z.t1), r.splice(k--, 1))
            : (I(R, z.t0) || z.t1 - z.t0 < 1.2) &&
                ((R.t0 = z.t0), r.splice(k--, 1));
    }
    for (let k = 1; k < r.length; k++) {
        let z = r[k].t0, D = 0;
        for (; !x(z) && z < r[k].t1 - 1.2 && D++ < 20;)
            z += 0.2;
        x(z) && ((r[k - 1].t1 = z), (r[k].t0 = z));
    }
    let M = [
        "cockpit",
        "heli",
        "drone",
        "wheel",
        "lead",
        "heli",
        "rear",
        "cockpit",
        "drone",
        "bonnet",
    ], _ = 0, T = 1, E = (k) => {
        for (let z = k.t0 + 0.2; z < k.t1; z += 0.4)
            if (v.some((D) => D.big && Math.abs(D.t - z) < 1.5) || y(z) < 9)
                return !1;
        return !0;
    };
    for (let k = 1; k < r.length - 1; k++) {
        let z = r[k];
        T++;
        let D = t[z.cam].kind === "jump" ||
            t[z.cam].kind === "water" ||
            t[z.cam].kind === "hairpin";
        if (T < 4 || D || !E(z))
            continue;
        if (M[_ % M.length] === "heli" &&
            n &&
            n(e, -1, z.t0, Math.max(z.t1, z.t0 + 6.5)) < 0.93) {
            if (T < 9)
                continue;
            _++;
        }
        let R = M[_++ % M.length];
        ((T = 0), (z.mode = R), R === "heli" && n && (z.view = n.pick));
        let I = R === "heli" ? 5.5 : R === "wheel" || R === "rear" ? 2.8 : 4, C = r[k + 1];
        if (z.t1 - z.t0 < I && C && k + 1 < r.length - 1 && E(C)) {
            let A = Math.min(C.t1, z.t0 + I + 1);
            C.t1 - A < i
                ? ((z.t1 = C.t1), r.splice(k + 1, 1))
                : ((z.t1 = A), (C.t0 = A));
        }
        z.cam = -1;
    }
    if (n)
        for (let k of r)
            k.mode === "tv" &&
                k.t1 - k.t0 > 1.5 &&
                n(e, k.cam, k.t0, k.t1) < 0.72 &&
                ((k.mode = "drone"), (k.cam = -1));
    return r;
}
var Vy = {
    halden: [0.03, 0.12, -0.05],
    vesper: [-0.02, 0.02, -0.085],
    tarn: [0.03, -0.02, -0.07],
};
__ctx.No = ["chase", "far", "bonnet", "cockpit", "bumper"];
__ctx.Dd = [
    ["director", "TV director"],
    ["tv", "Trackside"],
    ["heli", "Helicopter"],
    ["drone", "Drone"],
    ["lead", "Camera car"],
    ["chase", "Chase"],
    ["cockpit", "On board"],
    ["bonnet", "Bonnet"],
    ["wheel", "Wheel"],
    ["rear", "Rear view"],
];
var jl = Math.PI, AA = {
    cam_driver: [0.36, 1.115, -0.325],
    cam_bonnet: [0, 1.125, 0.86],
    cam_bumper: [0, 0.56, 2.12],
};
function createCameraRig({ stage: s = null, aspect: t = 16 / 9, far: e = 6e3, snowing: i = 0, } = {}) {
    let n = new __ctx.hn(50, t, 0.12, e), r = n.userData;
    ((n.rotation.order = "YXZ"), (r.cut = 0));
    let o = { focus: 20, fstop: 4 }, a = { drops: 0, specks: 0, seed: 0 }, l = new __ctx.Pd(), h = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 }, c = { s: 0, d: 0 }, f = {
        x: 0,
        y: 0,
        z: 0,
        yaw: 0,
        pitch: 0,
        roll: 0,
        fov: 50,
        near: 0.12,
        rigid: !1,
        q: new __ctx.vi(),
    }, u = new __ctx.vi(), p = new __ctx.vi(), g = new __ctx.In(0, 0, 0, "YXZ"), m = new __ctx.vi(), d = s, v = 0, x = 0, b = 0, y = "", w = "", S = -1, M = !0, _ = !0, T = 0, E = 0, k = 0, z = 0, D = 1, R = 0, I = 0, C = 0, A = { x: 0, y: 0, z: 0, q: new __ctx.vi(), fov: 50 }, L = (nt, ct) => d
        ? (d.ground(nt, ct, h),
            d.water !== void 0 && h.h < d.water ? d.water : h.h)
        : 0, O = {
        x: 0,
        y: 0,
        z: 0,
        dx: 0,
        dz: 1,
        L: 1,
        need: 0,
        left: 0,
        right: 0,
        hit: null,
        best: 0,
    }, N = (nt) => {
        if (nt.y + nt.h < O.y - 0.5 || nt.y > O.y + 1.2)
            return;
        let ct = nt.x - O.x, St = nt.z - O.z, zt = (ct * O.dx + St * O.dz) / O.L, Wt = 1 - zt * zt;
        if (Wt <= 0)
            return;
        let Kt = ct * O.dz - St * O.dx, le = nt.r + (nt.r > 0.1 ? 0.85 : 0.4) - Math.abs(Kt);
        if (le <= 0)
            return;
        let te = le * Wt * Wt * (3 - 2 * Wt);
        Kt > 0
            ? (O.right = Math.max(O.right, te))
            : (O.left = Math.max(O.left, te));
    }, H = (nt) => {
        if (nt.y + nt.h < O.y - 0.35 || nt.y > O.y + 0.6)
            return;
        let ct = Math.hypot(nt.x - O.x, nt.z - O.z) - nt.r;
        ct < O.best && ((O.best = ct), (O.hit = nt));
    }, q = (nt, ct, St, zt) => !d || !d.solids
        ? null
        : ((O.x = nt),
            (O.y = ct),
            (O.z = St),
            (O.best = zt),
            (O.hit = null),
            d.solids(nt, St, zt, H),
            O.hit);
    function K(nt, ct, St, zt, Wt, Kt, le, te) {
        for (let qt = 1; qt < 12; qt++) {
            let he = qt / 12;
            if (d.terr(nt + (zt - nt) * he, St + (Kt - St) * he) >
                ct + (Wt - ct) * he)
                return !1;
        }
        return (W || (W = Xl(d)), !W || Lm(W, nt, ct, St, zt, Wt, Kt, le, te));
    }
    let W = null, Y = { a: 0, h: 0, t: 0 };
    function j(nt, ct, St, zt, Wt) {
        let Kt = Math.cos(zt), le = Math.sin(zt), te = l.p[0] + nt * Kt + ct * le, qt = l.p[2] - nt * le + ct * Kt, he = l.p[1] + 0.7;
        St = Math.max(St + Wt, L(te, qt) + 0.7);
        let st = By(W, te, St, qt, l.p[0], he, l.p[2]) + Math.abs(zt) * 0.3 + Wt * 0.25;
        for (let Lt = 0; Lt < 4; Lt++) {
            let Pt = Lt / 4;
            (q(__ctx.li(te, l.p[0], Pt * 0.7), __ctx.li(St, he, Pt * 0.7), __ctx.li(qt, l.p[2], Pt * 0.7), 0.3) && (st += 1.2),
                L(__ctx.li(te, l.p[0], Pt), __ctx.li(qt, l.p[2], Pt)) > __ctx.li(St, he, Pt) &&
                    (st += 1));
        }
        return st;
    }
    function Z(nt, ct, St) {
        if ((W || (W = Xl(d)), !W))
            return;
        let zt = j(nt, ct, St, Y.a, Y.h);
        if (zt < 0.7)
            return;
        let Wt = zt - 0.5, Kt = Y.a, le = Y.h;
        for (let te = 0; te < 13; te++)
            for (let qt = 0; qt < 3; qt++) {
                let he = (te & 1 ? 1 : -1) * ((te + 1) >> 1) * 0.5, st = qt * 1.3, Lt = j(nt, ct, St, he, st);
                Lt < Wt && ((Wt = Lt), (Kt = he), (le = st));
            }
        ((Y.a = Kt), (Y.h = le));
    }
    let $ = {
        yaw: new __ctx.ei(7.5),
        dy: new __ctx.ei(9),
        slope: new __ctx.ei(4),
        acc: new __ctx.ei(4.5, 0.9),
        lat: new __ctx.ei(9),
        lift: new __ctx.ei(12),
        fov: new __ctx.ei(2.6),
        roll: new __ctx.ei(5),
        look: new __ctx.ei(11),
        pitch: new __ctx.ei(6),
        arm: new __ctx.ei(7),
        aim: new __ctx.ei(10),
        rise: new __ctx.ei(3),
        round: new __ctx.ei(2.6),
        high: new __ctx.ei(2.6),
    }, Q = {
        slow: new Float64Array(3),
        y: new __ctx.ei(38, 0.5),
        p: new __ctx.ei(32, 0.5),
        r: new __ctx.ei(30, 0.5),
        amount: 0,
    };
    function J(nt) {
        let ct = l.wheels, St = 0, zt = 0, Wt = 0;
        ct &&
            ct.length === 4 &&
            ((St = (ct[0].comp + ct[1].comp + ct[2].comp + ct[3].comp) / 4),
                (zt = (ct[0].comp + ct[1].comp - ct[2].comp - ct[3].comp) / 2),
                (Wt = (ct[0].comp + ct[2].comp - ct[1].comp - ct[3].comp) / 2));
        let Kt = Q.slow;
        _ &&
            ((Kt[0] = St),
                (Kt[1] = zt),
                (Kt[2] = Wt),
                Q.y.set(0),
                Q.p.set(0),
                Q.r.set(0));
        let le = __ctx.bh(12, nt);
        ((Kt[0] += (St - Kt[0]) * le),
            (Kt[1] += (zt - Kt[1]) * le),
            (Kt[2] += (Wt - Kt[2]) * le),
            Q.y.to(__ctx.De(St - Kt[0], -0.04, 0.04), nt),
            Q.p.to(__ctx.De(zt - Kt[1], -0.05, 0.05), nt),
            Q.r.to(__ctx.De(Wt - Kt[2], -0.05, 0.05), nt),
            (Q.amount = __ctx.De((Math.abs(Q.y.v) + Math.abs(Q.p.v)) * 1.5, 0, 1)));
    }
    let lt = (nt) => {
        nt = __ctx.De(nt, 0, d.n - 1.001);
        let ct = nt | 0;
        return __ctx.li(d.y[ct], d.y[ct + 1], nt - ct);
    };
    function et(nt, ct) {
        let St = lt(l.s), zt = 1.64 + (lt(l.s - ct * 4) - St) * 0.49, Wt = 0;
        for (let Kt = 12; Kt <= 44; Kt += 4)
            Wt = Math.max(Wt, zt + ((zt - lt(l.s + ct * Kt) + St) * (nt - 1.95)) / (Kt + 1.95));
        return Wt;
    }
    function B(nt, ct, St) {
        let zt = ct ? 7.9 : xt.d, Wt = ct ? 2.45 : xt.h, Kt = St.look, le = Kt ? __ctx.De(__ctx._i(Kt.x), -1, 1) : 0, te = !!(Kt && Kt.back), qt = l.vh, he = __ctx.ji(3, 11, l.along), st = qt > 3 ? __ctx.De((l.along / qt) * 2, -1, 1) : 1, Lt = __ctx.De(__ctx.Er(l.velYaw - l.yaw), -1.1, 1.1) * he, Pt = l.yaw + Lt * 0.58;
        (($.yaw.w = __ctx.li(5, 8.5, __ctx.ji(0, 14, qt))),
            _ &&
                ($.yaw.set(Pt),
                    $.dy.set(0),
                    $.slope.set(qt > 3
                        ? __ctx.De(l.v[1] / qt, -0.35, 0.35) * st
                        : Math.asin(__ctx.De(l.f[1], -0.5, 0.5))),
                    $.acc.set(0),
                    $.lat.set(0),
                    $.lift.set(0),
                    $.fov.set(it(qt, ct)),
                    $.roll.set(0),
                    $.look.set(0),
                    $.pitch.set(0),
                    $.arm.set(1),
                    $.aim.set(0),
                    $.rise.set(0),
                    (E = l.p[1])),
            $.yaw.turn(Pt, nt));
        {
            let ii = __ctx.Er($.yaw.x - Pt), bi = 0.55;
            Math.abs(ii) > bi && ($.yaw.x = Pt + Math.sign(ii) * bi);
        }
        $.look.to(le * 1.5, nt);
        let $t = $.yaw.x - $.look.x + (te ? jl : 0), ae = Math.sin($t), ce = Math.cos($t), Ne = $.slope.to(qt > 3
            ? __ctx.De(l.v[1] / qt, -0.35, 0.35) * st
            : Math.asin(__ctx.De(l.f[1], -0.35, 0.35)), nt), Le = Math.cos($t - l.yaw);
        (nt > 0 &&
            (($.dy.x += __ctx.De(l.p[1] - E - Ne * st * qt * nt, -0.5, 0.5)),
                $.dy.to(0, nt)),
            (E = l.p[1]));
        let Oe = l.p[1] - __ctx.De($.dy.x, -0.45, 0.6), Ve = $.acc.to(__ctx.De(l.a[2], -11, 9), nt), se = zt + Ve * 0.055 + __ctx.ji(8, 50, qt) * (ct ? 0.7 : 0.45), pe = l.p[0] - ae * se, me = l.p[2] - ce * se, Te = Wt - Ne * se * Le * (Ne * Le > 0 ? 0.7 : 1), Me = Oe + Te, Ue = 0;
        if (d) {
            let ii = __ctx.De(Math.round(l.s), 0, d.n - 1), bi = ae * d.tx[ii] + ce * d.tz[ii], $i = __ctx.ji(0.5, 0.9, Math.abs(bi)) *
                __ctx.ji(d.hw[ii] + 5, d.hw[ii] + 1, Math.abs(l.d)), ln = $i > 0 ? $i * __ctx.De(et(se, bi < 0 ? -1 : 1) - Te, 0, 0.9) : 0;
            ((Ue = _ ? $.rise.set(ln) : $.rise.to(ln, nt)), (Me += Ue));
        }
        if (d && !te && (d.project(pe, me, l.s, c), Math.abs(c.s - l.s) < 40)) {
            let ii = __ctx.De(Math.round(c.s), 0, d.n - 1), bi = Math.max(d.hw[ii] + 0.35, Math.abs(l.d) + 0.5), $i = bi - 1.3, ln = Math.abs(c.d);
            if (ln > $i) {
                let _s = Math.sign(c.d) * ($i + 1.3 * Math.tanh((ln - $i) / 1.3) - ln);
                ((pe -= d.tz[ii] * _s), (me += d.tx[ii] * _s));
            }
        }
        if (d) {
            let ii = pe - l.p[0], bi = me - l.p[2], $i = ii * ii + bi * bi, ln = se * 0.86;
            if ($i < ln * ln) {
                let _s = __ctx.De(Math.round(l.s), 0, d.n - 1), Ir = d.tx[_s], Ta = d.tz[_s], lo = ii * Ir + bi * Ta, Ql = Math.max(0, $i - lo * lo);
                (_ || Math.abs(lo) > 0.6) && (yt = lo < 0 ? -1 : 1);
                let Dn = Math.sqrt(Math.max(0, ln * ln - Ql)) * yt - lo;
                ((pe += Ir * Dn), (me += Ta * Dn));
            }
        }
        (qt > 2.5 || te || !d
            ? (Y.a = Y.h = Y.t = 0)
            : (!Kt || !le) &&
                ((Y.t -= nt),
                    (_ || Y.t <= 0) && ((Y.t = 0.4), Z(pe - l.p[0], me - l.p[2], Me))),
            _ && ($.round.set(Y.a), $.high.set(Y.h)));
        {
            let ii = $.round.turn(Y.a, nt);
            if (($.high.to(Y.h, nt), Math.abs(ii) > 1e-4 || $.high.x > 1e-4)) {
                let bi = pe - l.p[0], $i = me - l.p[2], ln = Math.cos(ii), _s = Math.sin(ii);
                ((pe = l.p[0] + bi * ln + $i * _s),
                    (me = l.p[2] - bi * _s + $i * ln),
                    (Me += $.high.x));
            }
        }
        let si = 0;
        if (d && d.solids) {
            let ii = 1.6 + qt * 0.22, bi = qt > 2 ? 1 / qt : 0;
            ((O.x = pe),
                (O.y = Me),
                (O.z = me),
                (O.dx = bi ? l.v[0] * bi : ae),
                (O.dz = bi ? l.v[2] * bi : ce),
                (O.L = ii),
                (O.left = O.right = 0),
                d.solids(pe, me, ii, N),
                (si = O.left - O.right),
                O.left > 0.05 && O.right > 0.05 && (si *= 0.5));
        }
        $.lat.to(__ctx.De(si, -1.8, 1.8), nt);
        {
            let ii = qt > 2 ? 1 / qt : 0, bi = ii ? l.v[0] * ii : ae, $i = ii ? l.v[2] * ii : ce;
            ((pe += $i * $.lat.x), (me -= bi * $.lat.x));
        }
        let yi = L(pe, me) + (ct ? 0.85 : 0.7), zi = Math.max(0, yi - Me);
        for (let ii = 1; ii < 4; ii++) {
            let bi = ii / 4, $i = L(__ctx.li(pe, l.p[0], bi), __ctx.li(me, l.p[2], bi)) + 0.32, ln = __ctx.li(Me, l.p[1] + 1.15, bi);
            zi = Math.max(zi, ($i - ln) / (1 - bi));
        }
        (($.lift.w = zi > $.lift.x ? 22 : 5),
            (Me += Math.max(0, $.lift.to(zi, nt))),
            Me < yi - 0.3 && (Me = yi - 0.3));
        let ni = 1;
        for (let ii = 0; ii < 30 && q(__ctx.li(l.p[0], pe, ni), Me, __ctx.li(l.p[2], me, ni), 0.5); ii++)
            ni -= 0.026;
        (ni < 0.7 && (ni = 0.7),
            ($.arm.w = ni < $.arm.x ? 26 : 5),
            $.arm.to(ni, nt),
            ni < $.arm.x &&
                q(__ctx.li(l.p[0], pe, $.arm.x), Me, __ctx.li(l.p[2], me, $.arm.x), 0.2) &&
                $.arm.set(ni),
            (pe = __ctx.li(l.p[0], pe, Math.min(1, $.arm.x))),
            (me = __ctx.li(l.p[2], me, Math.min(1, $.arm.x))));
        {
            let ii = L(pe, me) + 0.4;
            Me < ii && (Me = ii);
        }
        {
            let ii = pe - l.p[0], bi = Me - l.p[1], $i = me - l.p[2], ln = Math.abs(l.l[0] * ii + l.l[1] * bi + l.l[2] * $i), _s = Math.abs(l.f[0] * ii + l.f[1] * bi + l.f[2] * $i), Ir = __ctx.ji(1.9, 1.3, ln) * __ctx.ji(3.3, 2.6, _s);
            Ir > 0 && (Me = Math.max(Me, l.p[1] + 2.3 * Ir));
        }
        J(nt);
        let Qi = te ? 0 : 1;
        ((f.x = pe), (f.y = Me + Q.y.x * 0.22 * Qi), (f.z = me));
        let Ns = te
            ? ct
                ? -1.5
                : 0.5
            : __ctx.li(1.2, 3.4, __ctx.ji(0, 25, qt)) * Math.max(0, Math.cos($.round.x)), Cr = l.p[0] + ae * Ns, Ss = l.p[2] + ce * Ns, Bo = Oe + 1.12 + Ue * 0.5 + Ne * Ns * Le;
        ((f.yaw = Math.atan2(Cr - f.x, Ss - f.z)),
            (f.pitch =
                Math.atan2(Bo - f.y, Math.hypot(Cr - f.x, Ss - f.z)) +
                    $.pitch.to(-Ve * 0.0016, nt) +
                    Q.p.x * 0.055 * Qi));
        let ao = Math.atan2(l.l[1], Math.max(0.2, l.u[1]));
        ((f.roll =
            $.roll.to(__ctx.De(-ao * 0.22 - __ctx.De(l.a[0], -12, 12) * 0.0016, -0.06, 0.06), nt) +
                Q.r.x * 0.05 * Qi),
            (f.fov = $.fov.to(it(qt, ct), nt)),
            (f.near = 0.14),
            (f.rigid = !1),
            (Jt.view = "outside"));
    }
    let xt = { d: 5.7, h: 2.1 }, yt = -1, it = (nt, ct) => (ct ? 47 : 50) + 15 * __ctx.ji(4, 56, nt), at = {
        x: new __ctx.ei(15, 0.5),
        y: new __ctx.ei(17, 0.5),
        z: new __ctx.ei(13, 0.55),
        look: new __ctx.ei(5),
        turn: new __ctx.ei(11),
        roll: new __ctx.ei(9, 0.7),
        nod: new __ctx.ei(11, 0.6),
        fov: new __ctx.ei(2.5),
    }, dt = (nt, ct, St) => {
        let zt = l.l, Wt = l.u, Kt = l.f;
        ((f.x = l.p[0] + zt[0] * nt + Wt[0] * ct + Kt[0] * St),
            (f.y = l.p[1] + zt[1] * nt + Wt[1] * ct + Kt[1] * St),
            (f.z = l.p[2] + zt[2] * nt + Wt[2] * ct + Kt[2] * St));
    };
    function ft(nt, ct, St, zt, Wt) {
        (u.set(l.q[0], l.q[1], l.q[2], l.q[3]),
            _ ? m.copy(u) : m.slerp(u, __ctx.bh(13, nt)),
            p.copy(u).slerp(m, ct),
            g.set(zt, St + jl, Wt, "YXZ"),
            f.q.setFromEuler(g).premultiply(p),
            (f.rigid = !0));
    }
    let Vt = (nt, ct) => (nt.anchors && nt.anchors[ct]) || AA[ct];
    function It(nt, ct, St) {
        let zt = nt.look, Wt = zt && zt.back;
        return (_ && at.turn.set(0),
            at.turn.to(zt ? __ctx.De(__ctx._i(zt.x), -1, 1) * St : 0, ct),
            -at.turn.x + (Wt ? jl : 0));
    }
    function G(nt, ct) {
        let St = Vt(ct, "cam_driver"), zt = Vy[ct.car && ct.car.id] || Vy.halden, Wt = 14, Kt = 0;
        if (d) {
            let Pt = __ctx.De(Math.round(l.s + 8 + l.vh * 0.55), 0, d.n - 1), $t = __ctx.De(Math.round(l.s + 4 + l.vh * 0.25), 0, d.n - 1);
            Kt = (d.k[Pt] + d.k[$t]) * 0.5;
        }
        let le = __ctx.De(Kt * __ctx.li(5, 11, __ctx.ji(5, 25, l.vh)) +
            __ctx.De(__ctx.Er(l.yaw - l.velYaw), -0.7, 0.7) * 0.3 * __ctx.ji(4, 10, l.along), -0.3, 0.3);
        _ &&
            (at.x.set(0),
                at.y.set(0),
                at.z.set(0),
                at.look.set(le),
                at.roll.set(0),
                at.nod.set(0),
                at.fov.set(54));
        let te = __ctx.De(l.a[0], -Wt, Wt), qt = __ctx.De(l.a[1], -26, 26), he = __ctx.De(l.a[2], -Wt, Wt);
        (at.x.to(-te * 0.003, nt),
            at.y.to(-qt * 0.0013, nt),
            at.z.to(-he * 0.0032, nt),
            at.look.to(le, nt),
            at.roll.to(__ctx.De(te * 0.0032, -0.04, 0.04), nt),
            at.nod.to(__ctx.De(qt, -20, 20) * -9e-4 - __ctx.De(he, -12, 12) * 0.0011, nt));
        let st = It(ct, nt, 1.25), Lt = ct.look && ct.look.back;
        (dt(__ctx.Pn(St, 0) + Jt.eye.x + __ctx.De(at.x.x, -0.06, 0.06), __ctx.Pn(St, 1) + zt[0] + Jt.eye.y + __ctx.De(at.y.x, -0.045, 0.035), __ctx.Pn(St, 2) +
            zt[1] +
            Jt.eye.z +
            __ctx.De(at.z.x, -0.05, 0.06) +
            (Lt ? 0.12 : 0)),
            J(nt),
            ft(nt, 0.55, st - at.look.x, zt[2] + Jt.eye.pitch + at.nod.x + (ct.look ? __ctx._i(ct.look.y) * 0.4 : 0), at.roll.x),
            (f.fov = at.fov.to(54 + 5 * __ctx.ji(15, 50, l.vh), nt)),
            (f.near = 0.05),
            (Jt.view = "cockpit"));
    }
    function P(nt, ct, St, zt, Wt, Kt, le) {
        let te = Vt(ct, St);
        (_ && at.fov.set(Kt), J(nt));
        let qt = It(ct, nt, 1.3), he = ct.look && ct.look.back;
        (he
            ? dt(0, 1.62, -0.35)
            : dt(__ctx.Pn(te, 0), __ctx.Pn(te, 1) + Q.y.x * 0.1, __ctx.Pn(te, 2)),
            ft(nt, zt, qt, Wt + (he ? 0 : __ctx._i(te.tilt)) + Q.p.x * 0.05, 0),
            (f.fov = at.fov.to(Kt + 8 * __ctx.ji(10, 52, l.vh), nt)),
            (f.near = 0.06),
            (Jt.view = he ? "outside" : le));
    }
    function F(nt, ct) {
        let St = ct.obb ? __ctx.Pn(ct.obb.half, 0) : 0.94, zt = tt;
        (J(nt), dt(zt * (St + 0.4), 0.6, -0.18));
        {
            let Wt = L(f.x, f.z) + 0.28;
            f.y < Wt && (f.y = Wt);
        }
        (ft(nt, 0.15, -zt * 0.12, -0.09 + Q.p.x * 0.08, Q.r.x * 0.1),
            (f.fov = 58),
            (f.near = 0.05),
            (Jt.view = "outside"));
    }
    function X(nt, ct) {
        (J(nt),
            dt(0, ct.obb ? __ctx.Pn(ct.obb.centre, 1) + __ctx.Pn(ct.obb.half, 1) - 0.05 : 1.6, -0.72),
            ft(nt, 0.25, jl, -0.13, 0),
            (f.fov = 62),
            (f.near = 0.06),
            (Jt.view = "outside"));
    }
    let tt = 1, ot = {
        yaw: new __ctx.ei(8, 0.68),
        pitch: new __ctx.ei(8, 0.75),
        zoom: new __ctx.ei(3),
        focus: new __ctx.ei(5),
        i: -1,
    }, wt = () => {
        let nt = Jt.tv;
        if (!nt.length)
            return -1;
        let ct = ot.i;
        if (ct >= 0 &&
            ct < nt.length &&
            l.s >= nt[ct].from - 4 &&
            l.s < nt[ct].to)
            return ct;
        let St = 0, zt = nt.length - 1;
        for (; St < zt;) {
            let Wt = (St + zt + 1) >> 1;
            nt[Wt].from <= l.s ? (St = Wt) : (zt = Wt - 1);
        }
        return St;
    }, Bt = 0.93;
    function kt(nt, ct) {
        let St = Jt.tv[ct];
        ct !== ot.i && ((ot.i = ct), (_ = !0), ut());
        let Wt = l.v, Kt = St.seed, le = Math.min(0.11, (St.frame * 0.17) / Math.max(l.vh, 1)), te = l.p[0] + Wt[0] * le - St.x, qt = l.p[1] + 0.62 - St.y, he = l.p[2] + Wt[2] * le - St.z, st = te * te + he * he, Lt = Math.hypot(te, qt, he), Pt = Math.atan2(te, he), $t = Math.atan2(qt, Math.sqrt(st)), ae = (he * Wt[0] - te * Wt[2]) / Math.max(st, 4), ce = Math.sqrt(st), Ne = (Wt[1] * ce - (qt * (te * Wt[0] + he * Wt[2])) / Math.max(ce, 1)) /
            Math.max(Lt * Lt, 4), Le = Lt;
        for (let Me = 1; Me < 5; Me++) {
            let Ue = Me * 0.08, si = te + Wt[0] * Ue, yi = he + Wt[2] * Ue;
            Le = Math.min(Le, Math.hypot(si, qt, yi));
        }
        let Oe = St.zoom
            ? Le
            : Math.max(3, Math.min(Le * 2.4, Math.pow(Le, 0.5) * Math.sqrt(26))), Ve = __ctx.De((2 * Math.atan(St.frame / 2 / Oe)) / __ctx.Gl, 6, 45), se = Math.log(Ve);
        _ &&
            (ot.yaw.set(Pt - ae * 0.03, ae * 0.9),
                ot.pitch.set($t, Ne * 0.9),
                ot.zoom.set(se),
                ot.focus.set(Math.log(Lt)));
        let pe = Math.exp(ot.zoom.x) * __ctx.Gl;
        ((ot.yaw.w = __ctx.li(6, 13, __ctx.ji(0.1, 2, Math.abs(ae)))),
            ot.yaw.turn(Pt, nt, ae * Bt),
            ot.pitch.to($t, nt, Ne * Bt),
            (ot.zoom.w = se > ot.zoom.x ? 6.5 : 1.7),
            ot.zoom.to(se, nt));
        {
            let Me = pe * V() * 0.2, Ue = __ctx.Er(ot.yaw.x - Pt);
            Math.abs(Ue) > Me &&
                ((ot.yaw.x = Pt + Math.sign(Ue) * Me),
                    Math.sign(ot.yaw.v - ae) === Math.sign(Ue) && (ot.yaw.v = ae));
            let si = pe * 0.22, yi = ot.pitch.x - $t;
            Math.abs(yi) > si &&
                ((ot.pitch.x = $t + Math.sign(yi) * si),
                    Math.sign(ot.pitch.v - Ne) === Math.sign(yi) && (ot.pitch.v = Ne));
        }
        let me = St.hand * pe, Te = __ctx.ji(16, 5, Lt) * __ctx.ji(8, 30, l.vh) * 0.0016;
        ((f.x = St.x + __ctx.Tr(x * 0.7, Kt) * 0.012 * St.hand),
            (f.y = St.y + __ctx.Tr(x * 0.8, Kt + 3) * 0.01 * St.hand),
            (f.z = St.z),
            (f.yaw =
                ot.yaw.x +
                    __ctx.Tr(x * 1.1, Kt + 7) * 0.016 * me +
                    Te * Math.sin(x * 71 + Kt)),
            (f.pitch =
                ot.pitch.x +
                    pe * 0.03 +
                    __ctx.Tr(x * 1.25, Kt + 11) * 0.014 * me +
                    Te * Math.sin(x * 83 + Kt)),
            (f.roll = __ctx.Tr(x * 0.5, Kt + 5) * 0.01 * St.hand),
            (f.fov = Math.exp(ot.zoom.x)),
            (f.near = 0.3),
            (f.rigid = !1),
            ot.focus.to(Math.log(Lt), nt),
            (o.focus = Math.exp(ot.focus.x)),
            (o.fstop = 4),
            (r.dof = o),
            (a.drops = Jt.snowing * (Kt % 1 < 0.55 ? 0.55 : 0)),
            (a.specks =
                Jt.snowing > 0 ? 0 : St.high < 2 && Kt % 1 > 0.45 ? 0.35 : 0),
            (a.seed = Kt),
            (r.lens = a),
            (r.gain = 1.7),
            (Jt.view = "outside"),
            (Q.amount = Te * 400));
    }
    let Nt = { n: 0, x: null, y: null, z: null, h: null };
    function mt() {
        let nt = d.n, ct = (zt, Wt) => {
            let Kt = new Float32Array(nt), le = 0, te = (qt) => zt[__ctx.De(qt, 0, nt - 1)];
            for (let qt = -Wt; qt <= Wt; qt++)
                le += te(qt);
            for (let qt = 0; qt < nt; qt++)
                ((Kt[qt] = le / (2 * Wt + 1)),
                    (le += te(qt + Wt + 1) - te(qt - Wt)));
            return Kt;
        };
        ((Nt.n = nt),
            (Nt.x = ct(ct(d.x, 5), 5)),
            (Nt.z = ct(ct(d.z, 5), 5)),
            (Nt.y = ct(ct(d.y, 9), 9)));
        let St = new Float32Array(nt);
        for (let zt = 0; zt < nt; zt++)
            St[zt] = Math.atan2(d.tx[zt], d.tz[zt]);
        for (let zt = 1; zt < nt; zt++)
            St[zt] = St[zt - 1] + __ctx.Er(St[zt] - St[zt - 1]);
        Nt.h = ct(ct(St, 16), 16);
    }
    let Mt = (nt, ct) => {
        ct = __ctx.De(ct, 0, Nt.n - 1.001);
        let St = ct | 0;
        return nt[St] + (nt[St + 1] - nt[St]) * (ct - St);
    }, gt = {
        s: new __ctx.ei(2.2, 1),
        d: new __ctx.ei(1.6),
        yaw: new __ctx.ei(5.5, 0.9),
        pitch: new __ctx.ei(5, 0.9),
        roll: new __ctx.ei(2.4),
        y: new __ctx.ei(3),
        x: new __ctx.ei(1.1),
        z: new __ctx.ei(1.1),
        dir: new __ctx.ei(0.9),
        el: new __ctx.ei(1.1),
        fov: new __ctx.ei(1.5),
        want: 0.75,
        lift: new __ctx.ei(6),
    };
    function Yt(nt, ct) {
        (Nt.n || mt(), l.s > Nt.n - 26 && (ct = !1));
        let St = (l.vh > 1 &&
            Math.sign(l.v[0] * Math.sin(Mt(Nt.h, l.s)) +
                l.v[2] * Math.cos(Mt(Nt.h, l.s)))) ||
            1, zt = ct
            ? -(8.5 + 1.8 * Math.sin(x * 0.31))
            : 8.2 + 2 * Math.sin(x * 0.27 + 1), Wt = l.s - zt, Kt = l.vh * St;
        ((_ || Math.abs(gt.s.x - Wt) > 60) &&
            (gt.s.set(Wt, Kt),
                gt.d.set(l.d * 0.5),
                gt.y.set(0),
                gt.lift.set(0),
                gt.roll.set(0)),
            gt.s.to(Wt, nt, Kt),
            gt.d.to(__ctx.De(l.d * 0.55, -2.2, 2.2), nt));
        let le = gt.s.x, te = Mt(Nt.h, le), qt = -Math.cos(te), he = Math.sin(te), st = (ct ? 1.7 : 2.9) + 0.7 * Math.sin(x * 0.37), Lt = Mt(Nt.x, le) + qt * gt.d.x, Pt = Mt(Nt.z, le) + he * gt.d.x, $t = Mt(Nt.y, le) + st, ae = Math.max(0, L(Lt, Pt) + 1.1 - $t);
        for (let Me = 1; Me < 4; Me++) {
            let Ue = Me / 4;
            ae = Math.max(ae, (L(__ctx.li(Lt, l.p[0], Ue), __ctx.li(Pt, l.p[2], Ue)) +
                0.5 -
                __ctx.li($t, l.p[1] + 1, Ue)) /
                (1 - Ue));
        }
        $t += Math.max(0, gt.lift.to(ae, nt));
        let ce = L(Lt, Pt) + 0.7;
        ($t < ce && ($t = ce), (f.x = Lt), (f.y = $t), (f.z = Pt));
        let Ne = l.p[0] - Lt, Le = l.p[2] - Pt, Oe = l.p[1] + 0.8 - $t, Ve = Math.hypot(Ne, Le), se = Math.atan2(Ne, Le), pe = Math.atan2(Oe, Math.max(1, Ve));
        (_ && (gt.yaw.set(se), gt.pitch.set(pe)),
            gt.yaw.turn(se, nt),
            gt.pitch.to(pe, nt));
        let me = __ctx.De(Math.round(le + 6), 0, d.n - 1);
        gt.roll.to(__ctx.De(-d.k[me] * l.vh * l.vh * 0.035, -0.26, 0.26) * (ct ? -0.5 : 1), nt);
        {
            let Me = __ctx.Er(gt.yaw.x - se), Ue = 0.24;
            Math.abs(Me) > Ue && (gt.yaw.x = se + Math.sign(Me) * Ue);
        }
        ((f.yaw = gt.yaw.x),
            (f.pitch = gt.pitch.x + 0.05),
            (f.roll = gt.roll.x),
            (f.fov = ct ? 40 : 52),
            (f.near = 0.2),
            (f.rigid = !1),
            (Jt.view = "outside"),
            (Q.amount = 0),
            (r.gain = 1.4));
        let Te = q(f.x, f.y, f.z, 0.5);
        if (Te) {
            let Me = f.x - Te.x, Ue = f.z - Te.z, si = (Te.r + 0.5) / (Math.hypot(Me, Ue) || 1);
            ((f.x = Te.x + Me * si), (f.z = Te.z + Ue * si));
        }
    }
    let Xt = [0.64, 0.82, 1, 1.18, 1.34, 1.47], Ht = [0, -0.55, 0.55], At = 54, ht = { k: 0, best: 0, cost: 9, off: 0, hold: -1 };
    function Ut(nt, ct, St, zt = !0) {
        let Wt = Mt(d.x, nt), Kt = Mt(d.y, nt) + 0.9, le = Mt(d.z, nt), te = Mt(Nt.h, nt + 10) + St, qt = Math.cos(ct) * At, he = Wt - Math.sin(te) * qt, st = le - Math.cos(te) * qt;
        return K(he, Math.max(Kt + At * Math.sin(ct), d.terr(he, st) + 33), st, Wt, Kt, le, zt ? 1.15 : 1, zt ? 1.7 : 0.3);
    }
    let Gt = () => 0.12 * Math.sin(x * 0.11 + tt);
    function Rt(nt) {
        let ct = Xt[nt % 6], St = Ht[(nt / 6) | 0], zt = _
            ? 0
            : Math.abs(ct - gt.want) * 0.9 + Math.abs(St - ht.off) * 0.35;
        zt += Math.abs(St) * 0.1 + ct * 0.12;
        for (let Wt = 0; Wt < 5; Wt++) {
            let Kt = l.s + l.vh * Wt * 0.9, le = St + Gt();
            Ut(Kt, ct, le) || (zt += Ut(Kt, ct, le, !1) ? 0.4 : 0.5);
        }
        zt < ht.cost && ((ht.cost = zt), (ht.best = nt));
    }
    function U(nt, ct, St, zt) {
        if (ct < 0)
            return Ot(nt, St, zt);
        if ((W || (W = Xl(d)), !W))
            return 1;
        let Wt = Jt.tv[ct], Kt = nt.data, le = 0, te = 0;
        for (let qt = St; qt < zt; qt += 0.2) {
            let he = nt.at(nt.find(nt.from + qt));
            (le++,
                Lm(W, Wt.x, Wt.y, Wt.z, Kt[he + 1], Kt[he + 2] + 0.9, Kt[he + 3]) &&
                    te++);
        }
        return le ? te / le : 1;
    }
    function Ot(nt, ct, St) {
        Nt.n || mt();
        let zt = nt.data, Wt = nt.at(nt.find(nt.from + ct)), Kt = nt.at(nt.find(nt.from + St)), le = d.project(zt[Wt + 1], zt[Wt + 3], null, c).s, te = d.project(zt[Kt + 1], zt[Kt + 3], null, c).s, qt = 0;
        for (let he = 0; he < 18; he++) {
            let st = 0, Lt = 0;
            for (let Pt = le; Pt <= te; Pt += 7)
                (st++, Ut(Pt, Xt[he % 6], Ht[(he / 6) | 0]) && Lt++);
            ((Lt = Lt / (st || 1) - he * 0.002),
                Lt > qt && ((qt = Lt), (U.pick = he)));
        }
        return qt;
    }
    function ie(nt) {
        Nt.n || mt();
        let ct = Mt(Nt.h, l.s + 10) + Gt(), St = At;
        if (_) {
            if (((ht.cost = 9), (ht.off = 0), (gt.want = 0.7), ht.hold >= 0))
                ht.best = ht.hold;
            else
                for (let qt = 0; qt < 18; qt++)
                    Rt(qt);
            ((gt.want = Xt[ht.best % 6]),
                (ht.off = Ht[(ht.best / 6) | 0]),
                (ht.k = 0),
                (ht.cost = 9),
                gt.x.set(l.p[0], l.v[0]),
                gt.z.set(l.p[2], l.v[2]),
                gt.y.set(l.p[1], l.v[1]),
                gt.dir.set(ct + ht.off),
                gt.el.set(gt.want),
                gt.fov.set(17));
        }
        (gt.x.to(l.p[0], nt, l.v[0]),
            gt.z.to(l.p[2], nt, l.v[2]),
            (gt.y.w = 1.2),
            gt.y.to(l.p[1], nt, l.v[1]),
            (gt.y.w = 3),
            gt.dir.turn(ct + ht.off, nt),
            nt > 0 &&
                ht.hold < 0 &&
                (Rt(ht.k),
                    ++ht.k === 18 &&
                        ((gt.want = Xt[ht.best % 6]),
                            (ht.off = Ht[(ht.best / 6) | 0]),
                            (ht.k = 0),
                            (ht.cost = 9))));
        let zt = gt.el.to(gt.want, nt), Wt = Math.cos(zt) * St;
        ((f.x = gt.x.x - Math.sin(gt.dir.x) * Wt),
            (f.z = gt.z.x - Math.cos(gt.dir.x) * Wt),
            (f.y = gt.y.x + St * Math.sin(zt) + __ctx.Tr(x * 0.4, 3) * 0.5));
        {
            let qt = L(f.x, f.z), he = Math.max(0, Math.max(qt, L(f.x + l.v[0] * 1.2, f.z + l.v[2] * 1.2), L(f.x + l.v[0] * 2.4, f.z + l.v[2] * 2.4)) +
                33 -
                f.y);
            (_ && gt.lift.set(he),
                (gt.lift.w = 1.6),
                (f.y += gt.lift.to(he, nt)),
                (gt.lift.w = 6),
                f.y < qt + 29 && (f.y = qt + 29));
        }
        let Kt = l.p[0] - f.x, le = l.p[1] + 0.5 - f.y, te = l.p[2] - f.z;
        ((f.yaw = Math.atan2(Kt, te) + __ctx.Tr(x * 0.9, 2) * 0.006),
            (f.pitch =
                Math.atan2(le, Math.hypot(Kt, te)) + __ctx.Tr(x, 6) * 0.005 + 0.012),
            (f.roll = __ctx.Tr(x * 0.3, 8) * 0.03),
            (f.fov = gt.fov.to(17 + 4 * Math.sin(x * 0.2), nt)),
            (f.near = 1),
            (f.rigid = !1),
            (Jt.view = "outside"),
            (Q.amount = 0),
            (o.focus = 54),
            (o.fstop = 8),
            (r.dof = o),
            (r.gain = 1.7));
    }
    let Dt = {
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        yaw: 0,
        pitch: 0,
        fov: 45,
        roll: 0,
        gain: 1,
        ready: !1,
    }, oe = {
        x: 0,
        y: 0,
        z: 0,
        yaw: 0,
        pitch: 0,
        fov: 45,
        gain: 1,
        ready: !1,
        here: !1,
    };
    function ne() {
        ((Dt.x = n.position.x), (Dt.y = n.position.y), (Dt.z = n.position.z));
        let nt = n.matrixWorld.elements, ct = Math.hypot(nt[8], nt[9], nt[10]) || 1;
        ((Dt.yaw = Math.atan2(-nt[8] / ct, -nt[10] / ct)),
            (Dt.pitch = Math.asin(__ctx.De(-nt[9] / ct, -1, 1))),
            (Dt.vx = Dt.vy = Dt.vz = 0),
            (Dt.fov = n.fov),
            (Dt.gain = D),
            (Dt.ready = !0));
    }
    function _e(nt) {
        if (oe.ready && !oe.here) {
            for (let ct of ["x", "y", "z", "yaw", "pitch", "fov", "gain"])
                Dt[ct] = oe[ct];
            Dt.vx = Dt.vy = Dt.vz = Dt.roll = 0;
        }
        else
            nt !== "photo" && ne();
        oe.here && ((oe.here = !1), (oe.ready = !0));
    }
    function xe(nt, ct) {
        let St = ct.held, zt = ct.sticks, Wt = ct.mouse, Kt = (Le) => (St && St.has(Le) ? 1 : 0), le = f.fov / 50;
        (Wt &&
            ((Dt.yaw -= __ctx._i(Wt.dx) * 0.0024 * le),
                (Dt.pitch -= __ctx._i(Wt.dy) * 0.0024 * le)),
            zt &&
                ((Dt.yaw -= __ctx._i(zt.x) * 2.3 * nt * le),
                    (Dt.pitch -= __ctx._i(zt.y) * 1.8 * nt * le)),
            (Dt.pitch = __ctx.De(Dt.pitch, -1.5, 1.5)),
            w !== "photo" &&
                (Dt.fov = __ctx.De(Dt.fov *
                    Math.exp((Kt("ArrowDown") - Kt("ArrowUp") - (zt ? __ctx._i(zt.zoom) : 0)) *
                        0.9 *
                        nt +
                        (Wt ? __ctx._i(Wt.dz) * 0.1 : 0)), 6, 80)));
        let te = Kt("KeyW") - Kt("KeyS") - (zt ? __ctx._i(zt.ly) : 0), qt = Kt("KeyD") - Kt("KeyA") + (zt ? __ctx._i(zt.lx) : 0), he = Kt("KeyE") - Kt("KeyQ") + (zt ? __ctx._i(zt.up) - __ctx._i(zt.down) : 0), st = Kt("ShiftLeft") || Kt("ShiftRight")
            ? 34
            : Kt("ControlLeft")
                ? 1.5
                : 8, Lt = Math.cos(Dt.pitch), Pt = Math.sin(Dt.yaw), $t = Math.cos(Dt.yaw), ae = __ctx.bh(9, nt);
        ((Dt.vx += ((Pt * Lt * te - $t * qt) * st - Dt.vx) * ae),
            (Dt.vy += ((Math.sin(Dt.pitch) * te + he) * st - Dt.vy) * ae),
            (Dt.vz += (($t * Lt * te + Pt * qt) * st - Dt.vz) * ae),
            (Dt.x += Dt.vx * nt),
            (Dt.y += Dt.vy * nt),
            (Dt.z += Dt.vz * nt));
        let ce = L(Dt.x, Dt.z) + 0.28;
        Dt.y < ce && ((Dt.y = ce), Dt.vy < 0 && (Dt.vy = 0));
        let Ne = q(Dt.x, Dt.y, Dt.z, 0.3);
        if (Ne) {
            let Le = Dt.x - Ne.x, Oe = Dt.z - Ne.z, Ve = (Ne.r + 0.3) / (Math.hypot(Le, Oe) || 1);
            ((Dt.x = Ne.x + Le * Ve), (Dt.z = Ne.z + Oe * Ve));
        }
        if (((f.x = Dt.x),
            (f.y = Dt.y),
            (f.z = Dt.z),
            (f.yaw = Dt.yaw),
            (f.pitch = Dt.pitch),
            (f.roll = Dt.roll),
            (f.fov = Dt.fov),
            (r.gain = Dt.gain),
            (f.near = 0.1),
            (f.rigid = !1),
            (Jt.view = "outside"),
            (Q.amount = 0),
            oe.ready && w !== "photo"))
            for (let Le of ["x", "y", "z", "yaw", "pitch", "fov", "gain"])
                oe[Le] = Dt[Le];
    }
    let we = (nt) => (2 * Math.atan(10.125 / nt)) / __ctx.Gl, Se = (nt) => 10.125 / Math.tan((nt * __ctx.Gl) / 2), Ee = {
        active: !1,
        auto: !0,
        state: {
            focus: 8,
            fstop: 5.6,
            exposure: 0,
            vel: new Float64Array(3),
            shutter: 1 / 160,
        },
        lens: 50,
        roll: 0,
        enter() {
            (ne(),
                (y = "photo"),
                (Ee.active = !0),
                (Ee.auto = !0),
                (Ee.lens = __ctx.De(Math.round(Se(n.fov)), 14, 200)),
                (Ee.roll = 0),
                (Dt.roll = 0),
                (Dt.fov = we(Ee.lens)),
                (Ee.state.exposure = 0),
                (Ee.state.fstop = 5.6));
        },
        exit() {
            ((Ee.active = !1), (Dt.roll = 0), (M = !0));
        },
        set(nt, ct) {
            nt === "fov"
                ? ((Ee.lens = ct), (Dt.fov = we(ct)))
                : nt === "focus"
                    ? ((Ee.auto = ct == null),
                        ct != null && (Ee.state.focus = ct >= 100 ? 1e4 : ct))
                    : nt === "aperture"
                        ? (Ee.state.fstop = ct)
                        : nt === "exposure"
                            ? (Ee.state.exposure = ct)
                            : nt === "roll"
                                ? ((Ee.roll = ct), (Dt.roll = -ct * __ctx.Gl))
                                : nt === "enter"
                                    ? Ee.enter()
                                    : nt === "exit" && Ee.exit();
        },
        values() {
            return {
                fov: Ee.lens,
                focus: Math.min(100, Math.round(Ee.state.focus * 2) / 2),
                aperture: Ee.state.fstop,
                exposure: Ee.state.exposure,
                roll: Ee.roll,
            };
        },
    }, fe = { a: 0, t: 0, i: 0, spin: 0 };
    function Ie(nt, ct, St, zt, Wt, Kt, le, te, qt, he) {
        let st = ct + Math.sin(Wt) * Kt, Lt = zt + Math.cos(Wt) * Kt, Pt = St + le;
        if (he && d) {
            if (he === 1) {
                d.project(st, Lt, l.s, c);
                let ae = __ctx.De(Math.round(c.s), 0, d.n - 1), ce = Math.max(d.hw[ae] + 0.5, Math.abs(l.d) + 0.5);
                if (Math.abs(c.d) > ce && Math.abs(c.s - l.s) < 30) {
                    let Ne = Math.sign(c.d) * ce - c.d;
                    ((st -= d.tz[ae] * Ne), (Lt += d.tx[ae] * Ne));
                }
            }
            Pt = Math.max(Pt, L(st, Lt) + 0.45);
            let $t = q(st, Pt, Lt, 0.5);
            if ($t) {
                let ae = st - $t.x, ce = Lt - $t.z, Ne = ($t.r + 0.5) / (Math.hypot(ae, ce) || 1);
                ((st = $t.x + ae * Ne), (Lt = $t.z + ce * Ne));
            }
        }
        ((f.x = st),
            (f.y = Pt),
            (f.z = Lt),
            (f.yaw = Math.atan2(ct - st, zt - Lt)),
            (f.pitch = Math.atan2(St + qt - Pt, Math.hypot(ct - st, zt - Lt))),
            (f.roll = 0),
            (f.fov = te),
            (f.near = 0.12),
            (f.rigid = !1),
            (Jt.view = "outside"),
            (Q.amount = 0));
    }
    let ve = 6.5;
    function Fe(nt, ct) {
        let St = __ctx.De(b / ve, 0, 1), zt = St * St * (3 - 2 * St);
        if (St >= 1) {
            B(nt, !1, ct);
            return;
        }
        let Wt = b <= 0, Kt = _;
        ((_ = Wt || Kt), B(nt, !1, ct), (_ = Kt));
        let le = f.x, te = f.y, qt = f.z, he = f.fov, st = f.yaw, Lt = f.pitch, Pt = __ctx.li(0.62, jl, zt), $t = 3 / Math.max(0.35, Math.abs(Math.sin(Pt))), ae = Math.min($t, __ctx.li(5.6, xt.d, zt)), ce = __ctx.ji(0.72, 1, zt);
        (Ie(nt, l.p[0], l.p[1], l.p[2], l.yaw + Pt, ae, __ctx.li(0.72, xt.h, __ctx.ji(0.25, 1, zt)), __ctx.li(38, he, ce), __ctx.li(0.62, 1.1, zt), 1),
            (f.x = __ctx.li(f.x, le, ce)),
            (f.y = __ctx.li(f.y, te, ce)),
            (f.z = __ctx.li(f.z, qt, ce)),
            (f.yaw += __ctx.Er(st - f.yaw) * ce),
            (f.pitch = __ctx.li(f.pitch, Lt, ce)),
            ce < 0.5 &&
                ((o.focus =
                    Math.hypot(f.x - l.p[0], f.y - l.p[1], f.z - l.p[2]) - 0.8),
                    (o.fstop = 2.8),
                    (r.dof = o)));
    }
    let jt = { n: 0, x: null, y: null, z: null, s0: 0 };
    function ee() {
        let ct = Math.floor((d.finishS - d.startS + 200) / 10), St = (te, qt, he) => {
            for (let st = 0; st < he; st++) {
                let Lt = new Float32Array(ct);
                for (let Pt = 0; Pt < ct; Pt++) {
                    let $t = 0, ae = 0;
                    for (let ce = Math.max(0, Pt - qt); ce <= Math.min(ct - 1, Pt + qt); ce++)
                        (($t += te[ce]), ae++);
                    Lt[Pt] = $t / ae;
                }
                te = Lt;
            }
            return te;
        }, zt = new Float32Array(ct), Wt = new Float32Array(ct), Kt = new Float32Array(ct);
        for (let te = 0; te < ct; te++) {
            let qt = __ctx.De(Math.round(d.startS - 100 + te * 10), 0, d.n - 1);
            ((zt[te] = d.x[qt]), (Kt[te] = d.z[qt]));
        }
        ((jt.x = St(zt, 7, 3)), (jt.z = St(Kt, 7, 3)));
        for (let te = 0; te < ct; te++) {
            let qt = -1e9;
            for (let he = -40; he <= 40; he += 20)
                for (let st = -40; st <= 40; st += 20)
                    qt = Math.max(qt, d.terr(jt.x[te] + he, jt.z[te] + st));
            Wt[te] = qt + (d.id === "snow" ? 34 : 33);
        }
        let le = new Float32Array(ct);
        for (let te = 0; te < ct; te++) {
            let qt = -1e9;
            for (let he = Math.max(0, te - 9); he <= Math.min(ct - 1, te + 9); he++)
                qt = Math.max(qt, Wt[he]);
            le[te] = qt;
        }
        ((jt.y = St(le, 5, 3)), (jt.n = ct));
    }
    let ue = (nt, ct) => {
        ct = __ctx.De(ct, 1, jt.n - 2.001);
        let St = ct | 0, zt = ct - St, Wt = nt[St - 1], Kt = nt[St], le = nt[St + 1], te = nt[Math.min(jt.n - 1, St + 2)];
        return (Kt +
            0.5 *
                zt *
                (le -
                    Wt +
                    zt *
                        (2 * Wt - 5 * Kt + 4 * le - te + zt * (3 * (Kt - le) + te - Wt))));
    };
    function de(nt) {
        jt.n || ee();
        let ct = 24, St = 1.7, zt = Math.max(1, Math.floor((jt.n - 12) / (ct * St + 6)));
        (fe.t >= ct || b <= 0) &&
            ((fe.t = 0),
                (fe.i = b <= 0 ? 0 : (fe.i + 1 + (zt > 3 ? 2 : 0)) % zt),
                b > 0 && ut());
        let Wt = 3 + fe.i * (ct * St + 6) + fe.t * St;
        ((fe.t += nt),
            (Jt.fade = Math.max(__ctx.ji(0.7, 0, fe.t), __ctx.ji(ct - 0.7, ct, fe.t))));
        let Kt = ue(jt.x, Wt), le = ue(jt.y, Wt), te = ue(jt.z, Wt), qt = ue(jt.x, Wt + 9), he = ue(jt.z, Wt + 9), st = ue(jt.y, Wt + 9) - 33, Lt = Math.hypot(qt - Kt, he - te), Pt = ue(jt.x, Wt + 3) - ue(jt.x, Wt - 1), $t = ue(jt.z, Wt + 3) - ue(jt.z, Wt - 1);
        ((f.x = Kt),
            (f.y = le),
            (f.z = te),
            (f.yaw = Math.atan2(qt - Kt, he - te)),
            (f.pitch = Math.atan2(st - le, Lt) * 0.62),
            (f.roll = __ctx.De(__ctx.Er(f.yaw - Math.atan2(Pt, $t)) * 0.3, -0.12, 0.12)),
            (f.fov = 46),
            (f.near = 0.5),
            (f.rigid = !1),
            (Jt.view = "outside"),
            (Q.amount = 0));
    }
    function ke(nt, ct, St) {
        let zt = ct.menu, Wt = (zt && zt.centre) || l.p, Kt = __ctx.Pn(Wt, 0), le = __ctx.Pn(Wt, 1), te = __ctx.Pn(Wt, 2), qt = ct.look ? __ctx._i(ct.look.x) : 0;
        if ((b <= 0 && ((fe.a = 0), (fe.spin = 0.1)), St === "garage"))
            ((fe.spin +=
                ((Math.abs(qt) > 0.02 ? qt * 1.6 : 0.1) - fe.spin) * __ctx.bh(3, nt)),
                (fe.a += fe.spin * nt),
                Ie(nt, Kt, le, te, __ctx._i(zt && zt.yaw, l.yaw) + 0.75 + fe.a, 8.6, 1.35 + 0.25 * Math.sin(v * 0.13), 29, 0.62, zt && zt.centre ? 0 : 2),
                (Tt = __ctx._i(zt && zt.shift, 0.193)),
                (o.focus = 7.4),
                (o.fstop = 5.6),
                (r.dof = o));
        else if (St === "podium") {
            let he = __ctx._i(zt && zt.yaw, l.yaw) + 0.32 * Math.sin(v * 0.1);
            (Ie(nt, Kt, le, te, he, 9.5 - 1.2 * __ctx.ji(0, 9, b), 1.5 + 0.4 * Math.sin(v * 0.08), 34, __ctx._i(zt && zt.aim, 0.15), zt && zt.centre ? 0 : 2),
                (o.focus = 8.5),
                (o.fstop = 4),
                (r.dof = o));
        }
        else {
            let he = 0.42 + 0.3 * Math.sin(b * 0.11);
            (Ie(nt, l.p[0], l.p[1], l.p[2], l.yaw + he, 7.4 - 1.1 * Math.sin(b * 0.07), 0.85 + 0.35 * __ctx.ji(0, 14, b), 33, 0.75, 1),
                (o.focus = 5.6),
                (o.fstop = 2.8),
                (r.dof = o));
        }
    }
    function rt(nt) {
        ((fe.a = b <= 0 ? 0.5 : fe.a + 0.13 * nt),
            Ie(nt, l.p[0], l.p[1], l.p[2], l.yaw + fe.a, 6.4, 1.15 + 0.3 * Math.sin(v * 0.2), 38, 0.7, 1),
            (o.focus = 5.4),
            (o.fstop = 2.8),
            (r.dof = o));
    }
    let Tt = 0, pt = 0, Ft = t, V = () => Ft, ut = () => {
        r.cut++;
    };
    function bt(nt, ct, St) {
        if (nt === "chase" || nt === "far")
            B(ct, nt === "far", St);
        else if (nt === "cockpit")
            G(ct, St);
        else if (nt === "bonnet")
            P(ct, St, "cam_bonnet", 0.42, -0.045, 50, "bonnet");
        else if (nt === "bumper")
            P(ct, St, "cam_bumper", 0.42, 0.01, 54, "bumper");
        else if (nt === "wheel")
            F(ct, St);
        else if (nt === "rear")
            X(ct, St);
        else if (nt === "tv") {
            let zt = wt();
            zt < 0 ? B(ct, !0, St) : kt(ct, zt);
        }
        else
            nt === "finish"
                ? kt(ct, vt())
                : nt === "heli"
                    ? ie(ct)
                    : nt === "drone"
                        ? Yt(ct, !1)
                        : nt === "lead"
                            ? Yt(ct, !0)
                            : nt === "free" || nt === "photo"
                                ? xe(ct, St)
                                : nt === "start"
                                    ? Fe(ct, St)
                                    : nt === "title"
                                        ? de(ct)
                                        : nt === "garage" || nt === "podium" || nt === "line"
                                            ? ke(ct, St, nt)
                                            : nt === "orbit"
                                                ? rt(ct)
                                                : B(ct, !1, St);
    }
    let vt = () => {
        let nt = Jt.tv, ct = nt.length - 1;
        for (; ct > 0 && nt[ct].from > d.finishS + 12;)
            ct--;
        return ct;
    }, Et = { tv: 1, director: 1, finish: 1 };
    function Zt(nt, ct) {
        nt = __ctx.De(__ctx._i(nt), 0, 0.25);
        let St = Ee.active
            ? "photo"
            : ct.mode === "driver"
                ? "cockpit"
                : ct.mode || "chase";
        Et[St] && !Jt.tv.length && d && (Jt.tv = Pm(d));
        let zt = __ctx._i(ct.rate, 1), Wt = nt * zt;
        ((v += nt),
            (x += Wt),
            (r.dof = null),
            (r.lens = null),
            (r.gain = 1),
            (Tt = 0),
            (Jt.fade = 0),
            (w = St),
            (ht.hold = -1),
            (ct.vehicle || ct.car || ct.pos) && l.read(ct, d, M));
        let le = St;
        if (St === "director") {
            let te = Jt.director, qt = te.shots.length ? te.find(__ctx._i(ct.time)) : -1;
            if (((le = qt < 0 ? "tv" : te.shots[qt].mode),
                qt >= 0 && le === "heli" && (ht.hold = te.shots[qt].view ?? -1),
                qt !== S &&
                    ((S >= 0 || qt >= 0) && (_ = !0),
                        (S = qt),
                        qt >= 0 &&
                            ((tt = qt & 1 ? 1 : -1), (ot.i = le === "tv" ? -1 : ot.i))),
                le === "tv" &&
                    qt >= 0 &&
                    te.shots[qt].cam >= 0 &&
                    te.shots[qt].cam < Jt.tv.length))
                return (Qt(nt, Wt, ct, "tv", te.shots[qt].cam), n);
        }
        else
            S = -1;
        return (Qt(nt, Wt, ct, le, -1), n);
    }
    function Qt(nt, ct, St, zt, Wt) {
        let Kt = !M &&
            Math.hypot(l.p[0] - T, l.p[2] - k) >
                5 + l.vh * nt * Math.max(1, __ctx._i(St.rate, 1)) * 2.5, le = zt !== y;
        ((M || le || Kt || _) &&
            (zt === "free" && y !== "free"
                ? _e(y)
                : zt === "photo" && !(y === "free" || y === "photo")
                    ? ne()
                    : zt === "photo" && y === "free" && (le = !1),
                C > 0 && !M && !Kt
                    ? ((A.x = n.position.x - T),
                        (A.y = n.position.y - z),
                        (A.z = n.position.z - k),
                        A.q.copy(n.quaternion),
                        (A.fov = n.fov),
                        (R = I = C))
                    : zt === "free" || zt === "photo" || (ut(), (R = 0)),
                (le || M) && (b = 0),
                (_ = !(zt === "chase" && y === "start") || M || Kt),
                zt !== "tv" && zt !== "finish" && (ot.i = -1),
                (C = 0),
                (y = zt),
                (M = !1)),
            (Jt.mode = zt),
            (T = l.p[0]),
            (z = l.p[1]),
            (k = l.p[2]));
        let te = zt === "free" ||
            zt === "photo" ||
            zt === "title" ||
            zt === "garage" ||
            zt === "podium" ||
            zt === "line" ||
            zt === "start" ||
            zt === "orbit", qt = te ? nt : ct;
        if ((Wt >= 0 ? kt(qt, Wt) : bt(zt, qt, St),
            (b += qt + 1e-9),
            (_ = !1),
            !(Number.isFinite(f.x + f.y + f.z + f.fov) &&
                (f.rigid
                    ? Number.isFinite(f.q.x + f.q.w)
                    : Number.isFinite(f.yaw + f.pitch + f.roll))))) {
            M = !0;
            return;
        }
        (n.position.set(f.x, f.y, f.z),
            f.rigid
                ? n.quaternion.copy(f.q)
                : n.rotation.set(f.pitch, f.yaw + jl, f.roll));
        let st = f.fov;
        if (R > 0) {
            R = Math.max(0, R - nt);
            let Lt = 1 - R / I, Pt = Lt * Lt * Lt * (Lt * (Lt * 6 - 15) + 10);
            (n.position.set(__ctx.li(l.p[0] + A.x, f.x, Pt), __ctx.li(l.p[1] + A.y, f.y, Pt), __ctx.li(l.p[2] + A.z, f.z, Pt)),
                u.copy(n.quaternion),
                n.quaternion.copy(A.q).slerp(u, Pt),
                (st = __ctx.li(A.fov, st, Pt)));
            let $t = L(n.position.x, n.position.z) + 0.3;
            n.position.y < $t && (n.position.y = $t);
        }
        if (Ee.active) {
            let Lt = Ee.state, Pt = Lt.vel;
            (Ee.auto && (Lt.focus = __ctx.De(re(), 0.5, 1e4)),
                (Pt[0] = l.v[0]),
                (Pt[1] = l.v[1]),
                (Pt[2] = l.v[2]));
        }
        (Tt !== pt &&
            ((pt = Tt),
                Tt
                    ? n.setViewOffset(1920, 1080, -1920 * Tt, 0, 1920, 1080)
                    : n.clearViewOffset()),
            (Math.abs(n.fov - st) > 1e-4 || n.near !== f.near || n.aspect !== Ft) &&
                ((n.fov = st),
                    (n.near = f.near),
                    (n.aspect = Ft),
                    n.updateProjectionMatrix()),
            n.updateMatrixWorld(!0),
            (D = r.gain),
            (Jt.shake = Q.amount),
            (r.height = d
                ? Math.max(0, n.position.y - L(n.position.x, n.position.z))
                : 1));
    }
    function re() {
        let nt = n.matrixWorld.elements, ct = l.p[0] - n.position.x, St = l.p[1] + 0.6 - n.position.y, zt = l.p[2] - n.position.z, Wt = -(nt[8] * ct + nt[9] * St + nt[10] * zt);
        return Wt > 0.6 ? Math.max(0.6, Wt - 0.75 * __ctx.ji(1, 6, Wt)) : 12;
    }
    let Jt = {
        camera: n,
        eye: { x: 0, y: 0, z: 0, pitch: 0 },
        view: "outside",
        mode: "",
        shake: 0,
        fade: 0,
        snowing: i,
        tv: [],
        photo: Ee,
        car: l,
        director: {
            shots: [],
            find(nt) {
                let ct = Jt.director.shots, St = 0, zt = ct.length - 1;
                for (; St < zt;) {
                    let Wt = (St + zt + 1) >> 1;
                    ct[Wt].t0 <= nt ? (St = Wt) : (zt = Wt - 1);
                }
                return St;
            },
        },
        update: Zt,
        async prepare(nt) {
            if (!d || Jt.tv.length)
                return Jt.tv;
            let ct = Fm(d), St = d, zt, Wt = performance.now();
            for (; !(zt = ct.next()).done;)
                performance.now() - Wt > 10 &&
                    (nt && nt(zt.value.length ? zt.value.at(-1).to / St.n : 0),
                        await new Promise((Kt) => setTimeout(Kt, 0)),
                        (Wt = performance.now()));
            return (St === d && (Jt.tv = zt.value), Jt.tv);
        },
        plan(nt, ct) {
            return (Jt.tv.length || (Jt.tv = Pm(d)),
                (Jt.director.shots = Hy({
                    stage: d,
                    tv: Jt.tv,
                    recorder: nt,
                    open: U,
                    ...ct,
                })),
                (S = -1),
                Jt.director.shots);
        },
        setStage(nt) {
            ((d = nt),
                (W = null),
                (Jt.tv = []),
                (Jt.director.shots = []),
                (Nt.n = 0),
                (jt.n = 0),
                (M = !0),
                (ot.i = -1));
        },
        setAspect(nt) {
            ((Ft = nt), (n.aspect = nt), n.updateProjectionMatrix());
        },
        next: (nt, ct = 1) => __ctx.No[(__ctx.No.indexOf(nt === "driver" ? "cockpit" : nt) + ct + __ctx.No.length) %
            __ctx.No.length],
        blend(nt = 1) {
            C = nt;
        },
        snap() {
            M = !0;
        },
        place() {
            oe.here = !0;
        },
        unplace() {
            oe.ready = oe.here = !1;
        },
    };
    return Jt;
}
__ctx.createCameraRig = createCameraRig;
}
