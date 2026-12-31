// @ts-nocheck
export function init(__ctx: any): void {
var Wn = new Float64Array(3), Qn = new Float64Array(3), qn = new Float64Array(6), Jr = new Float64Array(3), I2 = (s, t, e) => (s < t ? t : s > e ? e : s);
__ctx.Fu = class {
    constructor(t, e) {
        ((this.v = t),
            (this.f = e),
            (this.R = t.car.wheel.radius),
            (this.ob = new Array(32).fill(null)),
            (this.was = new Array(32).fill(null)),
            (this.n = 0),
            (this.list = new Uint8Array(32)),
            (this.m = 0),
            (this.climb = e.climb),
            (this.wall = new Uint8Array(32)),
            (this.c0 = new Uint8Array(32)),
            (this.w0 = new Uint8Array(32)),
            (this.F = new Float64Array(4)),
            (this.on = !1),
            (this.top = 0),
            (this.age = 0),
            (this.off = 9),
            (this.at = new Float64Array(6)),
            (this.o = this.hitO = null));
    }
    clear() {
        ((this.n = 0),
            (this.on = !1),
            (this.top = 0),
            (this.off = 9),
            this.climb.fill(0),
            this.wall.fill(0),
            this.F.fill(0));
    }
    begin(t, e) {
        if (((this.on = !1), !e && !this.n))
            return;
        let { ob: i, was: n, climb: r, wall: o, c0: a, w0: l } = this, h = this.n;
        for (let c = 0; c < h; c++)
            ((n[c] = i[c]), (a[c] = r[c]), (l[c] = o[c]));
        for (let c = 0; c < e; c++) {
            ((i[c] = t[c]), (r[c] = o[c] = 0));
            for (let f = 0; f < h; f++)
                if (n[f] === t[c]) {
                    ((r[c] = a[f]), (o[c] = l[f]));
                    break;
                }
        }
        ((this.n = e), e || this.F.fill(0));
    }
    step(t) {
        let { v: e, f: i, n, R: r, climb: o, wall: a, ob: l, list: h } = this;
        if (!n)
            return;
        this.F.fill(0);
        let c = e.q, f = c[0], u = c[1], p = c[2], g = c[3], m = i.x, d = e.upY > 0.6, v = 2 * (f * u - g * p), x = 1 - 2 * (f * f + p * p), b = 2 * (u * p + g * f);
        for (let y = 0; y < 4; y++) {
            if (e.K.lost[y])
                continue;
            let w = 1 << y, S = i.wheel[y].first * 3, M = e.comp[y] - e.cd[y] * t, _ = (m[S] + m[S + 3] + m[S + 6] + m[S + 9]) / 4 + v * M, T = (m[S + 1] + m[S + 4] + m[S + 7] + m[S + 10]) / 4 + x * M, E = (m[S + 2] + m[S + 5] + m[S + 8] + m[S + 11]) / 4 + b * M, k = 0;
            for (let z = 0; z < n; z++) {
                let D = l[z];
                if (D.ghost || D.down)
                    continue;
                let R = D.x - _, I = D.z - E, C = D.r + r + __ctx.BODY_CONTACT_PARAMS.tread.near;
                if (R * R + I * I > C * C) {
                    ((o[z] &= ~w), (a[z] &= ~w));
                    continue;
                }
                if (!((o[z] | a[z]) & w)) {
                    let A = D.y + (D.h || 2), L = d && !__ctx.BODY_CONTACT_PARAMS.tread.walls.includes(D.kind)
                        ? this._same(w, A, _, E)
                        : -1;
                    L > 0 ||
                        (!L &&
                            A <
                                T -
                                    r +
                                    e.pen[y] +
                                    this._rise(y, R, I, D.r) +
                                    __ctx.BODY_CONTACT_PARAMS.tread.over +
                                    (__ctx.BODY_CONTACT_PARAMS.tread.side - __ctx.BODY_CONTACT_PARAMS.tread.over) * this._aside(y, v, x, b))
                        ? (o[z] |= w)
                        : (a[z] |= w);
                }
                o[z] & w && (h[k++] = z);
            }
            k &&
                ((this.m = k), this._axle(y), this._ride(y, t, _, T, E, v, x, b));
        }
    }
    _axle(t) {
        let { q: e, steerW: i } = this.v, n = Math.sin(i[t]), r = Math.cos(i[t]), o = e[0], a = e[1], l = e[2], h = e[3];
        ((Jr[0] = (1 - 2 * (a * a + l * l)) * r - 2 * (o * l + h * a) * n),
            (Jr[1] = 2 * (o * a + h * l) * r - 2 * (a * l - h * o) * n),
            (Jr[2] = 2 * (o * l - h * a) * r - (1 - 2 * (o * o + a * a)) * n));
    }
    _same(t, e, i, n) {
        let r = 0;
        for (let o = 0; o < this.n; o++) {
            let a = this.ob[o], l = this.climb[o] & t;
            if ((!l && !(this.wall[o] & t)) || __ctx.BODY_CONTACT_PARAMS.tread.walls.includes(a.kind))
                continue;
            let h = a.r + this.R, c = a.y + (a.h || 2);
            if (!((a.x - i) ** 2 + (a.z - n) ** 2 > h * h)) {
                if (!l && c < e + 0.03)
                    return -1;
                l && c > e - 0.03 && (r = 1);
            }
        }
        return r;
    }
    _rise(t, e, i, n) {
        let { gnx: r, gny: o, gnz: a } = this.v, l = Math.sqrt(e * e + i * i);
        return l > n
            ? (-(r[t] * e + a[t] * i) / Math.max(0.5, o[t])) * (1 - n / l)
            : 0;
    }
    _aside(t, e, i, n) {
        this._axle(t);
        let r = this.f.vn, o = this.f.wheel[t].first * 3, a = this.v.cd[t], l = (r[o] + r[o + 3] + r[o + 6] + r[o + 9]) / 4 + e * a, h = (r[o + 1] + r[o + 4] + r[o + 7] + r[o + 10]) / 4 + i * a, c = (r[o + 2] + r[o + 5] + r[o + 8] + r[o + 11]) / 4 + n * a;
        return (Math.abs(l * Jr[0] + h * Jr[1] + c * Jr[2]) /
            Math.max(1, Math.sqrt(l * l + h * h + c * c)));
    }
    _near(t, e, i, n, r, o, a, l) {
        let h = l.y + (l.h || 2);
        ((Wn[0] = t), (Wn[1] = e), (Wn[2] = i));
        for (let c = 0;; c++) {
            let f = Wn[0] - l.x, u = Wn[2] - l.z, p = Math.sqrt(f * f + u * u), g = p > l.r ? l.r / p : 1;
            if (((Qn[0] = l.x + f * g),
                (Qn[1] = Wn[1] < h ? Wn[1] : h),
                (Qn[2] = l.z + u * g),
                c > 3))
                return Math.sqrt((Wn[0] - Qn[0]) ** 2 +
                    (Wn[1] - Qn[1]) ** 2 +
                    (Wn[2] - Qn[2]) ** 2);
            let m = Qn[0] - t, d = Qn[1] - e, v = Qn[2] - i, x = m * n + d * r + v * o;
            ((m -= x * n), (d -= x * r), (v -= x * o));
            let b = Math.sqrt(m * m + d * d + v * v), y = b > a ? a / b : 1;
            ((Wn[0] = t + m * y), (Wn[1] = e + d * y), (Wn[2] = i + v * y));
        }
    }
    _deepest(t, e, i, n, r, o, a) {
        let l = 9;
        for (let h = 0; h < this.m; h++) {
            let c = this.ob[this.list[h]], f = this._near(t, e, i, n, r, o, a, c);
            if (f >= l)
                continue;
            if (((l = f),
                (this.o = c),
                (qn[0] = Qn[0]),
                (qn[1] = Qn[1]),
                (qn[2] = Qn[2]),
                f > 0.012)) {
                ((qn[3] = (Wn[0] - Qn[0]) / f),
                    (qn[4] = (Wn[1] - Qn[1]) / f),
                    (qn[5] = (Wn[2] - Qn[2]) / f));
                continue;
            }
            let u = c.y + (c.h || 2), p = t - c.x, g = i - c.z, m = Math.sqrt(p * p + g * g), d = m > c.r ? c.r / m : 1, v = p * (1 - d), x = e - Math.min(e, u), b = g * (1 - d), y = Math.sqrt(v * v + x * x + b * b) + 1e-9;
            ((qn[3] = v / y),
                (qn[4] = x / y),
                (qn[5] = b / y),
                (l = Math.min(0.012, y - a)));
        }
        return l;
    }
    _ride(t, e, i, n, r, o, a, l) {
        let { v: h, f: c, R: f } = this, u = __ctx.BODY_CONTACT_PARAMS.tread, p = c.wheel[t].first, g = f - u.round, m = h.punct[t] ? 0.045 + h.K.sink[t] : 0, d = u.round - m, v = h.cg, x = Jr[0], b = Jr[1], y = Jr[2], w = c.vn, S = p * 3, M = h.cd[t], _ = h.mw[t], T = h.car.tyre.kv, E = h.car.tyre.cv, k = Math.max(0.004, __ctx.BODY_CONTACT_PARAMS.strike.at - m), z = i, D = n, R = r, I = (w[S] + w[S + 3] + w[S + 6] + w[S + 9]) / 4 + o * M, C = (w[S + 1] + w[S + 4] + w[S + 7] + w[S + 10]) / 4 + a * M, A = (w[S + 2] + w[S + 5] + w[S + 8] + w[S + 11]) / 4 + l * M, L = Math.sqrt(I * I + C * C + A * A) * e;
        if (this._deepest(z, D, R, x, b, y, g) > d + L)
            return;
        let O = Math.min(12, 2 + Math.ceil(L / 0.006)), N = e / O, H = 0, q = 0, K = 0, W = 0, Y = 0, j = 0, Z = 0;
        for (let dt = 0; dt < O; dt++) {
            ((z += I * N), (D += C * N), (R += A * N));
            let ft = d - this._deepest(z, D, R, x, b, y, g);
            if (ft <= 0)
                continue;
            let Vt = qn[3], It = qn[4], G = qn[5], P = I * Vt + C * It + A * G, F = T * ft - E * P;
            if ((ft > k && (F += u.rim * (ft - k)), P > 0 && (F *= u.back), F <= 0))
                continue;
            (F > this.F[t] && (this.F[t] = F),
                F > u.crush && (F = u.crush),
                F > this.top &&
                    ((this.top = F), this.at.set(qn), (this.hitO = this.o)));
            let X = F * N, tt = X / _;
            ((I += Vt * tt),
                (C += It * tt),
                (A += G * tt),
                (H += Vt * X),
                (q += It * X),
                (K += G * X),
                (W += qn[0] * X),
                (Y += qn[1] * X),
                (j += qn[2] * X),
                (Z += X));
        }
        if (!(Z > 0))
            return;
        ((this.on = !0), (W /= Z), (Y /= Z), (j /= Z));
        let $ = H * o + q * a + K * l, Q = H - $ * o, J = q - $ * a, lt = K - $ * l;
        ((h.cd[t] += $ / _),
            this._push(Q, J, lt, W - v[0], Y - v[1], j - v[2]));
        let et = 1 / g, B = W - i, xt = Y - n, yt = j - r, it = I2((B * o + xt * a + yt * l) * et, -1, 1), at = I2((B * (b * l - y * a) +
            xt * (y * o - x * l) +
            yt * (x * a - b * o)) *
            et, -1, 1);
        for (let dt = 0; dt < 4; dt++) {
            let ft = p + dt, Vt = (0.25 +
                (dt === 0 ? at : dt === 1 ? -at : dt === 2 ? it : -it) / 2) *
                c.im[ft];
            ((w[ft * 3] += Q * Vt),
                (w[ft * 3 + 1] += J * Vt),
                (w[ft * 3 + 2] += lt * Vt));
        }
    }
    end(t) {
        if ((this.on
            ? ((this.off = 0), (this.age += t))
            : this.off < 9 && (this.off += t),
            this.top > 0 && this.age >= 0 && (!this.on || this.age > 0.03))) {
            let e = (this.top / __ctx.BODY_CONTACT_PARAMS.tread.crush) * __ctx.BODY_CONTACT_PARAMS.tread.loud, i = this.at;
            (e > 0.3 &&
                this.v._ev("hit", e / 16, i[0], i[1], i[2], i[3], i[4], i[5], {
                    solid: this.hitO,
                    dv: e,
                    speed: e,
                    structure: !1,
                }),
                (this.age = -1e9));
        }
        this.off > 0.12 && ((this.top = 0), (this.age = 0));
    }
    _push(t, e, i, n, r, o) {
        let { v: a, w: l, q: h, I: c, M: f } = this.v, u = h[0], p = h[1], g = h[2], m = h[3], d = 1 - 2 * (p * p + g * g), v = 2 * (u * p - m * g), x = 2 * (u * g + m * p), b = 2 * (u * p + m * g), y = 1 - 2 * (u * u + g * g), w = 2 * (p * g - m * u), S = 2 * (u * g - m * p), M = 2 * (p * g + m * u), _ = 1 - 2 * (u * u + p * p);
        ((a[0] += t / f), (a[1] += e / f), (a[2] += i / f));
        let T = r * i - o * e, E = o * t - n * i, k = n * e - r * t, z = (T * d + E * b + k * S) / c[0], D = (T * v + E * y + k * M) / c[1], R = (T * x + E * w + k * _) / c[2];
        ((l[0] += z * d + D * v + R * x),
            (l[1] += z * b + D * y + R * w),
            (l[2] += z * S + D * M + R * _));
    }
};
var zn = __ctx.BODY_CONTACT_PARAMS.plate, L2 = 65535;
__ctx.Pu = class {
    constructor(t, e) {
        let { x0: i, ra: n, rn: r, gapAt: o, la: a, lb: l, L0: h } = t, c = e.a, f = e.e - c, u = (A) => [i[A * 3], i[A * 3 + 1], i[A * 3 + 2]], p = 0;
        for (let A = e.l0; A < e.l1; A++)
            p += h[A];
        p /= e.l1 - e.l0;
        let g = p * zn.cell, m = new Float64Array(f).fill(1e9), d = new Int16Array(f).fill(-1), v = [];
        for (;;) {
            let A = -1, L = g;
            for (let H = 0; H < f && !(m[H] > L && ((L = m[H]), (A = H), L > 1e8)); H++)
                ;
            if (A < 0)
                break;
            let O = v.length;
            (v.push(c + A), (m[A] = 0), (d[A] = O));
            let N = [A];
            for (; N.length;) {
                let H = N.shift();
                for (let q = n[c + H]; q < n[c + H + 1]; q++) {
                    let K = r[q] - c, W = m[H] + t._d(i, c + H, c + K);
                    W < m[K] - 1e-6 && ((m[K] = W), (d[K] = O), N.push(K));
                }
            }
        }
        let x = new Map(), b = v.map(() => []);
        for (let A = 0; A < f; A++)
            for (let L = n[c + A], O = n[c + A + 1], N = L; N < O; N++) {
                if (o[N])
                    continue;
                let H = [d[A], d[r[N] - c], d[r[N + 1 < O ? N + 1 : L] - c]];
                if (H[0] === H[1] || H[1] === H[2] || H[0] === H[2])
                    continue;
                let q = [...H].sort((K, W) => K - W).join();
                if (!x.has(q)) {
                    x.set(q, H);
                    for (let K of H)
                        b[K].push(H);
                }
            }
        let y = new Map(), w = [], S = (A, L) => (A < L ? A * 4096 + L : L * 4096 + A), M = (A, L) => {
            let O = S(A, L);
            y.has(O) || (y.set(O, 0), w.push([A, L]));
        };
        for (let A = e.l0; A < e.l1; A++) {
            let L = d[a[A] - c], O = d[l[A] - c];
            L !== O && M(L, O);
        }
        for (let A of x.values())
            for (let L = 0; L < 3; L++)
                M(A[L], A[(L + 1) % 3]);
        let _ = ([A, L]) => i[v[A] * 3 + 2] + i[v[L] * 3 + 2];
        (w.sort((A, L) => _(L) - _(A)),
            w.forEach(([A, L], O) => y.set(S(A, L), O)));
        let T = w.length;
        ((this.c = Uint16Array.from(v)),
            (this.a = Uint16Array.from(w, (A) => A[0])),
            (this.b = Uint16Array.from(w, (A) => A[1])),
            (this.L = Float32Array.from(w, ([A, L]) => t._d(i, v[A], v[L]))),
            (this.Lr = Float32Array.from(this.L)),
            (this.dead = new Uint8Array(T)),
            (this.of = new Uint16Array(T)),
            (this.left = new Uint16Array(T)),
            (this.cut = new Uint16Array(e.l1 - e.l0).fill(L2)));
        for (let A = e.l0; A < e.l1; A++) {
            let L = d[a[A] - c], O = d[l[A] - c];
            if (L !== O) {
                let N = (this.cut[A - e.l0] = y.get(S(L, O)));
                this.of[N]++;
            }
        }
        this.left.set(this.of);
        let E = new Map();
        for (let A of x.values())
            for (let L = 0; L < 3; L++) {
                let O = S(A[L], A[(L + 1) % 3]);
                (E.has(O) || E.set(O, []), E.get(O).push([A[L], A[(L + 2) % 3]]));
            }
        let k = [], z = [];
        for (let [A, L] of E) {
            if (L.length !== 2 || L[0][1] === L[1][1])
                continue;
            let O = y.get(A), N = L[0][0], H = this.a[O] === N ? this.b[O] : this.a[O], q = L[0][1], K = L[1][1], W = u(v[N]), Y = u(v[H]), j = u(v[K]), Z = u(v[q]), $ = Y.map((G, P) => G - W[P]), Q = Z.map((G, P) => G - j[P]), J = W.map((G, P) => G - j[P]), lt = (G, P) => G[0] * P[0] + G[1] * P[1] + G[2] * P[2], et = lt($, $), B = lt($, Q), xt = lt(Q, Q), yt = lt($, J), it = lt(Q, J), at = et * xt - B * B;
            if (at < 1e-12)
                continue;
            let dt = (B * it - xt * yt) / at, ft = (et * it - B * yt) / at, Vt = Math.sqrt(xt) * ft * (1 - ft), It = Math.hypot(...J.map((G, P) => G + dt * $[P] - ft * Q[P]));
            dt < 0.03 ||
                dt > 0.97 ||
                ft < 0.1 ||
                ft > 0.9 ||
                It > Vt * 1.6 ||
                (k.push(N, H, K, q, y.get(S(N, K)), y.get(S(H, K)), y.get(S(N, q)), y.get(S(H, q)), O),
                    z.push(dt, ft, Vt, 0));
        }
        let D = (this.nh = z.length / 4);
        ((this.h = Uint16Array.from(k)),
            (this.r = Float32Array.from(z)),
            (this.c0 = new Float32Array(D)),
            (this.fold = new Float32Array(D)),
            (this.fold0 = new Float32Array(D)),
            (this.nn = new Float32Array(D * 3)));
        let R = (this.i = new Uint16Array(f * 3)), I = (this.w = new Float32Array(f * 3));
        for (let A = 0; A < f; A++) {
            if (v[d[A]] === c + A) {
                ((R[A * 3] = d[A]), (I[A * 3] = 1));
                continue;
            }
            let L = u(c + A), O = -9, N = null, H = new Set([d[A]]);
            for (let W of b[d[A]])
                for (let Y of W)
                    H.add(Y);
            for (let W of H)
                for (let Y of b[W]) {
                    let j = u(v[Y[0]]), Z = u(v[Y[1]]), $ = u(v[Y[2]]), Q = Z.map((P, F) => P - j[F]), J = $.map((P, F) => P - j[F]), lt = L.map((P, F) => P - j[F]), et = (P, F) => P[0] * F[0] + P[1] * F[1] + P[2] * F[2], B = et(Q, Q), xt = et(Q, J), yt = et(J, J), it = et(lt, Q), at = et(lt, J), dt = B * yt - xt * xt;
                    if (dt < 1e-12)
                        continue;
                    let ft = (yt * it - xt * at) / dt, Vt = (B * at - xt * it) / dt, It = Math.sqrt(Math.max(0, et(lt, lt) - ft * it - Vt * at)), G = Math.min(ft, Vt, 1 - ft - Vt, 0) -
                        (It / g) * 1.5 -
                        (Y.includes(d[A]) ? 0 : 0.02);
                    G > O && ((O = G), (N = [Y, [1 - ft - Vt, ft, Vt]]));
                }
            if (!N || O < -1.2) {
                ((R[A * 3] = d[A]), (I[A * 3] = 1));
                continue;
            }
            let q = N[1].map((W) => Math.max(-0.25, W)), K = q[0] + q[1] + q[2];
            for (let W = 0; W < 3; W++)
                ((R[A * 3 + W] = N[0][W]), (I[A * 3 + W] = q[W] / K));
        }
        ((this.d = new Float32Array(v.length * 3)),
            (this.m = new Float32Array(v.length)),
            (this.hold = new Float32Array(e.mounts.length * 3)),
            (this.A = c));
        let C = zn.crease[e.name];
        if (C !== void 0) {
            let A = 1e9, L = -1e9;
            for (let N of v)
                ((A = Math.min(A, i[N * 3 + 2])), (L = Math.max(L, i[N * 3 + 2])));
            let O = A + (L - A) * C;
            for (let N = 0; N < D; N++) {
                let H = v[k[N * 9]] * 3, q = v[k[N * 9 + 1]] * 3, K = i[H + 2] - O, W = i[q + 2] - O;
                Math.min(Math.abs(K), Math.abs(W), K * W < 0 ? 0 : 1) < g * 0.35 &&
                    Math.abs(i[H] - i[q]) > Math.abs(K - W) &&
                    (this.fold0[N] = zn.weak);
            }
        }
        (this.settle(t.x0),
            (this.c1 = Float32Array.from(this.c0)),
            this.reset());
    }
    reset() {
        (this.Lr.set(this.L),
            this.dead.fill(0),
            this.left.set(this.of),
            this.c0.set(this.c1),
            this.fold.set(this.fold0));
    }
    settle(t) {
        let { c: e, a: i, b: n, L: r, Lr: o, h: a, r: l, c0: h, fold: c, c1: f, } = this, u = (p, g) => t[e[p] * 3 + g];
        for (let p = 0; p < i.length; p++)
            ((o[p] = Math.max(r[p] * zn.dense, Math.hypot(u(i[p], 0) - u(n[p], 0), u(i[p], 1) - u(n[p], 1), u(i[p], 2) - u(n[p], 2)))),
                o[p] > r[p] * 1.6 && (this.dead[p] = 1));
        for (let p = 0; p < this.nh; p++) {
            let g = p * 9, m = a[g], d = a[g + 1], v = a[g + 2], x = a[g + 3], b = l[p * 4], y = l[p * 4 + 1], w = 0, S = 0, M = [0, 1, 2].map((E) => u(d, E) - u(m, E)), _ = [0, 1, 2].map((E) => u(x, E) - u(v, E)), T = [
                M[1] * _[2] - M[2] * _[1],
                M[2] * _[0] - M[0] * _[2],
                M[0] * _[1] - M[1] * _[0],
            ];
            for (let E = 0; E < 3; E++)
                ((w += T[E] * T[E]),
                    (S +=
                        T[E] *
                            (u(m, E) * (1 - b) +
                                u(d, E) * b -
                                u(v, E) * (1 - y) -
                                u(x, E) * y)));
            ((h[p] = w > 1e-14 ? S / Math.sqrt(w) : 0),
                f &&
                    (c[p] = Math.max(this.fold0[p], Math.min(3, Math.abs(h[p] - f[p]) / l[p * 4 + 2]))));
        }
    }
    tear(t) {
        let e = this.cut[t];
        e !== L2 && --this.left[e] < this.of[e] * zn.cut && (this.dead[e] = 1);
    }
    step(t, e, i) {
        let { c: n, a: r, b: o, L: a, Lr: l, dead: h, d: c, m: f, h: u, r: p, c0: g, fold: m, nn: d, nh: v, hold: x, A: b, } = this, { x: y, x0: w, ti: S, n0: M, gap: _ } = t, T = e.shape, E = n.length, k = r.length;
        for (let L = 0; L < E; L++) {
            let O = n[L] * 3;
            ((c[L * 3] = y[O]),
                (c[L * 3 + 1] = y[O + 1]),
                (c[L * 3 + 2] = y[O + 2]),
                (f[L] = i[n[L]] ? zn.held : 1));
        }
        for (let L = 0; L < e.mounts.length; L++) {
            let O = e.mounts[L], N = L * 3;
            if (O.broken || O.to.loose)
                continue;
            let H = O.on, q = O.own, K = 0, W = 0, Y = 0;
            for (let j = 0; j < H.i.length; j++) {
                let Z = H.i[j] * 3, $ = H.w[j];
                ((K += (y[Z] - w[Z]) * $),
                    (W += (y[Z + 1] - w[Z + 1]) * $),
                    (Y += (y[Z + 2] - w[Z + 2]) * $));
            }
            for (let j = 0; j < q.i.length; j++) {
                let Z = q.i[j] * 3, $ = q.w[j];
                ((K -= (y[Z] - w[Z]) * $),
                    (W -= (y[Z + 1] - w[Z + 1]) * $),
                    (Y -= (y[Z + 2] - w[Z + 2]) * $));
            }
            ((x[N] = K), (x[N + 1] = W), (x[N + 2] = Y));
        }
        let z = T.hinge * zn.yield, D = (T.push / 0.34) * zn.push;
        for (let L = 0; L < zn.iters; L++) {
            let O = L & 1;
            for (let H = 0; H < k; H++) {
                let q = O ? k - 1 - H : H;
                if (h[q])
                    continue;
                let K = r[q], W = o[q], Y = K * 3, j = W * 3, Z = c[j] - c[Y], $ = c[j + 1] - c[Y + 1], Q = c[j + 2] - c[Y + 2], J = Math.sqrt(Z * Z + $ * $ + Q * Q) + 1e-9, lt = J - l[q], et = ((lt > 0 ? 1 : D) * lt) / J / (f[K] + f[W]), B = et * f[K], xt = et * f[W];
                ((c[Y] += Z * B),
                    (c[Y + 1] += $ * B),
                    (c[Y + 2] += Q * B),
                    (c[j] -= Z * xt),
                    (c[j + 1] -= $ * xt),
                    (c[j + 2] -= Q * xt));
            }
            let N = L % 3 === 0;
            for (let H = 0; H < v; H++) {
                let q = H * 9, K = H * 3;
                if (h[u[q + 8]] ||
                    h[u[q + 4]] ||
                    h[u[q + 5]] ||
                    h[u[q + 6]] ||
                    h[u[q + 7]])
                    continue;
                let W = u[q] * 3, Y = u[q + 1] * 3, j = u[q + 2] * 3, Z = u[q + 3] * 3, $ = p[H * 4], Q = p[H * 4 + 1], J = 1 - $, lt = 1 - Q, et = d[K], B = d[K + 1], xt = d[K + 2];
                if (N) {
                    let tt = c[Y] - c[W], ot = c[Y + 1] - c[W + 1], wt = c[Y + 2] - c[W + 2], Bt = c[Z] - c[j], kt = c[Z + 1] - c[j + 1], Nt = c[Z + 2] - c[j + 2];
                    ((et = ot * Nt - wt * kt),
                        (B = wt * Bt - tt * Nt),
                        (xt = tt * kt - ot * Bt));
                    let mt = Math.sqrt(et * et + B * B + xt * xt) + 1e-12;
                    ((et /= mt),
                        (B /= mt),
                        (xt /= mt),
                        (d[K] = et),
                        (d[K + 1] = B),
                        (d[K + 2] = xt));
                }
                let yt = (z * p[H * 4 + 2]) / (1 + m[H] * zn.soft), it = (c[W] * J + c[Y] * $ - c[j] * lt - c[Z] * Q) * et +
                    (c[W + 1] * J + c[Y + 1] * $ - c[j + 1] * lt - c[Z + 1] * Q) *
                        B +
                    (c[W + 2] * J + c[Y + 2] * $ - c[j + 2] * lt - c[Z + 2] * Q) *
                        xt -
                    g[H];
                it = it > yt ? yt : it < -yt ? -yt : it;
                let at = f[u[q]] * J, dt = f[u[q + 1]] * $, ft = f[u[q + 2]] * lt, Vt = f[u[q + 3]] * Q, It = (zn.bend * it) / (at * J + dt * $ + ft * lt + Vt * Q), G = It * at, P = It * dt, F = It * ft, X = It * Vt;
                ((c[W] -= et * G),
                    (c[W + 1] -= B * G),
                    (c[W + 2] -= xt * G),
                    (c[Y] -= et * P),
                    (c[Y + 1] -= B * P),
                    (c[Y + 2] -= xt * P),
                    (c[j] += et * F),
                    (c[j + 1] += B * F),
                    (c[j + 2] += xt * F),
                    (c[Z] += et * X),
                    (c[Z + 1] += B * X),
                    (c[Z + 2] += xt * X));
            }
            for (let H = 0; H < E; H++) {
                let q = n[H] * 3, K = H * 3, W = M[q], Y = M[q + 1], j = M[q + 2], Z = (S[q] - c[K]) * W +
                    (S[q + 1] - c[K + 1]) * Y +
                    (S[q + 2] - c[K + 2]) * j -
                    _[n[H]];
                Z > 0 &&
                    ((c[K] += W * Z), (c[K + 1] += Y * Z), (c[K + 2] += j * Z));
            }
            for (let H = 0; H < e.mounts.length; H++) {
                let q = e.mounts[H];
                if (q.broken || q.to.loose)
                    continue;
                let K = (q.own.i[0] - b) * 3, W = H * 3, Y = x[W], j = x[W + 1], Z = x[W + 2], $ = 1e-6;
                for (let Q = K; Q < K + 3; Q++) {
                    let J = this.w[Q], lt = this.i[Q], et = lt * 3, B = n[lt] * 3;
                    ((Y -= (c[et] - y[B]) * J),
                        (j -= (c[et + 1] - y[B + 1]) * J),
                        (Z -= (c[et + 2] - y[B + 2]) * J),
                        ($ += J * J));
                }
                for (let Q = K; Q < K + 3; Q++) {
                    let J = (this.w[Q] / $) * zn.bolt, lt = this.i[Q] * 3;
                    ((c[lt] += Y * J), (c[lt + 1] += j * J), (c[lt + 2] += Z * J));
                }
            }
        }
        let R = zn.ey, I = 1 + e.tear * zn.tear;
        for (let L = 0; L < k; L++) {
            if (h[L])
                continue;
            let O = r[L] * 3, N = o[L] * 3, H = c[N] - c[O], q = c[N + 1] - c[O + 1], K = c[N + 2] - c[O + 2], W = Math.sqrt(H * H + q * q + K * K), Y = W - l[L], j = R * a[L];
            Y < -j
                ? (l[L] = Math.max(zn.dense * a[L], l[L] + (Y + j) * T.crumple * zn.crumple))
                : Y > j && ((l[L] += (Y - j) * 0.3), W > a[L] * I && (h[L] = 1));
        }
        for (let L = 0; L < v; L++) {
            let O = L * 9, N = u[O] * 3, H = u[O + 1] * 3, q = u[O + 2] * 3, K = u[O + 3] * 3, W = p[L * 4], Y = p[L * 4 + 1], j = p[L * 4 + 2], Z = L * 3, $ = (z * j) / (1 + m[L] * zn.soft), Q = (c[N] * (1 - W) + c[H] * W - c[q] * (1 - Y) - c[K] * Y) * d[Z] +
                (c[N + 1] * (1 - W) +
                    c[H + 1] * W -
                    c[q + 1] * (1 - Y) -
                    c[K + 1] * Y) *
                    d[Z + 1] +
                (c[N + 2] * (1 - W) +
                    c[H + 2] * W -
                    c[q + 2] * (1 - Y) -
                    c[K + 2] * Y) *
                    d[Z + 2] -
                g[L], J = Math.abs(Q) - $;
            if (J > 0) {
                g[L] += (Q > 0 ? J : -J) * 0.9;
                let lt = Math.abs(g[L] - this.c1[L]) / j;
                lt > m[L] && (m[L] = Math.min(3, lt));
            }
        }
        for (let L = 0; L < E; L++) {
            let O = n[L] * 3, N = L * 3;
            ((c[N] -= y[O]), (c[N + 1] -= y[O + 1]), (c[N + 2] -= y[O + 2]));
        }
        let { i: C, w: A } = this;
        for (let L = b * 3, O = 0, N = e.e * 3; L < N; L += 3, O += 3) {
            let H = C[O] * 3, q = C[O + 1] * 3, K = C[O + 2] * 3, W = A[O], Y = A[O + 1], j = A[O + 2];
            ((y[L] += c[H] * W + c[q] * Y + c[K] * j),
                (y[L + 1] += c[H + 1] * W + c[q + 1] * Y + c[K + 1] * j),
                (y[L + 2] += c[H + 2] * W + c[q + 2] * Y + c[K + 2] * j));
        }
    }
};
var Qr = __ctx.BODY_CONTACT_PARAMS.board, sh = 16;
__ctx.Du = class {
    constructor(t, e) {
        let { x0: i, la: n, lb: r, Lt: o } = t, a = e.a, l = e.e - a, h = 1e9, c = -1e9;
        for (let g = e.a; g < e.e; g++)
            ((h = Math.min(h, i[g * 3])), (c = Math.max(c, i[g * 3])));
        let f = (this.ns = Math.max(2, Math.round((c - h) / Qr.section))), u = Uint8Array.from({ length: l }, (g, m) => Math.min(f - 1, Math.floor(((i[(a + m) * 3] - h) / (c - h)) * f)));
        ((this.ord = Uint16Array.from({ length: l }, (g, m) => a + m).sort((g, m) => u[g - a] - u[m - a] || g - m)),
            (this.st = new Uint16Array(f + 1)));
        for (let g = 0; g < l; g++)
            this.st[u[g] + 1]++;
        for (let g = 0; g < f; g++)
            this.st[g + 1] += this.st[g];
        let p = Array.from({ length: f - 1 }, () => []);
        for (let g = e.l0; g < e.l1; g++) {
            let m = u[n[g] - a], d = u[r[g] - a];
            for (let v = Math.min(m, d); v < Math.max(m, d); v++)
                p[v].push(g);
        }
        ((this.over = p.map((g) => Uint32Array.from(g.sort((m, d) => i[n[m] * 3 + 2] - i[n[d] * 3 + 2])))),
            (this.Lt0 = o.slice(e.l0, e.l1)),
            (this.w = new Float32Array(l).fill(1)),
            (this.whole = new Uint8Array(f)),
            (this.q = new Float64Array(f * 4)),
            (this.S = new Float64Array(f * sh)),
            (this.R = new Float64Array(9)),
            (this.M = new Float64Array(9)),
            (this.tx = this.ty = this.tz = 0.5),
            (this.p = e),
            (this.skin = t),
            (this.load = 0.5),
            this.reset());
    }
    reset() {
        let { p: t, skin: e, q: i, ns: n } = this;
        (this.whole.fill(1),
            (this.whole[n - 1] = 0),
            (this.load = 0),
            i.fill(0));
        for (let r = 0; r < n; r++)
            i[r * 4 + 3] = 1;
        for (let r = t.l0; r < t.l1; r++)
            e.Lt[r] = this.Lt0[r - t.l0];
    }
    tear() { }
    settle(t) {
        (this.reset(), this._sums(t, this.skin.x0, null));
        for (let i = 0; i < this.ns; i++)
            this._fit(i, i, 40);
        let { q: e } = this;
        for (let i = 0; i < this.ns - 1; i++) {
            let n = i * 4, r = n + 4;
            Math.abs(e[n] * e[r] +
                e[n + 1] * e[r + 1] +
                e[n + 2] * e[r + 2] +
                e[n + 3] * e[r + 3]) < Math.cos(Qr.angle / 2) && this._snap(i, !1);
        }
    }
    _snap(t, e) {
        this.whole[t] = 0;
        let { skin: i, p: n } = this, { la: r, lb: o, ldead: a, rip: l, strain: h, Lt: c } = i, f = this.over[t];
        for (let u = 0; u < f.length; u++) {
            let p = f[u], g = r[p], m = o[p];
            (u % Qr.fibre === 0
                ? (c[p] = 1e3)
                : e && !a[p] && ((a[p] = 1), n.torn++, (l[g] = l[m] = 1)),
                e && ((h[g] = Math.max(h[g], 0.7)), (h[m] = Math.max(h[m], 0.7))));
        }
    }
    _sums(t, e, i) {
        let { ord: n, st: r, S: o, w: a, p: l } = this;
        for (let h = 0; h < this.ns; h++) {
            let c = 0, f = 0, u = 0, p = 0, g = 0, m = 0, d = 0, v = 0, x = 0, b = 0, y = 0, w = 0, S = 0, M = 0, _ = 0, T = 0;
            for (let k = r[h]; k < r[h + 1]; k++) {
                let z = n[k], D = z * 3, R = i && i[z] ? Qr.heavy : a[z - l.a], I = t[D] * R, C = t[D + 1] * R, A = t[D + 2] * R, L = e[D], O = e[D + 1], N = e[D + 2];
                ((c += R),
                    (f += I),
                    (u += C),
                    (p += A),
                    (g += L * R),
                    (m += O * R),
                    (d += N * R),
                    (v += I * L),
                    (x += I * O),
                    (b += I * N),
                    (y += C * L),
                    (w += C * O),
                    (S += C * N),
                    (M += A * L),
                    (_ += A * O),
                    (T += A * N));
            }
            let E = h * sh;
            ((o[E] = c),
                (o[E + 1] = f),
                (o[E + 2] = u),
                (o[E + 3] = p),
                (o[E + 4] = g),
                (o[E + 5] = m),
                (o[E + 6] = d),
                (o[E + 7] = v),
                (o[E + 8] = x),
                (o[E + 9] = b),
                (o[E + 10] = y),
                (o[E + 11] = w),
                (o[E + 12] = S),
                (o[E + 13] = M),
                (o[E + 14] = _),
                (o[E + 15] = T));
        }
    }
    _fit(t, e, i) {
        let { S: n, M: r, R: o, q: a } = this, l = 0, h = 0, c = 0, f = 0, u = 0, p = 0, g = 0;
        r.fill(0);
        for (let y = t; y <= e; y++) {
            let w = y * sh;
            ((l += n[w]),
                (h += n[w + 1]),
                (c += n[w + 2]),
                (f += n[w + 3]),
                (u += n[w + 4]),
                (p += n[w + 5]),
                (g += n[w + 6]));
            for (let S = 0; S < 9; S++)
                r[S] += n[w + 7 + S];
        }
        ((h /= l),
            (c /= l),
            (f /= l),
            (u /= l),
            (p /= l),
            (g /= l),
            (r[0] -= l * h * u),
            (r[1] -= l * h * p),
            (r[2] -= l * h * g),
            (r[3] -= l * c * u),
            (r[4] -= l * c * p),
            (r[5] -= l * c * g),
            (r[6] -= l * f * u),
            (r[7] -= l * f * p),
            (r[8] -= l * f * g));
        let m = t * 4, d = a[m], v = a[m + 1], x = a[m + 2], b = a[m + 3];
        for (let y = 0; (o[0] = 1 - 2 * (v * v + x * x)),
            (o[1] = 2 * (d * v - x * b)),
            (o[2] = 2 * (d * x + v * b)),
            (o[3] = 2 * (d * v + x * b)),
            (o[4] = 1 - 2 * (d * d + x * x)),
            (o[5] = 2 * (v * x - d * b)),
            (o[6] = 2 * (d * x - v * b)),
            (o[7] = 2 * (v * x + d * b)),
            (o[8] = 1 - 2 * (d * d + v * v)),
            !(y >= i); y++) {
            let w = 0, S = 0, M = 0, _ = 1e-9;
            for (let A = 0; A < 3; A++) {
                let L = o[A], O = o[A + 3], N = o[A + 6], H = r[A], q = r[A + 3], K = r[A + 6];
                ((w += O * K - N * q),
                    (S += N * H - L * K),
                    (M += L * q - O * H),
                    (_ += L * H + O * q + N * K));
            }
            ((_ = 1 / Math.abs(_)), (w *= _), (S *= _), (M *= _));
            let T = Math.sqrt(w * w + S * S + M * M);
            if (T < 1e-7)
                break;
            let E = Math.sin(T / 2) / T, k = Math.cos(T / 2);
            ((w *= E), (S *= E), (M *= E));
            let z = k * d + w * b + S * x - M * v, D = k * v - w * x + S * b + M * d, R = k * x + w * v - S * d + M * b, I = k * b - w * d - S * v - M * x, C = 1 / Math.sqrt(z * z + D * D + R * R + I * I);
            ((d = z * C), (v = D * C), (x = R * C), (b = I * C));
        }
        for (let y = t; y <= e; y++) {
            let w = y * 4;
            ((a[w] = d), (a[w + 1] = v), (a[w + 2] = x), (a[w + 3] = b));
        }
        ((this.tx = h - o[0] * u - o[1] * p - o[2] * g),
            (this.ty = c - o[3] * u - o[4] * p - o[5] * g),
            (this.tz = f - o[6] * u - o[7] * p - o[8] * g));
    }
    step(t, e, i) {
        let { w: n } = this;
        n.fill(1);
        for (let r of e.mounts)
            if (!r.broken && !r.to.loose)
                for (let o = 0; o < r.own.i.length; o++)
                    n[r.own.i[o] - e.a] = Qr.heavy;
        this.match(t, e, i, !1);
    }
    match(t, e, i, n) {
        let { x: r, x0: o } = t, { ord: a, st: l, S: h, R: c, whole: f, ns: u } = this;
        this._sums(r, o, i);
        let p = 0, g = -1;
        for (let m = 0, d = 0; m < u; m = d + 1) {
            for (d = m; f[d];)
                d++;
            this._fit(m, d, 3);
            let { tx: v, ty: x, tz: b } = this;
            if (n && d > m) {
                let y = 0, w = 0, S = 0, M = 0, _ = 0, T = 0;
                for (let E = m; E < d; E++) {
                    let k = E * sh, z = k + sh, D = h[k], R = h[k + 4], I = h[k + 5], C = h[k + 6], A = h[k + 1] / D, L = h[k + 2] / D, O = h[k + 3] / D, N = h[k + 1] - c[0] * R - c[1] * I - c[2] * C - D * v, H = h[k + 2] - c[3] * R - c[4] * I - c[5] * C - D * x, q = h[k + 3] - c[6] * R - c[7] * I - c[8] * C - D * b;
                    ((y += N),
                        (w += H),
                        (S += q),
                        (M += L * q - O * H),
                        (_ += O * N - A * q),
                        (T += A * H - L * N));
                    let K = (A + h[z + 1] / h[z]) / 2, W = (L + h[z + 2] / h[z]) / 2, Y = (O + h[z + 3] / h[z]) / 2, j = M - W * S + Y * w, Z = _ - Y * y + K * S, $ = T - K * w + W * y, Q = Math.sqrt(j * j + Z * Z + $ * $);
                    Q > p && ((p = Q), (g = E));
                }
            }
            for (let y = l[m]; y < l[d + 1]; y++) {
                let w = a[y] * 3, S = o[w], M = o[w + 1], _ = o[w + 2];
                ((r[w] += (c[0] * S + c[1] * M + c[2] * _ + v - r[w]) * Qr.stiff),
                    (r[w + 1] +=
                        (c[3] * S + c[4] * M + c[5] * _ + x - r[w + 1]) * Qr.stiff),
                    (r[w + 2] +=
                        (c[6] * S + c[7] * M + c[8] * _ + b - r[w + 2]) * Qr.stiff));
            }
        }
        n && ((this.load = p), g >= 0 && p > Qr.snap && this._snap(g, !0));
    }
};
__ctx.Je = __ctx.BODY_CONTACT_PARAMS.skin;
__ctx.Io = (s, t, e) => (s < t ? t : s > e ? e : s);
__ctx.Be = { FIELD: 0, SHEET: 1, SOLID: 2, GLASS: 3, SOFT: 4 };
var uE = { Float32Array, Uint16Array };
__ctx.rh = 10;
__ctx.fn = 8;
__ctx.z2 = [0.8, 1, 0.9, 0.9, 0.15, 1, 0, 1.2];
function G0(s, t, e, i, n, r) {
    for (let o = n; o < r; o++) {
        let a = o * 3, l = s[a], h = s[a + 1], c = s[a + 2], f = e[o + 1], u = 0, p = 0, g = 0;
        for (let d = e[o]; d < f; d += 2) {
            let v = i[d], x = i[d + 1], b = s[v] - l, y = s[v + 1] - h, w = s[v + 2] - c, S = s[x] - l, M = s[x + 1] - h, _ = s[x + 2] - c;
            ((u += y * _ - w * M), (p += w * S - b * _), (g += b * M - y * S));
        }
        let m = Math.sqrt(u * u + p * p + g * g);
        m > 1e-7 && ((t[a] = u / m), (t[a + 1] = p / m), (t[a + 2] = g / m));
    }
}
__ctx.G0 = G0;
function dE(s, t, e, i, n, r, o, a) {
    for (let l = r; l < o; l++) {
        if (n[l])
            continue;
        let h = t[l] * 3, c = e[l] * 3, f = s[c] - s[h], u = s[c + 1] - s[h + 1], p = s[c + 2] - s[h + 2], g = Math.sqrt(f * f + u * u + p * p) + 1e-9, m = g - i[l], d = ((m > 0 ? 0.5 : a) * m) / g, v = f * d, x = u * d, b = p * d;
        ((s[h] += v),
            (s[h + 1] += x),
            (s[h + 2] += b),
            (s[c] -= v),
            (s[c + 1] -= x),
            (s[c + 2] -= b));
    }
}
__ctx.dE = dE;
function pE(s, t, e, i, n, r, o, a, l, h) {
    for (let c = o; c < a; c++) {
        let f = e[c], u = e[c + 1], p = u - f;
        if (p === 0)
            continue;
        let g = c * 3, m = 0, d = 0, v = 0;
        for (let E = f; E < u; E++) {
            let k = i[E];
            ((m += s[k]), (d += s[k + 1]), (v += s[k + 2]));
        }
        let x = t[g], b = t[g + 1], y = t[g + 2], w = (((s[g] - m / p) * x +
            (s[g + 1] - d / p) * b +
            (s[g + 2] - v / p) * y -
            n[c]) *
            l) /
            (1 + r[c] * h), S = w / p, M = x * S, _ = b * S, T = y * S;
        ((s[g] -= x * w), (s[g + 1] -= b * w), (s[g + 2] -= y * w));
        for (let E = f; E < u; E++) {
            let k = i[E];
            ((s[k] += M), (s[k + 1] += _), (s[k + 2] += T));
        }
    }
}
__ctx.pE = pE;
function mE(s, t, e, i, n, r, o) {
    for (let a = r; a < o; a++) {
        let l = a * 3, h = i[a], c = t[l] - s[l], f = t[l + 1] - s[l + 1], u = t[l + 2] - s[l + 2], p = e[l], g = e[l + 1], m = e[l + 2], d = c * p + f * g + u * m - n[a], v = d > 0 ? d : 0;
        ((s[l] += c * h + p * v),
            (s[l + 1] += f * h + g * v),
            (s[l + 2] += u * h + m * v));
    }
}
__ctx.mE = mE;
function D2(s, t, e, i, n) {
    let r = n * 3, o = e[n], a = e[n + 1], l = a - o;
    if (l === 0)
        return 0;
    let h = 0, c = 0, f = 0;
    for (let u = o; u < a; u++) {
        let p = i[u];
        ((h += s[p]), (c += s[p + 1]), (f += s[p + 2]));
    }
    return ((s[r] - h / l) * t[r] +
        (s[r + 1] - c / l) * t[r + 1] +
        (s[r + 2] - f / l) * t[r + 2]);
}
__ctx.D2 = D2;
function gE(s, t, e, i, n, r, o, a, l, h, c, f, u) {
    let p = !1;
    for (let g = h; g < c; g++) {
        let m = D2(s, t, e, i, g) - n[g], d = f / (1 + o[g] * 2);
        ((l[g] = m > d ? (m - d) * 0.8 : m < -d ? (m + d) * 0.8 : 0),
            l[g] !== 0 && (p = !0));
    }
    if (p)
        for (let g = h; g < c; g++) {
            let m = l[g];
            if (m === 0)
                continue;
            let d = e[g], v = e[g + 1], x = 0;
            for (let S = d; S < v; S++)
                x += l[(i[S] / 3) | 0];
            let b = v > d ? m * (1 - u) + (x / (v - d)) * u : m;
            if (b * m <= 0)
                continue;
            (b * m > m * m && (b = m), (n[g] += b));
            let y = Math.abs(n[g] - r[g]);
            o[g] = Math.min(4, Math.max(o[g], y * 110));
            let w = Math.min(0.9, y * 40);
            w > a[g] && (a[g] = w);
        }
}
__ctx.gE = gE;
function F2(s, t, e, i) {
    let n = 0;
    for (let r = e; r < i; r += 3) {
        let o = Math.abs(s[r] - t[r]) +
            Math.abs(s[r + 1] - t[r + 1]) +
            Math.abs(s[r + 2] - t[r + 2]);
        o > n && (n = o);
    }
    return n;
}
__ctx.F2 = F2;
function P2(s, t, e, i, n, r, o) {
    for (let a = r; a < o; a++)
        s[a] = t[a] + e[a] + (i[a] - e[a]) * n;
}
__ctx.P2 = P2;
function vE(s, t, e, i, n, r, o, a) {
    for (let l = o; l < a; l += 3) {
        let h = (e * t[l] + i * t[l + 1] + n * t[l + 2]) * (1 - r);
        ((s[l] += e * r + t[l] * h),
            (s[l + 1] += i * r + t[l + 1] * h),
            (s[l + 2] += n * r + t[l + 2] * h));
    }
}
__ctx.vE = vE;
function xE(s, t, e, i, n, r, o, a) {
    for (let l = o; l < a; l++) {
        let h = t[l], c = e[l], f = h * 3, u = c * 3, p = s[f] - s[u], g = s[f + 1] - s[u + 1], m = s[f + 2] - s[u + 2], d = Math.min(1, Math.abs(Math.sqrt(p * p + g * g + m * m) - i[l]) / n[l]);
        (d > r[h] && (r[h] = d), d > r[c] && (r[c] = d));
    }
}
__ctx.xE = xE;
function yE(s, t, e, i, n, r, o, a, l, h, c, f, u, p, g, m, d, v, x) {
    let b = 0;
    for (let y = f; y < u; y++) {
        if (a[y])
            continue;
        let w = t[y], S = e[y], M = w * 3, _ = S * 3, T = s[M] - s[_], E = s[M + 1] - s[_ + 1], k = s[M + 2] - s[_ + 2], z = n[y], D = r[y], R = Math.sqrt(T * T + E * E + k * k) - i[y], I = p * D, C = 0;
        if (R < -I)
            ((C = (R + I) * g), i[y] + C < m * z && (C = m * z - i[y]));
        else if (R > I) {
            if (((C = (R - I) * 0.7),
                i[y] + C >
                    z +
                        D *
                            d *
                            o[y] *
                            (l[w] + l[S] === 0 ? v : l[w] > 2 || l[S] > 2 ? x : 1))) {
                ((a[y] = 1),
                    l[w]++,
                    l[S]++,
                    (h[w] = h[S] = 1),
                    b < c.length && (c[b++] = y));
                continue;
            }
        }
        else
            continue;
        i[y] += C;
        let A = Math.min(1, (Math.abs(i[y] - z) / D) * 1.5);
        (A > h[w] && (h[w] = A), A > h[S] && (h[S] = A));
    }
    return b;
}
__ctx.yE = yE;
function bE(s, t, e, i, n, r, o, a, l, h, c, f, u, p, g, m, d, v, x) {
    let b = !1, y = f * f;
    for (let w = i; w < n; w++) {
        let S = w * 3, M = s[S] - r, _ = s[S + 1] - o, T = s[S + 2] - a, E = M * l + _ * h + T * c, k = M - E * l, z = _ - E * h, D = T - E * c, R = k * k + z * z + D * D;
        if (R > y || E > u || E < -0.4)
            continue;
        ((b = !0), (t[w] = 1));
        let I = Math.sqrt(R) + 1e-6, C = (f - I) / I, A = u - E, L = A < f - I && A < 0.2;
        L
            ? ((s[S] += l * A), (s[S + 1] += h * A), (s[S + 2] += c * A))
            : ((s[S] += k * C), (s[S + 1] += z * C), (s[S + 2] += D * C));
        let O = (p * k + g * z + m * D) / (I * I), N = p - k * O, H = g - z * O, q = m - D * O, K = Math.sqrt(N * N + H * H + q * q);
        if (d > 0 && !L) {
            let W = Math.min(v, (d * (f - I)) / (K + 1e-6));
            ((s[S] += N * W), (s[S + 1] += H * W), (s[S + 2] += q * W));
        }
        x > 0 && (e[w] = Math.min(1, e[w] + K * v * x + 0.004));
    }
    return b;
}
__ctx.bE = bE;
function wE(s, t, e, i, n, r, o, a, l, h, c, f, u) {
    for (let p = l; p < h; p++) {
        let g = i[p * __ctx.fn];
        if (!n[g])
            continue;
        let m = p * 3, d = g * 4, v = r[d], x = r[d + 1], b = r[d + 2], y = r[d + 3] - s[m] * v - s[m + 1] * x - s[m + 2] * b;
        if (!(y <= -0.006)) {
            if (y > 0) {
                t[p] = 1;
                let w = y < 0.25 ? y : 0.25;
                if (((s[m] += v * w), (s[m + 1] += x * w), (s[m + 2] += b * w), c > 0)) {
                    let S = s[m], M = s[m + 1] - o[3], _ = s[m + 2] - o[4], T = o[0] + a[1] * _ - a[2] * M, E = o[1] + a[2] * S - a[0] * _, k = o[2] + a[0] * M - a[1] * S, z = T * v + E * x + k * b;
                    ((T -= z * v), (E -= z * x), (k -= z * b));
                    let D = Math.min(f, (c * w) / (Math.sqrt(T * T + E * E + k * k) + 1e-6));
                    ((s[m] -= T * D), (s[m + 1] -= E * D), (s[m + 2] -= k * D));
                }
            }
            u > 0 && (e[p] = Math.min(1, e[p] + u));
        }
    }
}
__ctx.wE = wE;
function ME(s, t, e, i, n, r, o, a, l, h, c, f) {
    let u = 0;
    for (let p = l; p < h; p++) {
        if (t[p] >= 1)
            continue;
        let g = e[p * __ctx.fn];
        if (!i[g])
            continue;
        let m = f[n[g]];
        if (m === 0)
            continue;
        let d = p * 3, v = g * 4, x = r[v + 3] -
            s[d] * r[v] -
            s[d + 1] * r[v + 1] -
            s[d + 2] * r[v + 2] +
            0.16;
        if (x <= 0)
            continue;
        let b = s[d], y = s[d + 1] - o[3], w = s[d + 2] - o[4], S = o[0] + a[1] * w - a[2] * y, M = o[1] + a[2] * b - a[0] * w, _ = o[2] + a[0] * y - a[1] * b, T = x < 0.16 ? x / 0.16 : 1, E = T * T * m * c * Math.sqrt(S * S + M * M + _ * _);
        ((t[p] = Math.min(1, t[p] + E)), E > u && (u = E));
    }
    return u;
}
__ctx.ME = ME;
function SE(s, t, e, i, n, r, o, a, l, h) {
    let c = 0;
    for (let f = a; f < l; f++) {
        let u = 0, p = 0, g = 0, m = 0;
        for (let x = f * __ctx.fn, b = x + __ctx.fn; x < b; x++) {
            let y = e[x], w = i[x];
            w === 0 ||
                r[y] ||
                ((u += n[y * 3] * w),
                    (p += n[y * 3 + 1] * w),
                    (g += n[y * 3 + 2] * w),
                    (m += w));
        }
        let d = f * 3;
        (m > 0.02 && ((s[d] = u / m), (s[d + 1] = p / m), (s[d + 2] = g / m)),
            h && m < 0.45 && (o[f] = 1));
        let v = Math.abs(s[d] - t[d]) +
            Math.abs(s[d + 1] - t[d + 1]) +
            Math.abs(s[d + 2] - t[d + 2]);
        v > c && (c = v);
    }
    return c;
}
__ctx.SE = SE;
function _E(s, t, e, i, n, r) {
    let o = 0;
    for (let a = n; a < r; a += 3) {
        let l = i[a], h = i[a + 1], c = i[a + 2], f = l * l + h * h + c * c;
        if (f > 0) {
            let p = (t[a] - e[a]) * l +
                (t[a + 1] - e[a + 1]) * h +
                (t[a + 2] - e[a + 2]) * c;
            if (p > 0) {
                let g = p < f ? 1 - p / f : 0;
                ((l *= g), (h *= g), (c *= g));
            }
        }
        ((e[a] = t[a]),
            (e[a + 1] = t[a + 1]),
            (e[a + 2] = t[a + 2]),
            (l += t[a]),
            (h += t[a + 1]),
            (c += t[a + 2]));
        let u = Math.abs(l - s[a]) + Math.abs(h - s[a + 1]) + Math.abs(c - s[a + 2]);
        (u > o && (o = u), (s[a] = l), (s[a + 1] = h), (s[a + 2] = c));
    }
    return o;
}
__ctx._E = _E;
function EE(s, t, e, i, n, r, o, a) {
    for (let l = n; l < r; l++) {
        let h = t[l] * 3, c = e[l] * 3, f = s[c] - s[h], u = s[c + 1] - s[h + 1], p = s[c + 2] - s[h + 2], g = Math.sqrt(f * f + u * u + p * p) + 1e-9, m = i[l], d = g < m * o
            ? ((g - m * o) * 0.5) / g
            : g > m * a
                ? ((g - m * a) * 0.5) / g
                : 0;
        if (d === 0)
            continue;
        let v = f * d, x = u * d, b = p * d;
        ((s[h] += v),
            (s[h + 1] += x),
            (s[h + 2] += b),
            (s[c] -= v),
            (s[c + 1] -= x),
            (s[c + 2] -= b));
    }
}
__ctx.EE = EE;
function TE(s, t, e, i, n, r) {
    let o = !1, a = i[12] + r, l = i[13] + r;
    for (let h = 0; h < t.length; h++) {
        let c = t[h] * 3, f = s[c] - i[0], u = s[c + 1] - i[1], p = s[c + 2] - i[2], g = f * i[3] + u * i[4] + p * i[5];
        if (g > a || g < -a)
            continue;
        let m = f * i[6] + u * i[7] + p * i[8];
        if (m > l || m < -l)
            continue;
        let d = f * i[9] + u * i[10] + p * i[11], v = __ctx.Io((g / i[12] + 1) / 2, 0, 1) * (n - 1), x = Math.min(n - 2, Math.floor(v)), b = v - x, y = i[14 + x] * (1 - b) + i[15 + x] * b + r, w = i[14 + n + x] * (1 - b) + i[15 + n + x] * b - r;
        if (d > y || d < w)
            continue;
        let S = e[h], M = 9, _ = 0, T = 1;
        (S & 1 && ((M = y - d), (_ = 9)),
            S & 2 && d - w < M && ((M = d - w), (_ = 9), (T = -1)),
            S & 4 && a - g < M && ((M = a - g), (_ = 3), (T = 1)),
            S & 8 && g + a < M && ((M = g + a), (_ = 3), (T = -1)),
            S & 16 && l - m < M && ((M = l - m), (_ = 6), (T = 1)),
            S & 32 && m + l < M && ((M = m + l), (_ = 6), (T = -1)),
            _ !== 0 &&
                ((M *= T),
                    (s[c] += i[_] * M),
                    (s[c + 1] += i[_ + 1] * M),
                    (s[c + 2] += i[_ + 2] * M),
                    (o = !0)));
    }
    return o;
}
__ctx.TE = TE;
function AE(s, t, e, i, n, r, o, a, l, h, c, f, u, p) {
    let g = 0, m = c * c + f * f;
    for (let d = e * 3; d < i * 3; d += 3) {
        let v = s[d] - n, x = s[d + 1] - r, b = s[d + 2] - o, y = v * v + x * x + b * b;
        if (y >= m)
            continue;
        let w = v * a + x * l + b * h, S = f - (w < 0 ? -w : w);
        if (S <= 0)
            continue;
        let M = Math.sqrt(y - w * w), _ = c - M;
        if (!(_ <= 0)) {
            if (!u) {
                let T = s[d] - t[d], E = s[d + 1] - t[d + 1], k = s[d + 2] - t[d + 2];
                if (T * T + E * E + k * k < 1e-4)
                    continue;
            }
            if (S < _) {
                if ((S > g && (g = S), p)) {
                    let T = w < 0 ? -S : S;
                    ((s[d] += a * T), (s[d + 1] += l * T), (s[d + 2] += h * T));
                }
            }
            else if ((_ > g && (g = _), p)) {
                let T = _ / (M + 1e-6);
                ((s[d] += (v - w * a) * T),
                    (s[d + 1] += (x - w * l) * T),
                    (s[d + 2] += (b - w * h) * T));
            }
        }
    }
    return g;
}
__ctx.AE = AE;
function X0(s, t, e, i, n) {
    let r = 0, o = 0, a = 0, l = 0;
    for (let c = t; c < e; c++)
        ((r += s[c * 3]), (o += s[c * 3 + 1]), (a += s[c * 3 + 2]));
    let h = e - t;
    ((r /= h), (o /= h), (a /= h));
    for (let c = t; c < e; c++) {
        let f = (s[c * 3] - r) ** 2 + (s[c * 3 + 1] - o) ** 2 + (s[c * 3 + 2] - a) ** 2;
        f > l && (l = f);
    }
    ((i[n] = r), (i[n + 1] = o), (i[n + 2] = a), (i[n + 3] = Math.sqrt(l)));
}
__ctx.X0 = X0;
function RE(s, t, e, i, n, r, o, a, l, h) {
    for (let c = a; c < l; c++) {
        let f = c * 3, u = c * 4, p = i[c], g = i[c + 1], m = 0, d = 0, v = 0, x = 0, b = 0, y = 0, w = 0, S = 0, M = 0, _ = 0;
        if (g - p < 2)
            continue;
        for (let D = p; D < g; D++) {
            let R = n[D] * 3, I = s[R] - s[f], C = s[R + 1] - s[f + 1], A = s[R + 2] - s[f + 2], L = t[R] - t[f], O = t[R + 1] - t[f + 1], N = t[R + 2] - t[f + 2];
            ((m += I * L),
                (d += C * L),
                (v += A * L),
                (x += I * O),
                (b += C * O),
                (y += A * O),
                (w += I * N),
                (S += C * N),
                (M += A * N),
                (_ += L * L + O * O + N * N));
        }
        if (h) {
            let D = _ * 0.7, R = o[f] * D, I = o[f + 1] * D, C = o[f + 2] * D, A = r[f], L = r[f + 1], O = r[f + 2];
            ((m += A * R),
                (d += L * R),
                (v += O * R),
                (x += A * I),
                (b += L * I),
                (y += O * I),
                (w += A * C),
                (S += L * C),
                (M += O * C));
        }
        let T = e[u], E = e[u + 1], k = e[u + 2], z = e[u + 3];
        for (let D = 0; D < 6; D++) {
            let R = 1 - 2 * (E * E + k * k), I = 2 * (T * E + z * k), C = 2 * (T * k - z * E), A = 2 * (T * E - z * k), L = 1 - 2 * (T * T + k * k), O = 2 * (E * k + z * T), N = 2 * (T * k + z * E), H = 2 * (E * k - z * T), q = 1 - 2 * (T * T + E * E), K = Math.abs(R * m +
                I * d +
                C * v +
                A * x +
                L * b +
                O * y +
                N * w +
                H * S +
                q * M) + 1e-9, W = (I * v - C * d + L * y - O * b + H * M - q * S) / K, Y = (C * m - R * v + O * x - A * y + q * w - N * M) / K, j = (R * d - I * m + A * b - L * x + N * S - H * w) / K, Z = Math.sqrt(W * W + Y * Y + j * j);
            if (Z < 0.001)
                break;
            let $ = Math.min(Z, 1.5) / 2, Q = Math.sin($) / Z, J = Math.cos($), lt = W * Q, et = Y * Q, B = j * Q, xt = J * T + lt * z + et * k - B * E, yt = J * E + et * z + B * T - lt * k, it = J * k + B * z + lt * E - et * T, at = J * z - lt * T - et * E - B * k, dt = 1 / Math.sqrt(xt * xt + yt * yt + it * it + at * at);
            ((T = xt * dt), (E = yt * dt), (k = it * dt), (z = at * dt));
        }
        ((e[u] = T), (e[u + 1] = E), (e[u + 2] = k), (e[u + 3] = z));
    }
}
__ctx.RE = RE;
function kE(s, t, e, i, n, r, o, a, l, h, c) {
    let f = !1;
    for (let u = 0; u < c; u++) {
        if (((t[u] = 0), !i[u]))
            continue;
        let p = u * 4, g = e[p], m = e[p + 1], d = e[p + 2];
        ((s[p] = n[0] * g + n[3] * m + n[6] * d),
            (s[p + 1] = n[1] * g + n[4] * m + n[7] * d),
            (s[p + 2] = n[2] * g + n[5] * m + n[8] * d),
            (s[p + 3] =
                e[p + 3] - (g * r + m * o + d * a) + s[p + 1] * l + s[p + 2] * h),
            (t[u] = 1),
            (f = !0));
    }
    return f;
}
__ctx.kE = kE;
function N2(s) {
    let t = s instanceof ArrayBuffer
        ? new Uint8Array(s)
        : new Uint8Array(s.buffer, s.byteOffset, s.byteLength);
    if (String.fromCharCode(t[0], t[1], t[2], t[3]) !== "SKN1")
        throw new Error("not a skin file");
    let e = t[4] | (t[5] << 8) | (t[6] << 16) | (t[7] << 24), i = JSON.parse(new TextDecoder().decode(t.subarray(8, 8 + e))), n = {
        id: i.id,
        nodes: i.nodes,
        vertices: i.vertices,
        parts: i.parts,
        prims: i.prims,
    };
    for (let r in i.arrays) {
        let [o, a, l] = i.arrays[r], h = uE[o], c = 8 + e + a;
        n[r] = new h(t.slice(c, c + l * h.BYTES_PER_ELEMENT).buffer);
    }
    return n;
}
__ctx.N2 = N2;
}
