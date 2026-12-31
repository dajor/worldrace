// @ts-nocheck
export function init(__ctx: any): void {
__ctx.TYRE_COMPOUNDS = {
    gravelSoft: {
        id: "gravelSoft",
        name: "Gravel, soft",
        course: "forest",
        about: "Most grip on damp or cool gravel. Wears quickly and punctures more easily.",
        grip: [1.05, 1.03, 1.02, 0.9, 0.72, 0.95, 0.9, 1.03],
        wear: 1.5,
        puncture: 1.4,
    },
    gravelMedium: {
        id: "gravelMedium",
        name: "Gravel, medium",
        course: "forest",
        about: "Good everywhere, best nowhere.",
        grip: [1, 1, 1, 0.86, 0.7, 0.92, 0.94, 1],
        wear: 1,
        puncture: 1,
    },
    gravelHard: {
        id: "gravelHard",
        name: "Gravel, hard",
        course: "forest",
        about: "Lasts, and shrugs off rocks. Slides more until it is warm.",
        grip: [0.97, 0.96, 0.97, 0.8, 0.66, 0.88, 0.97, 0.95],
        wear: 0.6,
        puncture: 0.55,
    },
    snowStud: {
        id: "snowStud",
        name: "Snow, long studs",
        course: "snow",
        about: "Most grip on hard snow and ice. Moves around on bare road.",
        grip: [0.88, 0.9, 0.96, 1.65, 2.3, 1.12, 0.78, 0.9],
        wear: 1.1,
        puncture: 1,
    },
    snowShort: {
        id: "snowShort",
        name: "Snow, short studs",
        course: "snow",
        about: "Nearly as good on hard snow and better on swept road, weaker on ice. Lasts longer.",
        grip: [0.93, 0.94, 0.96, 1.57, 1.85, 1.06, 0.88, 0.92],
        wear: 0.9,
        puncture: 1,
    },
    snowSoft: {
        id: "snowSoft",
        name: "Snow, no studs",
        course: "snow",
        about: "For fresh, deep snow. Slides more on hard snow, and ice will catch you out.",
        grip: [0.94, 0.96, 0.98, 1.36, 0.95, 1.25, 0.95, 0.94],
        wear: 1,
        puncture: 1.1,
    },
    tarmacSoft: {
        id: "tarmacSoft",
        name: "Tarmac, soft",
        course: "tarmac",
        about: "Grippiest on warm dry asphalt. Strong turn-in and braking, wears faster.",
        grip: [0.9, 0.82, 0.94, 0.65, 0.48, 0.62, 1.09, 0.88],
        wear: 1.3,
        puncture: 0.7,
    },
    tarmacMedium: {
        id: "tarmacMedium",
        name: "Tarmac, medium",
        course: "tarmac",
        about: "Balanced asphalt tyre for mountain passes and coastal roads.",
        grip: [0.91, 0.83, 0.95, 0.67, 0.5, 0.64, 1.04, 0.9],
        wear: 0.85,
        puncture: 0.55,
    },
    tarmacHard: {
        id: "tarmacHard",
        name: "Tarmac, hard",
        course: "tarmac",
        about: "Durable hard compound that survives rough shoulders and kerbs.",
        grip: [0.88, 0.8, 0.92, 0.62, 0.46, 0.6, 0.99, 0.88],
        wear: 0.55,
        puncture: 0.4,
    },
};
var tyreCourseGroup = (s) => s === "snow" ? "snow" : (s === "bavaria" || s === "srilanka") ? "tarmac" : "forest";
var Zr = (s) => Object.values(__ctx.TYRE_COMPOUNDS).filter((t) => t.course === tyreCourseGroup(s));
__ctx.defaultTyreForCondition = (s, t) => s === "snow" ? "snowStud" : tyreCourseGroup(s) === "tarmac" ? (t === "mist" ? "tarmacSoft" : "tarmacMedium") : t === "mist" ? "gravelSoft" : "gravelMedium";
__ctx.Ao = (s, t, e) => s[t] || __ctx.defaultTyreForCondition(t, e);
__ctx.Jc = (s, t) => {
    s[__ctx.TYRE_COMPOUNDS[t].course] = t;
};
var C0 = (s, t) => (s ? (s > 0 ? "+" : "−") + Math.abs(s) + t : "Standard"), ku = [
    {
        id: "ride",
        name: "Ride height",
        min: -4,
        max: 4,
        step: 1,
        def: 0,
        low: "Low",
        high: "High",
        about: "High clears ruts and rocks. Low leans less in corners but hits the ground over crests.",
        show: (s) => C0(s * 5, " mm"),
    },
    {
        id: "gearing",
        name: "Gearing",
        min: -4,
        max: 4,
        step: 1,
        def: 0,
        low: "Short",
        high: "Long",
        about: "Short pulls harder out of corners. Long gives more top speed on fast roads.",
        show: (s) => C0(s * 2, " %"),
    },
    {
        id: "diff",
        name: "Differential lock",
        min: -4,
        max: 4,
        step: 1,
        def: 0,
        low: "Free",
        high: "Locked",
        about: "More lock drives out of loose corners but pushes wide on the way in. Less turns in easily and spins a wheel.",
        show: (s) => C0(s * 20, " %"),
    },
    {
        id: "brake",
        name: "Brake balance",
        min: -4,
        max: 4,
        step: 1,
        def: 0,
        low: "Rear",
        high: "Front",
        about: "Rearwards helps the car rotate when you brake into a corner. Forwards is steadier in a straight line.",
        show: (s) => s
            ? Math.abs(s * 1.5) + " % to the " + (s > 0 ? "front" : "rear")
            : "Standard",
    },
];
__ctx.Qc = () => Object.fromEntries(ku.map((s) => [s.id, s.def]));
function d2(s = {}) {
    let t = { ...__ctx.Qc(), ...s };
    return {
        rideHeight: t.ride * 0.005,
        finalDrive: 1 - t.gearing * 0.02,
        diffLock: 0.5 + t.diff * 0.125,
        brakeFront: 0.62 + t.brake * 0.015,
    };
}
__ctx.d2 = d2;
var C_ = (s) => {
    let t = s.stats;
    return s.specs || !t
        ? s
        : {
            id: s.id,
            name: s.name,
            about: t.blurb,
            level: t.bars && t.bars.difficulty,
            specs: [
                ["Class", s.year],
                ["Engine", t.engine],
                ["Power", t.power],
                ["Torque", t.torque],
                ["Weight", t.weight],
                [
                    "Drive",
                    {
                        "4WD": "All four wheels",
                        RWD: "Rear wheels",
                        FWD: "Front wheels",
                    }[t.drive] || t.drive,
                ],
                ["Gearbox", t.gearbox],
            ],
        };
}, I_ = (s) => {
    let t = Math.max(1, Math.round(s * 5));
    return `<span style="display:inline-flex;gap:6px;padding:0;border:0;vertical-align:-2px">${Array.from({ length: 5 }, (e, i) => `<i style="display:block;width:26px;height:20px;border:3px solid var(--ink);border-radius:3px${i < t ? ";background:var(--ink)" : ""}"></i>`).join("")}</span>`;
}, m2 = (s) => {
    let t = __ctx.CAR_SPECS.find((i) => i.id === s), e = t && t.stats;
    return e
        ? `${{ "4WD": "All-wheel drive", RWD: "Rear-wheel drive", FWD: "Front-wheel drive" }[e.drive] || e.drive}, ${e.power}, ${e.weight}`
        : "";
}, g2 = Object.keys(__ctx.CAR_NAMES), vr = (s, t, e) => s[(Math.max(0, s.indexOf(t)) + e + s.length) % s.length], mi = {};
mi.title = {
    cls: "title",
    hasFocus: !1,
    render: () => `<div class="rp"><div class="frame"></div><div class="tul">${__ctx.p0.flick}</div><div class="name"><div class="wide l1">WORLD</div><div class="wide l2">RACE</div><div class="l3"><span>Kaarnajoki</span><span>Col de Sarvaz</span></div></div></div>
    <div class="press" data-hint="ok">${__ctx.Ti("Enter", "A", "Start")}</div>`,
    ok: (s, t) => t.emit("start"),
};
mi.menu = {
    render: (s) => {
        let t = s.weekend;
        return `<div class="sheet" style="--w:830"><div class="logo"><div class="wide">WORLD RACE</div></div><div class="rbh"><span>No.</span><span>Direction</span><span>Information</span></div>
      <div class="fill" data-wrap>${[
            [
                "weekend",
                "Rally weekend",
                t
                    ? `Continue at ${t.label}, ${t.title}${t.pos ? `. You are ${__ctx.pr(t.pos)}` : ""}`
                    : "Six stages, both courses, service in between",
            ],
            [
                "single",
                "Single stage",
                "One run, your choice of course and conditions",
            ],
            ["garage", "Garage", `${__ctx.CAR_NAMES[s.car] || ""} is ready`],
            ["settings", "Settings", "Driving, co-driver, picture, sound"],
            ["controls", "Controls", "Keyboard and gamepad"],
        ]
            .map(([i, n, r], o) => `<div class="rb nav" data-id="${i}"><div class="n">${o + 1}</div><div class="t">${__ctx.p0[i]}</div><div class="i"><h1>${n}</h1><div class="soft">${__ctx.Ce(r)}</div></div></div>`)
            .join("")}</div>
      ${__ctx.En(__ctx.ai.move(), __ctx.ai.ok(), __ctx.ai.hide())}</div>`;
    },
    act: (s, t, e) => e.emit("open", { to: s === "single" ? "select" : s }),
    back: (s, t) => t.emit("open", { to: "title" }),
};
mi.garage = {
    render: (s) => {
        let t = C_(s.cars.find((r) => r.id === s.car) || s.cars[0]), e = s.liveries || [], i = e.find((r) => r.id === s.livery) || e[0], n = i && i.colours
            ? `<span class="sw">${i.colours.map((r) => `<i style="background:${__ctx.Ce(r)}"></i>`).join("")}</span>`
            : "";
        return `<div class="sheet" style="--w:640">${__ctx.js("Garage")}<div class="carname"><div class="wide">${__ctx.Ce(t.name)}</div><p>${__ctx.Ce(t.about || "")}</p></div>
      <div class="form"><div class="kv">${(t.specs || []).map(([r, o]) => `<div><span class="soft">${__ctx.Ce(r)}</span><b>${__ctx.Ce(o)}</b></div>`).join("")}${t.level ? `<div><span class="soft">Difficulty</span><b>${I_(t.level)}</b></div>` : ""}</div></div>
      ${i ? __ctx.vs("livery", "Livery", `${__ctx.Ce(i.name)}`, { first: !0 }).replace('<span class="lab">Livery</span>', `<span class="lab">Livery</span>${n}`) : ""}
      ${__ctx.vs("num", "Start number", __ctx.Gc(s.num))}
      ${__ctx.En(__ctx.ai.tabs("Car"), __ctx.ai.adjust(), __ctx.ai.back())}</div>
      <div class="pick">${s.cars.map((r, o) => `<div class="nav ${r.id === t.id ? "sel" : ""}" data-id="car:${r.id}"><span class="cond">${o + 1}</span>${__ctx.Ce(r.name)}</div>`).join("")}</div>`;
    },
    act: (s, t, e) => {
        s.startsWith("car:")
            ? Vn(t, e, "car", s.slice(4))
            : mi.garage.adjust(s, 1, t, e);
    },
    adjust: (s, t, e, i) => {
        if (s === "livery") {
            let n = e.liveries.map((r) => r.id);
            Vn(e, i, "livery", vr(n, e.livery, t));
        }
        else
            s === "num" &&
                (i.ui.setSetting("num", __ctx.w0(__ctx.mr[4].rows[1], i.settings, t)),
                    (e.num = i.settings.num),
                    i.refresh());
    },
    tab: (s, t, e) => Vn(t, e, "car", vr(t.cars.map((i) => i.id), t.car, s)),
    back: (s, t) => t.emit("back"),
};
function Vn(s, t, e, i) {
    ((s[e] = i),
        t.emit("change", { screen: t.name, field: e, value: i, data: s }),
        t.refresh());
}
mi.select = {
    render: (s, t) => {
        let e = __ctx.COURSES[s.course], i = s.maps && s.maps[L0(s)], n = __ctx.os.find((l) => l.id === s.level) || __ctx.os[1], r = __ctx.As(s), o = s.record && s.record(r, s.car), a = i
            ? [e.surface, __ctx.da(i.length), `${i.up} m up`, `${i.down} m down`]
            : [e.surface];
        return `<div class="mapbox" style="background:${s.course === "snow" ? "#eaeff1" : s.course === "srilanka" ? "#d5ebe8" : s.course === "bavaria" ? "#e1ecd8" : "#dfe6d2"}" data-slot="map"></div>
      <div class="cart"><div class="nm"><div class="wide">${__ctx.Ce(e.name)}</div><p>${a.join(", ")}</p></div>
        <div class="sc"><div data-slot="scale"></div><svg class="north" style="--n:${i && i.turn ? -90 : 0}" viewBox="0 0 30 56"><path d="M15 0l12 26H18v30h-6V26H3z" fill="#12181b"/></svg></div></div>
      ${i ? `<div class="prof">${__ctx.jc(i, { w: 1200, h: 176 })}</div>` : ""}
      <div class="sheet r" style="--w:560">${__ctx.js("Single stage")}<div class="fill">
        ${__ctx.vs("course", "Course", __ctx.Ce(e.name), { first: !0 })}${__ctx.vs("reverse", "Direction", s.reverse ? "Reverse" : "Forwards")}${__ctx.vs("condition", "Conditions", __ctx.Ce(e.conditions[s.condition].name))}
        ${__ctx.vs("car", "Car", __ctx.Ce(__ctx.CAR_NAMES[s.car]))}${__ctx.vs("tyre", "Tyres", __ctx.Ce((Zr(s.course).find((l) => l.id === s.tyre) || Zr(s.course)[0]).name.replace(/^\w+, /, (l) => l)))}${__ctx.vs("level", "Rivals", __ctx.Ce(n.name))}
        <div class="grow" style="padding:20px 48px"><p data-drive style="margin-bottom:10px"><b>${m2(s.car)}</b></p><p class="soft" data-slot="about"></p></div>
        <div class="sec" style="border-top:3px solid;border-bottom:0;padding:14px 48px;display:flex;justify-content:space-between;font-size:25px"><span>Your best, ${__ctx.Ce(__ctx.CAR_NAMES[s.car])}</span><b>${o ? __ctx.Ln(o.time) : "None yet"}</b></div></div>
        ${__ctx.g0("start", "Drive this stage")}${__ctx.En(__ctx.ai.adjust(), __ctx.ai.ok(), __ctx.ai.back())}</div>`;
    },
    mount: (s, t, e) => {
        let i = t.maps && t.maps[L0(t)];
        if (i) {
            let [n, r] = e.ui.sheet(), o = `map ${L0(t)} ${n} ${r}`, a = e.cache[o] ||
                (e.cache[o] = (() => {
                    let l = __ctx.E0(i, {
                        w: n,
                        h: r,
                        room: { x: 0, y: __ctx.Xc.y, w: n - 590, h: r - 420 },
                        pad: __ctx.Xc.pad,
                    }), h = document.createElement("div");
                    return ((h.innerHTML = l.svg),
                        { node: h.firstChild, scale: l.scale });
                })());
            (s.querySelector("[data-slot=map]").append(a.node),
                (s.querySelector("[data-slot=scale]").innerHTML =
                    `${a.scale.metres} m<div class="bar" style="width:calc(var(--u)*${a.scale.px.toFixed(1)})"></div>`));
        }
        mi.select.moved(s.querySelector(".nav.on"), t, e, s);
    },
    moved: (s, t, e, i) => {
        let n = s && s.dataset.id, r = __ctx.COURSES[t.course], o = r.conditions[t.condition], a = Zr(t.course).find((f) => f.id === t.tyre) || Zr(t.course)[0], l = __ctx.os.find((f) => f.id === t.level) || __ctx.os[1], h = {
            course: r.about,
            reverse: "The same road the other way round, with its own pace notes and records.",
            condition: `${o.sky}, ${String(o.temp).replace("-", "−")} °C.`,
            car: (t.carAbout || {})[t.car] || "",
            tyre: a.about,
            level: `${l.about} Fourteen rivals, matched to your car.`,
            start: "",
        }[n] ?? "", c = (i || e.el).querySelector("[data-slot=about]");
        c && (c.textContent = h);
    },
    act: (s, t, e) => s === "start"
        ? e.emit("drive", {
            course: t.course,
            reverse: t.reverse,
            condition: t.condition,
            car: t.car,
            level: t.level,
            tyre: t.tyre,
        })
        : mi.select.adjust(s, 1, t, e),
    adjust: (s, t, e, i) => {
        if (s === "course")
            ((e.course = vr(Object.keys(__ctx.COURSES), e.course, t)),
                (e.condition = Object.keys(__ctx.COURSES[e.course].conditions)[0]),
                (e.tyre = __ctx.Ao(e.tyres, e.course, e.condition)),
                Vn(e, i, "course", e.course));
        else if (s === "reverse")
            Vn(e, i, "reverse", !e.reverse);
        else if (s === "condition") {
            let n = vr(Object.keys(__ctx.COURSES[e.course].conditions), e.condition, t);
            ((e.tyre = __ctx.Ao(e.tyres, e.course, n)), Vn(e, i, "condition", n));
        }
        else
            s === "car"
                ? Vn(e, i, "car", vr(g2, e.car, t))
                : s === "tyre"
                    ? Vn(e, i, "tyre", vr(Zr(e.course).map((n) => n.id), e.tyre, t))
                    : s === "level" &&
                        Vn(e, i, "level", vr(__ctx.os.map((n) => n.id), e.level, t));
    },
    back: (s, t) => t.emit("back"),
};
var L0 = (s) => s.course + (s.reverse ? "-rev" : "");
mi.weekend = {
    render: (s) => {
        let t = __ctx.os.find((o) => o.id === s.level) || __ctx.os[1], e = [];
        for (let o of s.stages) {
            let a = e[e.length - 1];
            ((!a || a.day !== o.day) && e.push((a = { day: o.day, list: [] })),
                a.list.push(o));
        }
        let i = "74px 84px 1fr 240px 150px 112px 74px", n = 0, r = (o) => {
            let a = s.maps && s.maps[o.course + (o.reverse ? "-rev" : "")];
            return a
                ? __ctx.jc(a, {
                    w: 150,
                    h: 58,
                    left: 2,
                    right: 2,
                    top: 8,
                    bottom: 6,
                    labels: !1,
                })
                : "";
        };
        return `<div class="sheet" style="--w:1290">${__ctx.js("Rally weekend", `<b>${s.stages.length} stages</b>, ${__ctx.da(s.stages.reduce((o, a) => o + a.length, 0))}<br>30 minutes of service between stages`)}
      <div class="ts tall" style="font-size:26px"><div class="tr th" style="grid-template-columns:${i}"><span></span><span>First car</span><span>Stage</span><span>Conditions</span><span>Height</span><span class="r">Length</span><span class="r">${s.running ? "You" : ""}</span></div>
      ${e.map((o, a) => `<div class="day d${a}">${o.day}</div>` + o.list.map((l) => __ctx.xu([`<b>${l.label}</b>`, `<span class="soft">${__ctx.m0(l.clock)}</span>`, `<span class="who"><b style="font-size:28px">${__ctx.Ce(l.title)}</b>${l.power ? '<i class="tag" style="font-style:normal">Power stage</i>' : ""}</span>`, `<span>${__ctx.Ce(l.conditionName)}</span>`, `<span>${r(l)}</span>`, `<span class="r">${__ctx.da(l.length)}</span>`, `<span class="r" style="font-weight:750">${l.pos ? __ctx.pr(l.pos) : s.running && l.next ? "Next" : ""}</span>`], s.running && l.next ? "me" : "", n++, i)).join("")).join("")}</div>
      ${s.running ? __ctx.En(__ctx.ai.move(), __ctx.ai.ok(), __ctx.ai.back()) : __ctx.En(__ctx.ai.move(), __ctx.ai.adjust(), __ctx.ai.back())}</div>
      <div class="acts" style="width:calc(var(--u)*540)">${s.running ? `<div class="act nav" data-id="continue" data-first><span>Continue at ${__ctx.Ce(s.running)}</span>${__ctx.Kr()}</div><div class="act nav" data-id="new"><span>Start a new rally</span></div>` : `<div class="act nav" data-id="start" data-first><span>Start the rally</span>${__ctx.Kr()}</div>${__ctx.vs("car", "Car", __ctx.Ce(__ctx.CAR_NAMES[s.car])).replace('class="row', 'style="padding:0 28px;min-height:70px" class="row')}${__ctx.vs("level", "Rivals", __ctx.Ce(t.name)).replace('class="row', 'style="padding:0 28px;min-height:70px" class="row')}`}
        <div style="padding:16px 28px 20px;font-size:23px;border-top:2px solid var(--rule)" class="soft">${s.running ? `${__ctx.Ce(__ctx.CAR_NAMES[s.car])}, ${__ctx.Ce(t.name)} rivals.` : `<b data-drive style="display:block;color:#12181b;font-size:26px;margin-bottom:8px">${m2(s.car)}</b>${__ctx.Ce(t.about)} Fourteen rivals, matched to your car.`}</div></div>`;
    },
    act: (s, t, e) => s === "start"
        ? e.emit("weekend-start", { car: t.car, level: t.level })
        : s === "continue"
            ? e.emit("weekend-continue")
            : s === "new"
                ? e.ui.ask({
                    title: "Start a new rally?",
                    text: "The rally you are in will be lost.",
                    yes: "Start again",
                    no: "Keep it",
                }, (i) => i &&
                    ((t.running = null),
                        t.stages.forEach((n) => {
                            ((n.pos = null), (n.next = !1));
                        }),
                        e.emit("weekend-drop"),
                        e.refresh()))
                : mi.weekend.adjust(s, 1, t, e),
    adjust: (s, t, e, i) => s === "car"
        ? Vn(e, i, "car", vr(g2, e.car, t))
        : s === "level" &&
            Vn(e, i, "level", vr(__ctx.os.map((n) => n.id), e.level, t)),
    back: (s, t) => t.emit("back"),
};
mi.loading = {
    cls: "load",
    hasFocus: !1,
    render: (s) => {
        let t = s.map, e = t
            ? __ctx.jc(t, {
                w: 1800,
                h: 420,
                left: 60,
                right: 60,
                top: 40,
                bottom: 56,
                tint: "var(--l,#59635f)",
            })
            : "", i = t && /<path class="line" d="([^"]+)"/.exec(e), n = t && __ctx.Xv(t, 620, 470, 16);
        return `<div class="txt"><div class="wide big">${__ctx.Ce(s.title)}</div><div class="sub">${s.label ? `<b>${__ctx.Ce(s.label)}</b>` : ""}<span>${__ctx.Ce(s.conditionName || "")}</span>${t ? `<span>${__ctx.da(t.length)}</span>` : ""}<span>${__ctx.Ce(__ctx.CAR_NAMES[s.car] || "")}</span></div></div>
      ${t ? `<div class="rt"><svg viewBox="0 0 620 470"><path d="${n.d}" fill="none" stroke="#59635f" stroke-width="7" stroke-linejoin="round"/><path class="line" d="${n.d}" fill="none" stroke-width="9" stroke-linejoin="round" pathLength="1000"/><circle cx="${n.start[0]}" cy="${n.start[1]}" r="10" fill="#f2f4f1"/><circle cx="${n.end[0]}" cy="${n.end[1]}" r="9" fill="#12181b" stroke="#f2f4f1" stroke-width="5"/></svg></div>` : ""}
      ${t ? `<div class="pf">${e.replace('class="line"', 'class="ghostline"').replace('stroke="var(--l,#59635f)"', "").replace("</svg>", `<path class="line" d="${i[1]}" fill="none" stroke-width="9" stroke-linejoin="round" pathLength="1000"/></svg>`)}</div>` : ""}
      <div class="ft"><span data-slot="text">${__ctx.Ce(s.text || "Building the road")}</span><b data-slot="done"></b></div>`;
    },
    mount: (s, t, e) => mi.loading.progress(s, t.progress || 0, null, t),
    progress: (s, t, e, i) => {
        (s.style.setProperty("--p", t),
            e && (s.querySelector("[data-slot=text]").textContent = e),
            (s.querySelector("[data-slot=done]").textContent = i.map
                ? `${((t * i.map.length) / 1e3).toFixed(1)} of ${__ctx.da(i.map.length)}`
                : Math.round(t * 100) + " %"));
    },
};
mi.briefing = {
    render: (s) => {
        let t = s.stage, e = Zr(t.course), i = e.find((l) => l.id === s.tyre) || e[0], n = e.find((l) => l.id === __ctx.defaultTyreForCondition(t.course, t.condition)), r = s.map, o = r ? __ctx.Yv(r, __ctx.So, 5) : [], a = s.targets;
        return `<div class="sheet" style="--w:900">${__ctx.js(t.title, s.weekend ? `<b>${t.label}</b> of ${s.weekend}<br>${t.day}` : "<b>Single stage</b>")}
      <div class="facts" style="--n:4"><div><span>Conditions</span><b>${__ctx.Ce(t.conditionName)}</b></div><div><span>Air</span><b>${String(t.temp).replace("-", "−")} °C</b></div><div><span>Length</span><b>${__ctx.da(r ? r.length : t.length)}</b></div><div><span>Climb</span><b>${r ? r.up + " m" : ""}</b></div></div>
      ${r ? '<div class="rbh" style="grid-template-columns:112px 148px 1fr;border-bottom-width:3px"><span style="padding-left:34px">km</span><span>Direction</span><span>Watch for</span></div>' : ""}
      <div class="fill">${o.map((l) => `<div class="rn"><div class="d">${(l.s / 1e3).toFixed(2)}</div><div class="t">${["corner", "hairpin", "square"].includes(l.note.kind) ? __ctx.Lv(__ctx.jv(r, l.s)) : `<div style="width:76px;height:76px;margin:auto">${__ctx.ml(l.note.kind)}</div>`}</div><div class="i"><p>${__ctx.Ce(l.note.text)}</p></div></div>`).join("")}<div class="grow"></div></div>
      ${__ctx.En(__ctx.ai.ok(), __ctx.ai.adjust(), __ctx.ai.back(s.weekend ? "Leave rally" : "Back"))}</div>
      <div class="acts" style="width:calc(var(--u)*640)"><div class="act nav" data-id="go" data-first><span>Drive to the start</span>${__ctx.Kr()}</div>${__ctx.vs("tyre", "Tyres", __ctx.Ce(i.name)).replace('class="row', 'style="padding:0 28px;min-height:72px" class="row')}
        <div style="padding:0 28px 12px;font-size:22px;min-height:106px;border-bottom:3px solid var(--ink)" class="soft" >${__ctx.Ce(i.about)}${i === n ? "" : `<p style="margin-top:4px"><b class="tag" style="font-size:19px;padding:2px 8px 3px;margin-right:4px">Recommended</b> ${__ctx.Ce(n.name)}</p>`}</div>
        <div class="kv" style="padding:4px 28px 6px"><div><span>You start</span><b>${__ctx.m0(Math.floor(s.start.time / 60))}, ${__ctx.pr(s.start.order)} on the road</b></div><div><span>Time to beat, ${__ctx.Ce(a.name.split(" ").pop())}</span><b>${__ctx.Ln(a.time)}</b></div><div><span>Podium</span><b>${__ctx.Ln(a.podium)}</b></div>${s.best ? `<div><span>Your best</span><b>${__ctx.Ln(s.best)}</b></div>` : ""}</div></div>`;
    },
    act: (s, t, e) => s === "go"
        ? e.emit("go", { tyre: t.tyre })
        : mi.briefing.adjust(s, 1, t, e),
    adjust: (s, t, e, i) => {
        s === "tyre" &&
            Vn(e, i, "tyre", vr(Zr(e.stage.course).map((n) => n.id), e.tyre, t));
    },
    back: (s, t) => t.emit("back"),
};
mi.pause = {
    cls: "pausebg",
    render: (s) => {
        let t = [
            ["resume", "Continue"],
            ["restart", s.weekend ? null : "Restart stage"],
            ["replay", s.canReplay && "Watch replay"],
            ["photo", "Photo mode"],
            ["settings", "Settings"],
            ["controls", "Controls"],
            ["leave", "Abandon stage"],
        ].filter((i) => i[1]), e = s.parked ? "leave" : "resume";
        return `<div class="sheet" style="--w:640">${__ctx.js("Paused", `<b>${__ctx.Ce(s.label || "")}</b><br>${__ctx.Ce(s.title || "")}`)}<div class="fill" data-wrap>${t.map(([i, n]) => `<div class="row nav" style="min-height:88px;font-size:31px" data-id="${i}"${i === e ? " data-first" : ""}><b style="font-weight:700;font-stretch:108%">${n}</b></div>`).join("")}<div class="grow"></div>
      <div class="kv" style="padding:6px 48px 10px;border-top:3px solid">${s.clock != null ? `<div><span>Time so far</span><b>${__ctx.Ln(s.clock + (s.penalty || 0))}</b></div>` : ""}${s.penalty ? `<div><span>Penalties in it</span><b class="down">${__ctx.vl(s.penalty)}</b></div>` : ""}${(s.splits || []).map((i, n) => `<div><span>Split ${n + 1}</span><b>${__ctx.Ln(i.time)} <span class="${__ctx.x0(i.diff)}" style="padding:0 0 0 14px;border:0">${__ctx.xl(i.diff)}</span></b></div>`).join("")}</div></div>
      ${__ctx.En(__ctx.ai.move(), __ctx.ai.ok(), __ctx.ai.back("Continue"))}</div>`;
    },
    act: (s, t, e) => {
        s === "leave"
            ? e.ui.ask({
                title: "Abandon this stage?",
                text: t.weekend
                    ? t.rejoin
                        ? "The crew takes the car to service. You get the fastest time plus 5:00."
                        : "It is the last stage. The rally ends here for you."
                    : "The run will not be timed.",
                yes: "Abandon",
                no: t.parked ? "Not yet" : "Drive on",
            }, (i) => i && e.emit("leave"))
            : e.emit(s === "settings" || s === "controls" ? "open" : s, s === "settings" || s === "controls" ? { to: s } : {});
    },
    back: (s, t) => t.emit("resume"),
};
var L_ = (s) => s.status === "retired" || s.time == null
    ? "Retired" +
        (s.reason ||
            (s.incidents &&
                (s.incidents.find((t) => t.type === "retire") || {}).text)
            ? `, ${(s.reason || s.incidents.find((t) => t.type === "retire").text).replace(/^./, (t) => t.toLowerCase())}`
            : "")
    : "";
