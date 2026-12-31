// @ts-nocheck
export function init(__ctx: any): void {
__ctx.CAR_SPECS = [
    {
        id: "halden",
        name: "Halden RX4",
        year: "Modern top class",
        stats: {
            power: "380 hp",
            torque: "450 Nm",
            weight: "1230 kg",
            drive: "4WD",
            engine: "1.6 turbo, anti-lag",
            gearbox: "6-speed sequential",
            bars: { power: 1, grip: 1, handling: 0.9, difficulty: 0.55 },
            blurb: "Planted, violent and very fast. Anti-lag keeps the turbo lit, so the power is always there. Brake late, turn in hard, get on the throttle early.",
        },
        body: {
            L: 4.1,
            W: 1.875,
            H: 1.44,
            clearance: 0.165,
            wingY: 1.52,
            wingZ: -1.86,
        },
        wheelbase: 2.55,
        trackF: 1.62,
        trackR: 1.62,
        mass: 1230,
        crew: 150,
        cg: { y: 0.485, z: 0.075 },
        inertia: { yaw: 1980, pitch: 1880, roll: 500 },
        wheel: {
            radius: 0.325,
            width: 0.2,
            inertia: 1.15,
            unsprungF: 37,
            unsprungR: 36,
        },
        susp: {
            kF: 34e3,
            kR: 32e3,
            arbF: 1e4,
            arbR: 17e3,
            bumpF: 3e3,
            bumpR: 2800,
            rebF: 4700,
            rebR: 4400,
            knee: 0.3,
            high: 0.55,
            bump: 0.135,
            droop: 0.12,
            stopAt: 0.065,
            stopK: 52e5,
            stopC: 9e3,
        },
        tyre: {
            kv: 235e3,
            cv: 700,
            gripF: 1.05,
            gripR: 1.055,
            rearBite: 0.6,
            loadSens: 1,
        },
        steer: {
            lock: 0.6,
            ratio: 11.5,
            rate: 2.4,
            counter: 0.55,
            ackermann: 0.45,
        },
        engine: {
            idle: 1700,
            redline: 7600,
            limiter: 7700,
            inertia: 0.105,
            axis: "x",
            curve: [
                [800, 130],
                [1500, 190],
                [2e3, 265],
                [2500, 350],
                [3e3, 415],
                [3500, 442],
                [4e3, 450],
                [5e3, 450],
                [5500, 448],
                [6e3, 436],
                [6500, 411],
                [7e3, 378],
                [7500, 336],
                [8200, 240],
            ],
            friction: [18, 0.0052, 6e-7],
            na: 0.52,
            turboLag: 0.2,
            als: 0.72,
            launchRpm: 5e3,
            shiftRpm: 7250,
            clutch: 900,
        },
        gears: {
            ratios: [3.07, 2.26, 1.785, 1.473, 1.256, 1.095],
            reverse: 3,
            final: 4.1,
            shiftUp: 0.055,
            shiftDown: 0.075,
            eff: 0.9,
        },
        diff: {
            split: 0.47,
            front: { preload: 60, ramp: 0.3, coast: 0.15 },
            centre: { preload: 120, ramp: 0.45, coast: 0.25 },
            rear: { preload: 90, ramp: 0.5, coast: 0.3 },
        },
        brakes: { max: 6300, bias: 0.575, hand: 2600 },
        aero: { cdA: 0.92, clF: 0.42, clR: 0.62, y: 0.65 },
    },
    {
        id: "vesper",
        name: "Vesper Turbo 16",
        year: "1990s homologation",
        stats: {
            power: "310 hp",
            torque: "440 Nm",
            weight: "1240 kg",
            drive: "4WD",
            engine: "2.0 turbo",
            gearbox: "6-speed sequential",
            bars: { power: 0.8, grip: 0.8, handling: 0.72, difficulty: 0.65 },
            blurb: "The turbo makes you wait and then it all arrives at once. It pushes wide on the way in, so set it up early, then steer it out on the throttle.",
        },
        body: {
            L: 4.35,
            W: 1.77,
            H: 1.42,
            clearance: 0.165,
            wingY: 1.36,
            wingZ: -1.98,
        },
        wheelbase: 2.55,
        trackF: 1.52,
        trackR: 1.52,
        mass: 1240,
        crew: 150,
        cg: { y: 0.53, z: 0.16 },
        inertia: { yaw: 2250, pitch: 2120, roll: 510 },
        wheel: {
            radius: 0.32,
            width: 0.195,
            inertia: 1.15,
            unsprungF: 39,
            unsprungR: 38,
        },
        susp: {
            kF: 29e3,
            kR: 25500,
            arbF: 15500,
            arbR: 8500,
            bumpF: 2600,
            bumpR: 2300,
            rebF: 4100,
            rebR: 3600,
            knee: 0.28,
            high: 0.52,
            bump: 0.13,
            droop: 0.115,
            stopAt: 0.065,
            stopK: 5e6,
            stopC: 8500,
        },
        tyre: {
            kv: 22e4,
            cv: 700,
            gripF: 0.96,
            gripR: 1,
            rearBite: 0.6,
            loadSens: 1.1,
        },
        steer: {
            lock: 0.6,
            ratio: 13.5,
            rate: 2.1,
            counter: 0.5,
            ackermann: 0.45,
        },
        engine: {
            idle: 1200,
            redline: 7e3,
            limiter: 7100,
            inertia: 0.135,
            axis: "x",
            curve: [
                [800, 95],
                [1500, 140],
                [2e3, 185],
                [2500, 262],
                [3e3, 372],
                [3500, 430],
                [4e3, 440],
                [4500, 432],
                [5e3, 412],
                [5500, 389],
                [6e3, 363],
                [6500, 324],
                [7e3, 275],
                [7600, 190],
            ],
            friction: [20, 0.0058, 7e-7],
            na: 0.4,
            turboLag: 0.62,
            als: 0,
            launchRpm: 4800,
            shiftRpm: 6500,
            clutch: 850,
        },
        gears: {
            ratios: [3.14, 2.245, 1.735, 1.41, 1.183, 1.01],
            reverse: 3.1,
            final: 4.2,
            shiftUp: 0.13,
            shiftDown: 0.13,
            eff: 0.87,
        },
        diff: {
            split: 0.3,
            front: { preload: 25, ramp: 0.1, coast: 0.05 },
            centre: { preload: 40, ramp: 0.14, coast: 0.1 },
            rear: { preload: 80, ramp: 0.65, coast: 0.25 },
        },
        brakes: { max: 5900, bias: 0.6, hand: 2400 },
        aero: { cdA: 0.84, clF: 0.1, clR: 0.28, y: 0.6 },
    },
    {
        id: "tarn",
        name: "Tarn 1800 GT",
        year: "Early 1970s",
        stats: {
            power: "235 hp",
            torque: "206 Nm",
            weight: "980 kg",
            drive: "RWD",
            engine: "1.8 16-valve, 9000 rpm",
            gearbox: "6-speed dog box",
            bars: { power: 0.55, grip: 0.62, handling: 0.8, difficulty: 0.9 },
            blurb: "Light, loud and always sideways. Nothing happens below six thousand revs. Throw it in early, hold it on the throttle and steer with your right foot.",
        },
        body: {
            L: 4.05,
            W: 1.66,
            H: 1.36,
            clearance: 0.16,
            wingY: 1,
            wingZ: -1.95,
        },
        wheelbase: 2.43,
        trackF: 1.38,
        trackR: 1.36,
        mass: 980,
        crew: 150,
        cg: { y: 0.515, z: 0.005 },
        inertia: { yaw: 1520, pitch: 1440, roll: 340 },
        wheel: {
            radius: 0.305,
            width: 0.185,
            inertia: 0.85,
            unsprungF: 30,
            unsprungR: 43,
        },
        susp: {
            kF: 23500,
            kR: 21500,
            arbF: 13500,
            arbR: 2500,
            bumpF: 1950,
            bumpR: 1950,
            rebF: 3100,
            rebR: 3e3,
            knee: 0.28,
            high: 0.55,
            bump: 0.125,
            droop: 0.11,
            stopAt: 0.06,
            stopK: 44e5,
            stopC: 7e3,
        },
        tyre: {
            kv: 195e3,
            cv: 600,
            gripF: 0.985,
            gripR: 0.99,
            rearBite: 0.6,
            loadSens: 1.1,
        },
        steer: {
            lock: 0.7,
            ratio: 12.5,
            rate: 2.5,
            counter: 0.7,
            ackermann: 0.35,
        },
        engine: {
            idle: 1300,
            redline: 9200,
            limiter: 9350,
            inertia: 0.075,
            axis: "z",
            curve: [
                [800, 55],
                [1500, 85],
                [2e3, 102],
                [3e3, 130],
                [4e3, 154],
                [5e3, 178],
                [6e3, 197],
                [7e3, 206],
                [7500, 206],
                [8e3, 202],
                [8500, 194],
                [9e3, 183],
                [9500, 155],
                [10200, 90],
            ],
            friction: [14, 0.0036, 45e-8],
            na: 1,
            turboLag: 0,
            als: 0,
            launchRpm: 6200,
            shiftRpm: 8900,
            clutch: 430,
        },
        gears: {
            ratios: [3.39, 2.45, 1.92, 1.58, 1.325, 1.12],
            reverse: 3.3,
            final: 5.1,
            shiftUp: 0.11,
            shiftDown: 0.12,
            eff: 0.89,
        },
        diff: {
            split: 0,
            front: { preload: 0, ramp: 0, coast: 0 },
            centre: { preload: 0, ramp: 0, coast: 0 },
            rear: { preload: 90, ramp: 0.55, coast: 0.35 },
        },
        brakes: { max: 4700, bias: 0.6, hand: 1900 },
        aero: { cdA: 0.8, clF: -0.06, clR: 0.02, y: 0.6 },
    },
];
__ctx.s2 = (s) => __ctx.CAR_SPECS.find((t) => t.id === s) || __ctx.CAR_SPECS[0];
__ctx.BODY_CONTACT_PARAMS = {
    strike: {
        at: 0.075,
        k: 7e5,
        flat: 12e4,
        strut: 6e4,
        wear: 1e-6,
        ground: [1, 1, 0.7, 0.6, 0.7, 0.3, 1, 0.5],
    },
    tread: {
        over: 0.215,
        side: 0.075,
        near: 0.15,
        round: 0.1,
        rim: 2e6,
        flat: 95e3,
        back: 0.35,
        crush: 16e4,
        loud: 8,
        walls: ["guardrail", "parapet_stone"],
    },
    flatAt: 0.13,
    chafe: 7e-4,
    node: { r: 0.11, step: 0.215, mass: 3.2, span: 0.07 },
    fine: { rail: 1, rest: 0.68, tip: 0.8, mass: 0.75 },
    front: {
        tip: 3500,
        crash: 9e3,
        rail: 17e3,
        tower: 24e3,
        side: 5200,
        top: 3600,
    },
    rear: {
        tip: 3200,
        crash: 8e3,
        rail: 13500,
        tower: 2e4,
        side: 5600,
        top: 5200,
    },
    door: 11e3,
    sill: 3e4,
    shoulder: 21e3,
    roof: 42e3,
    pillar: 6e4,
    elastic: 0.0055,
    soften: 0.45,
    dense: 0.34,
    denseK: 9,
    tension: 1.5,
    tear: 0.55,
    shear: 0.5,
    cell: { roof: 0.06, shoulder: 0.045, sill: 0.11, belt: 0.13, door: 0.2 },
    dig: [42e3, 3e4, 24e3, 12e3, 6e4, 5e3, 9e4, 16e3],
    rise: 0.5,
    slide: [0.62, 0.66, 0.6, 0.34, 0.12, 0.42, 0.6, 0.62],
    bark: 0.42,
    rebound: 0.1,
    arm: 3e4,
    strut: 34e3,
    rod: 15e3,
    hubK: 12e4,
    armTear: 0.3,
    tyre: {
        yield: 12e3,
        flat: 0.12,
        gap: 0.05,
        outer: 12e3,
        reach: 0.6,
        around: 0.75,
    },
    off: { hub: 0.1, both: 0.65, torn: 0.12, crush: 0.2 },
    snap: [1.7, 0.2, 0.55, 0.12],
    hold: 0.5,
    rim: 3.5,
    mount: { engine: 52e3, gearbox: 42e3, k: 1.5 },
    lump: { cast: 3e6, rest: 5e3, soft: 0.25, joint: 0.35, slide: 0.12 },
    groundAt: 3.2,
    bellyAt: 9.5,
    stallAt: 8.5,
    push: { force: 750, time: 14, speed: 1.6 },
    landAt: 7,
    skin: {
        iters: 3,
        stepMax: 0.03,
        subs: 4,
        settle: 30,
        inertia: 0.35,
        inplane: 0.12,
        jolt: 1.6,
        passes: 2,
        squash: 0.2,
        reach: 1.4,
        clear: 0.004,
        rubber: 0.012,
        whole: 2.2,
        boss: 1.8,
        fray: 3,
        snag: 1,
        drag: 0.5,
        lag: 0.3,
        frail: { clip: 0.9, bolt: 0.55, pin: 0.7, hinge: 0.3, weld: 0.1 },
        soil: 1.1,
        veil: 0.05,
        loose: 0.12,
        scratch: 1.1,
        grind: 0.35,
        sliver: 0.6,
        even: 0.8,
        ey: 0.012,
        dense: 0.38,
        short: 0.045,
        sheet: {
            steel: {
                push: 0.34,
                bend: 0.42,
                soft: 1.6,
                yield: 0.0016,
                crumple: 0.3,
                hinge: 1,
            },
            alu: {
                push: 0.32,
                bend: 0.46,
                soft: 2.2,
                yield: 0.0014,
                crumple: 0.26,
                hinge: 0.9,
            },
            plastic: {
                push: 0.3,
                bend: 0.34,
                soft: 0.5,
                yield: 0.009,
                crumple: 0.16,
                hinge: 0.5,
            },
            carbon: {
                push: 0.46,
                bend: 0.5,
                soft: 3,
                yield: 0.011,
                crumple: 0.05,
                hinge: 3,
            },
            glass: {
                push: 0.5,
                bend: 0.5,
                soft: 0,
                yield: 0.004,
                crumple: 0,
                hinge: 3,
            },
        },
        gap: {
            bonnet: 0.045,
            fender: 0.09,
            door: 0.05,
            quarter: 0.07,
            boot: 0.06,
            bumper: 0.05,
            splitter: 0.1,
            wing: 1,
        },
        mount: {
            bolt: 0.012,
            clip: 0.008,
            hinge: 0.022,
            weld: 0.05,
            pin: 0.016,
            kN: 0.0022,
        },
    },
    board: {
        section: 0.2,
        stiff: 0.9,
        snap: 0.05,
        heavy: 6,
        fibre: 4,
        angle: 0.06,
    },
    plate: {
        cell: 3.2,
        iters: 10,
        held: 0.1,
        push: 0.9,
        bend: 0.9,
        bolt: 0.75,
        yield: 0.06,
        soft: 0.8,
        ey: 0.012,
        crumple: 0.5,
        dense: 0.4,
        tear: 1.2,
        cut: 0.4,
        crease: { bonnet: 0.5, boot: 0.5 },
        weak: 1,
    },
};
var as = (s, t = 0, e = 1) => (s < t ? t : s > e ? e : s), wl = (s, t, e) => Math.max(0, (s - t) / (e - t)), Ki = (s, t, e) => as((s - t) / (e - t));
__ctx.yn = ["FL", "FR", "RL", "RR"];
var Yc = ["lamp_HL", "lamp_HR", "lamp_TL", "lamp_TR"], y_ = [
    "radiator",
    "fan",
    "intercooler",
    "engine",
    "gearbox",
    "battery",
    "airbox",
    "exhaust",
    "driveshaft",
    "fuel_cell",
    "diff_R",
    ...Yc,
], b_ = {
    radiator: [0.36, 0.72],
    fan: [0.5, 0.8],
    intercooler: [0.12, 0.7],
    engine: [0.45, 0.95],
    gearbox: [0.32, 0.85],
    battery: [0.35, 0.75],
    airbox: [0.25, 0.7],
    exhaust: [0.25, 0.8],
    driveshaft: [0.35, 0.85],
    fuel_cell: [0.45, 0.95],
    diff_R: [0.4, 0.95],
    lamp_HL: [0.1, 0.34],
    lamp_HR: [0.1, 0.34],
    lamp_TL: [0.1, 0.34],
    lamp_TR: [0.1, 0.34],
}, Mu = {
    radiator: 240,
    fan: 90,
    intercooler: 180,
    engine: 900,
    gearbox: 720,
    battery: 90,
    airbox: 60,
    exhaust: 180,
    driveshaft: 300,
    fuel_cell: 420,
    diff_R: 420,
    lamp_HL: 60,
    lamp_HR: 60,
    lamp_TL: 45,
    lamp_TR: 45,
    steering: 360,
    arm: 240,
    strut: 240,
    rod: 150,
    shaft: 180,
    brake: 150,
    tyre: 60,
};
__ctx.wu = class {
    constructor(t, e) {
        ((this.v = t), (this.f = e), (this.rwd = t.car.diff.split === 0));
        let i = e.spec.parts || {};
        ((this.list = y_.filter((a) => i[a] && i[a].box)),
            (this.boxes = this.list.map((a) => i[a].box)),
            (this.wx0 = Float64Array.from(t.wx)),
            (this.wz0 = Float64Array.from(t.wz)));
        let n = t.car.wheelbase / 2;
        this.rack = { min: [-0.42, 0.2, n - 0.3], max: [0.42, 0.44, n - 0.02] };
        let r = (a) => new Float64Array(4).fill(a), o = t.car.gears.ratios.length;
        ((this.K = {
            on: !1,
            torque: 1,
            misfire: 0,
            run: 1,
            friction: 1,
            gear: new Uint8Array(o + 1).fill(1),
            stuck: !1,
            shift: 1,
            noDrive: !1,
            lock: 1,
            rate: 1,
            pull: 0,
            play: 0,
            rod: r(0),
            brake: r(1),
            rub: r(0),
            ks: r(1),
            cs: r(1),
            drop: r(0),
            shaft: r(0),
            prop: 0,
            lost: r(0),
            nLost: 0,
            mu: r(1),
            roll: r(1),
            flat: r(0),
            sink: r(0),
            cdA: 1,
            clF: 1,
            clR: 1,
        }),
            (this.h = {}),
            (this.raw = {}),
            (this.base = {}),
            (this.ids = [...this.list, "steering"]));
        for (let a of __ctx.yn)
            for (let l of ["arm", "strut", "rod", "shaft", "brake", "tyre"])
                this.ids.push(l + "_" + a);
        ((this.level = {}), (this.mute = !1), this.reset());
    }
    reset() {
        for (let i of this.ids)
            ((this.h[i] = 0),
                (this.level[i] = 0),
                (this.raw[i] = 0),
                (this.base[i] = 0));
        let t = this.K, e = this.v;
        ((t.on = !1),
            (t.torque =
                t.run =
                    t.friction =
                        t.shift =
                            t.lock =
                                t.rate =
                                    t.cdA =
                                        t.clF =
                                            t.clR =
                                                1),
            (t.misfire = t.pull = t.play = t.prop = t.nLost = 0),
            (t.stuck = t.noDrive = !1),
            t.gear.fill(1));
        for (let i of ["rod", "rub", "drop", "shaft", "lost", "flat"])
            t[i].fill(0);
        for (let i of ["brake", "ks", "cs", "mu", "roll"])
            t[i].fill(1);
        ((this.temp = 88),
            (this.coolant = 1),
            (this.oil = 1),
            (this.goil = 1),
            (this.fuel = 1),
            (this.fluid = 1),
            (this.gasket = 0),
            (this.bearing = 0),
            (this.dead = ""),
            (this.stallT = 0),
            (this.pushT = 0),
            (this.tries = 0),
            (this.noStart = !1),
            (this.at = this.at || [0, 0]),
            (this.shock = 0),
            (this.rng = 1364835083),
            (this.flop = this.flop || new Float64Array(4)),
            this.flop.fill(0),
            (this.shred = this.shred || new Float64Array(4)),
            this.shred.fill(0),
            (this.hot = !1),
            (this.circuit = 1),
            (this.open = 0),
            (this.wing = 0),
            (this.view = 0),
            (this.gearLost = 0),
            e.wx.set(this.wx0),
            e.wz.set(this.wz0),
            e.toe.fill(0),
            e.camb.fill(0));
    }
    rand() {
        return ((this.rng = (Math.imul(this.rng, 1103515245) + 12345) & 2147483647),
            this.rng / 2147483647);
    }
    hurt(t, e, i) {
        if (!(e > this.h[t]))
            return;
        ((this.h[t] = as(e)), (this.K.on = !0));
        let n = this.h[t] >= 0.95
            ? 3
            : this.h[t] >= 0.5
                ? 2
                : this.h[t] > 0.06
                    ? 1
                    : 0;
        n > this.level[t] && ((this.level[t] = n), i || this.say(t, n));
    }
    say(t, e) {
        if (this.mute)
            return;
        let i = this.v, n = i.pos;
        i._ev("fault", e / 3, n[0], n[1], n[2], 0, 1, 0, { id: t, level: e });
    }
    crush() {
        let { f: t, K: e, v: i, raw: n, base: r } = this;
        if (t.damaged) {
            t.measure();
            for (let o = 0; o < this.list.length; o++) {
                let a = this.list[o], l = b_[a];
                n[a] = wl(t.squeeze(this.boxes[o]), l[0], l[1]);
            }
            n.steering = wl(t.squeeze(this.rack), 0.22, 0.8);
            for (let o of t.solids) {
                let a = o.node * 3, l = t.u, h = Math.hypot(l[a], l[a + 1], l[a + 2]), c = o.name;
                c in n &&
                    ((n[c] = Math.max(n[c], o.out || o.loose
                        ? r[c] + 1
                        : c === "engine"
                            ? wl(h, 0.08, 0.42)
                            : wl(h, 0.07, 0.36))),
                        c === "engine" &&
                            ("radiator" in n &&
                                (n.radiator = Math.max(n.radiator, wl(h, 0.12, 0.3))),
                                "driveshaft" in n &&
                                    (n.driveshaft = Math.max(n.driveshaft, wl(h, 0.14, 0.34)))));
            }
            for (let o of this.list)
                this._crushed(o);
            this._crushed("steering");
            for (let o = 0; o < 4; o++) {
                let a = t.wheel[o], l = __ctx.yn[o], h = o & 1 ? -1 : 1, c = Math.hypot(a.dx, a.dy, a.dz), f = t.gone[a.first] ||
                    (c > __ctx.BODY_CONTACT_PARAMS.off.hub &&
                        c + a.crush > __ctx.BODY_CONTACT_PARAMS.off.both &&
                        a.torn > __ctx.BODY_CONTACT_PARAMS.off.torn) ||
                    (a.crush > __ctx.BODY_CONTACT_PARAMS.off.crush &&
                        (a.torn > 0.72 || (a.arm > 0.7 && a.strut > 0.6)));
                if (!e.lost[o]) {
                    if ((this.hurt("arm_" + l, Math.max(a.arm, Ki(c, 0.05, 0.45))),
                        this.hurt("strut_" + l, Math.max(a.strut, Ki(Math.abs(a.camber) + Math.abs(a.dy) * 1.5, 0.06, 0.5))),
                        this.hurt("rod_" + l, Math.max(a.rod, Ki(Math.abs(a.toe), 0.06, 0.6))),
                        this.hurt("shaft_" + l, Ki(c, 0.14, 0.34)),
                        this.hurt("brake_" + l, Ki(c, 0.15, 0.36)),
                        f)) {
                        this.lose(o);
                        continue;
                    }
                    if (((c - 0.03) * (i.punctureRate || 0) > __ctx.BODY_CONTACT_PARAMS.flatAt &&
                        this.puncture(o, this.mute),
                        c > 0.004)) {
                        ((i.wx[o] = this.wx0[o] + a.dx),
                            (i.wz[o] = this.wz0[o] + a.dz),
                            (i.toe[o] = as(a.toe, -0.6, 0.6)),
                            (i.camb[o] = as(-h * a.camber, -0.6, 0.6)),
                            (e.drop[o] = as(a.dy, -0.09, 0.12)),
                            (e.on = !0));
                        let u = o < 2 ? -a.dz : a.dz, p = Math.max(Ki(Math.max(u, a.dz * (o < 2 ? 0.7 : -0.7)), 0.07, 0.26), Ki(-h * a.dx, 0.1, 0.24), Ki(a.dy, 0.09, 0.2));
                        e.rub[o] = p;
                    }
                }
            }
            this.apply();
        }
    }
    _crushed(t) {
        let e = this.raw[t], i = this.base[t];
        e < i ? (this.base[t] = e) : e > i && this.hurt(t, e - i);
    }
    lose(t) {
        let { K: e, v: i } = this;
        if (i.settings && i.settings.damageMode === "hybrid") {
            let n = __ctx.yn[t];
            this.hurt("arm_" + n, Math.max(this.h["arm_" + n] || 0, 0.48), true);
            this.hurt("strut_" + n, Math.max(this.h["strut_" + n] || 0, 0.42), true);
            this.say("steering", 1);
            this.apply();
            return;
        }
        if (e.lost[t])
            return;
        ((e.lost[t] = 1), e.nLost++, (e.shaft[t] = 1), (e.brake[t] = 0));
        let n = __ctx.yn[t];
        for (let r of ["arm", "strut", "rod", "shaft", "brake", "tyre"])
            this.hurt(r + "_" + n, 1, !0);
        (i.lostWheel(t, this.mute), this.apply());
    }
    puncture(t, e) {
        let i = this.v;
        if (i.settings && i.settings.damageMode === "hybrid") {
            let r = __ctx.yn[t];
            if (!i.punct[t] && !this.K.lost[t]) {
                this.hurt("tyre_" + r, 0.45, true);
                i._ev("puncture", 0.75, i.wheels[t].px, i.wheels[t].py, i.wheels[t].pz, 0, 1, 0, { wheel: t, hybrid: 1 });
                this.apply();
            }
            return;
        }
        i.punct[t] ||
            this.K.lost[t] ||
            ((i.punct[t] = 1),
                (i.wheels[t].punctured = !0),
                this.hurt("tyre_" + __ctx.yn[t], 0.6, !0),
                e ||
                    i._ev("puncture", 1, i.wheels[t].px, i.wheels[t].py, i.wheels[t].pz, 0, 1, 0, { wheel: t }));
    }
    apply() {
        let { K: t, h: e, v: i } = this;
        if (!t.on)
            return;
        let n = Ki(this.temp, 112, 165), r = this.bearing;
        ((t.torque =
            (1 - 0.45 * e.engine) *
                (1 - 0.55 * n) *
                (1 - 0.35 * this.gasket) *
                (1 - 0.3 * r) *
                (1 - 0.3 * (e.airbox || 0)) *
                (1 - 0.42 * (e.intercooler || 0)) *
                (1 - 0.1 * (e.exhaust || 0)) *
                (this.fuel < 0.06 ? this.fuel / 0.06 : 1)),
            (t.misfire = as(Ki(e.engine, 0.35, 1) * 0.5 +
                this.gasket * 0.35 +
                Ki(e.battery || 0, 0.5, 1) * 0.3 +
                (this.fuel < 0.1 ? 0.3 : 0))),
            (t.friction = 1 + 3 * r),
            this.dead ||
                (e.engine >= 0.92
                    ? this.die("smashed")
                    : this.bearing >= 1
                        ? this.die("seized")
                        : this.fuel <= 0 && this.die("fuel")));
        let o = e.gearbox || 0, a = t.gear.length - 1, l = Math.floor(Ki(o, 0.22, 0.86) * 3.99);
        for (; this.gearLost < l;) {
            let f = 1 + (Math.floor(this.rand() * a) % a);
            t.gear[f] &&
                ((t.gear[f] = 0),
                    this.gearLost++,
                    this.mute ||
                        i._ev("fault", 0.6, i.pos[0], i.pos[1], i.pos[2], 0, 1, 0, {
                            id: "gear",
                            level: 2,
                            gear: f,
                        }));
        }
        ((t.shift = 1 + 3.5 * o),
            (t.stuck = o > 0.8),
            (t.noDrive = o >= 0.97),
            (t.prop =
                (e.driveshaft || 0) > 0.8 || (e.diff_R || 0) > 0.9 ? 1 : 0));
        let h = e.steering;
        ((t.lock = 1 - 0.55 * h),
            (t.rate = 1 - 0.6 * h),
            (t.play = h > 0.15 ? 0.05 * h : 0),
            (t.pull =
                h > 0.1 ? (i.toe[0] + i.toe[1] >= 0 ? -1 : 1) * 0.06 * h : 0));
        let c = 1;
        for (let f = 0; f < 4; f++) {
            let u = __ctx.yn[f];
            (e["brake_" + u] > 0.7 && ((t.brake[f] = 0), (c = Math.min(c, 0.75))),
                (t.rod[f] = f < 2 && e["rod_" + u] > 0.85 ? 1 : 0),
                (e["shaft_" + u] > 0.85 || t.lost[f]) && (t.shaft[f] = 1));
            let p = e["strut_" + u];
            ((t.ks[f] = 1 - 0.7 * Ki(p, 0.45, 1)),
                (t.cs[f] = 1 - 0.85 * Ki(p, 0.12, 0.8)));
        }
        if (i.settings && i.settings.damageMode === "hybrid") {
            if (this.dead)
                this.dead = "";
            t.run = 1;
            t.torque = Math.max(0.78, Math.min(1.05, t.torque));
            t.misfire = Math.min(0.03, t.misfire);
            t.friction = Math.min(1.3, t.friction);
            t.noDrive = false;
            t.stuck = false;
            t.prop = 0;
            t.shift = Math.min(1.7, t.shift);
            t.gear.fill(1);
            this.gearLost = 0;
            t.lock = Math.max(0.88, t.lock);
            t.rate = Math.max(0.88, t.rate);
            t.play = Math.min(t.play, 0.012);
            t.pull *= 0.3;
            t.lock = Math.min(1, t.lock);
            for (let f = 0; f < 4; f++) {
                t.brake[f] = Math.max(0.72, t.brake[f]);
                t.rod[f] = 0;
                t.shaft[f] = 0;
                t.ks[f] = Math.max(0.72, t.ks[f]);
                t.cs[f] = Math.max(0.72, t.cs[f]);
            }
            c = Math.max(c, 0.85);
            this.fluid = Math.max(this.fluid, 0.9);
            this.noStart = false;
        }
        ((this.circuit = c), this.sync());
    }
    get jam() {
        return this.dead === "seized" || this.dead === "smashed";
    }
    die(t) {
        if (this.v.settings && this.v.settings.damageMode === "hybrid") {
            this.say("engine", 1);
            return;
        }
        this.dead ||
            ((this.dead = t),
                (this.K.run = 0),
                this.mute ||
                    this.v._ev("fault", 1, this.v.pos[0], this.v.pos[1], this.v.pos[2], 0, 1, 0, { id: "engine_dead", level: 3, why: t }));
    }
    sync() {
        let { K: t, h: e, v: i, f: n } = this, r = i.damage, o = n.zoneCrush;
        ((r.body = as((o[0] + o[1]) / 1.1 +
            (o[2] + o[3]) / 0.5 +
            o[4] / 0.2 +
            this.open * 0.1 +
            this.wing * 0.1)),
            (r.engine = this.dead
                ? 1
                : as(1 - t.torque + t.misfire * 0.3, 0, 0.98)),
            (r.gearbox = as(e.gearbox || 0)));
        let a = 0, l = 0, h = 0;
        for (let c = 0; c < 4; c++) {
            let f = __ctx.yn[c];
            ((a = Math.max(a, e["arm_" + f], e["strut_" + f], e["rod_" + f])),
                (i.wheels[c].bent = Math.abs(i.toe[c])));
        }
        ((r.suspension = a),
            (r.steering = Math.max(e.steering, t.rod[0], t.rod[1])));
        for (let c of Yc)
            c in e && (h++, (l += e[c]));
        r.lights = h ? l / h : Ki(o[0], 0.1, 0.5);
    }
    update(t) {
        let { K: e, h: i, v: n } = this;
        if (!e.on)
            return;
        let r = n.speed, o = Math.max(0, n.Te), a = o * n.we, l = i.radiator || 0;
        l > 0.05 &&
            this.coolant > 0 &&
            (this.coolant = Math.max(0, this.coolant -
                t * (0.0012 + 0.075 * l * l * l) * Ki(this.temp, 55, 90) -
                t * 0.004 * l));
        let h = (0.22 + 0.78 * Ki(r, 2, 26)) *
            (1 - 0.55 * Ki(this.f.zoneCrush[0], 0.2, 0.9)) +
            (i.fan > 0.6 ? 0 : 0.22 * (1 - Ki(r, 4, 14))), c = Ki(this.temp, 82, 92), f = this.coolant * (1 - 0.55 * l) * h * c, u = e.run ? 1 : 0;
        if (((this.temp +=
            (t *
                (u * (6500 + 0.44 * a) - (150 + 1750 * f) * (this.temp - 20))) /
                (92e3 + 3e4 * this.coolant)),
            this.temp > 128 && u)) {
            let d = this.gasket;
            ((this.gasket = as(this.gasket + (t * (this.temp - 128)) / 900)),
                d < 0.15 && this.gasket >= 0.15 && this.say("gasket", 2));
        }
        this.temp > 118 && !this.hot
            ? ((this.hot = !0), this.say("overheat", 2))
            : this.temp < 104 && (this.hot = !1);
        let p = i.engine;
        p > 0.25 &&
            this.oil > 0 &&
            (this.oil = Math.max(0, this.oil - t * 0.012 * (p - 0.2) * (0.3 + n.we / 600)));
        let g = Ki(0.35 - this.oil, 0, 0.3);
        if (u && (g > 0 || this.temp > 140 || p > 0.55)) {
            let d = this.bearing;
            ((this.bearing = as(this.bearing +
                t *
                    (n.we / 600) *
                    (0.3 + o / 300) *
                    (g * 0.022 +
                        Math.max(0, this.temp - 140) * 6e-4 +
                        Math.max(0, p - 0.55) * 0.012))),
                d < 0.3 && this.bearing >= 0.3 && this.say("knock", 2));
        }
        if ((i.fuel_cell || 0) > 0.3 && this.fuel > 0) {
            let d = this.fuel;
            ((this.fuel = Math.max(0, this.fuel - t * 0.012 * (i.fuel_cell - 0.25))),
                d > 0.1 && this.fuel <= 0.1 && this.say("fuel", 2));
        }
        let m = i.gearbox || 0;
        (m > 0.3 &&
            m < 0.95 &&
            ((this.goil = Math.max(0, this.goil - t * 0.009 * m)),
                this.goil < 0.5 &&
                    this.hurt("gearbox", m +
                        t *
                            (0.5 - this.goil) *
                            0.012 *
                            (0.3 + Math.abs(n.lamC / 0.002) / 400))),
            this.circuit < 1 &&
                this.fluid > 0.45 &&
                (this.fluid = Math.max(0.45, this.fluid - t * 0.02 * (0.2 + 3 * n.brake))));
        for (let d = 0; d < 4; d++) {
            let v = __ctx.yn[d], x = n.wheels[d];
            if (e.lost[d])
                continue;
            if ((n.punct[d] || (e.flat[d] = e.sink[d] = 0),
                e.rub[d] > 0.02 &&
                    !n.punct[d] &&
                    Math.abs(n.om[d]) > 4 &&
                    ((i["tyre_" + v] = as(i["tyre_" + v] +
                        t * e.rub[d] * e.rub[d] * Math.abs(n.om[d]) * __ctx.BODY_CONTACT_PARAMS.chafe)),
                        i["tyre_" + v] > 0.55 && this.puncture(d)),
                n.punct[d])) {
                ((this.shred[d] = as(this.shred[d] +
                    t * Math.abs(n.om[d]) * (1 + x.slide * 0.1) * 42e-5)),
                    (e.flat[d] = 1));
                let y = Ki(this.shred[d], 0.4, 1);
                ((e.mu[d] = 1 - 0.28 * y),
                    (e.roll[d] = 1 + 2 * y),
                    (e.sink[d] = 0.045 * y),
                    (i["tyre_" + v] = Math.max(i["tyre_" + v], 0.6 + 0.4 * this.shred[d])),
                    y >= 1 &&
                        this.level["tyre_" + v] < 3 &&
                        ((this.level["tyre_" + v] = 3), this.say("tyre_" + v, 3)));
            }
            let b = i["strut_" + v];
            if ((b > 0.15 &&
                b < 0.6 &&
                (i["strut_" + v] = Math.min(0.6, b + t * 0.003 * (1 + Math.abs(n.cd[d]) * 2))),
                e.rod[d])) {
                let y = Math.atan2(n.vL + n.wY * n.wz[d], Math.max(1.5, Math.abs(n.vF))), w = as(y + 0.16 * Math.sin(n.spin[d] * 0.5) * Ki(r, 2, 8), -0.62, 0.62);
                this.flop[d] += (w - this.flop[d]) * Math.min(1, t * 9);
            }
        }
        (this.stallT > 0 &&
            ((this.stallT -= t),
                this.stallT <= 0 &&
                    (this.dead
                        ? (this.stallT = 0)
                        : (i.battery || 0) < 0.85 || Math.abs(n.vF) > __ctx.BODY_CONTACT_PARAMS.push.speed
                            ? this.caught()
                            : ((this.stallT = 2.5),
                                n._ev("start", 0.3, n.pos[0], n.pos[1], n.pos[2], 0, 1, 0, {
                                    fail: !0,
                                }),
                                ++this.tries === 2 &&
                                    !e.nLost &&
                                    ((this.pushT = __ctx.BODY_CONTACT_PARAMS.push.time),
                                        (this.noStart = !1),
                                        n._ev("push", 1, n.pos[0], n.pos[1], n.pos[2], 0, 1, 0, {}))))),
            this.pushT > 0
                ? this.push(t)
                : this.noStart &&
                    this.stallT > 0 &&
                    Math.hypot(n.pos[0] - this.at[0], n.pos[2] - this.at[1]) > 3 &&
                    ((this.noStart = !1), (this.tries = 0)),
            n.tick & 15 || this.apply());
    }
    caught() {
        let { K: t, v: e } = this;
        ((t.run = 1),
            (e.we = Math.max(e.we, 95)),
            (this.stallT = this.pushT = this.tries = 0),
            (this.noStart = !1),
            e._ev("start", 1, e.pos[0], e.pos[1], e.pos[2], 0, 1, 0, {}));
    }
    push(t) {
        let e = this.v, i = e.q, n = __ctx.BODY_CONTACT_PARAMS.push;
        if (this.stallT <= 0 || this.dead) {
            this.pushT = 0;
            return;
        }
        if (e.brake > 0.3)
            return;
        if (((this.pushT -= t), Math.abs(e.vF) > n.speed)) {
            this.caught();
            return;
        }
        if (this.pushT <= 0) {
            ((this.pushT = 0),
                (this.noStart = !0),
                (this.at[0] = e.pos[0]),
                (this.at[1] = e.pos[2]));
            return;
        }
        if (1 - 2 * (i[0] * i[0] + i[2] * i[2]) < 0.7)
            return;
        let r = 2 * (i[1] * i[2] - i[3] * i[0]), o = Math.abs(e.vF) > 0.4 ? e.vF < 0 : e.engine.gear < 0 || r > 0.03, a = (((o ? -1 : 1) * n.force) / e.M) * t;
        ((e.v[0] += 2 * (i[0] * i[2] + i[3] * i[1]) * a),
            (e.v[1] += r * a),
            (e.v[2] += (1 - 2 * (i[0] * i[0] + i[1] * i[1])) * a));
    }
    knock(t) {
        this.dead ||
            this.stallT > 0 ||
            t < __ctx.BODY_CONTACT_PARAMS.stallAt ||
            ((this.K.on = !0),
                (this.K.run = 0),
                (this.stallT = 1.4 + this.rand() * 1.2));
    }
    repair(t) {
        let e = this.K, i = this.v;
        if (!t) {
            this.reset();
            return;
        }
        for (let n of t) {
            if (!(n in this.h))
                continue;
            ((this.h[n] = 0),
                (this.level[n] = 0),
                n in this.raw &&
                    !/_(FL|FR|RL|RR)$/.test(n) &&
                    (this.base[n] = this.f.damaged ? 1 / 0 : 0),
                n === "engine" &&
                    ((this.oil = 1),
                        (this.bearing = 0),
                        (this.gasket = 0),
                        (this.dead = ""),
                        (e.run = 1),
                        (this.stallT = 0)),
                n === "radiator" && ((this.coolant = 1), (this.temp = 88)),
                n === "fuel_cell" &&
                    ((this.fuel = 1),
                        this.dead === "fuel" && ((this.dead = ""), (e.run = 1))),
                n === "gearbox" &&
                    ((this.goil = 1),
                        (this.gearLost = 0),
                        e.gear.fill(1),
                        (e.stuck = e.noDrive = !1)));
            let r = /^(arm|strut|rod|shaft|brake|tyre)_(..)$/.exec(n);
            if (r) {
                let o = __ctx.yn.indexOf(r[2]);
                (r[1] === "arm" &&
                    ((i.wx[o] = this.wx0[o]),
                        (i.wz[o] = this.wz0[o]),
                        (i.camb[o] = 0),
                        (i.toe[o] = 0),
                        (e.rub[o] = 0),
                        (e.drop[o] = 0),
                        e.lost[o] && ((e.lost[o] = 0), e.nLost--)),
                    r[1] === "rod" && ((e.rod[o] = 0), (this.flop[o] = 0)),
                    r[1] === "shaft" && (e.shaft[o] = 0),
                    r[1] === "brake" && ((e.brake[o] = 1), (this.fluid = 1)),
                    r[1] === "tyre" &&
                        ((this.shred[o] = 0),
                            (e.mu[o] = e.roll[o] = 1),
                            (e.flat[o] = e.sink[o] = 0),
                            (i.punct[o] = 0),
                            (i.wheels[o].punctured = !1)));
            }
        }
        !this.ids.some((n) => this.h[n] > 0) && !this.f.damaged
            ? this.reset()
            : this.apply();
    }
    save() {
        let t = {
            h: {},
            flat: Array.from(this.v.punct),
            lost: Array.from(this.K.lost),
            gear: Array.from(this.K.gear),
            rub: Array.from(this.K.rub),
            shred: Array.from(this.shred),
        };
        for (let e of this.ids)
            (this.h[e] > 0 && (t.h[e] = Math.round(this.h[e] * 1e3) / 1e3),
                this.base[e] > 0 &&
                    this.base[e] < 99 &&
                    ((t.base ||= {})[e] = Math.ceil(this.base[e] * 1e3 + 5) / 1e3));
        for (let e of [
            "temp",
            "coolant",
            "oil",
            "goil",
            "fuel",
            "fluid",
            "gasket",
            "bearing",
            "dead",
            "open",
            "wing",
            "view",
            "gearLost",
        ])
            t[e] =
                typeof this[e] == "number"
                    ? Math.round(this[e] * 1e3) / 1e3
                    : this[e];
        return t;
    }
    load(t) {
        ((this.mute = !0), this._load(t), (this.mute = !1));
    }
    _load(t) {
        this.reset();
        let e = this.K;
        if (t) {
            for (let i of this.ids)
                t.h[i] > 0 &&
                    ((this.h[i] = t.h[i]),
                        (this.level[i] = t.h[i] >= 0.95 ? 3 : t.h[i] >= 0.5 ? 2 : 1),
                        (e.on = !0));
            if (t.base)
                for (let i in t.base)
                    i in this.base && (this.base[i] = t.base[i]);
            for (let i of [
                "temp",
                "coolant",
                "oil",
                "goil",
                "fuel",
                "fluid",
                "gasket",
                "bearing",
                "dead",
                "open",
                "wing",
                "view",
                "gearLost",
            ])
                i in t && (this[i] = t[i]);
            (this.dead && (e.run = 0),
                (this.temp = Math.min(this.temp, 95)),
                t.flat.forEach((i, n) => {
                    i && this.puncture(n, !0);
                }),
                e.gear.set(t.gear),
                e.rub.set(t.rub),
                this.shred.set(t.shred),
                t.lost.forEach((i, n) => {
                    i && this.lose(n);
                }),
                this.f.damaged && this.crush(),
                this.apply());
        }
    }
};
var R0 = (s, t = 0, e = 1) => (s < t ? t : s > e ? e : s), a2 = ["arm", "strut", "rod", "shaft", "brake", "tyre"], r2 = 720, w_ = 0.5, Kc = {
    radiator: ["radiator", "fan"],
    intercooler: ["intercooler"],
    engine: ["engine"],
    gearbox: ["gearbox"],
    driveline: ["driveshaft", "diff_R"],
    fuel_cell: ["fuel_cell"],
    battery: ["battery"],
    airbox: ["airbox"],
    exhaust: ["exhaust"],
    steering: ["steering"],
}, Tu = {
    front: {
        zone: 0,
        crush: 0.5,
        work: 480,
        parts: {
            bumper_F: 60,
            bonnet: 60,
            fender_FL: 75,
            fender_FR: 75,
            splitter: 30,
            mudflap_FL: 10,
            mudflap_FR: 10,
        },
    },
    rear: {
        zone: 1,
        crush: 0.5,
        work: 420,
        parts: {
            bumper_R: 60,
            boot: 60,
            wing_R: 45,
            quarter_L: 90,
            quarter_R: 90,
            mudflap_RL: 10,
            mudflap_RR: 10,
        },
    },
    side_L: {
        zone: 2,
        crush: 0.22,
        work: 300,
        parts: { door_L: 60, door_RL: 60, mirror_L: 10 },
    },
    side_R: {
        zone: 3,
        crush: 0.22,
        work: 300,
        parts: { door_R: 60, door_RR: 60, mirror_R: 10 },
    },
    roof: { zone: 4, crush: 0.16, work: 360, parts: {} },
    glass: {
        zone: -1,
        crush: 1,
        work: 0,
        parts: {
            glass_windscreen: 120,
            glass_rear: 45,
            glass_door_L: 30,
            glass_door_R: 30,
            glass_door_RL: 30,
            glass_door_RR: 30,
            glass_quarter_L: 20,
            glass_quarter_R: 20,
        },
    },
}, M_ = 0.02, S_ = { lights: ["lamp_pod"] };
function k0(s) {
    if (Kc[s])
        return Kc[s].slice();
    if (s === "lights")
        return [...Yc, ...S_.lights];
    if (s.startsWith("corner_")) {
        let t = s.slice(7);
        return [...a2.map((e) => e + "_" + t), "wheel_" + t];
    }
    return Tu[s] ? [s, ...Object.keys(Tu[s].parts)] : [];
}
var Su = (s, t) => (Mu[s] || 0) * (0.15 + 0.85 * t);
function l2(s, t = []) {
    if (!s || s.v !== 1)
        return [];
    let e = s.faults || {}, i = e.h || {}, n = s.zones || [], r = s.parts || {}, o = [], a = new Set(t || []), l = (c) => R0(+i[c] || 0), h = (c, f, u, p) => {
        f > 0.02 &&
            !a.has(c) &&
            o.push({
                id: c,
                k: R0(f),
                work: Math.round(Math.max(30, u)),
                ids: p,
            });
    };
    for (let c in Kc) {
        let f = 0, u = 0;
        for (let p of Kc[c])
            l(p) > 0.02 &&
                ((f = Math.max(f, p === "fan" ? l(p) * 0.5 : l(p))),
                    (u += Su(p, l(p))));
        if (c === "engine") {
            let p = Math.max(e.dead === "smashed" || e.dead === "seized" ? 1 : 0, +e.bearing || 0, (+e.gasket || 0) * 0.9);
            p > f && ((f = p), (u = Su("engine", p)));
        }
        (c === "fuel_cell" &&
            e.dead === "fuel" &&
            ((f = 1), (u = Math.max(u, Su("fuel_cell", 0.3)))),
            h(c, f, u, Kc[c].slice()));
    }
    __ctx.yn.forEach((c, f) => {
        let u = 0, p = 0, g = e.lost && e.lost[f], m = e.flat && e.flat[f];
        for (let d of a2) {
            let v = d === "tyre" ? Math.max(l("tyre_" + c), m ? 0.6 : 0) : l(d + "_" + c);
            v <= 0.04 ||
                ((u = Math.max(u, d === "tyre" ? v * 0.7 : v)),
                    (p += d === "tyre" ? Mu.tyre : Su(d, v)));
        }
        (g && ((u = 1), (p = r2)),
            h("corner_" + c, u, Math.min(r2, p), k0("corner_" + c)));
    });
    {
        let c = 0, f = 0;
        for (let u of Yc)
            if (Math.max(l(u), r[u] ? 1 : 0) > 0.04) {
                let p = r[u] ? 1 : l(u);
                ((c = Math.max(c, p)), (f += Mu[u] * (0.5 + 0.5 * p)));
            }
        (r.lamp_pod && ((c = 1), (f += 45)), h("lights", c, f, k0("lights")));
    }
    for (let c in Tu) {
        let f = Tu[c], u = f.zone < 0 ? 0 : +n[f.zone] || 0, p = 0, g = 0;
        for (let d in f.parts)
            if (r[d]) {
                let v = r[d] === 1 ? w_ : 1;
                ((g += f.parts[d] * v), (p += f.parts[d] * v));
            }
        (c === "front" &&
            !r.bonnet &&
            (e.view > 0.1 || e.open > 0.1) &&
            ((p += 45), (g += 45)),
            c === "rear" && !r.wing_R && e.wing > 0.1 && ((p += 45), (g += 45)));
        let m = u > M_ ? R0(u / f.crush) : 0;
        h(c, Math.max(m, Math.min(0.9, p / 150)), g + (m ? f.work * (0.12 + 0.88 * m) : 0), k0(c));
    }
    return o;
}
__ctx.l2 = l2;
var o2 = {}, __ = __ctx.yn.map((s) => "shaft_" + s), _u = __ctx.yn.map((s) => "corner_" + s), Eu = (s, t, e) => !!t[e] || s[__[e]] > 0.85;
function Au(s, t, e = []) {
    e.length = 0;
    let i = s.h || o2, n = s.lost || o2;
    (s.dead
        ? e.push(s.dead === "fuel" ? "fuel_cell" : "engine")
        : i.engine >= 0.92 && e.push("engine"),
        i.gearbox >= 0.97 && e.push("gearbox"),
        s.noStart && e.push("battery"));
    let r = i.driveshaft > 0.8 || i.diff_R > 0.9, o = Eu(i, n, 2), a = Eu(i, n, 3);
    if (((t || (Eu(i, n, 0) && Eu(i, n, 1))) &&
        (r || (o && a)) &&
        (r && e.push("driveline"), o && a && e.push(_u[2], _u[3])),
        !!n[0] + !!n[1] + !!n[2] + !!n[3] > 1))
        for (let l = 0; l < 4; l++)
            n[l] && !e.includes(_u[l]) && e.push(_u[l]);
    return e;
}
__ctx.Au = Au;
}
