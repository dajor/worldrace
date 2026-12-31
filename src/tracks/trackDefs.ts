// @ts-nocheck
export function init(__ctx: any): void {
function va(s) {
    let t = s >>> 0;
    return () => {
        t = (t + 1831565813) | 0;
        let e = Math.imul(t ^ (t >>> 15), 1 | t);
        return ((e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e),
            ((e ^ (e >>> 14)) >>> 0) / 4294967296);
    };
}
__ctx.va = va;
var to = (() => {
    let s = va(91), t = [...Array(256).keys()];
    for (let e = 255; e; e--) {
        let i = (s() * (e + 1)) | 0;
        [t[e], t[i]] = [t[i], t[e]];
    }
    return new Uint8Array([...t, ...t]);
})(), ch = new Float32Array(512);
for (let s = 0; s < 512; s++)
    ch[s] = to[s] / 127.5 - 1;
function xa(s, t) {
    let e = Math.floor(s), i = Math.floor(t), n = s - e, r = t - i;
    ((n = n * n * n * (n * (n * 6 - 15) + 10)),
        (r = r * r * r * (r * (r * 6 - 15) + 10)));
    let o = to[e & 255], a = to[(e + 1) & 255], l = i & 255, h = ch[o + l], c = ch[o + ((l + 1) & 255)], f = ch[a + l], u = ch[a + ((l + 1) & 255)], p = h + (f - h) * n, g = c + (u - c) * n;
    return p + (g - p) * r;
}
__ctx.xa = xa;
var hh = new Float32Array(256), fh = new Float32Array(256);
for (let s = 0; s < 256; s++) {
    let t = (s / 256) * Math.PI * 2;
    ((hh[s] = Math.cos(t) * 1.5), (fh[s] = Math.sin(t) * 1.5));
}
function an(s, t) {
    let e = Math.floor(s), i = Math.floor(t), n = s - e, r = t - i, o = n * n * n * (n * (n * 6 - 15) + 10), a = r * r * r * (r * (r * 6 - 15) + 10), l = to[e & 255], h = to[(e + 1) & 255], c = i & 255, f = (i + 1) & 255, u = to[l + c], p = to[h + c], g = to[l + f], m = to[h + f], d = hh[u] * n + fh[u] * r, v = hh[p] * (n - 1) + fh[p] * r, x = hh[g] * n + fh[g] * (r - 1), b = hh[m] * (n - 1) + fh[m] * (r - 1), y = d + (v - d) * o, w = x + (b - x) * o;
    return y + (w - y) * a;
}
__ctx.an = an;
function Gu(s, t, e = 4) {
    let i = 0.55, n = 0;
    for (let r = 0; r < e; r++) {
        n += i * an(s, t);
        let o = s * 1.62 + t * 1.18;
        ((t = -s * 1.18 + t * 1.62 + 7.1), (s = o + 3.7), (i *= 0.5));
    }
    return n;
}
function Xu(s, t, e = 5) {
    let i = 0.5, n = 0, r = 1;
    for (let o = 0; o < e; o++) {
        let a = 1 - Math.abs(an(s, t)) * 1.25;
        ((a = a < 0 ? 0 : a * a * r), (n += i * a), (r = __ctx.$e(a * 1.8)));
        let l = s * 1.62 + t * 1.18;
        ((t = -s * 1.18 + t * 1.62 + 7.1), (s = l + 3.7), (i *= 0.5));
    }
    return n;
}
__ctx.Xu = Xu;
var jE = [
    [1, 23.5],
    [2, 37],
    [3, 57],
    [4, 88],
    [5, 135],
    [6, 260],
], YE = (s) => {
    for (let [t, e] of jE)
        if (s < e)
            return t;
    return 0;
}, Z2 = [
    30, 40, 50, 60, 70, 80, 90, 100, 120, 150, 180, 200, 250, 300, 400, 500,
];
function J2(s) {
    let { n: t, y: e, startS: i, finishS: n } = s, r = Tn(Tn(s.k, 3), 3), o = [], a = i;
    for (; a < n;) {
        if (Math.abs(r[a]) < 1 / 300) {
            a++;
            continue;
        }
        let u = Math.sign(r[a]), p = a, g = 0, m = 0, d = a;
        for (; a < Math.min(t - 1, n + 30) && r[a] * u > 1 / 300;)
            ((g += Math.abs(r[a])),
                Math.abs(r[a]) > m && ((m = Math.abs(r[a])), (d = a)),
                a++);
        if (g < 0.075)
            continue;
        let v = YE(1 / m);
        if (!v)
            continue;
        let x = g * 57.3, b = String(v);
        v <= 1 && x > 125
            ? (b = "hairpin")
            : v <= 2 && x > 72 && a - p < 48 && (b = "square");
        let y = a - p, w = (M, _) => {
            let T = 0, E = 0;
            for (let k = Math.round(M); k < _; k++)
                ((T += Math.abs(r[k])), E++);
            return T / E;
        }, S = [];
        if (b !== "hairpin" && b !== "square") {
            let M = w(p + y * 0.15, p + y * 0.4), _ = w(p + y * 0.6, p + y * 0.85);
            (y > 55 && x > 48 - v * 3 && S.push("long"),
                v > 1 && _ > M * 1.5 && d > p + y * 0.55 && y > 34
                    ? S.push("tightens")
                    : M > _ * 1.6 &&
                        d < p + y * 0.42 &&
                        y > 34 &&
                        !S.length &&
                        S.push("opens"));
        }
        o.push({
            a: p,
            b: a,
            mi: d,
            g: v,
            sev: b,
            dir: u > 0 ? "right" : "left",
            mods: S,
            deg: x,
            r: 1 / m,
        });
    }
    let l = Tn(Tn(Float64Array.from(e), 3), 3), h = [];
    for (let u = i + 40; u < n - 30; u++) {
        let p = (l[u + 7] - 2 * l[u] + l[u - 7]) / 49;
        if (p < -1 / 120) {
            let g = u, m = p;
            for (; g < n && (l[g + 7] - 2 * l[g] + l[g - 7]) / 49 < -1 / 170;) {
                let d = (l[g + 7] - 2 * l[g] + l[g - 7]) / 49;
                (d < m && ((m = d), (u = g)), g++);
            }
            (h.push({ s: u, t: "overcrest", c: m }), (u = g + 25));
        }
    }
    for (let u of s.feats)
        if (u.i > i + 20 && u.i < n - 10)
            if (u.t === "jump") {
                let p = h.find((g) => Math.abs(g.s - u.i) < 30);
                p ? (p.t = "jump") : h.push({ s: u.i, t: "jump" });
            }
            else
                u.t === "water"
                    ? h.push({ s: u.i, t: "water" })
                    : u.t === "ice"
                        ? h.push({ s: u.i - 24, t: "ice" })
                        : u.t === "asphalt" &&
                            (h.push({ s: u.i - 95, t: "asphalt" }),
                                h.push({ s: u.i + 95, t: "loosegravel" }));
    let c = [
        ...o.map((u) => ({ s: u.a, e: u.b, c: u })),
        ...h.map((u) => ({ s: u.s, e: u.s, ev: u })),
    ].sort((u, p) => u.s - p.s), f = [];
    for (let u = 0; u < c.length; u++) {
        let p = c[u], g = [], m = p.s;
        if (p.c) {
            let x = p.c;
            (x.g <= 1 && x.sev !== "hairpin" && x.deg > 60 && g.push("caution"),
                g.push(x.dir, x.sev, ...x.mods));
            let b = c[u + 1];
            (b &&
                b.ev &&
                b.s < x.b - 3 &&
                b.ev.t !== "loosegravel" &&
                (g.push(b.ev.t), c.splice(u + 1, 1)),
                (x.dont = x.g <= 4 && x.deg > 32 && Math.floor(x.a * 7.3) % 3 === 0),
                x.dont && g.push("dontcut"));
        }
        else
            g.push(p.ev.t);
        let d = c[u + 1], v = d ? d.s - p.e : n - p.e;
        if (d) {
            if (v < 22)
                g.push("into");
            else if (v >= 27) {
                let x = Z2[0];
                for (let b of Z2)
                    Math.abs(b - v) < Math.abs(x - v) && (x = b);
                g.push(String(x));
            }
        }
        else
            g.push("finish");
        f.push({
            s: m,
            end: p.e,
            tokens: g,
            corner: p.c || null,
            ev: p.ev ? p.ev.t : null,
        });
    }
    return f;
}
__ctx.J2 = J2;
var Q2 = {
    arch_start: {
        m: 0,
        h: 5.78,
        s: [
            [-5.35, 0, 0.62],
            [5.35, 0, 0.62],
        ],
    },
    gantry_finish: {
        m: 0,
        h: 6.04,
        s: [
            [-5.3, 0, 0.35],
            [5.3, 0, 0.35],
        ],
    },
    dist_100m: { m: 5, h: 1.43, s: [[0, 0, 0.3]] },
    dist_200m: { m: 5, h: 1.43, s: [[0, 0, 0.3]] },
    dist_300m: { m: 5, h: 1.43, s: [[0, 0, 0.3]] },
    dist_500m: { m: 5, h: 1.43, s: [[0, 0, 0.3]] },
    dist_1k: { m: 5, h: 1.43, s: [[0, 0, 0.3]] },
    dist_2k: { m: 5, h: 1.43, s: [[0, 0, 0.3]] },
    dist_3k: { m: 5, h: 1.43, s: [[0, 0, 0.3]] },
    dist_4k: { m: 5, h: 1.43, s: [[0, 0, 0.3]] },
    ctrl_clock_y: { m: 6, h: 1.95, s: [[0, 0, 0.25]] },
    ctrl_clock_r: { m: 6, h: 1.95, s: [[0, 0, 0.25]] },
    ctrl_flag_y: { m: 6, h: 1.95, s: [[0, 0, 0.25]] },
    ctrl_flag_r: { m: 6, h: 1.95, s: [[0, 0, 0.25]] },
    ctrl_stop_r: { m: 6, h: 1.95, s: [[0, 0, 0.25]] },
    ctrl_end: { m: 6, h: 1.95, s: [[0, 0, 0.25]] },
    ctrl_radio_y: { m: 6, h: 1.95, s: [[0, 0, 0.25]] },
    ctrl_radio_b: { m: 6, h: 1.95, s: [[0, 0, 0.25]] },
    chevron_R: { m: 6, h: 1.25, s: [[0, 0, 0.9]] },
    chevron_L: { m: 6, h: 1.25, s: [[0, 0, 0.9]] },
    chevron1_R: { m: 6, h: 1.25, s: [[0, 0, 0.3]] },
    chevron1_L: { m: 6, h: 1.25, s: [[0, 0, 0.3]] },
    arrow_L: { m: 6, h: 1.35, s: [[0, 0, 0.3]] },
    arrow_R: { m: 6, h: 1.35, s: [[0, 0, 0.3]] },
    stake: { m: 1.5, h: 1.25, s: [[0, 0, 0.05]] },
    tape_red: { m: 0, h: 1.16, s: [] },
    tape_rally: { m: 0, h: 1.16, s: [] },
    bale: { m: 16, h: 0.39, s: [[0, 0, 0.42]] },
    bale_stack: {
        m: 140,
        h: 1.16,
        s: [
            [-1, 0, 0.5],
            [0, 0, 0.5],
            [1, 0, 0.5],
        ],
    },
    bale_round: { m: 0, h: 1.2, s: [[0, 0, 0.62]] },
    bale_wrapped: { m: 0, h: 1.2, s: [[0, 0, 0.62]] },
    log_pile: {
        m: 0,
        h: 2.13,
        s: [
            [-1.6, 0, 1.5],
            [0, 0, 1.5],
            [1.6, 0, 1.5],
        ],
    },
    fence_rail: {
        m: 12,
        h: 1.1,
        s: [
            [0, 0, 0.08],
            [0, 1.5, 0.08],
        ],
    },
    fence_pole: {
        m: 15,
        h: 1.51,
        s: [
            [0, 0, 0.1],
            [0, 1.5, 0.1],
        ],
    },
    snow_pole: { m: 2, h: 2.4, s: [[0, 0, 0.05]] },
    snow_pole_y: { m: 2, h: 2.4, s: [[0, 0, 0.05]] },
    marker_stick: { m: 0.5, h: 1.6, s: [[0, 0, 0.03]] },
    cone: { m: 2, h: 0.5, s: [[0, 0, 0.16]] },
    barrier: {
        m: 18,
        h: 1.1,
        s: [
            [0, 0.4, 0.15],
            [0, 1.9, 0.15],
        ],
    },
    ad_talvio: {
        m: 9,
        h: 0.92,
        s: [
            [-1, 0, 0.3],
            [0, 0, 0.3],
            [1, 0, 0.3],
        ],
    },
    ad_fjellbrus: {
        m: 9,
        h: 0.92,
        s: [
            [-1, 0, 0.3],
            [0, 0, 0.3],
            [1, 0, 0.3],
        ],
    },
    ad_lumenor: {
        m: 9,
        h: 0.92,
        s: [
            [-1, 0, 0.3],
            [0, 0, 0.3],
            [1, 0, 0.3],
        ],
    },
    ad_oktavin: {
        m: 9,
        h: 0.92,
        s: [
            [-1, 0, 0.3],
            [0, 0, 0.3],
            [1, 0, 0.3],
        ],
    },
    ad_hexolub: {
        m: 9,
        h: 0.92,
        s: [
            [-1, 0, 0.3],
            [0, 0, 0.3],
            [1, 0, 0.3],
        ],
    },
    ad_korvax: {
        m: 9,
        h: 0.92,
        s: [
            [-1, 0, 0.3],
            [0, 0, 0.3],
            [1, 0, 0.3],
        ],
    },
    flag_talvio: { m: 6, h: 3.63, s: [[0, 0, 0.3]] },
    flag_brenka: { m: 6, h: 3.63, s: [[0, 0, 0.3]] },
    flag_solvane: { m: 6, h: 3.63, s: [[0, 0, 0.3]] },
    flag_foreland: { m: 6, h: 3.63, s: [[0, 0, 0.3]] },
    sign_curve: { m: 14, h: 2.43, s: [[0, 0, 0.06]] },
    sign_elk: { m: 14, h: 2.43, s: [[0, 0, 0.06]] },
    sign_snow: { m: 14, h: 2.43, s: [[0, 0, 0.06]] },
    sign_50: { m: 14, h: 2.34, s: [[0, 0, 0.06]] },
    sign_kaarnajoki: {
        m: 20,
        h: 2.31,
        s: [
            [-0.646, 0, 0.06],
            [0.646, 0, 0.06],
        ],
    },
    sign_col: {
        m: 20,
        h: 2.33,
        s: [
            [-0.51, 0, 0.06],
            [0.51, 0, 0.06],
        ],
    },
    guardrail: {
        m: 0,
        h: 0.76,
        s: [
            [0, 0.5, 0.15],
            [0, 1.5, 0.15],
            [0, 2.5, 0.15],
            [0, 3.5, 0.15],
        ],
    },
    bridge_rail_wood: {
        m: 0,
        h: 1.18,
        s: [
            [0, 0, 0.15],
            [0, 1, 0.15],
            [0, 2, 0.15],
            [0, 3, 0.15],
        ],
    },
    parapet_stone: {
        m: 0,
        h: 0.93,
        s: [
            [0, 0.25, 0.28],
            [0, 0.75, 0.28],
            [0, 1.25, 0.28],
            [0, 1.75, 0.28],
            [0, 2.25, 0.28],
            [0, 2.75, 0.28],
            [0, 3.25, 0.28],
            [0, 3.75, 0.28],
        ],
    },
    wall_dry: {
        m: 0,
        h: 0.82,
        s: [
            [0, 0.25, 0.32],
            [0, 0.75, 0.32],
            [0, 1.25, 0.32],
            [0, 1.75, 0.32],
            [0, 2.25, 0.32],
            [0, 2.75, 0.32],
            [0, 3.25, 0.32],
            [0, 3.75, 0.32],
        ],
    },
    parapet_concrete: {
        m: 0,
        h: 1.02,
        s: [
            [0, 0.25, 0.25],
            [0, 0.75, 0.25],
            [0, 1.25, 0.25],
            [0, 1.75, 0.25],
            [0, 2.25, 0.25],
            [0, 2.75, 0.25],
            [0, 3.25, 0.25],
            [0, 3.75, 0.25],
        ],
    },
    pole_wood: { m: 0, h: 9.2, s: [[0, 0, 0.16]] },
    pole_lattice: { m: 0, h: 14.01, s: [[0, 0, 0.75]] },
    wire: { m: 0, h: 0.01, s: [] },
    house_red: {
        m: 0,
        h: 6.98,
        s: [
            [-2.6, 0, 3.4],
            [0, 0, 3.4],
            [2.6, 0, 3.4],
        ],
    },
    house_red_snow: { m: 0, h: 6.4, s: [] },
    barn_red: {
        m: 0,
        h: 7.99,
        s: [
            [-4.8, 0, 4.4],
            [0, 0, 4.4],
            [4.8, 0, 4.4],
        ],
    },
    barn_red_snow: { m: 0, h: 8.27, s: [] },
    shed: {
        m: 0,
        h: 3.93,
        s: [
            [-0.8, 0, 1.6],
            [0.8, 0, 1.6],
        ],
    },
    shed_snow: { m: 0, h: 3.74, s: [] },
    chalet: {
        m: 0,
        h: 8.28,
        s: [
            [-2.6, -1.8, 3.1],
            [2.6, -1.8, 3.1],
            [-2.6, 1.8, 3.1],
            [2.6, 1.8, 3.1],
        ],
    },
    chalet_snow: { m: 0, h: 8.21, s: [] },
    gazebo: {
        m: 60,
        h: 3.07,
        s: [
            [-1.45, -1.45, 0.1],
            [1.45, -1.45, 0.1],
            [-1.45, 1.45, 0.1],
            [1.45, 1.45, 0.1],
        ],
    },
    camera_tripod: { m: 14, h: 1.79, s: [[0, 0, 0.4]] },
    van_service: {
        m: 0,
        h: 2.59,
        s: [
            [0, -1.6, 1.05],
            [0, 0, 1.05],
            [0, 1.7, 1],
        ],
    },
    van_medical: {
        m: 0,
        h: 2.49,
        s: [
            [0, -1.6, 1.05],
            [0, 0, 1.05],
            [0, 1.7, 1],
        ],
    },
    pickup_recovery: {
        m: 0,
        h: 2.09,
        s: [
            [0, -1.6, 1],
            [0, 0, 1],
            [0, 1.6, 0.98],
        ],
    },
    tractor: {
        m: 0,
        h: 2.8,
        s: [
            [0, -1, 1.05],
            [0, 0.4, 0.8],
            [0, 1.6, 0.8],
        ],
    },
};
__ctx.Cl = [
    { n: "s01_stand", se: "summer", p: "stand" },
    { n: "s01_cheer", se: "summer", p: "cheer" },
    { n: "s01_look", se: "summer", p: "look" },
    { n: "s02_crossed", se: "summer", p: "crossed" },
    { n: "s02_cheer", se: "summer", p: "cheer" },
    { n: "s02_phone", se: "summer", p: "phone" },
    { n: "s03_hips", se: "summer", p: "hips" },
    { n: "s03_camera", se: "summer", p: "camera" },
    { n: "s03_clap", se: "summer", p: "clap" },
    { n: "s04_pockets", se: "summer", p: "pockets" },
    { n: "s04_horn", se: "summer", p: "horn" },
    { n: "s04_cheer1", se: "summer", p: "cheer1" },
    { n: "s05_stand", se: "summer", p: "stand" },
    { n: "s05_phone", se: "summer", p: "phone" },
    { n: "s05_cheer", se: "summer", p: "cheer" },
    { n: "s06_crossed", se: "summer", p: "crossed" },
    { n: "s06_clap", se: "summer", p: "clap" },
    { n: "s06_look", se: "summer", p: "look" },
    { n: "s07_camera", se: "summer", p: "camera" },
    { n: "s07_pockets", se: "summer", p: "pockets" },
    { n: "s07_flag", se: "summer", p: "flag" },
    { n: "s08_cheer", se: "summer", p: "cheer" },
    { n: "s08_hips", se: "summer", p: "hips" },
    { n: "s08_phone", se: "summer", p: "phone" },
    { n: "s09_stand", se: "summer", p: "stand" },
    { n: "s09_cheer", se: "summer", p: "cheer" },
    { n: "s09_phone", se: "summer", p: "phone" },
    { n: "s10_clap", se: "summer", p: "clap" },
    { n: "s10_crossed", se: "summer", p: "crossed" },
    { n: "s10_flag", se: "summer", p: "flag" },
    { n: "s11_look", se: "summer", p: "look" },
    { n: "s11_cheer1", se: "summer", p: "cheer1" },
    { n: "s11_hips", se: "summer", p: "hips" },
    { n: "s12_phone", se: "summer", p: "phone" },
    { n: "s12_cheer", se: "summer", p: "cheer" },
    { n: "s12_pockets", se: "summer", p: "pockets" },
    { n: "s13_crossed", se: "summer", p: "crossed" },
    { n: "s13_flag", se: "summer", p: "flag" },
    { n: "s13_clap", se: "summer", p: "clap" },
    { n: "s14_stand", se: "summer", p: "stand" },
    { n: "s14_camera", se: "summer", p: "camera" },
    { n: "s14_cheer", se: "summer", p: "cheer" },
    { n: "w01_stand", se: "winter", p: "stand" },
    { n: "w01_cheer", se: "winter", p: "cheer" },
    { n: "w01_horn", se: "winter", p: "horn" },
    { n: "w02_pockets", se: "winter", p: "pockets" },
    { n: "w02_crossed", se: "winter", p: "crossed" },
    { n: "w02_camera", se: "winter", p: "camera" },
    { n: "w03_look", se: "winter", p: "look" },
    { n: "w03_cheer", se: "winter", p: "cheer" },
    { n: "w03_phone", se: "winter", p: "phone" },
    { n: "w04_crossed", se: "winter", p: "crossed" },
    { n: "w04_clap", se: "winter", p: "clap" },
    { n: "w04_flag", se: "winter", p: "flag" },
    { n: "w05_cheer1", se: "winter", p: "cheer1" },
    { n: "w05_pockets", se: "winter", p: "pockets" },
    { n: "w05_phone", se: "winter", p: "phone" },
    { n: "w06_stand", se: "winter", p: "stand" },
    { n: "w06_camera", se: "winter", p: "camera" },
    { n: "w06_clap", se: "winter", p: "clap" },
    { n: "w07_hips", se: "winter", p: "hips" },
    { n: "w07_cheer", se: "winter", p: "cheer" },
    { n: "w07_horn", se: "winter", p: "horn" },
    { n: "w08_stand", se: "winter", p: "stand" },
    { n: "w08_clap", se: "winter", p: "clap" },
    { n: "w08_cheer", se: "winter", p: "cheer" },
    { n: "w09_crossed", se: "winter", p: "crossed" },
    { n: "w09_phone", se: "winter", p: "phone" },
    { n: "w09_flag", se: "winter", p: "flag" },
    { n: "w10_pockets", se: "winter", p: "pockets" },
    { n: "w10_cheer1", se: "winter", p: "cheer1" },
    { n: "w10_look", se: "winter", p: "look" },
    { n: "w11_phone", se: "winter", p: "phone" },
    { n: "w11_cheer", se: "winter", p: "cheer" },
    { n: "w11_stand", se: "winter", p: "stand" },
    { n: "m01_stand", se: "marshal", p: "stand" },
    { n: "m01_marshal", se: "marshal", p: "marshal" },
    { n: "m01_radio", se: "marshal", p: "radio" },
    { n: "m02_stand", se: "marshal", p: "stand" },
    { n: "m02_marshal", se: "marshal", p: "marshal" },
    { n: "m02_operator", se: "marshal", p: "operator" },
];
__ctx.hs = {
    pine_a: { h: 20.5, r: 0.188, c: 3.29, sap: !1 },
    pine_b: { h: 17, r: 0.159, c: 2.87, sap: !1 },
    pine_c: { h: 23, r: 0.209, c: 2.85, sap: !1 },
    pine_snow_a: { h: 20.5, r: 0.188, c: 3.37, sap: !1 },
    pine_snow_b: { h: 17, r: 0.159, c: 2.92, sap: !1 },
    pine_snow_c: { h: 23, r: 0.209, c: 2.92, sap: !1 },
    spruce_a: { h: 19, r: 0.179, c: 2.3, sap: !1 },
    spruce_b: { h: 14.5, r: 0.14, c: 1.9, sap: !1 },
    spruce_c: { h: 23, r: 0.214, c: 2.02, sap: !1 },
    spruce_snow_a: { h: 19, r: 0.179, c: 2.15, sap: !1 },
    spruce_snow_b: { h: 14.5, r: 0.14, c: 1.78, sap: !1 },
    spruce_snow_c: { h: 23, r: 0.214, c: 1.92, sap: !1 },
    birch_a: { h: 16, r: 0.133, c: 2.84, sap: !1 },
    birch_b: { h: 12.5, r: 0.108, c: 2.75, sap: !1 },
    birch_c: { h: 18.5, r: 0.151, c: 3.03, sap: !1 },
    pine_sap_a: { h: 1.3, r: 0.016, c: 0.48, sap: !0 },
    pine_sap_b: { h: 2.8, r: 0.031, c: 0.79, sap: !0 },
    pine_sap_c: { h: 5.4, r: 0.055, c: 1.2, sap: !0 },
    pine_snow_sap_a: { h: 1.3, r: 0.016, c: 0.53, sap: !0 },
    pine_snow_sap_b: { h: 2.8, r: 0.031, c: 0.88, sap: !0 },
    pine_snow_sap_c: { h: 5.4, r: 0.055, c: 1.35, sap: !0 },
    spruce_sap_a: { h: 1.35, r: 0.017, c: 0.69, sap: !0 },
    spruce_sap_b: { h: 2.9, r: 0.032, c: 1.05, sap: !0 },
    spruce_sap_c: { h: 5.6, r: 0.057, c: 1.76, sap: !0 },
    spruce_snow_sap_a: { h: 1.35, r: 0.017, c: 0.7, sap: !0 },
    spruce_snow_sap_b: { h: 2.9, r: 0.032, c: 1.07, sap: !0 },
    spruce_snow_sap_c: { h: 5.6, r: 0.057, c: 1.72, sap: !0 },
    birch_sap_a: { h: 2.4, r: 0.019, c: 0.68, sap: !0 },
    birch_sap_b: { h: 4.2, r: 0.03, c: 0.92, sap: !0 },
    birch_sap_c: { h: 6.6, r: 0.045, c: 1.36, sap: !0 },
};
var $2 = {
    boulder_a: { size: [3, 1.32, 2.15], r: 1.31, h: 1.19 },
    boulder_b: { size: [2.3, 1.38, 1.25], r: 0.92, h: 1.24 },
    boulder_c: { size: [1.7, 1.14, 1.33], r: 0.73, h: 1.03 },
    boulder_d: { size: [1.2, 0.56, 1.1], r: 0.53, h: 0.5 },
    boulder_e: { size: [0.8, 0.28, 0.56], r: 0.34, h: 0.25 },
    boulder_f: { size: [0.38, 0.17, 0.31], r: 0.17, h: 0.15 },
    rock_face_a: { size: [5, 3.6, 3.86], r: 2.5, h: 3.6 },
    rock_face_b: { size: [3.4, 3.1, 2.67], r: 1.7, h: 3.1 },
    cliff_a: { size: [30, 7.37, 6.34], r: 15, h: 7.37 },
};
function* tx(s) {
    let t = s.id === "snow", bv = s.id === "bavaria", sl = s.id === "srilanka", { n: e, x: i, y: n, z: r, tx: o, tz: a, k: l, hw: h, startS: c, finishS: f, } = s, { N: u, gs: p, x0: g, z0: m, D: d, I: v } = s.terrain, x = va(t ? 77 : bv ? 47 : sl ? 131 : 33), b = { h: 0, nx: 0, ny: 0, nz: 0, surf: 0, s: 0, d: 0 }, y = (s.items = []), w = (s.people = []), S = (s.rocks = []), M = [], _ = [], T = (G, P) => {
        let F = __ctx.$e(Math.round(G), 0, e - 1);
        return [i[F] - a[F] * P, r[F] + o[F] * P];
    }, E = (G, P) => s.ground(G, P, b).h, k = (G, P) => {
        let F = Math.round((G - g) / p), X = Math.round((P - m) / p);
        return F < 0 || X < 0 || F >= u || X >= u ? 99 : d[X * u + F];
    }, z = (G, P) => {
        let F = __ctx.$e(Math.round(G), 0, e - 1);
        return Math.atan2(P ? -o[F] : o[F], P ? -a[F] : a[F]);
    }, D = 8, R = new Map(), I = (G, P) => (G * 73856093) ^ (P * 19349663), C = (G) => {
        M.push(G);
        let P = I(Math.floor(G.x / D), Math.floor(G.z / D)), F = R.get(P);
        return (F || R.set(P, (F = [])), F.push(G), G);
    };
    function A(G, P, F, X, tt = {}) {
        let ot = Q2[G], wt = tt.y ?? E(P, F), Bt = {
            name: G,
            x: P,
            y: wt + (tt.dy || 0),
            z: F,
            yaw: X,
            scale: tt.scale || 1,
            sz: tt.sz,
            tilt: tt.tilt || 0,
            down: !1,
            solids: [],
        };
        if ((y.push(Bt), ot && !tt.ghost)) {
            let kt = Math.cos(X), Nt = Math.sin(X);
            for (let [mt, Mt, gt] of ot.s)
                Bt.solids.push(C({
                    x: P + mt * kt + Mt * Nt,
                    z: F - mt * Nt + Mt * kt,
                    y: Bt.y - 0.1,
                    r: gt,
                    h: Math.max(0.35, ot.h * (tt.scale || 1)),
                    kind: G,
                    mass: ot.m,
                    down: !1,
                    item: Bt,
                }));
        }
        return Bt;
    }
    let L = (G, P, F, X, tt) => {
        let [ot, wt] = T(P, F);
        return A(G, ot, wt, X, tt);
    }, O = t ? "winter" : "summer", N = __ctx.Cl.map((G, P) => ({ ...G, i: P })).filter((G) => G.se === O), H = N, q = __ctx.Cl.map((G, P) => ({ ...G, i: P })).filter((G) => G.se === "marshal"), K = (G, P, F, X) => w.push({
        x: G,
        y: E(G, P),
        z: P,
        yaw: F,
        v: X,
        ph: x() * 6.28,
        sc: 0.96 + x() * 0.08,
        ox: 0,
        oz: 0,
        down: !1,
    }), W = (G, P) => {
        let [F, X] = T(G, P);
        s.ground(F, X, b);
        let tt = __ctx.$e(Math.round(G), 0, e - 1);
        return (b.ny > 0.86 &&
            Math.abs(b.h - n[tt]) < 3.2 &&
            Math.abs(Math.abs(b.d) - Math.abs(P)) < 1.2 &&
            b.h > s.water + 0.3);
    };
    function Y(G, P, F, X, { tape: tt = !0, rows: ot = 3, e0: wt = 5.2 } = {}) {
        let Bt = x() < 0.5 ? "tape_red" : "tape_rally";
        if (tt)
            for (let kt = G - 2; kt < P + 2; kt += 4) {
                let Nt = __ctx.$e(Math.round(kt), 0, e - 1), mt = F * (h[Nt] + wt - 1), Mt = F * (h[__ctx.$e(Nt + 4, 0, e - 1)] + wt - 1);
                if (!W(kt, mt) || !W(kt + 4, Mt))
                    continue;
                let gt = T(kt, mt), Yt = T(kt + 4, Mt), Xt = Math.hypot(Yt[0] - gt[0], Yt[1] - gt[1]);
                A("stake", gt[0], gt[1], 0);
                let Ht = E(...gt), At = E(...Yt);
                (A(Bt, gt[0], gt[1], Math.atan2(Yt[0] - gt[0], Yt[1] - gt[1]), {
                    sz: Xt / 4,
                    tilt: Math.atan2(At - Ht, Xt),
                }),
                    kt + 4 >= P + 2 && A("stake", Yt[0], Yt[1], 0));
            }
        for (let kt = 0; kt < X; kt++) {
            let Nt = __ctx.cs(G, P, x()), mt = Math.floor(x() * x() * ot), Mt = __ctx.$e(Math.round(Nt), 0, e - 1), gt = F * (h[Mt] + wt + 0.2 + mt * 0.95 + x() * 0.5);
            if (!W(Nt, gt))
                continue;
            let [Yt, Xt] = T(Nt, gt);
            if (w.some((At) => (At.x - Yt) ** 2 + (At.z - Xt) ** 2 < 0.42))
                continue;
            let Ht = H[(x() * H.length) | 0];
            K(Yt, Xt, Math.atan2(i[Mt] - Yt, r[Mt] - Xt) + (x() - 0.5) * 1.1 - F * 0, Ht.i);
        }
        _.push([...T((G + P) / 2, F * 9), Math.min(16, (P - G) / 2 + 3)]);
    }
    let j = (G, P, F) => {
        if (!W(G, P))
            return;
        let [X, tt] = T(G, P), ot = Math.round(G), wt = q.filter((Bt) => !F || Bt.p === F);
        K(X, tt, Math.atan2(i[ot] - X, r[ot] - tt), wt[(x() * wt.length) | 0].i);
    }, Z = (G, P) => (W(G, P) ? 1 : W(G, -P) ? -1 : 0);
    for (let [G, P] of [
        [c - 12, 34],
        [c + 22, 20],
        [f, 26],
        [f + 70, 30],
    ])
        _.push([...T(G, 0), P]);
    (L("arch_start", c + 1.5, 0, z(c, 1)), L("gantry_finish", f, 0, z(f, 1)));
    for (let G of [-1, 1]) {
        (L("ctrl_flag_r", c - 0.5, G * (h[c] + 1.6), z(c, 1)),
            L("ctrl_clock_r", c - 32, G * (h[c - 32] + 1.4), z(c - 32, 1)),
            L("ctrl_flag_y", f - 100, G * (h[f - 100] + 1.4), z(f - 100, 1)),
            L("ctrl_flag_r", f - 1, G * (h[f] + 1.5), z(f, 1)),
            L("ctrl_stop_r", f + 120, G * (h[f + 120] + 1.4), z(f + 120, 1)));
        for (let P = 0; P < 4; P++)
            L(["flag_foreland", "flag_talvio", "flag_brenka", "flag_solvane"][P], c + 10 + P * 5, G * (h[c] + 2.6), z(c, 1) + (G > 0, 0));
        for (let P = 0; P < 5; P++)
            L([
                "ad_talvio",
                "ad_fjellbrus",
                "ad_lumenor",
                "ad_oktavin",
                "ad_hexolub",
                "ad_korvax",
            ][(P + (G > 0 ? 3 : 0)) % 6], f - 8 - P * 3.4, G * (h[f - 8] + 2.2), z(f - 8, 1) + G * -1.25);
        for (let P = 0; P < 6; P++)
            L("barrier", c - 6 - P * 2.35, G * (h[c - 10] + 2.3), z(c - 8));
    }
    for (let [G, P] of [
        [100, "dist_100m"],
        [200, "dist_200m"],
        [300, "dist_300m"],
        [500, "dist_500m"],
        [1e3, "dist_1k"],
        [2e3, "dist_2k"],
        [3e3, "dist_3k"],
        [4e3, "dist_4k"],
    ])
        f - G > c + 100 && L(P, f - G, h[f - G] + 1.3, z(f - G, 1));
    {
        let G = Z(c - 20, 9) || 1;
        (L("gazebo", c - 4, -G * 9.4, z(c) + (G * Math.PI) / 2),
            L("van_service", c - 22, G * 9.5, z(c) + 0.15),
            L("van_medical", c - 30, -G * 9.2, z(c) - 0.12),
            L("pickup_recovery", f + 60, G * 8.6, z(f + 60) + 0.1),
            L("gazebo", f + 112, G * 8.4, z(f + 110) - (G * Math.PI) / 2),
            j(c - 2, -G * 5.2, "marshal"),
            j(c + 3, G * 5.4, "radio"),
            j(f + 2, G * 6),
            j(f + 118, G * 5.6, "marshal"));
    }
    if ((Y(c + 4, c + 40, 1, 34),
        Y(c + 4, c + 40, -1, 30),
        Y(c - 26, c - 6, 1, 14, { tape: !1 }),
        Y(f - 70, f - 26, 1, 40),
        Y(f - 60, f - 26, -1, 26),
        Y(f + 6, f + 34, -1, 22),
        t)) {
        let G = Z(c + 60, 22) || 1;
        for (let [P, F, X] of [
            [c + 66, 21, "chalet"],
            [c + 22, 27, "chalet"],
            [c + 56, -24, "chalet"],
            [f - 40, 30, "chalet"],
            [f + 60, -24, "chalet"],
            [c + 92, -18, "shed"],
        ]) {
            let [tt, ot] = T(P, F * G);
            if (k(tt, ot) < 14)
                continue;
            _.push([tt, ot, 13]);
            let wt = Math.min(...[
                [-5, -5],
                [5, -5],
                [-5, 5],
                [5, 5],
            ].map((kt) => s.terr(tt + kt[0], ot + kt[1]))) + 0.5, Bt = Math.atan2(i[Math.round(P)] - tt, r[Math.round(P)] - ot) +
                (x() - 0.5) * 0.5;
            (A(X, tt, ot, Bt, { y: wt }),
                A(X + "_snow", tt, ot, Bt, { y: wt, ghost: 1 }));
        }
        L("sign_col", c + 120, h[c + 120] + 1.6, z(c + 120, 1));
    }
    for (let G of s.feats) {
        if (G.t === "jump") {
            let P = Z(G.i + 20, 7) || 1;
            (Y(G.i - 4, G.i + 44, P, 42),
                W(G.i + 16, -P * 7) && Y(G.i + 8, G.i + 34, -P, 16),
                L("camera_tripod", G.i + 30, -P * (h[G.i + 30] + 2.8), z(G.i + 30, 1) + P * 0.25));
            {
                let F = y.at(-1), X = q.find((tt) => tt.p === "operator");
                K(F.x - Math.sin(F.yaw) * 0.85, F.z - Math.cos(F.yaw) * 0.85, F.yaw, X.i);
            }
            j(G.i - 30, P * 5.8, "radio");
        }
        if ((G.t === "water" && Y(G.i - 6, G.i + 22, Z(G.i, 7) || 1, 26),
            G.t === "asphalt")) {
            let P = G.i, F = 95, X = x() < 0.5 ? -1 : 1;
            (_.push([...T(P, X * 32), 44]),
                _.push([...T(P + 20, -X * 40), 46]),
                _.push([...T(P - 50, X * 30), 34]),
                _.push([...T(P + 55, X * 34), 34]));
            let tt = (wt, Bt, kt, Nt = 0) => {
                let [mt, Mt] = T(Bt, kt), gt = Math.round(Bt);
                if (k(mt, Mt) < 10)
                    return;
                let Yt = Math.min(...[
                    [-4, -4],
                    [4, -4],
                    [-4, 4],
                    [4, 4],
                    [0, 0],
                ].map((Xt) => s.terr(mt + Xt[0], Mt + Xt[1]))) + 0.32;
                A(wt, mt, Mt, Math.atan2(i[gt] - mt, r[gt] - Mt) + Nt, { y: Yt });
            };
            (tt("house_red", P - 14, X * 17.5, 0.12),
                tt("barn_red", P + 24, X * 27, -0.35),
                tt("shed", P - 34, X * 26, 0.7),
                tt("house_red", P + 58, -X * 21, -0.2),
                tt("tractor", P + 6, X * 12.5, 1.2));
            for (let wt = 0; wt < 9; wt++) {
                let [Bt, kt] = T(P + 40 + (wt % 3) * 1.7 - (wt > 5 ? 8 : 0), -X * (24 + Math.floor(wt / 3) * 1.6));
                A((wt % 2, "bale_wrapped"), Bt, kt, x() * 0.3);
            }
            for (let wt of [-1, 1])
                for (let Bt = P - F + 10; Bt < P + F - 14; Bt += 3) {
                    let kt = wt * (h[Math.round(Bt)] + 3.1);
                    if (wt === X && Math.abs(Bt - P + 2) < 9)
                        continue;
                    let Nt = T(Bt, kt), mt = T(Bt + 3, wt * (h[Math.round(Bt + 3)] + 3.1));
                    A("fence_pole", Nt[0], Nt[1], Math.atan2(mt[0] - Nt[0], mt[1] - Nt[1]), { tilt: Math.atan2(E(...mt) - E(...Nt), 3) });
                }
            (L("sign_50", P - F + 4, h[P - F] + 2, z(P - F, 1)),
                L("sign_kaarnajoki", P - F - 30, h[P - F - 30] + 2.4, z(P - F - 30, 1)),
                Y(P - 10, P + 12, -X, 14, { tape: !1, e0: 4.6 }));
            let ot = null;
            for (let wt = P - 150; wt <= P + 150; wt += 38) {
                let [Bt, kt] = T(wt, -X * 13.5), Nt = E(Bt, kt);
                if (ot) {
                    let mt = Math.hypot(Bt - ot[0], kt - ot[1]), Mt = Math.atan2(Bt - ot[0], kt - ot[1]);
                    for (let gt of [-0.75, 0, 0.75])
                        A("wire", ot[0] + Math.cos(Mt) * gt, ot[1] - Math.sin(Mt) * gt, Mt, {
                            y: ot[2] + 8.72,
                            sz: mt / 40,
                            tilt: Math.atan2(Nt - ot[2], mt),
                            ghost: 1,
                        });
                    A("pole_wood", ot[0], ot[1], Mt, {});
                }
                ((ot = [Bt, kt, Nt]), _.push([Bt, kt, 5]));
            }
        }
    }
    t
        ? [
            [0.3, 1],
            [0.335, -1],
            [0.47, 1],
            [0.505, -1],
            [0.6, 1],
        ].forEach(([G, P]) => {
            let F = c + (f - c) * G;
            for (let [X, tt, ot] of [
                [0, 30, 27],
                [34, 32, 26],
                [-34, 33, 26],
                [10, 58, 30],
            ])
                _.push([...T(F + X, P * tt), ot]);
        })
        : [
            [0.07, 1],
            [0.145, -1],
            [0.265, 1],
            [0.415, -1],
            [0.52, 1],
            [0.565, -1],
            [0.655, 1],
            [0.76, -1],
            [0.845, 1],
            [0.93, -1],
        ].forEach(([G, P], F) => {
            let X = c + (f - c) * G;
            for (let [tt, ot, wt] of [
                [0, 33, 30],
                [38, 36, 29],
                [-34, 38, 28.5],
                [20, 62, 34],
            ])
                _.push([
                    ...T(X + tt, P * ot),
                    wt - (F % 3) * 1.5 + (F % 3 ? 3 : 0),
                ]);
        });
    let $ = c + 60, Q = 0;
    for (let G of s.notes) {
        let P = G.corner;
        if (!P || P.a < c + 50 || P.b > f - 60)
            continue;
        let F = P.dir === "right" ? -1 : 1, X = P.mi;
        if (P.g <= 2)
            for (let tt = -2; tt <= 2; tt++) {
                let ot = X + tt * (P.sev === "hairpin" ? 5 : 7), wt = F * (h[Math.round(ot)] + 2.1 + (t ? 0.5 : 0));
                L(P.dir === "right" ? "chevron_R" : "chevron_L", ot, wt, Math.atan2(...(() => {
                    let [Bt, kt] = T(ot, wt), Nt = Math.max(0, Math.round(P.a - 14));
                    return [i[Nt] - Bt, r[Nt] - kt];
                })()));
            }
        else
            P.g === 3 &&
                L(P.dir === "right" ? "arrow_R" : "arrow_L", P.a - 12, h[P.a - 12] + 1.5, z(P.a - 12, 1));
        if (P.dont) {
            let tt = X, ot = -F * (h[X] + (t ? 1.1 : 0.75));
            x() < 0.45
                ? L("bale_stack", tt, ot - F * 0.3, z(tt) + Math.PI / 2)
                : J(x() < 0.5 ? "boulder_d" : "boulder_e", ...T(tt, ot - F * 0.25), 1 + x() * 0.3);
        }
        ((P.sev === "hairpin" || P.g <= 3) &&
            X - $ > (P.sev === "hairpin" ? 150 : 520) &&
            (Y(X - 10 - (P.sev === "hairpin" ? 4 : 10), X + 16, P.sev === "hairpin" ? -F : F, P.sev === "hairpin" ? 34 : 18, { e0: P.sev === "hairpin" ? 4.4 : 8.2, rows: 3 }),
                P.sev === "hairpin" && Y(X + 14, X + 40, F, 22, { e0: 7 }),
                ($ = X)),
            !t &&
                !sl &&
                P.g >= 5 &&
                P.a - Q > 900 &&
                (L("sign_elk", P.a - 40, h[P.a - 40] + 2, z(P.a - 40, 1)), (Q = P.a)),
            t &&
                P.g <= 3 &&
                P.a - Q > 1100 &&
                (L("sign_snow", P.a - 50, h[P.a - 50] + 1.7, z(P.a - 50, 1)),
                    (Q = P.a)));
    }
    for (let G = c + 330; (sl || bv) ? !1 : G < f - 200; G += 260 + x() * 420) {
        let P = x() < 0.5 ? -1 : 1;
        if (W(G, P * 7.5)) {
            if (x() < 0.6)
                Y(G, G + 8, P, 4 + x() * 5, { tape: !1, e0: 5.4 });
            else if (!t) {
                let [F, X] = T(G, P * 11);
                (_.push([F, X, 6]),
                    L("log_pile", G, P * (h[Math.round(G)] + 4.8), z(G) + (Math.PI / 2) * (P > 0 ? -1 : 1)));
            }
        }
    }
    if (t || bv) {
        if (t) for (let F = 14; F < e - 10; F += 22)
            for (let X of [-1, 1])
                Math.abs(F - c) > 12 &&
                    Math.abs(F - f) > 8 &&
                    L("snow_pole", F + (X > 0, 0), X * (h[F] + 1.05), 0);
        let G = 14, P = new Float32Array(e * 2);
        for (let F = 0; F < e; F++)
            for (let X of [0, 1]) {
                let [tt, ot] = T(F, (X ? 1 : -1) * (h[F] + G));
                P[F * 2 + X] = n[F] - s.terr(tt, ot);
            }
        for (let F of [0, 1]) {
            let X = F ? 1 : -1;
            for (let tt = c + 40; tt < f - 30; tt += 4) {
                if (P[tt * 2 + F] < 7.2 || P[(tt + 4) * 2 + F] < 7.2)
                    continue;
                let ot = bv ? "guardrail" : Math.floor(tt / 160) % 3 === 0 ? "guardrail" : "parapet_stone", wt = (At) => X * (h[At] + (t ? 1.75 : 1.15)), Bt = T(tt, wt(tt)), kt = T(tt + 4, wt(tt + 4)), Nt = Math.hypot(kt[0] - Bt[0], kt[1] - Bt[1]), mt = Bt, Mt = kt;
                ot === "guardrail" && X < 0 && ((mt = kt), (Mt = Bt));
                let gt = n[tt] + 0.3, Yt = n[tt + 4] + 0.3, Xt = mt === Bt ? gt : Yt, Ht = mt === Bt ? Yt : gt;
                A(ot, mt[0], mt[1], Math.atan2(Mt[0] - mt[0], Mt[1] - mt[1]), {
                    y: Xt,
                    sz: Nt / 4,
                    tilt: Math.atan2(Ht - Xt, 4),
                });
            }
        }
    }
    function J(G, P, F, X, tt = 0) {
        let ot = $2[G], wt = E(P, F), Bt = wt;
        for (let kt = 0; kt < 6; kt++)
            Bt = Math.min(Bt, E(P + Math.cos(kt * 1.05) * ot.r * X * 0.85, F + Math.sin(kt * 1.05) * ot.r * X * 0.85));
        (S.push({
            name: G,
            x: P,
            y: Math.min(wt - ot.h * X * 0.16, Bt - 0.05) + tt,
            z: F,
            yaw: x() * 6.28,
            scale: X,
        }),
            ot.r * X > 0.24 &&
                C({
                    x: P,
                    z: F,
                    y: wt - 0.3,
                    r: ot.r * X * 0.82,
                    h: ot.h * X * 0.8 + 0.25,
                    kind: "rock",
                    mass: 0,
                    down: !1,
                }));
    }
    for (let G = 10; !sl && G < e - 10; G += 7)
        for (let P of [-1, 1])
            if (x() < (t ? 0.06 : 0.11)) {
                let F = P * (h[G] + 2.6 + x() * x() * 16), X = [
                    "boulder_a",
                    "boulder_b",
                    "boulder_c",
                    "boulder_d",
                    "boulder_d",
                    "boulder_e",
                    "boulder_e",
                    "boulder_f",
                ][(x() * 8) | 0], [tt, ot] = T(G, F);
                if (k(tt, ot) < h[G] + 2.2 ||
                    _.some((wt) => (wt[0] - tt) ** 2 + (wt[1] - ot) ** 2 < wt[2] ** 2))
                    continue;
                J(X, tt, ot, 0.7 + x() * 0.8);
            }
    for (let G = 20; !sl && G < e - 20; G += 3)
        for (let P of [-1, 1]) {
            let [F, X] = T(G, P * (h[G] + 6.2)), tt = s.terr(F, X), ot = tt - n[G];
            if (ot > (t ? 3.1 : 2.4) && x() < 0.5) {
                let wt = x() < 0.6 ? "rock_face_a" : "rock_face_b", Bt = __ctx.$e(ot / 3.2, 0.7, 1.7);
                (S.push({
                    name: wt,
                    x: F,
                    y: tt - ot * 0.5 - 1.4 * Bt,
                    z: X,
                    yaw: Math.atan2(i[G] - F, r[G] - X) + (x() - 0.5) * 0.5,
                    scale: Bt,
                }),
                    C({
                        x: F,
                        z: X,
                        y: tt - ot,
                        r: 1.5 * Bt,
                        h: 3,
                        kind: "rock",
                        mass: 0,
                        down: !1,
                    }),
                    (G += 1));
            }
        }
    if (bv) {
        (s.cowSpots = []), (s.alpCenter = null);
        let iTop = Math.round(c + (f - c) * 0.55), fTop = Math.max(iTop, f - 20), sTop = iTop;
        for (let G = iTop; G < fTop; G++)
            n[G] > n[sTop] && (sTop = G);
        s.alpCenter = { s: sTop, x: i[sTop], y: n[sTop], z: r[sTop] };
        for (let [G, P, F] of [
            [0.06, 22, 1],
            [0.11, -26, 1],
            [0.17, 24, -1],
            [0.23, -20, 1],
            [0.3, 26, 1],
            [0.36, -24, -1],
            [0.43, 21, 1],
            [0.5, -25, -1],
            [0.56, 23, 1],
            [0.62, -22, -1],
            [0.68, 25, 1],
            [0.73, -26, 1],
            [0.78, 20, -1],
            [0.83, -24, 1],
            [0.88, 22, 1],
            [0.91, -28, -1],
        ]) {
            let X = Math.round(c + (f - c) * G), tt = P < 0 ? -1 : 1, ot = h[X] + Math.abs(P) - 3, [wt, Bt] = T(X, tt * ot), kt = y.filter((Mt) => Math.hypot(Mt.x - wt, Mt.z - Bt) < 15).length;
            if (kt)
                continue;
            let Nt = Math.min(...[[-5, -5], [5, -5], [-5, 5], [5, 5], [0, 0]].map(([mt, Mt]) => s.terr(wt + mt, Bt + Mt))) + 0.35, Ht = Math.atan2(i[X] - wt, r[X] - Bt) + (x() - 0.5) * 0.4;
            (A("chalet", wt, Bt, Ht, { y: Nt }), _.push([wt, Bt, 13]));
        }
        for (let [G, tt] of [[sTop - 30, 1], [sTop + 45, -1], [sTop + 95, 1]]) {
            let X = __ctx.$e(Math.round(G), c + 20, e - 20), ot = tt * (h[X] + 20), [wt, Bt] = T(X, ot);
            if (y.some((Mt) => Math.hypot(Mt.x - wt, Mt.z - Bt) < 13))
                continue;
            let kt = Math.min(...[[-6, -6], [6, -6], [-6, 6], [6, 6], [0, 0]].map(([mt, Mt]) => s.terr(wt + mt, Bt + Mt))) + 0.4;
            (A("chalet", wt, Bt, Math.atan2(i[X] - wt, r[X] - Bt), { y: kt, scale: 1.35 }), _.push([wt, Bt, 16]));
        }
        for (let P of [sTop - 3, sTop + 6]) {
            let X = __ctx.$e(Math.round(P), c + 20, e - 20), [tt, ot] = T(X, h[X] + 14);
            if (Math.abs(tt - i[X]) + Math.abs(ot - r[X]) > 0)
                for (let wt = -1; wt <= 1; wt++)
                    _.push([tt + wt * 16, ot + wt * 8, 24]);
        }
        let herds = [
            { from: Math.max(c + 150, sTop - 850), to: Math.min(f - 15, sTop + 160), step: 4.5, target: 105 },
            { from: Math.round(c + (f - c) * 0.34) - 80, to: Math.round(c + (f - c) * 0.34) + 90, step: 6, target: 22 },
        ];
        for (let { from: G, to: P, step: F, target: X } of herds) {
            let tt = 0, ot = G, wt = new Set();
            for (; ot < P && tt < X; ot += F) {
                for (let Bt of [-1, 1]) {
                    if (tt >= X || x() < 0.08)
                        continue;
                    let kt = Math.round(ot + (x() - 0.5) * 3.5), Nt = Bt * (h[kt] + 7 + x() * 26), [mt, Mt] = T(kt, Nt), gt = s.ground(mt, Mt, b);
                    if (b.ny < 0.84 || b.surf === 6 || Math.abs(b.d) < h[kt] + 3.8 || gt < n[kt] - 14 || s.cowSpots.some((Ut) => (Ut.x - mt) ** 2 + (Ut.z - Mt) ** 2 < 15))
                        continue;
                    s.cowSpots.push({
                        x: mt,
                        y: b.h - 0.04,
                        z: Mt,
                        yaw: x() * 6.283,
                        scale: 0.9 + x() * 0.2,
                        grazing: x() < 0.62,
                        seed: x(),
                    }), tt++, C({
                        x: mt,
                        z: Mt,
                        y: b.h - 0.15,
                        r: 0.92,
                        h: 1.7,
                        kind: "cow",
                        mass: 0,
                        down: !1,
                    });
                }
                Math.round((ot - G) / F) % 3 === 0 && _.push([...T(Math.round(ot), 22), 26], [...T(Math.round(ot), -22), 26]);
            }
            for (let Bt of [-1, 1])
                for (let kt = G; kt < P; kt += 6) {
                    let Nt = Bt * (h[Math.round(kt)] + 38), [mt, Mt] = T(kt, Nt);
                    if (s.ground(mt, Mt, b) && b.ny > 0.78 && !s.cowSpots.some((gt) => (gt.x - mt) ** 2 + (gt.z - Mt) ** 2 < 3))
                        L("fence_pole", kt, Nt, z(kt, 1));
                }
            for (let kt = G; kt < P; kt += 42)
                _.push([...T(Math.round(kt), 28), 48], [...T(Math.round(kt), -28), 48], [...T(Math.round(kt), 0), 20]);
        }
    }
    if (sl) {
        (s.palmSpots = []), (s.houseSpots = []);
        for (let G = c + 35; G < f + 40; G += 5.5) {
            let P = an(G * 0.0075, 4.2);
            for (let F of [1]) {
                if (P < -0.22)
                    continue;
                let X = h[Math.round(__ctx.$e(G, 0, e - 1))] + 7.5 + x() * 24, [tt, ot] = T(G, F * X), wt = s.terr(tt, ot);
                if (wt < 0.85)
                    continue;
                let Bt = 0.85 + x() * 0.42;
                s.palmSpots.push({ x: tt, y: wt - 0.25, z: ot, scale: Bt, yaw: x() * 6.283, lean: 0.05 + x() * 0.12, bend: (x() - 0.5) * 1.4, seed: x() });
                X < 30 && C({ x: tt, z: ot, y: wt - 0.2, r: 0.34, h: 9.5 * Bt, kind: "tree", mass: 0, down: !1 });
                x() < 0.38 && (() => {
                    let kt = X + 7 + x() * 14, [mt, Mt] = T(G + 2.2, F * kt), gt = s.terr(mt, Mt);
                    if (gt > 0.85) {
                        let Yt = 0.8 + x() * 0.38;
                        s.palmSpots.push({ x: mt, y: gt - 0.25, z: Mt, scale: Yt, yaw: x() * 6.283, lean: 0.08 + x() * 0.14, bend: (x() - 0.5) * 1.4, seed: x() });
                        kt < 30 && C({ x: mt, z: Mt, y: gt - 0.2, r: 0.34, h: 9.5 * Yt, kind: "tree", mass: 0, down: !1 });
                    }
                })();
            }
            if (Math.round((G - c) / 5.5) % 2 === 0)
                for (let F = 0; F < 3; F++) {
                    let X = -(h[Math.round(__ctx.$e(G, 0, e - 1))] + 9 + x() * 135), [tt, ot] = T(G + F * 2.4, X), wt = s.terr(tt, ot), Bt = (s.terr(tt + 2, ot) - s.terr(tt - 2, ot)) / 4, kt = (s.terr(tt, ot + 2) - s.terr(tt, ot - 2)) / 4;
                    if (wt < 1.1 || Math.hypot(Bt, kt) > 0.75)
                        continue;
                    let mt = 0.85 + x() * 0.45;
                    s.palmSpots.push({ x: tt, y: wt - 0.25, z: ot, scale: mt, yaw: x() * 6.283, lean: 0.03 + x() * 0.1, bend: (x() - 0.5) * 1.1, seed: x() });
                    X > -32 && C({ x: tt, z: ot, y: wt - 0.2, r: 0.34, h: 9.5 * mt, kind: "tree", mass: 0, down: !1 });
                }
        }
        for (let G = c + 120; G < f - 90; G += 165 + x() * 150) {
            let P = x() < 0.25 ? -1 : -1;
            if (P > 0)
                continue;
            let F = -(h[Math.round(G)] + 16 + x() * 22), [X, tt] = T(G, F), ot = Math.min(...[[-5, -5], [5, -5], [-5, 5], [5, 5], [0, 0]].map(([mt, Mt]) => s.terr(X + mt, tt + Mt))) + 0.25;
            if (s.houseSpots.some((mt) => Math.hypot(mt.x - X, mt.z - tt) < 18))
                continue;
            s.houseSpots.push({ x: X, y: ot, z: tt, yaw: Math.atan2(i[Math.round(G)] - X, r[Math.round(G)] - tt) + (x() - 0.5) * 0.3, variant: (x() * 4) | 0, scale: 0.95 + x() * 0.25 });
            (C({ x: X, z: tt, y: ot, r: 4.6, h: 5.8, kind: "house", mass: 0, down: !1 }), _.push([X, tt, 11]));
        }
    }
    yield [0.62, "Trees"];
    let lt = t
        ? [
            "spruce_snow_a",
            "spruce_snow_b",
            "spruce_snow_c",
            "pine_snow_a",
            "pine_snow_b",
            "pine_snow_c",
            "spruce_snow_sap_a",
            "spruce_snow_sap_b",
            "spruce_snow_sap_c",
            "pine_snow_sap_b",
            "pine_snow_sap_c",
        ]
        : [
            "spruce_a",
            "spruce_b",
            "spruce_c",
            "pine_a",
            "pine_b",
            "pine_c",
            "birch_a",
            "birch_b",
            "birch_c",
            "spruce_sap_a",
            "spruce_sap_b",
            "spruce_sap_c",
            "pine_sap_b",
            "pine_sap_c",
            "birch_sap_a",
            "birch_sap_b",
            "birch_sap_c",
        ], et = 4.1, B = Math.floor((s.size - 30) / et), xt = (B * et) / 2, yt = 40, it = new Map();
    for (let G of _)
        for (let P = Math.floor((G[0] - G[2]) / yt); P <= Math.floor((G[0] + G[2]) / yt); P++)
            for (let F = Math.floor((G[1] - G[2]) / yt); F <= Math.floor((G[1] + G[2]) / yt); F++) {
                let X = I(P, F), tt = it.get(X);
                (tt || it.set(X, (tt = [])), tt.push(G));
            }
    let at = 2e5, dt = new Float32Array(at * 5), ft = new Uint8Array(at), Vt = 0, It = [...M].filter((G) => G.r > 2);
    for (let G = 0; !sl && G < B; G++) {
        G % 160 === 159 && (yield [0.62 + (0.3 * G) / B, "Trees"]);
        for (let P = 0; P < B; P++) {
            let F = x(), X = -xt + (P + 0.1 + 0.8 * F) * et, tt = -xt + (G + 0.1 + 0.8 * x()) * et, ot = x(), wt = k(X, tt), Bt = wt < 50;
            if (ot > (Bt ? 0.84 : 0.4))
                continue;
            let kt = -1, Nt = 99;
            if (Bt &&
                ((kt = v[Math.round((tt - m) / p) * u + Math.round((X - g) / p)]),
                    (Nt = wt - h[kt]),
                    Nt < 2.7))
                continue;
            let mt = s.terr(X, tt);
            if (mt < s.water + 0.35)
                continue;
            let Mt = it.get(I(Math.floor(X / yt), Math.floor(tt / yt)));
            if (Mt &&
                Mt.some((Gt) => (Gt[0] - X) ** 2 + (Gt[1] - tt) ** 2 < Gt[2] * Gt[2]))
                continue;
            let gt = an(X * 0.011, tt * 0.011), Yt = an(X * 0.006 + 30, tt * 0.006 + 9), Xt = Math.hypot(s.terr(X + 2, tt) - s.terr(X - 2, tt), s.terr(X, tt + 2) - s.terr(X, tt - 2)) / 4, Ht, At = 0.78 + 0.42 * x(), ht;
            if (t) {
                let Gt = __ctx.Gi(272, 205, mt + 26 * gt);
                if (((ht = (gt > 0.55 ? 0.3 : 1) * Gt), x() > ht || Xt > 1.15))
                    continue;
                ((At *= __ctx.cs(0.55, 1, Gt)),
                    (Ht =
                        Bt && x() < 0.16
                            ? 6 + ((x() * 5) | 0)
                            : x() < 0.68 + 0.3 * Yt
                                ? (x() * 3) | 0
                                : 3 + ((x() * 3) | 0)));
            }
            else {
                if (((ht = gt > 0.62 ? 0.25 : gt < -0.6 ? 0.75 : 1),
                    x() > (bv ? Math.min(0.95, ht * 1.45) : ht) || Xt > (bv ? 1.4 : 1.1)))
                    continue;
                let Gt = Bt && Nt < 9, Rt = x(), U = __ctx.$e((Gt ? 0.34 : 0.13) + 0.22 * Yt), Ot = __ctx.$e(0.33 + mt * 0.018 - 0.25 * Yt);
                ((Ht =
                    Rt < U
                        ? 6 + ((x() * 3) | 0)
                        : Rt < U + Ot
                            ? 3 + ((x() * 3) | 0)
                            : (x() * 3) | 0),
                    Bt && x() < (Gt ? 0.3 : 0.15) && (Ht = 9 + ((x() * 8) | 0)));
            }
            if (bv && (mt > 360 + 30 * an(X * 0.003, tt * 0.003) || (mt > 290 && x() < (mt - 290) / 80 * 0.65)))
                continue;
            let Ut = __ctx.hs[lt[Ht]];
            if (!(Nt < 99 && !Ut.sap && /spruce/.test(lt[Ht]) && Nt < 3.6)) {
                if ((Ut.sap && (At = 0.8 + 0.5 * x()), Vt === at)) {
                    at *= 2;
                    let Gt = new Float32Array(at * 5);
                    (Gt.set(dt), (dt = Gt));
                    let Rt = new Uint8Array(at);
                    (Rt.set(ft), (ft = Rt));
                }
                (dt.set([X, mt - 0.12 - Xt * Ut.r * 2, tt, At, x() * 6.283], Vt * 5),
                    (ft[Vt++] = Ht),
                    Nt < 42 &&
                        Ut.h * At > 2.2 &&
                        C({
                            x: X,
                            z: tt,
                            y: mt - 0.3,
                            r: Math.max(0.05, Ut.r * At * (Ut.sap ? 1.2 : 1.05)),
                            h: Ut.h * At,
                            kind: "tree",
                            mass: Ut.sap ? 6 + 22 * Ut.r * 10 * At : 0,
                            down: !1,
                            tree: Vt - 1,
                        }));
            }
        }
    }
    ((s.trees = {
        n: Vt,
        data: dt.subarray(0, Vt * 5),
        kind: ft.subarray(0, Vt),
        names: lt,
        clear: _,
    }),
        (s.allSolids = M),
        (s.solids = (G, P, F, X) => {
            let tt = Math.floor((G - F - 3) / D), ot = Math.floor((G + F + 3) / D), wt = Math.floor((P - F - 3) / D), Bt = Math.floor((P + F + 3) / D);
            for (let kt = tt; kt <= ot; kt++)
                for (let Nt = wt; Nt <= Bt; Nt++) {
                    let mt = R.get(I(kt, Nt));
                    if (mt)
                        for (let Mt = 0; Mt < mt.length; Mt++) {
                            let gt = mt[Mt];
                            if (gt.down || (gt.item && gt.item.down))
                                continue;
                            let Yt = gt.x - G, Xt = gt.z - P, Ht = F + gt.r;
                            Yt * Yt + Xt * Xt < Ht * Ht && X(gt);
                        }
                }
        }));
}
__ctx.tx = tx;
__ctx.KE = [
    {
        name: "packed gravel",
        mu: 0.84,
        loose: 0.35,
        drag: 0.01,
        rough: 0.004,
        dust: 1,
    },
    {
        name: "loose gravel",
        mu: 0.75,
        loose: 0.9,
        drag: 0.03,
        rough: 0.01,
        dust: 1,
    },
    {
        name: "grass",
        mu: 0.52,
        loose: 0.7,
        drag: 0.06,
        rough: 0.015,
        dust: 0.2,
    },
    {
        name: "packed snow",
        mu: 0.45,
        loose: 0.3,
        drag: 0.012,
        rough: 0.003,
        dust: 0.6,
    },
    { name: "ice", mu: 0.26, loose: 0, drag: 0.002, rough: 0.001, dust: 0.1 },
    {
        name: "deep snow",
        mu: 0.36,
        loose: 1,
        drag: 0.17,
        rough: 0.01,
        dust: 1,
    },
    {
        name: "asphalt",
        mu: 0.96,
        loose: 0,
        drag: 0,
        rough: 0.001,
        dust: 0.05,
    },
    {
        name: "water",
        mu: 0.45,
        loose: 0.8,
        drag: 0.09,
        rough: 0.008,
        dust: 0,
    },
];
function sriBaseX(s) {
    return 95 * Math.sin(s * 0.0016) + 40 * Math.sin(s * 0.0037 + 1.3);
}
function sriShoreX(s) {
    return sriBaseX(s) + 42 + 8 * Math.sin(s * 0.0043 + 0.8);
}
__ctx.sriBaseX = sriBaseX;
__ctx.sriShoreX = sriShoreX;
__ctx.TRACK_TERRAIN_LAYOUTS = {
    forest: {
        name: "Kaarnajoki",
        size: 3400,
        gs: 2.5,
        seed: 11,
        hw: 3.35,
        guide: [
            [-1310, 1020],
            [-1e3, 1100],
            [-560, 1130],
            [-190, 1010],
            [60, 1080],
            [330, 860],
            [120, 610],
            [-210, 520],
            [-520, 640],
            [-820, 470],
            [-1130, 380],
            [-1190, 60],
            [-960, -190],
            [-1050, -480],
            [-740, -640],
            [-470, -430],
            [-140, -470],
            [120, -250],
            [60, 60],
            [330, 190],
            [640, 60],
            [860, 260],
            [1130, 130],
            [1190, -170],
            [930, -330],
            [980, -640],
            [700, -830],
            [360, -700],
            [130, -900],
            [-260, -930],
            [-600, -1090],
        ],
        water: -10.5,
        natural(s, t) {
            return (21 * Gu(s * 0.0021 + 3.1, t * 0.0021 + 8.4, 2) +
                9 * an(s * 0.0062 + 40, t * 0.0062) +
                3.4 * an(s * 0.0155, t * 0.0155 + 9) +
                1.1 * Gu(s * 0.05, t * 0.05, 3));
        },
        up: 0.75,
        down: 0.62,
        grade: 0.11,
        smooth: 10,
    },
    snow: {
        name: "Col de Sarvaz",
        size: 3400,
        gs: 2.5,
        seed: 23,
        hw: 3.15,
        verts: [
            [-1010, 1395, 0],
            [-840, 1400, 160],
            [-690, 1345, 90],
            [-560, 1380, 60],
            [-420, 1300, 42],
            [-290, 1335, 55],
            [-150, 1255, 60],
            [0, 1290, 80],
            [120, 1215, 36],
            [235, 1240, 45],
            [395, 1165, 12],
            [250, 1085, 70],
            [130, 1110, 50],
            [10, 1035, 34],
            [-110, 1060, 55],
            [-290, 985, 11.5],
            [-150, 915, 60],
            [-20, 945, 45],
            [90, 870, 40],
            [200, 885, 45],
            [360, 795, 12],
            [220, 735, 60],
            [110, 755, 40],
            [0, 680, 32],
            [-130, 690, 60],
            [-275, 610, 12],
            [-120, 545, 80],
            [20, 560, 60],
            [150, 490, 45],
            [270, 505, 40],
            [395, 430, 28],
            [420, 300, 70],
            [360, 190, 45],
            [430, 80, 38],
            [395, -40, 60],
            [290, -130, 45],
            [240, -260, 90],
            [310, -380, 32],
            [250, -480, 40],
            [130, -505, 50],
            [60, -600, 17],
            [180, -690, 40],
            [330, -700, 55],
            [470, -790, 13],
            [330, -870, 60],
            [190, -850, 45],
            [70, -930, 34],
            [-60, -920, 60],
            [-190, -1010, 30],
            [-170, -1120, 45],
            [-290, -1210, 40],
            [-430, -1190, 90],
            [-560, -1260, 70],
            [-720, -1240, 120],
            [-900, -1290, 0],
        ],
        water: -999,
        natural(s, t) {
            let e = s + 110 * an(s * 0.0013 + 4, t * 0.0013 + 2.2), i = t + 110 * an(s * 0.0013 + 41, t * 0.0013 + 17), n = 292 / (1 + (t / 1010) ** 2), r = s + 46 * an(s * 0.0058, t * 0.0058 + 3.3) - 455, o = __ctx.Gi(0, 300, r) *
                (1 -
                    __ctx.Gi(0.5, 1.25, Math.abs(t + 60 * an(s * 0.004 + 8, t * 0.004) - 150 - r * 0.1) /
                        (215 + 0.45 * Math.max(0, r)))), a = Math.max(0, Math.abs(e + 20) - 380 - 0.75 * Math.max(0, Math.abs(t) - 620)), l = 330 *
                ((a * a) / (a * a + 560 * 560)) *
                (1.15 - 0.4 * __ctx.$e(Math.abs(t) / 1700)), h = Xu(e * 0.00155 + 9, i * 0.00155 + 2, 5) - 0.45;
            return (n +
                l +
                h * (34 + l * 0.75) +
                7 * an(s * 0.009, t * 0.009) +
                1.9 * Gu(s * 0.03, t * 0.03, 3) -
                o * (150 + l * 0.9 + 34 * an(s * 0.008, t * 0.008) + 60 * (h + 0.2)));
        },
        up: 1.15,
        down: 1.05,
        grade: 0.125,
        smooth: 26,
    },
    bavaria: {
        name: "Bavarian Alps",
        size: 3800,
        gs: 2.5,
        seed: 47,
        hw: 3.85,
        tarmac: !0,
        verts: [
            [-1450, 1480, 0],
            [-1180, 1410, 100],
            [-960, 1280, 75],
            [-1055, 1135, 24],
            [-520, 1150, 100],
            [60, 1090, 100],
            [560, 1020, 100],
            [1055, 945, 24],
            [520, 890, 100],
            [-60, 820, 100],
            [-560, 760, 100],
            [-1055, 695, 24],
            [-520, 640, 100],
            [60, 575, 100],
            [560, 505, 100],
            [1055, 435, 24],
            [1020, 255, 90],
            [860, 80, 80],
            [650, -30, 0],
        ],
        water: -999,
        natural(s, t) {
            let e = s + 80 * an(s * 0.0012 + 3, t * 0.0012 + 7), i = t + 60 * an(s * 0.0015 + 19, t * 0.0015), n = 395 - i * 0.055, r = Xu(e * 0.00115 + 7, t * 0.00115 + 3, 5), a = __ctx.Gi(1300, 1900, Math.abs(s)) * (180 + 140 * r), raw = n + (r - 0.35) * 46 + 16 * Gu(s * 0.0028, t * 0.0028, 3) + 4 * an(s * 0.011, t * 0.011) + a, pw = 1 - __ctx.Gi(120, 400, Math.hypot(s - 930, t - 230));
            return raw + (372 - raw) * pw * 0.86;
        },
        up: 0.62,
        down: 0.85,
        grade: 0.11,
        smooth: 24,
    },
    srilanka: {
        name: "Colombo – Galle",
        size: 7000,
        gs: 4.4,
        seed: 131,
        hw: 4.0,
        tarmac: !0,
        verts: (() => {
            let s = [];
            for (let t = 3300; t >= -3300; t -= 260)
                s.push([sriBaseX(t), t, Math.abs(t) > 3220 ? 0 : 230]);
            return s;
        })(),
        water: 0,
        natural(s, t) {
            let e = s - sriShoreX(t);
            if (e >= 0)
                return -Math.min(26, 0.17 * e + 0.0008 * e * e);
            if (e >= -44)
                return 5.3 * Math.pow(Math.min(1, -e / 44), 1.08);
            let i = -e - 44;
            return 5.3 +
                Math.min(24, i * 0.05) +
                (14 * Gu(s * 0.0021 + 4, t * 0.0021 + 9, 3) + 12 * an(s * 0.005, t * 0.005)) * __ctx.Gi(0, 160, i) +
                __ctx.Gi(260, 1900, i) * (95 + 130 * Xu(s * 0.0011 + 7, t * 0.0011 + 3, 4));
        },
        up: 0.5,
        down: 0.4,
        grade: 0.035,
        smooth: 22,
    },
};
var xI = { forest: __ctx.TRACK_TERRAIN_LAYOUTS.forest.name, snow: __ctx.TRACK_TERRAIN_LAYOUTS.snow.name };
function ZE(s, t) {
    let e = va(t), i = [[s[0][0], s[0][1], 0]], n = 1;
    for (let r = 0; r < s.length - 1; r++) {
        let o = s[r], a = s[r + 1], l = Math.hypot(a[0] - o[0], a[1] - o[1]), h = -(a[1] - o[1]) / l, c = (a[0] - o[0]) / l, f = 70 + e() * 60;
        for (r === 0 && (f = 190); f < l - 62;) {
            let u = n * (8 + 34 * Math.pow(e(), 1.25));
            ((n = e() < 0.8 ? -n : n),
                i.push([
                    o[0] + ((a[0] - o[0]) * f) / l + h * u,
                    o[1] + ((a[1] - o[1]) * f) / l + c * u,
                    24 + 190 * Math.pow(e(), 1.5),
                ]),
                (f += 70 + e() * 105));
        }
        r < s.length - 2 && i.push([a[0], a[1], 17 + 80 * Math.pow(e(), 1.35)]);
    }
    return (i.push([...s.at(-1), 0]), i);
}
__ctx.ZE = ZE;
function JE(s) {
    let e = [], i = s[0][0], n = s[0][1];
    for (let u = 1; u < s.length; u++) {
        let [p, g, m] = s[u], d = Math.hypot(p - i, g - n), v = Math.atan2(p - i, g - n), x = 0, b = 0, y = 0;
        if (u < s.length - 1) {
            let M = s[u + 1], _ = Math.hypot(M[0] - p, M[1] - g), T = Math.atan2(M[0] - p, M[1] - g);
            b = Math.atan2(Math.sin(T - v), Math.cos(T - v));
            let E = Math.tan(Math.abs(b) / 2), k = Math.min(d - 2, _ * 0.52);
            ((x = Math.min(m * E, k)), (y = E > 1e-4 ? x / E : 1e4));
        }
        for (let M = 0; M < d - x; M += 0.5)
            e.push(v);
        let w = Math.abs(b) * y;
        for (let M = 0; M < w; M += 0.5)
            e.push(v + (b * M) / w);
        let S = v + b;
        ((i = p + Math.sin(S) * x), (n = g + Math.cos(S) * x));
    }
    for (let u = 1; u < e.length; u++)
        for (; e[u] - e[u - 1] > Math.PI;)
            e[u] -= 2 * Math.PI;
    for (let u = 1; u < e.length; u++)
        for (; e[u] - e[u - 1] < -Math.PI;)
            e[u] += 2 * Math.PI;
    let r = Float64Array.from(e);
    for (let u = 0; u < 3; u++)
        r = Tn(r, 9);
    let o = Math.floor((r.length - 1) / 2), a = new Float32Array(o), l = new Float32Array(o), h = new Float64Array(o), c = s[0][0], f = s[0][1];
    for (let u = 0; u < o; u++) {
        ((a[u] = c), (l[u] = f), (h[u] = r[2 * u]));
        for (let p = 0; p < 2; p++)
            ((c += Math.sin(r[2 * u + p]) * 0.5),
                (f += Math.cos(r[2 * u + p]) * 0.5));
    }
    return { n: o, x: a, z: l, h };
}
__ctx.JE = JE;
function Tn(s, t) {
    let e = s.length, i = new s.constructor(e), n = 0;
    for (let r = -t; r <= t; r++)
        n += s[__ctx.$e(r, 0, e - 1)];
    for (let r = 0; r < e; r++)
        ((i[r] = n / (2 * t + 1)),
            (n += s[Math.min(e - 1, r + t + 1)] - s[Math.max(0, r - t)]));
    return i;
}
__ctx.Tn = Tn;
var uh = 256, ju = (() => {
    let s = new Float32Array(uh * uh), t = (e, i, n) => {
        let r = Math.floor(e), o = Math.floor(i), a = e - r, l = i - o;
        ((a = a * a * (3 - 2 * a)), (l = l * l * (3 - 2 * l)));
        let h = (c, f) => xa((((c % n) + n) % n) + 500, (((f % n) + n) % n) + 77 + n);
        return __ctx.cs(__ctx.cs(h(r, o), h(r + 1, o), a), __ctx.cs(h(r, o + 1), h(r + 1, o + 1), a), l);
    };
    for (let e = 0; e < uh; e++)
        for (let i = 0; i < uh; i++)
            s[e * uh + i] =
                0.55 * t(i / 16 + 0.5, e / 16 + 0.5, 16) +
                    0.3 * t(i / 8 + 0.5, e / 8 + 0.5, 32) +
                    0.15 * t(i / 4 + 0.5, e / 4 + 0.5, 64);
    return s;
})();
function Yu(s, t) {
    let e = s * 4, i = t * 4, n = Math.floor(e), r = Math.floor(i), o = e - n, a = i - r, l = (r & 255) << 8, h = ((r + 1) & 255) << 8, c = n & 255, f = (n + 1) & 255;
    return ((ju[l + c] * (1 - o) + ju[l + f] * o) * (1 - a) +
        (ju[h + c] * (1 - o) + ju[h + f] * o) * a);
}
__ctx.Yu = Yu;
async function ex(s, t = {}, e = () => { }) {
    return __ctx.stageBuilderRunner(s, t, async (i, n) => {
        (e(i, n), await new Promise((r) => setTimeout(r, 0)));
    });
}
__ctx.ex = ex;
}
