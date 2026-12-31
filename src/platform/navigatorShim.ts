// @ts-nocheck
export function init(__ctx: any): void {
var $A = /wheel|racing|driving force|\bG(25|27|29)\b|G9[02][03]|T(150|128|248|300|500|GT|MX|-GT)|TMX|thrustmaster|fanatec|CSL|clubsport|simagic|moza|simucube|cammus|logitech pro/i, t4 = /046d|logitech|\bG(25|27|29)\b|G9[02][03]/i, e4 = /044f|thrustmaster/i;
function lb({ navigatorRef: s = globalThis.navigator, store: t = null, say: e = () => { }, } = {}) {
    let i = t ? t.read("wheels", {}) : {}, n = new Map(), r = [], o = () => {
        try {
            return s.getGamepads ? s.getGamepads() : [];
        }
        catch {
            return [];
        }
    }, a = (g) => g.mapping !== "standard" && g.axes.length >= 3 && $A.test(g.id || ""), l = () => ({ pressed: !1, value: 0 });
    function h(g) {
        let m = n.get(g.id);
        if (m)
            return m;
        let d = i[g.id] || null;
        return ((m = {
            id: g.id,
            cal: d,
            seen: [],
            first: [],
            min: [],
            max: [],
            step: d ? "done" : "wait",
            got: null,
            asked: -1e9,
            out: {
                id: g.id,
                index: g.index,
                connected: !0,
                mapping: "standard",
                axes: [0, 0, 0, 0],
                buttons: Array.from({ length: 17 }, l),
                vibrationActuator: null,
                wheel: !0,
            },
        }),
            n.set(g.id, m),
            m);
    }
    let c = (g, m) => {
        if (!g)
            return 0;
        let d = m[g.i];
        return d === void 0 || (d === 0 && !g.live)
            ? 0
            : (d !== 0 && (g.live = !0),
                Math.max(0, Math.min(1, ((d - g.rest) / (g.full - g.rest) - 0.03) / 0.94)));
    };
    function f(g, m, d) {
        let v = m.axes;
        for (let b = 0; b < v.length; b++)
            (v[b] === 0 && !g.seen[b]) ||
                (g.seen[b] ||
                    ((g.seen[b] = !0),
                        (g.first[b] = v[b]),
                        (g.min[b] = g.max[b] = v[b])),
                    (g.min[b] = Math.min(g.min[b], v[b])),
                    (g.max[b] = Math.max(g.max[b], v[b])));
        if (g.step === "wait") {
            (Math.abs(v[0]) > 0.1 || m.buttons.some((b) => b.pressed)) &&
                ((g.step = "gas"),
                    (g.min = v.slice()),
                    (g.max = v.slice()),
                    (g.asked = -1e9));
            return;
        }
        let x = g.step === "gas"
            ? "Steering wheel found. Press the throttle all the way down and let go"
            : "Now press the brake all the way down and let go";
        d - g.asked > 7e3 && ((g.asked = d), e(x));
        for (let b = 1; b < v.length; b++) {
            if ((b === 9 && v.length >= 10) || (g.got && g.got.i === b))
                continue;
            let y = g.min[b], w = g.max[b];
            if (w - y < 1.4)
                continue;
            let S = (g.first[b] ?? 1) < -0.5 ? y : w, M = S === w ? y : w;
            if (Math.abs(v[b] - S) > 0.15)
                continue;
            let _ = { i: b, rest: Math.sign(S), full: Math.sign(M) };
            g.step === "gas"
                ? ((g.got = _),
                    (g.step = "brake"),
                    (g.asked = -1e9),
                    (g.min = v.slice()),
                    (g.max = v.slice()))
                : ((g.cal = { gas: g.got, brake: _ }),
                    (g.step = "done"),
                    (i[g.id] = {
                        gas: { i: g.got.i, rest: g.got.rest, full: g.got.full },
                        brake: { i: _.i, rest: _.rest, full: _.full },
                    }),
                    t && t.write("wheels", i),
                    e("The wheel is ready"));
            return;
        }
    }
    function u(g) {
        let m = h(g), d = m.out, v = g.buttons, x = (_, T) => {
            let E = d.buttons[_], k = typeof T == "object" && T
                ? T.value || (T.pressed ? 1 : 0)
                : +T || 0;
            ((E.value = k), (E.pressed = k > 0.5));
        };
        ((d.index = g.index),
            (d.connected = g.connected !== !1),
            (d.axes[0] = g.axes[0] || 0),
            m.step !== "done" &&
                f(m, g, globalThis.performance ? performance.now() : 0),
            x(7, c(m.cal && m.cal.gas, g.axes)),
            x(6, c(m.cal && m.cal.brake, g.axes)));
        let b = t4.test(g.id), y = e4.test(g.id);
        for (let _ of [0, 1, 2, 3, 8, 9])
            x(_, v[_]);
        b
            ? (x(4, v[5]), x(5, v[4]))
            : y
                ? (x(4, v[0]), x(5, v[1]), x(0, v[2]), x(1, v[3]))
                : (x(4, v[4]), x(5, v[5]));
        let w = g.axes.length >= 10 ? g.axes[9] : 9, S = w >= -1.05 && w <= 1.05 && w !== 0 ? Math.round((w + 1) * 3.5) : 9, M = (_, T) => x(_, T || (v[_] && v[_].pressed && g.axes.length < 10) ? 1 : 0);
        return (M(12, S === 7 || S <= 1),
            M(15, S >= 1 && S <= 3),
            M(13, S >= 3 && S <= 5),
            M(14, S >= 5 && S <= 7),
            d);
    }
    let p = {
        active: null,
        navigator: {
            getGamepads() {
                ((r.length = 0), (p.active = null));
                for (let g of o())
                    if (g)
                        if (a(g)) {
                            let m = u(g);
                            (p.active || (p.active = m), r.push(m));
                        }
                        else
                            r.push(g);
                return r;
            },
        },
        forget() {
            for (let g in i)
                delete i[g];
            (t && t.write("wheels", i), n.clear());
        },
    };
    return p;
}
__ctx.lb = lb;
var cb = {
    mobile: {
        name: "mobile",
        scale: 0.85,
        shadow: 1024,
        trees: 0.6,
        grass: 0.35,
        particles: 0.5,
        reflections: 0,
        msaa: 0,
        ao: !1,
        volumetric: !1,
        motionBlur: 0.5,
        dof: !1,
    },
    low: {
        name: "low",
        scale: 0.8,
        shadow: 1024,
        trees: 0.45,
        grass: 0.25,
        particles: 0.4,
        reflections: 0,
        msaa: 0,
        ao: !1,
        volumetric: !1,
        motionBlur: 0.5,
        dof: !1,
    },
    medium: {
        name: "medium",
        scale: 1,
        shadow: 1024,
        trees: 0.7,
        grass: 0.5,
        particles: 0.65,
        reflections: 1,
        msaa: 2,
        ao: !0,
        volumetric: !1,
        motionBlur: 0.8,
        dof: !0,
    },
    high: {
        name: "high",
        scale: 1,
        shadow: 2048,
        trees: 0.9,
        grass: 0.8,
        particles: 0.85,
        reflections: 1,
        msaa: 4,
        ao: !0,
        volumetric: !0,
        motionBlur: 1,
        dof: !0,
    },
    ultra: {
        name: "ultra",
        scale: 1,
        shadow: 4096,
        trees: 1,
        grass: 1,
        particles: 1,
        reflections: 2,
        msaa: 4,
        ao: !0,
        volumetric: !0,
        motionBlur: 1,
        dof: !0,
    },
};
__ctx.g1 = (s) => ({ ...(cb[s] || cb.high) });
}
