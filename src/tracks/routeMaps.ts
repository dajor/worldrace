// @ts-nocheck
export function init(__ctx: any): void {
function S0(s, { terrain: t = !0, grid: e = 240 } = {}) {
    let i = Math.max(0, Math.floor(s.startS)), n = Math.min(s.n - 1, Math.ceil(s.finishS)), r = s.ds || 1, o = 1e9, a = -1e9, l = 1e9, h = -1e9, c = 1e9, f = -1e9, u = 0, p = 0;
    for (let _ = i; _ <= n; _++)
        ((o = Math.min(o, s.x[_])),
            (a = Math.max(a, s.x[_])),
            (l = Math.min(l, s.z[_])),
            (h = Math.max(h, s.z[_])),
            (c = Math.min(c, s.y[_])),
            (f = Math.max(f, s.y[_])));
    for (let _ = i + 10; _ <= n; _ += 10) {
        let T = s.y[_] - s.y[_ - 10];
        T > 0 ? (u += T) : (p -= T);
    }
    let g = h - l > (a - o) * 1.15, m = g ? (_, T) => [T, -_] : (_, T) => [_, T], d = g ? (_, T) => [-T, _] : (_, T) => [_, T], v = Math.max(1, Math.round((n - i) / 900)), x = [], b = [];
    for (let _ = i; _ < n; _ += v)
        (x.push(m(s.x[_], s.z[_])), b.push(s.y[_]));
    (x.push(m(s.x[n], s.z[n])), b.push(s.y[n]));
    let [y, w] = [m(o, l), m(a, h)], S = {
        u0: Math.min(y[0], w[0]),
        u1: Math.max(y[0], w[0]),
        v0: Math.min(y[1], w[1]),
        v1: Math.max(y[1], w[1]),
    }, M = {
        id: s.id,
        name: s.name,
        reverse: !!s.reverse,
        turn: g,
        box: S,
        pts: x,
        prof: b,
        step: v * r,
        length: (n - i) * r,
        lo: c,
        hi: f,
        up: Math.round(u),
        down: Math.round(p),
        splits: s.splits.map((_) => (_ - s.startS) * r),
        relief: null,
        notes: (s.notes || [])
            .filter((_) => _.s >= s.startS && _.s <= s.finishS)
            .map((_) => ({ s: (_.s - s.startS) * r, tokens: _.tokens })),
    };
    return (t && typeof s.ground == "function" && (M.relief = d_(s, M, d, e)),
        M);
}
__ctx.S0 = S0;
__ctx.Xc = { x: 0, y: 150, w: 1330, h: 660, pad: 84 };
var _0 = (s, t, e) => {
    let i = s.box.u1 - s.box.u0, n = s.box.v1 - s.box.v0, r = Math.min((t.w - 2 * e) / i, (t.h - 2 * e) / n);
    return {
        k: r,
        ox: t.x + t.w / 2 - (r * (s.box.u0 + s.box.u1)) / 2,
        oy: t.y + t.h / 2 - (r * (s.box.v0 + s.box.v1)) / 2,
    };
};
function d_(s, t, e, i) {
    let { k: n, ox: r, oy: o } = _0(t, __ctx.Xc, __ctx.Xc.pad), a = (-340 - r) / n, l = (1940 - r) / n, h = (-90 - o) / n, c = (1220 - o) / n, f = (l - a) / i, u = (s.size || 1e9) / 2 - 5, p = (M) => (M > u ? 2 * u - M : M < -u ? -2 * u - M : M), g = Math.ceil((l - a) / f) + 1, m = Math.ceil((c - h) / f) + 1, d = new Float32Array(g * m), v = new Uint8Array(g * m), x = {}, b = 1e9, y = -1e9;
    for (let M = 0; M < m; M++)
        for (let _ = 0; _ < g; _++) {
            let [T, E] = e(a + _ * f, h + M * f).map(p);
            s.ground(T, E, x);
            let k = M * g + _;
            ((d[k] = x.h),
                x.surf === 7 && (v[k] = 1),
                isFinite(x.h)
                    ? ((b = Math.min(b, x.h)), (y = Math.max(y, x.h)))
                    : (d[k] = 0));
        }
    let w = new Float32Array(d);
    for (let M = 1; M < m - 1; M++)
        for (let _ = 1; _ < g - 1; _++) {
            let T = M * g + _;
            w[T] =
                (d[T] * 4 +
                    2 * (d[T - 1] + d[T + 1] + d[T - g] + d[T + g]) +
                    d[T - g - 1] +
                    d[T - g + 1] +
                    d[T + g - 1] +
                    d[T + g + 1]) /
                    16;
        }
    let S = null;
    if (v.includes(1)) {
        let M = new Float32Array(g * m);
        S = new Float32Array(g * m);
        for (let _ = 1; _ < m - 1; _++)
            for (let T = 1; T < g - 1; T++) {
                let E = _ * g + T;
                if (!(v[E] |
                    v[E - 1] |
                    v[E + 1] |
                    v[E - g] |
                    v[E + g] |
                    v[E - g - 1] |
                    v[E - g + 1] |
                    v[E + g - 1] |
                    v[E + g + 1]))
                    continue;
                let k = 0;
                for (let z = -1; z <= 1; z++)
                    for (let D = -1; D <= 1; D++) {
                        let [R, I] = e(a + (T + z / 3) * f, h + (_ + D / 3) * f).map(p);
                        (s.ground(R, I, x), x.surf === 7 && k++);
                    }
                M[E] = k / 9;
            }
        for (let _ = 1; _ < m - 1; _++)
            for (let T = 1; T < g - 1; T++) {
                let E = _ * g + T;
                S[E] = (M[E] * 4 + M[E - 1] + M[E + 1] + M[E - g] + M[E + g]) / 8;
            }
    }
    return { u0: a, v0: h, cell: f, nx: g, ny: m, H: w, wet: S, lo: b, hi: y };
}
var p_ = [2, 5, 10, 20, 25, 50, 100, 200];
function qv(s, t) {
    let { nx: e, ny: i, H: n } = s, r = new Map(), o = [], a = (u, p) => {
        ((r.get(u) || r.set(u, []).get(u)).push(p),
            (r.get(p) || r.set(p, []).get(p)).push(u));
    }, l = new Map(), h = (u, p, g) => (l.has(u) || l.set(u, [p, g]), u), c = (u, p) => (t - u) / (p - u);
    for (let u = 0; u < i - 1; u++)
        for (let p = 0; p < e - 1; p++) {
            let g = u * e + p, m = n[g], d = n[g + 1], v = n[g + e + 1], x = n[g + e], b = (m > t) | ((d > t) << 1) | ((v > t) << 2) | ((x > t) << 3);
            if (!b || b === 15)
                continue;
            let y = () => h(g * 2, p + c(m, d), u), w = () => h((g + e) * 2, p + c(x, v), u + 1), S = () => h(g * 2 + 1, p, u + c(m, x)), M = () => h((g + 1) * 2 + 1, p + 1, u + c(d, v));
            switch (b) {
                case 1:
                case 14:
                    a(S(), y());
                    break;
                case 2:
                case 13:
                    a(y(), M());
                    break;
                case 3:
                case 12:
                    a(S(), M());
                    break;
                case 4:
                case 11:
                    a(M(), w());
                    break;
                case 6:
                case 9:
                    a(y(), w());
                    break;
                case 7:
                case 8:
                    a(S(), w());
                    break;
                case 5:
                    (a(S(), y()), a(M(), w()));
                    break;
                case 10:
                    (a(y(), M()), a(S(), w()));
                    break;
            }
        }
    let f = (u, p) => {
        let g = [u], m = u, d = p;
        for (; d != null;) {
            let v = r.get(m), x = r.get(d);
            (v.splice(v.indexOf(d), 1),
                x.splice(x.indexOf(m), 1),
                g.push(d),
                (m = d),
                (d = x[0]));
        }
        return g;
    };
    for (let [u, p] of r)
        p.length === 1 && o.push(f(u, p[0]));
    for (let [u, p] of r)
        p.length && o.push(f(u, p[0]));
    return o.map((u) => u.map((p) => l.get(p)));
}
var M0 = (s) => {
    let t = `M${__ctx.Qe(s[0][0])} ${__ctx.Qe(s[0][1])}`;
    for (let i = 1; i < s.length - 1; i++)
        t += `Q${__ctx.Qe(s[i][0])} ${__ctx.Qe(s[i][1])} ${__ctx.Qe((s[i][0] + s[i + 1][0]) / 2)} ${__ctx.Qe((s[i][1] + s[i + 1][1]) / 2)}`;
    let e = s[s.length - 1];
    return t + `L${__ctx.Qe(e[0])} ${__ctx.Qe(e[1])}`;
};
function m_(s, t, e) {
    if (typeof document > "u")
        return "";
    let i = document.createElement("canvas");
    ((i.width = s.nx), (i.height = s.ny));
    let n = i.getContext("2d"), r = n.createImageData(s.nx, s.ny), { nx: o, ny: a, H: l } = s, h = 1.5 / s.cell;
    for (let c = 0; c < a; c++)
        for (let f = 0; f < o; f++) {
            let u = c * o + f, p = (l[u + (f < o - 1 ? 1 : 0)] - l[u - (f ? 1 : 0)]) * h, g = (l[u + (c < a - 1 ? o : 0)] - l[u - (c ? o : 0)]) * h, m = Math.hypot(p, g, 2), d = (p * 0.62 + g * 0.62 + 2 * 0.5) / m - 0.5, v = d < 0 ? t : e, x = Math.min(1, Math.abs(d) * (d < 0 ? 1.55 : 2)) * (d < 0 ? 150 : 210), b = u * 4;
            ((r.data[b] = v[0]),
                (r.data[b + 1] = v[1]),
                (r.data[b + 2] = v[2]),
                (r.data[b + 3] = x));
        }
    return (n.putImageData(r, 0, 0), i.toDataURL());
}
var Gv = {
    forest: {
        paper: "#dfe6d2",
        line: "#a8763c",
        dark: [58, 70, 38],
        light: [250, 251, 238],
        water: "#8fbdd6",
        waterLine: "#3c7ba3",
    },
    snow: {
        paper: "#eaeff1",
        line: "#5f88a3",
        dark: [84, 112, 140],
        light: [255, 255, 255],
        water: "#8fbdd6",
        waterLine: "#3c7ba3",
    },
}, g_ = (s, t, e, i, n = 46) => `<g transform="translate(${__ctx.Qe(s)} ${__ctx.Qe(t)})"><rect x="${-n / 2}" y="${-n / 2}" width="${n}" height="${n}" rx="5" fill="${i}" stroke="#12181b" stroke-width="4"/>${e}</g>`, v_ = '<path d="M-15-15h10v10h-10zM5-15h10v10H5zM-5-5H5V5H-5zM-15 5h10v10h-10zM5 5h10v10H5z" fill="#12181b"/>';
function E0(s, { w: t = 1920, h: e = 1080, room: i = { x: 0, y: 0, w: t, h: e }, pad: n = 90, km: r = !0, detail: o = !0, routeWidth: a = 9, } = {}) {
    let { k: l, ox: h, oy: c } = _0(s, i, n), f = ([M, _]) => [h + M * l, c + _ * l], u = Gv[s.id] || Gv.forest, p = `<rect width="${t}" height="${e}" fill="${u.paper}"/>`, g = o && s.relief;
    if (g) {
        let [M, _] = f([g.u0, g.v0]), T = g.cell * l;
        if (((p += `<image href="${m_(g, u.dark, u.light)}" x="${__ctx.Qe(M - T / 2)}" y="${__ctx.Qe(_ - T / 2)}" width="${__ctx.Qe(g.nx * T)}" height="${__ctx.Qe(g.ny * T)}" preserveAspectRatio="none" opacity=".62"/>`),
            g.wet))
            for (let I of qv({ ...g, H: g.wet }, 0.3))
                I.length > 5 &&
                    (p += `<path d="${M0(I.map(([C, A]) => [M + C * T, _ + A * T]))}" fill="${u.water}" stroke="${u.waterLine}" stroke-width="2"/>`);
        let E = g.hi - g.lo, k = p_.find((I) => E / I <= 22) || 200, z = "", D = "", R = [];
        for (let I = Math.ceil(g.lo / k) * k; I < g.hi; I += k)
            for (let C of qv(g, I)) {
                if (C.length < 7)
                    continue;
                let A = C.map(([O, N]) => [M + O * T, _ + N * T]);
                if (Math.round(I / k) % 5 === 0) {
                    if (((D += M0(A)), C.length > 46)) {
                        let O = Math.floor(C.length * 0.37), N = A[O], H = A[Math.min(A.length - 1, O + 2)], q = Math.atan2(H[1] - N[1], H[0] - N[0]) * 57.3;
                        (q > 90 && (q -= 180), q < -90 && (q += 180), R.push([N, q, I]));
                    }
                }
                else
                    z += M0(A);
            }
        p += `<path d="${z}" fill="none" stroke="${u.line}" stroke-width="1.300" opacity=".62"/><path d="${D}" fill="none" stroke="${u.line}" stroke-width="2.400" opacity=".8"/>`;
        for (let [I, C, A] of R)
            I[0] > 20 &&
                I[0] < t - 20 &&
                I[1] > 20 &&
                I[1] < e - 20 &&
                (p += `<text class="alt" transform="translate(${__ctx.Qe(I[0])} ${__ctx.Qe(I[1])}) rotate(${__ctx.Qe(C)})" dy="6" text-anchor="middle" fill="${u.line}" stroke="${u.paper}">${A}</text>`);
    }
    let m = s.pts.map(f), d = "M" + m.map((M) => __ctx.Qe(M[0]) + " " + __ctx.Qe(M[1])).join("L");
    p += `<path d="${d}" fill="none" stroke="#fff" stroke-width="${a * 2.3}" stroke-linejoin="round" stroke-linecap="round"/><path class="route" d="${d}" fill="none" stroke="#c81e27" stroke-width="${a}" stroke-linejoin="round" stroke-linecap="round" pathLength="1000"/>`;
    let v = (M) => {
        let _ = Math.max(0, Math.min(m.length - 1, M / s.step)), T = Math.floor(_), E = Math.min(m.length - 1, T + 1), k = _ - T, z = m[T], D = m[E], R = m[Math.min(m.length - 1, T + 4)], I = m[Math.max(0, T - 4)];
        return {
            x: z[0] + (D[0] - z[0]) * k,
            y: z[1] + (D[1] - z[1]) * k,
            h: Math.atan2(R[1] - I[1], R[0] - I[0]),
        };
    }, x = (M, _) => {
        let T = v(M), E = null, k = -1;
        for (let z = 0; z < 16; z++) {
            let D = T.h + Math.PI / 2 + (z * Math.PI) / 8, R = T.x + Math.cos(D) * _, I = T.y + Math.sin(D) * _;
            if (R < i.x + 30 ||
                R > i.x + i.w - 30 ||
                I < i.y + 30 ||
                I > i.y + i.h - 30)
                continue;
            let C = 1e9;
            for (let A = 0; A < m.length; A += 2)
                C = Math.min(C, Math.hypot(m[A][0] - R, m[A][1] - I));
            for (let A of b)
                C = Math.min(C, Math.hypot(A[0] - R, A[1] - I) - 26);
            C > k + 1.5 && ((k = C), (E = [R, I]));
        }
        return ((E = E || [T.x, T.y - _]), b.push(E), [T, E]);
    }, b = [], y = (M, _, T, E, k) => {
        let [z, D] = x(M, k);
        return (`<path d="M${__ctx.Qe(z.x)} ${__ctx.Qe(z.y)}L${__ctx.Qe(D[0])} ${__ctx.Qe(D[1])}" stroke="#12181b" stroke-width="4"/><circle cx="${__ctx.Qe(z.x)}" cy="${__ctx.Qe(z.y)}" r="8" fill="#fff" stroke="#12181b" stroke-width="4"/>` +
            g_(D[0], D[1], _, T, E));
    }, w = y(0, '<path d="M-9-15V16M-9-14H14L8-6l6 8H-9" fill="none" stroke="#fff" stroke-width="5"/>', "#c81e27", 52, 62) + y(s.length, v_, "#fff", 52, 62);
    if ((s.splits.forEach((M, _) => {
        w += y(M, `<text class="bd" text-anchor="middle" dy="11">${_ + 1}</text>`, "#ffc800", 42, 54);
    }),
        r))
        for (let M = 1e3; M < s.length - 250; M += 1e3) {
            if (s.splits.some((z) => Math.abs(z - M) < 90))
                continue;
            let _ = v(M), T = Math.cos(_.h + Math.PI / 2) * 11, E = Math.sin(_.h + Math.PI / 2) * 11, [, k] = x(M, 30);
            p += `<path d="M${__ctx.Qe(_.x - T)} ${__ctx.Qe(_.y - E)}L${__ctx.Qe(_.x + T)} ${__ctx.Qe(_.y + E)}" stroke="#12181b" stroke-width="4"/><text class="km" x="${__ctx.Qe(k[0])}" y="${__ctx.Qe(k[1])}" dy="7" text-anchor="middle">${M / 1e3}</text>`;
        }
    p += w;
    let S = [100, 200, 250, 500, 1e3].filter((M) => M * l < 260).pop() || 100;
    return {
        svg: `<svg class="map" viewBox="0 0 ${t} ${e}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p}</svg>`,
        scale: { metres: S, px: S * l },
        north: s.turn ? -90 : 0,
        at: v,
    };
}
__ctx.E0 = E0;
function Xv(s, t, e, i = 20) {
    let { k: n, ox: r, oy: o } = _0(s, { x: 0, y: 0, w: t, h: e }, i), a = "";
    for (let c = 0; c < s.pts.length; c += 3)
        a +=
            (c ? "L" : "M") +
                __ctx.Qe(r + s.pts[c][0] * n) +
                " " +
                __ctx.Qe(o + s.pts[c][1] * n);
    let l = s.pts[s.pts.length - 1], h = s.pts[0];
    return ((a += `L${__ctx.Qe(r + l[0] * n)} ${__ctx.Qe(o + l[1] * n)}`),
        {
            d: a,
            start: [r + h[0] * n, o + h[1] * n],
            end: [r + l[0] * n, o + l[1] * n],
        });
}
__ctx.Xv = Xv;
function jc(s, { w: t = 1200, h: e = 190, left: i = 78, right: n = 24, top: r = 26, bottom: o = 40, labels: a = !0, tint: l = "#c81e27", } = {}) {
    let h = s.prof.length, c = Math.max(24, s.hi - s.lo), f = s.lo - (c - (s.hi - s.lo)) / 2, u = (x) => i + ((t - i - n) * x) / s.length, p = (x) => e - o - ((e - r - o) * (x - f)) / c, g = "";
    for (let x = 0; x < h; x += 2)
        g +=
            (x ? "L" : "M") +
                __ctx.Qe(u(Math.min(s.length, x * s.step))) +
                " " +
                __ctx.Qe(p(s.prof[x]));
    g += `L${__ctx.Qe(u(s.length))} ${__ctx.Qe(p(s.prof[h - 1]))}`;
    let m = (x) => p(s.prof[Math.max(0, Math.min(h - 1, Math.round(x / s.step)))]), d = e - o, v = `<path d="${g}L${__ctx.Qe(u(s.length))} ${d}L${i} ${d}Z" fill="currentColor" opacity=".1"/>`;
    return ((v += `<path d="M${i} ${d}H${t - n}" stroke="currentColor" stroke-width="3"/>`),
        s.splits.forEach((x, b) => {
            v +=
                `<path d="M${__ctx.Qe(u(x))} ${d}V${__ctx.Qe(m(x))}" stroke="currentColor" stroke-width="2.500"/>` +
                    (a
                        ? `<text class="ax" x="${__ctx.Qe(u(x))}" y="${e - 10}" text-anchor="middle">Split ${b + 1}</text>`
                        : "");
        }),
        (v += `<path class="line" d="${g}" fill="none" stroke="${l}" stroke-width="5" stroke-linejoin="round" pathLength="1000"/>`),
        a &&
            (v += `<text class="ax" x="${i}" y="${e - 10}">Start</text><text class="ax" x="${t - n}" y="${e - 10}" text-anchor="end">Finish</text><text class="ax" x="${i - 12}" y="${__ctx.Qe(p(s.hi) + 7)}" text-anchor="end">${Math.round(s.hi)} m</text><text class="ax" x="${i - 12}" y="${__ctx.Qe(Math.max(p(s.hi) + 34, p(s.lo) + 4))}" text-anchor="end">${Math.round(s.lo)} m</text>`),
        `<svg class="profile" viewBox="0 0 ${t} ${e}" aria-hidden="true">${v}</svg>`);
}
__ctx.jc = jc;
function jv(s, t, e = 45, i = 260) {
    let n = s.pts, r = s.step, o = (p) => Math.max(0, Math.min(n.length - 1, Math.round(p / r))), a = o(t - e), l = (p) => Math.atan2(n[p + 1][0] - n[p][0], n[p + 1][1] - n[p][1]), h = o(t + 95), c = 0, f = 0, u = Math.min(n.length - 3, o(t + i));
    for (let p = o(t); p < u; p++) {
        let g = l(p + 1) - l(p);
        if (((g = Math.atan2(Math.sin(g), Math.cos(g))),
            (c += Math.abs(g)),
            (f = Math.abs(g) / r < 0.0045 ? f + r : 0),
            c > 0.25 && f >= 18)) {
            h = Math.min(n.length - 1, p + Math.ceil(12 / r));
            break;
        }
        p === u - 1 && (h = u);
    }
    return n.slice(a, h + 1).map(([p, g]) => (s.turn ? [-g, p] : [p, g]));
}
__ctx.jv = jv;
function Yv(s, t, e = 5) {
    let i = s.notes.map((r) => {
        let o = t(r.tokens), a = (l) => o.kind === l || o.features.includes(l);
        return {
            s: r.s,
            note: o,
            w: (a("caution2") ? 9 : 0) +
                (a("caution") ? 6 : 0) +
                (a("jump") ? 7 : 0) +
                (a("water") ? 6 : 0) +
                (a("bridge") ? 5 : 0) +
                (o.kind === "hairpin" ? 5 : 0) +
                (o.kind === "square" ? 5 : 0) +
                (o.sev === 1 ? 4 : o.sev === 2 ? 2 : 0) +
                (o.mods.includes("tightens") ? 3 : 0) +
                (o.mods.includes("dontcut") ? 2 : 0),
        };
    }), n = [];
    for (let r = 0; r < e; r++) {
        let o = (s.length * r) / e, a = (s.length * (r + 1)) / e, l = i
            .filter((h) => h.s >= o && h.s < a && h.w > 0)
            .sort((h, c) => c.w - h.w)[0];
        l && n.push(l);
    }
    return n;
}
__ctx.Yv = Yv;
}