mi.results = {
    render: (s) => {
        let t = s.result, e = t.me, i = "46px 50px 38px 1fr 168px 112px 104px", n = "1fr 126px 116px 78px", r = s.record;
        return `<div class="sheet" style="--w:1150">${__ctx.js(t.stage.title, `Stage result<br><b>${__ctx.Ce(t.stage.conditionName)}</b>`)}
      <div class="ts"><div class="tr th" style="grid-template-columns:${i}"><span></span><span class="c">No.</span><span></span><span>Crew</span><span>Car</span><span class="r">Time</span><span class="r">Gap</span></div>
      ${t.rows.map((o, a) => __ctx.xu([`<span class="pos">${o.pos ?? ""}</span>`, `<span class="c">${__ctx.Gc(o.num)}</span>`, __ctx.Wc(o.nat), __ctx.Hv(o), ...(o.time == null ? [`<span class="time" style="grid-column:5/8">${__ctx.Ce(L_(o))}</span>`] : [`<span class="soft">${__ctx.Ce(o.carName)}</span>`, `<span class="time">${__ctx.Ln(o.time)}</span>`, `<span class="r">${o.pos === 1 ? "" : __ctx.xl(o.gap)}</span>`])], (o.player ? "me " : "") + (o.time == null ? "out" : ""), a, i)).join("")}</div>
      ${__ctx.En(__ctx.ai.ok(), __ctx.ai.hide())}</div>
      <div class="side"><h2><span>${e.time == null ? "You did not finish" : `You finished ${__ctx.pr(e.pos)}`}</span>${r && r.pb ? `<span class="tag">${r.previous ? `Your best by ${(r.previous - e.time).toFixed(1)} s` : "Your first time here"}</span>` : ""}</h2>
        <div class="tr th" style="grid-template-columns:${n}"><span></span><span class="r">You</span><span class="r">To leader</span><span class="r">Place</span></div>
        ${t.splits.map((o) => `<div class="tr" style="grid-template-columns:${n}"><span>${o.finish ? "<b>Finish</b>" : "Split " + (o.index + 1)}${o.fastestSector ? ' <i class="tag" style="font-style:normal;font-size:19px;padding:2px 8px 3px;margin-left:8px">Fastest sector</i>' : ""}</span><b class="r">${o.time == null ? "" : __ctx.Ln(o.time)}</b><span class="r ${__ctx.x0(o.diff)}">${__ctx.xl(o.diff)}</span><span class="r">${o.pos ? __ctx.pr(o.pos) : ""}</span></div>`).join("")}
        ${t.canRejoin ? '<p style="padding:18px 28px 20px;font-size:25px;line-height:1.35;border-top:3px solid var(--ink)">The crew takes the car to service. For this stage you get the fastest time plus <b>5:00</b>.</p>' : ""}<div class="kv" style="padding:4px 28px 6px;border-top:3px solid var(--ink)">${(e.penalties || []).length ? `<div><span>Penalties</span><b class="down">${e.penalty} s, ${F_(e.penalties)}</b></div>` : ""}${e.topSpeed ? `<div><span>Top speed</span><b>${p2(e.topSpeed, s.units)}</b></div><div><span>Average</span><b>${p2(e.avgSpeed, s.units)}</b></div>` : ""}${r && !r.pb && r.time ? `<div><span>Your best</span><b>${__ctx.Ln(r.time)}</b></div>` : ""}</div></div>
      ${__ctx.v0([t.canRejoin ? ["rejoin", "Rejoin with +5:00"] : ["next", s.next || "Continue"], s.canReplay !== !1 && ["replay", "Watch replay"], t.canRejoin && ["next", "Stop the rally here"], !s.weekend && ["again", "Drive it again"]])}`;
    },
    act: (s, t, e) => s === "next" && t.result.canRejoin
        ? e.ui.ask({
            title: "Stop the rally here?",
            text: "You will not be classified.",
            yes: "Stop",
            no: "Back",
        }, (i) => i && e.emit("next"))
        : e.emit(s),
    back: () => { },
};
var z_ = {
    cut: "cutting",
    reset: "back to the road",
    "false-start": "false start",
    "missed-control": "missed control",
    "missed-finish": "missed finish",
    shortcut: "shortcut",
}, F_ = (s) => {
    let t = {};
    for (let e of s)
        t[e.type] = (t[e.type] || 0) + 1;
    return Object.entries(t)
        .map(([e, i]) => (i > 1 ? i + " × " : "") + z_[e])
        .join(", ");
}, p2 = (s, t) => t === "mph"
    ? Math.round(s * 2.23694) + " mph"
    : Math.round(s * 3.6) + " km/h";
