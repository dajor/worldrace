// @ts-nocheck
export function init(__ctx: any): void {
function kT(s, t, e, i, n) {
    let r = e >= 0 ? 0 : 1;
    switch (s.name) {
        case "lamp_head":
            return t === "lamp_pod"
                ? __ctx.ye.POD
                : t === "bumper_F"
                    ? __ctx.ye.FOGLAMP
                    : __ctx.ye.HEAD_L + r;
        case "lamp_tail":
            return __ctx.ye.TAIL_L + r;
        case "lamp_brake":
            return i > -1 ? __ctx.ye.PLAIN : __ctx.ye.BRAKE_L + r;
        case "lamp_reverse":
            return __ctx.ye.REV_L + r;
        case "lamp_indicator":
        case "lamp_amber":
            return __ctx.ye.IND_L + r;
        case "primer":
            return __ctx.Tx.test(t || "") ? __ctx.ye.STRUCT : __ctx.ye.INNER;
        case "lamp_pod_glass":
            return __ctx.ye.POD;
        case "glass_lamp":
            return t === "bumper_F" ? __ctx.ye.FOGLAMP : i > 0 ? __ctx.ye.HEAD_L + r : __ctx.ye.PLAIN;
        case "chrome":
            return t === "lamp_pod" && n > 0.25 ? __ctx.ye.POD : __ctx.ye.PLAIN;
        case "screen":
            return __ctx.ye.SCREEN;
        case "gauge":
            return __ctx.ye.GAUGE;
        case "tyre_letter":
            return __ctx.ye.LETTER;
        case "mudflap":
            return __ctx.ye.FLAP;
        default:
            return s.map ? __ctx.ye.ATLAS : __ctx.ye.PLAIN;
    }
}
var ld = class {
    constructor() {
        ((this.p = []),
            (this.n = []),
            (this.u = []),
            (this.r = []),
            (this.a = []),
            (this.b = []),
            (this.c = []),
            (this.i = []),
            (this.w = []),
            (this.k = []),
            (this.count = 0));
    }
    geometry() {
        let t = new __ctx.Ci(), e = (n, r) => new __ctx.qe(new Float32Array(n), r), i = (n) => new __ctx.qe(new Uint8Array(n), 4, !0);
        return (t.setAttribute("position", e(this.p, 3)),
            t.setAttribute("normal", e(this.n, 3)),
            t.setAttribute("uv", e(this.u, 2)),
            t.setAttribute("aRest", e(this.r, 3)),
            t.setAttribute("aA", i(this.a)),
            t.setAttribute("aB", i(this.b)),
            t.setAttribute("aC", i(this.c)),
            this.k.length &&
                (t.setAttribute("aN", new __ctx.qe(new Uint16Array(this.k), 4)),
                    t.setAttribute("aW", new __ctx.qe(new Uint8Array(this.w), 4, !0))),
            t.setIndex(this.count > 65535
                ? new __ctx.qe(new Uint32Array(this.i), 1)
                : new __ctx.qe(new Uint16Array(this.i), 1)),
            t.computeBoundingSphere(),
            t.computeBoundingBox(),
            t);
    }
}, Ls = (s) => Math.max(0, Math.min(255, Math.round(s * 255)));
function am(s, { id: t, low: e = !1, skin: i = null } = {}) {
    let n = s.scene;
    (n.updateMatrixWorld(!0), __ctx.ad.copy(n.matrixWorld).invert());
    let r = new Map(), o = {}, a = { livery: null, gloss: null, cabin: null, screen: null }, l = 0, h = (c, f) => {
        let u = r.get(c);
        return (u ||
            ((u = {
                name: c,
                pos: new __ctx._t(),
                quat: new __ctx.vi(),
                buckets: {},
                extras: f ? f.userData : {},
            }),
                f &&
                    __ctx._x.multiplyMatrices(__ctx.ad, f.matrixWorld)
                        .decompose(u.pos, u.quat, __ctx.Gn),
                r.set(c, u)),
            u);
    };
    (n.traverse((c) => {
        /^(cam_|exhaust_|head_[LR]$|pod_\d|grip_)/.test(c.name) &&
            (o[c.name] = new __ctx._t().setFromMatrixPosition(__ctx._x.multiplyMatrices(__ctx.ad, c.matrixWorld)));
    }),
        n.traverse((c) => {
            if (!c.isMesh)
                return;
            let f = c.material, u = f.name, p = null, g = null, m = null, d = __ctx.TT.has(u), v = !1;
            for (let dt = c; dt && dt !== n; dt = dt.parent)
                (!p && __ctx.Sx.has(dt.name) && ((p = dt.name), (g = dt)),
                    !m &&
                        (__ctx.Sx.has(dt.name) ||
                            (i && i.index.has(dt.name)) ||
                            /^(bumper_[FR]|bonnet|wing_R|mirror_[LR])$/.test(dt.name)) &&
                        (m = dt.name),
                    (__ctx.ET.has(dt.name) || dt.name.startsWith("needle_")) && (d = !0),
                    (dt.name === "windscreen" || dt.name === "glass_windscreen") &&
                        (v = !0));
            (u !== "primer" && __ctx.Tx.test(m || "") && (d = !1),
                p === "lamp_pod" && i && i.index.has(p) && ((p = null), (g = null)));
            let x = h(p || "body", g), b = p && p.startsWith("wheel_"), y = p && p.startsWith("brake_"), w = u === "paint"
                ? "paint"
                : __ctx.AT.has(u)
                    ? "glass"
                    : u === "screen" && f.map
                        ? "screen"
                        : "multi";
            u === "paint"
                ? ((a.livery = f.map || a.livery),
                    (a.gloss = f.roughnessMap || a.gloss),
                    (a.side = f.side))
                : w === "screen"
                    ? (a.screen = f.map)
                    : f.map && (a.cabin = f.map);
            let S = p && p.startsWith("mudflap_") && u === "metal", M = S ? h("body", null) : x, _ = c.geometry, T = _.attributes.position, E = _.attributes.normal, k = _.attributes.uv, z = _.attributes.color, D = T.count, R = new __ctx.Pe().multiplyMatrices(__ctx.ad, c.matrixWorld), I = new __ctx.Pe().compose(M.pos, M.quat, __ctx.Gn.set(1, 1, 1)).invert(), C = new __ctx.Pe().multiplyMatrices(I, R);
            __ctx.Ex.getNormalMatrix(C);
            let A = new __ctx.Ze().getNormalMatrix(R), L = null;
            b && !e && u !== "rubber" && u !== "tyre_letter" && (L = 1);
            let O = (dt) => M.buckets[dt] || (M.buckets[dt] = new ld()), N = p && p.startsWith("mudflap_") ? 0.62 : 1, H = f.color || __ctx.RT.set(1, 1, 1), q = Math.sqrt(H.r) * N, K = Math.sqrt(H.g) * N, W = Math.sqrt(H.b) * N, Y = f.roughness ?? 0.5, j = f.metalness ?? 0, Z = f.clearcoat ?? 0, $ = new Float32Array(D * 3), Q = new Float32Array(D * 3), J = new Float32Array(D * 3), lt = new Uint8Array(D), et = null;
            for (let dt = 0; dt < D; dt++) {
                (__ctx.Gn.fromBufferAttribute(T, dt).applyMatrix4(C),
                    $.set([__ctx.Gn.x, __ctx.Gn.y, __ctx.Gn.z], dt * 3),
                    __ctx.Gn.fromBufferAttribute(T, dt).applyMatrix4(R),
                    J.set([__ctx.Gn.x, __ctx.Gn.y, __ctx.Gn.z], dt * 3),
                    __ctx.io.fromBufferAttribute(E, dt).applyMatrix3(A).normalize());
                let ft = kT(f, m, __ctx.Gn.x, __ctx.Gn.z, __ctx.io.z);
                if ((w === "glass" &&
                    ft === 0 &&
                    (v ||
                        (!e &&
                            t === "halden" &&
                            __ctx.io.z > 0.25 &&
                            Math.abs(__ctx.io.x) < 0.5 &&
                            __ctx.Gn.z > 0.1 &&
                            __ctx.Gn.y > 0.85)) &&
                    (ft = __ctx.ye.SCREENGLASS),
                    t === "tarn" &&
                        u === "chrome" &&
                        (m === "lamp_HL" || m === "lamp_HR") &&
                        Math.hypot(T.getX(dt) * R.elements[0], T.getY(dt) * R.elements[5]) < 0.032 &&
                        (ft = m === "lamp_HL" ? __ctx.ye.HEAD_L : __ctx.ye.HEAD_R),
                    __ctx.io.fromBufferAttribute(E, dt).applyMatrix3(__ctx.Ex).normalize(),
                    Q.set([__ctx.io.x, __ctx.io.y, __ctx.io.z], dt * 3),
                    y && u === "metal")) {
                    let Vt = Math.hypot(__ctx.Gn.y - x.pos.y, __ctx.Gn.z - x.pos.z);
                    Vt > 0.055 && Vt < 0.175 && Math.abs(__ctx.io.x) > 0.6 && (ft = __ctx.ye.DISC);
                }
                (b &&
                    (ft =
                        u === "rubber"
                            ? __ctx.ye.TYRE
                            : u === "tyre_letter"
                                ? __ctx.ye.LETTER
                                : ft === __ctx.ye.ATLAS
                                    ? Math.hypot($[dt * 3 + 1], $[dt * 3 + 2]) > 0.215
                                        ? __ctx.ye.LETTER
                                        : __ctx.ye.ATLAS
                                    : __ctx.ye.RIM),
                    (lt[dt] = ft));
            }
            if (i && M.name === "body") {
                let dt = s.parser.associations.get(c);
                et = dt ? i.bind(dt.meshes, dt.primitives ?? 0, J, D) : null;
            }
            let B = __ctx.sm.test(m || "") ? 128 : 0, xt = _.index, yt = (xt ? xt.count : D) / 3;
            l += yt;
            let it = {}, at = (dt, ft, Vt) => {
                let It = O(dt), G = dt + Vt, P = it[G] || (it[G] = new Int32Array(D).fill(-1));
                if (P[ft] < 0) {
                    P[ft] = It.count++;
                    let F = ft * 3;
                    (It.p.push($[F], $[F + 1], $[F + 2]),
                        It.n.push(Q[F], Q[F + 1], Q[F + 2]),
                        It.r.push(J[F], J[F + 1], J[F + 2]),
                        It.u.push(k ? k.getX(ft) : 0, k ? k.getY(ft) : 0));
                    let X = z ? z.getX(ft) : 1, tt = Vt === __ctx.ye.LETTER && f.map;
                    if ((It.a.push(...(w === "paint"
                        ? [255, 255, 255]
                        : tt
                            ? [225, 222, 210]
                            : [Ls(q), Ls(K), Ls(W)]), Ls(X)),
                        It.b.push(Ls(Y), Ls(j), Ls(Z), w === "multi" && f.map && !tt && Vt === __ctx.ye.RIM
                            ? __ctx.ye.ATLAS
                            : Vt),
                        i && M.name === "body")) {
                        let ot = ft * 4;
                        et
                            ? (It.k.push(et.N[ot], et.N[ot + 1], et.N[ot + 2], et.N[ot + 3]),
                                It.w.push(et.W[ot], et.W[ot + 1], et.W[ot + 2], et.W[ot + 3]))
                            : (It.k.push(0, 0, 0, 0), It.w.push(0, 0, 0, 0));
                    }
                    It.c.push(et && et.part[ft] ? et.part[ft] + B : 0, d ? 0 : 255, b ? 255 : 0, w === "glass" ? Ls(f.opacity) : 0);
                }
                It.i.push(P[ft]);
            };
            for (let dt = 0; dt < yt; dt++) {
                let ft = xt ? xt.getX(dt * 3) : dt * 3, Vt = xt ? xt.getX(dt * 3 + 1) : dt * 3 + 1, It = xt ? xt.getX(dt * 3 + 2) : dt * 3 + 2, G = w;
                if (L) {
                    let F = ($[ft * 3 + 1] + $[Vt * 3 + 1] + $[It * 3 + 1]) / 3, X = ($[ft * 3 + 2] + $[Vt * 3 + 2] + $[It * 3 + 2]) / 3;
                    Math.hypot(F, X) < (x.rimR ||= IT(c.parent || c)) * 0.93 &&
                        (G = "spokes");
                }
                G === "paint" && b && (G = "multi");
                let P = lt[ft] === lt[Vt] || lt[ft] === lt[It] ? lt[ft] : lt[Vt];
                (at(G, ft, P), at(G, Vt, P), at(G, It, P));
            }
        }),
        !e && r.get("body")?.buckets.multi && CT(r.get("body").buckets.multi));
    for (let c of r.values()) {
        c.geo = {};
        for (let f in c.buckets)
            c.geo[f] = c.buckets[f].geometry();
        (c.geo.spokes &&
            (c.disc = LT(c.geo.spokes, Math.sign(c.pos.x) || 1, c.rimR)),
            delete c.buckets);
    }
    return { parts: r, empties: o, maps: a, tris: l };
}
function CT(s) {
    let t = s.i, e = s.p, i = t.length / 3, n = new Uint8Array(i), r = new Uint32Array(257), o = new Uint32Array(t.length);
    for (let a = 0; a < i; a++) {
        let l = t[a * 3] * 3;
        r[(n[a] = Math.min(255, (Math.hypot(e[l] - 0.37, e[l + 1] - 1.12, e[l + 2] + 0.25) * 5) | 0)) + 1]++;
    }
    for (let a = 0; a < 256; a++)
        r[a + 1] += r[a];
    for (let a = 0; a < i; a++) {
        let l = r[n[a]]++ * 3;
        ((o[l] = t[a * 3]), (o[l + 1] = t[a * 3 + 1]), (o[l + 2] = t[a * 3 + 2]));
    }
    s.i = o;
}
function IT(s) {
    let t = 0;
    return (s.traverse((e) => {
        if (e.isMesh && e.material.name === "rim") {
            let i = e.geometry.attributes.position, n = e.matrixWorld.getMaxScaleOnAxis();
            for (let r = 0; r < i.count; r += 3)
                t = Math.max(t, Math.hypot(i.getY(r), i.getZ(r)) * n);
        }
    }),
        t || 0.2);
}
function LT(s, t, e) {
    let r = new Float32Array(9600).fill(-9), o = new Float32Array(9600 * 3), a = s.attributes.position.array, l = s.attributes.normal.array, h = s.attributes.aA.array, c = s.index.array, f = e * 0.93;
    for (let d = 0; d < c.length; d += 3) {
        let v = c[d] * 3, x = c[d + 1] * 3, b = c[d + 2] * 3;
        if ((l[v] + l[x] + l[b]) * t < 0.3)
            continue;
        let y = Math.max(Math.hypot(a[x + 1] - a[v + 1], a[x + 2] - a[v + 2]), Math.hypot(a[b + 1] - a[v + 1], a[b + 2] - a[v + 2]), Math.hypot(a[b + 1] - a[x + 1], a[b + 2] - a[x + 2])), w = Math.min(60, Math.ceil(y / 0.0016) + 1);
        for (let S = 0; S <= w; S++)
            for (let M = 0; M <= w - S; M++) {
                let _ = S / w, T = M / w, E = 1 - _ - T, k = a[v + 1] * E + a[x + 1] * _ + a[b + 1] * T, z = a[v + 2] * E + a[x + 2] * _ + a[b + 2] * T, D = (a[v] * E + a[x] * _ + a[b] * T) * t, R = Math.hypot(k, z);
                if (R >= f)
                    continue;
                let I = (((R / f) * 40) | 0) * 240 +
                    (((((Math.atan2(z, k) / 6.28319 + 1) % 1) * 240) | 0) % 240);
                if (D > r[I]) {
                    r[I] = D;
                    for (let C = 0; C < 3; C++)
                        o[I * 3 + C] =
                            (h[c[d] * 4 + C] / 255) ** 2 *
                                (0.35 + (0.65 * h[c[d] * 4 + 3]) / 255);
                }
            }
    }
    let u = [], p = 0;
    for (let d = 0; d < 40; d++) {
        let v = -9;
        for (let w = 0; w < 240; w++)
            v = Math.max(v, r[d * 240 + w]);
        let x = 0, b = 0, y = [0, 0, 0];
        for (let w = 0; w < 240; w++) {
            let S = d * 240 + w;
            if (r[S] > v - 0.035) {
                (x++, (b += r[S]));
                for (let M = 0; M < 3; M++)
                    y[M] += o[S * 3 + M];
            }
        }
        u.push(x
            ? { x: (p = b / x), cov: x / 240, c: y.map((w) => w / x) }
            : { x: p, cov: 0, c: [0, 0, 0] });
    }
    for (let d = 0; d < 2; d++)
        for (let v = 1; v < 39; v++)
            ((u[v].x = (u[v - 1].x + 2 * u[v].x + u[v + 1].x) / 4),
                (u[v].cov = (u[v - 1].cov + 2 * u[v].cov + u[v + 1].cov) / 4));
    let g = new ld(), m = 48;
    for (let d = 0; d <= 40; d++) {
        let v = u[Math.min(d, 39)], x = u[Math.max(0, d - 1)], b = u[Math.min(39, d + 1)], y = (b.x - x.x) / ((2 * f) / 40), w = Math.hypot(1, y), S = (d / 40) * f;
        for (let M = 0; M <= m; M++) {
            let _ = (M / m) * 6.28319, T = Math.cos(_), E = Math.sin(_);
            if ((g.p.push((v.x + 0.002) * t, T * S, E * S),
                g.n.push(t / w, (-y / w) * T, (-y / w) * E),
                g.u.push(0, 0),
                g.r.push(0, T * S, E * S),
                g.a.push(...v.c.map((k) => Ls(Math.sqrt(k))), 255),
                g.b.push(Ls(0.42), 0, Ls(0.3), __ctx.ye.RIM),
                g.c.push(0, 255, 255, Ls(v.cov)),
                g.count++,
                d && M)) {
                let k = d * (m + 1) + M, z = k - m - 1;
                g.i.push(...(t > 0
                    ? [k, z, k - 1, k - 1, z, z - 1]
                    : [k, k - 1, z, k - 1, z - 1, z]));
            }
        }
    }
    return g.geometry();
}
var ba = () => new __ctx._t(), Fl = ba(), cd = ba(), Pl = ba(), ya = new __ctx.vi(), zT = new __ctx.vi(), FT = new __ctx._t(1, 0, 0), PT = ["FL", "FR", "RL", "RR"], hd = class {
    constructor(t, e) {
        let i = (r) => new __ctx._t(...r), n = t.susp;
        this.c = PT.map((r) => {
            let o = n[r], a = (f, u) => {
                let p = t.parts[f + "_" + r];
                return p && p.mounts[u] ? i(p.mounts[u].p) : null;
            }, l = (t.parts["brake_" + r] || { mounts: [] }).mounts.find((f) => f.to === "strut_" + r), h = i(o.hub), c = (f) => i(f).sub(h);
            return {
                hub: h,
                list: [
                    {
                        i: e.get("arm_" + r),
                        in: i(o.armIn[0]).add(i(o.armIn[1])).multiplyScalar(0.5),
                        out: c(o.ball),
                        d: ba(),
                        spin: !1,
                    },
                    {
                        i: e.get("strut_" + r),
                        in: i(o.strutTop),
                        out: c(l ? l.p : [o.ball[0], o.hub[1] + 0.09, o.hub[2]]),
                        d: ba(),
                        spin: !1,
                    },
                    {
                        i: e.get("rod_" + r),
                        in: i(o.rodIn),
                        out: c(o.rodOut),
                        d: ba(),
                        spin: !1,
                        rack: r[0] === "F",
                    },
                    {
                        i: e.get("shaft_" + r),
                        in: a("shaft", 0) ||
                            i([Math.sign(o.hub[0]) * 0.14, o.hub[1], o.hub[2]]),
                        out: c((a("shaft", 1) || h).toArray()),
                        d: ba(),
                        spin: !0,
                    },
                ].filter((f) => f.i !== void 0),
            };
        });
        for (let r of this.c)
            for (let o of r.list)
                o.d.copy(r.hub).add(o.out).sub(o.in).normalize();
    }
    set(t, e, i, n, r, o, a) {
        for (let l of this.c[e].list) {
            if (a && a[l.i])
                continue;
            let h = l.i * 8;
            (cd.copy(l.out).applyQuaternion(n).add(i),
                (cd.y -= r),
                Fl.copy(l.in),
                l.rack && (Fl.x += cd.x - (l.out.x + this.c[e].hub.x)),
                Pl.copy(cd).sub(Fl).normalize(),
                ya.setFromUnitVectors(l.d, Pl),
                l.spin && ya.multiply(zT.setFromAxisAngle(FT, o)),
                Pl.copy(l.in).applyQuaternion(ya),
                (t[h] = Fl.x - Pl.x),
                (t[h + 1] = Fl.y - Pl.y),
                (t[h + 2] = Fl.z - Pl.z),
                (t[h + 3] = 1),
                (t[h + 4] = ya.x),
                (t[h + 5] = ya.y),
                (t[h + 6] = ya.z),
                (t[h + 7] = ya.w));
        }
    }
};
var Zi = 512, Js = null;
function Rn(s, t, e) {
    let i = Math.imul(s, 374761393) ^
        Math.imul(t, 668265263) ^
        Math.imul(e, 1274126177);
    return ((i = Math.imul(i ^ (i >>> 13), 1274126177)),
        ((i ^ (i >>> 16)) >>> 0) / 4294967296);
}
__ctx.Rn = Rn;
function Dl(s, t, e, i, n) {
    let r = new Float32Array(t * e);
    for (let l = 0; l < e; l++)
        for (let h = 0; h < t; h++)
            r[l * t + h] = Rn(h, l, i);
    let o = new Float32Array(Zi), a = new Int32Array(Zi);
    for (let l = 0; l < Zi; l++) {
        let h = (l / Zi) * t, c = h | 0, f = h - c;
        ((a[l] = c), (o[l] = f * f * (3 - 2 * f)));
    }
    for (let l = 0; l < Zi; l++) {
        let h = (l / Zi) * e, c = h | 0, f = h - c, u = f * f * (3 - 2 * f), p = c * t, g = ((c + 1) % e) * t;
        for (let m = 0; m < Zi; m++) {
            let d = a[m], v = (d + 1) % t, x = o[m];
            s[l * Zi + m] +=
                n *
                    ((r[p + d] * (1 - x) + r[p + v] * x) * (1 - u) +
                        (r[g + d] * (1 - x) + r[g + v] * x) * u);
        }
    }
}
function lm(s, t = 0.02, e = 0.98) {
    let i = Float32Array.from(s).sort(), n = i[(i.length * t) | 0], r = i[(i.length * e) | 0];
    for (let o = 0; o < s.length; o++)
        s[o] = Math.max(0, Math.min(1, (s[o] - n) / (r - n)));
    return s;
}
function Qs() {
    if (Js)
        return Js;
    let s = () => new Float32Array(Zi * Zi), t = s(), e = s(), i = s(), n = s();
    for (let o = 0, a = 4, l = 1; o < 6; o++, a *= 2, l *= 0.52)
        Dl(t, a, a, 3 + o, l);
    for (let o = 0, a = 64, l = 1; o < 3; o++, a *= 2, l *= 0.7)
        Dl(e, a, a, 31 + o, l);
    (Dl(n, 5, 48, 51, 1),
        Dl(n, 9, 96, 52, 0.8),
        Dl(n, 16, 200, 53, 0.6),
        Dl(n, 32, 400, 54, 0.4));
    for (let o = 0; o < 2600; o++) {
        let a = Rn(o, 1, 71) * Zi, l = Rn(o, 2, 72) * Zi, h = 1.4 + 15 * Rn(o, 3, 73) ** 7 + 2 * Rn(o, 5, 74), c = 1 + Rn(o, 6, 75) * 0.9, f = Rn(o, 7, 76) * 3.14, u = Math.cos(f), p = Math.sin(f), g = Math.ceil(h * c);
        for (let m = -g; m <= g; m++)
            for (let d = -g; d <= g; d++) {
                let v = (d * u + m * p) / c, x = -d * p + m * u, b = Math.hypot(v, x) / h;
                if (b < 1) {
                    let y = ((((l + m) | 0) + Zi) % Zi) * Zi + ((((a + d) | 0) + Zi) % Zi);
                    i[y] = Math.max(i[y], 1 - b);
                }
            }
    }
    (lm(t), lm(e), lm(n));
    let r = new Uint8Array(Zi * Zi * 4);
    for (let o = 0; o < Zi * Zi; o++)
        ((r[o * 4] = t[o] * 255),
            (r[o * 4 + 1] = e[o] * 255),
            (r[o * 4 + 2] = i[o] * 255),
            (r[o * 4 + 3] = n[o] * 255));
    return ((Js = new __ctx.Wi(r, Zi, Zi)),
        (Js.wrapS = Js.wrapT = __ctx.gn),
        (Js.magFilter = __ctx.fi),
        (Js.minFilter = __ctx.Pi),
        (Js.generateMipmaps = !0),
        (Js.anisotropy = 8),
        (Js.needsUpdate = !0),
        Js);
}
__ctx.Qs = Qs;
var DT = () => {
    let s = new __ctx.$o(), t = new Uint8Array([0, 0, 0, 255]), e = () => {
        let i = new __ctx.Wi(t, 1, 1);
        return ((i.needsUpdate = !0), i);
    };
    return ((s.images = [e(), e(), e(), e(), e(), e()]),
        (s.needsUpdate = !0),
        s);
};
function Ax(s) {
    let t = (...e) => ({ value: new __ctx.We(...e) });
    return {
        uNoiseT: { value: Qs() },
        uCube: { value: DT() },
        uCubeP: t(0, 0.9, 0, 0),
        uW2C: { value: new __ctx.Pe() },
        uC2W: { value: new __ctx.Ze() },
        uBox: t(s.body.W / 2, s.body.L / 2, 0.33, 0),
        uAxle: t(s.wheelbase / 2, -s.wheelbase / 2, s.body.L / 2, s.body.H),
        uDirt: t(0, 0, 0, 0),
        uDustCol: { value: new __ctx.Ae(0.42, 0.33, 0.24) },
        uLamp: { value: Array.from({ length: __ctx.gh }, () => new __ctx._t()) },
        uShell: { value: new __ctx.Ae(0.31, 0.32, 0.32) },
        uInside: { value: 0 },
        uNightIn: { value: 0 },
        uHeadR: t(0, 0, 0, 0),
        uWipe: { value: [new __ctx.We(0, 0, 0, -1), new __ctx.We(0, 0, 0, -1)] },
        uWipeA: t(-1, 1, -1, 1),
        uScreen: t(1, 0.5, 0.8, 0.5),
        uCrack: {
            value: [new __ctx.We(0, 0, 0, 0), new __ctx.We(0, 0, 0, 0), new __ctx.We(0, 0, 0, 0)],
        },
    };
}
var NT = `
attribute vec3 aRest; attribute vec4 aA, aB, aC; varying vec3 vRest, vNo; varying vec4 vA_, vB_, vC_;
#ifdef WHEEL
uniform vec4 uWheel, uBox; varying vec3 vTy;
// a tyre without air: flat where it meets the ground, the walls pushed out and folded there, the tread wandering on the rim
vec3 flatTyre(vec3 p){
  vec2 d = (transpose(mat3(modelMatrix)) * vec3(0., -1., 0.)).yz; d /= max(length(d), .01); float R = uBox.z, r = length(p.yz), h = dot(p.yz, d), g = R - .072 - .045 * clamp((uWheel.w - .4) / .6, 0., 1.), wall = clamp((r / R - .66) / .34, 0., 1.), low = smoothstep(g - .13, g + .02, h) * uWheel.z, s = p.x < 0. ? -1. : 1.;
  p.x += s * low * (.042 * sin(3.1416 * wall) + .016 * wall * wall); p.x += .010 * uWheel.z * wall * sin(atan(p.z, p.y) * 3. + 1.); p.yz -= d * max(h - g, 0.) * uWheel.z; return p;
}
#endif
#ifdef ARM
uniform vec4 uArm, uArmAx; uniform vec3 uArmO, uArmH; // angle; axis; a point on it; the hand (all in the arm's own frame)
vec3 armTurn(vec3 p, vec3 q, bool dir){ float w = smoothstep(uArm.y, uArm.z, dot(q, uArmH) / dot(uArmH, uArmH)); vec3 o = dir ? vec3(0.) : uArmO, r = p - o, k = uArmAx.xyz; float a = uArm.x * w, c = cos(a), s = sin(a); return o + r * c + cross(k, r) * s + k * dot(k, r) * (1. - c); }
#endif
`, OT = `
varying vec3 vRest, vNo; varying vec4 vA_, vB_, vC_;
#ifdef DEFORM
varying vec4 vDm; varying vec2 vPl; uniform float uDmg; // strain, scrape, torn off, state of the part | plastic, earth
${__ctx.rm}${__ctx.Mx}
// how far the metal under this pixel is stretched: larger root of G0^-1 G1, the metric before and after
float stretched(vec3 a, vec3 b, vec3 c, vec3 d){ float E = dot(a, a), F = dot(a, b), G = dot(b, b), e = dot(c, c), f = dot(c, d), g = dot(d, d), D = E * G - F * F; if (D < 1e-20) return 1.; float t = (G * e - 2. * F * f + E * g) / D, q = max(e * g - f * f, 0.) / D; return sqrt(.5 * (t + sqrt(max(t * t - 4. * q, 0.)))); }
#endif
uniform sampler2D uNoiseT; uniform samplerCube uCube; uniform vec4 uCubeP, uBox, uAxle, uDirt; uniform mat4 uW2C; uniform mat3 uC2W; uniform vec3 uShell, uDustCol, uLamp[${__ctx.gh}]; uniform float uInside, uNightIn; uniform vec4 uHeadR;
#ifdef GLOSS
uniform sampler2D uGloss;
#endif
#ifdef WHEEL
uniform vec4 uWheel; varying vec3 vTy; // blur 0..1, brake heat, flat, torn to shreds | place on the wheel
#endif
#ifdef GLASS
uniform vec4 uWipe[2], uWipeA, uScreen, uCrack[3];
#endif
float dirtExposure(vec3 p, vec3 n){
  float e = 0., side = smoothstep(.2, .8, abs(n.x));
  for (int i = 0; i < 2; i++) { float dz = (i == 0 ? uAxle.x : uAxle.y) - p.z, top = .30 + (i == 0 ? .5 : .62) * smoothstep(-.1, 1.7, dz), r = length(vec2(p.y - uBox.z, dz));
    e += side * .95 * smoothstep(top + .24, top - .32, p.y) * smoothstep(-.42, .3, dz) * exp(-max(dz, 0.) * .42) + .45 * side * smoothstep(.60, .37, r); }
  e = min(e, 1.1) + side * .4 * smoothstep(.62, .16, p.y);
  float back = smoothstep(.25, .85, -n.z) * smoothstep(-uAxle.z * .3, -uAxle.z * .8, p.z); e = max(e, back * (.60 + .55 * smoothstep(1.2, .35, p.y)));
  e += smoothstep(.4, .9, n.z) * .38 * smoothstep(.8, .2, p.y) + .07 + .13 * max(n.y, 0.);
  return min(e, 1.35);
}
// a: cover, c: colour, h: height for the bump
void carDirt(vec3 p, vec3 n, float e, out float a, out vec3 c, out float h){
  vec3 w = abs(n); vec2 q = w.x > max(w.y, w.z) ? p.zy : w.y > w.z ? p.xz : p.xy;
  vec4 s = texture2D(uNoiseT, q * .57 + .13), f = texture2D(uNoiseT, q * 2.3 + .41), g = texture2D(uNoiseT, q * 6.1);
  float nb = s.r * .62 + f.r * .38, d = uDirt.x;
  float film = e * d * (.22 + .78 * nb), thick = smoothstep(1.16 - d * .90, 1.50 - d * .80, e * .95 + (nb - .5) * .85);
  a = clamp(film * .62 + thick * .50, 0., .92) * (.84 + .32 * f.g); c = uDustCol * (.62 + .26 * g.r + .10 * thick); h = thick * nb * .35;
  float m = uDirt.y * e; if (m > .004) { vec4 f2 = texture2D(uNoiseT, q * 4.3 + .7), f3 = texture2D(uNoiseT, q * 9.7 + .2); float t = 1.13 - m * .80, sp = max(f2.b * .92, max(f3.b * .80, f.b * smoothstep(.55, 1.1, m))) * .62 + nb * .34 + f2.r * .24, k = smoothstep(t, t + .09, sp); a = max(a, k * (.80 + .18 * f3.g)); c = mix(c, uDustCol * vec3(.36, .33, .29) * (.65 + .7 * f3.r), k); h = max(h, k * (.25 + .6 * sp)); }
  float o = uDirt.z; if (o > .004) { float t = 1.12 - o * .92, v = e * .80 + (nb - .5) * .95 + (g.r - .5) * .22, k = smoothstep(t, t + .10, v); float pw = clamp(e * o * (.35 + .6 * f.r) * .55, 0., .7); a = max(max(a, pw), k); c = mix(vec3(.80, .84, .90), vec3(.88, .91, .95), k) * (.93 + .09 * g.r); h = k * (.5 + 1.1 * f.r + .5 * g.r); }
}
// what the ground leaves on a car that slid or rolled over it: clods and smears, a veil of dust around them
void carSoil(vec3 p, vec3 n, float s, inout float a, inout vec3 c, inout float h){
  vec3 w = abs(n); vec2 q = w.x > max(w.y, w.z) ? p.zy : w.y > w.z ? p.xz : p.xy;
  vec4 f = texture2D(uNoiseT, q * 1.35 + .31), g = texture2D(uNoiseT, q * vec2(3.1, 5.3) + .77), k = texture2D(uNoiseT, q * 14.3);
  float v = f.r * .48 + g.r * .34 + k.g * .18, t = .96 - s * .80, m = smoothstep(t, t + .17, v + (k.b - .5) * .14), film = min(s * 1.5, 1.) * (.30 + .52 * smoothstep(.2, .8, f.r * .65 + g.a * .35)) * (.94 + .12 * k.g);
  vec3 dry = uDustCol * (.80 + .10 * k.r + .08 * g.r), wet = uDustCol * vec3(.50, .46, .41) * (.62 + .34 * k.r + .34 * f.r); if (uDirt.w > .5) { dry = vec3(.80, .84, .90); wet = vec3(.86, .89, .94) * (.88 + .14 * k.r); }
  float o = clamp(max(film, m * (.80 + .18 * g.b)), 0., .97); c = mix(c, mix(dry, wet, m), clamp(o / max(max(a, o), .001), 0., 1.)); a = max(a, o); h = max(h, m * (.10 + .22 * k.r + .26 * g.r) * min(1., .0012 / max(length(fwidth(q)), 1e-5)));
}
vec3 bumpN(vec3 N, float h, vec3 G){ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, N), R2 = cross(N, sx); float det = dot(sx, R1); vec3 g = sign(det) * ((dFdx(h) + dot(G, dFdx(vRest))) * R1 + (dFdy(h) + dot(G, dFdy(vRest))) * R2) / max(abs(det), 1e-12); return normalize(N - g / sqrt(1. + dot(g, g) * .7)); }
float footprint(vec2 p){ vec2 d = abs(p) - uBox.xy + .35; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - .35; }
// light from the surroundings as the little cube camera above the roof saw them, bent so that the road lies where it is
vec3 localRefl(vec3 cp, vec3 rW, float rough){
  vec3 rC = (uW2C * vec4(rW, 0.)).xyz; float hg = max(cp.y + uBox.w, .02), t = rC.y < -.01 ? min(hg / -rC.y, 16.) : 16.;
  vec3 L = uC2W * (cp - uCubeP.xyz) + rW * t; vec3 c = min(textureLod(uCube, L, .25 + rough * 7.).rgb, vec3(60.));
  if (rC.y < 0.) c *= mix(.10, 1., smoothstep(-.35, .75, footprint(cp.xz + rC.xz * t) + rough * .4)) ; return c;
}
#ifdef GLASS
float craze(vec2 p){ // distance to the nearest edge between crumbs
  vec2 i = floor(p), f = p - i; float a = 9., b = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(x, y), h = i + g, o = fract(sin(vec2(dot(h, vec2(127.1, 311.7)), dot(h, vec2(269.5, 183.3)))) * 43758.5); float d = length(g + o - f); if (d < a) { b = a; a = d; } else b = min(b, d); }
  return b - a;
}
vec2 crackAt(vec2 d, float R, float px){ // line strength, haze. Straight runs with a few sharp kinks, as laminated glass breaks; never thinner than a pixel, only fainter
  float r = length(d); if (r > R) return vec2(0.); float a = atan(d.y, d.x) / 6.28319 + .5, l = 0., fade = smoothstep(R, R * .35, r);
  for (int k = 0; k < 3; k++) {
    float n = k == 0 ? 11. : k == 1 ? 23. : 41., id = floor(a * n), h = fract(sin(id * 91.7 + float(k) * 37.1) * 4375.85), seg = r * (5. + 4. * h) / max(R, .3) + h * 7., s0 = floor(seg), u = seg - s0;
    float k0 = fract(sin(s0 * 12.99 + id * 7.31 + float(k)) * 4375.85), k1 = fract(sin((s0 + 1.) * 12.99 + id * 7.31 + float(k)) * 4375.85), q = a * n - id - .5 + (mix(k0, k1, u) - .5) * .5, f = abs(q) / n * 6.28319 * r, w = k == 0 ? .0011 : .0007;
    l = max(l, (1. - smoothstep(w * .4, w + px, f)) * min(1., w * 1.6 / px) * (k == 0 ? 1. : .7) * step(r, R * (k == 0 ? .5 + .5 * h : k == 1 ? .25 + .5 * h : .08 + .3 * h)));
  }
  float rr = r * 12. / R + .8 * fract(sin(floor(a * 23.) * 57.3) * 4375.85), ring = abs(fract(rr) - .5) * R / 12.; l = max(l, (1. - smoothstep(.0003, .0008 + px, ring)) * min(1., .0012 / px) * .8 * step(.45, fract(sin(floor(rr) * 17.1 + floor(a * 23.) * 5.3) * 4375.85)) * smoothstep(R * .6, 0., r));
  return vec2(l * fade, smoothstep(R * .13, 0., r) * .75 + .04 * fade);
}
#endif
`, UT = `
vec4 vA = clamp(vA_, 0., 1.), vB = clamp(vB_, 0., 1.), vC = clamp(vC_, 0., 1.); // multisampled edges reach a little outside the triangle
int id = int(vB.a * 255. + .5); vec3 nObj = normalize(vNo); float ext = vC.y;
float roughnessFactor = vB.x, metalnessFactor = vB.y, coatF = vB.z, ao_ = vA.a;
vec3 worldV = normalize(uCam - vFogW), carV = (uW2C * vec4(worldV, 0.)).xyz, cp_ = (uW2C * vec4(vFogW, 1.)).xyz; float dent = 0., scr_ = 0.;
#ifdef DEFORM
{ vec3 ra = dFdx(vRest), rb = dFdy(vRest), pa = dFdx(vViewPosition), pb = dFdy(vViewPosition);
  if (uDmg > .5) { if (id >= ${__ctx.ye.INNER} && !gl_FrontFacing) discard; /* the inner side of a sheet lies 1 mm under the paint and would come through it in a bend */ dent = clamp(vDm.x, 0., 1.); scr_ = clamp(vDm.y, 0., 1.); if (vDm.w > 1.001) dent = scr_ = 0.; /* the film on a cracked screen */ if (max(dent, vDm.z) > .02) { float nz = texture2D(uNoiseT, vRest.zy * 3.1 + vRest.x * 2.3).r + .25 * texture2D(uNoiseT, vRest.xz * 11.7 + vRest.y * 7.).r; if (vDm.w < 1.001 && (vDm.z > .3 + .3 * nz || dent > .35 && stretched(ra, rb, pa, pb) > 2.3 + .8 * nz)) discard; } } }
#endif
#ifdef MULTI
  #ifdef USE_MAP
  vec3 atl = texture2D(map, vMapUv).rgb;
  diffuseColor.rgb = id == ${__ctx.ye.ATLAS} || id == ${__ctx.ye.GAUGE} ? atl : vA.rgb * vA.rgb;
  #else
  diffuseColor.rgb = vA.rgb * vA.rgb;
  #endif
  if (id == ${__ctx.ye.STRUCT}) { // rails, inner wings and the backs of the panels: grimy, darkest down low and inside a fold
    float g = textureLod(uNoiseT, vRest.zy * .83 + vRest.x * vec2(.61, .37), 1.5).r * .6 + textureLod(uNoiseT, vRest.xz * 3.7 + vRest.y * 2.9, 1.5).r * .4, k = smoothstep(.30, .72, g + .28 - vRest.y * .32);
    diffuseColor.rgb = mix(uShell * .8, vec3(.052, .046, .040) + uShell * .06, k * .78) * (1. - .3 * dent); roughnessFactor = mix(roughnessFactor, .92, k);
  }
  #ifdef DEFORM
  #endif
#endif
if (id >= ${__ctx.ye.HEAD_L} && id <= ${__ctx.ye.POD} || id == ${__ctx.ye.FOGLAMP}) ao_ = max(ao_, .8); // the bowl of a lamp is a mirror, not a hole
#ifdef GLOSS
  { vec3 gl = texture2D(uGloss, vMapUv).rgb; roughnessFactor *= gl.g; metalnessFactor *= gl.b; coatF *= gl.r; }
#endif
#ifdef WHEEL
  if (id == ${__ctx.ye.LETTER}) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12), uWheel.x * .9); }
  if (id == ${__ctx.ye.TYRE}) ao_ = mix(ao_, .8, uWheel.x * .8);
  if (id == ${__ctx.ye.RIM} && uWheel.w > .45) { // running on the edge of the rim: ground down to dull metal, dirt in the well
    float ra = length(vTy.yz) / uBox.z, k = smoothstep(.45, .9, uWheel.w), e = k * smoothstep(.555, .625, ra + .03 * texture2D(uNoiseT, vec2(atan(vTy.z, vTy.y) * .95493, vTy.x * 3.)).r); if (!gl_FrontFacing) { diffuseColor.rgb = mix(vec3(.10, .09, .08), diffuseColor.rgb, .25); ao_ *= .6; }
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .32, .30), e); metalnessFactor = mix(metalnessFactor, .75, e); roughnessFactor = mix(roughnessFactor, .5, e); coatF *= 1. - e;
  }
  if (uWheel.w > .12 && (id == ${__ctx.ye.TYRE} || id == ${__ctx.ye.LETTER})) { // pieces of tread go first, the wall with the bead last
    float an = atan(vTy.z, vTy.y), ra = length(vTy.yz) / uBox.z, nz = texture2D(uNoiseT, vec2(an * .31831, vTy.x * 1.4 + .3)).r * .72 + texture2D(uNoiseT, vec2(an * 1.90986, vTy.x * 6. + ra * 3.)).g * .28, th = uWheel.w * 1.12 - .16 - .42 * (1. - smoothstep(.72, .93, ra)) - .30 * (1. - smoothstep(.62, .72, ra));
    if (nz < th + .12 && nz > 0.) { if (nz < th) discard; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .15, .14), .6); }
  }
#endif
float dA = 0., dH = 0.; vec3 dC = vec3(0.);
if (ext > .5 && uDirt.x + uDirt.y + uDirt.z > .001) {
  #ifdef WHEEL
    bool ty = id == ${__ctx.ye.TYRE} || id == ${__ctx.ye.LETTER}; float ex = ty ? mix(.42, .16, smoothstep(.965, .99, length(vRest.yz - vec2(uBox.z, vRest.z > 0. ? uAxle.x : uAxle.y)) / uBox.z)) + .55 * (1. - vA.a) : .34 + .40 * (1. - vA.a); vec3 pr = vRest;
  #else
    float ex = dirtExposure(vRest, nObj); vec3 pr = vRest;
    #ifdef GLASS
    ex *= .62;
    #endif
  #endif
  carDirt(pr, nObj, ex, dA, dC, dH);
  if (id >= ${__ctx.ye.HEAD_L} && id <= ${__ctx.ye.POD}) dA *= .6;
  float nv = max(abs(dot(normalize(vNormal), normalize(vViewPosition))), .28); dA = 1. - pow(1. - min(dA, .985), mix(1., 1. / nv, .5));
}
#if defined(DEFORM) && !defined(WHEEL)
  if (uDmg > .5 && ext > .5 && vPl.y > .01) carSoil(vRest, nObj, vPl.y, dA, dC, dH);
#endif
`, BT = `
#ifndef GLASS
{
  vec3 w3 = abs(nObj); vec2 nq = w3.x > max(w3.y, w3.z) ? vRest.zy : w3.y > w3.z ? vRest.xz : vRest.xy;
  float hh = dH * .0045; vec3 hG = vec3(0.);
  #ifdef DEFORM
  if (dent + scr_ > .01) {
    vec4 cr = texture2D(uNoiseT, nq * 1.7), c2 = texture2D(uNoiseT, nq * 7.), c3 = texture2D(uNoiseT, nq * 23.);
    float k = smoothstep(.35, 1., dent); hG = crumpleSlope(vRest, nObj) * k * .0105; hh += k * ((cr.r - .5) * .006 + (c2.r - .5) * .0016);
    // scratches run along the car and across the nose
    vec2 sq = w3.z > .6 ? vec2(vRest.x * 1.1 + vRest.y * .35, vRest.y * 15. - vRest.x * 2.3) : vec2(vRest.z, (w3.y > .6 ? vRest.x : vRest.y) * 15. + vRest.z * .95); float s1 = texture2D(uNoiseT, sq).r, s2 = texture2D(uNoiseT, sq * vec2(2.3, 2.7) + .37).a, s3 = texture2D(uNoiseT, sq * vec2(4.1, 3.7) + .71).g, sl = scr_ * (.45 + .6 * cr.r + .2 * c2.r) + ((s1 - .5) * .7 + (s2 - .5) * .6 + (s3 - .5) * .7) * smoothstep(.02, .3, scr_);
    float thin = smoothstep(.24, .66, sl), deep = smoothstep(.56, .80, sl), flakeOff = smoothstep(.80, .90, dent * .60 + (c2.a - .5) * .45 + (cr.r - .5) * .30 + (c3.a - .5) * .55);
    #ifdef PAINT
    // first the lacquer goes dull, then the paint is worn through: grey primer and steel under it on metal, black plastic on a bumper
    vec3 primerC = mix(vec3(.23, .235, .24), vec3(.035), vPl.x), steel = mix(vec3(.42, .41, .39), vec3(.075), vPl.x) * (.6 + .8 * s2); float bare = max(deep, flakeOff * smoothstep(.62, .74, c2.g));
    float gone = max(smoothstep(.42, .70, sl) * .85, flakeOff); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .8 + .035, thin); diffuseColor.rgb = mix(diffuseColor.rgb, primerC * (.8 + .4 * c2.r), gone); diffuseColor.rgb = mix(diffuseColor.rgb, steel, bare); metalnessFactor = mix(metalnessFactor, .85 * (1. - vPl.x), bare); roughnessFactor = mix(mix(roughnessFactor, .62, max(gone, thin * .7)), .38 + .25 * s1 + .3 * vPl.x, bare); coatF *= 1. - max(max(gone, bare), thin * .8); coatF *= 1. - .55 * dent; hh -= max(gone * .00015, bare * .0003);
    #else
    if (vB.y < .5) { diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .55 + .13, max(thin * .8, flakeOff * .5)); roughnessFactor = mix(roughnessFactor, .8, max(thin, k * .4)); } // plastic and primer go pale and dull
    #endif
  }
  #endif
  normal = bumpN(normal, hh, hG);
  #ifdef PAINT
  { // metallic flake under the lacquer, faint orange peel in it
    vec2 fl = texture2D(uNoiseT, nq * 13.1).gr + texture2D(uNoiseT, nq.yx * 17.3 + .3).rg - 1.; vec3 T = normalize(cross(normal, vec3(.31, .87, .39))), Bt = cross(normal, T); flakeN = normalize(normal + (T * fl.x + Bt * fl.y) * .07 * coatF * (1. - dent));
    vec2 op = texture2D(uNoiseT, nq * 1.9).rg - .5; normal = normalize(normal + (T * op.x + Bt * op.y) * .006);
  }
  #endif
}
#endif
#if defined(DEFORM) && !defined(WHEEL)
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.3, .5, .2))), uDmg * min(vPl.y * 1.5, 1.) * min(dA, .7)); // ground dust greys the paint, it does not tint it
#endif
diffuseColor.rgb = mix(diffuseColor.rgb, dC, dA); roughnessFactor = mix(roughnessFactor, uDirt.z > .2 ? .72 : .94, dA); metalnessFactor *= 1. - dA; coatF *= 1. - smoothstep(0., .75, dA);
`, HT = `
if ((id >= ${__ctx.ye.HEAD_L} && id <= ${__ctx.ye.POD}) || id == ${__ctx.ye.FOGLAMP}) { float f = max(carV.z, 0.); vec3 l = uLamp[id]; if (id <= ${__ctx.ye.HEAD_R} && uHeadR.z > 0.) { vec2 q = (vec2(abs(vRest.x), vRest.y) - uHeadR.xy) * uHeadR.z; float r2 = dot(q, q); l *= (.05 + .95 * exp(-r2 * 3.2)) * (.72 + .28 * sin(vRest.x * 620.)) * (.8 + .2 * smoothstep(-.1, .1, q.y)); } bool fw = id <= ${__ctx.ye.HEAD_R} || id == ${__ctx.ye.POD} || id == ${__ctx.ye.FOGLAMP}; totalEmissiveRadiance += l * (fw ? .05 + .95 * f * f * f : .25 + .75 * max(-carV.z, 0.)) * (1. - dA * .8); }
else if (id == ${__ctx.ye.SCREEN}) totalEmissiveRadiance += uLamp[id];
else if (id == ${__ctx.ye.GAUGE}) totalEmissiveRadiance += diffuseColor.rgb * uLamp[id];
#ifdef WHEEL
else if (id == ${__ctx.ye.DISC}) { float h = uWheel.y; totalEmissiveRadiance += h * h * mix(vec3(1., .055, .004), vec3(1., .32, .06), h * h) * uLamp[id]; }
#endif
if (uInside > .5 && uNightIn > 0.) totalEmissiveRadiance += (min(diffuseColor.rgb, .35) + .015) * (1. - metalnessFactor) * vec3(1., .80, .58) * uNightIn;
`, VT = `
{
  float amO = ambientOpen(vFogW); vec3 nW = inverseTransformDirection(normal, viewMatrix), nC = (uW2C * vec4(nW, 0.)).xyz; float hg = max(cp_.y + uBox.w, 0.), dn = .5 - .5 * nC.y;
  float ft = footprint(cp_.xz), gO = 1. - .92 * dn * exp(-hg * 2.1) * smoothstep(.9, -.25, ft); // the car stands over its own dark patch of road
  float occ = ao_ * gO; reflectedLight.indirectDiffuse *= amO * occ;
  #ifdef PAINT
  { float gap = smoothstep(.05, .35, ao_); reflectedLight.directDiffuse *= gap; reflectedLight.directSpecular *= gap; clearcoatSpecularDirect *= gap; } // no sun at the bottom of a shut line
  #endif
  float nvS = saturate(dot(normal, geometryViewDir)), sO = saturate(pow(nvS + occ, exp2(-16. * material.roughness - 1.)) - 1. + occ);
  float use = uCubeP.w * ext;
  #ifndef GLASS
  { // rough part of the reflection stays with the sky map, sharp part comes from the local cube
    float k = use * smoothstep(.62, .42, material.roughness); vec3 r = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
    vec3 skyPart = reflectedLight.indirectSpecular * amO * amO; if (k > .001) { vec3 lr = localRefl(cp_, r, material.roughness) * EnvironmentBRDF(normal, geometryViewDir, material.specularColor, material.specularF90, material.roughness); skyPart = mix(skyPart, lr, k); }
    float below = (uW2C * vec4(r, 0.)).y < 0. ? mix(.25, 1., smoothstep(-.35, .75, ft + hg)) : 1.; reflectedLight.indirectSpecular = skyPart * sO * mix(below, 1., k);
  }
  #endif
  #ifdef USE_CLEARCOAT
  { vec3 r = inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix); vec3 b = EnvironmentBRDF(geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness);
    clearcoatSpecularIndirect = mix(clearcoatSpecularIndirect * amO, localRefl(cp_, r, material.clearcoatRoughness) * b, use) * saturate(ao_ * 1.25 - .1); }
  #endif
}
`, WT = `
{
  // seen from inside the screen is nearly clear, from outside it is dark and mirrors the trees
  vec3 r = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); float nv = saturate(abs(dot(normal, geometryViewDir))), F = .04 + .96 * pow(1. - nv, 5.); bool lamp = id >= ${__ctx.ye.HEAD_L} && id <= ${__ctx.ye.FOGLAMP} && id != ${__ctx.ye.SCREENGLASS};
  float inC = uInside * (lamp ? 0. : 1.), tint = vC.a * mix(1., .16, inC); vec3 spec = reflectedLight.directSpecular; float dirt = dA; vec3 veil = vec3(0.);
  #ifdef DEFORM
  if (lamp && uDmg > .5 && max(vDm.x, vDm.z) > .05) { // the lens of a lamp breaks into shards: gone where its housing is crushed, crazed next to that
    vec2 q = vRest.xy * 34.; float k = craze(q), t = .12 + .3 * texture2D(uNoiseT, floor(q * .5) * .137).r, d = max(vDm.x, vDm.z); if (d > t) discard; tint = max(tint, .5 * smoothstep(.06, 0., k) * smoothstep(t * .3, t, d)); spec *= 1. + 2. * smoothstep(.06, 0., k);
  }
  #endif
  vec3 env = uCubeP.w > .5 ? localRefl(cp_, r, .02) : reflectedLight.indirectSpecular / max(F, .04); spec += env * F * mix(1., .10, inC);
  float grime = 0.;
  if (id == ${__ctx.ye.SCREENGLASS}) { // wiped arcs stay clean, the rest keeps its dirt; a thin film is left everywhere
    vec2 s = vec2(vRest.x, (vRest.y - uScreen.x) / uScreen.z); float clean = 0., edge = 0., dirtyness = clamp(uDirt.x * .9 + uDirt.y * .8 + uDirt.z * .8, 0., 1.);
    vec4 sm = texture2D(uNoiseT, s * vec2(.9, 1.3)), s2 = texture2D(uNoiseT, s * 3.1), s3 = texture2D(uNoiseT, s * 9.);
    for (int i = 0; i < 2; i++) { vec4 w = uWipe[i]; if (w.w < 0.) continue; vec2 d = s - w.xy; float R = length(d), an = atan(d.x, d.y); vec2 lim = i == 0 ? uWipeA.xy : uWipeA.zw; float j = (s2.r - .5) * .03; float c = smoothstep(w.w + j, w.w - .022 + j, R) * smoothstep(w.z - .01, w.z + .03, R) * smoothstep(lim.x - .02, lim.x + .015, an) * smoothstep(lim.y + .02, lim.y - .015, an); clean = max(clean, c); edge = max(edge, smoothstep(.03, 0., abs(R - w.w)) * smoothstep(lim.x, lim.x + .1, an) * smoothstep(lim.y, lim.y - .1, an)); }
    vec2 arc = s - uWipe[0].xy; float smear = texture2D(uNoiseT, vec2(atan(arc.x, arc.y) * .25, length(arc) * 1.9)).a;
    float base = dirtyness * (.55 + .6 * sm.r) * (.75 + .5 * s2.g), sp = smoothstep(1. - dirtyness * .42, 1.06 - dirtyness * .42, max(s2.b, s3.b * .82) * .9 + sm.r * .25);
    dirt = max(base * .62, sp * .8) * (1. - clean) + clean * dirtyness * (.035 + .11 * smear * smear + .22 * sp * step(.62, sm.g)) + edge * dirtyness * .32 * s2.r; dirt = clamp(dirt, 0., .92);
    if (dirtyness > .001) dC = mix(uDustCol * .9, vec3(.82, .86, .92), clamp(uDirt.z * 2., 0., 1.)) * (.85 + .3 * s2.r); grime = dirt;
  }
  float crack = 0., haze = 0., wide = clamp(length(fwidth(vRest)) * .7, .0005, .05);
  if (abs(nObj.x) < .55 && !lamp) for (int i = 0; i < 3; i++) if (uCrack[i].w > 0.) { vec3 d = vRest - uCrack[i].xyz; if (dot(d, d) < 2.) { vec2 q = abs(nObj.x) > .55 ? d.zy : vec2(d.x, d.y / max(uScreen.z, .3)); vec2 k = crackAt(q, uCrack[i].w, wide); crack = max(crack, k.x); haze = max(haze, k.y); } }
  #ifdef DEFORM
  if (!lamp && uDmg > .5 && vDm.w > 1.) { // a screen that has been bent: crazed all over, whitest where it broke
    vec2 q = abs(nObj.x) > .55 ? vRest.zy : vec2(vRest.x, vRest.y / max(uScreen.z, .3)); float far = 9.; for (int i = 0; i < 3; i++) if (uCrack[i].w > 0.) far = min(far, distance(vRest, uCrack[i].xyz));
    float n = texture2D(uNoiseT, q * .9).r, m = smoothstep(0., .5, (vDm.w - 1.) * 2.1 + .12 - far * .75 + (n - .5) * .7), px = length(fwidth(q));
    if (m > 0.) { q += (texture2D(uNoiseT, q * 2.3).rg - .5) * .05; float w1 = .05 + px * 26., w2 = .07 + px * 70.; float l = smoothstep(w1, 0., craze(q * 26.)) * .9 / (1. + px * 60.); l = max(l, smoothstep(w2, 0., craze(q * 70. + 9.)) * smoothstep(.45, 1., m) * .6 / (1. + px * 160.)); crack = max(crack, l * m); haze = max(haze, m * (.10 + .30 * m * n)); }
  }
  #endif
  vec3 lit = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
  #if NUM_DIR_LIGHTS > 0
  { // sun through the grime: it glows when you look towards the light
    float mu = max(dot(-worldV, uSunDir), 0.), sh = 1.;
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 1
    sh = sunShadow();
    #endif
    lit += directionalLights[0].color * sh * dC * (.10 + .9 * pow(mu, 9.)) * .32; if (id == ${__ctx.ye.SCREENGLASS}) veil += directionalLights[0].color * sh * (.0016 + .02 * dirt) * pow(mu, 24.);
  }
  #endif
  vec3 white = (reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(.02)) + directSum * .25) * .5; white = mix(vec3(dot(white, vec3(.3, .59, .11))), white, .3);
  float cA = clamp(crack * .75 + haze * mix(.55, .4, inC), 0., .9); white *= 1. + inC * 2.6 * crack / (crack + haze + .02); /* broken edges catch the light from outside */ float a = 1. - (1. - tint) * (1. - dirt) * (1. - F * mix(1., .3, inC)) * (1. - cA);
  vec3 col = lit * dirt + spec * (1. - dirt) + white * cA + veil + totalEmissiveRadiance * (id == ${__ctx.ye.POD} ? .30 : .012); gl_FragColor = vec4(col, a);
  #ifdef USE_FOG
  { vec3 f0 = applyFog(vec3(0.), vFogW); gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vFogW) - f0 * (1. - a); }
  #endif
}
`;
function Rx(s, t, { map: e = null, gloss: i = null, side: n = __ctx.Mi, wheel: r = null, blur: o = !1, arm: a = null, fade: l = null, deform: h = null, } = {}) {
    let c = s === "glass", f = new __ctx.Mn({
        map: c ? null : e,
        clearcoat: c ? 0 : 1,
        clearcoatRoughness: 0.035,
        roughness: 0.5,
        metalness: 0,
        side: c ? __ctx.Mi : n,
    });
    ((f.name = "car_" + s), (f.defines = { STANDARD: "", PHYSICAL: "" }));
    let u = {
        MULTI: s === "multi",
        PAINT: s === "paint",
        GLASS: c,
        GLOSS: !!i,
        WHEEL: !!r,
        ARM: !!a,
        BLUR: o,
        SPOKES: !!l,
        DEFORM: !!h,
    };
    for (let m in u)
        u[m] && (f.defines[m] = "");
    (c &&
        ((f.transparent = !0),
            (f.depthWrite = !1),
            (f.premultipliedAlpha = !0),
            (f.roughness = 0.02)),
        o && ((f.transparent = !0), (f.depthWrite = !1)),
        r && (f.shadowSide = __ctx.nn));
    let p = {};
    (i && (p.uGloss = { value: i }),
        r && (p.uWheel = r),
        a && Object.assign(p, a),
        h && Object.assign(p, h.uniforms),
        (f.onBeforeCompile = (m) => {
            (Object.assign(m.uniforms, t, p),
                (m.vertexShader = m.vertexShader
                    .replace("#include <common>", `#include <common>
` +
                    NT +
                    (h ? __ctx.om : ""))
                    .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
 vNo = normal; vRest = aRest; vA_ = aA; vB_ = aB; vC_ = aC;
#ifdef DEFORM
 vec3 dfP = position; deform(dfP, objectNormal);
#endif
#ifdef ARM
 objectNormal = armTurn(objectNormal, position, true);
#endif`)
                    .replace("#include <begin_vertex>", `#include <begin_vertex>
#ifdef WHEEL
 vTy = position; if (uWheel.z > .01) transformed = flatTyre(transformed);
#endif
#ifdef DEFORM
 transformed = dfP;
#endif
#ifdef ARM
 transformed = armTurn(transformed, position, false);
#endif`)));
            let d = m.fragmentShader
                .replace("#include <clipping_planes_pars_fragment>", `#include <clipping_planes_pars_fragment>
 vec3 flakeN;
` + OT)
                .replace("#include <map_fragment>", (s === "paint"
                ? `#include <map_fragment>
`
                : "") + UT)
                .replace("#include <roughnessmap_fragment>", "")
                .replace("#include <metalnessmap_fragment>", "")
                .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
 flakeN = normal;
` + BT)
                .replace("#include <clearcoat_normal_fragment_begin>", `vec3 clearcoatNormal = normal;
#ifdef PAINT
 normal = flakeN;
#endif`)
                .replace("#include <emissivemap_fragment>", HT)
                .replace("#include <lights_physical_fragment>", `#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat = saturate(coatF);
#endif
`)
                .replace("#include <aomap_fragment>", c ? "" : VT);
            (c &&
                (d = d
                    .replace("#include <lights_fragment_begin>", `#include <lights_fragment_begin>
 vec3 directSum = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(.02));`)
                    .replace("#include <opaque_fragment>", WT)
                    .replace("#include <fog_fragment>", "")
                    .replace("#include <premultiplied_alpha_fragment>", "")),
                o &&
                    (d = d.replace("#include <opaque_fragment>", `diffuseColor.a = vC.a * uWheel.x;
#include <opaque_fragment>`)),
                l &&
                    (d = d.replace("#include <logdepthbuf_fragment>", `#include <logdepthbuf_fragment>
 if (uWheel.x > .01 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) < uWheel.x * 1.02) discard;`)),
                (m.fragmentShader = d.replace("#include <dithering_fragment>", "gl_FragColor.rgb = clamp(gl_FragColor.rgb, vec3(0.), vec3(400.));")));
        }));
    let g = "car8-" +
        s +
        Object.keys(u)
            .filter((m) => u[m])
            .join();
    return ((f.customProgramCacheKey = () => g), __ctx.dn(f));
}
var kx = new __ctx.Pe(), Cx = new __ctx._t(), fd = class {
    constructor(t, e) {
        ((this.renderer = t),
            (this.rt = new __ctx.Ka(e, {
                type: __ctx.Bn,
                generateMipmaps: !0,
                minFilter: __ctx.Pi,
                magFilter: __ctx.fi,
            })),
            (this.cube = new __ctx.Ya(0.4, 3e3, this.rt)),
            (this.cube.coordinateSystem = t.coordinateSystem),
            this.cube.updateCoordinateSystem(),
            (this.face = 0),
            (this.done = 0),
            (this.pos = new __ctx._t()));
    }
    update(t, e, i, n) {
        this.seen !== t &&
            ((this.seen = t),
                t.traverse((p) => {
                    p.isLight && p.layers.enable(1);
                }));
        let r = this.renderer, o = this.cube, a = r.getRenderTarget(), l = r.getActiveCubeFace(), h = r.getActiveMipmapLevel(), c = r.shadowMap.autoUpdate, f = t.matrixWorldAutoUpdate, u = r.autoClear;
        (kx.copy(__ctx.Ge.uInvView.value),
            Cx.copy(__ctx.Ge.uCam.value),
            o.position.copy(e),
            o.updateMatrixWorld(!0),
            this.pos.copy(e),
            (r.shadowMap.autoUpdate = !1),
            (t.matrixWorldAutoUpdate = !1),
            (r.autoClear = !0),
            __ctx.Ge.uCam.value.copy(e));
        for (let p of n)
            ((p.userData.wasVisible = p.visible), (p.visible = !1));
        for (let p = 0; p < i; p++) {
            let g = o.children[this.face];
            ((g.layers.mask = 2),
                __ctx.Ge.uInvView.value.copy(g.matrixWorld),
                r.setRenderTarget(this.rt, this.face),
                r.render(t, g),
                (this.face = (this.face + 1) % 6),
                this.done < 6 && this.done++);
        }
        for (let p of n)
            p.visible = p.userData.wasVisible;
        (r.setRenderTarget(a, l, h),
            (r.shadowMap.autoUpdate = c),
            (t.matrixWorldAutoUpdate = f),
            (r.autoClear = u),
            __ctx.Ge.uInvView.value.copy(kx),
            __ctx.Ge.uCam.value.copy(Cx));
    }
    dispose() {
        this.rt.dispose();
    }
};
var Lx = 0.72, Ix = Math.tan(Lx), Nl = (s, t) => Math.exp((-s * s) / (2 * t * t));
function qT(s, t) {
    let e = t + 0.01, i = e < 0 ? 1 / (1 + Math.pow(-e / 0.029, 3.1)) : Nl(e, 0.06), n = e < 0 ? 1 / (1 + Math.pow(-e / 0.046, 2.9)) : Nl(e, 0.1);
    return (Nl(s, 0.15) * i +
        0.1 * Nl(s, 0.46) * n +
        0.055 * Nl(s, 0.38) * Math.exp(-Math.max(e, 0) / 0.2) * (e < 0 ? i : 1));
}
__ctx.ud = `
uniform vec3 uBeamP, uBeamD, uBeamR, uBeamU, uBeamC;
float bg(float x, float s){ return exp(-x * x / (2. * s * s)); }
vec3 beamAt(vec3 p){ vec3 d = p - uBeamP; float z = dot(d, uBeamD); if (z < .15) return vec3(0.); float h = dot(d, uBeamR) / z, v = dot(d, uBeamU) / z, y = v + .010, lo = y < 0. ? 1. / (1. + pow(-y / .029, 3.1)) : bg(y, .060), wd = y < 0. ? 1. / (1. + pow(-y / .046, 2.9)) : bg(y, .10);
  return uBeamC * (bg(h, .15) * lo + .10 * bg(h, .46) * wd + .055 * bg(h, .38) * exp(-max(y, 0.) / .20) * (y < 0. ? lo : 1.)) * smoothstep(1.1, .7, abs(h)) / (dot(d, d) + .3); }
`;
var Lo = null;
function GT() {
    if (Lo)
        return Lo;
    let s = 384, t = new Uint16Array(s * s * 4), e = __ctx.Hr.toHalfFloat, i = e(1);
    for (let n = 0; n < s; n++)
        for (let r = 0; r < s; r++) {
            let o = (((r + 0.5) / s) * 2 - 1) * Ix, a = (((n + 0.5) / s) * 2 - 1) * Ix, l = 1 +
                0.1 * Math.sin(o * 46) * Nl(a, 0.2) +
                0.05 * Math.sin(o * 131 + a * 40), h = qT(o, a) * l, c = Math.min(1, Math.abs(o) * 1.4), f = (n * s + r) * 4;
            ((t[f] = e(h)),
                (t[f + 1] = e(h * (0.985 - 0.02 * c))),
                (t[f + 2] = e(h * (0.93 - 0.08 * c))),
                (t[f + 3] = i));
        }
    return ((Lo = new __ctx.Wi(t, s, s, __ctx.Ni, __ctx.Bn)),
        (Lo.minFilter = Lo.magFilter = __ctx.fi),
        (Lo.generateMipmaps = !1),
        (Lo.needsUpdate = !0),
        Lo);
}
function zx(s, t, { shadow: e = 1024 } = {}) {
    let i = new __ctx.wo(16777215, 1, 0, Lx, 0.25, 2), n = new __ctx.wo(16773340, 1, 26, 1.15, 1, 2);
    return ((i.map = GT()),
        (i.castShadow = !0),
        i.shadow.mapSize.set(e, e),
        (i.shadow.camera.near = 0.4),
        (i.shadow.camera.far = 160),
        (i.shadow.bias = -8e-4),
        (i.shadow.normalBias = 0.06),
        i.color.setRGB(1, 0.955, 0.87),
        i.position.copy(t),
        i.target.position.copy(t).add(new __ctx._t(0, 0, 10)),
        n.position.copy(t),
        n.target.position.copy(t).add(new __ctx._t(0, -1.6, 10)),
        (n.castShadow = !1),
        s.add(i, i.target, n, n.target),
        [i, n]);
}
function Fx() {
    let s = document.createElement("canvas");
    ((s.width = 512), (s.height = 292));
    let t = s.getContext("2d", { willReadFrequently: !0 }), e = new __ctx.ea(s);
    ((e.colorSpace = __ctx.Ri), (e.flipY = !1), (e.anisotropy = 8));
    let i = 9, n = "", r = (o, a = 800) => `${a} ${o}px "Archivo Variable","Archivo",Arial,sans-serif`;
    return {
        texture: e,
        update(o, a, l) {
            if (((i += o), i < 0.05))
                return;
            i = 0;
            let h = l.engine.redline, c = Math.max(0, Math.min(1, a.rpm / h)), f = Math.round((a.speed || 0) * 3.6), u = a.gear < 0 ? "R" : a.gear === 0 ? "N" : a.gear, p = `${Math.round(c * 60)}|${f}|${u}|${Math.round((a.boost || 0) * 20)}|${a.als}|${a.limiter}`;
            if (p === n)
                return;
            ((n = p), (t.fillStyle = "#04070b"), t.fillRect(0, 0, 512, 292));
            let g = c > 0.955 || a.limiter, m = 30;
            for (let v = 0; v < m; v++) {
                let x = v / m < c, b = v / m;
                ((t.fillStyle =
                    g && x
                        ? "#3f7dff"
                        : x
                            ? b < 0.55
                                ? "#22d67a"
                                : b < 0.8
                                    ? "#ffc21e"
                                    : "#ff3426"
                            : b < 0.55
                                ? "#07251a"
                                : b < 0.8
                                    ? "#2a2107"
                                    : "#2b0a08"),
                    t.fillRect(16 + v * 16, 12, 13, 34));
            }
            ((t.textBaseline = "alphabetic"),
                (t.fillStyle = "#f5f8fa"),
                (t.textAlign = "center"),
                (t.font = r(150)),
                t.fillText(u, 256, 178),
                (t.font = r(58)),
                t.fillText(f, 92, 118),
                (t.fillStyle = "#8b97a3"),
                (t.font = r(20, 600)),
                t.fillText("km/h", 92, 142),
                (t.fillStyle = "#25d3c4"),
                (t.font = r(34)),
                t.fillText(Math.round(a.rpm / 10) * 10, 92, 186),
                [
                    ["WATER", 88 + Math.round((a.damage?.engine || 0) * 34)],
                    ["OIL", 101 + Math.round((a.damage?.engine || 0) * 30)],
                    ["BOOST", (0.2 + (a.boost || 0) * 1.55).toFixed(1)],
                ].forEach((v, x) => {
                    let b = 92 + x * 36;
                    ((t.textAlign = "left"),
                        (t.fillStyle = "#8b97a3"),
                        (t.font = r(20, 600)),
                        t.fillText(v[0], 352, b),
                        (t.textAlign = "right"),
                        (t.fillStyle = x < 2 && v[1] > 110 ? "#ff4a30" : "#f5f8fa"),
                        (t.font = r(28)),
                        t.fillText(v[1], 494, b + 2),
                        (t.fillStyle = "#1c242c"),
                        t.fillRect(352, b + 10, 142, 1.5));
                }),
                a.als &&
                    ((t.fillStyle = "#ff6a3c"),
                        (t.textAlign = "right"),
                        (t.font = r(22)),
                        t.fillText("ALS", 494, 196)),
                (t.fillStyle = "#0a2333"),
                t.fillRect(0, 256, 512, 36),
                (e.needsUpdate = !0));
        },
        dispose() {
            e.dispose();
        },
    };
}
var cm = {
    halden: {
        key: {
            red: [194, 29, 2],
            navy: [9, 34, 49],
            deep: [5, 24, 32],
            blue: [18, 57, 81],
            teal: [14, 189, 182],
            teal2: [12, 90, 101],
            orange: [255, 108, 44],
            white: [243, 244, 241],
        },
        number: 27,
        ink: "deep",
        liveries: [
            {
                id: "works",
                name: "Works",
                colours: ["#c21d02", "#092231", "#0ebdb6"],
            },
            {
                id: "glacier",
                name: "Glacier",
                colours: ["#0f57b4", "#101317", "#ffc400"],
                map: {
                    red: [15, 87, 180],
                    navy: [16, 19, 23],
                    deep: [9, 11, 14],
                    blue: [38, 44, 52],
                    teal: [255, 196, 0],
                    teal2: [120, 92, 8],
                    orange: [70, 160, 236],
                },
            },
            {
                id: "moss",
                name: "Moss",
                colours: ["#17553a", "#1f1f1d", "#e0ac3a"],
                map: {
                    red: [23, 85, 58],
                    navy: [31, 31, 29],
                    deep: [17, 17, 16],
                    blue: [52, 53, 48],
                    teal: [224, 172, 58],
                    teal2: [104, 82, 34],
                    orange: [112, 160, 74],
                },
            },
        ],
        boxes: [
            [845, 313, 236, 122, 138],
            [937, 911, 236, 122, 138],
            [988, 1315, 100, 50, 46],
            [162, 1477, 178, 152, 118],
            { fill: [149, 1502, 12, 104] },
            [1578, 1811, 64, 32, 36, "white", "navy", 1],
            [1766, 1811, 64, 32, 36, "white", "navy", 1],
        ],
    },
    vesper: {
        key: {
            yellow: [249, 178, 0],
            navy: [30, 27, 96],
            teal: [0, 158, 151],
            red: [233, 61, 24],
            white: [246, 245, 240],
            black: [14, 14, 16],
        },
        number: 7,
        ink: "black",
        liveries: [
            {
                id: "works",
                name: "Works",
                colours: ["#f9b200", "#1e1b60", "#009e97"],
            },
            {
                id: "aurora",
                name: "Aurora",
                colours: ["#eceae4", "#a81420", "#17264d"],
                map: {
                    yellow: [236, 234, 228],
                    navy: [168, 20, 32],
                    teal: [23, 38, 77],
                    red: [246, 164, 10],
                },
            },
            {
                id: "lagoon",
                name: "Lagoon",
                colours: ["#0d7c92", "#141a26", "#f09a1e"],
                map: {
                    yellow: [13, 124, 146],
                    navy: [20, 26, 38],
                    teal: [240, 154, 30],
                    red: [240, 236, 226],
                },
            },
        ],
        boxes: [
            [803, 358, 76, 76, 92],
            [1106, 969, 76, 76, 92],
            { fill: [928, 402, 26, 14] },
            { fill: [1231, 1013, 26, 14] },
            [1662, 716, 58, 56, 66],
            [1609, 777, 22, 17, 17, "white", "red"],
        ],
    },
    tarn: {
        key: {
            orange: [200, 76, 11],
            cream: [237, 225, 190],
            brown: [57, 24, 14],
            amber: [237, 157, 26],
            black: [16, 16, 16],
        },
        number: 27,
        ink: "brown",
        liveries: [
            {
                id: "works",
                name: "Works",
                colours: ["#c84c0b", "#ede1be", "#39180e"],
            },
            {
                id: "pine",
                name: "Pine",
                colours: ["#123f2b", "#ede1be", "#d9a52c"],
                map: {
                    orange: [18, 63, 43],
                    brown: [14, 26, 20],
                    amber: [217, 165, 44],
                },
            },
            {
                id: "harbour",
                name: "Harbour",
                colours: ["#5f93b8", "#ede1be", "#c8421a"],
                map: {
                    orange: [95, 147, 184],
                    brown: [22, 34, 58],
                    amber: [200, 66, 26],
                },
            },
        ],
        boxes: [
            [950, 388, 140, 106, 126],
            [956, 969, 140, 106, 126],
            [346, 1318, 78, 47, 56, "brown", "cream", 0, 1],
        ],
    },
};
__ctx.zo = (s) => cm[s].liveries.map(({ id: t, name: e, colours: i }) => ({
    id: t,
    name: e,
    colours: i,
}));
function Px(s, t) {
    let e = cm[s], i = e.liveries.find((r) => r.id === t) || e.liveries[0], n = { halden: "white", vesper: "yellow", tarn: "orange" }[s];
    return (i.map && i.map[n]) || e.key[n];
}
function XT(s, t, e) {
    let i = Object.keys(t), n = i.length, r = i.map((u) => t[u]), o = i.map((u) => e[u] || t[u]), a = 6, l = 1 << a, h = new Int16Array(l * l * l * 3), c = 256 / l;
    for (let u = 0; u < l; u++)
        for (let p = 0; p < l; p++)
            for (let g = 0; g < l; g++) {
                let m = [u * c + c / 2, p * c + c / 2, g * c + c / 2], d = 1e9, v = 0, x = 0, b = 0;
                for (let S = 0; S < n; S++)
                    for (let M = S; M < n; M++) {
                        let _ = r[S], T = r[M], E = T[0] - _[0], k = T[1] - _[1], z = T[2] - _[2], D = E * E + k * k + z * z, R = D
                            ? Math.max(0, Math.min(1, ((m[0] - _[0]) * E +
                                (m[1] - _[1]) * k +
                                (m[2] - _[2]) * z) /
                                D))
                            : 0, I = (m[0] - _[0] - E * R) ** 2 +
                            (m[1] - _[1] - k * R) ** 2 +
                            (m[2] - _[2] - z * R) ** 2 +
                            (S === M ? 0 : 60);
                        I < d && ((d = I), (v = S), (x = M), (b = R));
                    }
                let y = ((u << (2 * a)) | (p << a) | g) * 3, w = Math.max(0, 1 - d / 3600);
                for (let S = 0; S < 3; S++)
                    h[y + S] =
                        w * ((o[v][S] - r[v][S]) * (1 - b) + (o[x][S] - r[x][S]) * b);
            }
    let f = 8 - a;
    for (let u = 0; u < s.length; u += 4) {
        let p = (((s[u] >> f) << (2 * a)) | ((s[u + 1] >> f) << a) | (s[u + 2] >> f)) *
            3;
        ((s[u] = Math.max(0, Math.min(255, s[u] + h[p]))),
            (s[u + 1] = Math.max(0, Math.min(255, s[u + 1] + h[p + 1]))),
            (s[u + 2] = Math.max(0, Math.min(255, s[u + 2] + h[p + 2]))));
    }
}
function hm(s, t, e, i) {
    let n = cm[s], r = n.liveries.find((u) => u.id === e) || n.liveries[0], o = i != null && +i !== n.number;
    if (!r.map && !o)
        return t;
    let a = t.image, l = document.createElement("canvas");
    ((l.width = a.width), (l.height = a.height));
    let h = l.getContext("2d", { willReadFrequently: !0 });
    h.drawImage(a, 0, 0);
    let c = a.width / 2048;
    if (r.map) {
        let u = h.getImageData(0, 0, l.width, l.height);
        (XT(u.data, n.key, r.map), h.putImageData(u, 0, 0));
    }
    if (o) {
        let u = (g) => `rgb(${(r.map && r.map[g]) || n.key[g]})`, p = s === "tarn" ? "cream" : "white";
        for (let g of n.boxes) {
            if (!Array.isArray(g)) {
                ((h.fillStyle = u(p)), h.fillRect(...g.fill.map((T) => T * c)));
                continue;
            }
            let [m, d, v, x, b, y = n.ink, w = p, S = 0, M = 0] = g;
            ((h.fillStyle = u(w)),
                h.fillRect(m * c, d * c, v * c, x * c),
                h.save(),
                h.translate((m + v / 2) * c, (d + x / 2) * c),
                M && h.rotate(Math.PI),
                (h.fillStyle = u(y)),
                (h.textAlign = "center"),
                (h.textBaseline = "middle"),
                (h.font = `${S ? "italic " : ""}900 ${b * c}px "Archivo Variable","Arial Black",Arial,sans-serif`));
            let _ = h.measureText(i).width;
            (_ > v * c * 0.94 && h.scale((v * c * 0.94) / _, 1),
                h.fillText(i, 0, b * c * 0.05),
                h.restore());
        }
    }
    let f = new __ctx.ea(l);
    return ((f.colorSpace = t.colorSpace),
        (f.flipY = t.flipY),
        (f.wrapS = t.wrapS),
        (f.wrapT = t.wrapT),
        (f.anisotropy = t.anisotropy),
        (f.channel = t.channel),
        (f.generateMipmaps = !0),
        (f.minFilter = __ctx.Pi),
        f);
}
var Ms = (s, t, e) => (s < t ? t : s > e ? e : s), Dx = (s, t, e) => ((e = Ms((e - s) / (t - s), 0, 1)), e * e * (3 - 2 * e)), Xn = () => new __ctx._t(), Mr = Xn(), Nx = Xn(), Ol = Xn(), Ul = new __ctx.vi(), kL = new __ctx.vi(), CL = new __ctx.Pe(), IL = new __ctx._t(1, 0, 0), fm = new __ctx._t(0, 0, 1), LL = new __ctx._t(0, 1, 0), jT = {
    halden: {
        bump: 0.085,
        visor: 1.55,
        screen: [0.93, 0.8, 0.5, 0.87],
        wipe: [[0, -0.02, 0.1, 0.66, -1.42, 1.3]],
    },
    vesper: {
        bump: 0.06,
        visor: 1.55,
        screen: [0.93, 0.74, 0.62, 0.78],
        wipe: [
            [0.22, -0.03, 0.12, 0.56, -1.35, 0.62],
            [-0.42, -0.03, 0.12, 0.56, -1.35, 0.62],
        ],
    },
    tarn: {
        bump: 0.042,
        visor: 1.55,
        screen: [0.9, 0.55, 0.62, 0.78],
        wipe: [
            [0.2, -0.03, 0.12, 0.52, -1.3, 0.6],
            [-0.4, -0.03, 0.12, 0.52, -1.3, 0.6],
        ],
    },
};
function YT() {
    let s = new __ctx.Kn({ colorWrite: !1, transparent: !0, side: __ctx.Mi }), t = new __ctx.Xi({
        transparent: !0,
        depthWrite: !1,
        side: __ctx.Mi,
        premultipliedAlpha: !0,
        defines: { USE_FOG: "" },
        uniforms: {
            uCol: { value: new __ctx.Ae(0.45, 0.8, 1) },
            uK: { value: 1 },
            fogColor: { value: new __ctx.Ae() },
            fogDensity: { value: 0 },
        },
        vertexShader: `#include <fog_pars_vertex>
 varying vec3 vN, vV; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -mvPosition.xyz; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
        fragmentShader: `#include <fog_pars_fragment>
 varying vec3 vN, vV; uniform vec3 uCol; uniform float uK; void main(){ float f = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2), near = smoothstep(2., 7., length(vFogW - uCam)), a = (.10 + .55 * f) * uK * near; gl_FragColor = vec4(uCol * a * (.5 + f), a * .55); }`,
    });
    return (__ctx.dn(t), { depth: s, col: t });
}
function createCarView({ id: s, gltf: t, gltfLow: e, renderer: i, world: n, quality: r = {}, livery: o = "works", number: a = null, ghost: l = !1, stage: h = null, damage: c = null, }) {
    let f = __ctx.CAR_SPECS.find((jt) => jt.id === s) || __ctx.CAR_SPECS[0], u = jT[f.id], p = n.look, g = !!p.night;
    s = f.id;
    let m = Ax(f), d = new __ctx.tn(), v = new __ctx.tn(), x = new __ctx.tn(), b = new __ctx.tn();
    ((d.name = "car_" + s), d.add(v, x), v.add(b));
    let y = !l && c && c.data ? new __ctx.od(c.data, c.json) : null, w = y && c.json ? new hd(c.json, y.index) : null, S = y ? new Float32Array(y.names.length * 8) : null, M = [], _ = l ? null : am(t, { id: s, skin: y }), T = am(e, { id: s, low: !0 }), E = [], k = __ctx.zl.map(() => ({ value: new __ctx.We(0, 0, 0, 0) })), z = (_ || T).maps.side ?? __ctx.Mi, D = (jt, ee, ue = {}) => {
        let de = Rx(jt, ee, { side: z, ...ue });
        return (E.push(de), de);
    }, R = (jt, ee, ue = {}) => {
        let de = new __ctx.Xe(jt, ee);
        return ((de.castShadow = ue.cast ?? !0),
            (de.receiveShadow = !0),
            (de.frustumCulled = !0),
            ue.order && (de.renderOrder = ue.order),
            de);
    }, I = new Map(), C = [], A = [], L = [], O = [], N, H = null, q, K, W = null, Y = null, j = null, Z = o, $ = a, Q = null, J = () => {
        let jt = Px(s, Z);
        m.uShell.value.setRGB(jt[0] / 255, jt[1] / 255, jt[2] / 255, __ctx.Ri);
    };
    if ((J(),
        m.uScreen.value.set(...u.screen),
        u.wipe.forEach((jt, ee) => {
            (m.uWipe.value[ee].set(jt[0], jt[1], jt[2], jt[3]),
                m.uWipeA.value.setComponent(ee * 2, jt[4]),
                m.uWipeA.value.setComponent(ee * 2 + 1, jt[5]));
        }),
        _)) {
        j = _.maps.livery;
        for (let de of [_.maps.livery, _.maps.gloss, _.maps.cabin])
            de && (de.anisotropy = 8);
        ((Q = hm(s, j, o, a)),
            (N = D("paint", m, { map: Q, gloss: _.maps.gloss })),
            (q = D("multi", m, { map: _.maps.cabin })),
            (K = D("glass", m)));
        let jt = y ? { deform: y } : {}, ee = y
            ? {
                paint: D("paint", m, { map: Q, gloss: _.maps.gloss, ...jt }),
                multi: D("multi", m, { map: _.maps.cabin, ...jt }),
                glass: D("glass", m, jt),
                depth: y.depthMaterial(),
            }
            : null;
        if ((ee && (E.push(ee.depth), (H = ee.paint)), _.maps.screen)) {
            s === "halden" && (Y = Fx());
            let de = Y ? Y.texture : _.maps.screen;
            ((W = new __ctx.rn({
                color: 328965,
                roughness: 0.22,
                emissive: 16777215,
                emissiveMap: de,
                emissiveIntensity: 1,
            })),
                __ctx.dn(W),
                E.push(W));
        }
        let ue = (de, ke) => {
            for (let rt in ke.geo) {
                let Tt = ee && ke.name === "body" && rt !== "screen" ? ee : null, pt = Tt
                    ? Tt[rt]
                    : rt === "paint"
                        ? N
                        : rt === "glass"
                            ? K
                            : rt === "screen"
                                ? W
                                : q, Ft = R(ke.geo[rt], pt, {
                    cast: rt !== "glass" && rt !== "screen",
                    order: rt === "glass" ? 2 : 0,
                });
                (Tt && ((Ft.customDepthMaterial = Tt.depth), M.push(Ft)), de.add(Ft));
            }
            return de;
        };
        for (let de of _.parts.values()) {
            let ke = new __ctx.tn();
            ((ke.name = de.name),
                ke.position.copy(de.pos),
                ke.quaternion.copy(de.quat),
                I.set(de.name, ke));
            let rt = /^(wheel|brake|mudflap)_(..)$/.exec(de.name);
            if (rt && rt[1] === "mudflap") {
                let Tt = de.geo.multi;
                Tt.computeBoundingBox();
                let pt = Tt.boundingBox.max.y, Ft = new __ctx.tn();
                ((Ft.position.y = -pt),
                    ue(Ft, de),
                    (ke.position.y += pt),
                    ke.add(Ft),
                    b.add(ke),
                    A.push({
                        o: ke,
                        i: __ctx.zl.indexOf(rt[2]),
                        L: pt - Tt.boundingBox.min.y,
                        y: ke.position.y,
                        a: 0.05,
                        v: 0,
                        pc: 0,
                    }));
                continue;
            }
            if (rt) {
                let Tt = __ctx.zl.indexOf(rt[2]), pt = (C[Tt] ||= {
                    pivot: new __ctx.tn(),
                    pos: de.pos.clone(),
                    spokes: null,
                    disc: null,
                    mat: D("multi", m, { map: _.maps.cabin, wheel: k[Tt], side: __ctx.Mi }),
                    heat: 0,
                }), Ft = pt.pivot;
                if (rt[1] === "brake") {
                    for (let V in de.geo)
                        ke.add(R(de.geo[V], pt.mat));
                    (ke.position.set(0, 0, 0), Ft.add(ke));
                }
                else {
                    (ke.position.set(0, 0, 0), (pt.spin = ke));
                    for (let V in de.geo)
                        V !== "spokes" && ke.add(R(de.geo[V], pt.mat));
                    ((pt.spokes = R(de.geo.spokes, D("multi", m, { map: _.maps.cabin, wheel: k[Tt], fade: !0 }))),
                        ke.add(pt.spokes),
                        (pt.disc = R(de.disc, D("multi", m, { map: _.maps.cabin, wheel: k[Tt], blur: !0 }), { cast: !1, order: 1 })),
                        (pt.disc.visible = !1),
                        Ft.add(ke, pt.disc),
                        Ft.position.copy(de.pos),
                        (Ft.rotation.order = "YZX"),
                        v.add(Ft));
                }
                continue;
            }
            if (de.name.startsWith("driver_arm")) {
                let Tt = _.parts.get("steering_wheel"), pt = de.geo.multi.attributes.position, Ft = Xn(), V = 0;
                for (let Qt = 0; Qt < pt.count; Qt++)
                    V = Math.max(V, Mr.fromBufferAttribute(pt, Qt).length());
                let ut = 0;
                for (let Qt = 0; Qt < pt.count; Qt++)
                    Mr.fromBufferAttribute(pt, Qt).length() > V * 0.86 &&
                        (Ft.add(Mr), ut++);
                Ft.divideScalar(ut);
                let bt = de.quat.clone().invert(), vt = Nx.set(0, 0, 1)
                    .applyQuaternion(Tt.quat)
                    .applyQuaternion(bt)
                    .clone(), Et = Tt.pos.clone().sub(de.pos).applyQuaternion(bt), Zt = {
                    uArm: { value: new __ctx.We(0, s === "vesper" ? 0.05 : 0.3, 0.8, 0) },
                    uArmAx: { value: new __ctx.We(vt.x, vt.y, vt.z, 0) },
                    uArmO: { value: Et },
                    uArmH: { value: Ft },
                };
                O.push(Zt);
                for (let Qt in de.geo)
                    ke.add(R(de.geo[Qt], D("multi", m, { map: _.maps.cabin, arm: Zt }), {
                        cast: !1,
                    }));
                b.add(ke);
                continue;
            }
            (ue(ke, de),
                b.add(ke),
                de.name.startsWith("needle_") &&
                    L.push({
                        o: ke,
                        name: de.name,
                        q: de.quat.clone(),
                        x: de.extras,
                        v: 0,
                    }));
        }
        for (let de of L)
            if (de.x.angleMin !== void 0) {
                let ke = I.get(de.name);
                de.q.copy(ke.quaternion);
                let rt = t.scene.getObjectByName(de.name), Tt = 2 * Math.atan2(rt.quaternion.z, rt.quaternion.w);
                de.q.multiply(Ul.setFromAxisAngle(fm, -Tt));
            }
    }
    let lt = l ? YT() : null, et = l ? null : D("paint", m, { map: Q, gloss: T.maps.gloss }), B = l ? null : D("multi", m, { map: T.maps.cabin }), xt = [], yt = [];
    for (let jt of T.parts.values()) {
        let ee = new __ctx.tn();
        (ee.position.copy(jt.pos), ee.quaternion.copy(jt.quat), x.add(ee));
        let ue = /^wheel_(..)$/.exec(jt.name);
        (jt.name === "lamp_pod" && yt.push(ee),
            ue &&
                ((ee.rotation.order = "YZX"),
                    (xt[__ctx.zl.indexOf(ue[1])] = { o: ee, pos: jt.pos.clone() })));
        for (let de in jt.geo)
            if (l) {
                let ke = R(jt.geo[de], lt.depth, { cast: !1, order: 6 }), rt = R(jt.geo[de], lt.col, { cast: !1, order: 7 });
                ((ke.receiveShadow = rt.receiveShadow = !1), ee.add(ke, rt));
            }
            else
                ee.add(R(jt.geo[de], de === "paint" ? et : de === "glass" ? K : B, {
                    cast: de !== "glass",
                    order: de === "glass" ? 2 : 0,
                }));
    }
    ((x.visible = l), (v.visible = !l));
    let it = I.get("lamp_pod"), at = y && y.index.has("lamp_pod") ? y.index.get("lamp_pod") : -1, dt = (!!it || at >= 0) && (s !== "vesper" || g);
    if (!dt) {
        it && (it.visible = !1);
        for (let jt of yt)
            jt.visible = !1;
    }
    let ft = (_ || T).empties, Vt = (jt) => (ft[jt] ? ft[jt].clone() : null), It = f.body, G = f.wheelbase / 2, P = {
        cam_driver: Vt("cam_driver") || new __ctx._t(0.36, 1.12, -0.3),
        cam_bonnet: Vt("cam_bonnet") || new __ctx._t(0, 1.12, 0.9),
        cam_bumper: new __ctx._t(0, 0.56, It.L / 2 + 0.06),
        exhausts: Object.keys(ft)
            .filter((jt) => jt.startsWith("exhaust"))
            .sort()
            .map((jt) => ft[jt].clone()),
        lamps: {
            head: [Vt("head_L"), Vt("head_R")],
            pod: Object.keys(ft)
                .filter((jt) => jt.startsWith("pod_"))
                .sort()
                .map((jt) => ft[jt].clone()),
            tail: [
                new __ctx._t(It.W * 0.38, s === "halden" ? 0.82 : s === "vesper" ? 0.8 : 0.62, -It.L / 2 + 0.02),
                new __ctx._t(-It.W * 0.38, s === "halden" ? 0.82 : s === "vesper" ? 0.8 : 0.62, -It.L / 2 + 0.02),
            ],
        },
    };
    (P.lamps.head[0] ||
        (P.lamps.head = [new __ctx._t(0.5, 0.64, 1.9), new __ctx._t(-0.5, 0.64, 1.9)]),
        s === "vesper" &&
            dt &&
            ((P.cam_bonnet = P.cam_bonnet.clone()), (P.cam_bonnet.y += 0.2)));
    let F = __ctx.wx(P);
    s === "tarn" &&
        m.uHeadR.value.set(Math.abs(P.lamps.head[0].x), P.lamps.head[0].y, 1 / 0.085, 0);
    let X = P.lamps.head[0].clone();
    ((X.x = 0),
        (X.z += 0.12),
        dt && P.lamps.pod.length && (X.y = (X.y + P.lamps.pod[0].y) / 2));
    let tt = g && !l ? zx(d, X, { shadow: Math.min(2048, r.shadow || 1024) }) : [], ot = { on: 0, pos: Xn(), dir: Xn(), right: Xn(), up: Xn(), colour: Xn() }, wt = { pos: [Xn(), Xn()], dir: Xn(), colour: Xn() }, Bt = P.exhausts.map((jt) => ({ local: jt, pos: Xn(), dir: Xn() })), kt = l ? null : ie();
    kt && d.add(kt.mesh);
    let Nt = l
        ? null
        : new __ctx.Xe(new __ctx.Gs(It.W + 1.1, It.L + 1.1).rotateX(-Math.PI / 2), new __ctx.Xi({
            transparent: !0,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2,
            uniforms: { b: { value: new __ctx.je(It.W / 2, It.L / 2) } },
            vertexShader: "varying vec2 p; void main(){ p = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
            fragmentShader: "varying vec2 p; uniform vec2 b; void main(){ vec2 d = abs(p) - b + .35; float s = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - .35; gl_FragColor = vec4(0., 0., 0., .82 * smoothstep(.42, -.42, s)); }",
        }));
    Nt && ((Nt.position.y = 0.012), (Nt.renderOrder = -1), d.add(Nt));
    let mt = !l && (r.reflections ?? 1) > 0
        ? new fd(i, (r.reflections ?? 1) > 1 ? 256 : 128)
        : null;
    mt && (m.uCube.value = mt.rt.texture);
    let Mt = new Float32Array(__ctx.gh), gt = null, Yt = -1, Xt = !1, Ht = 0, At = 0, ht = "outside", Ut = 0, Gt = 0, Rt = !1, U = new __ctx.Ae(), Ot = 0;
    function ie() {
        let jt = [...P.lamps.head, ...(dt ? P.lamps.pod : []), ...P.lamps.tail], ee = jt.length, ue = new __ctx.Yi();
        (ue.setAttribute("position", new __ctx.qe(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)),
            ue.setIndex([0, 1, 2, 0, 2, 3]),
            (ue.instanceCount = ee));
        let de = new Float32Array(ee * 4), ke = new Float32Array(ee * 3);
        (jt.forEach((Ft, V) => de.set([Ft.x, Ft.y, Ft.z, Ft.z > 0 ? 1 : -1], V * 4)),
            ue.setAttribute("iP", new __ctx.ui(de, 4)));
        let rt = new __ctx.ui(ke, 3);
        (rt.setUsage(__ctx.Si),
            ue.setAttribute("iC", rt),
            (ue.boundingSphere = new __ctx.Un(new __ctx._t(), 4)));
        let Tt = new __ctx.Xi({
            transparent: !0,
            depthWrite: !1,
            blending: __ctx.cr,
            blendSrc: __ctx.Ts,
            blendDst: __ctx.Ts,
            uniforms: { uCam: __ctx.Ge.uCam },
            vertexShader: "attribute vec4 iP; attribute vec3 iC; varying vec2 u; varying vec3 c; uniform vec3 uCam; void main(){ u = position.xy; vec3 w = (modelMatrix * vec4(iP.xyz, 1.)).xyz, f = normalize((modelMatrix * vec4(0., 0., iP.w, 0.)).xyz), v = cameraPosition - w; float d = length(v), k = max(dot(f, v / d), 0.); c = iC * (iP.w > 0. ? pow(k, 5.) : k * k); float s = (iP.w > 0. ? .34 : .20) * (.6 + .4 * k) + d * (iP.w > 0. ? .010 : .004); vec4 mv = viewMatrix * vec4(w + v / d * .22, 1.); mv.xy += position.xy * s; gl_Position = dot(iC, vec3(1.)) < 1e-4 ? vec4(2., 2., 2., 1.) : projectionMatrix * mv; }",
            fragmentShader: "varying vec2 u; varying vec3 c; void main(){ float r = length(u); if (r > 1.) discard; float a = exp(-r * r * 7.) * .5 + pow(1. - r, 3.) * .10; gl_FragColor = vec4(c * a, 0.); }",
        }), pt = new __ctx.Xe(ue, Tt);
        return ((pt.renderOrder = 8),
            (pt.name = "lamp_glow"),
            { mesh: pt, c: rt, nHead: 2, nPod: dt ? P.lamps.pod.length : 0 });
    }
    let Dt = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0 }, oe = (jt, ee) => (we.stage
        ? we.stage.ground(jt, ee, Dt)
        : ((Dt.h = d.position.y), (Dt.nx = Dt.nz = 0), (Dt.ny = 1)),
        Dt), ne = () => !!gt && ((gt.skin && gt.skin.damaged) || gt.any), _e = [
        ["lamp_HL", __ctx.ye.HEAD_L],
        ["lamp_HR", __ctx.ye.HEAD_R],
        ["lamp_TL", __ctx.ye.TAIL_L],
        ["lamp_TR", __ctx.ye.TAIL_R],
        ["lamp_TL", __ctx.ye.BRAKE_L],
        ["lamp_TR", __ctx.ye.BRAKE_R],
        ["lamp_TL", __ctx.ye.REV_L],
        ["lamp_TR", __ctx.ye.REV_R],
        ["lamp_TL", __ctx.ye.IND_L],
        ["lamp_TR", __ctx.ye.IND_R],
        ["lamp_pod", __ctx.ye.POD],
        ["bumper_F", __ctx.ye.FOGLAMP],
    ];
    function xe() {
        let jt = Mr.set(-0.5, 0, -1), ee = Nx.set(0.5, 1, 1), ue = gt.skin;
        for (let de of ue.parts) {
            if (S[de.i * 8 + 3] < 0.5 || (gt.state && gt.state[de.i] > 1))
                continue;
            let rt = de.i * 8;
            Ul.set(S[rt + 4], S[rt + 5], S[rt + 6], S[rt + 7]);
            for (let Tt = de.a; Tt < de.e; Tt += 3)
                (Ol.set(ue.x[Tt * 3], ue.x[Tt * 3 + 1], ue.x[Tt * 3 + 2]).applyQuaternion(Ul),
                    (Ol.x += S[rt]),
                    (Ol.y += S[rt + 1]),
                    (Ol.z += S[rt + 2]),
                    jt.min(Ol),
                    ee.max(Ol));
        }
        (we.obb.half.copy(ee).sub(jt).multiplyScalar(0.5).addScalar(0.06),
            we.obb.centre.copy(ee).add(jt).multiplyScalar(0.5));
    }
    let we = {
        id: s,
        spec: f,
        group: d,
        anchors: P,
        stage: h || n.stage || null,
        uniforms: m,
        liveries: __ctx.zo(s),
        vel: Xn(),
        lod: 0,
        obb: {
            half: new __ctx._t(It.W / 2 + 0.06, It.H / 2 + 0.12, It.L / 2 + 0.06),
            centre: new __ctx._t(0, It.H / 2 + 0.1, 0),
        },
        lights: { spots: tt, beam: ot, tail: wt, brake: 0 },
        fxInfo: { exhausts: Bt, beam: ot, tail: wt, broken: Mt, flat: Nt },
        parts: I,
        wheels: C,
        bend: y,
        pose(jt, ee) {
            let ue = jt.x ?? jt[0], de = jt.y ?? jt[1], ke = jt.z ?? jt[2];
            (d.position.set(ue, de, ke),
                ee.x !== void 0
                    ? d.quaternion.set(ee.x, ee.y, ee.z, ee.w)
                    : d.quaternion.set(ee[0], ee[1], ee[2], ee[3]),
                d.updateMatrixWorld(!0));
        },
        update: fe,
        dirt(jt, ee) {
            let ue = m.uDirt.value, de = jt === "mud" ? "y" : jt === "snow" ? "z" : "x";
            ue[de] = Ms(ue[de] + ee, 0, 1);
        },
        clean() {
            m.uDirt.value.set(0, 0, 0, 0);
        },
        without: at >= 0 && !dt ? ["lamp_pod"] : [],
        get view() {
            return gt;
        },
        seats(jt) {
            F.follow(gt, jt);
        },
        get livery() {
            return Z;
        },
        setView(jt) {
            if (((gt = jt || null), (Yt = -1), !gt)) {
                (y && y.clear(),
                    we.obb.half.copy(Ee.half),
                    we.obb.centre.copy(Ee.centre));
                for (let ee of m.uCrack.value)
                    ee.w = 0;
            }
        },
        setLivery(jt) {
            ((Z = jt), Se());
        },
        setNumber(jt) {
            (($ = jt), Se());
        },
        wear: () => ({ dirt: m.uDirt.value.toArray() }),
        applyWear(jt) {
            jt && jt.dirt ? m.uDirt.value.fromArray(jt.dirt) : we.clean();
        },
        setQuality(jt) {
            r = { ...r, ...jt };
        },
        ghost(jt, ee = 1) {
            ((d.visible = !!jt), lt && (lt.col.uniforms.uK.value = ee));
        },
        reflReset() {
            mt && (mt.done = 0);
        },
        drawCalls() {
            let jt = 0;
            return (v.traverse((ee) => {
                ee.isMesh && jt++;
            }),
                jt);
        },
        dispose() {
            (d.parent && d.parent.remove(d), y && y.dispose());
            for (let jt of [_, T])
                if (jt)
                    for (let ee of jt.parts.values()) {
                        for (let ue in ee.geo)
                            ee.geo[ue].dispose();
                        ee.disc && ee.disc.dispose();
                    }
            for (let jt of E)
                jt.dispose();
            (lt && (lt.depth.dispose(), lt.col.dispose()),
                mt && mt.dispose(),
                Y && Y.dispose(),
                Q && Q !== j && Q.dispose(),
                kt && (kt.mesh.geometry.dispose(), kt.mesh.material.dispose()),
                Nt && (Nt.geometry.dispose(), Nt.material.dispose()));
            for (let jt of tt)
                jt.dispose();
        },
    };
    function Se() {
        if ((J(), l))
            return;
        let jt = hm(s, j, Z, $);
        (Q !== j && Q !== jt && Q.dispose(),
            (Q = N.map = et.map = jt),
            H && (H.map = jt));
    }
    let Ee = { half: we.obb.half.clone(), centre: we.obb.centre.clone() };
    function fe(jt, ee, { camera: ue = null, view: de = "outside" } = {}) {
        ((jt = Math.min(jt, 0.1)), Ht++);
        let ke = de === "cockpit", rt = 1 / Math.max(p.exposure || 1, 0.05), Tt = ee.speed || 0, pt = ee.status || null, Ft = ne();
        if (((ht = de),
            d.updateMatrixWorld(!0),
            m.uW2C.value.copy(d.matrixWorld).invert(),
            m.uC2W.value.setFromMatrix4(d.matrixWorld),
            ee.vel
                ? we.vel.set(ee.vel.x ?? ee.vel[0], ee.vel.y ?? ee.vel[1], ee.vel.z ?? ee.vel[2])
                : we.vel
                    .set(0, 0, Tt * (ee.reversing ? -1 : 1))
                    .applyQuaternion(d.quaternion),
            !l && ue)) {
            let se = we.forceLow ? 0.001 : ue.projectionMatrix.elements[5] / 2.1;
            ((Rt =
                Mr.setFromMatrixPosition(ue.matrixWorld).distanceTo(d.position) /
                    (we.forceLow ? 0.001 : Math.max(se, 0.3)) >
                    (Rt ? 38 : 43) &&
                    !ke &&
                    !Ft),
                (v.visible = !Rt),
                (x.visible = Rt),
                (we.lod = Rt ? 1 : 0));
        }
        let V = ee.wheels, ut = Ft ? gt.wheel : null, bt = 0;
        for (let se = 0; se < 4; se++) {
            let pe = V[se], me = ut ? ut[se] : null, Te = pe.comp || 0, Me = u.bump + (me ? Ms(me.dy, 0, 0.15) : 0), Ue = Te > Me * 0.6
                ? Me * 0.6 + Me * 0.4 * Math.tanh((Te - Me * 0.6) / (Me * 0.4))
                : Te;
            bt += Math.max(0, Te - Ue) * 0.25;
            let si = Ms(pe.camber || 0, -0.12, 0.12), yi = (si + (me ? 2 * ((pe.camber || 0) - si) : 0)) * (se & 1 ? -1 : 1), zi = pe.punctured ? 0.028 : 0, ni = xt[se];
            if ((ni &&
                (ni.o.position.set(ni.pos.x, ni.pos.y + Ue - zi, ni.pos.z),
                    ni.o.rotation.set(pe.spin || 0, pe.steer || 0, yi * 0.5, "YZX")),
                _)) {
                let Qi = C[se], Ns = Math.abs(pe.omega || 0), Cr = Dx(14, 44, Ns), Ss = k[se].value;
                (Qi.pivot.position.set(Qi.pos.x + (me ? me.dx : 0), Qi.pos.y + Ue - zi, Qi.pos.z + (me ? me.dz : 0)),
                    Qi.pivot.rotation.set(0, pe.steer || 0, yi * 0.5, "YZX"),
                    (Qi.spin.rotation.x = pe.spin || 0),
                    (Ss.x = Cr),
                    (Ss.z = pe.punctured && !pe.lost ? Math.min(1, Ss.z + jt * 4) : 0),
                    (Ss.w = pt && pt.shred && !pe.lost ? pt.shred[se] : 0),
                    (Qi.spokes.visible = Cr < 0.985),
                    (Qi.disc.visible = Cr > 0.01));
                let Bo = (ee.brake || 0) * Ns * f.wheel.radius * (se < 2 ? 0.0135 : 0.008) +
                    (se > 1 ? (ee.handbrake || 0) * Math.min(Tt, 20) * 0.004 : 0);
                ((Qi.heat = Ms(Qi.heat + jt * (Bo - Qi.heat * (0.1 + 0.0045 * Tt)), 0, 1)),
                    (Ss.y = Dx(0.3, 1.05, Qi.heat)));
            }
        }
        if (((b.position.y = ke ? 0 : bt), y)) {
            if (Ft)
                S.set(gt.T);
            else
                for (let se = 0; se < S.length; se += 8)
                    ((S[se] =
                        S[se + 1] =
                            S[se + 2] =
                                S[se + 4] =
                                    S[se + 5] =
                                        S[se + 6] =
                                            0),
                        (S[se + 3] = S[se + 7] = 1));
            if (w)
                for (let se = 0; se < 4; se++) {
                    let pe = C[se].pivot;
                    (Ft && pt && pt.lost[se]) ||
                        w.set(S, se, pe.position, Ul.setFromEuler(pe.rotation), b.position.y, V[se].spin || 0, Ft ? gt.state : null);
                }
            if (Ft)
                for (let se = 0; se < 4; se++) {
                    let pe = C[se], me = se * 8, Te = gt.wheelT;
                    if (((pe.pivot.visible = !0), !(!pt || !pt.lost[se]))) {
                        if (Te[me + 3] < 0.5) {
                            pe.pivot.visible = !1;
                            continue;
                        }
                        (pe.pivot.quaternion.set(Te[me + 4], Te[me + 5], Te[me + 6], Te[me + 7]),
                            pe.pivot.position
                                .copy(pe.pos)
                                .applyQuaternion(pe.pivot.quaternion),
                            (pe.pivot.position.x += Te[me]),
                            (pe.pivot.position.y += Te[me + 1] + b.position.y),
                            (pe.pivot.position.z += Te[me + 2]));
                    }
                }
            else if (Xt)
                for (let se of C)
                    se.pivot.visible = !0;
            if ((at >= 0 && !dt && (S[at * 8 + 3] = 0),
                y.update(Ft ? gt.skin : null, S),
                Ft !== Xt)) {
                for (let se of M)
                    se.frustumCulled = !Ft;
                ((Xt = Ft),
                    Ft || (we.obb.half.copy(Ee.half), we.obb.centre.copy(Ee.centre)));
            }
            if ((Ft &&
                (Yt !== gt.skin.version || (Ht & 7) === 0) &&
                ((Yt = gt.skin.version), xe()),
                Ft && gt.crack))
                for (let se = 0; se < 3; se++)
                    m.uCrack.value[se].fromArray(gt.crack, se * 4);
            else
                for (let se of m.uCrack.value)
                    se.w = 0;
            for (let [se, pe] of _e) {
                let me = y.index.get(se);
                Mt[pe] =
                    me === void 0
                        ? 0
                        : S[me * 8 + 3] < 0.5
                            ? 1
                            : pt && pt.h[se] !== void 0 && pe !== __ctx.ye.FOGLAMP
                                ? Ms(pt.h[se], 0, 1)
                                : 0;
            }
        }
        m.uBox.value.w = 0;
        {
            let se = d.position;
            if (we.stage) {
                let pe = oe(se.x, se.z);
                m.uBox.value.w = Ms(se.y - pe.h, 0, 3);
            }
        }
        let vt = m.uLamp.value, Et = !!ee.lights || g, Zt = ee.brake > 0.06 || ee.braking || ee.handbrake > 0.3 ? 1 : 0, Qt = (se, pe, me, Te) => {
            let Me = 1 - Mt[se];
            vt[se].set(pe * rt * Me, me * rt * Me, Te * rt * Me);
        }, re = Et ? (g ? 46 : 26) : 7, Jt = Et ? 1.5 : 0;
        (Qt(__ctx.ye.HEAD_L, re, re * 0.95, re * 0.86),
            Qt(__ctx.ye.HEAD_R, re, re * 0.95, re * 0.86));
        let nt = Et && dt ? (g ? 40 : 20) : 0;
        (Qt(__ctx.ye.POD, nt, nt * 0.93, nt * 0.78),
            Qt(__ctx.ye.FOGLAMP, Et ? 9 : 0, Et ? 8 : 0, Et ? 6 : 0),
            Qt(__ctx.ye.TAIL_L, Jt, Jt * 0.012, Jt * 0.006),
            Qt(__ctx.ye.TAIL_R, Jt, Jt * 0.012, Jt * 0.006));
        let ct = Zt * 7;
        if ((Qt(__ctx.ye.BRAKE_L, ct, ct * 0.018, ct * 0.008),
            Qt(__ctx.ye.BRAKE_R, ct, ct * 0.018, ct * 0.008),
            Zt && s !== "tarn"))
            for (let se of [__ctx.ye.TAIL_L, __ctx.ye.TAIL_R])
                vt[se]
                    .multiplyScalar(1)
                    .addScaledVector(Mr.set(3, 0.04, 0.02), rt * (1 - Mt[se]));
        let St = ee.reversing || ee.gear < 0 ? 9 : 0;
        if ((Qt(__ctx.ye.REV_L, St, St * 0.95, St * 0.85),
            Qt(__ctx.ye.REV_R, St, St * 0.95, St * 0.85),
            vt[__ctx.ye.SCREEN].set(0.02, 0.3, 0.16).multiplyScalar(rt * (g ? 0.6 : 1)),
            vt[__ctx.ye.GAUGE].setScalar(rt * (g ? 14 : 0.16)),
            (m.uNightIn.value = g ? rt * 0.085 : 0),
            vt[__ctx.ye.DISC].setScalar(5 * rt),
            W && (W.emissiveIntensity = rt * (g ? 0.55 : 0.75)),
            kt)) {
            let se = kt.c.array, pe = g ? 0.75 : Et ? 0.32 : 0.1, me = (Me, Ue, si) => {
                ((se[Me * 3] = Ue.x * si),
                    (se[Me * 3 + 1] = Ue.y * si),
                    (se[Me * 3 + 2] = Ue.z * si));
            };
            (me(0, vt[__ctx.ye.HEAD_L], pe * 0.1), me(1, vt[__ctx.ye.HEAD_R], pe * 0.1));
            for (let Me = 0; Me < kt.nPod; Me++)
                me(2 + Me, vt[__ctx.ye.POD], pe * 0.09);
            let Te = 2 + kt.nPod;
            for (let Me = 0; Me < 2; Me++)
                (Mr.copy(vt[__ctx.ye.TAIL_L + Me]).add(vt[__ctx.ye.BRAKE_L + Me]),
                    me(Te + Me, Mr, g ? 0.075 : 0.02));
            ((kt.c.needsUpdate = !0), (kt.mesh.visible = !ke));
        }
        let zt = 1 - 0.45 * Mt[__ctx.ye.HEAD_L] - 0.45 * Mt[__ctx.ye.HEAD_R];
        if (!l) {
            (d.localToWorld(ot.pos.copy(X)),
                ot.dir.set(0, -0.004, 1).normalize().applyQuaternion(d.quaternion),
                ot.right.set(-1, 0, 0).applyQuaternion(d.quaternion),
                ot.up.crossVectors(ot.right, ot.dir),
                (ot.on = g && Et ? zt : 0));
            let se = 8200 * rt * ot.on * (dt ? 1.15 : 1);
            (ot.colour.set(se, se * 0.955, se * 0.87),
                tt.length &&
                    ((tt[0].intensity = se),
                        tt[0].target.position.set(X.x + (Mt[__ctx.ye.HEAD_L] - Mt[__ctx.ye.HEAD_R]) * 0.6, X.y - 0.04, X.z + 10),
                        (tt[1].intensity = 15 * rt * ot.on)));
            for (let pe = 0; pe < 2; pe++)
                d.localToWorld(wt.pos[pe].copy(P.lamps.tail[pe]));
            (wt.dir.set(0, 0, -1).applyQuaternion(d.quaternion),
                wt.colour
                    .set(1, 0.02, 0.008)
                    .multiplyScalar(0.5 * rt * ((Et ? 0.3 : 0) + Zt * 1.5)),
                (we.lights.brake = Zt));
            for (let pe of Bt)
                (d.localToWorld(pe.pos.copy(pe.local)),
                    pe.dir
                        .set(Math.abs(pe.local.x) > It.W * 0.45
                        ? Math.sign(pe.local.x) * 0.8
                        : 0, 0, -1)
                        .normalize()
                        .applyQuaternion(d.quaternion));
        }
        if (l)
            return;
        let Wt = m.uDirt.value, Kt = Tt * jt, le = 0, te = 0, qt = 0, he = 0, st = 0;
        for (let se = 0; se < 4; se++) {
            let pe = V[se], me = pe.surf;
            if (pe.contact === !1) {
                le++;
                continue;
            }
            (me === 7
                ? te++
                : me >= 3 && me <= 5
                    ? (qt += me === 5 ? 2 : me === 4 ? 0.3 : 1)
                    : me !== 6 && (he += me === 2 ? 0.35 : 1),
                (st += pe.slide || 0));
        }
        Wt.w = n.snow ? 1 : 0;
        let Lt = 1 + Math.min(st, 40) * 0.035;
        if ((he &&
            (Wt.x +=
                (0.93 - Wt.x) * (1 - Math.exp((-Kt * he * 0.25 * Lt) / 2600))),
            qt &&
                ((Wt.z +=
                    (0.92 - Wt.z) * (1 - Math.exp((-Kt * qt * 0.25 * Lt) / 2300))),
                    (Wt.x *= Math.exp(-Kt / 9e3))),
            te &&
                Tt > 3 &&
                ((Wt.y += (0.62 - Wt.y) * (1 - Math.exp((-Kt * te * 0.25) / 26))),
                    (Wt.x += (0.25 - Wt.x) * (1 - Math.exp((-Kt * te * 0.25) / 90))),
                    (Wt.z *= Math.exp(-Kt / 60))),
            n.dustColour &&
                (Ht & 31) === 1 &&
                (n.dustColour((n.snow, 0), U),
                    m.uDustCol.value.lerp(U, Ht < 40 ? 1 : 0.2)),
            Rt)) {
            Ie(Tt);
            return;
        }
        let Pt = (-((V[0].steer || 0) + (V[1].steer || 0)) / 2) * f.steer.ratio, $t = u.visor, ae = $t * Math.tanh(Pt / $t);
        Ut += (ae - Ut) * Math.min(1, jt * 30);
        let ce = I.get("steering_wheel"), Ne = _.parts.get("steering_wheel");
        ce && ce.quaternion.copy(Ne.quat).multiply(Ul.setFromAxisAngle(fm, Ut));
        for (let se of O)
            se.uArm.value.x = Ut;
        At += (Ms(-ae * 0.3, -0.4, 0.4) - At) * Math.min(1, jt * 5);
        let Le = I.get("driver_head"), Oe = I.get("codriver_head");
        (Le && ((Le.visible = !ke), (Le.rotation.y = At)),
            Oe &&
                Oe.rotation.set(0.16 + 0.05 * Math.sin(__ctx.Ge.uTime.value * 0.7), At * 0.3, 0),
            (m.uInside.value = ke ? 1 : 0));
        for (let se of L) {
            let pe = se.name, me = pe === "needle_rev"
                ? ee.rpm || 0
                : pe === "needle_speed"
                    ? Tt * 3.6
                    : pe === "needle_boost"
                        ? 0.35 + (ee.boost || 0) * 1.45
                        : pe === "needle_oilp"
                            ? (2.2 + (ee.rpm || 0) / 1900) *
                                (pt ? Math.min(1, pt.oil * 3) : 1)
                            : pe === "needle_water"
                                ? pt
                                    ? pt.temp
                                    : 88
                                : pt
                                    ? pt.temp + 12
                                    : 100;
            se.v += (me - se.v) * Math.min(1, jt * 22);
            let Te = se.x, Me = pe === "needle_speed" ? 220 : 1e4, Ue = Te.angleMin !== void 0
                ? Te.angleMin +
                    (Te.angleMax - Te.angleMin) *
                        Ms((se.v - Te.min) / (Te.max - Te.min), 0, 1.02)
                : -4.712389 * Ms(se.v / Me, 0, 1.03);
            se.o.quaternion.copy(se.q).multiply(Ul.setFromAxisAngle(fm, Ue));
        }
        ((ve += jt),
            Y && ve > (ke ? 0.03 : 0.5) && (Y.update(ve, ee, f), (ve = 0)));
        let Ve = Math.sin(__ctx.Ge.uTime.value * 23) * 0.5 +
            Math.sin(__ctx.Ge.uTime.value * 37 + 1) * 0.5;
        for (let se of A) {
            let pe = V[se.i], me = pe.comp || 0, Te = jt > 0 ? (me - se.pc) / jt : 0;
            se.pc = me;
            let Me = Math.min(0.62, Tt * Tt * 55e-5) +
                Ve * Math.min(0.1, Tt * 0.003) -
                (Tt - Gt) * 0.1;
            ((se.v += (-(se.a - Me) * 160 - se.v * 9 - Ms(Te, -3, 3) * 9) * jt),
                (se.a = Ms(se.a + se.v * jt, -0.15, 1.25)));
            let Ue = se.y - 0.015 + b.position.y - Math.max(0, m.uBox.value.w * 0), si = Ue < se.L ? Math.acos(Ms(Ue / se.L, 0, 1)) : 0;
            ((se.o.rotation.x = Math.max(se.a, si)), (se.o.rotation.z = Ve * 0.02));
        }
        ((Gt = Tt), Ie(Tt));
    }
    function Ie(jt) {
        if (!mt || !d.visible || we.noDraw)
            return;
        let ee = mt.done < 6 ? 6 : ht === "cockpit" ? Ht & 1 : r.reflections > 1 ? 2 : 1;
        ee &&
            (Mr.set(0, 0.95, 0).applyQuaternion(d.quaternion).add(d.position),
                (Fe.length = 0),
                Fe.push(d),
                we.hideInMirror && Fe.push(...we.hideInMirror),
                mt.update(n.scene, Mr, ee, Fe),
                m.uCubeP.value.set(0, 0.95, 0, mt.done >= 6 ? 1 : 0));
    }
    we.warmMirror = () => {
        if (!mt)
            return;
        let jt = [d];
        (mt.update(n.scene, d.position, 1, jt), (mt.done = 0));
    };
    let ve = 9, Fe = [];
    return we;
}
__ctx.createCarView = createCarView;
__ctx.Ox = () => ({
    uDepth: { value: null },
    uRes: { value: new __ctx.je(0, 0) },
    uNearFar: { value: new __ctx.je(0.1, 2e3) },
});
__ctx.Ux = () => ({
    uSunC: { value: new __ctx._t() },
    uGnd: { value: new __ctx._t(0.2, 0.17, 0.12) },
    uSh0: { value: null },
    uSh1: { value: null },
    uSM0: { value: new __ctx.Pe() },
    uSM1: { value: new __ctx.Pe() },
    uShOn: { value: 0 },
    uBeamP: { value: new __ctx._t() },
    uBeamD: { value: new __ctx._t(0, 0, 1) },
    uBeamR: { value: new __ctx._t(1, 0, 0) },
    uBeamU: { value: new __ctx._t(0, 1, 0) },
    uBeamC: { value: new __ctx._t() },
    uTailP: { value: [new __ctx._t(), new __ctx._t()] },
    uTailD: { value: new __ctx._t(0, 0, -1) },
    uTailC: { value: new __ctx._t() },
    uFlashP: { value: new __ctx.We(0, 0, 0, 1) },
    uFlashC: { value: new __ctx._t() },
    uW2C: { value: new __ctx.Pe() },
    uBody: { value: new __ctx._t(0.9, 1.45, 2.05) },
    fogColor: { value: new __ctx.Ae() },
    fogDensity: { value: 0 },
});
__ctx.Fo = `
uniform sampler2D uDepth; uniform vec2 uRes, uNearFar;
float sceneZ(){ if (uRes.x < 1.) return 1e6; float z = texture2D(uDepth, gl_FragCoord.xy / uRes).x; return uNearFar.x * uNearFar.y / max(uNearFar.y - z * (uNearFar.y - uNearFar.x), 1e-5); }
float softFade(float range){ float d = sceneZ() - 1. / gl_FragCoord.w; return clamp(d / range, 0., 1.); }
`;
__ctx.Bl = `
#include <fog_pars_fragment>
#include <packing>
uniform sampler2D uSh0, uSh1; uniform mat4 uSM0, uSM1; uniform float uShOn; uniform vec3 uSunC, uGnd, uTailP[2], uTailD, uTailC, uFlashC; uniform vec4 uFlashP; uniform mat4 uW2C; uniform vec3 uBody;
${__ctx.ud}
float airShadow(vec3 p){
  vec4 c = canopyAt(p); float far = mix(c.g, c.b, smoothstep(3., 15., p.y - c.a)); if (uShOn < .5) return far;
  vec4 a = uSM0 * vec4(p, 1.), b = uSM1 * vec4(p, 1.); vec2 e = abs(a.xy * 2. - 1.), g = abs(b.xy * 2. - 1. - uShift); float kb = max(g.x, g.y);
  if (max(e.x, e.y) < .96) return step(a.z - .0006, unpackRGBAToDepth(textureLod(uSh0, a.xy, 0.)));
  if (kb < .9 && b.z < 1.) return mix(step(b.z - .001, unpackRGBAToDepth(textureLod(uSh1, b.xy, 0.))), far, smoothstep(.72, .9, kb)); return far;
}
float phaseHG(float mu, float g){ return (1. - g * g) / pow(max(1. + g * g - 2. * g * mu, 1e-3), 1.5); }
vec3 skyAmb(vec3 p){ return (skyTex(vec3(0., 1., 0.), 6.) * .6 + skyTex(normalize(vec3(uSunDir.x, .35, uSunDir.z)), 6.) * .2 + skyTex(normalize(vec3(-uSunDir.x, .35, -uSunDir.z)), 6.) * .2) * ambientOpen(p); }
vec3 lampAir(vec3 p){ vec3 r = beamAt(p); for (int i = 0; i < 2; i++) { vec3 d = p - uTailP[i]; float l2 = dot(d, d); r += uTailC * max(.15 + dot(d, uTailD) / sqrt(l2 + .01), 0.) / (l2 + .35); } vec3 f = p - uFlashP.xyz; r += uFlashC / (dot(f, f) + .25); return r; }
`;
}
