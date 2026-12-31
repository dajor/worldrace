// @ts-nocheck
export function init(__ctx: any): void {
function createAutomationApi(s) {
    let { flow: t, ui: e, theatre: i, store: n, stats: r } = s, o = (c) => new Promise((f) => setTimeout(f, c)), a = async (c, f = 24e4) => {
        let u = performance.now();
        for (; !c();) {
            if (performance.now() - u > f)
                throw new Error("waited too long for " + c);
            await o(15);
        }
    }, l = (c) => (Number.isFinite(c) ? +c.toFixed(3) : null), h = {
        ready: !1,
        ai: !1,
        skill: 0.85,
        noIntro: !1,
        always: !1,
        stay: !1,
        g: s,
        run: s.run,
        flow: t,
        ui: e,
        theatre: i,
        input: s.input,
        audio: s.audio,
        store: n,
        credits: s.credits,
        step(c = 1 / 60, { hz: f = 60, paint: u = "last" } = {}) {
            let p = Math.max(1, Math.round(c * f));
            for (let g = 0; g < p; g++)
                s.frame(1 / f, u === "all" ||
                    (u === "last" &&
                        (g === p - 1 || (g > p - 1 - 2.5 * f && "move"))));
            return h.state();
        },
        paint() {
            s.frame(0, !0);
        },
        state() {
            let c = s.actor, f = t.run, u = s.drive, p = s.player, g = c && c.v, m = i.spec;
            return {
                page: e.screen,
                mode: s.mode,
                paused: s.paused,
                building: i.building,
                camera: i.cams && i.cams.mode,
                view: i.cams && i.cams.view,
                spec: m && { ...m },
                builds: { ...i.builds },
                car: g && {
                    s: l(c.s),
                    d: l(c.d),
                    speed: l(g.speed),
                    gear: g.engine.gear,
                    rpm: Math.round(g.engine.rpm),
                    pos: [...g.pos].map(l),
                    hold: g.hold,
                    damage: { ...g.damage },
                    up: l(g.upY),
                    lights: s.lights,
                },
                run: f && {
                    phase: f.phase,
                    clock: l(f.clock),
                    countdown: l(f.countdown),
                    penalty: f.penalty,
                    splits: f.splits.map((d) => d.time),
                    resets: f.resets,
                },
                drive: u && {
                    t: l(u.t),
                    auto: u.auto,
                    ghost: !!u.ghost,
                    calls: u.voice.calls,
                    dropped: u.voice.dropped,
                    ghostSamples: u.ghostRec.n,
                },
                replay: p && {
                    time: l(p.time),
                    duration: l(p.duration),
                    playing: p.playing,
                },
            };
        },
        stats: () => r.summary(),
        overlay: (c) => r.toggle(c),
        memory() {
            let c = s.renderer.info, f = performance.memory;
            return {
                geometries: c.memory.geometries,
                textures: c.memory.textures,
                programs: (c.programs || []).length,
                heap: f ? Math.round(f.usedJSHeapSize / 1048576) : null,
                files: Math.round(s.assets.held / 1048576),
                draws: c.render.calls,
                triangles: c.render.triangles,
            };
        },
        cam(c) {
            s.setCam(c || null);
        },
        lights: s.setLights,
        jump(c) {
            let f = t.run, u = t.stage, p = s.drive, g = s.actor, m = p.spec;
            if (!f)
                throw new Error("no stage is running");
            (f.phase === "arrive" && f.begin(),
                (f.phase = "running"),
                (f.countdown = 0));
            let d = __ctx.Kl(m), v = __ctx.eh(u, d);
            if (((f.maxS = c + f.rules.resetBack),
                !f.reset({ s: f.maxS, d: 0, speed: 0 })))
                throw new Error("jump: too soon after the last reset");
            for (f.penalties.pop(),
                f.penalty -= f.rules.resetPenalty,
                f.resets--,
                f.maxS = c,
                f.clock = v(c) || 0; f.nextLine < 3 && u.splits[f.nextLine] < c;) {
                let b = f.nextLine++;
                f.splits.push({
                    index: b,
                    finish: !1,
                    time: Math.round(d.splits[b] * 10) / 10,
                    missed: !1,
                    diff: 0,
                    versus: null,
                    diffBest: null,
                    pos: null,
                });
            }
            return (f.drain(),
                (g.v.hold = !1),
                g.v.reset(c, 0),
                g.live.snap(),
                (g.s = c),
                g.brain && g.brain.reset(),
                p.voice.reset(c),
                (p.intro = 99),
                i.cams.snap(),
                h.state());
        },
        async drive(c = {}) {
            let f = {
                course: "forest",
                reverse: !1,
                condition: "evening",
                car: "halden",
                level: "national",
                ...c,
            };
            ((f.condition = (() => {
                let ids = Object.keys(__ctx.COURSES[f.course].conditions);
                return ids.includes(f.condition) ? f.condition : ids[0];
            })()),
                (f.tyre ||= __ctx.defaultTyreForCondition(f.course, f.condition)),
                c.ai != null && (h.ai = !!c.ai),
                f.livery && (t.me.livery[f.car] = f.livery),
                t.handle({ type: "drive", ...f }),
                await a(() => e.screen === "briefing"));
            let u = h.noIntro;
            return (c.s != null && (h.noIntro = !0),
                t.handle({ type: "go", tyre: f.tyre }),
                (h.noIntro = u),
                c.s != null && h.jump(+c.s),
                c.t && h.step(+c.t, { paint: "last" }),
                h.state());
        },
        toFinish(c = 160) {
            let f = t.stage;
            ((h.ai = !0), (s.drive.auto = !0), h.jump(f.finishS - c));
            for (let u = 0; u < 40 && e.screen === "hud"; u++)
                h.step(1, { paint: "none" });
            return e.screen;
        },
        async page(c) {
            let f = e.screen;
            if ([
                "title",
                "menu",
                "garage",
                "select",
                "weekend",
                "settings",
                "controls",
            ].includes(c))
                return (t.go(c), await a(() => !i.building), e.screen);
            if (c === "credits")
                return (s.credits.open(), c);
            if (["service", "podium", "standings"].includes(c)) {
                let u = __ctx.createRallyWeekend({
                    mode: "weekend",
                    car: t.me.car,
                    level: t.me.level,
                    seed: 7,
                    refTime: __ctx.Kl,
                    stageInfo: __ctx.Zl,
                    driver: { driver: "You", num: 27 },
                }), p = c === "podium" ? u.stages.length : 2;
                for (let g = 0; g < p; g++) {
                    let m = u.stage, d = __ctx.Kl({
                        car: u.options.car,
                        course: m.course,
                        reverse: m.reverse,
                        condition: m.condition,
                    }), v = 1.03 + 0.01 * g, x = +(d.time * v).toFixed(1);
                    (u.finishStage({
                        status: "done",
                        clock: x,
                        time: x,
                        splits: d.splits.map((b) => +(b * v).toFixed(1)),
                        penalty: 0,
                        penalties: [],
                        missed: [],
                        topSpeed: 45,
                        distance: 9e3,
                        avgSpeed: 28,
                        resets: 0,
                        longStops: 0,
                        reason: null,
                        damage: {
                            engine: 0.1,
                            gearbox: 0,
                            suspension: 0.3,
                            steering: 0.1,
                            body: 0.5,
                            lights: 0,
                        },
                        punctures: 0,
                    }),
                        g < p - 1 &&
                            u.leaveService({
                                repairs: u.service().suggested,
                                tyre: u.service().tyre,
                                setup: u.service().setup,
                            }));
                }
                return (n.saveWeekend(u.toJSON()),
                    t.handle({ type: "weekend-continue" }),
                    c === "standings" && t.go("standings"),
                    e.screen);
            }
            return c === "briefing"
                ? (t.handle({
                    type: "drive",
                    ...t.me.single,
                    car: t.me.car,
                    level: t.me.level,
                }),
                    await a(() => e.screen === "briefing"),
                    c)
                : c === "replay" && f === "results"
                    ? (t.handle({ type: "replay" }), e.screen)
                    : (t.run ||
                        (await h.drive({
                            ...t.me.single,
                            car: t.me.car,
                            ai: !0,
                            s: 1200,
                            t: 12,
                        })),
                        c === "hud"
                            ? e.screen
                            : c === "pause"
                                ? (t.handle({ type: "command", name: "pause" }), e.screen)
                                : c === "photo"
                                    ? (t.handle({ type: "command", name: "photo" }), e.screen)
                                    : (h.toFinish(300),
                                        c === "replay" && t.handle({ type: "replay" }),
                                        e.screen));
        },
        fromHash(c) {
            if ((c.has("f3") && r.toggle(!0),
                c.has("ai") && (h.ai = c.get("ai") !== "0"),
                c.has("skill") && (h.skill = +c.get("skill")),
                (c.has("freeze") || c.has("stay")) && (h.stay = !0),
                !c.has("drive")))
                return null;
            let [f = "forest", u = "fwd", p = "", g = "halden"] = c
                .get("drive")
                .split(","), m = __ctx.COURSES[f] && Object.keys(__ctx.COURSES[f].conditions);
            if (!m)
                throw new Error(`No course called ${f}`);
            let d = {
                course: f,
                reverse: u === "rev",
                condition: m.includes(p) ? p : m[0],
                car: g,
                ai: h.ai,
            };
            for (let v of ["tyre", "livery", "level"])
                c.has(v) && (d[v] = c.get(v));
            for (let v of ["s", "t"])
                c.has(v) && (d[v] = +c.get(v));
            return d;
        },
        async enter(c, f) {
            (await h.drive(c),
                f.has("cam") && h.cam(f.get("cam")),
                f.has("lights") && h.lights(f.get("lights") !== "0"),
                f.get("hud") === "0" && e.hide(!0),
                (f.has("freeze") || f.has("still")) &&
                    (s.resize(), s.frame(1 / 60, !0), s.frame(1 / 60, !0)));
        },
    };
    return h;
}
__ctx.createAutomationApi = createAutomationApi;
__ctx.tr = 1 / 120;
__ctx.p4 = 0.1;
__ctx.Jl = 6.5;
__ctx.m4 = 2.05;
__ctx.oo = (s, t, e) => (s < t ? t : s > e ? e : s);
__ctx.g4 = {
    chase: "Behind, near",
    far: "Behind, far",
    bonnet: "Bonnet",
    driver: "Driver",
    bumper: "Bumper",
};
__ctx.Ab = (s) => (s === "driver" ? "cockpit" : s);
__ctx.v4 = (s) => (s === "cockpit" ? "driver" : s);
__ctx.Rb = (s) => document.getElementById(s);
}