mi.service = {
    render: (s) => {
        let t = s.service, e = __ctx.Zc(t.items, s.repairs), i = Zr(t.next.course), n = __ctx.defaultTyreForCondition(t.next.course, t.next.condition), r = __ctx.gr.budget + __ctx.gr.maxLate, o = 660, a = (f) => (f / r) * o, l = 0, h = t.items
            .filter((f) => s.repairs.includes(f.id))
            .map((f) => {
            let u = l;
            return ((l += f.minutes), [u, l, f]);
        }), c = `<svg viewBox="0 0 ${o} 58">${h
            .map(([f, u]) => {
            let p = Math.min(u, r), g = Math.min(p, 30);
            return ((g > f
                ? `<path d="M${a(f) + 1} 2H${a(g) - 1}V30H${a(f) + 1}Z" fill="#12181b"/>`
                : "") +
                (p > 30
                    ? `<path d="M${a(Math.max(f, 30)) + 1} 2H${a(p) - 1}V30H${a(Math.max(f, 30)) + 1}Z" fill="#c81e27"/>`
                    : ""));
        })
            .join("")}<path d="M0 33H${o}" stroke="#12181b" stroke-width="3"/>${Array.from({ length: r + 1 }, (f, u) => `<path d="M${a(u)} 33v${u % 10 === 0 ? 11 : u % 5 === 0 ? 8 : 4}" stroke="#12181b" stroke-width="${u % 5 ? 1.5 : 2.5}"/>`).join("")}<path d="M${a(30)} 0V44" stroke="#c81e27" stroke-width="4"/>${[0, 10, 20, 30, 40].map((f) => `<text class="ax" style="font-size:17px" x="${a(f)}" y="58" text-anchor="${f ? "middle" : "start"}">${f}</text>`).join("")}</svg>`;
        return `<div class="sheet" data-side="repairs" style="--w:760">${__ctx.js("Service", `After <b>${t.after.label}</b><br>Next <b>${__ctx.Ce(t.next.title)}</b>`)}
      <div class="ruler"><div class="big"><span>${e.stops ? '<b class="tag no">The car will not drive</b>' : e.late ? `${e.late} min late: <b style="font-size:26px;font-stretch:100%;letter-spacing:0" class="down">+${__ctx.vl(e.penalty)}</b>` : `${e.left} min left`}</span><b class="${e.late ? "down" : ""}">${e.used} <span style="font-size:26px;font-stretch:100%;letter-spacing:0;font-weight:600">of ${e.budget} min</span></b></div>${c}</div>
      <div class="fill scroll jobs">${t.items.length ? t.items.map((f, u) => `<div class="job nav ${s.repairs.includes(f.id) ? "sel" : ""} ${f.stops ? "stops" : ""}" data-id="fix:${f.id}"${u ? "" : " data-first"}><span class="box">${__ctx.Uv}</span>${__ctx.Fv(f.id)}<span><b>${f.name}<i>${__ctx.Ce(f.state)}</i></b><span class="soft">${__ctx.Ce(f.effect)}</span></span><span class="min">${f.minutes} <small>min</small></span></div>`).join("") : '<p style="padding:34px 48px;font-size:27px">Nothing to repair. The crew checks the bolts and washes the lamps.</p>'}<div class="grow"></div></div>
      ${t.items.length ? __ctx.En(__ctx.Ti("Enter", "A", "Repair", "ok"), __ctx.Ti("X", "X", "Best plan", "x"), __ctx.Ti("→", "dpad", "Tyres, setup", "right")) : ""}</div>${t.items.length
            ? `
      <div class="wreck">${__ctx.Dv((f) => {
                let u = t.items.find((p) => p.id === f);
                return u
                    ? (s.repairs.includes(f) ? "fix" : "bad") +
                        (u.k < 0.35 ? " small" : "")
                    : "";
            })}<div class="key2"><span><i class="bad"></i>Broken</span><span><i class="fix"></i>Gets repaired</span></div></div>`
            : ""}
      <div class="sheet r" data-side="car" data-wrap style="--w:680"><div class="sec" style="padding-top:42px"><h2>Tyres for ${__ctx.Ce(t.next.label)}, ${__ctx.Ce(t.next.conditionName.toLowerCase())}</h2></div>
      ${i.map((f) => `<div class="ty nav ${f.id === s.tyre ? "sel" : ""}" data-id="tyre:${f.id}" data-about="${__ctx.Ce(f.about)}"><span class="dot"></span>${__ctx.Ce(f.name)}${f.id === n && n !== s.tyre ? '<b class="tag" style="margin:-4px 0">Recommended</b>' : ""}</div>`).join("")}
      <div class="sec" style="padding-top:26px"><h2>Setup</h2></div>
      ${ku.map((f) => `<div class="sl nav" data-id="set:${f.id}" data-adj data-grab data-about="${__ctx.Ce(f.about)}"><div class="top"><span>${f.name}</span><b>${f.show(s.setup[f.id])}</b></div><div class="trk"><span>${f.low}</span><div class="ticks" style="--n:${(f.max - f.min) / f.step};--v:${(s.setup[f.id] - f.min) / (f.max - f.min)}"><i></i></div><span>${f.high}</span></div></div>`).join("")}
      <div class="note" style="margin-top:auto" data-slot="about"></div>${__ctx.g0("leave", e.allowed ? `Leave service${e.late ? `, +${__ctx.vl(e.penalty)}` : ""}` : "Too late, drop a repair").replace('class="go', 'style="padding:0 40px" class="go')}<div data-slot="keys"></div></div>`;
    },
    mount: (s, t, e) => mi.service.moved(s.querySelector(".nav.on"), t, e, s),
    moved: (s, t, e, i) => {
        let n = (i || e.el).querySelector("[data-slot=about]");
        if (!n)
            return;
        let r = !!s && "grab" in s.dataset, o = r && e.held === s.dataset.id;
        ((i || e.el)
            .querySelectorAll(".held")
            .forEach((h) => h.classList.remove("held")),
            o && s.classList.add("held"),
            ((i || e.el).querySelector("[data-slot=keys]").innerHTML = o
                ? __ctx.En(__ctx.ai.adjust(), __ctx.Ti("Enter", "A", "Done", "ok"))
                : __ctx.En(__ctx.Ti("Enter", "A", r ? "Change" : "Select", "ok"), t.service.items.length ? __ctx.Ti("←", "dpad", "Repairs", "left") : "")));
        let a = s ? s.dataset.id : "", l = a.startsWith("fix:") &&
            t.service.items.find((h) => "fix:" + h.id === a);
        ((i || e.el)
            .querySelectorAll(".map [data-i]")
            .forEach((h) => h.classList.toggle("at", !!l && h.dataset.i === l.id)),
            (n.textContent =
                (s && s.dataset.about) ||
                    (l
                        ? l.stops
                            ? "The car needs this to drive."
                            : l.weight >= 40
                                ? "Better not to start the stage like this."
                                : l.weight >= 10
                                    ? "The car drives like this, but worse."
                                    : "It can stay as it is."
                        : a === "leave"
                            ? "Every minute over 30 costs ten seconds. More than 15 minutes late is not allowed."
                            : "")));
    },
    act: (s, t, e) => {
        let [i, n] = s.split(":");
        if (i === "fix")
            Vn(t, e, "repairs", t.repairs.includes(n)
                ? t.repairs.filter((r) => r !== n)
                : [...t.repairs, n]);
        else if (i === "tyre")
            Vn(t, e, "tyre", n);
        else if (i === "leave") {
            let r = __ctx.Zc(t.service.items, t.repairs), o = () => e.emit("leave-service", {
                repairs: t.repairs,
                tyre: t.tyre,
                setup: t.setup,
            }), a = t.service.items
                .filter((l) => l.stops && !t.repairs.includes(l.id))
                .map((l) => l.name.toLowerCase());
            r.allowed && r.stops
                ? e.ui.ask({
                    title: "The car will not drive",
                    text: `Not repaired: ${a.join(", ")}.`,
                    yes: "Leave anyway",
                    no: "Back",
                }, (l) => l && o())
                : r.allowed
                    ? o()
                    : e.ui.toast("More than 15 minutes late is not allowed");
        }
    },
    adjust: (s, t, e, i) => {
        let n = ku.find((r) => "set:" + r.id === s);
        if (n) {
            let r = Math.max(n.min, Math.min(n.max, e.setup[n.id] + t * n.step));
            r !== e.setup[n.id] &&
                ((e.setup = { ...e.setup, [n.id]: r }), Vn(e, i, "setup", e.setup));
        }
    },
    x: (s, t) => Vn(s, t, "repairs", s.service.suggested.slice()),
    back: () => { },
};
mi.standings = {
    render: (s) => {
        let t = s.stages, e = s.final, i = t < 5, n = (e ? 975 : i ? 1080 : 935) + t * 100, r = `46px ${e ? "" : "60px "}50px 38px 1fr repeat(${t},84px) 118px 112px${e ? " 74px" : ""}`;
        return `<div class="sheet" style="--w:${n}">${__ctx.js(e ? "Final classification" : `Overall after SS${t}`, e ? "" : `<b>${s.total - t}</b> ${s.total - t === 1 ? "stage" : "stages"} to go`)}
      <div class="ts"><div class="tr th" style="grid-template-columns:${r}"><span></span>${e ? "" : "<span></span>"}<span class="c">No.</span><span></span><span>Crew</span>${Array.from({ length: t }, (o, a) => `<span class="r">SS${a + 1}</span>`).join("")}<span class="r">Total</span><span class="r">Gap</span>${e ? '<span class="r">Points</span>' : ""}</div>
      ${s.rows.map((o, a) => __ctx.xu([`<span class="pos">${o.pos ?? ""}</span>`, ...(e ? [] : [o.moved ? `<span class="mv ${o.moved > 0 ? "up" : "down"}"><i></i>${Math.abs(o.moved)}</span>` : "<span></span>"]), `<span class="c">${__ctx.Gc(o.num)}</span>`, __ctx.Wc(o.nat), `<span class="who"><b>${__ctx.Ce(o.driver)}</b>${i ? `<span>${__ctx.Ce(o.carName)}</span>` : ""}</span>`, ...o.times.map((l) => `<span class="r cond soft" style="font-size:23px">${l == null ? "" : __ctx.Ln(l)}</span>`), ...(o.time == null ? [`<span class="time" style="grid-column:-${e ? 4 : 3}/-1">Retired, ${o.stopped ? o.stopped.stage : ""}</span>`] : [`<span class="time">${__ctx.Ln(o.time)}</span>`, `<span class="r">${o.pos === 1 ? "" : __ctx.xl(o.gap)}</span>`, ...(e ? [`<b class="r">${o.points || ""}</b>`] : [])])], (o.player ? "me " : "") + (o.time == null ? "out" : ""), a, r)).join("")}</div>
      ${__ctx.En(__ctx.ai.ok(), __ctx.ai.hide())}</div>${__ctx.v0([["next", s.next || "To service"], e && ["menu", "Main menu"], !e && ["save", "Save and leave"]]).replace('class="acts"', `class="acts" style="width:calc(var(--u)*${Math.min(470, 1920 - n - 96)})"`)}`;
    },
    act: (s, t, e) => e.emit(s),
    back: () => { },
};
mi.podium = {
    render: (s) => {
        let t = s.final.podium, e = s.final.me, i = [t[0], t[1], t[2]];
        return `<div class="podres"><h1>${e && e.pos === 1 ? "You won the rally" : e && e.pos ? `You finished ${__ctx.pr(e.pos)}` : "You did not finish"}</h1><p>${e && e.pos ? `${e.pos === 1 ? `${__ctx.y0(t[1].gap)} ahead of ${__ctx.Ce(t[1].driver)}` : `${__ctx.y0(e.gap)} behind ${__ctx.Ce(t[0].driver)}`}. ${e.points} points${e.stageWins ? `, ${e.stageWins} stage ${e.stageWins === 1 ? "win" : "wins"}` : ""}.` : e && e.stopped ? `Stopped on ${e.stopped.stage}: ${__ctx.Ce(e.stopped.reason.toLowerCase())}.` : ""}</p>
      ${s.final.power && s.final.power.length ? `<p>Power stage: ${__ctx.Ce(s.final.power[0].driver)}, ${__ctx.Ln(s.final.power[0].time)}, +${s.final.power[0].points} points.</p>` : ""}</div>
      <div class="steps">${i.map((n, r) => `<div class="step ${n.player ? "me" : ""}"><div class="p">${r + 1}</div><h2>${__ctx.Ce(n.driver)}</h2><div class="cr">${n.nat ? __ctx.Wc(n.nat) : __ctx.Gc(n.num)}<span class="soft">${__ctx.Ce(n.co || __ctx.CAR_NAMES[n.car])}</span></div><div class="tm">${r ? __ctx.xl(n.gap) : __ctx.Ln(n.time)}</div></div>`).join("")}
      <div class="acts" data-wrap><div class="act nav" data-id="table" data-first><span>Final classification</span>${__ctx.Kr()}</div><div class="act nav" data-id="replay"><span>Watch the last stage</span></div><div class="act nav" data-id="menu"><span>Main menu</span></div></div></div>`;
    },
    act: (s, t, e) => e.emit(s === "table" ? "standings" : s),
    back: () => { },
};
var Cu = [0.1, 0.25, 0.5, 1, 2, 4];
mi.replay = {
    render: (s) => `<div class="barw"><div class="tl" data-time><div class="run"></div>${(s.splits || []).map((t, e) => `<div class="sp" style="left:${((t / s.duration) * 100).toFixed(2)}%"><b>Split ${e + 1}</b></div>`).join("")}</div>
      <div class="cells"><div class="cell nav" data-id="play" data-first><span class="ic" data-slot="pp" style="width:32px">${s.playing ? __ctx.vu.pause : __ctx.vu.play}</span></div><div class="cell nav" data-id="restart">${__ctx.vu.restart}</div>
      <div class="cell"><span data-slot="t" class="num" style="min-width:210px">${__ctx.Ln(s.t || 0)} <span class="soft">of ${__ctx.Ln(s.duration)}</span></span></div>
      <div class="cell nav" data-id="speed" data-adj><span class="soft">Speed</span><span style="min-width:62px">${s.speed}×</span>${__ctx.gu}</div>
      <div class="cell nav" data-id="camera" data-adj><span class="soft">Camera</span><span style="min-width:150px">${__ctx.Ce(s.cameras[s.camera] || s.cameras[0])}</span>${__ctx.gu}</div>
      <div class="cell nav" data-id="free"><span>${s.flying ? "Camera done" : s.cameras[s.camera] === "My camera" ? "Move camera" : "Free camera"}</span></div><div class="cell nav" data-id="photo"><span>Photo</span></div><div class="cell grow"></div><div class="cell nav" data-id="exit" style="border-right:0"><span>Leave replay</span></div></div>
      ${s.flying ? __ctx.En(__ctx.Ti(["W", "A", "S", "D"], "LS", "Fly"), __ctx.Ti(["Q", "E"], ["LT", "RT"], "Down, up"), __ctx.Ti("Mouse", "RS", "Look"), __ctx.Ti(["↑", "↓"], "dpad", "Zoom"), __ctx.Ti("Space", "A", s.playing ? "Pause" : "Play"), __ctx.Ti(["←", "→"], ["LB", "RB"], "5 seconds back, forward"), __ctx.ai.hide(), __ctx.ai.back("Camera done")) : __ctx.En(__ctx.Ti(["←", "→"], "dpad", "Move"), __ctx.Ti(["↑", "↓"], "dpad", "Change"), __ctx.Ti(["Q", "E"], ["LB", "RB"], "5 seconds back, forward"), __ctx.Ti("V", "Y", "Next camera", "cam"), __ctx.Ti("F", "X", "Free camera", "x"), __ctx.ai.hide(), __ctx.ai.back("Leave"))}</div>`,
    mount: (s, t) => mi.replay.tick(s, t.t || 0, t),
    tick: (s, t, e) => {
        ((e.t = t),
            (s.querySelector(".tl .run").style.transform =
                `scaleX(${Math.min(1, t / e.duration).toFixed(4)})`));
        let i = __ctx.Ln(t);
        e.shown !== i &&
            ((e.shown = i),
                (s.querySelector("[data-slot=t]").firstChild.nodeValue = i + " "));
    },
    act: (s, t, e) => {
        s === "play"
            ? ((t.playing = !t.playing),
                e.emit("replay", { op: "play", value: t.playing }),
                e.refresh())
            : s === "speed" || s === "camera"
                ? mi.replay.adjust(s, 1, t, e)
                : s === "exit"
                    ? e.emit("replay", { op: "exit" })
                    : e.emit("replay", { op: s });
    },
    adjust: (s, t, e, i) => {
        if (s === "speed") {
            let n = Math.max(0, Math.min(Cu.length - 1, Cu.indexOf(e.speed) + t));
            Cu[n] !== e.speed &&
                ((e.speed = Cu[n]),
                    i.emit("replay", { op: "speed", value: e.speed }),
                    i.refresh());
        }
        else
            s === "camera" &&
                ((e.camera = (e.camera + t + e.cameras.length) % e.cameras.length),
                    i.emit("replay", { op: "camera", value: e.camera }),
                    i.refresh());
    },
    step: (s, t, e) => {
        ((t.t = Math.max(0, Math.min(t.duration, t.t + s))),
            e.emit("replay", { op: "seek", value: t.t }));
    },
    tab: (s, t, e) => mi.replay.step(s * 5, t, e),
    seek: (s, t, e) => e.emit("replay", { op: "seek", value: s * t.duration }),
    cam: (s, t) => mi.replay.adjust("camera", 1, s, t),
    x: (s, t) => t.emit("replay", { op: "free" }),
    back: (s, t) => t.emit("replay", { op: s.flying ? "free" : "exit" }),
    blind: (s, t, e) => {
        let i = { left: -5, prev: -5, right: 5, next: 5 }[s];
        i
            ? mi.replay.step(i, t, e)
            : s === "ok" || s === "start"
                ? mi.replay.act("play", t, e)
                : s === "y" || s === "cam"
                    ? mi.replay.cam(t, e)
                    : (s === "x" || s === "back") && mi.replay[s](t, e);
    },
};
var z0 = [
    {
        id: "fov",
        name: "Lens",
        min: 14,
        max: 200,
        def: 50,
        step: (s) => (s < 35 ? 2 : s < 85 ? 5 : 15),
        show: (s) => s + " mm",
    },
    {
        id: "focus",
        name: "Focus",
        min: 0.5,
        max: 100,
        def: 8,
        step: (s) => (s < 3 ? 0.25 : s < 10 ? 0.5 : s < 30 ? 2 : 10),
        show: (s) => (s >= 100 ? "Far" : s + " m"),
    },
    {
        id: "aperture",
        name: "Aperture",
        list: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16],
        def: 5.6,
        show: (s) => "f/" + s,
    },
    {
        id: "exposure",
        name: "Exposure",
        min: -3,
        max: 3,
        def: 0,
        step: () => 0.5,
        show: (s) => (s > 0 ? "+" : s < 0 ? "−" : "") + Math.abs(s).toFixed(1),
    },
    {
        id: "roll",
        name: "Tilt",
        min: -30,
        max: 30,
        def: 0,
        step: () => 1,
        show: (s) => (s > 0 ? "+" : s < 0 ? "−" : "") + Math.abs(s) + "°",
    },
];
mi.photo = {
    render: (s) => `<div class="barw"><div class="cells"><div class="cell nav" data-id="save" data-first><span>Save picture</span></div>${z0.map((t) => `<div class="cell nav" data-id="${t.id}" data-adj><span class="soft">${t.name}</span><span style="min-width:78px;text-align:right">${t.show(s[t.id] ?? t.def)}</span>${__ctx.gu}</div>`).join("")}<div class="cell grow"></div><div class="cell nav" data-id="exit" style="border-right:0"><span>Done</span></div></div>
    ${__ctx.En(__ctx.Ti(["W", "A", "S", "D"], "LS", "Fly"), __ctx.Ti(["Q", "E"], ["LT", "RT"], "Down, up"), __ctx.Ti("Mouse", "RS", "Look"), __ctx.Ti(["←", "→", "↑", "↓"], "dpad", "Move, change"), __ctx.ai.hide(), __ctx.ai.back("Done"))}</div>`,
    act: (s, t, e) => s === "save"
        ? e.emit("photo", { op: "save" })
        : s === "exit"
            ? e.emit("photo", { op: "exit" })
            : mi.photo.adjust(s, 1, t, e),
    adjust: (s, t, e, i) => {
        let n = z0.find((a) => a.id === s);
        if (!n)
            return;
        let r = e[s] ?? n.def, o = n.list
            ? n.list[Math.max(0, Math.min(n.list.length - 1, n.list.indexOf(r) + t))]
            : Math.max(n.min, Math.min(n.max, Math.round((r + t * n.step(t < 0 ? r - 0.001 : r)) * 100) / 100));
        o !== r &&
            ((e[s] = o), i.emit("photo", { op: s, value: o }), i.refresh());
    },
    back: (s, t) => t.emit("photo", { op: "exit" }),
};
var qi = (...s) => `<span>${s.map(__ctx.ur).join("")}</span>`, Ui = (...s) => `<span>${s.map(__ctx.dr).join("")}</span>`, P_ = [
    [
        "Driving",
        [
            ["Accelerate", qi("W", "↑"), Ui("RT")],
            ["Brake, reverse", qi("S", "↓"), Ui("LT")],
            ["Steer", qi("A", "D", "←", "→"), Ui("LS")],
            ["Handbrake", qi("Space"), Ui("B", "A")],
            ["Gear up", qi("E"), Ui("RB")],
            ["Gear down", qi("Q"), Ui("LB")],
            ["Back to the road (hold)", qi("R"), Ui("view")],
            ["Lamps", qi("L"), Ui("up")],
            ["Camera", qi("C"), Ui("Y")],
            ["Hide interface", qi("H"), Ui("down")],
            ["Photo mode", qi("F"), Ui("left")],
            ["Full screen", qi("F11"), Ui()],
            ["Pause", qi("P", "Esc"), Ui("start")],
        ],
    ],
    [
        "Menus, replay and free camera",
        [
            ["Move", qi("↑", "↓", "←", "→"), Ui("dpad", "LS")],
            ["Select", qi("Enter"), Ui("A")],
            ["Back", qi("Esc"), Ui("B")],
            ["Next page or car", qi("Q", "E"), Ui("LB", "RB")],
            ["Next replay camera", qi("V"), Ui("Y")],
            ["Free camera on, off", qi("F"), Ui("X")],
            ["Fly", qi("W", "A", "S", "D"), Ui("LS")],
            ["Fly down, up", qi("Q", "E"), Ui("LT", "RT")],
            ["Look round", "<span>Mouse</span>", Ui("RS")],
            ["Zoom", qi("↑", "↓"), Ui("dpad")],
            ["Play, pause", qi("Space"), Ui("A")],
            ["5 seconds back, forward", qi("←", "→"), Ui("LB", "RB")],
            ["Hide interface", qi("H"), Ui("view")],
        ],
    ],
];
mi.controls = {
    hasFocus: !1,
    render: () => `<div class="sheet" style="--w:1240">${__ctx.js("Controls")}<div class="ctl">${P_.map(([s, t]) => `<div><h2>${s}</h2>${t.map((e) => `<div class="ck"><b style="font-weight:600">${e[0]}</b>${e[1]}${e[2]}</div>`).join("")}</div>`).join("")}</div>${__ctx.En(__ctx.ai.back())}</div><div class="padpic" style="left:calc(var(--u)*1240)">${D_}</div>`,
    back: (s, t) => t.emit("back"),
    ok: (s, t) => t.emit("back"),
};
var D_ = `<svg viewBox="70 120 500 350" aria-hidden="true"><g fill="none" stroke="#f2f4f1" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M172 216C214 200 250 208 266 222H374C390 208 426 200 468 216C508 232 534 318 542 388C548 440 516 466 486 448C458 430 438 392 412 384H228C202 392 182 430 154 448C124 466 92 440 98 388C106 318 132 232 172 216Z"/><path d="M160 212C164 182 246 180 260 210M480 212C476 182 394 180 380 210"/><path d="M178 178C180 132 232 128 240 174M462 178C460 132 408 128 400 174"/><circle cx="188" cy="284" r="34"/><circle cx="382" cy="346" r="34"/><path d="M247 318h22v18h18v22h-18v18h-22v-18h-18v-22h18z"/><circle cx="450" cy="244" r="19"/><circle cx="450" cy="324" r="19"/><circle cx="410" cy="284" r="19"/><circle cx="490" cy="284" r="19"/><path d="M279 272h12v-9h-12zM351 262h12M351 268h12M351 274h12" stroke-width="3.500"/></g>
<g text-anchor="middle"><text x="188" y="293">L</text><text x="382" y="355">R</text><text x="450" y="253">Y</text><text x="450" y="333">A</text><text x="410" y="293">X</text><text x="490" y="293">B</text><text x="209" y="170">LT</text><text x="431" y="170">RT</text><text x="132" y="204">LB</text><text x="508" y="204">RB</text></g></svg><p>Connect a gamepad and press any button. The hints on every page follow what you touched last.</p>`;
mi.settings = {
    render: (s, t) => {
        let e = __ctx.mr[s.tab || 0], i = t.settings;
        return `<div class="sheet" style="--w:980">${__ctx.js("Settings")}<div class="tabs"><i class="k">${__ctx.ur("Q")}</i><i class="p">${__ctx.dr("LB")}</i>${__ctx.mr.map((n, r) => `<span class="tab ${n === e ? "sel" : ""}" data-tab="${r}">${n.tab}</span>`).join("")}<i class="k">${__ctx.ur("E")}</i><i class="p">${__ctx.dr("RB")}</i></div>
      <div class="fill scroll">${e.rows.map((n, r) => (n.text ? `<div class="row nav" style="min-height:74px;font-size:27px" data-id="${n.id}" data-about="${__ctx.Ce(n.about || "")}"><span class="lab">${n.name}</span><input maxlength="${n.text}" value="${__ctx.Ce(i[n.id])}" spellcheck="false" aria-label="${n.name}"></div>` : __ctx.vs(n.id, n.name, __ctx.Ce(__ctx.Wv(n, i)), { first: !r, about: n.about || "" }).replace('class="row', 'style="min-height:74px;font-size:27px" class="row'))).join("")}</div>
      <div class="note" style="padding-left:48px;min-height:80px" data-slot="about"></div>${__ctx.En(__ctx.ai.adjust(), __ctx.ai.tabs(), __ctx.ai.back(), __ctx.Ti("X", "X", "Defaults for this page", "x"))}</div>`;
    },
    mount: (s, t, e) => {
        mi.settings.moved(s.querySelector(".nav.on"), t, e, s);
        for (let i of s.querySelectorAll("input")) {
            let n = () => e.ui.setSetting(i.closest(".nav").dataset.id, i.value.trim() || "You");
            (i.addEventListener("keydown", (r) => {
                ((r.key === "Enter" || r.key === "Escape") && (n(), i.blur()),
                    r.stopPropagation());
            }),
                i.addEventListener("blur", n));
        }
    },
    moved: (s, t, e, i) => {
        let n = (i || e.el).querySelector("[data-slot=about]");
        n && (n.textContent = (s && s.dataset.about) || "");
    },
    act: (s, t, e) => {
        let i = e.el.querySelector(`[data-id="${s}"] input`);
        i ? (i.focus(), i.select()) : mi.settings.adjust(s, 1, t, e);
    },
    adjust: (s, t, e, i) => {
        let n = __ctx.mr[e.tab || 0].rows.find((a) => a.id === s);
        if (!n || n.text)
            return;
        let r = n.alias || n.id, o = __ctx.w0(n, i.settings, t);
        o !== i.settings[r] && (i.ui.setSetting(r, o), i.refresh());
    },
    tab: (s, t, e) => {
        ((t.tab = ((t.tab || 0) + s + __ctx.mr.length) % __ctx.mr.length), e.refresh(!0));
    },
    pickTab: (s, t, e) => {
        ((t.tab = s), e.refresh(!0));
    },
    x: (s, t) => {
        for (let e of __ctx.mr[s.tab || 0].rows)
            e.alias || t.ui.setSetting(e.id, e.def);
        t.refresh();
    },
    back: (s, t) => t.emit("back"),
};
__ctx.$c = mi;
var N_ = [
    "#f2f4f1",
    "#f2f4f1",
    "#f2f4f1",
    "#ffc800",
    "#ffc800",
    "#ffc800",
    "#ff3b34",
    "#ff3b34",
    "#ff3b34",
], F0 = {
    oil: "oil",
    temp: "temp",
    gear: "gearbox",
    brake: "brake",
    tyre: "flat",
    fuel: "fuel_cell",
    battery: "battery",
}, Iu = ["Front left", "Front right", "Rear left", "Rear right"], O_ = {
    cut: "Cutting the corner",
    reset: "Back to the road",
    "false-start": "False start",
    "missed-control": "Missed control",
    "missed-finish": "Missed finish",
    shortcut: "Shortcut",
};
function createHudDom(s) {
    let t = document.createElement("div");
    ((t.className = "hud"),
        (t.innerHTML = `
  <div class="z z-clock"><div class="ep ck1"><div class="st"><b data-r="label"></b><span data-r="stage"></span></div><div class="tm" data-r="clock">0:00.0</div><div class="vs"><span data-r="vsName"></span><b data-r="vs"></b></div></div>
    <div class="split" data-r="split"><span class="a" data-r="spA"></span><span class="b" data-r="spB"></span><span class="g" data-r="spG"></span></div></div>
  <div class="z z-strip" data-r="strip"><div class="ep"></div><div class="rail"><div class="ln"><i data-r="done"></i></div><div class="fin"></div><div data-r="spl"></div><div class="mk off" data-r="rival"><span class="rv"></span></div><div class="mk" data-r="me"><span class="me"><svg viewBox="0 0 22 30"><path d="M23 0L0 15L23 30z"/></svg><b data-r="togo"></b></span></div></div></div>
  <div class="z z-notes" data-r="notes"></div>
  <div class="z z-mid"><div class="cd off" data-r="cd"><div class="d" data-r="cdn"></div><div class="lm">${"<i></i>".repeat(5)}</div></div><div class="ban off" data-r="wrong">${__ctx.ml("dontcut").replace(/<path.*<\/svg>/, '<path d="M30 92V40a20 20 0 0 1 40 0V60" fill="none" stroke="currentColor" stroke-width="13"/><path d="M70 90L50 58h40z" fill="currentColor"/></svg>')}Wrong way</div>
    <div class="ban yellow off" data-r="stuck"><span class="k">${__ctx.ur("R")}</span><span class="p">Hold ${__ctx.dr("view")} View / Create</span>Back to the road <b>+10 s</b></div><div class="ban ink off" data-r="arr"><span class="k">${__ctx.ur("R")}</span><span class="p">Hold ${__ctx.dr("view")} View / Create</span><b data-r="arrT"></b></div><div class="ban off" data-r="pen"></div></div>
  <div class="z z-car off" data-r="car"><div class="ep carst">${__ctx.Pv}<ul data-r="parts"></ul></div></div>
  <div class="z z-sub"><span data-r="sub"></span><p class="tip off" data-r="tip"><i class="k">${__ctx.ur("Esc")}</i><i class="p">${__ctx.dr("start")}</i>You can abandon the stage from the pause menu</p></div>
  <div class="z z-dash"><div class="tells"><span class="tell off" data-r="tHand" style="--c:#c81e27">${__ctx.Nv}</span><span class="tell off" data-r="tAbs" style="--c:#ffc800;--k:#12181b">ABS</span><span class="tell off" data-r="tTc" style="--c:#ffc800;--k:#12181b">TC</span><span class="tell off" data-r="tLight" style="--c:#2c6fb3">${__ctx.mu("lights")}</span></div>
    <div class="warn">${Object.keys(F0)
            .map((C) => `<span class="tell off" data-r="w-${C}">${__ctx.mu(F0[C])}</span>`)
            .join("")}</div>
    <div class="ep dash"><div class="lamps" data-r="lamps">${N_.map((C) => `<i style="--c:${C}"></i>`).join("")}</div><div class="gear" data-r="gear">N</div><div class="spd"><b data-r="speed">0</b><span data-r="unit">km/h</span></div>
      <div class="rev" data-r="rev"><div class="bg"></div><div class="rd" data-r="red"></div><div class="clip"><div class="fl" data-r="fill"></div></div><div data-r="ticks"></div></div></div></div>`),
        s.append(t));
    let e = {};
    t.querySelectorAll("[data-r]").forEach((C) => {
        e[C.dataset.r] = C;
    });
    let i = [...e.lamps.children], n = [...e.cd.querySelectorAll(".lm i")], r = [...t.querySelectorAll(".plan [data-w]")], o = {}, a = {}, l = (C, A) => {
        o[C] !== A && ((o[C] = A), (e[C].textContent = A));
    }, h = (C, A, L) => {
        let O = C + "." + A;
        o[O] !== L && ((o[O] = L), e[C].classList.toggle(A, L));
    }, c = (C, A) => {
        o[C + "t"] !== A && ((o[C + "t"] = A), (e[C].style.transform = A));
    }, f = (C, A, L) => {
        (clearTimeout(a[C]), (a[C] = setTimeout(L, A)));
    }, u = null, p = 8, g = -1, m = "", d = new Map(), v = "kmh", x = [], b = -1, y = !1;
    function w(C, A) {
        let L = __ctx.So(C.tokens), O = document.createElement("div");
        O.className = "pn";
        let N, H = "", q = L.features
            .filter((j) => j !== L.kind)
            .slice(0, 1)
            .map((j) => __ctx.ml(j)), K = L.mods.find((j) => j === "tightens" || j === "opens"), W = K
            ? `<span class="m">${__ctx.Iv[K]}</span>${L.to ? `<span>${L.to}</span>` : ""}`
            : "", Y = L.words
            .filter((j, Z) => Z < L.mods.length && !/^(tightens|opens)/.test(j))
            .join(" ");
        return (L.kind === "corner"
            ? ((H = L.sev <= 2 ? "lo" : L.sev <= 4 ? "mid" : ""),
                (N = `<span>${L.sev ?? ""}</span>${W}${Y && !(W && q.length) ? `<small>${__ctx.Ce(Y)}</small>` : ""}${q.join("")}`))
            : (L.kind === "hairpin" || L.kind === "square") &&
                ((H = "lo"),
                    (N =
                        q.length || W
                            ? `<span style="font-size:calc(var(--u)*${(L.kind === "square", 30)});font-stretch:78%">${L.kind}</span>${W || q[0]}`
                            : null)),
            (O.innerHTML = `<div class="ar">${__ctx.Cv(L)}</div><div class="bt ${H} ${N == null ? "txt" : L.to && q.length ? "many" : ""}">${N ??
                [L.name, ...L.words]
                    .filter(Boolean)
                    .map(__ctx.Ce)
                    .join(L.name && L.words.length < 3 ? "<br>" : " ")}</div>`),
            { el: O, note: L, slot: A });
    }
    let S = [
        "translateX(0) scale(1)",
        "translateX(calc(var(--u)*206)) scale(.8)",
    ];
    function M(C) {
        let A = C.slice(0, 2), L = A.map((O) => O.id).join("|");
        if (L !== m) {
            m = L;
            let O = new Set(A.map((H) => H.id));
            for (let [H, q] of d)
                O.has(H) ||
                    ((q.el.style.transform =
                        "translateX(calc(var(--u)*-120)) scale(.7)"),
                        (q.el.style.opacity = 0),
                        d.delete(H),
                        setTimeout(() => q.el.remove(), 240));
            A.forEach((H, q) => {
                let K = d.get(H.id);
                (K ||
                    ((K = w(H, q)),
                        d.set(H.id, K),
                        (K.el.style.opacity = 0),
                        (K.el.style.transform = S[q].replace(/scale\(([\d.]+)\)/, "scale(.5)")),
                        e.notes.append(K.el),
                        K.el.offsetWidth),
                    (K.el.style.transform = S[q]),
                    (K.el.style.opacity = 1),
                    (K.el.style.zIndex = 3 - q));
            });
            let N = A[0] && d.get(A[0].id);
            T &&
                (T.style.visibility =
                    N && N.note.link && A[1] ? "visible" : "hidden");
        }
        if (A[0] && A[0].dist != null) {
            let O = Math.max(0, A[0].dist), N = O < 6
                ? "Now"
                : (O > 100 ? Math.round(O / 10) * 10 : Math.round(O / 5) * 5) +
                    " m";
            (o.nd !== N && ((o.nd = N), (_.textContent = N)),
                o.ndv !== !0 && ((o.ndv = !0), (_.style.visibility = "visible")));
        }
        else
            o.ndv !== !1 && ((o.ndv = !1), (_.style.visibility = "hidden"));
    }
    let _ = document.createElement("div");
    ((_.className = "nd"), e.notes.append(_));
    let T = document.createElement("div");
    ((T.className = "lk"),
        (T.innerHTML =
            '<svg viewBox="0 0 26 34" fill="none"><path d="M4 4l15 13L4 30" stroke="#101518" stroke-opacity=".88" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M4 4l15 13L4 30" stroke="currentColor" stroke-width="7"/></svg>'),
        (T.style.visibility = "hidden"),
        e.notes.append(T));
    let E = {
        el: t,
        begin(C) {
            u = C;
            for (let L in o)
                delete o[L];
            for (let L in a)
                clearTimeout(a[L]);
            m = "";
            for (let L of d.values())
                L.el.remove();
            (d.clear(),
                (b = -1),
                (y = !1),
                (g = -1),
                l("label", C.label || ""),
                l("stage", C.title || ""),
                (t.querySelector(".ck1 .st").style.display =
                    C.label || C.title ? "" : "none"));
            for (let L of [
                "split",
                "pen",
                "arr",
                "cd",
                "wrong",
                "stuck",
                "tip",
                "car",
                "rival",
                ...Object.keys(F0).map((O) => "w-" + O),
            ])
                (e[L].classList.remove("show"),
                    L !== "split" && e[L].classList.add("off"));
            let A = C.finishS - C.startS;
            ((e.spl.innerHTML = C.splits
                .map((L, O) => `<span class="sp" style="bottom:${(((L - C.startS) / A) * 100).toFixed(2)}%">${O + 1}</span>`)
                .join("")),
                (x = [...e.spl.children]),
                E.revs(C.redline || 7500, C.maxRpm),
                M([]));
        },
        revs(C, A) {
            ((p = Math.ceil((A || C + 300) / 1e3)),
                (e.ticks.innerHTML = Array.from({ length: p + 1 }, (L, O) => p > 8 && O % 2 && O !== p
                    ? ""
                    : `<span class="tk" style="left:${(O / p) * 100}%;${O === 0 ? "margin-left:0;text-align:left" : O === p ? "margin-left:calc(var(--u)*-40);text-align:right" : ""}">${O}</span>`).join("")),
                (e.red.style.width = Math.max(0, (1 - C / 1e3 / p) * 100) + "%"),
                u && (u.redline = C));
        },
        units(C) {
            ((v = C), l("unit", C === "mph" ? "mph" : "km/h"));
        },
        update(C) {
            (l("speed", String(Math.round(Math.abs(C.speed) * (v === "mph" ? 2.23694 : 3.6)))),
                l("gear", C.gear < 0 ? "R" : C.gear === 0 ? "N" : String(C.gear)));
            let A = (u && u.redline) || 7500, L = Math.min(1, C.rpm / 1e3 / p);
            c("fill", `scaleX(${L.toFixed(3)})`);
            let O = (C.rpm / A - 0.72) / 0.26, N = O >= 1 || C.limiter, H = N
                ? Math.floor((C.time ?? performance.now() / 1e3) * 14) % 2
                    ? 9
                    : 0
                : Math.max(0, Math.min(9, Math.ceil(O * 9)));
            if (H !== g) {
                g = H;
                for (let Y = 0; Y < 9; Y++) {
                    let j = Y < H;
                    o["l" + Y] !== j &&
                        ((o["l" + Y] = j), (i[Y].className = j ? "l" : ""));
                }
            }
            (h("gear", "cut", !!N),
                h("rev", "hot", !!N),
                h("tHand", "off", !C.handbrake),
                h("tAbs", "off", !C.abs),
                h("tTc", "off", !C.tc),
                h("tLight", "off", !C.lights));
            let q = C.phase !== "arrive" && C.phase !== "countdown";
            if ((l("clock", __ctx.ua(q ? (C.clock || 0) + (C.penalty || 0) : 0)),
                C.gap != null && q
                    ? (l("vs", __ctx.gl(C.gap)),
                        l("vsName", C.vsName || (u && u.vsName) || ""),
                        h("vs", "gain", C.gap < 0),
                        h("vs", "loss", C.gap > 0))
                    : C.penalty
                        ? (l("vsName", "Penalties"),
                            l("vs", __ctx.vl(C.penalty)),
                            h("vs", "gain", !1),
                            h("vs", "loss", !0))
                        : (l("vsName", C.vsName || (u && u.vsName) || ""), l("vs", "")),
                C.phase === "countdown")) {
                let Y = Math.max(1, Math.ceil(C.countdown));
                (h("cd", "off", !1),
                    h("cd", "away", !1),
                    l("cdn", String(Y)),
                    o.cdl !== Y &&
                        ((o.cdl = Y),
                            n.forEach((j, Z) => {
                                j.className = Z < Y ? "l" : "";
                            })));
            }
            else
                o["cd.off"] === !1 &&
                    o.cdl !== "go" &&
                    (C.phase === "running"
                        ? ((o.cdl = "go"),
                            h("cd", "away", !0),
                            l("cdn", "Go"),
                            f("cd", 900, () => h("cd", "off", !0)))
                        : h("cd", "off", !0));
            if (u && C.s != null) {
                let Y = u.finishS - u.startS, j = Math.max(0, Math.min(1, (C.s - u.startS) / Y)), Z = Math.round(j * 2e3) / 2e3;
                (c("me", `translateY(${(-Z * 100).toFixed(2)}%)`),
                    c("done", `scaleY(${Z.toFixed(4)})`));
                let $ = Math.max(0, u.finishS - Math.max(C.s, u.startS));
                (l("togo", $ >= 1e3
                    ? ($ / 1e3).toFixed(1) + " km"
                    : Math.round($ / 10) * 10 + " m"),
                    h("rival", "off", C.rivalS == null),
                    C.rivalS != null &&
                        c("rival", `translateY(${(-Math.max(0, Math.min(1, (C.rivalS - u.startS) / Y)) * 100).toFixed(1)}%)`));
            }
            (C.notes && M(C.notes), l("sub", C.subtitle || ""));
            let W = C.phase === "arrive";
            (h("arr", "off", !W),
                W &&
                    (h("arr", "plain", !C.overshoot),
                        l("arrT", C.overshoot
                            ? "Too far. Go back to the line"
                            : C.inBox
                                ? "Hold still"
                                : "Stop at the start line")),
                h("wrong", "off", !C.wrongWay),
                h("stuck", "off", !C.stuck || !!C.wrongWay),
                h("tip", "off", !C.parked),
                C.status && D(C.status),
                C.tyres && I(C.tyres, C.status));
        },
        event(C) {
            if (C.type === "split" || C.type === "finish") {
                let A = C.diff;
                (e.split.classList.remove("show", "loss", "flat", "gain"),
                    e.split.offsetWidth,
                    e.split.classList.add("show", A == null ? "flat" : A <= 0 ? "gain" : "loss"),
                    l("spA", C.finish ? "Finish" : "Split " + (C.index + 1)),
                    l("spB", A == null
                        ? C.pos
                            ? __ctx.pr(C.pos)
                            : ""
                        : __ctx.ua(C.time) + (C.pos ? "   " + __ctx.pr(C.pos) : "")),
                    l("spG", A == null ? __ctx.ua(C.time) : __ctx.gl(A)),
                    x[C.index] &&
                        A != null &&
                        x[C.index].classList.add(A <= 0 ? "gain" : "loss"),
                    C.finish ||
                        f("split", 5200, () => e.split.classList.remove("show")));
            }
            else
                C.type === "penalty"
                    ? k(`<b>+${C.sec} s</b> ${O_[C.kind] || __ctx.Ce(C.kind)}`, "")
                    : C.type === "retired"
                        ? k(__ctx.Ce(C.reason), "", 6e3)
                        : C.type === "message" && k(__ctx.Ce(C.text), C.tone || "ink", C.ms);
        },
        card: (C) => w(C, 0).el,
        reset() {
            E.begin(u || { splits: [], startS: 0, finishS: 1 });
        },
    };
    function k(C, A, L = 2600) {
        let O = e.pen;
        ((O.className = "ban " + A),
            (O.innerHTML = C),
            O.offsetWidth,
            O.classList.add("show"),
            (o["pen.off"] = !1),
            f("pen", L, () => {
                O.className = "ban off";
            }));
    }
    function z(C, A) {
        (h(C, "off", !A), h(C, "red", A > 1), h(C, "hurry", A > 2));
    }
    function D(C) {
        let A = C.h, L = C.dead ? 2 : 3, O = Math.max(A.brake_FL || 0, A.brake_FR || 0, A.brake_RL || 0, A.brake_RR || 0);
        ((y = C.temp > (y ? 100 : 105)),
            z("w-temp", y || C.coolant < 0.3 ? (C.temp > 116 ? L : C.temp > 108 ? 2 : 1) : 0),
            z("w-oil", C.oil < 0.35 || C.bearing > 0.45
                ? L
                : C.dead || C.stalled
                    ? 2
                    : C.oil < 0.65
                        ? 1
                        : 0),
            z("w-battery", C.stalled
                ? A.battery >= 0.85
                    ? 3
                    : 2
                : C.dead || A.battery >= 0.85
                    ? 2
                    : A.battery > 0.5
                        ? 1
                        : 0),
            z("w-fuel", C.dead === "fuel" ? 2 : C.fuel < 0.12 ? L : C.fuel < 0.4 ? 1 : 0),
            z("w-brake", C.fluid < 0.55 ? 2 : C.fluid < 0.85 || O > 0.7 ? 1 : 0),
            z("w-gear", C.stuck || A.gearbox >= 0.97 ? 2 : A.gearbox > 0.3 ? 1 : 0),
            z("w-tyre", C.lost[0] || C.lost[1] || C.lost[2] || C.lost[3]
                ? 2
                : C.flat[0] ||
                    C.flat[1] ||
                    C.flat[2] ||
                    C.flat[3] ||
                    (C.rub &&
                        (C.rub[0] > 0.02 ||
                            C.rub[1] > 0.02 ||
                            C.rub[2] > 0.02 ||
                            C.rub[3] > 0.02))
                    ? 1
                    : 0));
    }
    let R = [0, 0, 0, 0];
    function I(C, A) {
        let L = 0;
        for (let K = 0; K < 4; K++) {
            let W = C[K] || 0;
            L =
                L * 6 +
                    (A && A.lost[K]
                        ? 5
                        : W.punctured || (A && A.flat[K])
                            ? 4
                            : A && A.rub && A.rub[K] > 0.02
                                ? 3
                                : W.wear > 0.85
                                    ? 2
                                    : W.wear > 0.6
                                        ? 1
                                        : 0);
        }
        if (L === b)
            return;
        let O = b < 0, N = [];
        b = L;
        let H = 0, q = -1;
        for (let K = 3; K >= 0; K--, L = Math.floor(L / 6)) {
            let W = L % 6;
            (r[K].setAttribute("class", ["", "w1", "w2", "w1", "w2", "gone"][W]),
                W > 2
                    ? (N.unshift(`<li class="w${W > 3 ? 2 : 1}"><span>${Iu[K]}</span><b>${["Rubbing", "Flat", "Gone"][W - 3]}</b></li>`),
                        W > R[K] && (q < 0 || W > R[q]) && (q = K))
                    : (H = Math.max(H, W)),
                (R[K] = W));
        }
        (H &&
            N.length < 4 &&
            N.push(`<li class="w${H}"><span>Tyres</span><b>Worn</b></li>`),
            (e.parts.innerHTML = N.join("")),
            h("car", "off", !N.length),
            q >= 0 &&
                !O &&
                k(R[q] > 4
                    ? `<b>${Iu[q]} wheel gone</b>`
                    : R[q] < 4
                        ? `<b>${Iu[q]} tyre rubbing</b> It wears through at speed`
                        : `<b>${Iu[q]} tyre flat</b> ${q < 2 ? "Steering is weaker" : "The back slides more"}`, "yellow", 4500));
    }
    return E;
}
__ctx.createHudDom = createHudDom;
async function v2(s, t, e = document.getElementById("boot"), i = 16) {
    let n = s.cloneNode(!1), r = () => new Promise((a) => {
        let l = setTimeout(a, 120);
        requestAnimationFrame(() => {
            (clearTimeout(l), setTimeout(a, 0));
        });
    }), o = e && e.style.background;
    (n.removeAttribute("id"),
        n.setAttribute("aria-hidden", "true"),
        n.classList.remove("hidden"),
        (n.style.cssText +=
            ";position:fixed;inset:0;z-index:49;pointer-events:none"),
        e
            ? (e.style.background = "rgba(12,16,18,.992)")
            : (n.style.opacity = 0.012),
        document.body.append(n));
    try {
        let a = createHudDom(n), l = new Set(), h = (t.notes || []).filter((g) => {
            let m = g.tokens.filter((d) => !/^\d{2,}$/.test(d)).join();
            return !l.has(m) && l.add(m);
        }), c = t.finishS - t.startS;
        a.begin({
            label: "Stage 1234567890",
            title: "",
            startS: t.startS,
            finishS: t.finishS,
            splits: [t.startS + c * 0.3, t.startS + c * 0.6],
            redline: 7e3,
            maxRpm: 7600,
            vsName: "Best",
        });
        let f = document.createElement("div");
        ((f.className = "z z-notes"), a.el.append(f), await r());
        let u = h.map((g) => a.card(g));
        u.forEach((g, m) => {
            g.style.transform = `translate(calc(var(--u)*${((m % 9) - 4) * 200}),calc(var(--u)*${270 + (((m / 9) | 0) % 3) * 90})) scale(${m & 1 ? 0.8 : 1})`;
        });
        for (let g = 0; g < i; g++) {
            f.replaceChildren(...u.slice((g * 9) % u.length).slice(0, 9));
            let m = g > 4, d = [
                102, 134, 56, 78, 90, 123, 145, 67, 89, 101, 112, 48, 159, 176, 7,
                0,
            ][g % 16], v = g >> 2;
            (a.update({
                speed: d / 3.6,
                gear: (g % 8) - 1,
                rpm: 800 + (g / i) * 7e3,
                limiter: g === i - 3,
                handbrake: g > 2 && g < 12,
                abs: g > 3,
                tc: g > 4,
                lights: g > 5,
                time: g / 14,
                clock: 61.23 * g + g * 0.47,
                penalty: 0,
                phase: m ? "running" : "countdown",
                countdown: 5 - g,
                gap: m ? (g % 2 ? 1.5 : -2.7) * g : null,
                vsName: "Best",
                s: t.startS + (c * g) / i,
                rivalS: t.startS + (c * (g + 1)) / i,
                notes: [v, v + 1]
                    .map((x) => ({ k: x, n: h[(x * 5) % h.length] }))
                    .filter((x) => x.n)
                    .map((x) => ({ id: x.k, tokens: x.n.tokens, dist: 180 - g * 10 })),
                subtitle: g > 8 ? "Right four tightens three into left two" : "",
                wrongWay: g === 7,
                stuck: g === 8 || g === 9,
                parked: g > 12,
                status: g > 5
                    ? {
                        h: { battery: g > 9 ? 0.9 : 0.6, gearbox: g > 9 ? 1 : 0.4 },
                        temp: g > 9 ? 120 : 107,
                        coolant: 1,
                        oil: g > 9 ? 0.1 : 0.5,
                        fuel: g > 9 ? 0.05 : 0.3,
                        fluid: g > 9 ? 0.5 : 0.7,
                        bearing: 0,
                        dead: "",
                        stalled: !1,
                        stuck: !1,
                        lost: [0, 0, g > 9, 0],
                        flat: [1, 0, 0, 0],
                    }
                    : null,
                tyres: g > 5 ? [{ punctured: !0 }, { wear: 0.7 }, {}, {}] : null,
            }),
                (g === 5 || g === 9) &&
                    a.event({
                        type: "split",
                        index: g === 5 ? 0 : 1,
                        diff: g === 5 ? -1.4 : 2.6,
                        time: 123.45,
                        pos: 3,
                    }),
                g === 7 && a.event({ type: "penalty", sec: 10, kind: "cut" }),
                await r(),
                await r());
        }
        let p = performance.now();
        for (; performance.now() - p < 420;)
            await r();
    }
    finally {
        (n.remove(), e && (e.style.background = o));
    }
}
__ctx.v2 = v2;
__ctx.Lu = class {
    constructor(t) {
        ((this.sound = t),
            (this.root = null),
            (this.on = null),
            (this.last = {}));
    }
    attach(t, e) {
        this.root = t;
        let i = this.items();
        this.set(i.find((n) => n.dataset.id === e) ||
            i.find((n) => n.hasAttribute("data-first")) ||
            i[0] ||
            null, !0);
    }
    items() {
        return this.root
            ? [...this.root.querySelectorAll(".nav:not([disabled])")].filter((t) => t.offsetParent !== null || t.getClientRects().length)
            : [];
    }
    set(t, e, i) {
        if ((t === this.on && t && t.classList.contains("on")) ||
            (this.on && this.on.classList.remove("on"), (this.on = t), !t))
            return !1;
        (t.classList.add("on"), i || this.reveal(t));
        let n = t.closest("[data-side]");
        return (n && (this.last[n.dataset.side] = t.dataset.id),
            e || this.sound("move"),
            this.onmove && this.onmove(t),
            !0);
    }
    reveal(t) {
        let e = t.closest(".scroll");
        if (!e)
            return;
        let i = t.getBoundingClientRect(), n = e.getBoundingClientRect(), r = i.height / 2;
        i.top - r < n.top
            ? (e.scrollTop -= Math.ceil(n.top - i.top + r))
            : i.bottom + r > n.bottom &&
                (e.scrollTop += Math.ceil(i.bottom + r - n.bottom));
    }
    move(t) {
        let e = this.items();
        if (!e.length)
            return !1;
        if (!this.on || !e.includes(this.on))
            return this.set(e[0]);
        let i = this.on.getBoundingClientRect(), n = t === "up" || t === "down", r = t === "down" || t === "right" ? 1 : -1, o = null, a = 1e9, l = this.on.closest("[data-side]");
        if (l && !n) {
            let h = (u) => u.getBoundingClientRect().left, c = [...this.root.querySelectorAll("[data-side]")].find((u) => (h(u) - h(l)) * r > 0), f = c ? e.filter((u) => c.contains(u)) : [];
            return f.length
                ? this.set(f.find((u) => u.dataset.id === this.last[c.dataset.side]) ||
                    f.find((u) => u.hasAttribute("data-first")) ||
                    f.find((u) => u.classList.contains("sel")) ||
                    f[0])
                : !1;
        }
        l && (e = e.filter((h) => l.contains(h)));
        for (let h of e) {
            if (h === this.on)
                continue;
            let c = h.getBoundingClientRect(), f = h.closest(".scroll");
            if (f && !f.contains(this.on)) {
                let v = f.getBoundingClientRect(), x = Math.max(c.top, v.top), b = Math.min(c.bottom, v.bottom);
                if (b - x < 2)
                    continue;
                c = {
                    left: c.left,
                    right: c.right,
                    width: c.width,
                    top: x,
                    bottom: b,
                    height: b - x,
                };
            }
            let u = n
                ? r > 0
                    ? c.top - i.bottom
                    : i.top - c.bottom
                : r > 0
                    ? c.left - i.right
                    : i.left - c.right;
            if (u < -Math.min(n ? i.height : i.width, n ? c.height : c.width) * 0.5)
                continue;
            let p = n
                ? Math.min(i.right, c.right) - Math.max(i.left, c.left)
                : Math.min(i.bottom, c.bottom) - Math.max(i.top, c.top), g = p > 0 ? 0 : -p, m = Math.abs(n
                ? (i.left + i.right - c.left - c.right) / 2
                : (i.top + i.bottom - c.top - c.bottom) / 2), d = Math.max(0, u) + g * 3.5 + m * 0.02;
            d < a && ((a = d), (o = h));
        }
        if (o)
            return this.set(o);
        if (n && this.on.closest("[data-wrap]")) {
            let h = [
                ...this.on
                    .closest("[data-wrap]")
                    .querySelectorAll(".nav:not([disabled])"),
            ];
            if (h.length > 1)
                return this.set(r > 0 ? h[0] : h[h.length - 1]);
        }
        return !1;
    }
};
__ctx.KEY_BINDINGS = {
    ArrowUp: "gas",
    KeyW: "gas",
    ArrowDown: "brake",
    KeyS: "brake",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    Space: "hand",
};
__ctx.x2 = {
    KeyC: "camera",
    KeyR: "reset",
    KeyL: "lights",
    KeyH: "hide",
    KeyP: "pause",
    Escape: "pause",
    KeyV: "replayCamera",
    KeyE: "gearUp",
    KeyQ: "gearDown",
    KeyF: "photo",
};
__ctx.M2 = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    Enter: "ok",
    NumpadEnter: "ok",
    Space: "ok",
    Escape: "back",
    Backspace: "back",
    KeyQ: "prev",
    KeyE: "next",
    PageUp: "prev",
    PageDown: "next",
    KeyX: "x",
    KeyY: "y",
    KeyH: "hide",
};
__ctx.U_ = {
    ...__ctx.M2,
    KeyV: "replayCamera",
    KeyC: "replayCamera",
    KeyF: "free",
    KeyP: "ok",
    KeyR: "restart",
};
__ctx.B_ = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    Enter: "ok",
    Escape: "back",
    KeyH: "hide",
};
__ctx.y2 = { KeyH: "hide", Space: "play", Enter: "play", KeyR: "restart" };
__ctx.H_ = {
    0: "play",
    1: "back",
    2: "back",
    4: "back5",
    5: "ahead5",
    8: "hide",
    14: "back1",
    15: "ahead1",
};
__ctx.b2 = ["up", "down", "left", "right"];
__ctx.w2 = 0.5;
__ctx.V_ = {
    3: "camera",
    4: "gearDown",
    5: "gearUp",
    9: "pause",
    12: "lights",
    13: "hide",
    14: "photo",
};
__ctx.W_ = {
    0: "ok",
    1: "back",
    2: "x",
    3: "y",
    4: "prev",
    5: "next",
    9: "start",
    8: "hide",
    12: "up",
    13: "down",
    14: "left",
    15: "right",
};
__ctx.N0 = (s, t, e) => (s < t ? t : s > e ? e : s);
__ctx.th = (s, t, e) => (s < t ? Math.min(t, s + e) : Math.max(t, s - e));
}
