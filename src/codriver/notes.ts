// @ts-nocheck
export function init(__ctx: any): void {
__ctx.gr = { budget: 30, latePerMinute: 10, maxLate: 15 };
var E_ = {
    FL: "Front left",
    FR: "Front right",
    RL: "Rear left",
    RR: "Rear right",
}, c2 = {
    lamp_HL: "Left headlamp",
    lamp_HR: "Right headlamp",
    lamp_TL: "Left tail lamp",
    lamp_TR: "Right tail lamp",
}, T_ = {
    front: {
        bonnet: "bonnet",
        bumper_F: "bumper",
        fender_FL: "left wing",
        fender_FR: "right wing",
        splitter: "splitter",
    },
    rear: {
        boot: "boot lid",
        wing_R: "spoiler",
        bumper_R: "bumper",
        quarter_L: "left panel",
        quarter_R: "right panel",
    },
    side_L: { door_L: "door", door_RL: "rear door", mirror_L: "mirror" },
    side_R: { door_R: "door", door_RR: "rear door", mirror_R: "mirror" },
}, f2 = (s) => s[0].toUpperCase() + s.slice(1);
function Ru(s, t, e) {
    let i = T_[s], n = Object.keys(i).filter((o) => t[o] === 2), r = (n.length ? n : Object.keys(i).filter((o) => t[o]))
        .slice(0, 2)
        .map((o) => i[o]);
    return r.length
        ? f2(r.join(" and ")) + (n.length ? " gone" : " loose")
        : e > 0.25
            ? "Crushed"
            : e > 0.06
                ? "Pushed in"
                : "Dented";
}
var h2 = {
    radiator: [
        "Radiator",
        (s, { h: t, f: e }) => t.radiator > 0.05
            ? [
                t.radiator > 0.5 || e.coolant < 0.3 ? "Holed" : "Leaking",
                "Loses coolant, the engine will overheat",
                40 + 45 * s,
            ]
            : ["Fan broken", "Gets hot at low speed", 6],
    ],
    engine: [
        "Engine",
        (s, { f: t, h: e }) => t.dead === "seized"
            ? ["Seized", "Will not run", 100]
            : t.dead === "smashed" || e.engine >= 0.92
                ? ["Block broken", "Will not run", 100]
                : t.bearing > 0.3
                    ? ["Bearings worn", "Knocks, can stop at any moment", 55]
                    : t.gasket > 0.15 && t.gasket > (e.engine || 0)
                        ? ["Head gasket blown", "Misfires, down on power", 40]
                        : s > 0.55
                            ? ["Sump cracked", "Loses oil, will not last the stage", 50]
                            : s > 0.25
                                ? ["Oil leak", "Loses oil, down on power", 32]
                                : ["Mounts bent", "A little down on power", 3 + 12 * s],
    ],
    gearbox: [
        "Gearbox",
        (s, { f: t }) => {
            let e = (t.gear || []).slice(1).filter((i) => !i).length;
            return s >= 0.97
                ? ["Broken", "No drive", 100]
                : s > 0.8
                    ? ["Jammed", "Stuck in one gear", 60]
                    : e
                        ? [
                            e > 1 ? e + " gears gone" : "One gear gone",
                            "Skips the missing gears, shifts slowly",
                            30 + 10 * e,
                        ]
                        : s > 0.3
                            ? ["Case cracked", "Loses oil, gears will go", 24]
                            : ["Selector bent", "Shifts slowly", 4 + 10 * s];
        },
    ],
    driveline: [
        "Drive shaft",
        (s, { rwd: t }) => s > 0.8
            ? ["Broken", t ? "No drive" : "No drive to the rear wheels", 40]
            : ["Bent", "Can break on the next stage", 14 * s],
    ],
    fuel_cell: [
        "Fuel tank",
        (s, { f: t }) => t.dead === "fuel" || t.fuel < 0.1
            ? ["Empty, leaking", "The engine gets no fuel", 100]
            : s > 0.3
                ? ["Leaking", "Can run dry on the stage", 55]
                : ["Dented", "Holds for now", 5],
    ],
    steering: [
        "Steering",
        (s) => s > 0.5
            ? ["Rack bent", "Turns less and slowly, pulls to one side", 45]
            : ["Off centre", "Pulls to one side", 10 + 30 * s],
    ],
    battery: [
        "Battery",
        (s) => s >= 0.85
            ? ["Broken", "Has to be pushed if it stalls", 34]
            : ["Loose", s > 0.5 ? "Misfires" : "Holds for now", 12 * s],
    ],
    intercooler: [
        "Intercooler",
        (s) => s > 0.5
            ? ["Split", "Boost escapes, much less power", 26 * s]
            : ["Leaking", "Down on power", 26 * s],
    ],
    airbox: ["Air box", (s) => ["Crushed", "Less air, less power", 18 * s]],
    exhaust: [
        "Exhaust",
        (s) => [s > 0.5 ? "Broken" : "Squashed", "A little down on power", 8 * s],
    ],
    lights: [
        "Lamps",
        (s, { h: t, parts: e, night: i }) => {
            let n = Object.keys(c2).filter((r) => t[r] > 0.04 || e[r]);
            return [
                n.length === 1
                    ? c2[n[0]] + " broken"
                    : n.length
                        ? n.length + " broken"
                        : "Lamp pod loose",
                i ? "The next stage is run at night" : "Not needed by day",
                (i ? 40 : 2) * s,
            ];
        },
    ],
    front: [
        "Front end",
        (s, { f: t, parts: e, zones: i }) => {
            let n = i[0] || 0;
            return [
                Ru("front", e, n),
                ...(t.view > 0.1
                    ? ["The bonnet blocks the view", 50]
                    : n > 0.2
                        ? ["Less air to the radiator, more drag", 12]
                        : ["A little slower on the straights", 4 * s]),
            ];
        },
    ],
    rear: [
        "Rear end",
        (s, { f: t, parts: e, zones: i }) => [
            Ru("rear", e, i[1]),
            ...(t.wing > 0.1 || e.wing_R
                ? ["Light at the back at speed", 10]
                : ["Looks only", 2 * s]),
        ],
    ],
    side_L: [
        "Left side",
        (s, { parts: t, zones: e }) => [
            Ru("side_L", t, e[2]),
            "Looks only",
            1.5 * s,
        ],
    ],
    side_R: [
        "Right side",
        (s, { parts: t, zones: e }) => [
            Ru("side_R", t, e[3]),
            "Looks only",
            1.5 * s,
        ],
    ],
    roof: [
        "Roof",
        (s, { zones: t }) => [
            t[4] > 0.08 ? "Pushed in" : "Dented",
            "Looks only",
            1.5 * s,
        ],
    ],
    glass: [
        "Glass",
        (s, { parts: t }) => {
            let e = t.glass_windscreen;
            return e
                ? [
                    e === 2 ? "Windscreen gone" : "Windscreen cracked",
                    e === 2 ? "Wind and stones in the car" : "Hard to see ahead",
                    16,
                ]
                : ["Windows broken", "Looks only", 1];
        },
    ],
};
function A_(s, { h: t, f: e }) {
    let i = __ctx.yn.indexOf(s), [n, r, o, a, l] = ["arm", "strut", "rod", "shaft", "brake"].map((g) => t[g + "_" + s] || 0), h = e.flat && e.flat[i], c = [];
    if (e.lost && e.lost[i])
        return ["Wheel torn off", "Hardly drives, hardly steers", 98];
    (o > 0.85 && c.push("track rod broken"),
        l > 0.7 && c.push("brake line cut"),
        h && c.push("tyre flat"),
        a > 0.85 && c.push("drive shaft broken"),
        n > 0.3 && c.push("arm bent"),
        r > 0.6 && c.push("damper broken"),
        r > 0.12 && r <= 0.6 && c.push("damper leaking"),
        o > 0.15 && o <= 0.85 && c.push("track rod bent"),
        l > 0.2 && l <= 0.7 && c.push("brake disc bent"),
        a > 0.3 && a <= 0.85 && c.push("drive shaft bent"));
    let [f, u] = o > 0.85
        ? ["The wheel steers itself", 70]
        : l > 0.7
            ? ["No brake here, brake fluid leaks", 60]
            : h
                ? ["Little grip, pulls to one side", 58]
                : a > 0.85
                    ? ["No drive to this wheel", 38]
                    : n > 0.3
                        ? ["Out of line, wears the tyre", 14 + 40 * n]
                        : r > 0.3
                            ? ["The wheel bounces, less grip", 12 + 24 * r]
                            : ["Not quite straight", 2 + 10 * Math.max(n, r, o, a, l)], p = c.slice(0, 2).join(", ");
    return [c.length ? f2(p.length < 25 ? p : c[0]) : "Knocked", f, u];
}
function I0(s, { night: t = !1, rwd: e = !1 } = {}) {
    let i = s && s.car, n = __ctx.l2(i, s && s.fixed);
    if (!n.length)
        return [];
    let r = i.faults || {}, o = {
        f: r,
        h: r.h || {},
        parts: i.parts || {},
        zones: i.zones || [],
        night: t,
        rwd: e,
    }, a = __ctx.Au(r, e);
    return n
        .map(({ id: l, k: h, work: c, ids: f }) => {
        let u = l.startsWith("corner_") ? l.slice(7) : "", [p, g, m] = u ? A_(u, o) : h2[l][1](h, o), d = m >= 95 || a.includes(l);
        return {
            id: l,
            name: u ? E_[u] + " wheel" : h2[l][0],
            k: h,
            state: p,
            effect: g,
            minutes: Math.max(1, Math.round(c / 60)),
            weight: d ? 100 : m,
            stops: d,
            ids: f,
        };
    })
        .sort((l, h) => h.weight - l.weight);
}
__ctx.I0 = I0;
function Zc(s, t, e = __ctx.gr.budget) {
    let i = new Set(t), n = s.reduce((o, a) => o + (i.has(a.id) ? a.minutes : 0), 0), r = Math.max(0, n - e);
    return {
        used: n,
        budget: e,
        left: Math.max(0, e - n),
        late: r,
        penalty: r * __ctx.gr.latePerMinute,
        allowed: r <= __ctx.gr.maxLate,
        stops: s.some((o) => o.stops && !i.has(o.id)),
    };
}
__ctx.Zc = Zc;
var R_ = 12, k_ = 1e3;
function u2(s, t = __ctx.gr.budget) {
    let e = Array.from({ length: t + __ctx.gr.maxLate + 1 }, () => ({
        v: 0,
        ids: [],
    }));
    for (let r of s)
        e = e.map((o, a) => {
            let l = e[a - r.minutes], h = r.stops ? k_ : r.weight;
            return l && l.v + h > o.v + 1e-9
                ? { v: l.v + h, ids: [...l.ids, r.id] }
                : o;
        });
    let i = e[0], n = 0;
    return (e.forEach((r, o) => {
        let a = r.v - Math.max(0, o - t) * R_;
        a > n + 1e-9 && ((n = a), (i = r));
    }),
        i.ids);
}
__ctx.u2 = u2;
}
