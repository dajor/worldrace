// @ts-nocheck
export function init(__ctx: any): void {
var DeformableBodySolver = class {
    constructor(t, e, i) {
        ((this.data = t), (this.frame = e), (this.spec = i));
        let n = (this.n = t.nodes), r = (l) => new Float32Array(l), o = i.parts;
        ((this.x0 = t.x),
            (this.n0 = t.n),
            (this.x = Float32Array.from(t.x)),
            (this.nrm = Float32Array.from(t.n)),
            (this.q = r(n * 4)));
        for (let l = 0; l < n; l++)
            this.q[l * 4 + 3] = 1;
        ((this.strain = r(n)),
            (this.scrape = r(n)),
            (this.lost = r(n)),
            (this.soil = r(n)),
            (this.veil = 0),
            (this.c0 = r(n)),
            (this.cr = r(n)),
            (this.sag = r(n)),
            (this.fold = r(n)),
            (this.t = r(n * 3)),
            (this.tp = r(n * 3)),
            (this.ti = r(n * 3)),
            (this.pull = r(n)),
            (this.gap = r(n)),
            (this.tl = Float32Array.from(t.x)),
            (this.off = r(n * 3)),
            (this.partOf = new Uint8Array(n)),
            (this.root = new Int32Array(n * 2)));
        let a = (this.nl = t.links.length / 2);
        ((this.la = new Uint16Array(a)),
            (this.lb = new Uint16Array(a)),
            (this.L0 = r(a)),
            (this.Ls = r(a)),
            (this.Lr = r(a)),
            (this.Lt = r(a)),
            (this.ldead = new Uint8Array(a)),
            (this.rip = new Uint8Array(n)),
            (this.hit = new Uint8Array(n)),
            (this.parts = t.parts.map((l, h) => {
                let c = o[l.name] || { kind: "struct", sheet: "steel", mounts: [] }, f = c.kind === "glass";
                return {
                    i: h,
                    name: l.name,
                    spec: c,
                    kind: f
                        ? __ctx.Be.GLASS
                        : l.kind === "sheet"
                            ? __ctx.Be.SHEET
                            : l.kind === "field"
                                ? __ctx.Be.FIELD
                                : l.kind === "soft"
                                    ? __ctx.Be.SOFT
                                    : __ctx.Be.SOLID,
                    a: l.first,
                    e: l.first + l.count,
                    l0: a,
                    l1: 0,
                    active: 0,
                    loose: !1,
                    press: 0,
                    version: 0,
                    host: null,
                    mounts: [],
                    tear: c.tear || 0.28,
                    box: [0, 0, 0],
                    rad: 1,
                    crush: 0,
                    moved: 0,
                    stress: 0,
                    torn: 0,
                    left: 0,
                    sub: 1,
                    heft: 0,
                    half: 0,
                    seen: 0,
                    front: !1,
                    rear: !1,
                    far: null,
                    stiff: !1,
                    ride: null,
                    lump: null,
                    shift: null,
                    guard: null,
                    out: 0,
                    near: !1,
                    stir: !1,
                    shape: __ctx.Je.sheet[c.sheet] || __ctx.Je.sheet.steel,
                };
            })),
            (this.byName = new Map(this.parts.map((l) => [l.name, l]))));
        for (let l of this.parts)
            for (let h = l.a; h < l.e; h++)
                this.partOf[h] = l.i;
        for (let l = 0; l < a; l++) {
            let h = (this.la[l] = t.links[l * 2]), c = (this.lb[l] = t.links[l * 2 + 1]), f = this.parts[this.partOf[h]];
            ((f.l0 = Math.min(f.l0, l)),
                (f.l1 = Math.max(f.l1, l + 1)),
                (this.L0[l] = this.Lr[l] = this._d(this.x0, h, c)),
                (this.Ls[l] = Math.max(this.L0[l], __ctx.Je.short)));
        }
        (this._rings(),
            this._binds(),
            this._room(),
            this._mounts(),
            this._edges());
        for (let l of this.parts)
            l.kind === __ctx.Be.SHEET &&
                l.name !== "cell" &&
                l.e - l.a > 40 &&
                ((l.stiff = l.spec.sheet === "carbon"),
                    (l.far = l.stiff ? new __ctx.Du(this, l) : new __ctx.Pu(this, l)));
        (this._normals(0, n), (this.nr = Float32Array.from(this.nrm)));
        for (let l = 0; l < n; l++)
            this.c0[l] = this.cr[l] = this._bend(l);
        ((this.no = 0),
            (this.tyre = new Float64Array(32)),
            (this.tyre0 = new Float64Array(32)),
            (this.rubs = 5),
            (this.O = new Float64Array(132)),
            (this.obId = new Array(12).fill(null)),
            (this.cut = new Uint16Array(1024)),
            (this.pl = r(e.n * 4)),
            (this.plOn = new Uint8Array(e.n)),
            (this.anyGround = !1),
            (this.fv = -1),
            (this.busy = !1),
            (this.acc = r(3)),
            (this.g = this.gm = 0),
            (this.vl = r(5)),
            (this.wl = r(3)),
            (this.broke = []),
            (this.crazed = []),
            (this.version = 0),
            (this.damaged = !1));
    }
    _d(t, e, i) {
        let n = e * 3, r = i * 3, o = t[n] - t[r], a = t[n + 1] - t[r + 1], l = t[n + 2] - t[r + 2];
        return Math.sqrt(o * o + a * a + l * l);
    }
    _rings() {
        let t = this.n, e = (this.ra = new Uint32Array(t + 1)), { la: i, lb: n, x0: r, n0: o } = this;
        for (let p = 0; p < this.nl; p++)
            (e[i[p] + 1]++, e[n[p] + 1]++);
        for (let p = 0; p < t; p++)
            e[p + 1] += e[p];
        let a = e.slice(), l = (this.rn = new Uint16Array(this.nl * 2));
        ((this.gapAt = new Uint8Array(this.nl * 2)),
            (this.br = new Uint8Array(this.nl * 2)),
            (this.bn = new Uint8Array(t)));
        for (let p = 0; p < this.nl; p++)
            ((l[a[i[p]]++] = n[p]), (l[a[n[p]]++] = i[p]));
        for (let p = 0; p < t; p++) {
            let g = o[p * 3], m = o[p * 3 + 1], d = o[p * 3 + 2], v = 1 - g * g, x = -g * m, b = -g * d;
            Math.abs(g) > 0.9 && ((v = -m * g), (x = 1 - m * m), (b = -m * d));
            let y = Math.hypot(v, x, b);
            ((v /= y), (x /= y), (b /= y));
            let w = m * b - d * x, S = d * v - g * b, M = g * x - m * v, _ = Array.from(l.subarray(e[p], e[p + 1]), (T) => {
                let E = r[T * 3] - r[p * 3], k = r[T * 3 + 1] - r[p * 3 + 1], z = r[T * 3 + 2] - r[p * 3 + 2];
                return [
                    T,
                    Math.atan2(E * w + k * S + z * M, E * v + k * x + z * b),
                ];
            }).sort((T, E) => T[1] - E[1]);
            (_.forEach(([T, E], k) => {
                ((l[e[p] + k] = T),
                    (k + 1 < _.length ? _[k + 1][1] : _[0][1] + 6.28319) - E > 2.5 &&
                        (this.gapAt[e[p] + k] = 1));
            }),
                this._ringOf(p, e[p], e[p + 1]));
        }
        let h = (this.ts = new Uint32Array(t + 1)), c = (this.bs = new Uint32Array(t + 1)), f = [], u = [];
        for (let p = 0; p < t; p++) {
            let g = e[p], m = e[p + 1];
            for (let d = g; d < m; d++)
                (this.gapAt[d] || f.push(l[d] * 3, l[d + 1 < m ? d + 1 : g] * 3),
                    this.bn[p] && this.br[d] && u.push(l[d] * 3));
            ((h[p + 1] = f.length), (c[p + 1] = u.length));
        }
        ((this.tq = Uint16Array.from(f)), (this.bq = Uint16Array.from(u)));
    }
    _ringOf(t, e, i) {
        let { rn: n, gapAt: r, br: o, x0: a, n0: l } = this, h = i - e, c = 0, f = -1;
        for (let b = e; b < i; b++)
            r[b] && (c++, (f = b));
        if (h < 2 || c > 1)
            return;
        if (c)
            ((o[f] = 1), (o[f + 1 < i ? f + 1 : e] = 1));
        else
            for (let b = e; b < i; b++)
                o[b] = 1;
        let u = 0, p = 0, g = 0, m = 0, d = 0;
        for (let b = e; b < i; b++)
            if (o[b]) {
                let y = n[b] * 3, w = t * 3, S = a[y] - a[w], M = a[y + 1] - a[w + 1], _ = a[y + 2] - a[w + 2];
                ((u += S), (p += M), (g += _), (d += Math.hypot(S, M, _)), m++);
            }
        if (m < 2) {
            o.fill(0, e, i);
            return;
        }
        ((u /= m), (p /= m), (g /= m), (d /= m));
        let v = t * 3, x = u * l[v] + p * l[v + 1] + g * l[v + 2];
        if (Math.hypot(u - x * l[v], p - x * l[v + 1], g - x * l[v + 2]) >
            0.3 * d) {
            o.fill(0, e, i);
            return;
        }
        u = p = g = 0;
        for (let b = e; b < i; b++) {
            if (r[b])
                continue;
            let y = n[b] * 3, w = n[b + 1 < i ? b + 1 : e] * 3, S = a[y] - a[v], M = a[y + 1] - a[v + 1], _ = a[y + 2] - a[v + 2], T = a[w] - a[v], E = a[w + 1] - a[v + 1], k = a[w + 2] - a[v + 2];
            ((u += M * k - _ * E), (p += _ * T - S * k), (g += S * E - M * T));
        }
        if (Math.hypot(u, p, g) < __ctx.Je.sliver * d * d) {
            o.fill(0, e, i);
            return;
        }
        this.bn[t] = m;
    }
    _edges() {
        let { la: t, lb: e, Lt: i, rip: n, ra: r, gapAt: o } = this;
        for (let l = 0; l < this.n; l++)
            for (let h = r[l]; h < r[l + 1]; h++)
                o[h] && (n[l] = 1);
        (i.fill(1), (this.rip0 = Uint8Array.from(n)));
        let a = new Uint8Array(this.n);
        for (let l of this.parts)
            if (l.kind === __ctx.Be.SHEET)
                for (let h of l.mounts)
                    for (let c of h.own.i)
                        a[c] = 1;
        for (let l = 0; l < this.nl; l++)
            (a[t[l]] || a[e[l]]) && (i[l] = __ctx.Je.boss);
    }
    _binds() {
        let t = this.frame, e = this.n;
        ((this.bi = new Uint16Array(e * __ctx.fn)),
            (this.bw = new Float32Array(e * __ctx.fn)),
            (this.box = new Float32Array(this.parts.length * 4)));
        let i = new Float64Array(t.n);
        for (let n of this.parts) {
            let r = n.name, o = /^(bonnet|fender|bumper_F|splitter|front_struct|radiator|fan|intercooler|airbox|lamp_H|engine|gearbox)/.test(r), a = /^(boot|bumper_R|rear_struct|quarter|lamp_T|wing_R|fuel_cell|diff_R|exhaust|glass_rear|battery)/.test(r), l = /^door|quarter/.test(r), h = !o && !a && !l;
            ((n.front = o), (n.rear = a));
            for (let m = n.a; m < n.e; m++) {
                let d = m * 3, v = this.x0[d], x = this.x0[d + 1], b = this.x0[d + 2], y = 0;
                for (let E = 0; E < t.n; E++) {
                    let k = t.zone[E];
                    if (t.kind[E] > 1 ||
                        (k === __ctx.Ii.FRONT && !o) ||
                        (k === __ctx.Ii.REAR && !a) ||
                        ((k === __ctx.Ii.DOOR_L || k === __ctx.Ii.DOOR_R) &&
                            !(l || (h && t.cap[E] < 0.15))) ||
                        (k === __ctx.Ii.ROOF &&
                            !(h || l || r === "glass_rear" || r === "boot"))) {
                        i[E] = 9;
                        continue;
                    }
                    ((i[E] = Math.hypot(t.rest[E * 3] - v, t.rest[E * 3 + 1] - x, t.rest[E * 3 + 2] - b)),
                        y++);
                }
                let w = Array.from(i.keys())
                    .filter((E) => i[E] < 9)
                    .sort((E, k) => i[E] - i[k])
                    .slice(0, 6), S = Math.max(i[w[2]] * 1.15, Math.min(0.42, i[w[w.length - 1]] * 1.001)), M = 0;
                for (let E = 0; E < __ctx.fn; E++) {
                    let k = E < w.length
                        ? Math.max(0, 1 - i[w[E]] / S) ** 2 / (i[w[E]] ** 2 + 0.003)
                        : 0;
                    ((this.bi[m * __ctx.fn + E] = w[E] ?? w[0]),
                        (this.bw[m * __ctx.fn + E] = k),
                        (M += k));
                }
                for (let E = 0; E < __ctx.fn; E++)
                    this.bw[m * __ctx.fn + E] /= M || 1;
                let _ = t.solids.find((E) => E.name === r);
                _ && this._inside(_, m, v, x, b);
                let T = this.data.stiff[m];
                ((this.pull[m] =
                    n.kind === __ctx.Be.FIELD
                        ? 1
                        : r === "cell"
                            ? __ctx.Io(0.12 + T * 1.4, 0.12, 1)
                            : /^quarter/.test(r)
                                ? 0.02 + T * 0.3
                                : /^door/.test(r)
                                    ? 0.03
                                    : 0.008),
                    (this.gap[m] =
                        r === "cell" ? 0.02 : (__ctx.Je.gap[r.replace(/_.*/, "")] ?? 0.08)));
            }
            let c = 0, f = 0, u = 0, p = 0;
            for (let m = n.a; m < n.e; m++)
                ((c += this.x0[m * 3]),
                    (f += this.x0[m * 3 + 1]),
                    (u += this.x0[m * 3 + 2]));
            let g = n.e - n.a;
            n.box = [c / g, f / g, u / g];
            for (let m = n.a; m < n.e; m++)
                p = Math.max(p, Math.hypot(this.x0[m * 3] - n.box[0], this.x0[m * 3 + 1] - n.box[1], this.x0[m * 3 + 2] - n.box[2]));
            ((n.rad = p), this.box.set([c / g, f / g, u / g, p], n.i * 4));
        }
    }
    _inside(t, e, i, n, r) {
        let { bi: o, bw: a } = this, l = e * __ctx.fn, h = Array.from({ length: __ctx.fn }, (w, S) => [o[l + S], a[l + S]])
            .filter((w) => w[1] > 0)
            .sort((w, S) => S[1] - w[1]), c = (w, S) => {
            let M = 0;
            for (; M < w.length - 2 && S > w[M + 1];)
                M++;
            return [M, __ctx.Io((S - w[M]) / (w[M + 1] - w[M]), 0, 1)];
        }, [f, u] = c(t.X, i), [p, g] = c(t.Y, n), [m, d] = c(t.Z, r), v = Math.hypot(Math.max(0, t.X[0] - i, i - t.X[t.nx - 1]), Math.max(0, t.Y[0] - n, n - t.Y[1]), Math.max(0, t.Z[0] - r, r - t.Z[t.nz - 1])), x = __ctx.Io((v - 0.06) / 0.22, 0, 1), b = [];
        for (let w = 0; w < 8; w++) {
            let S = (w & 1 ? u : 1 - u) *
                (w & 2 ? g : 1 - g) *
                (w & 4 ? d : 1 - d) *
                (1 - x);
            S > 0 &&
                b.push([
                    t.first +
                        f +
                        (w & 1) +
                        t.nx * (p + ((w >> 1) & 1) + t.ny * (m + (w >> 2))),
                    S,
                ]);
        }
        for (let w of h)
            x > 0 && b.length < __ctx.fn && b.push([w[0], w[1] * x]);
        let y = 0;
        for (let w of b)
            y += w[1];
        for (let w = 0; w < __ctx.fn; w++)
            ((o[l + w] = b[w] ? b[w][0] : b[0][0]),
                (a[l + w] = b[w] ? b[w][1] / y : 0));
    }
    near(t, e, i) {
        let n = [];
        for (let a = t.a; a < t.e; a++)
            n.push([
                a,
                Math.hypot(this.x0[a * 3] - e[0], this.x0[a * 3 + 1] - e[1], this.x0[a * 3 + 2] - e[2]),
            ]);
        (n.sort((a, l) => a[1] - l[1]), (n.length = Math.min(i, n.length)));
        let r = 0, o = n.map((a) => 1 / (a[1] * a[1] + 4e-4));
        for (let a of o)
            r += a;
        return {
            i: Uint16Array.from(n, (a) => a[0]),
            w: Float32Array.from(o, (a) => a / r),
            d: n[0] ? n[0][1] : 9,
        };
    }
    _room() {
        let { x0: t, n0: e, gap: i, bi: n, bw: r } = this, o = this.parts.filter((a) => a.kind === __ctx.Be.FIELD && /_struct$/.test(a.name));
        for (let a of this.parts)
            if (a.kind === __ctx.Be.SHEET && a.name !== "cell")
                for (let l = a.a; l < a.e; l++) {
                    let h = l * 3, c = e[h], f = e[h + 1], u = e[h + 2], p = 0.16, g = -1;
                    for (let m of o)
                        for (let d = m.a; d < m.e; d++) {
                            let v = t[h] - t[d * 3], x = t[h + 1] - t[d * 3 + 1], b = t[h + 2] - t[d * 3 + 2], y = v * c + x * f + b * u;
                            y < p &&
                                y > -0.03 &&
                                v * v + x * x + b * b - y * y < 0.0036 &&
                                ((p = y), (g = d));
                        }
                    if (!(g < 0)) {
                        i[l] = __ctx.Io(p - 0.008, 0.003, i[l]);
                        for (let m = 0; m < __ctx.fn; m++)
                            ((n[l * __ctx.fn + m] = n[g * __ctx.fn + m]),
                                (r[l * __ctx.fn + m] = r[g * __ctx.fn + m]));
                    }
                }
    }
    _mounts() {
        for (let t of this.parts) {
            let e = t.spec, i = this.byName.get(e.parent) || this.byName.get("cell");
            if (!(t.kind === __ctx.Be.FIELD || t.name === "cell")) {
                t.kind !== __ctx.Be.SHEET &&
                    ((t.host = i === t ? null : i),
                        t.host &&
                            (t.kind === __ctx.Be.GLASS ||
                                (t.kind === __ctx.Be.SOFT && /^lamp/.test(t.name)))
                            ? (t.ride = Array.from({ length: t.e - t.a }, (n, r) => this.near(t.host, this.x0.subarray((t.a + r) * 3, (t.a + r) * 3 + 3), 4)))
                            : t.host &&
                                /^mirror/.test(t.name) &&
                                (t.ride = [this.near(t.host, t.box, 5)]));
                for (let n of e.mounts || []) {
                    let r = this.byName.get(n.to) || i;
                    if (!r || r === t)
                        continue;
                    let o = this.near(t, n.p, t.kind === __ctx.Be.SHEET ? 6 : 3), a = this.near(r, n.p, 4);
                    t.mounts.push({
                        part: t,
                        to: r,
                        kind: n.kind,
                        strength: n.strength,
                        p: n.p,
                        own: o,
                        on: a,
                        off: [0, 0, 0],
                        broken: !1,
                        held: !1,
                        load: 0,
                        over: 0,
                        limit: 0,
                        frail: 0,
                    });
                    let l = t.mounts[t.mounts.length - 1], h = Math.sin(t.i * 12.9898 + t.mounts.length * 78.233) *
                        43758.5453, c = 0.82 + 0.36 * (h - Math.floor(h)), f = /plastic|carbon/.test(e.sheet);
                    ((l.strength *= c),
                        (l.limit =
                            ((__ctx.Je.mount[n.kind] || 0.02) + n.strength * __ctx.Je.mount.kN) * c),
                        (l.frail = ((__ctx.Je.frail[n.kind] || 0) * (f ? 1.4 : 1)) / c));
                }
            }
        }
        this.cores = this.frame.solids.map((t) => {
            let e = this.byName.get(t.name);
            e && (e.lump = t);
            let i = new Float64Array(14 + t.nx * 2);
            return ((i[12] = t.H[12]),
                (i[13] = t.H[13]),
                { s: t, p: e, H: i, X: new Float64Array(t.n * 3), on: !1 });
        });
        for (let t of this.parts)
            if (t.front &&
                !t.lump &&
                (t.kind === __ctx.Be.FIELD || t.kind === __ctx.Be.SHEET || t.kind === __ctx.Be.SOFT)) {
                let e = this.cores.map(({ s: i }) => this._sides(t, i));
                e.some((i) => i.list.length) && (t.guard = e);
            }
        for (let t of this.parts)
            if (t.kind === __ctx.Be.SOLID && t.spec.box) {
                let e = t.spec.box;
                ((t.shift = [0, 0, 0]),
                    (t.half =
                        Math.min(e.max[0] - e.min[0], e.max[1] - e.min[1], e.max[2] - e.min[2]) / 2));
            }
        for (let t of this.parts)
            t.heft =
                ((t.spec.mass || 1) / 1e3 / Math.max(1, t.mounts.length)) * __ctx.Je.jolt;
    }
    _sides(t, e) {
        let i = [], n = [], { x0: r } = this;
        for (let o = t.a; o < t.e; o++) {
            let a = r[o * 3], l = r[o * 3 + 1], h = r[o * 3 + 2], c = (h > e.Z[e.nz - 1] ? 1 : 0) |
                (h < e.Z[0] ? 2 : 0) |
                (a > e.X[e.nx - 1] ? 4 : 0) |
                (a < e.X[0] ? 8 : 0) |
                (l > e.Y[1] ? 16 : 0) |
                (l < e.Y[0] ? 32 : 0);
            c && (i.push(o), n.push(c));
        }
        return { list: Uint16Array.from(i), side: Uint8Array.from(n) };
    }
    step(t, e, i) {
        let n = this.frame, r = this.damaged && (t.tick & 3) === 0;
        if (n.awake)
            this.rubs = 5;
        else if (!this.busy && !r)
            return;
        if ((this._tyres(t), !n.awake && !this.busy && !this._rub()))
            return;
        let o = 0;
        if (((this.busy = !1), n.version !== this.fv))
            ((this.fv = n.version), (o = this._targets()), this._cores());
        else {
            this.tp.set(this.t);
            for (let f of this.parts)
                f.moved = 0;
        }
        (this._local(t, e, i),
            this._jolt(t),
            (this.slide = (t.speed / 120) * __ctx.Je.grind));
        let a = 0;
        for (let f of this.parts)
            (f.press > 0 && f.press--,
                (f.near = !f.loose && this.no > 0 && this._near(f)),
                (f.by = f.loose || f.lump ? 0 : this._by(f)),
                f.near && (a = this.way));
        let l = n.awake && n.csum > 0, h = (this.sub = __ctx.Io(Math.ceil(Math.max(o, a * 0.5) / __ctx.Je.stepMax), 1, __ctx.Je.subs));
        for (let f of this.parts)
            if (!f.loose &&
                (f.kind === __ctx.Be.SHEET &&
                    (f.moved > 4e-4 || (l && this._reach(f))) &&
                    (f.active = __ctx.Je.settle),
                    f.kind === __ctx.Be.SHEET && f.active > 0))
                for (let u of f.mounts)
                    !u.broken &&
                        u.to.kind === __ctx.Be.SHEET &&
                        u.to.name !== "cell" &&
                        !u.to.loose &&
                        (u.to.active = Math.max(u.to.active, Math.min(__ctx.Je.settle / 2, f.active - 1)));
        for (let f of this.parts)
            f.sub =
                f.kind !== __ctx.Be.SHEET || f.loose || f.active < 1
                    ? 1
                    : f.near
                        ? h
                        : Math.min(h, Math.max(f.press > 0 ? 2 : 1, Math.ceil(f.moved / __ctx.Je.stepMax)));
        if (h > 1) {
            for (let f of this.parts)
                if (f.kind === __ctx.Be.SHEET && f.active > 0 && !f.loose) {
                    for (let u of f.mounts)
                        if (!u.broken && u.to.kind === __ctx.Be.SHEET && u.to.active > 0) {
                            let p = f.sub, g = u.to.sub;
                            p * 2 < g
                                ? (f.sub = Math.ceil(g / 2))
                                : g * 2 < p && (u.to.sub = Math.ceil(p / 2));
                        }
                }
        }
        let c = o > 0 || this.no > 0;
        for (let f of this.parts)
            f.active > 0 && (c = !0);
        for (let f = 1; f <= h; f++) {
            for (let u of this.parts) {
                if (u.loose)
                    continue;
                if (u.kind === __ctx.Be.FIELD || (u.kind === __ctx.Be.SOFT && !u.ride)) {
                    (u.moved > 0 || u.near || u.rub) &&
                        ((this.sub = h),
                            f === h && (u.rub = !1),
                            this._follow(u, f / h, f === h));
                    continue;
                }
                if (u.kind !== __ctx.Be.SHEET || u.active < 1)
                    continue;
                let p = u.sub, g = Math.floor((f * p) / h), m = Math.floor(((f - 1) * p) / h);
                g > m && ((this.sub = p), this._sheet(u, g / p, m === 0, g === p));
            }
            if (c) {
                this.sub = h;
                for (let u of this.parts)
                    u.kind === __ctx.Be.SOFT &&
                        u.ride &&
                        !u.loose &&
                        !u.host.loose &&
                        this._follow(u, f / h, f === h);
            }
        }
        for (let f of this.parts)
            if (!f.loose) {
                if (f.kind === __ctx.Be.SHEET && f.active > 0)
                    (f.active--,
                        f.torn !== f.seen && f.active % 10 === 0 && this.bits(f),
                        f.version++,
                        (this.busy = !0));
                else if (f.stir)
                    ((f.stir = !1), f.version++, (o = Math.max(o, 1e-6)));
                else
                    continue;
                __ctx.X0(this.x, f.a, f.e, this.box, f.i * 4);
            }
        this.anyGround && this._soil(n.gs);
        for (let f of this.parts)
            !f.loose &&
                (f.kind === __ctx.Be.GLASS || f.kind === __ctx.Be.SOLID) &&
                this._ride(f, o > 0 || this.busy);
        (this.busy || o > 0) && (this.version++, (this.damaged = !0));
    }
    bits(t, e = !1) {
        if (t.kind !== __ctx.Be.SHEET ||
            t.name === "cell" ||
            !t.torn ||
            (!e && t.torn === t.seen))
            return;
        t.seen = t.torn;
        let { la: i, lb: n, ldead: r, lost: o, root: a } = this, l = t.e - t.a, h = __ctx.Io(l * 0.15, 5, 16);
        for (let u = 0; u < l; u++)
            ((a[u] = u), (a[l + u] = 0));
        let c = (u) => {
            for (; a[u] !== u;)
                u = a[u] = a[a[u]];
            return u;
        };
        for (let u = t.l0; u < t.l1; u++)
            r[u] || (a[c(i[u] - t.a)] = c(n[u] - t.a));
        let f = 0;
        for (let u = 0; u < l; u++)
            ++a[l + c(u)] > a[l + f] && (f = c(u));
        if (((a[l + f] = 1e6), !e)) {
            for (let u of t.mounts)
                if (!u.broken)
                    for (let p = 0; p < u.own.i.length; p++)
                        u.own.w[p] > 0 && (a[l + c(u.own.i[p] - t.a)] = 1e6);
        }
        for (let u = t.l0; u < t.l1; u++)
            if (r[u])
                for (let p = 0; p < 2; p++) {
                    let g = (p ? n : i)[u];
                    if (a[l + c(g - t.a)] <= h && !o[g])
                        for (let d = 0, v = c(g - t.a); d < l; d++)
                            c(d) === v && (o[t.a + d] = 1);
                }
    }
    smear(t, e, i) {
        let { soil: n } = this;
        if (((t.dirt = (t.dirt || 0) + e * __ctx.Je.soil * __ctx.Je.loose * (__ctx.z2[i] || 0)),
            !(t.dirt < 0.05))) {
            for (let r = t.a; r < t.e; r++)
                n[r] < 0.8 &&
                    (n[r] = Math.min(0.8, n[r] +
                        t.dirt *
                            (0.2 + 1.6 * (((r * 2654435761) >>> 0) / 4294967296))));
            ((t.dirt = 0), t.version++);
        }
    }
    _soil(t) {
        let { soil: e } = this, i = 0;
        for (let n of this.parts) {
            if (n.loose)
                continue;
            let r = __ctx.ME(this.x, e, this.bi, this.plOn, t, this.pl, this.vl, this.wl, n.a, n.e, __ctx.Je.soil / 120, __ctx.z2);
            (r > 0.002 && n.version++, r > i && (i = r));
        }
        if ((i > 0.002 && (this.veil += i * __ctx.Je.veil), !(this.veil < 0.02))) {
            for (let n of this.parts) {
                if (n.loose)
                    continue;
                let r = !1;
                for (let o = n.a; o < n.e; o++)
                    e[o] < 0.34 && ((e[o] += this.veil), (r = !0));
                r && n.version++;
            }
            this.veil = 0;
        }
    }
    _targets() {
        let { t, tp: e, lost: i, frame: n } = this, r = 0;
        e.set(t);
        for (let o of this.parts) {
            let a = (o.moved = __ctx.SE(t, e, this.bi, this.bw, n.u, n.gone, i, o.a, o.e, o.kind === __ctx.Be.FIELD && !o.lump));
            a > r && (r = a);
        }
        return r;
    }
    _cores() {
        let t = this.frame;
        for (let e of this.cores) {
            let i = e.s, n = e.X;
            if (((e.on = !i.out && !(e.p && e.p.loose)), !!e.on)) {
                for (let r = 0, o = i.first * 3; r < n.length; r++, o++)
                    n[r] = t.rest[o] + t.u[o];
                __ctx.q0(n, 0, i.nx, i.ny, i.nz, i.k0, i.k1, e.H);
            }
        }
    }
    _clear(t) {
        let e = !1;
        for (let i = 0; i < this.cores.length; i++) {
            let n = this.cores[i], r = t.guard[i];
            n.on &&
                r.list.length &&
                __ctx.TE(this.x, r.list, r.side, n.H, n.s.nx, __ctx.Je.clear) &&
                (e = !0);
        }
        return e;
    }
    _tyres(t) {
        let e = this.tyre, i = this.frame.wheel, n = t.car.wheel.radius, r = t.K.drop;
        ((this.tr = n + __ctx.Je.rubber),
            (this.th = t.car.wheel.width / 2 + __ctx.Je.rubber));
        for (let o = 0, a = 0; o < 4; o++, a += 8) {
            let l = -0.5 * (0.02 + t.comp[o] * 0.22 + t.camb[o]), h = t.steerW[o], c = Math.cos(l), f = i[o];
            ((e[a] = t.wx[o]),
                (e[a + 1] = n + Math.min(t.comp[o], 0.1 + (r[o] > 0 ? r[o] : 0))),
                (e[a + 2] = t.wz[o]),
                (e[a + 3] = c * Math.cos(h)),
                (e[a + 4] = Math.sin(l)),
                (e[a + 5] = -c * Math.sin(h)),
                (e[a + 6] = t.K.lost[o] ? 0 : 1),
                (e[a + 7] = f.dx * f.dx + f.dz * f.dz > 4e-4 ? 1 : 0));
        }
    }
    _by(t) {
        let { box: e, tyre: i } = this, n = t.i * 4, r = 0;
        for (let o = 0; o < 4; o++) {
            let a = o * 8, l = e[n] - i[a], h = e[n + 1] - i[a + 1], c = e[n + 2] - i[a + 2], f = e[n + 3] + 0.45;
            i[a + 6] && l * l + h * h + c * c < f * f && (r |= 1 << o);
        }
        return r;
    }
    _tyre(t, e) {
        let i = this.tyre, n = 0;
        for (let r = 0; r < 4; r++)
            if ((t.by >> r) & 1) {
                let o = r * 8, a = __ctx.AE(this.x, this.x0, t.a, t.e, i[o], i[o + 1], i[o + 2], i[o + 3], i[o + 4], i[o + 5], this.tr, this.th, i[o + 7] > 0, e);
                a > n && (n = a);
            }
        return n;
    }
    _rub() {
        let t = this.tyre, e = this.tyre0;
        for (let n = 0; n < 32; n++)
            if (Math.abs(t[n] - e[n]) > ((n & 7) < 3 ? 0.006 : 0.03)) {
                (e.set(t), (this.rubs = 5));
                break;
            }
        if (this.rubs < 1)
            return !1;
        this.rubs--;
        let i = !1;
        for (let n of this.parts)
            n.loose ||
                n.lump ||
                (n.kind !== __ctx.Be.SHEET &&
                    n.kind !== __ctx.Be.FIELD &&
                    n.kind !== __ctx.Be.SOFT) ||
                ((n.by = this._by(n)),
                    n.by &&
                        this._tyre(n, !1) > __ctx.Je.rubber + 0.006 &&
                        ((i = !0),
                            n.kind === __ctx.Be.SHEET
                                ? (n.active = Math.max(n.active, 6))
                                : (n.rub = !0)));
        return i;
    }
    _jolt(t) {
        let e = this.frame, i = e.R, n = this.acc, r = t.dmg;
        if (!i || !e.awake || !(e.csum > 0)) {
            ((n[0] *= 0.4),
                (n[1] *= 0.4),
                (n[2] *= 0.4),
                (this.g = Math.hypot(n[0], n[1], n[2])),
                (this.gm += (this.g - this.gm) * __ctx.Je.lag));
            return;
        }
        let o = (t.v[0] - r.v0[0]) * 120, a = (t.v[1] - r.v0[1]) * 120, l = (t.v[2] - r.v0[2]) * 120;
        ((n[0] += (i[0] * o + i[3] * a + i[6] * l - n[0]) * 0.55),
            (n[1] += (i[1] * o + i[4] * a + i[7] * l - n[1]) * 0.55),
            (n[2] += (i[2] * o + i[5] * a + i[8] * l - n[2]) * 0.55),
            (this.g = Math.hypot(n[0], n[1], n[2])),
            (this.gm += (this.g - this.gm) * __ctx.Je.lag));
    }
    _local(t, e, i) {
        let n = this.frame, r = n.R, o = t.cg, a = n.car.cg.y, l = n.car.cg.z, h = this.O;
        if (((this.no = this.way = 0), !r || !n.awake)) {
            this.anyGround = !1;
            return;
        }
        for (let c = 0; c < i && this.no < 12; c++) {
            let f = e[c], u = this.no++, p = u * 11, g = f.x - o[0], m = f.y - o[1], d = f.z - o[2], v = this.obId[u] === f, x = r[0] * g + r[3] * m + r[6] * d, b = r[1] * g + r[4] * m + r[7] * d + a, y = r[2] * g + r[5] * m + r[8] * d + l;
            ((this.obId[u] = f),
                (h[p + 3] = v ? h[p] : x),
                (h[p + 4] = v ? h[p + 1] : b),
                (h[p + 5] = v ? h[p + 2] : y),
                (h[p] = x),
                (h[p + 1] = b),
                (h[p + 2] = y),
                (h[p + 6] = r[3]),
                (h[p + 7] = r[4]),
                (h[p + 8] = r[5]),
                (h[p + 9] = f.r),
                (h[p + 10] = f.h || 2),
                (this.way = Math.max(this.way, Math.hypot(x - h[p + 3], y - h[p + 5]))));
        }
        {
            let c = this.vl, f = this.wl, u = t.v, p = t.w;
            for (let g = 0; g < 3; g++)
                ((c[g] = r[g] * u[0] + r[g + 3] * u[1] + r[g + 6] * u[2]),
                    (f[g] = r[g] * p[0] + r[g + 3] * p[1] + r[g + 6] * p[2]));
            ((c[3] = a), (c[4] = l));
        }
        this.anyGround =
            n.groundOn &&
                __ctx.kE(this.pl, this.plOn, n.gh, n.gOn, r, o[0], o[1], o[2], a, l, n.n);
    }
    _reach(t) {
        return this.anyGround || this._near(t);
    }
    _near(t) {
        let { box: e, O: i } = this, n = t.i * 4;
        for (let r = 0; r < this.no; r++) {
            let o = r * 11, a = e[n] - i[o], l = e[n + 1] - i[o + 1], h = e[n + 2] - i[o + 2], c = a * i[o + 6] + l * i[o + 7] + h * i[o + 8], f = e[n + 3] + i[o + 9] + 0.15;
            if (a * a + l * l + h * h - c * c < f * f)
                return !0;
        }
        return !1;
    }
    _follow(t, e, i) {
        let { x: n, x0: r, ti: o, off: a } = this, l = t.a * 3, h = t.e * 3, c = i && t.guard !== null;
        if ((this._aim(t, e),
            __ctx._E(n, o, this.tl, a, l, h) > 1e-5 && (t.stir = !0),
            t.near || c || t.by)) {
            let f = !1;
            for (let u = 0; u < __ctx.Je.passes; u++) {
                let p = u === __ctx.Je.passes - 1, g = c && this._clear(t);
                if ((t.by && this._tyre(t, !0) > 0 && (g = !0),
                    t.near && this._touch(t, e, p && i, u ? 0 : __ctx.Je.drag) && (g = !0),
                    !g))
                    break;
                ((f = !0),
                    p ||
                        __ctx.EE(n, this.la, this.lb, this.L0, t.l0, t.l1, __ctx.Je.squash, __ctx.Je.reach));
            }
            if (f) {
                let u = 0;
                for (let p = l; p < h; p += 3) {
                    let g = (a[p] = n[p] - o[p]), m = (a[p + 1] = n[p + 1] - o[p + 1]), d = (a[p + 2] = n[p + 2] - o[p + 2]);
                    u += Math.sqrt(g * g + m * m + d * d);
                }
                ((t.out = u / (t.e - t.a)), (t.stir = !0));
            }
        }
        i &&
            t.stir &&
            (__ctx.xE(n, this.la, this.lb, this.L0, this.Ls, this.strain, t.l0, t.l1),
                (t.crush = __ctx.F2(n, r, l, h)));
    }
    _aim(t, e) {
        let { x: i, x0: n, ti: r } = this;
        if (!t.ride) {
            __ctx.P2(r, n, this.tp, this.t, e, t.a * 3, t.e * 3);
            return;
        }
        for (let o = t.a; o < t.e; o++) {
            let a = t.ride[o - t.a], l = a.i, h = a.w, c = o * 3, f = n[c], u = n[c + 1], p = n[c + 2];
            for (let g = 0; g < l.length; g++) {
                let m = l[g] * 3, d = h[g];
                ((f += (i[m] - n[m]) * d),
                    (u += (i[m + 1] - n[m + 1]) * d),
                    (p += (i[m + 2] - n[m + 2]) * d));
            }
            ((r[c] = f), (r[c + 1] = u), (r[c + 2] = p));
        }
    }
    _settle(t) {
        let { x: e, ti: i, tl: n, off: r } = this;
        this._aim(t, 1);
        for (let o = t.a * 3; o < t.e * 3; o++)
            ((n[o] = i[o]),
                (r[o] = Math.abs(e[o] - i[o]) < 5e-4 ? 0 : e[o] - i[o]));
    }
    _normals(t, e) {
        __ctx.G0(this.x, this.nrm, this.ts, this.tq, t, e);
    }
    _bend(t) {
        return __ctx.D2(this.x, this.nrm, this.bs, this.bq, t);
    }
    _sheet(t, e, i, n) {
        let { x: r, x0: o, ti: a, la: l, lb: h, Lr: c, ldead: f, nrm: u, bs: p, bq: g, c0: m, fold: d, strain: v, } = this, x = t.a, b = t.e, y = t.shape, w = t.name === "cell", S = this.no > 0 || this.anyGround;
        if ((__ctx.P2(a, o, this.tp, this.t, e, x * 3, b * 3),
            i && __ctx.G0(r, u, this.ts, this.tq, x, b),
            !w && this.g > 60)) {
            let _ = __ctx.Je.inertia / 14400 / this.sub, T = this.acc;
            __ctx.vE(r, u, -T[0] * _, -T[1] * _, -T[2] * _, __ctx.Je.inplane, x * 3, b * 3);
        }
        (t.far &&
            (this.hit.fill(0, x, b),
                S && this._touch(t, e, !1, 0),
                t.far.step(this, t, this.hit)),
            (t.left = 0));
        for (let _ of t.mounts)
            _.broken || t.left++;
        for (let _ = 0; _ < __ctx.Je.iters; _++) {
            if ((__ctx.dE(r, l, h, c, f, t.l0, t.l1, y.push),
                __ctx.pE(r, u, p, g, m, d, x, b, y.bend, y.soft),
                __ctx.mE(r, a, this.n0, this.pull, this.gap, x, b),
                t.stiff && t.far.match(this, t, this.hit, n && _ === __ctx.Je.iters - 1),
                !w))
                for (let T of t.mounts)
                    T.broken || this._hold(T, n && _ === __ctx.Je.iters - 1);
            (t.guard && n && _ === __ctx.Je.iters - 1 && this._clear(t),
                t.by && _ === __ctx.Je.iters - 1 && this._tyre(t, !0),
                S && this._touch(t, e, _ === __ctx.Je.iters - 1, _ ? 0 : __ctx.Je.drag));
        }
        let M = __ctx.yE(r, l, h, c, this.L0, this.Ls, this.Lt, f, this.rip, v, this.cut, t.l0, t.l1, __ctx.Je.ey, y.crumple, __ctx.Je.dense, t.tear, __ctx.Je.whole, __ctx.Je.fray);
        if (M && ((t.torn += M), t.far))
            for (let _ = 0; _ < M; _++)
                t.far.tear(this.cut[_] - t.l0);
        (__ctx.G0(r, u, this.ts, this.tq, x, b),
            __ctx.gE(r, u, p, g, m, this.cr, d, v, this.sag, x, b, y.yield, __ctx.Je.even),
            n && (t.crush = __ctx.F2(r, o, x * 3, b * 3)));
    }
    _hold(t, e) {
        if (t.to.loose) {
            t.held || ((t.broken = !0), this.broke.push(t));
            return;
        }
        let { x: i, x0: n } = this, r = t.own, o = t.on, a = 0, l = 0, h = 0, c = 0, f = 0, u = 0;
        for (let g = 0; g < o.i.length; g++) {
            let m = o.i[g] * 3, d = o.w[g];
            ((a += (i[m] - n[m]) * d),
                (l += (i[m + 1] - n[m + 1]) * d),
                (h += (i[m + 2] - n[m + 2]) * d));
        }
        for (let g = 0; g < r.i.length; g++) {
            let m = r.i[g] * 3, d = r.w[g];
            ((c += (i[m] - n[m]) * d),
                (f += (i[m + 1] - n[m + 1]) * d),
                (u += (i[m + 2] - n[m + 2]) * d));
        }
        ((a -= c), (l -= f), (h -= u));
        let p = Math.sqrt(a * a + l * l + h * h);
        if (e) {
            let { strain: g } = this, m = t.part, d = 0, v = 0;
            for (let x = 0; x < r.i.length; x++)
                d += g[r.i[x]] * r.w[x];
            for (let x = 0; x < o.i.length; x++)
                v += g[o.i[x]] * o.w[x];
            if (((t.load =
                p / t.limit +
                    (((m.heft * m.mounts.length) / m.left) * this.gm) / t.strength +
                    t.frail * (Math.max(0, d - 0.12) + Math.max(0, v - 0.2))),
                t.load > 1)) {
                if (++t.over > 1 || t.load > 2.5) {
                    ((t.broken = !0), m.left--, this.broke.push(t));
                    return;
                }
            }
            else
                t.over = 0;
        }
        for (let g = 0; g < r.i.length; g++) {
            let m = r.i[g] * 3, d = (r.w[g] / r.w[0]) * 0.95;
            ((i[m] += a * d), (i[m + 1] += l * d), (i[m + 2] += h * d));
        }
    }
    _touch(t, e, i, n) {
        let { x: r, scrape: o, hit: a, sub: l, box: h, O: c } = this, f = t.a, u = t.e, p = t.i * 4, g = this.anyGround;
        for (let m = 0; m < this.no; m++) {
            let d = m * 11, v = c[d] - c[d + 3], x = c[d + 1] - c[d + 4], b = c[d + 2] - c[d + 5], y = c[d + 3] + v * e, w = c[d + 4] + x * e, S = c[d + 5] + b * e, M = c[d + 6], _ = c[d + 7], T = c[d + 8], E = c[d + 9] + 0.004, k = h[p] - y, z = h[p + 1] - w, D = h[p + 2] - S, R = k * M + z * _ + D * T, I = h[p + 3] * 1.4 + E + 0.1;
            k * k + z * z + D * D - R * R > I * I ||
                (__ctx.bE(r, a, o, f, u, y, w, S, M, _, T, E, c[d + 10], v, x, b, n, 1 / l, i ? __ctx.Je.scratch : 0) &&
                    ((t.press = 3), (g = !0)));
        }
        return (this.anyGround &&
            __ctx.wE(r, a, o, this.bi, this.plOn, this.pl, this.vl, this.wl, f, u, n ? __ctx.Je.snag : 0, 1 / 120 / l, i ? this.slide : 0),
            g);
    }
    _out(t) {
        let e = t.box, i = t.shift, n = t.a * 3, { t: r, O: o } = this, a = r[n], l = r[n + 1], h = r[n + 2];
        for (let c = 0; c < this.no; c++) {
            let f = c * 11, u = o[f + 6], p = o[f + 7], g = o[f + 8], m = e[0] + a + i[0] - o[f], d = e[1] + l + i[1] - o[f + 1], v = e[2] + h + i[2] - o[f + 2], x = m * u + d * p + v * g, b = m - x * u, y = d - x * p, w = v - x * g, S = Math.sqrt(b * b + y * y + w * w) + 1e-6, M = o[f + 9] + t.half * 1.1;
            if (S < M && x < o[f + 10] && x > -0.4) {
                t.press = 3;
                let _ = (M - S) / S;
                ((i[0] += b * _), (i[1] += y * _), (i[2] += w * _));
            }
        }
    }
    _ride(t, e) {
        if (!e || (!t.host && !t.moved))
            return;
        let { x: i, x0: n, t: r } = this, o = 0;
        t.shift && !t.ride && this.no && this._out(t);
        let a = t.shift ? t.shift[0] : 0, l = t.shift ? t.shift[1] : 0, h = t.shift ? t.shift[2] : 0;
        for (let c = t.a; c < t.e; c++) {
            let f = c * 3, u = 0, p = 0, g = 0;
            if (t.ride) {
                let d = t.ride[c - t.a];
                for (let v = 0; v < d.i.length; v++) {
                    let x = d.i[v] * 3, b = d.w[v];
                    ((u += (i[x] - n[x]) * b),
                        (p += (i[x + 1] - n[x + 1]) * b),
                        (g += (i[x + 2] - n[x + 2]) * b));
                }
            }
            else
                ((u = r[f] + a), (p = r[f + 1] + l), (g = r[f + 2] + h));
            let m = Math.abs(n[f] + u - i[f]) +
                Math.abs(n[f + 1] + p - i[f + 1]) +
                Math.abs(n[f + 2] + g - i[f + 2]);
            ((i[f] = n[f] + u),
                (i[f + 1] = n[f + 1] + p),
                (i[f + 2] = n[f + 2] + g),
                m > o && (o = m));
        }
        o > 1e-5 &&
            (t.version++,
                (t.crush = Math.max(t.crush, o)),
                t.kind === __ctx.Be.GLASS && (t.stress = this._warp(t)));
    }
    _warp(t) {
        let { x: e, x0: i } = this, n = t.e - t.a, r = t.box, o = 0, a = 0, l = 0, h = 0, c = 0, f = 0, u = 1e-6, p = 1e-6, g = 1e-6, m = 0, d = 0, v = 0;
        for (let E = t.a * 3; E < t.e * 3; E += 3)
            ((o += e[E] - i[E]),
                (a += e[E + 1] - i[E + 1]),
                (l += e[E + 2] - i[E + 2]));
        ((o /= n), (a /= n), (l /= n));
        for (let E = t.a * 3; E < t.e * 3; E += 3) {
            let k = i[E] - r[0], z = i[E + 1] - r[1], D = i[E + 2] - r[2], R = e[E] - i[E] - o, I = e[E + 1] - i[E + 1] - a, C = e[E + 2] - i[E + 2] - l;
            ((h += z * C - D * I),
                (c += D * R - k * C),
                (f += k * I - z * R),
                (u += z * z + D * D),
                (p += k * k + D * D),
                (g += k * k + z * z),
                (m -= k * z),
                (d -= k * D),
                (v -= z * D));
        }
        let x = p * g - v * v, b = d * v - m * g, y = m * v - d * p, w = 1 / (u * x + m * b + d * y), S = (x * h + b * c + y * f) * w, M = (b * h + (u * g - d * d) * c + (m * d - u * v) * f) * w, _ = (y * h + (m * d - u * v) * c + (u * p - m * m) * f) * w, T = 0;
        for (let E = t.a * 3; E < t.e * 3; E += 3) {
            let k = i[E] - r[0], z = i[E + 1] - r[1], D = i[E + 2] - r[2], R = e[E] - i[E] - o - M * D + _ * z, I = e[E + 1] - i[E + 1] - a - _ * k + S * D, C = e[E + 2] - i[E + 2] - l - S * z + M * k, A = R * R + I * I + C * C;
            A > T && (T = A);
        }
        return Math.sqrt(T) / t.rad;
    }
    turn(t) {
        let { q: e } = this, i = t.kind === __ctx.Be.SHEET || t.kind === __ctx.Be.GLASS;
        if ((i && this._normals(t.a, t.e), t.kind === __ctx.Be.SOLID)) {
            let n = t.a * 4;
            if (t.ride) {
                let r = t.ride[0].i[0] * 4;
                for (let o = 0; o < 4; o++)
                    e[n + o] = e[r + o];
            }
            return;
        }
        __ctx.RE(this.x, this.x0, e, this.ra, this.rn, this.nrm, this.nr, t.a, t.e, i);
    }
    reset(t) {
        let { x: e, x0: i, q: n, strain: r, scrape: o, lost: a, soil: l, c0: h, cr: c, fold: f, Lr: u, L0: p, ldead: g, } = this;
        for (let m = t.a; m < t.e; m++) {
            for (let d = m * 3; d < m * 3 + 3; d++)
                ((e[d] = i[d]), (this.off[d] = 0));
            ((n[m * 4] = n[m * 4 + 1] = n[m * 4 + 2] = 0),
                (n[m * 4 + 3] = 1),
                (r[m] = o[m] = a[m] = l[m] = f[m] = 0),
                (h[m] = c[m]));
        }
        for (let m = t.l0; m < t.l1; m++)
            ((u[m] = p[m]), (g[m] = 0));
        for (let m of t.mounts)
            ((m.broken = m.held = !1), (m.over = m.load = 0));
        for (let m = t.a; m < t.e; m++)
            this.rip[m] = this.rip0[m];
        (t.shift && t.shift.fill(0),
            (t.active = 0),
            (t.loose = !1),
            (t.crush = t.out = 0),
            __ctx.X0(e, t.a, t.e, this.box, t.i * 4),
            (t.torn = t.seen = 0),
            (t.stress = 0),
            t.version++,
            t.far && t.far.reset());
    }
    repair(t, e = []) {
        for (let i of this.parts) {
            let n = i.name;
            (!t ||
                (i.front && t.has(__ctx.Ii.FRONT)) ||
                (i.rear && t.has(__ctx.Ii.REAR)) ||
                (/_(L|RL)$/.test(n) &&
                    /^(door|mirror|glass_door)/.test(n) &&
                    t.has(__ctx.Ii.DOOR_L)) ||
                (/_(R|RR)$/.test(n) &&
                    /^(door|mirror|glass_door)/.test(n) &&
                    t.has(__ctx.Ii.DOOR_R)) ||
                (n === "cell" && t.has(__ctx.Ii.ROOF)) ||
                (i.kind === __ctx.Be.GLASS && e.includes("glass"))) &&
                this.reset(i);
        }
        ((this.fv = -1),
            this._targets(),
            this.tp.set(this.t),
            this._cores(),
            this._soft(this._settle),
            (this.broke.length = 0),
            (this.busy = !1),
            this.version++,
            (this.damaged = this.parts.some((i) => i.crush > 0.002)));
    }
    _soft(t) {
        for (let e = 0; e < 2; e++)
            for (let i of this.parts)
                (i.kind === __ctx.Be.FIELD || i.kind === __ctx.Be.SOFT) &&
                    !i.loose &&
                    !!i.ride == !!e &&
                    t.call(this, i);
    }
    pack(t) {
        let e = t.e - t.a, i = new Uint8Array(e * __ctx.rh), n = new DataView(i.buffer);
        for (let r = 0; r < e; r++) {
            let o = t.a + r, a = r * __ctx.rh;
            for (let l = 0; l < 3; l++)
                n.setInt16(a + l * 2, __ctx.Io(Math.round((this.x[o * 3 + l] - this.x0[o * 3 + l]) * 4e3), -32767, 32767), !0);
            ((i[a + 6] = Math.round(this.strain[o] * 255)),
                (i[a + 7] = Math.round(this.scrape[o] * 255)),
                (i[a + 8] = Math.round(this.lost[o] * 255)),
                (i[a + 9] = Math.round(this.soil[o] * 255)));
        }
        return i;
    }
    unpack(t, e) {
        let i = t.e - t.a, n = new DataView(e.buffer, e.byteOffset);
        if (e.length === i * __ctx.rh) {
            for (let r = 0; r < i; r++) {
                let o = t.a + r, a = r * __ctx.rh;
                for (let l = 0; l < 3; l++)
                    this.x[o * 3 + l] =
                        this.x0[o * 3 + l] + n.getInt16(a + l * 2, !0) / 4e3;
                ((this.strain[o] = e[a + 6] / 255),
                    (this.scrape[o] = e[a + 7] / 255),
                    (this.lost[o] = e[a + 8] / 255),
                    (this.soil[o] = e[a + 9] / 255));
            }
            (t.version++, this.version++);
        }
    }
    twin() {
        let t = Object.create(this), e = this.n;
        ((t.x = Float32Array.from(this.x0)),
            (t.nrm = Float32Array.from(this.n0)),
            (t.q = new Float32Array(e * 4)));
        for (let i = 0; i < e; i++)
            t.q[i * 4 + 3] = 1;
        return ((t.strain = new Float32Array(e)),
            (t.scrape = new Float32Array(e)),
            (t.lost = new Float32Array(e)),
            (t.soil = new Float32Array(e)),
            (t.parts = this.parts.map((i) => Object.assign(Object.create(i), { version: 0 }))),
            (t.damaged = !1),
            (t.version = 0),
            t);
    }
    blend(t, e, i, n) {
        let { x: r, x0: o, strain: a, scrape: l, lost: h, soil: c } = this, f = e && new DataView(e.buffer, e.byteOffset), u = i && new DataView(i.buffer, i.byteOffset), p = u ? 1 - n : 1;
        for (let g = t.a, m = 0; g < t.e; g++, m += __ctx.rh) {
            for (let d = 0; d < 3; d++)
                r[g * 3 + d] =
                    o[g * 3 + d] +
                        ((f ? f.getInt16(m + d * 2, !0) : 0) * p +
                            (u ? u.getInt16(m + d * 2, !0) * n : 0)) /
                            4e3;
            ((a[g] = ((e ? e[m + 6] : 0) * p + (i ? i[m + 6] * n : 0)) / 255),
                (l[g] = ((e ? e[m + 7] : 0) * p + (i ? i[m + 7] * n : 0)) / 255),
                (h[g] = ((e ? e[m + 8] : 0) * p + (i ? i[m + 8] * n : 0)) / 255),
                (c[g] = ((e ? e[m + 9] : 0) * p + (i ? i[m + 9] * n : 0)) / 255));
        }
        t.version++;
    }
    save() {
        let t = {};
        for (let e of this.parts)
            (e.crush > 0.002 || e.mounts.some((i) => i.broken)) &&
                (t[e.name] = [
                    CE(this.pack(e)),
                    e.mounts.reduce((i, n, r) => i + (n.broken ? 2 ** r : 0), 0),
                    Math.round((e.stress || 0) * 1e3),
                ]);
        return t;
    }
    load(t) {
        (this.repair(),
            this._soft((e) => {
                this._aim(e, 1);
                for (let i = e.a * 3; i < e.e * 3; i++)
                    this.x[i] = this.ti[i];
            }));
        for (let e in t) {
            let i = this.byName.get(e);
            if (i) {
                (this.unpack(i, IE(t[e][0])),
                    (i.stress = t[e][2] / 1e3),
                    (i.crush = 0.01),
                    i.mounts.forEach((n, r) => {
                        n.broken = !!(t[e][1] & (2 ** r));
                    }));
                for (let n = i.l0; n < i.l1; n++) {
                    let r = this._d(this.x, this.la[n], this.lb[n]);
                    r > (this.L0[n] + this.Ls[n] * i.tear * this.Lt[n]) * 1.05
                        ? ((this.ldead[n] = 1),
                            i.far && i.far.tear(n - i.l0),
                            (this.rip[this.la[n]] = this.rip[this.lb[n]] = 1))
                        : (this.Lr[n] = r);
                }
                (i.far && i.far.settle(this.x), this._normals(i.a, i.e));
                for (let n = i.a; n < i.e; n++)
                    ((this.c0[n] = this._bend(n)),
                        (this.fold[n] = this.strain[n] * 2));
            }
        }
        this._soft(this._settle);
        for (let e of this.parts)
            __ctx.X0(this.x, e.a, e.e, this.box, e.i * 4);
        ((this.damaged = !0), this.version++);
    }
}, CE = (s) => {
    let t = "";
    for (let e = 0; e < s.length; e += 4096)
        t += String.fromCharCode.apply(null, s.subarray(e, e + 4096));
    return btoa(t);
}, IE = (s) => Uint8Array.from(atob(s), (t) => t.charCodeAt(0));
var LE = [1.25, 1.35, 1.3, 0.8, 0.3, 1.4, 1, 1.3], $n = (s, t, e) => (s < t ? t : s > e ? e : s), zE = 9.81, j0 = 1.2, xi = (s) => new Float64Array(s), FE = 44, PE = 6, O2 = 300, DE = /^(bonnet|boot|fender|quarter|bumper|door|glass_(rear|windscreen))/, Ou = 48, un = 12, Y0 = 0.16, U2 = 0.96, B2 = 0.26, _l = /^(arm|strut|rod|shaft)_(FL|FR|RL|RR)$/, H2 = /^(quarter|cell|fuel_cell)/, NE = /^(battery|airbox|intercooler|fan|radiator)$/, OE = {
    plastic: 0.48,
    carbon: 0.42,
    rubber: 0.85,
    glass: 0.4,
    cast: 0.5,
    steel: 0.5,
    alu: 0.45,
}, UE = {
    plastic: 0.34,
    carbon: 0.3,
    rubber: 0.5,
    glass: 0.1,
    cast: 0.12,
    steel: 0.22,
    alu: 0.24,
}, Uu = (s, t, e) => {
    let i = t[0], n = t[1], r = t[2], o = t[3], a = e[0], l = e[1], h = e[2], c = e[3];
    return ((s[0] = o * a + i * c + n * h - r * l),
        (s[1] = o * l + n * c + r * a - i * h),
        (s[2] = o * h + r * c + i * l - n * a),
        (s[3] = o * c - i * a - n * l - r * h),
        s);
}, El = (s, t) => {
    let e = t[0], i = t[1], n = t[2], r = t[3];
    return ((s[0] = 1 - 2 * (i * i + n * n)),
        (s[1] = 2 * (e * i - r * n)),
        (s[2] = 2 * (e * n + r * i)),
        (s[3] = 2 * (e * i + r * n)),
        (s[4] = 1 - 2 * (e * e + n * n)),
        (s[5] = 2 * (i * n - r * e)),
        (s[6] = 2 * (e * n - r * i)),
        (s[7] = 2 * (i * n + r * e)),
        (s[8] = 1 - 2 * (e * e + i * i)),
        s);
}, BE = (s, t, e, i) => {
    let n = 0, r = 0;
    for (let a = 0; a < 4; a++)
        n += t[a] * e[a];
    let o = n < 0 ? -i : i;
    for (let a = 0; a < 4; a++)
        ((s[a] = t[a] * (1 - i) + e[a] * o), (r += s[a] * s[a]));
    r = 1 / Math.sqrt(r || 1);
    for (let a = 0; a < 4; a++)
        s[a] *= r;
    return s;
}, Bu = class {
    constructor(t, e, i, n, r = []) {
        let o = i.parts.length;
        ((this.v = t),
            (this.frame = e),
            (this.skin = i),
            (this.spec = n),
            (this.bodies = []),
            (this.of = new Array(o).fill(null)),
            (this.state = new Uint8Array(o)),
            (this.T = new Float32Array(o * 8)),
            (this.wheelT = new Float32Array(32)),
            (this.wheelOf = [null, null, null, null]),
            (this.off = new Uint8Array(4)),
            (this.om = xi(4)),
            (this.P = xi(3)),
            (this.R = xi(9)),
            (this.Q = xi(4)),
            (this.P0 = xi(3)),
            (this.R0 = xi(9)),
            (this.Q0 = xi(4)),
            (this.va = xi(3)),
            (this.cen = new Float32Array(o * 3)),
            (this.cenV = new Float32Array(o * 3)),
            (this.cenT = new Int32Array(o).fill(-9)),
            (this.glass = new Uint8Array(o)),
            (this.crack = new Float32Array(12)),
            (this.nCrack = 0),
            (this.seen = 0),
            (this.wait = !1),
            (this.quiet = !1),
            (this.any = !1),
            (this.t = 0),
            (this.dragT = 0),
            (this.view = {
                skin: i,
                T: this.T,
                state: this.state,
                wheel: e.wheel,
                wheelT: this.wheelT,
                crack: null,
                any: !1,
            }),
            (this.dn = xi(3)),
            (this.C = xi(432)),
            (this.nc = 0),
            (this.M = xi(9)),
            (this.J = xi(6)),
            (this.g = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0 }),
            (this.near = []),
            (this.nn = 0),
            (this._tree = (a) => {
                !(a.mass > 0) &&
                    !a.down &&
                    this.nn < 8 &&
                    (this.near[this.nn++] = a);
            }),
            (this.hitV = 0),
            (this.hitK = 0),
            (this.slip = 0),
            (this.hitO = null));
        {
            let a = n.cell || {
                min: [-0.8, 0.215, -0.86],
                max: [0.8, 1.39, 0.81],
            }, l = a.min, h = a.max;
            this.cage = Float64Array.from(a.planes
                ? a.planes.flat()
                : [
                    1,
                    0,
                    0,
                    h[0],
                    -1,
                    0,
                    0,
                    -l[0],
                    0,
                    1,
                    0,
                    h[1],
                    0,
                    -1,
                    0,
                    -l[1],
                    0,
                    0,
                    1,
                    h[2],
                    0,
                    0,
                    -1,
                    -l[2],
                ]);
        }
        ((this.top = new Float32Array(Ou * un)),
            (this.wide = new Float32Array(Ou * 2)),
            (this.kA = 0),
            (this.kB = -1),
            (this.deck = i.parts.filter((a) => (a.kind === __ctx.Be.SHEET || a.kind === __ctx.Be.GLASS) && DE.test(a.name))),
            (this.deckT = 0),
            (this.deckA = 9),
            (this.deckB = -9),
            (this.kick = 0),
            (this.panes = i.parts.filter((a) => a.kind === __ctx.Be.GLASS)),
            (this.lumps = i.parts.filter((a) => (a.kind === __ctx.Be.SOLID || a.kind === __ctx.Be.SOFT) &&
                a.mounts.length &&
                !_l.test(a.name) &&
                !a.lump &&
                !H2.test(a.name) &&
                !r.includes(a.name))),
            (this.without = r),
            (this.exhaust = i.byName.get("exhaust") || null),
            (this.exOff = []));
        for (let a = 0; a < o; a++)
            this.T[a * 8 + 3] = this.T[a * 8 + 7] = 1;
        for (let a = 0; a < 4; a++)
            this.wheelT[a * 8 + 7] = 1;
        (this._pose(), this._keep());
    }
    _pose() {
        let t = this.v, e = this.R, i = this.P;
        for (let n = 0; n < 4; n++)
            this.Q[n] = t.q[n];
        (El(e, this.Q),
            (i[0] = t.cg[0] - e[1] * t.cgY - e[2] * t.cgZ),
            (i[1] = t.cg[1] - e[4] * t.cgY - e[5] * t.cgZ),
            (i[2] = t.cg[2] - e[7] * t.cgY - e[8] * t.cgZ));
    }
    _keep() {
        (this.P0.set(this.P), this.R0.set(this.R), this.Q0.set(this.Q));
    }
    update(t) {
        let { v: e, skin: i, frame: n } = this, r = e.dmg.K;
        ((this.t += t),
            this._pose(),
            (this.P[0] - this.P0[0]) ** 2 +
                (this.P[1] - this.P0[1]) ** 2 +
                (this.P[2] - this.P0[2]) ** 2 >
                9 && this.moved());
        let a = Math.min(1, t / 0.025);
        for (let h = 0; h < 3; h++)
            this.va[h] += (e.v[h] - this.va[h]) * a;
        let l = this.bodies.length + this.nCrack;
        if (r.nLost)
            for (let h = 0; h < 4; h++)
                r.lost[h] && !this.off[h] && this._corner(h);
        ((i.busy || (n.awake && n.csum > 0)) &&
            (this._centres(t), this._solids(), this._panes()),
            (i.broke.length !== this.seen || this.wait) && this._judge());
        for (let h = 0; h < 4; h++)
            r.lost[h] || (this.om[h] = e.om[h]);
        if (this.bodies.length) {
            ((this.kick = 0), --this.deckT <= 0 && this._deck());
            for (let h of this.bodies)
                h.hidden || this._move(h, t);
            this._sounds(t);
        }
        (l !== this.bodies.length + this.nCrack
            ? (this._aero(), (l = 0))
            : this.flaps && this._flap(),
            this._keep());
    }
    _centres(t) {
        let { skin: e, cen: i, cenV: n } = this, r = e.x, o = this.v.tick;
        for (let a of e.parts) {
            if (a.loose ||
                a.kind !== __ctx.Be.SHEET ||
                a.active <= 0 ||
                a.name === "cell")
                continue;
            let l = 0, h = 0, c = 0;
            for (let p = a.a * 3; p < a.e * 3; p += 3)
                ((l += r[p]), (h += r[p + 1]), (c += r[p + 2]));
            let f = a.e - a.a, u = a.i * 3;
            ((l /= f),
                (h /= f),
                (c /= f),
                this.cenT[a.i] === o - 1
                    ? ((n[u] += ((l - i[u]) / t - n[u]) * 0.5),
                        (n[u + 1] += ((h - i[u + 1]) / t - n[u + 1]) * 0.5),
                        (n[u + 2] += ((c - i[u + 2]) / t - n[u + 2]) * 0.5))
                    : (n[u] = n[u + 1] = n[u + 2] = 0),
                (i[u] = l),
                (i[u + 1] = h),
                (i[u + 2] = c),
                (this.cenT[a.i] = o));
        }
    }
    _solids() {
        let { skin: t, frame: e } = this, i = t.gm, n = t.byName.get("bonnet"), r = !n || n.loose || e.zoneCrush[0] > 0.45;
        for (let a of this.lumps) {
            if (a.loose || (NE.test(a.name) && !r))
                continue;
            let l = 0, h = null, c = 0;
            for (let m of a.mounts)
                m.broken || l++;
            if (!l)
                continue;
            let f = a.kind === __ctx.Be.SOFT, u = /^(mirror|lamp)/.test(a.name), p = u ? this._struck(a) : 0, g = a.shift
                ? Math.hypot(a.shift[0], a.shift[1], a.shift[2]) / 0.14
                : 0;
            if (f) {
                let m = 0;
                for (let d = a.a; d < a.e; d++)
                    m += t.strain[d];
                g = a.out / 0.14 + (u ? (m / (a.e - a.a)) * 0.9 : 0);
            }
            for (let m of a.mounts) {
                if (m.broken)
                    continue;
                if (m.to.loose) {
                    m.held || ((m.broken = !0), (this.wait = !0));
                    continue;
                }
                let d = 0, v = 0;
                for (let b = 0; b < m.on.i.length; b++)
                    ((d += t.strain[m.on.i[b]] * m.on.w[b]),
                        (v += t.lost[m.on.i[b]] * m.on.w[b]));
                let x = (((a.heft * a.mounts.length) / l) * i) / m.strength +
                    (u ? Math.max(0, d - 0.25) * 1.1 : d * 0.35) +
                    g +
                    v +
                    p;
                ((m.load = x), x > c && ((c = x), (h = m)));
            }
            c > 1 && h && ++h.over > 1 && ((h.broken = !0), (this.wait = !0));
        }
        let o = this.exhaust;
        if (o && !o.loose && o.kind === __ctx.Be.FIELD) {
            let a = this._hangers(o), l = 0, h = !1;
            for (let c = 0; c < a.length; c++) {
                if (this.exOff[c]) {
                    l++;
                    continue;
                }
                let f = a[c], u = this._nearest(o, f.p) * 3, p = Math.hypot(t.x[u] - t.x0[u], t.x[u + 1] - t.x0[u + 1], t.x[u + 2] - t.x0[u + 2]);
                (f.flange
                    ? f.to.loose || p > 0.45
                    : p / 0.1 + (i * (o.spec.mass || 16)) / 4 / 1e3 / f.strength >
                        1) && ((this.exOff[c] = !0), l++, (h = !0));
            }
            l && h && this._pipe(a);
        }
    }
    _nearest(t, e) {
        let i = this.skin.x0, n = t.a, r = 1e9;
        for (let o = t.a; o < t.e; o++) {
            let a = (i[o * 3] - e[0]) ** 2 +
                (i[o * 3 + 1] - e[1]) ** 2 +
                (i[o * 3 + 2] - e[2]) ** 2;
            a < r && ((r = a), (n = o));
        }
        return n;
    }
    _struck(t) {
        let e = this.skin, i = t.a * 3, n = t.kind === __ctx.Be.SOFT;
        if (n && !(t.press > 0))
            return 0;
        let r = t.half || 0.06, o = this.v.w, a = (Math.hypot(this.va[0], this.va[1], this.va[2]) +
            0.8 * Math.hypot(o[0], o[1], o[2])) /
            3.6;
        if (n)
            return a;
        for (let l = 0; l < e.no; l++) {
            let h = e.O, c = l * 11, f = e.x[i] - h[c], u = e.x[i + 1] - h[c + 1], p = e.x[i + 2] - h[c + 2], g = f * h[c + 6] + u * h[c + 7] + p * h[c + 8];
            if (Math.sqrt(Math.max(0, f * f + u * u + p * p - g * g)) <
                h[c + 9] + r &&
                g < h[c + 10] &&
                g > -0.4)
                return a;
        }
        if (e.anyGround)
            for (let l = 0; l < this.frame.n; l++) {
                if (!e.plOn[l])
                    continue;
                let h = l * 4;
                if (e.pl[h + 3] -
                    e.x[i] * e.pl[h] -
                    e.x[i + 1] * e.pl[h + 1] -
                    e.x[i + 2] * e.pl[h + 2] >
                    -r * 0.6)
                    return a;
                break;
            }
        return 0;
    }
    _hangers(t) {
        if (this.exM)
            return this.exM;
        let { skin: e } = this, i = e.byName.get("cell"), n = t.a;
        for (let o = t.a; o < t.e; o++)
            e.x0[o * 3 + 2] > e.x0[n * 3 + 2] && (n = o);
        let r = (t.spec.mounts || []).map((o) => ({
            p: o.p,
            kind: o.kind,
            strength: o.strength,
            to: i,
            flange: !1,
        }));
        return (r.push({
            p: [e.x0[n * 3], e.x0[n * 3 + 1], e.x0[n * 3 + 2]],
            kind: "bolt",
            strength: 9,
            to: e.byName.get("engine") || i,
            flange: !0,
        }),
            (this.exM = r));
    }
    _pipe(t) {
        let e = t.filter((r, o) => !this.exOff[o]), i = this.exhaust;
        if (e.length > 1)
            return;
        let n = e[0];
        this._release([i], n
            ? [
                {
                    part: i,
                    to: n.to,
                    kind: n.kind,
                    strength: n.strength,
                    p: n.p,
                    own: this.skin.near(i, n.p, 2),
                    broken: !1,
                    ex: t.indexOf(n),
                },
            ]
            : []);
    }
    _panes() {
        let { skin: t } = this;
        for (let e of this.panes) {
            let i = e.i, n = e.name === "glass_windscreen";
            if (this.glass[i] > 1)
                continue;
            let r = (e.stress || 0) + Math.max(0, t.g - (n ? 220 : 500)) * 5e-5, o = n ? 0.011 : 0.02 * (0.8 + 0.6 * ((i * 0.618) % 1)), a = this._pressed(e);
            if (n) {
                if (r < o * (1 + this.nCrack * 1.6) && !(a && this.nCrack < 1))
                    continue;
                if (this.nCrack < 3) {
                    let l = this._worst(e, a), h = this.nCrack * 4, c = !1;
                    for (let f = 0; f < this.nCrack; f++)
                        Math.hypot(this.crack[f * 4] - l[0], this.crack[f * 4 + 1] - l[1], this.crack[f * 4 + 2] - l[2]) < 0.3 &&
                            ((c = !0),
                                (this.crack[f * 4 + 3] = Math.min(1.5, this.crack[f * 4 + 3] + 0.25)));
                    (!c || !this.nCrack
                        ? ((this.crack[h] = l[0]),
                            (this.crack[h + 1] = l[1]),
                            (this.crack[h + 2] = l[2]),
                            (this.crack[h + 3] = $n(0.35 + r * 22, 0.4, 1.5)))
                        : (this.crack[h + 3] = 0),
                        this.nCrack++,
                        (this.view.crack = this.crack),
                        (this.glass[i] = 1),
                        this._pane(e, "crazed"));
                }
                this.T[i * 8 + 3] = Math.max(this.T[i * 8 + 3], 1 + $n((r - o) / 0.05, 0.1, 1));
            }
            else
                (r > o || a) && this._burst(e);
        }
    }
    _pressed(t) {
        let e = this.skin;
        for (let i = 0; i < e.no; i++) {
            let n = e.O, r = i * 11, o = n[r + 6], a = n[r + 7], l = n[r + 8], h = n[r + 9] + 0.03;
            for (let c = t.a * 3; c < t.e * 3; c += 3) {
                let f = e.x[c] - n[r], u = e.x[c + 1] - n[r + 1], p = e.x[c + 2] - n[r + 2], g = f * o + u * a + p * l;
                if (g < n[r + 10] &&
                    g > -0.4 &&
                    f * f + u * u + p * p - g * g < h * h)
                    return c / 3;
            }
        }
        return 0;
    }
    _worst(t, e) {
        let i = this.skin, n = i.x0, r = -1, o = -1;
        if (e)
            return [n[e * 3], n[e * 3 + 1], n[e * 3 + 2]];
        for (let l = t.l0; l < t.l1; l++) {
            let h = Math.abs(i._d(i.x, i.la[l], i.lb[l]) - i.L0[l]) / i.Ls[l];
            h > o && ((o = h), (r = l));
        }
        let a = (r < 0 ? t.a : i.la[r]) * 3;
        return [n[a], n[a + 1], n[a + 2]];
    }
    _burst(t) {
        ((this.glass[t.i] = 2),
            (this.T[t.i * 8 + 3] = 0),
            (this.nCrack += 0),
            (this.any = this.view.any = !0),
            this._pane(t, "shattered"));
    }
    _pane(t, e) {
        if (((this.any = this.view.any = !0), this.quiet))
            return;
        let i = t.spec.box, n = i
            ? [
                i.max[0] - i.min[0],
                i.max[1] - i.min[1],
                i.max[2] - i.min[2],
            ].sort((o, a) => a - o)
            : [0.8, 0.4], r = this._where(t);
        this.v._ev("glass", $n((n[0] * n[1]) / 1.2, 0.2, 1), r[0], r[1], r[2], 0, 1, 0, { name: t.name, kind: e, area: Math.round(n[0] * n[1] * 80) / 100 });
    }
    _where(t) {
        let e = this.of[t.i], i = this.R, n = this.P, r = this.skin.x;
        if (e)
            return [e.X[0], e.X[1], e.X[2]];
        let o = 0, a = 0, l = 0;
        for (let c = t.a * 3; c < t.e * 3; c += 3)
            ((o += r[c]), (a += r[c + 1]), (l += r[c + 2]));
        let h = t.e - t.a;
        return ((o /= h),
            (a /= h),
            (l /= h),
            [
                n[0] + i[0] * o + i[1] * a + i[2] * l,
                n[1] + i[3] * o + i[4] * a + i[5] * l,
                n[2] + i[6] * o + i[7] * a + i[8] * l,
            ]);
    }
    _judge() {
        let { skin: t } = this;
        ((this.seen = t.broke.length), (this.wait = !1));
        let e = this.frame.awake && this.frame.csum > 0;
        for (let i of t.parts) {
            if (i.loose ||
                i.kind === __ctx.Be.FIELD ||
                H2.test(i.name) ||
                _l.test(i.name) ||
                i.lump ||
                !i.mounts.length ||
                this.without.includes(i.name) ||
                !i.mounts.some((a) => a.broken || a.to.loose))
                continue;
            let n = [i];
            for (let a = !0; a;) {
                a = !1;
                for (let l of t.parts) {
                    if (l.loose ||
                        l.kind === __ctx.Be.FIELD ||
                        l.name === "cell" ||
                        n.includes(l) ||
                        !l.mounts.length)
                        continue;
                    let h = 0, c = !0;
                    for (let f of l.mounts)
                        f.broken || (h++, n.includes(f.to) || (c = !1));
                    h && c && (n.push(l), (a = !0));
                }
            }
            let r = [];
            for (let a of t.parts) {
                let l = n.includes(a);
                if (!(a.loose && !l)) {
                    for (let h of a.mounts)
                        if (!(h.broken || l === n.includes(h.to))) {
                            if (l && h.to.loose) {
                                h.held || (h.broken = !0);
                                continue;
                            }
                            r.push(h);
                        }
                }
            }
            let o = this._holds(r);
            if (o) {
                if (e && n.some((a) => a.press > 0)) {
                    this.wait = !0;
                    continue;
                }
                this._release(n, o);
            }
        }
    }
    _holds(t) {
        if (!t.length)
            return [];
        let e = t[0], i = e, n = 0, r = (o, a) => Math.hypot(o.p[0] - a.p[0], o.p[1] - a.p[1], o.p[2] - a.p[2]);
        for (let o of t)
            for (let a of t) {
                let l = r(o, a);
                l > n && ((n = l), (e = o), (i = a));
            }
        if (n < 0.12)
            return [{ ...e, all: t }];
        for (let o of t) {
            let a = (i.p[0] - e.p[0]) / n, l = (i.p[1] - e.p[1]) / n, h = (i.p[2] - e.p[2]) / n, c = o.p[0] - e.p[0], f = o.p[1] - e.p[1], u = o.p[2] - e.p[2], p = c * a + f * l + u * h;
            if (Math.hypot(c - p * a, f - p * l, u - p * h) > 0.08)
                return null;
        }
        return [
            { ...e, all: t.filter((o) => r(o, e) <= r(o, i)) },
            { ...i, all: t.filter((o) => r(o, e) > r(o, i)) },
        ];
    }
    _release(t, e, i) {
        let { skin: n, R: r, P: o, v: a } = this, l = n.x, h = n.x0, c = t[0], f = 0, u = 0, p = 0, g = 0, m = [];
        for (let R of t)
            n.bits(R, !e.length);
        for (let R of t) {
            let I = Math.max(0.3, R.spec.mass || 1), C = R.spec.box, A = 0, L = 0, O = 0, N = R.e - R.a, H = 0;
            if (N > 1) {
                for (let q = R.a; q < R.e; q++)
                    n.lost[q] > 0.5 ||
                        ((A += l[q * 3]),
                            (L += l[q * 3 + 1]),
                            (O += l[q * 3 + 2]),
                            H++);
                ((N = H || 1), (A /= N), (L /= N), (O /= N));
            }
            else {
                let q = R.a * 3;
                ((A = (C ? (C.min[0] + C.max[0]) / 2 : R.box[0]) + l[q] - h[q]),
                    (L =
                        (C ? (C.min[1] + C.max[1]) / 2 : R.box[1]) +
                            l[q + 1] -
                            h[q + 1]),
                    (O =
                        (C ? (C.min[2] + C.max[2]) / 2 : R.box[2]) +
                            l[q + 2] -
                            h[q + 2]));
            }
            (m.push([I, A, L, O]),
                (f += I),
                (u += A * I),
                (p += L * I),
                (g += O * I));
        }
        ((u /= f), (p /= f), (g /= f));
        let d = 0, v = 0, x = 0, b = [];
        t.forEach((R, I) => {
            let [C, A, L, O] = m[I];
            if (R.e - R.a > 1) {
                let N = R.e - R.a, H = C / N;
                for (let q = R.a; q < R.e; q++) {
                    if (n.lost[q] > 0.5)
                        continue;
                    let K = l[q * 3] - u, W = l[q * 3 + 1] - p, Y = l[q * 3 + 2] - g;
                    ((d += H * (W * W + Y * Y)),
                        (v += H * (K * K + Y * Y)),
                        (x += H * (K * K + W * W)),
                        b.push(K, W, Y));
                }
            }
            else {
                let N = R.spec.box || {
                    min: [-0.05, -0.05, -0.05],
                    max: [0.05, 0.05, 0.05],
                }, H = N.max[0] - N.min[0], q = N.max[1] - N.min[1], K = N.max[2] - N.min[2], W = A - u, Y = L - p, j = O - g;
                ((d += C * ((q * q + K * K) / 12 + Y * Y + j * j)),
                    (v += C * ((H * H + K * K) / 12 + W * W + j * j)),
                    (x += C * ((H * H + q * q) / 12 + W * W + Y * Y)));
                for (let Z = 0; Z < 8; Z++)
                    b.push(W + (Z & 1 ? 0.5 : -0.5) * H, Y + (Z & 2 ? 0.5 : -0.5) * q, j + (Z & 4 ? 0.5 : -0.5) * K);
            }
        });
        let y = HE(b, t.length > 1 || c.kind === __ctx.Be.SHEET ? 20 : 8), w = c.i * 3, S = this._body(f, [u, p, g], [d + f * 6e-4, v + f * 6e-4, x + f * 6e-4], y);
        if (((S.list = t),
            (S.name = c.name),
            (S.sheet = c.spec.sheet || "steel"),
            (S.mu = OE[S.sheet] || 0.5),
            (S.e = UE[S.sheet] || 0.2),
            (S.state = e.length ? 1 : 2),
            c.kind === __ctx.Be.SHEET || c.kind === __ctx.Be.GLASS)) {
            let R = 0, I = 0, C = 0, A = 0;
            for (let H = c.a; H < c.e; H++)
                ((R += n.nrm[H * 3]),
                    (I += n.nrm[H * 3 + 1]),
                    (C += n.nrm[H * 3 + 2]));
            let L = c.e - c.a, O = Math.hypot(R, I, C) || 1, N = c.spec.box;
            if (N) {
                let H = N.max[0] - N.min[0], q = N.max[1] - N.min[1], K = N.max[2] - N.min[2];
                A =
                    (Math.abs(R) * q * K +
                        Math.abs(I) * H * K +
                        Math.abs(C) * H * q) /
                        O;
            }
            ((S.n = [R / O, I / O, C / O]),
                (S.A = A * $n(0.25 + O / L, 0.3, 1)),
                (S.L = Math.sqrt(A)));
        }
        let M = S.X, _ = S.V, T = a.w, E = M[0] - a.cg[0], k = M[1] - a.cg[1], z = M[2] - a.cg[2];
        if (i)
            _.set(i);
        else {
            let R = c.kind === __ctx.Be.SOLID || c.kind === __ctx.Be.SOFT || c.lump, I = R ? this.va : a.v;
            if (((_[0] = I[0] + T[1] * z - T[2] * k),
                (_[1] = I[1] + T[2] * E - T[0] * z),
                (_[2] = I[2] + T[0] * k - T[1] * E),
                this.cenT[c.i] >= a.tick - 2)) {
                let C = this.cenV[w], A = this.cenV[w + 1], L = this.cenV[w + 2], O = Math.hypot(C, A, L), N = O > 6 ? 6 / O : 1;
                ((C *= N),
                    (A *= N),
                    (L *= N),
                    (_[0] += r[0] * C + r[1] * A + r[2] * L),
                    (_[1] += r[3] * C + r[4] * A + r[5] * L),
                    (_[2] += r[6] * C + r[7] * A + r[8] * L));
            }
        }
        for (let R = 0; R < 3; R++)
            S.W[R] = T[R];
        for (let R of e) {
            let I = 0, C = 0, A = 0;
            for (let q = 0; q < R.own.i.length; q++) {
                let K = R.own.i[q] * 3, W = R.own.w[q];
                ((I += (l[K] - h[K]) * W),
                    (C += (l[K + 1] - h[K + 1]) * W),
                    (A += (l[K + 2] - h[K + 2]) * W));
            }
            let L = t.includes(R.part), O = L ? 1 : 0, N = [R.p[0] + I * O, R.p[1] + C * O, R.p[2] + A * O], H = R.all || [R];
            S.joints.push({
                to: L ? R.to : R.part,
                all: H,
                ex: R.ex ?? -1,
                a: N,
                r: [N[0] - u, N[1] - p, N[2] - g],
                S: H.reduce((q, K) => q + K.strength, 0) * 1e3 * 0.7,
                J: xi(3),
                K: xi(6),
                e: xi(3),
                w: xi(3),
                av: xi(3),
                over: 0,
            });
        }
        let D = c.spec.hinge;
        if (D &&
            S.joints.length &&
            e.every((R) => (R.all || [R]).every((I) => I.kind === "hinge"))) {
            let R = D.axisSign || 1, I = [D.b[0] - D.a[0], D.b[1] - D.a[1], D.b[2] - D.a[2]], C = Math.hypot(...I) / R;
            if (((S.hinge = {
                ax: I.map((A) => A / C),
                lo: 0,
                hi: ((D.open[1] || 80) * Math.PI) / 180,
                ang: 0,
            }),
                S.joints.length > 1))
                for (let A = 0; A < 3; A++) {
                    let L = S.joints[1].a[A] - S.joints[0].a[A];
                    ((S.hinge.dir = S.hinge.dir || [0, 0, 0]), (S.hinge.dir[A] = L));
                }
            if (S.hinge.dir) {
                let A = S.hinge.dir, L = Math.hypot(...A), O = A[0] * S.hinge.ax[0] +
                    A[1] * S.hinge.ax[1] +
                    A[2] * S.hinge.ax[2] <
                    0
                    ? -L
                    : L;
                S.hinge.ax = A.map((N) => N / O);
            }
        }
        for (let R of t)
            ((R.loose = !0),
                (R.active = 0),
                (this.of[R.i] = S),
                (this.state[R.i] = S.state));
        for (let R of n.parts)
            for (let I of R.mounts)
                !I.broken &&
                    t.includes(R) !== t.includes(I.to) &&
                    !S.joints.some((C) => C.all.includes(I)) &&
                    (I.broken = !0);
        for (let R of S.joints)
            for (let I of R.all)
                I.held = !0;
        if (!e.length)
            for (let R of t)
                for (let I of R.mounts)
                    t.includes(I.to) || (I.broken = !0);
        return (this._deck(),
            (S.clear = !_l.test(c.name) || !this._inside(S)),
            this.bodies.push(S),
            (this.any = this.view.any = !0),
            (this.wait = !0),
            this._tell(S),
            this._limit(),
            S);
    }
    _body(t, e, i, n) {
        let { P: r, R: o, Q: a } = this, l = {
            name: "",
            list: [],
            wheel: -1,
            m: t,
            c0: e,
            I: xi(3),
            iI: xi(3),
            X: xi(3),
            Q: xi(4),
            V: xi(3),
            W: xi(3),
            X0: xi(3),
            Q0: xi(4),
            W0: xi(6),
            pts: Float32Array.from(n),
            out: new Uint8Array(n.length / 3),
            rad: 0,
            joints: [],
            hinge: null,
            state: 2,
            n: null,
            A: 0,
            L: 0.3,
            mu: 0.5,
            e: 0.2,
            sheet: "steel",
            wear: 0,
            still: 0,
            asleep: !1,
            hidden: !1,
            clear: !0,
            on: 0,
            clankT: 0,
            rattleT: 0,
            hit: 0,
            hitO: null,
            surf: 0,
            slip: 0,
            slam: 0,
            born: this.t,
        };
        for (let h = 0; h < 3; h++)
            ((l.I[h] = i[h]),
                (l.iI[h] = 1 / i[h]),
                (l.X[h] = l.X0[h] =
                    r[h] +
                        o[h * 3] * e[0] +
                        o[h * 3 + 1] * e[1] +
                        o[h * 3 + 2] * e[2]));
        (l.Q.set(a), l.Q0.set(a));
        for (let h = 0; h < n.length; h += 3)
            l.rad = Math.max(l.rad, Math.hypot(n[h], n[h + 1], n[h + 2]));
        return l;
    }
    _tell(t) {
        this.quiet ||
            t.wheel >= 0 ||
            this.v._ev("part", $n(t.m / 20, 0.15, 1), t.X[0], t.X[1], t.X[2], 0, 1, 0, {
                name: t.name,
                state: t.state,
                mass: Math.round(t.m * 10) / 10,
                size: Math.round(t.rad * 200) / 100,
                sheet: t.sheet,
            });
    }
    _limit() {
        if (this.bodies.length <= FE)
            return;
        let t = -1, e = 1e9;
        if ((this.bodies.forEach((i, n) => {
            if (i.state < 2)
                return;
            let r = i.m + (i.asleep ? 0 : 100);
            r < e && ((e = r), (t = n));
        }),
            t >= 0)) {
            let i = this.bodies[t];
            for (let n of i.list)
                this.T[n.i * 8 + 3] = 0;
            ((i.hidden = !0),
                i.wheel >= 0 && (this.wheelOf[i.wheel] = null),
                this.bodies.splice(t, 1));
            for (let n of i.list)
                this.of[n.i] = null;
        }
    }
    _corner(t) {
        let { v: e, frame: i, skin: n, spec: r } = this, o = __ctx.yn[t], a = e.car.wheel.radius, l = (e.car.wheel.width || 0.22) / 2, h = r.susp && r.susp[o] && r.susp[o].hub, c = i.wheel[t];
        if (((this.off[t] = 1), this.quiet))
            return;
        let f = r.parts["wheel_" + o], u = f && f.box, p = u
            ? [
                (u.min[0] + u.max[0]) / 2,
                (u.min[1] + u.max[1]) / 2,
                (u.min[2] + u.max[2]) / 2,
            ]
            : h
                ? h.slice()
                : [c.x, a, c.z], g = [];
        for (let E = 0; E < 12; E++)
            g.push(E & 1 ? l : -l, Math.cos(E * 0.5236) * a, Math.sin(E * 0.5236) * a);
        let m = 30, d = this._body(m, p, [0.62 * m * a * a, 0.36 * m * a * a, 0.36 * m * a * a], g), v = d.X;
        ((v[0] = d.X0[0] = e.cg[0] + e.rx[t]),
            (v[1] = d.X0[1] = e.cg[1] + e.ry[t]),
            (v[2] = d.X0[2] = e.cg[2] + e.rz[t]),
            (d.wheel = t),
            (d.name = "wheel_" + o),
            (d.sheet = "rubber"),
            (d.mu = 0.75),
            (d.e = 0.55),
            (d.r = a),
            (d.hw = l),
            (d.state = 2),
            (d.clear = !0));
        let x = e.w, b = this.R, y = this.om[t];
        for (let E = 0; E < 3; E++)
            d.V[E] = this.va[E] * 0.5 + e.v[E] * 0.5;
        ((d.V[0] += x[1] * e.rz[t] - x[2] * e.ry[t]),
            (d.V[1] += x[2] * e.rx[t] - x[0] * e.rz[t]),
            (d.V[2] += x[0] * e.ry[t] - x[1] * e.rx[t]));
        for (let E = 0; E < 3; E++)
            d.W[E] = x[E] + b[E * 3] * y;
        let w = c.dx * (t & 1 ? -1 : 1), S = $n(1 - w * 4, 0, 1) * (t & 1 ? -1 : 1);
        ((d.V[0] += b[0] * S),
            (d.V[1] += b[3] * S),
            (d.V[2] += b[6] * S),
            this.bodies.push(d),
            (this.wheelOf[t] = d),
            (this.any = this.view.any = !0));
        let M = ["arm", "strut", "rod", "shaft"]
            .map((E) => n.byName.get(E + "_" + o))
            .filter(Boolean), _ = -1, T = null;
        for (let E of M) {
            let k = E.name.split("_")[0], z = k === "shaft" ? 0.55 : c[k] || 0;
            z > _ && ((_ = z), (T = E));
        }
        for (let E of M) {
            if (E.loose)
                continue;
            let k = (E.spec.mounts || []).filter((z) => !/^(brake|wheel)/.test(z.to));
            if (E === T || !k.length)
                this._release([E], []);
            else {
                let z = k.map((D) => ({
                    part: E,
                    to: n.byName.get(D.to) || n.byName.get("cell"),
                    kind: D.kind,
                    strength: D.strength,
                    p: D.p,
                    own: { i: [E.a], w: [1] },
                    broken: !1,
                }));
                this._release([E], this._holds(z) || z.slice(0, 1));
            }
        }
    }
    shed(t) {
        let e = (t.solids || [])
            .map((i) => this.skin.byName.get(i))
            .filter((i) => i && !i.loose);
        for (let i of e)
            for (let n of i.mounts)
                e.includes(n.to) || (n.broken = !0);
        for (let i of e)
            if (!i.loose) {
                let n = [i];
                for (let r of this.skin.parts)
                    !r.loose &&
                        r !== i &&
                        (r.kind === __ctx.Be.SOLID || r.kind === __ctx.Be.SOFT) &&
                        r.mounts.length &&
                        !_l.test(r.name) &&
                        r.mounts.every((o) => o.broken || o.to === i) &&
                        r.mounts.some((o) => !o.broken) &&
                        n.push(r);
                this._release(n, [], t.v);
            }
        this.wait = !0;
    }
    _move(t, e) {
        let { v: i, P: n, R: r, P0: o, R0: a } = this, l = t.X, h = t.V, c = t.W, f = t.state === 1, u = i.cg[0] - l[0], p = i.cg[1] - l[1], g = i.cg[2] - l[2], m = u * u + p * p + g * g;
        if (!f && m > O2 * O2) {
            t.hidden = !0;
            return;
        }
        if (t.asleep) {
            let E = i.speed > 0.15 ||
                Math.abs(i.w[0]) + Math.abs(i.w[1]) + Math.abs(i.w[2]) > 0.1;
            if (f ? !E : !(E && m < (3 + t.rad) ** 2)) {
                (t.X0.set(l), t.Q0.set(t.Q));
                return;
            }
            ((t.asleep = !1), (t.still = 0));
        }
        (t.X0.set(l),
            t.Q0.set(t.Q),
            (t.slam = 0),
            (t.hit = 0),
            (t.hitO = null),
            (t.slip = 0),
            (t.on = 0),
            (t.rattle = 0));
        let d = Math.sqrt(h[0] * h[0] + h[1] * h[1] + h[2] * h[2]), v = f || t.wheel >= 0 ? 4 : 2, x = e / v, b = this.g;
        i.stage.ground(l[0], l[2], b);
        let y = (l[1] - b.h) * b.ny < t.rad + 0.08 + d * e * 1.2, w = !t.hinge && m < (4 + t.rad) ** 2;
        ((this.nn = 0),
            d > 0.5 &&
                i.stage.solids &&
                i.stage.solids(l[0], l[2], t.rad + d * e + 0.6, this._tree));
        for (let E of t.joints) {
            let k = E.a;
            for (let z = 0; z < 3; z++) {
                let D = z * 3, R = o[z] + a[D] * k[0] + a[D + 1] * k[1] + a[D + 2] * k[2], I = n[z] + r[D] * k[0] + r[D + 1] * k[1] + r[D + 2] * k[2];
                ((E.w[z] = R), (E.av[z] = (I - R) / e), (E.J[z] = 0));
            }
        }
        for (let E = 1; E <= v; E++)
            ((h[1] -= zE * x),
                t.A > 0 && this._air(t, x),
                t.wheel >= 0 && this._gyro(t, x),
                El(this.M, t.Q),
                this._inertia(t),
                this._contacts(t, y, w),
                this._solve(t, x, E, v),
                this._advance(t, x));
        f && this._strain(t, e);
        let S = t.wheel >= 0 ? 150 : 40, M = Math.sqrt(c[0] * c[0] + c[1] * c[1] + c[2] * c[2]), _ = Math.sqrt(h[0] * h[0] + h[1] * h[1] + h[2] * h[2]);
        if (M > S)
            for (let E = 0; E < 3; E++)
                c[E] *= S / M;
        if (_ > 80)
            for (let E = 0; E < 3; E++)
                h[E] *= 80 / _;
        if (!(_ < 1e6 && M < 1e6)) {
            t.hidden = !0;
            return;
        }
        if (t.on && !f) {
            let E = Math.exp(-e * (t.wheel >= 0 ? 0.12 : 0.8));
            ((c[0] *= E), (c[1] *= E), (c[2] *= E));
        }
        (f
            ? i.speed < 0.1 && _ < 0.12 && M < 0.25
            : t.on && _ < 0.09 && M < 0.22)
            ? (t.still += e) > 0.35 && ((t.asleep = !0), h.fill(0), c.fill(0))
            : (t.still = 0);
    }
    _inertia(t) {
        let e = this.M, i = this.J, n = t.iI[0], r = t.iI[1], o = t.iI[2];
        ((i[0] = e[0] * e[0] * n + e[1] * e[1] * r + e[2] * e[2] * o),
            (i[1] = e[3] * e[3] * n + e[4] * e[4] * r + e[5] * e[5] * o),
            (i[2] = e[6] * e[6] * n + e[7] * e[7] * r + e[8] * e[8] * o),
            (i[3] = e[0] * e[3] * n + e[1] * e[4] * r + e[2] * e[5] * o),
            (i[4] = e[0] * e[6] * n + e[1] * e[7] * r + e[2] * e[8] * o),
            (i[5] = e[3] * e[6] * n + e[4] * e[7] * r + e[5] * e[8] * o));
    }
    _push(t, e, i, n, r, o, a) {
        let l = this.J, h = t.V, c = t.W, f = 1 / t.m, u = i * a - n * o, p = n * r - e * a, g = e * o - i * r;
        ((h[0] += r * f),
            (h[1] += o * f),
            (h[2] += a * f),
            (c[0] += l[0] * u + l[3] * p + l[4] * g),
            (c[1] += l[3] * u + l[1] * p + l[5] * g),
            (c[2] += l[4] * u + l[5] * p + l[2] * g));
    }
    _eff(t, e, i, n, r, o, a) {
        let l = this.J, h = i * a - n * o, c = n * r - e * a, f = e * o - i * r;
        return (1 / t.m +
            h * (l[0] * h + l[3] * c + l[4] * f) +
            c * (l[3] * h + l[1] * c + l[5] * f) +
            f * (l[4] * h + l[5] * c + l[2] * f));
    }
    _gyro(t, e) {
        let i = El(this.M, t.Q), n = t.I, r = t.W, o = i[0] * r[0] + i[3] * r[1] + i[6] * r[2], a = i[1] * r[0] + i[4] * r[1] + i[7] * r[2], l = i[2] * r[0] + i[5] * r[1] + i[8] * r[2], h = ((e * (n[0] - n[1])) / n[1]) * o, c = 1 / (1 + h * h), f = (a - h * l) * c, u = (l + h * a) * c;
        ((r[0] = i[0] * o + i[1] * f + i[2] * u),
            (r[1] = i[3] * o + i[4] * f + i[5] * u),
            (r[2] = i[6] * o + i[7] * f + i[8] * u));
    }
    _air(t, e) {
        let i = El(this.M, t.Q), n = t.V, r = t.W, o = t.n, a = i[0] * o[0] + i[1] * o[1] + i[2] * o[2], l = i[3] * o[0] + i[4] * o[1] + i[5] * o[2], h = i[6] * o[0] + i[7] * o[1] + i[8] * o[2], c = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
        if (c < 2)
            return;
        let f = n[0] * a + n[1] * l + n[2] * h, u = -0.5 * j0 * 1.6 * t.A * c * f;
        if (t.hinge && t.hinge.ang < 0.12) {
            let M = 1 - t.hinge.ang / 0.12;
            u =
                u * (1 - M) +
                    (t.name === "bonnet" ? 0.5 * j0 * 0.3 * t.A * c * c : 0) * M;
        }
        let p = n[0] - f * a, g = n[1] - f * l, m = n[2] - f * h, d = Math.sqrt(p * p + g * g + m * m) + 0.001, v = (0.17 * t.L) / d, x = p * v, b = g * v, y = m * v, w = u * e;
        (this._inertia(t), this._push(t, x, b, y, a * w, l * w, h * w));
        let S = Math.exp(-e *
            (0.3 +
                (0.035 * j0 * t.A * t.L * t.L * c * 3) /
                    (t.I[0] + t.I[1] + t.I[2])));
        ((r[0] *= S), (r[1] *= S), (r[2] *= S));
    }
    _touch(t, e, i, n, r, o, a, l, h, c, f, u, p, g) {
        if (this.nc >= 24)
            return;
        let m = this.C, d = this.nc++ * 18, v = t.V, x = t.W, b = (v[0] + x[1] * n - x[2] * i - h) * r +
            (v[1] + x[2] * e - x[0] * n - c) * o +
            (v[2] + x[0] * i - x[1] * e - f) * a;
        if (((m[d] = e),
            (m[d + 1] = i),
            (m[d + 2] = n),
            (m[d + 3] = r),
            (m[d + 4] = o),
            (m[d + 5] = a),
            (m[d + 6] = l),
            (m[d + 7] = h),
            (m[d + 8] = c),
            (m[d + 9] = f),
            (m[d + 10] = b < -0.8 ? -b * u : 0),
            (m[d + 11] = 1 / this._eff(t, e, i, n, r, o, a)),
            (m[d + 12] = m[d + 13] = m[d + 14] = m[d + 15] = 0),
            (m[d + 16] = p),
            (m[d + 17] = g),
            g === 2))
            -b > t.rattle && (t.rattle = -b);
        else if ((-b > t.hit &&
            ((t.hit = -b), (t.hitO = g > 2 ? this.near[g - 3] : null)),
            g === 1)) {
            t.on = 1;
            let y = v[0] + x[1] * n - x[2] * i, w = v[2] + x[0] * i - x[1] * e, S = Math.sqrt(y * y + w * w);
            S > t.slip && (t.slip = S);
        }
    }
    _contacts(t, e, i) {
        this.nc = 0;
        let n = this.M, r = t.X, o = t.pts, a = this.g, l = o.length;
        if (((t.surf = a.surf), e && t.wheel >= 0)) {
            let x = n[0], b = n[3], y = n[6], w = x * a.nx + b * a.ny + y * a.nz, S = r[1] - a.h, M = r[0] * 0 + S * a.ny, _ = -(a.nx - x * w), T = -(a.ny - b * w), E = -(a.nz - y * w), k = Math.sqrt(_ * _ + T * T + E * E);
            if (k > 0.12) {
                ((_ *= t.r / k), (T *= t.r / k), (E *= t.r / k));
                for (let z = -1; z < 2; z += 2) {
                    let D = x * t.hw * z + _, R = b * t.hw * z + T, I = y * t.hw * z + E, C = -(M + D * a.nx + R * a.ny + I * a.nz);
                    C > -0.002 &&
                        this._touch(t, D, R, I, a.nx, a.ny, a.nz, C, 0, 0, 0, t.e, t.mu, 1);
                }
            }
            else {
                let z = w > 0 ? -t.hw : t.hw;
                for (let D = 0; D < 3; D++) {
                    let R = Math.cos(D * 2.094) * t.r, I = Math.sin(D * 2.094) * t.r, C = x * z + n[1] * R + n[2] * I, A = b * z + n[4] * R + n[5] * I, L = y * z + n[7] * R + n[8] * I, O = -(M + C * a.nx + A * a.ny + L * a.nz);
                    O > -0.002 &&
                        this._touch(t, C, A, L, a.nx, a.ny, a.nz, O, 0, 0, 0, 0.2, 0.6, 1);
                }
            }
        }
        let h = this.nn, c = i, f = this.cage, u = this.dn, p = this.R, g = this.P, m = this.v;
        if (!e && !h && !c)
            return;
        let d = e && t.wheel < 0, v = (r[1] - a.h) * a.ny;
        for (let x = 0; x < l; x += 3) {
            let b = o[x], y = o[x + 1], w = o[x + 2], S = n[0] * b + n[1] * y + n[2] * w, M = n[3] * b + n[4] * y + n[5] * w, _ = n[6] * b + n[7] * y + n[8] * w;
            if (d) {
                let T = -(v + S * a.nx + M * a.ny + _ * a.nz);
                if (T > -0.002) {
                    this._touch(t, S, M, _, a.nx, a.ny, a.nz, T, 0, 0, 0, t.e, t.mu * (LE[a.surf] || 1), 1);
                    continue;
                }
            }
            for (let T = 0; T < h; T++) {
                let E = this.near[T], k = r[0] + S - E.x, z = r[2] + _ - E.z, D = k * k + z * z, R = r[1] + M - E.y, I = E.h || 2;
                if (D > E.r * E.r || R > I || R < -0.3)
                    continue;
                let C = Math.sqrt(D) + 1e-5;
                I - R < E.r - C
                    ? this._touch(t, S, M, _, 0, 1, 0, I - R, 0, 0, 0, t.e, t.mu, 3 + T)
                    : this._touch(t, S, M, _, k / C, 0, z / C, E.r - C, 0, 0, 0, t.e, t.mu, 3 + T);
            }
            if (c) {
                let T = r[0] + S - g[0], E = r[1] + M - g[1], k = r[2] + _ - g[2], z = p[0] * T + p[3] * E + p[6] * k, D = p[1] * T + p[4] * E + p[7] * k, R = p[2] * T + p[5] * E + p[8] * k, I = 9, C = 0, A = 0, L = 0;
                for (let K = 0; K < f.length; K += 4) {
                    let W = f[K + 3] - (f[K] * z + f[K + 1] * D + f[K + 2] * R);
                    if (W < I &&
                        ((I = W), (C = f[K]), (A = f[K + 1]), (L = f[K + 2]), W <= 0))
                        break;
                }
                if (I <= 0) {
                    if (((I = this._under(z, D, R)), I <= 0)) {
                        t.out[x / 3] = 1;
                        continue;
                    }
                    if (!t.clear || !t.out[x / 3])
                        continue;
                    ((C = u[0]), (A = u[1]), (L = u[2]));
                }
                let O = r[0] + S - m.cg[0], N = r[1] + M - m.cg[1], H = r[2] + _ - m.cg[2], q = m.w;
                this._touch(t, S, M, _, p[0] * C + p[1] * A + p[2] * L, p[3] * C + p[4] * A + p[5] * L, p[6] * C + p[7] * A + p[8] * L, Math.min(I, 0.05), m.v[0] + q[1] * H - q[2] * N, m.v[1] + q[2] * O - q[0] * H, m.v[2] + q[0] * N - q[1] * O, 0.15, 0.35, 2);
            }
        }
    }
    _deck() {
        this.deckT = 24;
        let { top: t, wide: e, skin: i } = this, n = i.x, r = Ou, o = -1, a = 9, l = -9;
        (t.fill(-1), e.fill(0));
        for (let h of this.deck)
            if (!h.loose)
                for (let c = h.a; c < h.e; c++) {
                    let f = c * 3, u = n[f], p = n[f + 1], g = n[f + 2], m = Math.floor((g + 2.4) * 10);
                    if (p < 0.3 || i.lost[c] > 0.5 || !(m >= 0 && m < Ou))
                        continue;
                    u > e[m * 2]
                        ? (e[m * 2] = u)
                        : -u > e[m * 2 + 1] && (e[m * 2 + 1] = -u);
                    let d = m * un + $n(Math.floor((u + U2) / Y0), 0, un - 1);
                    (p > t[d] && (t[d] = p),
                        m < r && (r = m),
                        m > o && (o = m),
                        g < a && (a = g),
                        g > l && (l = g));
                }
        ((this.kA = r), (this.kB = o), (this.deckA = a), (this.deckB = l));
        for (let h = 0; h < un; h++) {
            let c = -1;
            for (let f = r; f <= o; f++) {
                let u = t[f * un + h];
                if (!(u < 0)) {
                    if (c >= 0 && f - c > 1 && f - c < 4) {
                        let p = t[c * un + h];
                        for (let g = c + 1; g < f; g++)
                            t[g * un + h] = p + ((u - p) * (g - c)) / (f - c);
                    }
                    c = f;
                }
            }
        }
        for (let h = r; h <= o; h++) {
            let c = h * un, f = 0, u = un - 1;
            for (; f < un && t[c + f] < 0;)
                f++;
            if (f === un) {
                for (let p = 0; p < un; p++)
                    t[c + p] = t[c - un + p];
                ((e[h * 2] = e[h * 2 - 2]), (e[h * 2 + 1] = e[h * 2 - 1]));
                continue;
            }
            for (; t[c + u] < 0;)
                u--;
            for (let p = 0; p < un; p++)
                p < f
                    ? (t[c + p] = t[c + f])
                    : p > u
                        ? (t[c + p] = t[c + u])
                        : t[c + p] < 0 && (t[c + p] = 0.72);
        }
    }
    _under(t, e, i) {
        let { top: n, wide: r, dn: o, kA: a, kB: l } = this, h = i - this.deckA - 0.03, c = this.deckB - 0.03 - i, f = e - B2;
        if (f <= 0 || h <= 0 || c <= 0)
            return 0;
        let u = $n((i + 2.4) * 10 - 0.5, a, l), p = u | 0, g = p < l ? p + 1 : p, m = u - p, d = t > 0 ? 0 : 1, v = t > 0 ? t : -t, x = r[p * 2 + d] * (1 - m) + r[g * 2 + d] * m - 0.03 - v;
        if (x <= 0)
            return 0;
        let b = $n((t + U2) / Y0 - 0.5, 0, un - 1), y = b | 0, w = y < un - 1 ? y + 1 : y, S = b - y, M = n[p * un + y], _ = n[p * un + w], T = n[g * un + y], E = n[g * un + w], k = M + (_ - M) * S, z = T + (E - T) * S, D = (z - k) * 10, R = ((_ - M) * (1 - m) + (E - T) * m) / Y0, I = 1 / Math.sqrt(1 + R * R + D * D), C = (k + (z - k) * m - 0.03 - e) * I;
        return C <= 0
            ? 0
            : ((o[0] = -R * I),
                (o[1] = I),
                (o[2] = -D * I),
                x < C && ((C = x), (o[0] = t > 0 ? 1 : -1), (o[1] = o[2] = 0)),
                h < C && ((C = h), (o[0] = o[1] = 0), (o[2] = -1)),
                c < C && ((C = c), (o[0] = o[1] = 0), (o[2] = 1)),
                f < C && ((C = f), (o[0] = o[2] = 0), (o[1] = -1)),
                C);
    }
    _inside(t) {
        let { R: e, P: i } = this, n = El(this.M, t.Q), r = t.pts;
        for (let o = 0; o < r.length; o += 3) {
            let a = t.X[0] - i[0] + n[0] * r[o] + n[1] * r[o + 1] + n[2] * r[o + 2], l = t.X[1] - i[1] + n[3] * r[o] + n[4] * r[o + 1] + n[5] * r[o + 2], h = t.X[2] - i[2] + n[6] * r[o] + n[7] * r[o + 1] + n[8] * r[o + 2], c = e[0] * a + e[3] * l + e[6] * h, f = e[1] * a + e[4] * l + e[7] * h, u = e[2] * a + e[5] * l + e[8] * h;
            if ((f > B2 &&
                f < 1.36 &&
                c < 0.62 &&
                c > -0.62 &&
                u > -1.05 &&
                u < 0.55) ||
                this._under(c, f, u) > 0)
                return !0;
        }
        return !1;
    }
    _solve(t, e, i, n) {
        let { C: r, M: o } = this, a = t.V, l = t.W, h = t.X, c = this.nc, f = t.hinge, u = this.v.w;
        for (let x of t.joints) {
            let b = x.r, y = o[0] * b[0] + o[1] * b[1] + o[2] * b[2], w = o[3] * b[0] + o[4] * b[1] + o[5] * b[2], S = o[6] * b[0] + o[7] * b[1] + o[8] * b[2], M = this.J, _ = 1 / t.m, T = (i - 0.5) / n;
            ((x.rx = y), (x.ry = w), (x.rz = S));
            let E = i / n, k = e * n;
            for (let K = 0; K < 3; K++)
                x.e[K] = $n(((x.w[K] +
                    x.av[K] * k * E -
                    (h[K] + (K === 0 ? y : K === 1 ? w : S)) -
                    x.av[K] * e) *
                    0.3) /
                    e, -12, 12);
            let z = _ + S * (M[1] * S - M[5] * w) - w * (M[5] * S - M[2] * w), D = _ + S * (M[0] * S - M[4] * y) - y * (M[4] * S - M[2] * y), R = _ + w * (M[0] * w - M[3] * y) - y * (M[3] * w - M[1] * y), I = -S * (M[3] * S - M[5] * y) + w * (M[4] * S - M[2] * y), C = S * (M[3] * w - M[1] * y) - w * (M[4] * w - M[5] * y), A = -S * (M[0] * w - M[3] * y) + y * (M[4] * w - M[5] * y), L = D * R - A * A, O = C * A - I * R, N = I * A - C * D, H = 1 / (z * L + I * O + C * N), q = x.K;
            ((q[0] = L * H),
                (q[1] = (z * R - C * C) * H),
                (q[2] = (z * D - I * I) * H),
                (q[3] = O * H),
                (q[4] = N * H),
                (q[5] = (I * C - z * A) * H));
        }
        let p = 0, g = 0, m = 0;
        if (f) {
            let x = this.R, b = f.ax, y = this._rel(t);
            ((p = x[0] * b[0] + x[1] * b[1] + x[2] * b[2]),
                (g = x[3] * b[0] + x[4] * b[1] + x[5] * b[2]),
                (m = x[6] * b[0] + x[7] * b[1] + x[8] * b[2]),
                (f.ang =
                    2 * Math.atan2(y[0] * b[0] + y[1] * b[1] + y[2] * b[2], y[3])),
                f.ang < -Math.PI
                    ? (f.ang += 2 * Math.PI)
                    : f.ang > Math.PI && (f.ang -= 2 * Math.PI));
        }
        for (let x = 0; x < PE; x++) {
            if (f) {
                let b = t.joints[0], y = (l[0] - u[0]) * p + (l[1] - u[1]) * g + (l[2] - u[2]) * m, w = f.ang <= f.lo + 0.004, S = f.ang >= f.hi, M = 0;
                if ((x === 0 && (M = -y * Math.min(1, 1.6 * e)),
                    w && y < 0
                        ? ((M = -y * (y < -1.2 && x === 0 ? 1.25 : 1)),
                            x === 0 && (t.rattle = Math.max(t.rattle, -y * t.L * 0.8)))
                        : S &&
                            y > 0 &&
                            ((M = -y * (x === 0 ? 1.3 : 1)),
                                x === 0 && (t.slam = Math.max(t.slam, y * t.L))),
                    M)) {
                    let _ = p * M, T = g * M, E = m * M;
                    ((l[0] += _),
                        (l[1] += T),
                        (l[2] += E),
                        (a[0] -= T * b.rz - E * b.ry),
                        (a[1] -= E * b.rx - _ * b.rz),
                        (a[2] -= _ * b.ry - T * b.rx));
                }
            }
            for (let b of t.joints) {
                let y = b.av[0] + b.e[0] - (a[0] + l[1] * b.rz - l[2] * b.ry), w = b.av[1] + b.e[1] - (a[1] + l[2] * b.rx - l[0] * b.rz), S = b.av[2] + b.e[2] - (a[2] + l[0] * b.ry - l[1] * b.rx), M = b.K, _ = M[0] * y + M[3] * w + M[4] * S, T = M[3] * y + M[1] * w + M[5] * S, E = M[4] * y + M[5] * w + M[2] * S;
                (this._push(t, b.rx, b.ry, b.rz, _, T, E),
                    (b.J[0] += _),
                    (b.J[1] += T),
                    (b.J[2] += E));
            }
            for (let b = 0; b < c; b++) {
                let y = b * 18, w = r[y], S = r[y + 1], M = r[y + 2], _ = r[y + 3], T = r[y + 4], E = r[y + 5], k = a[0] + l[1] * M - l[2] * S - r[y + 7], z = a[1] + l[2] * w - l[0] * M - r[y + 8], D = a[2] + l[0] * S - l[1] * w - r[y + 9], R = k * _ + z * T + D * E, I = r[y + 12], C = Math.max(0, I + (r[y + 10] - R) * r[y + 11]), A = C - I;
                ((r[y + 12] = C),
                    A && this._push(t, w, S, M, _ * A, T * A, E * A),
                    (k = a[0] + l[1] * M - l[2] * S - r[y + 7]),
                    (z = a[1] + l[2] * w - l[0] * M - r[y + 8]),
                    (D = a[2] + l[0] * S - l[1] * w - r[y + 9]));
                let L = k * _ + z * T + D * E;
                ((k -= L * _), (z -= L * T), (D -= L * E));
                let O = Math.sqrt(k * k + z * z + D * D);
                if (O < 1e-5)
                    continue;
                let N = 1 / this._eff(t, w, S, M, k / O, z / O, D / O), H = r[y + 13] - k * N, q = r[y + 14] - z * N, K = r[y + 15] - D * N, W = Math.sqrt(H * H + q * q + K * K), Y = r[y + 16] * C;
                if (W > Y) {
                    let j = Y / W;
                    ((H *= j), (q *= j), (K *= j));
                }
                (this._push(t, w, S, M, H - r[y + 13], q - r[y + 14], K - r[y + 15]),
                    (r[y + 13] = H),
                    (r[y + 14] = q),
                    (r[y + 15] = K));
            }
        }
        let d = -1, v = 0.003;
        for (let x = 0; x < c; x++)
            r[x * 18 + 6] > v && ((v = r[x * 18 + 6]), (d = x * 18));
        if (d >= 0) {
            let x = Math.min((v - 0.003) * 0.4, 0.04);
            ((h[0] += r[d + 3] * x),
                (h[1] += r[d + 4] * x),
                (h[2] += r[d + 5] * x));
        }
    }
    _advance(t, e) {
        let { X: i, V: n, W: r, Q: o } = t, a = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]);
        if (((i[0] += n[0] * e), (i[1] += n[1] * e), (i[2] += n[2] * e), a > 1e-6)) {
            let l = (a * e) / 2, h = Math.sin(l) / a, c = r[0] * h, f = r[1] * h, u = r[2] * h, p = Math.cos(l), g = o[0], m = o[1], d = o[2], v = o[3];
            ((o[0] = p * g + c * v + f * d - u * m),
                (o[1] = p * m + f * v + u * g - c * d),
                (o[2] = p * d + u * v + c * m - f * g),
                (o[3] = p * v - c * g - f * m - u * d));
            let x = 1 /
                Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2] + o[3] * o[3]);
            for (let b = 0; b < 4; b++)
                o[b] *= x;
        }
        !t.clear && !this._inside(t) && (t.clear = !0);
    }
    _rel(t) {
        let e = this.Q, i = this._q || (this._q = xi(4)), n = this._k || (this._k = xi(4));
        if (((n[0] = -e[0]),
            (n[1] = -e[1]),
            (n[2] = -e[2]),
            (n[3] = e[3]),
            Uu(i, n, t.Q),
            i[3] < 0))
            for (let r = 0; r < 4; r++)
                i[r] = -i[r];
        return i;
    }
    _strain(t, e) {
        let i = -1, n = 0;
        if ((t.joints.forEach((o, a) => {
            let l = Math.hypot(o.J[0], o.J[1], o.J[2]) / e / o.S, h = o.to.loose && !t.list.includes(o.to) ? 9 : 0;
            o.over = l > 1 ? o.over + 1 : 0;
            let c = h || (l > 2.5 || o.over > 2 ? l : 0);
            ((t.wear += l * l * e * 0.8), c > n && ((n = c), (i = a)));
        }),
            t.slam > 3 && (t.wear += (t.slam / 13) ** 2),
            t.on &&
                (t.wear +=
                    (t.slip * e) /
                        (t.list[0] === this.exhaust ? 2500 : t.hinge ? 1500 : 600)),
            this.nc && t.hit > 6 && (t.wear += (t.hit / 25) ** 2),
            i < 0 &&
                t.wear > 1 &&
                ((i = 0),
                    t.joints.forEach((o, a) => {
                        o.S < t.joints[i].S && (i = a);
                    })),
            i < 0))
            return;
        let r = t.joints[i];
        for (let o of r.all)
            o.broken = !0;
        if ((r.ex >= 0 && (this.exOff[r.ex] = !0),
            t.joints.splice(i, 1),
            (t.wear *= 0.4),
            t.hinge && t.joints.length < 2 && (t.hinge = null),
            !t.joints.length)) {
            t.state = 2;
            for (let o of t.list)
                ((this.state[o.i] = 2), this.skin.bits(o, !0));
            (this._tell(t), this._aero(), (this.wait = !0));
        }
    }
    _sounds(t) {
        let e = this.v;
        this.dragT -= t;
        let i = null;
        for (let n of this.bodies)
            if (!(n.asleep || n.hidden)) {
                if (((n.clankT -= t),
                    (n.rattleT -= t),
                    n.hit > (n.wheel >= 0 ? 1.2 : 0.9) &&
                        n.clankT <= 0 &&
                        this.kick < 4 &&
                        (this.kick++,
                            (n.clankT = 0.1),
                            e._ev("clank", $n(n.hit / 14 + n.m / 300, 0.05, 1), n.X[0], n.X[1] - Math.min(0.2, n.rad), n.X[2], 0, 1, 0, {
                                name: n.name,
                                v: n.hit,
                                mass: n.m,
                                size: n.rad * 2,
                                sheet: n.sheet,
                                surf: n.hitO ? void 0 : n.surf,
                                solid: n.hitO,
                            })),
                    n.state === 1 &&
                        Math.max(n.rattle, n.slam) > 0.5 &&
                        n.rattleT <= 0 &&
                        this.kick < 6)) {
                    (this.kick++, (n.rattleT = 0.11));
                    let r = Math.max(n.rattle, n.slam);
                    e._ev("rattle", $n(r / 9, 0.05, 1), n.X[0], n.X[1], n.X[2], 0, 1, 0, { name: n.name, v: r, mass: n.m, sheet: n.sheet });
                }
                if (n.on && n.slip > 0.4 && n.wheel < 0 && n.state === 2)
                    for (let r of n.list)
                        this.skin.smear(r, n.slip * t, n.surf);
                n.on &&
                    n.slip > 1.2 &&
                    n.wheel < 0 &&
                    (!i || n.m * n.slip > i.m * i.slip) &&
                    (i = n);
            }
        i &&
            this.dragT <= 0 &&
            ((this.dragT = 0.06),
                e._ev("drag", $n(i.slip / 25, 0.05, 1), i.X[0], i.X[1] - Math.min(0.3, i.rad * 0.5), i.X[2], 0, 1, 0, {
                    name: i.name,
                    v: i.slip,
                    sheet: i.sheet,
                    surf: i.surf,
                    state: i.state,
                    mass: i.m,
                    size: i.rad * 2,
                }));
    }
    _gone(t) {
        let e = this.skin.byName.get(t);
        return e ? this.state[e.i] : 0;
    }
    _aero() {
        let t = this.v.dmg, e = t.K, i = t.faults, n = (m) => this._gone(m), r = n("bonnet"), o = n("bumper_F"), a = n("bumper_R"), l = n("splitter"), h = n("wing_R"), c = n("boot"), f = 0;
        for (let m of [
            "bonnet",
            "door_L",
            "door_R",
            "door_RL",
            "door_RR",
            "boot",
            "bumper_F",
            "bumper_R",
            "fender_FL",
            "fender_FR",
        ])
            n(m) && f++;
        ((i.open = f), (i.wing = h ? 1 : 0));
        let u = 1, p = 1, g = 1;
        (r && ((u *= 1.07), (p *= 0.9)),
            o && ((u *= 1.08), (p *= 0.75)),
            l && (p *= 0.6),
            h && ((g *= 0.12), (u *= 0.95)),
            c && !h && (g *= 0.5),
            a && (u *= 1.03));
        for (let m of [
            "door_L",
            "door_R",
            "door_RL",
            "door_RR",
            "fender_FL",
            "fender_FR",
        ])
            n(m) && (u *= 1.03);
        ((this.base = u),
            (e.cdA = u),
            (e.clF = p),
            (e.clR = g),
            (u !== 1 || p !== 1 || g !== 1) && (e.on = !0),
            (this.flaps = this.bodies.filter((m) => m.state === 1 && m.hinge)),
            this.flaps.length
                ? this._flap()
                : ((this.flaps = null), (i.view = 0)),
            (this.any = this.view.any =
                this.bodies.length > 0 ||
                    this.nCrack > 0 ||
                    this.off.some((m) => m) ||
                    this.state.some((m) => m) ||
                    this.glass.some((m) => m)));
    }
    _flap() {
        let t = this.v.dmg, e = this.base, i = 0;
        for (let n of this.flaps) {
            if (n.state !== 1 || !n.hinge)
                continue;
            let r = Math.sin($n(n.hinge.ang, 0, 1.57));
            ((e += r * r * n.A * (n.name === "bonnet" ? 1.1 : 0.6)),
                n.name === "bonnet" && n.hinge.ang > 0.8 && (i = 1));
        }
        ((t.K.cdA = e), (t.faults.view = i));
    }
    place(t, e, i) {
        if (!this.bodies.length && !this.any)
            return this.view;
        let n = this.T, r = this.wheelT, o = this._p || (this._p = xi(4)), a = this._r || (this._r = xi(4)), l = this._j || (this._j = xi(4)), h = this._m || (this._m = xi(9));
        ((l[0] = -i[0]),
            (l[1] = -i[1]),
            (l[2] = -i[2]),
            (l[3] = i[3]),
            El(h, l));
        for (let c = 0; c < 4; c++)
            this.off[c] && !this.wheelOf[c] && (r[c * 8 + 3] = 0);
        for (let c of this.bodies) {
            (BE(o, c.Q0, c.Q, t), Uu(a, l, o));
            let f = c.c0, u = c.X0[0] + (c.X[0] - c.X0[0]) * t - e[0], p = c.X0[1] + (c.X[1] - c.X0[1]) * t - e[1], g = c.X0[2] + (c.X[2] - c.X0[2]) * t - e[2], m = a[0], d = a[1], v = a[2], x = a[3], b = 2 * (d * f[2] - v * f[1]), y = 2 * (v * f[0] - m * f[2]), w = 2 * (m * f[1] - d * f[0]), S = h[0] * u + h[1] * p + h[2] * g - (f[0] + x * b + d * w - v * y), M = h[3] * u + h[4] * p + h[5] * g - (f[1] + x * y + v * b - m * w), _ = h[6] * u + h[7] * p + h[8] * g - (f[2] + x * w + m * y - d * b), T = (E, k, z) => {
                ((E[k] = S),
                    (E[k + 1] = M),
                    (E[k + 2] = _),
                    z >= 0 && (E[k + 3] = z),
                    (E[k + 4] = m),
                    (E[k + 5] = d),
                    (E[k + 6] = v),
                    (E[k + 7] = x));
            };
            if (c.wheel >= 0)
                T(r, c.wheel * 8, c.hidden ? 0 : 1);
            else
                for (let E of c.list) {
                    let k = E.i * 8;
                    (T(n, k, -1), c.hidden && (n[k + 3] = 0));
                }
        }
        return this.view;
    }
    moved() {
        let t = this.v;
        this._pose();
        let { P: e, R: i, Q: n, P0: r, R0: o, Q0: a } = this, l = xi(4), h = xi(4);
        ((l[0] = -a[0]), (l[1] = -a[1]), (l[2] = -a[2]), (l[3] = a[3]));
        for (let c of this.bodies) {
            if (c.state !== 1)
                continue;
            let f = c.X[0] - r[0], u = c.X[1] - r[1], p = c.X[2] - r[2], g = o[0] * f + o[3] * u + o[6] * p, m = o[1] * f + o[4] * u + o[7] * p, d = o[2] * f + o[5] * u + o[8] * p;
            for (let v = 0; v < 3; v++)
                ((c.X[v] = c.X0[v] =
                    e[v] + i[v * 3] * g + i[v * 3 + 1] * m + i[v * 3 + 2] * d),
                    (c.V[v] = t.v[v]),
                    (c.W[v] = t.w[v]));
            (Uu(h, l, c.Q), Uu(c.Q, n, h), c.Q0.set(c.Q), (c.asleep = !1));
        }
        for (let c = 0; c < 3; c++)
            this.va[c] = t.v[c];
        this._keep();
    }
    _back(t) {
        let e = this.of[t.i], i = t.i * 8, n = this.T;
        (e &&
            ((e.list = e.list.filter((r) => r !== t)),
                e.list.length || this.bodies.splice(this.bodies.indexOf(e), 1)),
            (this.of[t.i] = null),
            (this.state[t.i] = 0),
            (n[i] = n[i + 1] = n[i + 2] = n[i + 4] = n[i + 5] = n[i + 6] = 0),
            (n[i + 3] = n[i + 7] = 1),
            t.kind === __ctx.Be.GLASS &&
                ((this.glass[t.i] = 0),
                    t.name === "glass_windscreen" &&
                        ((this.nCrack = 0),
                            this.crack.fill(0),
                            (this.view.crack = null))),
            t === this.exhaust && (this.exOff.length = 0));
    }
    repair(t) {
        let { skin: e } = this, i = this.v.dmg.K;
        if (t)
            for (let n of e.parts) {
                let r = _l.exec(n.name);
                (t.includes(n.name) ||
                    (r && t.includes("corner_" + r[2])) ||
                    (/^lamp/.test(n.name) && t.includes("lights")) ||
                    (n.name === "driveshaft" || n.name === "diff_R"
                        ? t.includes("driveline")
                        : n.name === "fan" && t.includes("radiator"))) &&
                    e.reset(n);
            }
        for (let n of e.parts)
            (!t ||
                (!n.loose &&
                    (this.state[n.i] || (this.glass[n.i] && !(n.stress > 0))))) &&
                (t || (n.loose = !1), this._back(n));
        for (let n = 0; n < 4; n++)
            if (!t || !i.lost[n]) {
                let r = this.wheelOf[n];
                (r && this.bodies.splice(this.bodies.indexOf(r), 1),
                    (this.wheelOf[n] = null),
                    (this.off[n] = 0));
                let o = n * 8;
                (this.wheelT.fill(0, o, o + 7), (this.wheelT[o + 7] = 1));
            }
        (t || (this.bodies.length = 0),
            (this.seen = e.broke.length),
            (this.wait = !1),
            this._aero(),
            t || (this.any = this.view.any = !1));
    }
    save() {
        let t = {};
        for (let e of this.skin.parts) {
            let i = this.state[e.i] ||
                (this.glass[e.i] === 2 ? 2 : this.glass[e.i] ? 3 : 0);
            i && (t[e.name] = i);
        }
        return (this.nCrack &&
            (t.crack = Array.from(this.crack, (e) => Math.round(e * 1e3) / 1e3)),
            t);
    }
    load(t) {
        let { skin: e } = this, i = this.v.dmg.K, n = (r) => {
            ((r.loose = !0), (this.state[r.i] = 2), (this.T[r.i * 8 + 3] = 0));
            for (let o of r.mounts)
                o.broken = !0;
        };
        ((this.quiet = !0), this._pose(), this._keep());
        for (let r = 0; r < 4; r++)
            i.lost[r] && (this.off[r] = 1);
        t.crack &&
            (this.crack.set(t.crack),
                (this.nCrack = 1 + (this.crack[7] > 0) + (this.crack[11] > 0)),
                (this.view.crack = this.crack));
        for (let r in t) {
            let o = e.byName.get(r);
            o &&
                (t[r] === 3
                    ? ((this.glass[o.i] = 1),
                        (this.T[o.i * 8 + 3] =
                            1 + $n(((o.stress || 0) - 0.011) / 0.05, 0.1, 1)))
                    : t[r] === 2 &&
                        (o.kind === __ctx.Be.GLASS && !o.loose
                            ? ((this.glass[o.i] = 2), (this.T[o.i * 8 + 3] = 0))
                            : n(o)));
        }
        for (let r in t) {
            let o = e.byName.get(r);
            if (!o || t[r] !== 1 || o.loose)
                continue;
            let a = _l.exec(r), l = [];
            if (a)
                l = (o.spec.mounts || [])
                    .filter((c) => !/^(brake|wheel)/.test(c.to))
                    .slice(0, 2)
                    .map((c) => ({
                    part: o,
                    to: e.byName.get(c.to) || e.byName.get("cell"),
                    kind: c.kind,
                    strength: c.strength,
                    p: c.p,
                    own: { i: [o.a], w: [1] },
                    broken: !1,
                }));
            else if (o === this.exhaust) {
                let c = this._hangers(o), f = c[c.length - 1];
                for (let u = 0; u < c.length - 1; u++)
                    this.exOff[u] = !0;
                l = [
                    {
                        part: o,
                        to: f.to,
                        kind: f.kind,
                        strength: f.strength,
                        p: f.p,
                        own: e.near(o, f.p, 2),
                        broken: !1,
                        ex: c.length - 1,
                    },
                ];
            }
            else {
                l = o.mounts.filter((c) => !c.broken && !c.to.loose);
                for (let c of e.parts)
                    if (!c.loose && t[c.name] !== 1)
                        for (let f of c.mounts)
                            f.to === o && !f.broken && l.push(f);
            }
            if (!l.length) {
                if (o.mounts.some((c) => t[c.to.name] === 1))
                    continue;
                n(o);
                continue;
            }
            let h = [
                o,
                ...e.parts.filter((c) => c !== o &&
                    !c.loose &&
                    t[c.name] === 1 &&
                    c.mounts.some((f) => f.to === o && !f.broken)),
            ];
            this._release(h, this._holds(l) || l.slice(0, 2));
        }
        ((this.quiet = !1),
            (this.seen = e.broke.length),
            (this.wait = !1),
            this._aero());
    }
};
function HE(s, t) {
    let e = s.length / 3;
    if (e <= t)
        return s;
    let i = new Float64Array(e).fill(1e9), n = [], r = 0, o = -1;
    for (let a = 0; a < e; a++) {
        let l = Math.hypot(s[a * 3], s[a * 3 + 1], s[a * 3 + 2]);
        l > o && ((o = l), (r = a));
    }
    for (; n.length < t * 3;) {
        let a = s[r * 3], l = s[r * 3 + 1], h = s[r * 3 + 2];
        n.push(a, l, h);
        let c = 0, f = -1;
        for (let u = 0; u < e; u++) {
            let p = (s[u * 3] - a) ** 2 +
                (s[u * 3 + 1] - l) ** 2 +
                (s[u * 3 + 2] - h) ** 2;
            (p < i[u] && (i[u] = p), i[u] > f && ((f = i[u]), (c = u)));
        }
        r = c;
    }
    return n;
}
var Tl = (s, t, e) => (s < t ? t : s > e ? e : s), VE = 4, Hu = (s) => ({
    ids: ["arm", "strut", "rod", "shaft", "brake", "tyre"].map((t) => t + "_" + s),
}), WE = {
    radiator: { ids: ["radiator", "fan"] },
    intercooler: { ids: ["intercooler"] },
    engine: { ids: ["engine"], solid: "engine" },
    gearbox: { ids: ["gearbox"], solid: "gearbox" },
    driveline: { ids: ["driveshaft", "diff_R"] },
    fuel_cell: { ids: ["fuel_cell"] },
    battery: { ids: ["battery"] },
    airbox: { ids: ["airbox"] },
    exhaust: { ids: ["exhaust"] },
    steering: { ids: ["steering"] },
    corner_FL: Hu("FL"),
    corner_FR: Hu("FR"),
    corner_RL: Hu("RL"),
    corner_RR: Hu("RR"),
    lights: { ids: ["lamp_HL", "lamp_HR", "lamp_TL", "lamp_TR"] },
    front: { ids: [], zone: 0 },
    rear: { ids: [], zone: 1 },
    side_L: { ids: [], zone: 2 },
    side_R: { ids: [], zone: 3 },
    roof: { ids: [], zone: 4 },
    glass: { ids: [] },
};
__ctx.VehicleDamageModel = class {
    constructor(t, e) {
        ((this.v = t),
            (this.frame = new __ctx.DamageBeamGraph(t.car, e)),
            (this.spec = this.frame.spec),
            (this.faults = new __ctx.wu(t, this.frame)),
            (this.K = this.faults.K),
            (this.tread = new __ctx.Fu(t, this.frame)),
            (this.obs = new Array(32).fill(null)),
            (this.ns = 0),
            (this.on = !1),
            (this.strength = 1),
            (this.k = 1),
            (this.crash = 0),
            (this.ghosts = []));
        for (let i = 0; i < VE; i++)
            this.ghosts.push({
                x: 0,
                y: 0,
                z: 0,
                r: 0.1,
                h: 1,
                mass: 1,
                vx: 0,
                vz: 0,
                ux: 0,
                uz: 0,
                fresh: !1,
                ghost: !0,
                down: !1,
                t: 0,
                solid: null,
            });
        ((this.idle = 9),
            (this.crunchT = 0),
            (this.crunchSum = 0),
            (this.nDead = 0),
            (this.dirty = !1),
            (this.hitAt = 0),
            (this.peak = 0),
            (this.v0 = new Float64Array(3)),
            (this.shedSeen = 0),
            (this.pulse = 0),
            (this.slideT = 0),
            (this.blow = 0),
            (this.lean = new Float64Array(9)),
            (this.leans = !1),
            (this.at = new Float64Array(7)),
            (this.touchT = 0),
            (this.stillT = 0),
            (this.strike = new Float64Array(4)),
            (this.pinch = new Float64Array(4)),
            (this.perch = !1),
            (this.still = new Float64Array(16)),
            (this.version = 0),
            (this.C = this.spec.cell),
            (this.out = new Float64Array(3)),
            (this.binds = null),
            (this.parts = null),
            (this.skin = null));
    }
    fit(t, e = []) {
        return ((this.skin = new DeformableBodySolver(t, this.frame, this.spec)),
            (this.parts = new Bu(this.v, this.frame, this.skin, this.spec, e)),
            this);
    }
    get clean() {
        return !this.frame.damaged && !this.K.on;
    }
    begin(t) {
        let e = this.v, i = e.settings.damage, n = i === !0 || i === void 0 ? 1 : i === !1 ? 0 : +i || 0;
        if (((this.k = n), (this.on = n > 0), (this.ns = 0), !this.on)) {
            this.frame.awake && this.frame.sleep();
            return;
        }
        this.strength = 1 / n;
        let r = this.frame, o = e.cg, a = e.q, l = 1 - 2 * (a[1] * a[1] + a[2] * a[2]), h = 2 * (a[0] * a[2] - a[3] * a[1]), c = 2 * (a[0] * a[2] + a[3] * a[1]), f = 1 - 2 * (a[0] * a[0] + a[1] * a[1]), u = e.upY < 0.8;
        for (let p = 0; p < e.nsol; p++) {
            let g = e.sol[p];
            if (g.down || g.mass > 0)
                continue;
            let m = g.x - o[0], d = g.z - o[2], v = 0.16 + g.r + e.speed * t * 1.5, x;
            if (u)
                x = Math.hypot(m, d) - 2.4;
            else {
                let b = Math.abs(m * l + d * h), y = m * c + d * f, w = Math.max(0, b - e.boxW - 0.06), S = Math.max(0, y - e.boxF - 0.06, e.boxR - 0.06 - y);
                x = Math.sqrt(w * w + S * S);
            }
            x < v && (this.obs[this.ns++] = g);
        }
        for (let p of this.ghosts)
            p.t > 0 && ((p.t -= t), (this.obs[this.ns++] = p));
        if ((this.tread.begin(this.obs, this.ns),
            !this.perch &&
                ((this.crash > 0 ||
                    (this.ns && (r.awake || e.speed > 0.08 || this._crept()))) &&
                    r.wake(e),
                    !!r.awake))) {
            for (let p of this.ghosts)
                p.fresh &&
                    ((p.fresh = !1),
                        p.t > 0 && !r.clear(p) && ((p.t = 0), (p.down = !0)));
            if (this.crash <= 0)
                r.groundOn = !1;
            else {
                r.ground(e.stage, e._g, e.upY, t);
                let p = 0;
                for (let g = 0; g < e.nact; g++) {
                    let m = e.bact[g];
                    (m > 1 && m < 6) || m >= e.bn
                        ? (e.bact[p++] = m)
                        : (e.bon[m] = 0);
                }
                e.nact = p;
            }
            ((this.v0[0] = e.v[0]),
                (this.v0[1] = e.v[1]),
                (this.v0[2] = e.v[2]),
                (r.csum = 0),
                r.cp.fill(0),
                r.cq.fill(0),
                r.cn.fill(0),
                (r.lastOb = null));
        }
    }
    moved() {
        ((this.perch = !1),
            this.strike.fill(-1),
            this.tread.clear(),
            this.frame.awake && this.frame.sleep(),
            (this.leans = !1),
            (this.crash = 0),
            (this.idle = 9),
            (this.ns = 0),
            (this.blow = 0),
            (this.crunchSum = 0),
            (this.stillT = 0));
        for (let t of this.ghosts)
            t.t = 0;
        this.parts && this.parts.moved();
    }
    shift(t, e, i) {
        this.frame.awake && this.frame.shift(t, e, i);
    }
    lifted() {
        this.frame.awake && this.frame.sleep();
    }
    sub(t) {
        (this.on && this._rims(),
            this.frame.awake
                ? ((this.leans = !1),
                    this.tread.step(t),
                    this.frame.step(t, this.v, this.obs, this.ns, this.strength))
                : this.leans && this._lean());
    }
    _lean() {
        let { v: t, cg: e, w: i, q: n, I: r, M: o } = this.v, a = this.lean, [l, h, c, f] = n, u = 1 - 2 * (h * h + c * c), p = 2 * (l * h - f * c), g = 2 * (l * c + f * h), m = 2 * (l * h + f * c), d = 1 - 2 * (l * l + c * c), v = 2 * (h * c - f * l), x = 2 * (l * c - f * h), b = 2 * (h * c + f * l), y = 1 - 2 * (l * l + h * h), w = a[3], S = a[5], M = u * a[6] + p * a[7] + g * a[8], _ = m * a[6] + d * a[7] + v * a[8], T = x * a[6] + b * a[7] + y * a[8], E = (e[0] + M - a[0]) * w + (e[2] + T - a[2]) * S;
        if (E > 0.03) {
            this.leans = !1;
            return;
        }
        if (E >= 0)
            return;
        ((e[0] -= w * E * 0.2), (e[2] -= S * E * 0.2));
        let k = (t[0] + i[1] * T - i[2] * _) * w + (t[2] + i[0] * _ - i[1] * M) * S;
        if (k >= 0)
            return;
        let z = _ * S, D = T * w - M * S, R = -_ * w, I = (z * u + D * m + R * x) / r[0], C = (z * p + D * d + R * b) / r[1], A = (z * g + D * v + R * y) / r[2], L = I * u + C * p + A * g, O = I * m + C * d + A * v, N = I * x + C * b + A * y, H = -k / (1 / o + (O * T - N * _) * w + (L * _ - O * M) * S);
        ((t[0] += (w * H) / o),
            (t[2] += (S * H) / o),
            (i[0] += L * H),
            (i[1] += O * H),
            (i[2] += N * H));
        let q = t[0] + i[1] * T - i[2] * _, K = t[1] + i[2] * M - i[0] * T, W = t[2] + i[0] * _ - i[1] * M, Y = q * w + W * S, j = q - Y * w, Z = W - Y * S, $ = Math.hypot(j, K, Z) + 1e-6, Q = -Math.min(0.5 * H, $ * o * 0.3) / $, J = j * Q, lt = K * Q, et = Z * Q, B = _ * et - T * lt, xt = T * J - M * et, yt = M * lt - _ * J, it = (B * u + xt * m + yt * x) / r[0], at = (B * p + xt * d + yt * b) / r[1], dt = (B * g + xt * v + yt * y) / r[2];
        ((t[0] += J / o),
            (t[1] += lt / o),
            (t[2] += et / o),
            (i[0] += it * u + at * p + dt * g),
            (i[1] += it * m + at * d + dt * v),
            (i[2] += it * x + at * b + dt * y));
    }
    _crept() {
        let { cg: t, q: e } = this.v, i = this.at, n = e[0] * i[3] + e[1] * i[4] + e[2] * i[5] + e[3] * i[6];
        return (Math.hypot(t[0] - i[0], t[1] - i[1], t[2] - i[2]) +
            4 * Math.sqrt(Math.max(0, 1 - n * n)) >
            0.005);
    }
    ground(t, e, i, n, r) {
        if (!this.on || e < __ctx.BODY_CONTACT_PARAMS.groundAt)
            return;
        let o = this.v, a = o.q, l = 2 * (a[1] * a[2] - a[3] * a[0]) * n +
            2 * (a[0] * a[2] + a[3] * a[1]) * i +
            (1 - 2 * (a[0] * a[0] + a[1] * a[1])) * r;
        (!(t < o.bLow &&
            o.upY > 0.75 &&
            !((t < 2 && l < -0.32) || (t > 7 && t < 10 && l > 0.32))) ||
            e > __ctx.BODY_CONTACT_PARAMS.bellyAt) &&
            (this.crash = Math.max(this.crash, 0.5));
    }
    post(t, e, i) {
        if (!this.on)
            return;
        let n = this.ghosts[0];
        for (let o of this.ghosts)
            o.t < n.t && (n = o);
        ((n.x = t.x + e),
            (n.y = t.y),
            (n.z = t.z + i),
            (n.r = t.r + 0.04),
            (n.h = t.h || 2),
            (n.mass = Tl(t.mass * 0.35, 1, 120)),
            (n.vx = 0),
            (n.vz = 0),
            (n.t = 0.14),
            (n.solid = t),
            (n.down = !1),
            (n.fresh = !0));
        let r = Math.hypot(e, i);
        ((n.ux = r > 1e-6 ? e / r : 0), (n.uz = r > 1e-6 ? i / r : 0));
    }
    _rims() {
        let t = this.v, e = __ctx.BODY_CONTACT_PARAMS.strike, i = this.strike, n = this.pinch, r = this.tread.F;
        for (let o = 0; o < 4; o++) {
            let a = t.pen[o];
            if (this.K.lost[o])
                i[o] = -1;
            else if (a > e.at || r[o] > 0) {
                if (i[o] < 0)
                    continue;
                let l = a > e.at
                    ? (t.car.tyre.kv * a + e.k * (a - e.at)) * e.ground[t.surfW[o]]
                    : 0;
                ((i[o] = Math.max(i[o], l, r[o])),
                    (n[o] = Math.max(n[o], l / e.flat, r[o] / __ctx.BODY_CONTACT_PARAMS.tread.flat)));
            }
            else if (i[o] < 0)
                i[o] = n[o] = 0;
            else if (i[o] > 0) {
                let l = i[o] * this.k, h = n[o] * this.k * Math.sqrt(t.punctureRate) > 1;
                ((i[o] = n[o] = 0),
                    h && this.faults.puncture(o),
                    l > e.strut && this._wear("strut_", o, (l - e.strut) * e.wear));
            }
        }
    }
    land(t) {
        if (this.on && t > __ctx.BODY_CONTACT_PARAMS.landAt)
            for (let e = 0; e < 4; e++)
                this.K.lost[e] ||
                    this._wear("strut_", e, (t - __ctx.BODY_CONTACT_PARAMS.landAt) * (e < 2 ? 0.055 : 0.035) * this.k);
    }
    _wear(t, e, i) {
        let n = this.faults, r = t + __ctx.yn[e];
        (n.hurt(r, n.h[r] + i), n.apply());
    }
    cabin(t) {
        this.blow += t;
    }
    end(t) {
        let e = this.v, i = this.frame;
        if (!this.on) {
            this.parts && this.parts.any && this.parts.update(t);
            return;
        }
        if ((i.awake && this._contact(t), this.tread.end(t), this.crash > 0)) {
            this.crash -= t;
            let n = i.awake && i.csum > 0;
            ((this.touchT = n ? this.touchT + t : 0),
                e.upY < 0.75 &&
                    e.speed > 0.5 &&
                    e.airTime < 1.5 &&
                    (this.crash = Math.max(this.crash, 0.3)),
                e.airTime > 0.1 &&
                    e.speed > 6 &&
                    (this.crash = Math.max(this.crash, 0.2)),
                n &&
                    (e.speed > 0.4 || Math.hypot(e.w[0], e.w[1], e.w[2]) > 0.4) &&
                    (this.crash = Math.max(this.crash, 0.25)));
        }
        if ((i.awake &&
            this.ns === 0 &&
            this.crash <= 0 &&
            this.idle > 0.3 &&
            this._rest(),
            this.perch))
            this._perched();
        else if (i.awake)
            if (e.speed < 0.05 &&
                Math.abs(e.w[0]) + Math.abs(e.w[1]) + Math.abs(e.w[2]) < 0.05 &&
                e.throttle < 0.05) {
                if ((this.stillT += t) > 0.5) {
                    if (((this.crash = 0), this._rest(), this.tread.on)) {
                        ((this.perch = !0), this._hold(this.still));
                        return;
                    }
                    let n = this.lean, r = Math.hypot(n[3], n[5]);
                    this.ns &&
                        this.idle < 0.1 &&
                        r > 0.7 &&
                        ((n[3] /= r), (n[5] /= r), this._arm(), (this.leans = !0));
                }
            }
            else
                this.stillT = 0;
        (this.K.on && this.faults.update(t),
            this.skin && this.skin.step(e, this.obs, this.ns),
            this.parts && this.parts.update(t));
    }
    _contact(t) {
        let e = this.v, i = this.frame, n = i.csum, r = e.M, o = e.v;
        if (n > 0) {
            let a = i.cp[0] / n, l = i.cp[1] / n, h = i.cp[2] / n, c = i.cn, f = Math.hypot(c[0], c[1], c[2]) || 1, u = c[0] / f, p = c[1] / f, g = c[2] / f, m = Math.hypot(i.cq[0], i.cq[1], i.cq[2]) / r, d = i.lastOb, v = d ? (d.ghost ? null : d) : null, x = a - e.cg[0], b = l - e.cg[1], y = h - e.cg[2], w = e.w, S = this.v0[0] + w[1] * y - w[2] * b, M = this.v0[1] + w[2] * x - w[0] * y, _ = this.v0[2] + w[0] * b - w[1] * x, T = -(S * u + M * p + _ * g), E = Math.sqrt(Math.max(0, S * S + M * M + _ * _ - T * T));
            if (this.idle > 0.12 && T > 0.6) {
                let D = e._ev("hit", v ? T / 16 : T / 20, a, l, h, u, p, g, {
                    solid: v,
                    dv: Math.min(T, 1.1 * T),
                    speed: T,
                    structure: !0,
                });
                (D && !v && (D.surf = e.bs[0]), (this.peak = 0));
            }
            let k = this.lean;
            ((k[0] = a),
                (k[1] = l),
                (k[2] = h),
                (k[3] = u),
                (k[5] = g),
                (this.idle = 0),
                (this.crunchSum += Math.max(0, m - 11 * t)),
                (this.crunchT -= t),
                (this.pulse = Math.max(this.pulse, m / t)));
            let z = m / t;
            (z > this.peak && (this.peak = z),
                this.crunchT <= 0 &&
                    ((this.crunchT = 0.033),
                        this.crunchSum > 0.12 &&
                            e._ev("crunch", this.crunchSum / 3, a, l, h, u, p, g, {
                                dv: this.crunchSum,
                                solid: v,
                                speed: T,
                                slide: E,
                                surf: v ? void 0 : e.bs[0],
                            }),
                        (this.crunchSum = 0)),
                (this.slideT -= t),
                E > 1.5 &&
                    this.slideT <= 0 &&
                    ((this.slideT = 0.06),
                        e._ev("scrape", E / 25, a, l, h, u, p, g, {
                            solid: v,
                            speed: E,
                            surf: v ? void 0 : e.bs[0],
                            steel: !0,
                        })),
                (this.blow += Math.abs(m)));
        }
        else
            ((this.idle += t), (this.crunchT = 0));
        if (((this.blow *= Math.exp(-t / 0.09)),
            this.blow > __ctx.BODY_CONTACT_PARAMS.stallAt &&
                (this.faults.knock(this.blow), (this.blow = 0)),
            i.nDead !== this.nDead || (i.held && (e.tick & 7) === 0))) {
            (i.nDead !== this.nDead && (this.dirty = !0), (this.nDead = i.nDead));
            let a = i.detach();
            for (; this.shedSeen < a.length; this.shedSeen++)
                ((this.dirty = !0),
                    this.parts && this.parts.shed(a[this.shedSeen]));
        }
        ((n > 0 || this.tread.on) && i.damaged && (this.dirty = !0),
            this.dirty &&
                ((e.tick & 3) === 0 || n === 0) &&
                ((this.dirty = !1),
                    this.version++,
                    this.faults.crush(),
                    this._shape()));
    }
    _shape() {
        let t = this.v, e = this.frame, i = this.out;
        if (!this.binds) {
            this.binds = [];
            for (let l = 0; l < t.bn; l++)
                this.binds.push(e.bind([t.bx0[l], t.by0[l] + t.cgY, t.bz0[l] + t.cgZ], 3));
        }
        for (let l = 0; l < t.bn; l++)
            (l > 1 && l < 6) ||
                (e.sample(this.binds[l], i) > 0 &&
                    ((t.bx[l] = t.bx0[l] + Tl(i[0], -0.6, 0.6)),
                        (t.by[l] = t.by0[l] + Tl(i[1], -0.4, 0.4)),
                        (t.bz[l] = t.bz0[l] + Tl(i[2], -1.2, 1.2))));
        let n = -9, r = 9, o = e.u, a = e.p;
        for (let l = 0; l < e.n; l++) {
            if (e.gone[l] || e.kind[l] !== 0)
                continue;
            let h = a[l * 3 + 2] + o[l * 3 + 2];
            (h > n && (n = h), h < r && (r = h));
        }
        ((t.boxF = Tl(n + 0.11, 0.8, t.boxF0 + 0.15)),
            (t.boxR = Tl(r - 0.11, t.boxR0 - 0.15, -0.8)));
    }
    _hold(t) {
        let e = this.v;
        (t.set(e.cg),
            t.set(e.q, 3),
            t.set(e.comp, 7),
            (t[11] = e.throttle),
            (t[12] = e.brake),
            (t[13] = e.handbrake),
            (t[14] = e.steerAngle),
            (t[15] = e.gear));
    }
    _perched() {
        let t = this.v, e = this.still;
        for (let i = 0; i < 3; i++)
            ((t.cg[i] = e[i]), (t.v[i] = t.w[i] = 0));
        for (let i = 0; i < 4; i++)
            ((t.q[i] = e[3 + i]), (t.comp[i] = e[7 + i]), (t.cd[i] = 0));
        ((t.speed = 0),
            (Math.abs(t.throttle - e[11]) +
                Math.abs(t.brake - e[12]) +
                Math.abs(t.handbrake - e[13]) +
                Math.abs(t.steerAngle - e[14]) >
                0.03 ||
                t.gear !== e[15]) &&
                ((this.perch = !1), (this.stillT = 0), this.frame.wake(t)));
    }
    _arm() {
        let { cg: t, q: e } = this.v, i = this.lean, [n, r, o, a] = e, l = i[0] - t[0], h = i[1] - t[1], c = i[2] - t[2];
        ((i[6] =
            (1 - 2 * (r * r + o * o)) * l +
                2 * (n * r + a * o) * h +
                2 * (n * o - a * r) * c),
            (i[7] =
                2 * (n * r - a * o) * l +
                    (1 - 2 * (n * n + o * o)) * h +
                    2 * (r * o + a * n) * c),
            (i[8] =
                2 * (n * o + a * r) * l +
                    2 * (r * o - a * n) * h +
                    (1 - 2 * (n * n + r * r)) * c));
    }
    _rest() {
        let t = this.frame;
        (this.at.set(this.v.cg),
            this.at.set(this.v.q, 3),
            t.sleep(),
            (this.pulse = 0),
            t.damaged ? (this.faults.crush(), this._shape()) : t.u.fill(0));
    }
    repair(t) {
        let e = this.v, i = this.frame;
        if (t) {
            let n = [], r = new Set(), o = new Set(), a = new Set();
            for (let l of t) {
                let h = WE[l];
                h
                    ? (n.push(...h.ids),
                        h.zone !== void 0 && r.add(h.zone),
                        h.solid && a.add(h.solid))
                    : n.push(l);
                let c = /^corner_(..)$/.exec(l);
                c && o.add(__ctx.yn.indexOf(c[1]));
            }
            (i.damaged && (r.size || o.size || a.size) && i.mend(r, o, a),
                this.faults.repair(n),
                this.skin && this.skin.repair(r, t),
                this.parts && this.parts.repair(t),
                i.damaged
                    ? (this.faults.crush(), this._shape())
                    : (e.bx.set(e.bx0),
                        e.by.set(e.by0),
                        e.bz.set(e.bz0),
                        (e.boxF = e.boxF0),
                        (e.boxR = e.boxR0)),
                this.faults.sync());
        }
        else {
            (i.repair(),
                this.faults.repair(),
                (this.nDead = 0),
                (this.shedSeen = 0),
                (this.crash = 0));
            for (let n of this.ghosts)
                n.t = 0;
            (e.bx.set(e.bx0),
                e.by.set(e.by0),
                e.bz.set(e.bz0),
                (e.boxF = e.boxF0),
                (e.boxR = e.boxR0));
            for (let n of Object.keys(e.damage))
                e.damage[n] = 0;
            for (let n of e.wheels)
                n.bent = 0;
            (this.skin && this.skin.repair(), this.parts && this.parts.repair());
        }
        this.version++;
    }
    save() {
        if (this.clean && !(this.parts && this.parts.any))
            return null;
        let t = this.frame;
        return (t.measure(),
            {
                v: 1,
                frame: t.damaged ? t.save() : null,
                faults: this.faults.save(),
                zones: Array.from(t.zoneCrush, (e) => Math.round(e * 1e3) / 1e3),
                parts: this.parts ? this.parts.save() : {},
                skin: this.skin ? this.skin.save() : null,
            });
    }
    load(t, e) {
        (this._load(t), t && t.v === 1 && e && e.length && this.repair(e));
    }
    _load(t) {
        (this.repair(),
            !(!t || t.v !== 1) &&
                (t.frame && this.frame.load(t.frame),
                    (this.nDead = this.frame.nDead),
                    this.faults.load(t.faults),
                    this.skin && t.skin && this.skin.load(t.skin),
                    this.parts && t.parts && this.parts.load(t.parts),
                    this.frame.damaged && this._shape()));
    }
};
}
