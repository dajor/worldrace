// @ts-nocheck
export function init(__ctx: any): void {
__ctx.COURSES = {
    forest: {
        id: "forest",
        name: "Kaarnajoki",
        country: "FIN",
        region: "Nordic forest",
        surface: "Gravel",
        about: "Fast gravel over blind crests, between birches and a river.",
        length: 9939,
        splitsAt: [0.27, 0.52, 0.77],
        conditions: {
            evening: {
                id: "evening",
                name: "Golden evening",
                clock: 1180,
                temp: 17,
                sky: "Low sun, dry",
                night: 0,
                mist: 0,
            },
            mist: {
                id: "mist",
                name: "Misty morning",
                clock: 430,
                temp: 9,
                sky: "Mist, damp gravel",
                night: 0,
                mist: 1,
            },
        },
    },
    snow: {
        id: "snow",
        name: "Col de Sarvaz",
        country: "FRA",
        region: "Mountain pass",
        surface: "Snow and ice",
        about: "Hairpins over a winter pass, with ice in the shade and walls of snow.",
        length: 7358,
        splitsAt: [0.26, 0.5, 0.76],
        conditions: {
            clear: {
                id: "clear",
                name: "Clear cold morning",
                clock: 500,
                temp: -9,
                sky: "Clear, hard snow",
                night: 0,
                mist: 0,
            },
            night: {
                id: "night",
                name: "Night with snowfall",
                clock: 1110,
                temp: -6,
                sky: "Dark, snowing",
                night: 1,
                mist: 0.4,
            },
        },
    },
    bavaria: {
        id: "bavaria",
        name: "Bavarian Alps",
        country: "GER",
        region: "Bavarian Prealps",
        surface: "Asphalt pass road",
        about: "Switchbacks up a Bavarian mountain pass through chalet villages to a summit alp with grazing cows and a big mountain panorama.",
        length: 6781,
        splitsAt: [0.27, 0.52, 0.77],
        conditions: {
            clear: {
                id: "clear",
                name: "Clear alpine sun",
                clock: 600,
                temp: 14,
                sky: "Clear, crisp alpine air",
                night: 0,
                mist: 0,
            },
            evening: {
                id: "evening",
                name: "Alpenglow",
                clock: 1170,
                temp: 11,
                sky: "Golden evening sun on the peaks",
                night: 0,
                mist: 0.05,
            },
        },
    },
    srilanka: {
        id: "srilanka",
        name: "Colombo – Galle",
        country: "SRI",
        region: "South-west coast",
        surface: "Coastal tarmac",
        about: "Left-hand coastal traffic among tuk-tuks and buses, between coconut palms and the Indian Ocean.",
        length: 6348,
        splitsAt: [0.27, 0.52, 0.77],
        conditions: {
            clear: {
                id: "clear",
                name: "Tropical sunshine",
                clock: 610,
                temp: 31,
                sky: "Bright sun, turquoise sea",
                night: 0,
                mist: 0,
            },
            evening: {
                id: "evening",
                name: "Indian Ocean sunset",
                clock: 1175,
                temp: 28,
                sky: "Low sun setting over the sea",
                night: 0,
                mist: 0.06,
            },
        },
    },
};
var wC = Object.keys(__ctx.COURSES);
__ctx.As = ({ course: s, reverse: t, condition: e }) => `${s}-${t ? "rev" : "fwd"}-${e}`;
function Kv({ course: s, reverse: t }) {
    return __ctx.COURSES[s].name + (t ? " reverse" : "");
}
__ctx.Kv = Kv;
__ctx.WEEKEND_STAGE_SPECS = [
    {
        course: "forest",
        reverse: !1,
        condition: "evening",
        day: "Friday",
        clock: 1160,
    },
    {
        course: "forest",
        reverse: !0,
        condition: "mist",
        day: "Saturday",
        clock: 425,
    },
    {
        course: "forest",
        reverse: !1,
        condition: "mist",
        day: "Saturday",
        clock: 560,
    },
    {
        course: "snow",
        reverse: !1,
        condition: "clear",
        day: "Sunday",
        clock: 490,
    },
    {
        course: "snow",
        reverse: !0,
        condition: "clear",
        day: "Sunday",
        clock: 640,
    },
    {
        course: "snow",
        reverse: !1,
        condition: "night",
        day: "Sunday",
        clock: 1095,
        power: !0,
    },
];
__ctx.CAR_NAMES = {
    halden: "Halden RX4",
    vesper: "Vesper Turbo 16",
    tarn: "Tarn 1800 GT",
};
var x_ = {
    forest: { halden: 29.6, vesper: 27.6, tarn: 25.4 },
    snow: { halden: 22.4, vesper: 21.2, tarn: 18.8 },
};
function estimateStageDuration({ car: s, course: t, reverse: e, condition: i, length: n }) {
    let r = { evening: 1, mist: 1.025, clear: 1, night: 1.055 }[i] || 1;
    return ((n || __ctx.COURSES[t].length) / x_[t][s]) * r * (e ? 1.012 : 1);
}
__ctx.estimateStageDuration = estimateStageDuration;
__ctx.Qv = [25, 17, 15, 12, 10, 8, 6, 4, 2, 1];
__ctx.T0 = [5, 4, 3, 2, 1];
function hashStringSeed(...s) {
    let t = 2166136261;
    for (let e of s.join("|"))
        ((t ^= e.codePointAt(0)), (t = Math.imul(t, 16777619)));
    return ((t ^= t >>> 15),
        (t = Math.imul(t, 2246822507)),
        (t ^= t >>> 13),
        t >>> 0);
}
__ctx.hashStringSeed = hashStringSeed;
function createSeededRng(s) {
    let t = s >>> 0, e = () => {
        t = (t + 1831565813) >>> 0;
        let i = t;
        return ((i = Math.imul(i ^ (i >>> 15), i | 1)),
            (i ^= i + Math.imul(i ^ (i >>> 7), i | 61)),
            ((i ^ (i >>> 14)) >>> 0) / 4294967296);
    };
    return ((e.range = (i, n) => i + (n - i) * e()),
        (e.gauss = () => {
            let i;
            do
                i = Math.sqrt(-2 * Math.log(1 - e())) * Math.cos(2 * Math.PI * e());
            while (Math.abs(i) > 2.6);
            return i;
        }),
        (e.pick = (i) => i[Math.floor(e() * i.length)]),
        e);
}
__ctx.RIVAL_DRIVERS = [
    {
        id: "kivelahde",
        num: 1,
        driver: "Aatos Kivelähde",
        nat: "FIN",
        co: "Ilmari Saukkola",
        coNat: "FIN",
        car: "halden",
        about: "Unbeaten on fast gravel. Loses time on ice.",
        pace: -0.01,
        spread: 0.008,
        risk: 0.05,
        gravel: -0.012,
        snow: 0.012,
        night: 0.004,
        mist: -0.002,
    },
    {
        id: "storbacken",
        num: 2,
        driver: "Linnéa Storbacken",
        nat: "SWE",
        co: "Moa Ekvalder",
        coNat: "SWE",
        car: "halden",
        about: "Learned to drive on a frozen lake. The one to beat on snow.",
        pace: -0.008,
        spread: 0.007,
        risk: 0.05,
        gravel: 0.003,
        snow: -0.016,
        night: -0.004,
        mist: 0.002,
    },
    {
        id: "vauclain",
        num: 3,
        driver: "Théodore Vauclain",
        nat: "FRA",
        co: "Inès Marchetaz",
        coNat: "FRA",
        car: "halden",
        about: "Lives below the pass. Quick in hairpins, cautious over crests.",
        pace: -0.004,
        spread: 0.007,
        risk: 0.04,
        gravel: 0.011,
        snow: -0.01,
        night: 0,
        mist: 0.004,
    },
    {
        id: "raudmets",
        num: 4,
        driver: "Kaspar Raudmets",
        nat: "EST",
        co: "Triinu Sepalaan",
        coNat: "EST",
        car: "halden",
        about: "Never the fastest, never in the ditch.",
        pace: 0.003,
        spread: 0.0035,
        risk: 0.012,
        gravel: -0.001,
        snow: 0,
        night: -0.002,
        mist: -0.003,
    },
    {
        id: "dunmurry",
        num: 5,
        driver: "Orla Dunmurry",
        nat: "IRL",
        co: "Cathal Breslane",
        coNat: "IRL",
        car: "vesper",
        about: "Wins stages or parks in a field.",
        pace: -0.006,
        spread: 0.015,
        risk: 0.15,
        gravel: -0.003,
        snow: 0.004,
        night: 0,
        mist: -0.004,
    },
    {
        id: "haugsvik",
        num: 6,
        driver: "Tormod Haugsvik",
        nat: "NOR",
        co: "Ragna Eidnesse",
        coNat: "NOR",
        car: "vesper",
        about: "Strong in the dark and on studs.",
        pace: 0.006,
        spread: 0.008,
        risk: 0.05,
        gravel: 0.005,
        snow: -0.012,
        night: -0.012,
        mist: -0.003,
    },
    {
        id: "valsecchini",
        num: 7,
        driver: "Ettore Valsecchini",
        nat: "ITA",
        co: "Lucia Morandelle",
        coNat: "ITA",
        car: "vesper",
        about: "Starts slowly, finishes hard.",
        pace: 0.008,
        spread: 0.01,
        risk: 0.07,
        gravel: 0.002,
        snow: 0.004,
        night: 0.003,
        mist: 0.004,
        late: 0.016,
    },
    {
        id: "kanezaka",
        num: 8,
        driver: "Haruto Kanezaka",
        nat: "JPN",
        co: "Mio Shirakabane",
        coNat: "JPN",
        car: "halden",
        about: "Smooth and easy on the car.",
        pace: 0.01,
        spread: 0.006,
        risk: 0.025,
        gravel: -0.002,
        snow: 0.006,
        night: 0.002,
        mist: -0.005,
    },
    {
        id: "obergrubner",
        num: 9,
        driver: "Mathis Obergrubner",
        nat: "AUT",
        co: "Verena Stallinger-Au",
        coNat: "AUT",
        car: "vesper",
        about: "Mountain driver. Hates mist.",
        pace: 0.014,
        spread: 0.008,
        risk: 0.04,
        gravel: 0.006,
        snow: -0.009,
        night: 0.002,
        mist: 0.012,
    },
    {
        id: "zalewicki",
        num: 10,
        driver: "Wiktor Zalewicki",
        nat: "POL",
        co: "Hania Dobrowiak",
        coNat: "POL",
        car: "halden",
        about: "Newest car in the field, and the most dents.",
        pace: 0.012,
        spread: 0.014,
        risk: 0.13,
        gravel: -0.004,
        snow: 0.006,
        night: 0.004,
        mist: 0.002,
    },
    {
        id: "ozolkalns",
        num: 11,
        driver: "Juris Ozolkalns",
        nat: "LAT",
        co: "Elza Birzniece",
        coNat: "LAT",
        car: "vesper",
        about: "A mechanic by trade. Always finishes.",
        pace: 0.022,
        spread: 0.005,
        risk: 0.015,
        gravel: -0.003,
        snow: -0.002,
        night: 0,
        mist: 0,
    },
    {
        id: "lacroisier",
        num: 12,
        driver: "Benoît Lacroisier",
        nat: "BEL",
        co: "Maud Terwagnet",
        coNat: "BEL",
        car: "tarn",
        about: "Sideways in an old coupe, and quicker than it looks.",
        pace: 0.024,
        spread: 0.012,
        risk: 0.08,
        gravel: -0.006,
        snow: 0.01,
        night: 0.004,
        mist: 0.002,
    },
    {
        id: "wendelbruck",
        num: 14,
        driver: "Jost Wendelbrück",
        nat: "GER",
        co: "Silke Harmsdorff",
        coNat: "GER",
        car: "tarn",
        about: "Precise. Brakes early, never late.",
        pace: 0.03,
        spread: 0.005,
        risk: 0.02,
        gravel: 0.002,
        snow: 0.004,
        night: 0.002,
        mist: -0.002,
    },
    {
        id: "altherre",
        num: 15,
        driver: "Yvo Altherre",
        nat: "SUI",
        co: "Nives Caduffi",
        coNat: "SUI",
        car: "tarn",
        about: "First season. Anything can happen.",
        pace: 0.036,
        spread: 0.016,
        risk: 0.11,
        gravel: 0.004,
        snow: -0.004,
        night: 0.008,
        mist: 0.006,
    },
];
__ctx.os = [
    {
        id: "club",
        name: "Club",
        shift: 0.115,
        squeeze: 1.35,
        about: "Clean driving wins.",
    },
    {
        id: "national",
        name: "National",
        shift: 0.055,
        squeeze: 1.15,
        about: "A good drive reaches the podium.",
    },
    {
        id: "works",
        name: "Works",
        shift: 0.012,
        squeeze: 1,
        about: "The leaders drive at the limit.",
    },
    {
        id: "master",
        name: "Master",
        shift: -0.018,
        squeeze: 0.85,
        about: "Every tenth counts.",
    },
];
var $v = (s) => __ctx.os.find((t) => t.id === s) || __ctx.os[1], A0 = {
    gravel: {
        stop: [
            "Rolled",
            "Broken suspension",
            "Engine",
            "Off the road",
            "Gearbox",
            "Hit a rock",
        ],
        ditch: "Off the road",
        spin: "Spin",
    },
    snow: {
        stop: [
            "Stuck in a snow bank",
            "Off the road",
            "Broken steering",
            "Gearbox",
            "Engine",
        ],
        ditch: "Stuck in snow",
        spin: "Spin",
    },
};
function t2(s) {
    let t = {};
    for (let e of __ctx.RIVAL_DRIVERS) {
        let i = createSeededRng(hashStringSeed(s, "form", e.id));
        t[e.id] = i.gauss() * 0.004 + (i() < 0.09 ? i.range(0.012, 0.028) : 0);
    }
    return t;
}
__ctx.t2 = t2;
function e2({ course: s, condition: t, seed: e, stageNo: i = 1, level: n = "national", refTime: r, playerCar: o = "halden", splitFractions: a, carBalance: l = 0.2, form: h = {}, out: c = [], }) {
    let f = $v(n), u = __ctx.COURSES[s], p = u.conditions[t], g = s === "snow" ? "snow" : "gravel", m = (y) => {
        let w = r(y);
        return typeof w == "number" ? { time: w } : w;
    }, d = m(o), v = (d.splits && d.splits.length
        ? d.splits.map((y) => y / d.time)
        : a || u.splitsAt).slice(), x = [0, ...v, 1], b = [];
    for (let y of __ctx.RIVAL_DRIVERS) {
        if (c.includes(y.id)) {
            b.push({
                id: y.id,
                status: "out",
                splits: v.map(() => null),
                time: null,
                incidents: [],
            });
            continue;
        }
        let w = createSeededRng(hashStringSeed(e, "stage", i, s, t, y.id)), S = m(y.car).time, M = d.time * (1 + l * (S / d.time - 1)), _ = (y.pace +
            y[g] +
            y.night * p.night +
            y.mist * p.mist +
            (h[y.id] || 0) +
            w.gauss() * y.spread * 0.6) *
            f.squeeze +
            f.shift, T = y.risk * (1 + 0.35 * p.night + 0.25 * p.mist), E = [], k = null, z = 1 + Math.floor(w() * (x.length - 1));
        if (w() < T) {
            let A = w();
            A < 0.4
                ? E.push({
                    type: "spin",
                    text: A0[g].spin,
                    sector: z,
                    loss: w.range(5, 15),
                })
                : A < 0.68
                    ? E.push({
                        type: "puncture",
                        text: "Puncture",
                        sector: z,
                        loss: w.range(18, 70),
                    })
                    : A < 0.86
                        ? E.push({
                            type: "ditch",
                            text: A0[g].ditch,
                            sector: z,
                            loss: w.range(35, 150),
                        })
                        : ((k = { sector: z, text: w.pick(A0[g].stop) }),
                            E.push({ type: "retire", text: k.text, sector: z, loss: 0 }));
        }
        let R = 0, I = [];
        for (let A = 1; A < x.length; A++) {
            let L = x[A] - x[A - 1], O = (x[A] + x[A - 1]) / 2, N = (y.late || 0) * (0.5 - O);
            R += M * L * (1 + _ + N + w.gauss() * y.spread * f.squeeze);
            for (let H of E)
                H.sector === A && (R += H.loss);
            I.push(k && A >= k.sector ? null : __ctx._o(R));
        }
        let C = I.pop();
        b.push({
            id: y.id,
            status: k ? "retired" : "done",
            splits: I,
            time: C,
            incidents: E,
        });
    }
    return b;
}
__ctx.e2 = e2;
function sortStageResults(s, t = "time") {
    let e = s
        .filter((o) => o[t] != null)
        .sort((o, a) => o[t] - a[t] || (o.order ?? 0) - (a.order ?? 0)), i = s.filter((o) => o[t] == null), n = e[0] && e[0][t], r = 0;
    return [
        ...e.map((o, a) => ((!a || e[a - 1][t] !== o[t]) && (r = a + 1),
            {
                ...o,
                pos: r,
                gap: a ? __ctx.rs(o[t] - n) : 0,
                diff: a ? __ctx.rs(o[t] - e[a - 1][t]) : 0,
            })),
        ...i.map((o) => ({ ...o, pos: null, gap: null, diff: null })),
    ];
}
__ctx.sortStageResults = sortStageResults;
__ctx.ys = "player";
function i2(s, t) {
    return s === __ctx.ys
        ? {
            id: s,
            num: 27,
            driver: "You",
            nat: null,
            co: "",
            car: "halden",
            ...t,
            player: !0,
        }
        : __ctx.RIVAL_DRIVERS.find((e) => e.id === s);
}
__ctx.i2 = i2;
__ctx.n2 = (s) => __ctx.CAR_NAMES[s] || s;
}
