// @ts-nocheck
export function init(__ctx: any): void {
async function x4() {
    let s = __ctx.Rb("app"), t = __ctx.Rb("view"), e = new URLSearchParams(location.hash.slice(1)), i;
    if (!document.createElement("canvas").getContext("webgl2"))
        return __ctx.x1();
    try {
        i = new __ctx.lu({
            canvas: t,
            antialias: !1,
            alpha: !1,
            stencil: !1,
            powerPreference: "high-performance",
        });
    }
    catch (st) {
        return __ctx.ro(st);
    }
    ((i.toneMapping = __ctx.ms),
        (i.outputColorSpace = __ctx.Ri),
        (i.shadowMap.enabled = !0),
        (i.shadowMap.type = __ctx.Ic),
        i.setPixelRatio(1),
        (i.info.autoReset = !1),
        (i.debug.checkShaderErrors = e.has("check")),
        t.addEventListener("webglcontextlost", (st) => {
            (st.preventDefault(), (m = !1));
            if (__ctx.onGfxContextLost)
                __ctx.onGfxContextLost(st);
            else
                __ctx.ro(new Error("The graphics driver stopped (context lost)"), "graphics");
        }),
        __ctx.Ea.progress(0.02, "Reading files"),
        __ctx.ub());
    let n = __ctx.createAssetStore();
    await n.load((st) => __ctx.Ea.progress(0.02 + st * 0.28));
    let r = __ctx.createGameStore(e.has("fresh") ? null : void 0), o = r.settings();
    (o.quality || (o.quality = __ctx.hb(i.getContext())),
        e.get("q") && (o.quality = e.get("q")));
    let a = __ctx.lb({ store: r, say: (st) => vt && vt.toast(st, 6e3) }), l = __ctx.createInputManager({ navigatorRef: a.navigator }), h = new __ctx.id(), c = __ctx.createPerfStatsOverlay(document.body, () => Tt()), f = { w: 0, h: 0, css: 0 }, u = __ctx.createDynamicResolutionScaler(), p = !1, g = __ctx.g1(o.quality || "high"), m = !1, d = 0, v = 0, x = !1, b = __ctx.createPostProcessor({ renderer: i, quality: g }), y = __ctx.createTheatre({
        renderer: i,
        assets: n,
        quality: () => g,
        onCut: () => {
            ((S = null), (_ = null));
        },
        onCar: () => ft(),
    }), w = "still", S = null, M = null, _ = null, T = !1, E = !1, k = !1, z = 0, D = "", R = !1, I = 0, C = 0, A = 1 / 0, L = null, O = null, N = null, H = __ctx.Nm({ hz: 30, minutes: 15 }), q = {
        cam: 0,
        wear0: null,
        wear1: null,
        loop: null,
        mine: !1,
        over: !1,
        hold: !1,
        want: null,
        go: !1,
    }, K = new Map(), W = { s: 0, d: 0 }, Y = { dx: 0, dy: 0, dz: 0 }, j = { x: 0, y: 0, back: !1 }, Z = new __ctx._t(), $ = [1, 0, 0], Q = () => vt.settings, J = new Map();
    function lt(st, Lt, Pt = 0.85) {
        let $t = `${st.id}|${Lt}|${Pt}`;
        (K.stage !== y.stage && (K.clear(), (K.stage = y.stage)),
            K.has($t) ||
                K.set($t, new __ctx.qu(y.stage, st, { skill: Pt, tyre: __ctx.TYRE_COMPOUNDS[Lt] })));
        let ae = K.get($t);
        return (ae.reset(), ae);
    }
    function et(st, { d: Lt = 0, tyre: Pt, hold: $t = !1, ai: ae = null, setup: ce = null, damage: Ne = null, } = {}) {
        let Le = __ctx._a(y.spec.car), Oe = Pt || __ctx.defaultTyreForCondition(y.spec.course, y.spec.condition), Ve = y.damage, se = new __ctx.VehiclePhysics(Le, y.stage, __ctx.yu(Q()), Ve ? Ve.json : void 0);
        (Ve && se.dmg.fit(Ve.data, y.car.without),
            se.setTyre(__ctx.TYRE_COMPOUNDS[Oe]),
            ce && se.applySetup(__ctx.d2(ce)),
            Ne && Ne.car && se.setDamage(Ne.car, Ne.fixed),
            (se.hold = $t),
            se.reset(st, Lt));
        let pe = __ctx.Xy(se);
        return ((S = {
            v: se,
            live: pe,
            car: Le,
            tyre: Oe,
            ai: ae,
            acc: 0,
            s: st,
            d: Lt,
            still: 0,
            brain: ae ? lt(Le, Oe, ae) : null,
        }),
            y.stage.project(se.pos[0], se.pos[2], st, W),
            y.cams.snap && y.cams.snap(),
            S);
    }
    let B = {
        steer: 0,
        throttle: 0,
        brake: 0,
        handbrake: 0,
        clutch: 0,
        gearUp: !1,
        gearDown: !1,
        analog: !0,
        raw: !1,
    }, xt = { ...B }, yt = new Map();
    function it() {
        let st = y.stage;
        if (yt.has(st))
            return yt.get(st);
        let Lt = st.startS + 60, Pt = 1e9;
        for (let $t = st.startS + 24; $t < Math.min(st.n - 20, st.startS + 700); $t += 6) {
            let ae = 0;
            st.solids(st.x[$t], st.z[$t], 11, (Ne) => {
                Ne.y + Ne.h > st.y[$t] + 0.8 &&
                    (ae +=
                        Math.hypot(Ne.x - st.x[$t], Ne.z - st.z[$t]) < 9.4 ? 1 : 0.3);
            });
            let ce = Math.abs(st.y[$t + 3] - st.y[$t - 3]) / 6 +
                Math.abs(st.bank ? st.bank[$t] : 0);
            ((ae += ce * 14 + ($t - st.startS) * 0.001),
                ae < Pt && ((Pt = ae), (Lt = $t)));
        }
        return (yt.clear(), yt.set(st, Lt), Lt);
    }
    function at(st, Lt = null) {
        let Pt = y.stage;
        (et(__ctx.oo(st, 3, Pt.n - 4), { hold: !0, damage: Lt }),
            (R = !!y.world.look.night));
    }
    function dt() {
        let st = y.stage;
        et(st.startS + 40 + Math.random() * (st.finishS - st.startS - 1200), {
            ai: 0.8,
        });
        let Lt = S;
        for (let Pt = 0; Pt < 700; Pt++)
            Lt.v.step(__ctx.tr, Lt.brain.control(Lt.v, __ctx.tr));
        ((Lt.v.events.length = 0),
            Lt.live.snap(),
            (z = 0),
            (R = !!y.world.look.night));
    }
    function ft() {
        w === "drive" ||
            w === "replay" ||
            ((S = null), w === "rerun" && (w = "attract"));
    }
    function Vt() {
        let st = y.stage;
        (w === "attract"
            ? dt()
            : w === "garage"
                ? at(it())
                : w === "service"
                    ? at(it(), O)
                    : w === "grid"
                        ? at(st.startS - __ctx.m4 - 1)
                        : w === "podium" && at(st.startS + 4),
            y.fx && y.fx.reset(),
            (w === "garage" || w === "attract") && y.car.clean());
    }
    let It = (st) => {
        st !== w &&
            ((w = st),
                st !== "drive" &&
                    st !== "replay" &&
                    st !== "rerun" &&
                    ((S = null), (_ = null)));
    };
    function G(st, Lt) {
        let { car: Pt, fx: $t, world: ae } = y, ce = st.strength || 0;
        ((Lt || w === "replay") && h.event(st),
            $t.event(st),
            Lt && M && M.voice.event(st),
            st.type === "hit"
                ? (st.solid &&
                    (st.solid.down || st.launch) &&
                    ae.hit(st.solid, st.launch || (S ? S.v.vel : [0, 0, 0])),
                    Lt &&
                        ((I = Math.max(I, ce > 0.25 ? Math.min(1, ce * 1.2) : 0)),
                            l.bump(0.25 + 0.75 * ce, 110 + 260 * ce)))
                : Lt && st.type === "land"
                    ? l.bump(0.2 + 0.8 * ce, 90 + 160 * ce)
                    : Lt && st.type === "scrape" && l.bump(0.15 + 0.3 * ce, 60));
    }
    function P(st, Lt, Pt) {
        let $t = S, ae = performance.now();
        $t.acc += st;
        let ce = 0;
        for (; $t.acc >= __ctx.tr - 1e-9;) {
            $t.acc -= __ctx.tr;
            let Ne = Lt(ce);
            if (($t.v.step(__ctx.tr, Ne),
                $t.live.take(),
                ce++,
                Pt && Pt(),
                $t.v.events.length)) {
                for (let Le of $t.v.events)
                    Pt && G(Le, !0);
                $t.v.events.length = 0;
            }
        }
        return ($t.acc < 0 && ($t.acc = 0),
            $t.live.blend($t.acc / __ctx.tr),
            y.stage.project($t.v.pos[0], $t.v.pos[2], $t.s, W),
            ($t.s = W.s),
            ($t.d = W.d),
            (c.part.sim = c.part.sim * 0.95 + (performance.now() - ae) * 0.05),
            ce);
    }
    let F = {
        speed: 0,
        gear: 0,
        rpm: 0,
        limiter: !1,
        handbrake: !1,
        abs: !1,
        tc: !1,
        lights: !1,
        s: 0,
        d: 0,
        vs: 0,
        up: 1,
        notes: [],
        subtitle: "",
        remark: "",
        status: null,
        rwd: !1,
        tyres: [0, 1, 2, 3].map(() => ({ wear: 0, punctured: !1 })),
        time: 0,
    };
    function X(st) {
        let Lt = st.v, Pt = F, $t = y.stage, ae = __ctx.oo(Math.round(st.s), 0, $t.n - 1);
        ((Pt.speed = Lt.speed),
            (Pt.gear = Lt.engine.gear),
            (Pt.rpm = Lt.engine.rpm),
            (Pt.limiter = Lt.engine.limiter),
            (Pt.handbrake = Lt.handbrake > 0.4 || Lt.hold),
            (Pt.tc = Lt.tcF < 0.93 && Lt.engine.throttle > 0.1),
            (Pt.abs =
                Lt.brake > 0.1 &&
                    Lt.speed > 3 &&
                    Math.min(Lt.absF[0], Lt.absF[1], Lt.absF[2], Lt.absF[3]) < 0.93),
            (Pt.lights = R),
            (Pt.s = st.s),
            (Pt.d = st.d),
            (Pt.vs = Lt.vel[0] * $t.tx[ae] + Lt.vel[2] * $t.tz[ae]),
            (Pt.up = Lt.upY),
            (Pt.status = st.live.status),
            (Pt.rwd = Lt.car.diff.split === 0),
            (Pt.time = v));
        for (let ce = 0; ce < 4; ce++)
            ((Pt.tyres[ce].wear = Lt.wheels[ce].wear || 0),
                (Pt.tyres[ce].punctured = !!Lt.wheels[ce].punctured));
        return Pt;
    }
    function tt(st, Lt, Pt) {
        if (y.stage !== st || !y.car)
            throw new Error("The stage is not ready");
        let $t = !!(M && M.key === __ctx.As(Lt) && w === "drive"), ae = M ? M.auto : re.ai;
        ((_ = null),
            (T = E = k = !1),
            y.restoreProps(),
            (w = "drive"),
            et(Pt.startSpot, {
                tyre: Lt.tyre,
                hold: !0,
                setup: Lt.setup || __ctx.Qc(),
                damage: Lt.damage,
                ai: null,
            }),
            (S.brain = null),
            y.car.applyWear(Lt.damage && Lt.damage.car ? L : null),
            y.fx && y.fx.reset(),
            (R = !!(y.world.look.night || y.world.look.mist > 0.3)),
            (I = 0));
        let ce = __ctx.ob({
            notes: st.notes || [],
            finishS: st.finishS,
            text: (Ve) => __ctx.So(Ve).text,
            voice: {
                say: (Ve, se) => h.say(Ve, se),
                estimate: (Ve) => h.estimate(Ve),
            },
        });
        ((ce.timing = Q().callTiming),
            ce.reset(Pt.startSpot),
            $t || ce.react("ready", { force: !0 }),
            ce.opening(Pt.startSpot),
            H.start(0),
            (H.lights = R),
            (H.on = st));
        let Ne = Q().ghost === "best" && r.ghost(__ctx.As(Lt), Lt.car), Le = Ne && r.ghostData(__ctx.As(Lt), Lt.car), Oe = null;
        if (Le)
            try {
                Oe = new __ctx.Wd(Le, Ne.hz || 15);
            }
            catch {
                Oe = null;
            }
        ((M = {
            key: __ctx.As(Lt),
            run: Pt,
            spec: Lt,
            auto: !!ae,
            t: 0,
            intro: $t || re.noIntro ? __ctx.Jl : 0,
            wait: $t ? 0.2 : 3.1,
            voice: ce,
            ghost: Oe,
            ghostRec: new __ctx.Vd(),
            splitT: [],
            up: !1,
            down: !1,
            offT: 0,
            spinT: 0,
            wear0: y.car.wear(),
            over: 0,
            car: { up: 1, wheels: 4, slip: 0, gear: 0, off: !1, live: !1 },
        }),
            M.auto && (S.brain = lt(S.car, Lt.tyre, re.skill)),
            y.ensureGhost(!!Oe).catch(console.error),
            y.cams.snap && y.cams.snap(),
            st.length !== __ctx.Zl(Lt).length &&
                console.warn(`reference times were made for ${__ctx.Zl(Lt).length} m, the stage has ${st.length} m: run tools/reftimes/run.mjs --write`),
            Fe(null));
    }
    function ot(st, Lt) {
        let Pt = M, $t = S, ae = $t.v, ce = Pt.run, Ne = y.stage;
        (Lt.gearUp && (Pt.up = !0), Lt.gearDown && (Pt.down = !0));
        let Le = ce.phase === "arrive", Oe = ce.phase === "countdown", Ve = __ctx.ab(Lt, l, xt, a.active);
        Pt.intro < __ctx.Jl &&
            ((Pt.intro += st),
                Pt.intro > 0.25 &&
                    (Ve.throttle > 0.5 || Ve.brake > 0.5) &&
                    (Pt.intro = __ctx.Jl));
        let se = P(st, (zi) => {
            if (Pt.auto) {
                if (($t.brain || ($t.brain = lt($t.car, $t.tyre, re.skill)), Le || Oe))
                    return ((B.throttle = Oe && ce.countdown < 1.5 ? 1 : 0), B);
                let ni = $t.brain.control(ae, __ctx.tr);
                return ($t.brain.wantsReset &&
                    ($t.brain.reset(),
                        bt.handle({ type: "command", name: "reset" })),
                    ni);
            }
            return ((Ve.gearUp = zi === 0 && Pt.up),
                (Ve.gearDown = zi === 0 && Pt.down),
                zi === 0 && (Pt.up = Pt.down = !1),
                Ve);
        }, () => {
            if (((Pt.t += __ctx.tr), (H.lights = R), H.push(Pt.t, ae), ae.events.length))
                for (let zi of ae.events)
                    H.event(Pt.t, zi);
        });
        if (!se)
            return;
        let pe = se * __ctx.tr, me = X($t), Te = ce.phase === "running";
        B.throttle = 0;
        let Me = Math.abs($t.d) - Ne.hw[__ctx.oo(Math.round($t.s), 0, Ne.n - 1)] > 0.9, Ue = Pt.car;
        if (((Ue.up = ae.upY),
            (Ue.wheels = ae.grounded),
            (Ue.slip = Math.abs(ae.beta)),
            (Ue.gear = ae.engine.gear),
            (Ue.off = Me),
            (Ue.live = Te),
            (Pt.voice.speed = ae.speed),
            Pt.voice.watch($t.live.status, ae.dmg.faults.view, !!y.world.look.night, Ue),
            Te
                ? Pt.voice.update(pe, $t.s, me.vs)
                : (Le || Oe) && Pt.voice.update(pe, $t.s, 0),
            Pt.voice.hud($t.s, me.notes),
            (me.subtitle = Pt.voice.subtitle),
            (me.remark = Pt.voice.remark),
            (Le &&
                ((Pt.t < Pt.wait && Pt.intro < __ctx.Jl) || (Pt.voice.busy && Pt.t < 9))) ||
                (bt.drive(pe, me), !bt.run) ||
                ((ce.phase === "running" || ce.phase === "finished") &&
                    (ce.phase === "running" || !Pt.closed) &&
                    (Pt.ghostRec.add(ce.phase === "running" ? ce.clock : ce.finishClock, ae.pos, ae.quat, $t.live.steer),
                        ce.phase !== "running" && (Pt.closed = !0)),
                    (ce.phase === "done" || ce.phase === "retired") && (Pt.over += pe),
                    !Te)))
            return;
        ((Pt.offT = Me ? Pt.offT + pe : 0),
            Pt.offT > 0.7 &&
                ae.speed > 4 &&
                (Pt.voice.react("offroad", { every: 25 }), (Pt.offT = -5)),
            (Pt.spinT =
                Math.abs(ae.beta) > 1.9 && ae.speed > 5 ? Pt.spinT + pe : 0),
            Pt.spinT > 0.25 &&
                (Pt.voice.react("spin", { every: 20 }), (Pt.spinT = -5)));
        let si = 0, yi = 0;
        for (let zi = 0; zi < 4; zi++) {
            let ni = ae.wheels[zi];
            ((si = Math.max(si, ni.slide || 0)),
                (yi += ni.surf === 1 || ni.surf === 2 ? 0.25 : 0.08));
        }
        l.feel({
            slide: __ctx.oo((si - 2) / 10, 0, 1),
            rough: __ctx.oo(ae.speed / 45, 0, 1) * yi,
            abs: me.abs,
            limiter: ae.engine.limiter,
        });
    }
    function wt(st) {
        let Lt = M, Pt = Lt && Lt.voice;
        Lt &&
            ((st.type === "split" || st.type === "finish") && Lt.splitT.push(Lt.t),
                st.type === "go"
                    ? ((S.v.hold = !1), h.event(st))
                    : st.type === "count"
                        ? h.event(st)
                        : st.type === "ready" ||
                            (st.type === "split"
                                ? (h.ui("split"),
                                    st.diff != null &&
                                        Pt.react(st.diff < -0.4
                                            ? "goodsplit"
                                            : st.diff > 0.4
                                                ? "slowsplit"
                                                : "evensplit", { every: 0 }))
                                : st.type === "finish"
                                    ? ((Lt.lineCar = S.v.getDamage()),
                                        h.event({
                                            type: "finish",
                                            gap: st.diff ?? 0,
                                            best: st.diffBest != null && st.diffBest < 0,
                                            place: st.pos,
                                        }))
                                    : st.type === "penalty"
                                        ? (h.ui("error"), st.kind === "false-start" && h.event(st))
                                        : st.type === "wrong-way"
                                            ? h.event(st)
                                            : st.type === "parked" && Pt.parked()));
    }
    function Bt(st) {
        if (H.count < 30 || H.on !== y.stage)
            return !1;
        if ((w !== "replay" && w !== "rerun" && (q.wear1 = y.car.wear()),
            (q.wear0 = M ? M.wear0 : q.wear0),
            M && st && (L = q.wear1),
            (N =
                st === "replay" && w === "drive" && S
                    ? { actor: S, lights: R, props: y.keepProps() }
                    : null),
            (_ = __ctx.Om(H)),
            _.setCar && _.setCar(__ctx._a(y.spec.car)),
            (_.stage = y.stage),
            (w = st),
            (T = k = E = q.hold = !1),
            (S = null),
            st === "rerun")) {
            let Lt = H.duration, Pt = Math.min(16, Lt);
            ((q.loop = [Math.max(0, Lt - Pt), Lt]), Mt(q.loop[0]));
        }
        else
            ((q.loop = null),
                (q.cam = 0),
                (!M || !M.viewed) &&
                    ((q.mine = !1), y.cams.unplace(), M && (M.viewed = !0)),
                y.cams.plan && y.cams.plan(H),
                Mt(0));
        return (y.cams.snap && y.cams.snap(), !0);
    }
    let kt = __ctx.Dd.length, Nt = () => [...__ctx.Dd.map((st) => st[1]), ...(q.mine ? ["My camera"] : [])];
    function mt(st) {
        (st && q.cam !== kt && y.cams.place(),
            st && ((q.cam = kt), (q.mine = !0)),
            (k = st),
            st ? l.context("free") : vt.context && vt.context(),
            vt.patch({ flying: st, camera: q.cam, cameras: Nt() }));
    }
    function Mt(st) {
        ((q.over = !1), (q.want = null));
        let { car: Lt, world: Pt, fx: $t } = y, ae = [];
        (_.seek(st),
            Lt.applyWear(q.wear0),
            y.restoreProps(),
            _.eventsUntil(_.time, (ce) => {
                (ae.push(ce),
                    ce.type === "hit" &&
                        ce.launch &&
                        Pt.reset &&
                        Pt.hit(ce.solid, ce.launch));
            }),
            $t.reset(),
            $t.restore(ae.slice(-400)),
            y.cams.snap && y.cams.snap());
    }
    function gt() {
        ((_ = null), y.car && y.car.applyWear(q.wear1));
    }
    function Yt() {
        let st = N;
        ((N = null),
            Mt(H.duration),
            gt(),
            st.props(),
            (w = "drive"),
            (S = st.actor),
            (R = st.lights),
            (D = "drive"),
            (T = ue = !0),
            (E = k = !1),
            (Dt = 0),
            y.cams.snap && y.cams.snap());
    }
    function Xt(st) {
        (q.want != null && Mt(q.want), _.update(q.hold ? 0 : st));
        for (let Lt of _.events)
            G(Lt, !1);
        ((R = !!_.state.lights),
            q.loop && (_.time >= q.loop[1] - 0.02 || _.ended) && Mt(q.loop[0]),
            w === "replay" &&
                (vt.replayTime(_.time),
                    _.ended &&
                        _.playing &&
                        !q.hold &&
                        ((_.playing = !1), (q.over = !0), vt.patch({ playing: !1 }))));
    }
    let Ht = {
        mode: "chase",
        vehicle: null,
        pos: null,
        quat: null,
        anchors: null,
        obb: null,
        look: j,
        rate: 1,
        time: 0,
        held: null,
        sticks: null,
        mouse: Y,
        menu: { shift: 0.193 },
    }, At = { camera: null, view: "outside" }, ht = {
        vehicle: null,
        state: null,
        car: null,
        camera: null,
        view: "outside",
    }, Ut = [{ pos: null, vel: null }], Gt = { cars: Ut }, Rt = {
        scene: null,
        camera: null,
        soft: null,
        softUniforms: null,
        world: null,
        car: null,
        dt: 0,
        view: "outside",
        photo: null,
        speed: 0,
        damageFlash: 0,
        time: 0,
        fade: 0,
        cut: !1,
        wheels: null,
        rate: 1,
    }, U = [0, 1, 2, 3].map(() => ({
        comp: 0,
        steer: 0,
        spin: 0,
        omega: 0,
        contact: !0,
        slide: 0,
        surf: 0,
        punctured: !1,
    })), Ot = {
        wheels: U,
        steer: 0,
        rpm: 5e3,
        gear: 4,
        speed: 0,
        throttle: 1,
        brake: 0,
        handbrake: 0,
        boost: 0,
        lights: !1,
        damage: {},
        engineOn: !0,
        braking: !1,
        reversing: !1,
        als: !1,
        limiter: !1,
    }, ie = null, Dt = 0, oe = {
        title: [0.2, 0.16],
        menu: [0.215, 0],
        settings: [0.25, 0],
        weekend: [0.33, 0.16],
        standings: [0.33, 0.1],
        results: [0.3, -0.08],
        briefing: [0.235, 0.08],
    }, ne = { x: 0, y: 0, on: !1 }, _e = () => Math.min(1, ((16 / 9) * f.h) / f.w);
    function xe(st, Lt) {
        let Pt = oe[vt.screen], $t = Pt && !vt.hidden ? Pt[0] * _e() : 0, ae = Pt && !vt.hidden ? Pt[1] : 0, ce = ne.on ? 1 - Math.exp(-Lt * 5) : 1;
        ((ne.on = !0),
            (ne.x += ($t - ne.x) * ce),
            (ne.y += (ae - ne.y) * ce),
            st.setViewOffset(f.w, f.h, -f.w * ne.x, f.h * ne.y, f.w, f.h));
    }
    function we() {
        if (ie)
            return ie;
        if (k)
            return "free";
        if (w === "drive") {
            let st = M, Lt = __ctx.Ab(Q().camera);
            return st.intro < __ctx.Jl ? "start" : st.over > 0.4 ? "orbit" : Lt;
        }
        return w === "replay"
            ? q.cam === kt
                ? "free"
                : __ctx.Dd[q.cam][0]
            : w === "rerun" || w === "attract"
                ? "tv"
                : w === "garage" || w === "service"
                    ? "garage"
                    : w === "podium"
                        ? "podium"
                        : "line";
    }
    function Se(st, Lt = !0) {
        let { world: Pt, car: $t, cams: ae, fx: ce } = y, Ne = performance.now(), Le = T || E ? 0 : _ ? (_.playing && !q.hold ? _.speed : 0) : 1, Oe = st * Le, Ve = _ ? _.state : S.live, se = Ve.pos, pe = Ve.quat;
        ((Ve.lights = R), $t.pose(se, pe));
        let me = _ ? null : S.v.dmg.parts, Te = _ ? _.damage(se, pe) : me ? me.place(S.acc / __ctx.tr, se, pe) : null;
        $t.view !== Te && $t.setView(Te);
        let Me = we();
        ($t.seats(st),
            (At.camera = ae.camera),
            (At.view = ae.view),
            $t.update(Oe, Ve, At),
            Ee(Oe, se),
            (Ht.mode = Me),
            (Ht.vehicle = Ve),
            (Ht.pos = se),
            (Ht.quat = pe),
            (Ht.anchors = $t.anchors),
            (Ht.obb = $t.obb),
            (Ht.rate = Le),
            (Ht.time = _ ? _.time : v),
            (Ht.held = k || E ? l.held : null));
        let Ue = l.sticks();
        ((Ht.sticks = k || E ? Ue : null),
            (Ht.mouse = w !== "replay" || k || E ? Y : null),
            (j.x = j.y = 0),
            Ue && !k && !E && ((j.x = Ue.x), (j.y = Ue.y)),
            (w === "garage" || w === "service") &&
                Y.dx &&
                (j.x = __ctx.oo(Y.dx * 0.06, -1.5, 1.5)),
            (Ht.menu.shift = w === "service" ? 0.02 : 0.193 * _e()));
        let si = !ie && (w === "attract" || w === "rerun" || w === "grid");
        (!si && ne.on && ((ne.on = !1), ae.camera.clearViewOffset()),
            ae.update(st, Ht),
            si && xe(ae.camera, st),
            (Y.dx = Y.dy = Y.dz = 0));
        let yi = ae.camera, zi = ae.view;
        ((ht.vehicle = ht.state = Ve),
            (ht.car = $t),
            (ht.camera = yi),
            (ht.view = zi),
            ce.update(Oe, ht),
            Z.set(se[0], se[1], se[2]),
            (Ut[0].pos = se),
            (Ut[0].vel = Ve.vel),
            Pt.update(Oe, yi, Z, Gt));
        let ni = Rt;
        ((ni.scene = Pt.scene),
            (ni.camera = yi),
            (ni.soft = ce.soft),
            (ni.softUniforms = ce.softUniforms),
            (ni.world = Pt),
            (ni.car = $t),
            (ni.dt = st),
            (ni.rate = Le),
            (ni.view = zi),
            (ni.photo = E && ae.photo ? ae.photo.state : null),
            (ni.speed = Ve.speed),
            (I = Math.max(0, I - st * 1.6)),
            (ni.damageFlash = w === "drive" ? I : 0),
            (ni.time = v),
            (ni.fade = Math.max(ae.fade || 0, Dt)),
            (ni.wheels = Ve.wheels),
            Lt &&
                (i.info.reset(),
                    b.render(ni),
                    (p = !0),
                    Ie(st, Ve, yi, Me),
                    (c.part.draw =
                        c.part.draw * 0.95 + (performance.now() - Ne) * 0.05)));
    }
    function Ee(st, Lt) {
        let Pt = y.ghost, $t = M, ae = $t && $t.ghost;
        if (!Pt)
            return;
        let ce = $t && $t.run;
        if (!!!(ae &&
            w === "drive" &&
            Q().ghost === "best" &&
            ce.phase === "running" &&
            ce.clock > 0.05 &&
            !(ce.clock > ae.duration))) {
            Pt.ghost(!1);
            return;
        }
        ae.at(ce.clock, 0.32);
        let Le = Math.hypot(ae.pos[0] - Lt[0], ae.pos[2] - Lt[2]);
        if (Le > 260) {
            Pt.ghost(!1);
            return;
        }
        (Pt.ghost(!0, __ctx.oo((Le - 1.5) / 4, 0, 1)), Pt.pose(ae.pos, ae.quat));
        for (let Oe = 0; Oe < 4; Oe++)
            ((U[Oe].steer = Oe < 2 ? -ae.steer * 0.55 : 0),
                (U[Oe].spin = ae.spin),
                (U[Oe].omega = ae.speed / 0.32));
        ((Ot.speed = ae.speed),
            (Ot.steer = ae.steer),
            (At.view = "outside"),
            Pt.update(st, Ot, At));
    }
    let fe = {
        vehicle: null,
        camera: { mode: "chase", pos: [0, 0, 0], right: $ },
        input: null,
        spectators: 1 / 0,
        paused: !1,
        hush: !1,
    };
    function Ie(st, Lt, Pt, $t) {
        if (!h.ready)
            return;
        if (!(w === "drive" || w === "replay")) {
            h.update(null);
            return;
        }
        let ce = Pt.matrixWorld.elements;
        (($[0] = ce[0]), ($[1] = ce[1]), ($[2] = ce[2]));
        let Ne = fe.camera;
        ((Ne.pos[0] = ce[12]), (Ne.pos[1] = ce[13]), (Ne.pos[2] = ce[14]));
        let Le = y.cams.mode || $t;
        if (((Ne.mode =
            y.cams.view === "cockpit"
                ? "cockpit"
                : y.cams.view === "bonnet" ||
                    y.cams.view === "bumper" ||
                    Le === "wheel"
                    ? "bonnet"
                    : Le === "chase" ||
                        Le === "far" ||
                        Le === "start" ||
                        Le === "orbit" ||
                        Le === "rear" ||
                        Le === "lead"
                        ? "chase"
                        : Le === "free" || Le === "photo"
                            ? "auto"
                            : "trackside"),
            (C -= st) < 0)) {
            C = 0.25;
            let Oe = 1e9;
            for (let Ve of y.stage.people || []) {
                let se = (Ve.x - ce[12]) ** 2 + (Ve.z - ce[14]) ** 2;
                se < Oe && (Oe = se);
            }
            A = Math.sqrt(Oe);
        }
        ((fe.vehicle = Lt),
            (fe.spectators = A),
            (fe.paused = T || E || (!!_ && !_.playing)),
            (fe.hush = !!N),
            h.update(fe, st * (_ ? Math.max(0.1, _.speed) : 1)));
    }
    let ve, Fe = (st) => {
        ve !== st && ((ve = st), h.music(st));
    }, jt = new Set(["select", "loading", "controls"]);
    function ee(st, Lt = !0) {
        let Pt = __ctx.oo(st, 0, __ctx.p4);
        ((v += Pt), Dt > 0 && (Dt = Math.max(0, Dt - Pt * 2.2)));
        let $t = l.update(Pt, S ? S.v.speed : 0);
        if ((x &&
            Object.assign($t, { steer: 0, throttle: 0, brake: 0, handbrake: 0 }),
            Qt.button(!vt.hidden &&
                !k &&
                !Et.isOpen &&
                ["title", "menu", "settings", "controls", "pause"].includes(vt.screen)),
            Et.button(!vt.hidden &&
                !k &&
                (vt.screen === "title" ||
                    vt.screen === "menu" ||
                    vt.screen === "settings" ||
                    vt.screen === "controls") &&
                vt.screen !== "hud"),
            !y.whole ||
                !y.spec ||
                (!_ && !S && (w === "still" || w === "drive" || (Vt(), !S)))))
            return !1;
        if (w === "drive")
            !T && !E && vt.screen === "hud" && bt.run && ot(Pt, $t);
        else if (_)
            E || Xt(Pt);
        else if (w === "attract") {
            let ae = S;
            ((z += Pt),
                P(Pt, () => ae.brain.control(ae.v, __ctx.tr)),
                (ae.brain.wantsReset || ae.s > y.stage.finishS - 20 || z > 150) &&
                    (dt(), (Dt = 1)));
        }
        else {
            let ae = S;
            ae.still < 1.6 && ((ae.still += Pt), P(Pt, () => B));
        }
        return (!Lt ||
            (!_ && !S) ||
            (jt.has(vt.screen) && !re.always) ||
            (T && !E && !ue) ||
            ((ue = !1), Se(Pt, Lt !== "move")),
            !0);
    }
    let ue = !0;
    function de(st) {
        if (!m)
            return;
        requestAnimationFrame(de);
        let Lt = st - d;
        if (d && Lt < 3)
            return;
        ((d = st), (p = !1));
        let Pt = performance.now();
        try {
            ee(Lt / 1e3);
        }
        catch (ae) {
            ((m = !1), h.suspend && h.suspend());
            if (__ctx.onGfxContextLost && (i.getContext().isContextLost() || /context lost|graphics driver stopped/i.test(String((ae && ae.message) || ae))))
                __ctx.onGfxContextLost(ae);
            else
                __ctx.ro(ae, "frame");
            return;
        }
        let $t = performance.now() - Pt;
        (c.add(Lt, $t), u.add(Lt, $t, p) && rt());
    }
    let ke = (st) => {
        st !== m && ((m = st), st && ((d = 0), requestAnimationFrame(de)));
    };
    function rt() {
        document.body.classList.toggle("bars", !!Q().bars);
        let st = Math.max(1, document.body.clientWidth), Lt = Math.max(1, document.body.clientHeight), coarse = g.name === "mobile" || (typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches), Pt = Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2), $t = Math.round(st * Pt), ae = Math.round(Lt * Pt), ce = ((g.scale * (Q().renderScale || 100)) / 100) * u.k;
        ($t === f.w && ae === f.h && ce === f.k) ||
            ((f.w = $t),
                (f.h = ae),
                (f.k = ce),
                i.setSize($t, ae, !1),
                b.setSize($t, ae, ce),
                y.cams && y.cams.setAspect($t / ae),
                (ue = !0));
    }
    let Tt = () => {
        let st = i.info;
        return `${f.w} x ${f.h} at ${Math.round((f.k || 1) * 100)} %   ${g.name}
${st.render.calls} draws   ${(st.render.triangles / 1e6).toFixed(2)} M triangles
${st.memory.geometries} geometries   ${st.memory.textures} textures   ${(st.programs || []).length} programs`;
    }, pt = {
        title: "attract",
        menu: "attract",
        weekend: "attract",
        garage: "garage",
        briefing: "grid",
        results: "rerun",
        standings: "rerun",
        service: "service",
        podium: "podium",
        replay: "replay",
        select: "still",
        loading: "still",
    }, Ft = (st) => ({ car: st.car, livery: st.livery, num: Q().num }), V = {
        cars: __ctx.CAR_SPECS,
        liveries: __ctx.zo,
        redline: (st) => __ctx._a(st).engine.redline,
        refTime: __ctx.Kl,
        stageInfo: __ctx.Zl,
        map: (st, Lt) => {
            let key = st + (Lt ? "-rev" : "");
            return J.get(key) || (J.set(key, __ctx.S0(__ctx.buildStage(st, { reverse: Lt, place: !1 }))), J.get(key));
        },
        scene(st, Lt) {
            if (((D = st), st === "drive"))
                return;
            ((O =
                st === "service" && Lt.damage && Lt.damage.car ? Lt.damage : null),
                (ue = !0));
            let Pt = pt[st] || "attract";
            if ((E && w === "replay" && ((E = !1), y.cams.photo.exit()),
                Pt === "replay")) {
                ((_ && w === "replay") || (Bt("replay") ? (Dt = 1) : (Pt = "grid")),
                    Fe(null));
                return;
            }
            if ((_ && w === "replay" && (gt(), (w = "")), Pt === "rerun")) {
                if ((Fe("replay"), w === "rerun" && _))
                    return;
                if (H.count > 60 && H.on === y.stage && M && y.whole) {
                    (Bt("rerun"), (Dt = 1));
                    return;
                }
                Pt = "grid";
            }
            if ((Pt !== "rerun" && w === "rerun" && gt(),
                Fe("menu"),
                Pt === "still")) {
                st === "loading" && It("still");
                return;
            }
            ((Pt === "garage" || Pt === "attract") &&
                y.spec &&
                ((M = null), y.ensure(Ft(Lt)).catch((ae) => __ctx.ro(ae, "car"))),
                Pt !== w && (Dt = 1),
                It(Pt));
        },
        async load(st, Lt) {
            try {
                let Pt = y.builds.world;
                return ((M = null),
                    await y.ensure({
                        course: st.course,
                        reverse: !!st.reverse,
                        condition: st.condition,
                        car: st.car,
                        livery: st.livery,
                        num: Q().num,
                    }, Lt),
                    h.ready && h.setCar(st.car, __ctx._a(st.car)),
                    ct(),
                    await y.ensureGhost(Q().ghost === "best" && !!r.ghost(__ctx.As(st), st.car)),
                    y.builds.world !== Pt &&
                        (Lt(0.98, "Warming up"),
                            nt(),
                            await new Promise(($t) => setTimeout($t, 0))),
                    y.stage);
            }
            catch (Pt) {
                return (__ctx.ro(Pt, "loading"), new Promise(() => { }));
            }
        },
        place: tt,
        rules: void 0,
        pause(st) {
            ((T = st),
                (ue = !0),
                st || (y.cams.photo && y.cams.photo.active && y.cams.photo.exit()));
        },
        leave() {
            ((T = E = !1), (M = null));
        },
        reset(st) {
            (S.v.reset(st.s, st.d),
                S.live.snap(),
                (S.s = st.s),
                (S.acc = 0),
                S.brain && S.brain.reset(),
                M.voice.reset(st.s),
                y.fx.reset(),
                y.cams.snap(),
                (Dt = 0.8),
                h.event({ type: "reset" }));
        },
        carState: () => ({
            car: M && M.lineCar !== void 0 ? M.lineCar : S ? S.v.getDamage() : null,
        }),
        event: wt,
        replayInfo() {
            return H.count < 30 || !y.whole || H.on !== y.stage
                ? null
                : {
                    duration: H.duration,
                    splits: M ? M.splitT.slice() : [],
                    cameras: Nt(),
                    flying: !1,
                    t: _ && w === "replay" ? _.time : 0,
                    playing: _ && w === "replay" ? _.playing : !0,
                    speed: _ && w === "replay" ? _.speed : 1,
                    camera: q.cam,
                };
        },
        replay(st, Lt) {
            if (st === "exit") {
                ((k = q.hold = !1), N && Yt());
                return;
            }
            if (_)
                if (st === "play")
                    ((_.playing = q.go = Lt !== !1),
                        Lt && _.ended && (Mt(0), (_.playing = !0)));
                else if (st === "seek") {
                    if (q.hold) {
                        q.want = Lt;
                        return;
                    }
                    let Pt = _.playing || (q.over && Lt < _.duration - 0.05);
                    (Mt(Lt),
                        Pt !== _.playing &&
                            ((_.playing = Pt), vt.patch({ playing: Pt })));
                }
                else if (st === "hold") {
                    if ((Lt && (q.go = _.playing || q.over), (q.hold = Lt), !Lt)) {
                        q.want != null && Mt(q.want);
                        let Pt = q.go && _.time < _.duration - 0.05;
                        Pt !== _.playing &&
                            ((_.playing = Pt), vt.patch({ playing: Pt }));
                    }
                }
                else
                    st === "speed"
                        ? (_.speed = Lt)
                        : st === "camera"
                            ? ((q.cam = Lt), k && mt(!1), y.cams.snap())
                            : st === "restart"
                                ? (Mt(0), (_.playing = !0), vt.patch({ t: 0, playing: !0 }))
                                : st === "free" && mt(!k);
        },
        photo(st, Lt) {
            let Pt = y.cams.photo;
            st === "enter"
                ? ((E = !0),
                    Pt.enter(),
                    k && (k = !1),
                    queueMicrotask(() => vt.screen === "photo" && vt.patch(Pt.values())))
                : st === "exit"
                    ? ((E = !1), Pt.exit(), (ue = !0), _ && (_.playing = !1))
                    : st === "save"
                        ? ut()
                        : (E || ((E = !0), Pt.enter()), Pt.set(st, Lt));
        },
        command(st) {
            if (st === "camera" && w === "drive") {
                M.intro = __ctx.Jl;
                let Lt = __ctx.v4(y.cams.next
                    ? y.cams.next(Q().camera)
                    : __ctx.No[(__ctx.No.indexOf(__ctx.Ab(Q().camera)) + 1) % __ctx.No.length]);
                (vt.setSetting("camera", Lt), vt.toast(__ctx.g4[Lt], 1200));
            }
            else
                st === "lights" ? (R = !R) : st === "back" && k && mt(!1);
        },
        setting(st, Lt, Pt) {
            (st === "quality"
                ? ((g = __ctx.g1(Lt)),
                    b.setQuality(g),
                    y.setQuality(g),
                    u.reset(),
                    (f.k = 0),
                    rt())
                : st === "renderScale" || st === "bars"
                    ? (u.reset(), rt())
                    : st === "autoScale"
                        ? (u.reset(), (u.on = Lt !== !1), rt())
                        : /^vol|^voice$/.test(st)
                            ? h.applySettings(Pt)
                            : st === "num"
                                ? y.spec && y.ensure({ num: Lt }).catch(console.error)
                                : st === "callTiming" && M && (M.voice.timing = Lt),
                S && Object.assign(S.v.settings, __ctx.yu(Pt)),
                (ue = !0));
        },
        sound(st) {
            h.ui(st);
        },
        hidden() { },
        fit({ tyre: st }) {
            S && S.v.setTyre(__ctx.TYRE_COMPOUNDS[st]);
        },
        serviceChange() { },
        saveGhost(st, Lt, Pt, $t) {
            let ae = M && M.ghostRec;
            ae &&
                ae.n > 15 &&
                $t.saveGhost(st, Lt, { time: Pt, hz: 15, frames: ae.n }, ae.encode());
        },
    };
    async function ut() {
        try {
            let st = await b.screenshot(), Lt = document.createElement("a"), Pt = URL.createObjectURL(st), $t = y.spec;
            ((Lt.download = `rally-${$t.course}-${$t.condition}-${new Date().toISOString().slice(0, 19).replace(/[T:]/g, "-")}.png`),
                (Lt.href = Pt),
                document.body.append(Lt),
                Lt.click(),
                Lt.remove(),
                setTimeout(() => URL.revokeObjectURL(Pt), 2e4),
                h.ui("shutter"),
                vt.toast("Picture saved to your downloads"),
                (re.lastPicture = st));
        }
        catch (st) {
            (console.warn(st), vt.toast("The picture could not be saved"));
        }
    }
    let bt = __ctx.createFlowController(V, r), vt = __ctx.createGameUi(s, {
        onAction: (st) => {
            Et.isOpen || bt.handle(st);
        },
        input: l,
        settings: o,
    });
    bt.attach(vt);
    let Et = __ctx.createCreditsOverlay(document.body), Zt = () => {
        bt.run &&
            vt.screen === "hud" &&
            !__ctx.db() &&
            bt.handle({ type: "command", name: "pause" });
    }, Qt = __ctx.createFullscreenController(document.body, {
        onLeave: () => {
            re.stay || Zt();
        },
        onFail: () => vt.toast("The browser did not allow full screen"),
    }), re = __ctx.createAutomationApi({
        get mode() {
            return w;
        },
        get actor() {
            return S;
        },
        get drive() {
            return M;
        },
        get player() {
            return _;
        },
        get paused() {
            return T;
        },
        frame: ee,
        run: ke,
        theatre: y,
        flow: bt,
        ui: vt,
        input: l,
        audio: h,
        post: b,
        renderer: i,
        assets: n,
        store: r,
        stats: c,
        rec: H,
        resize: rt,
        warm: nt,
        size: f,
        auto: u,
        get quality() {
            return g;
        },
        setCam: (st) => {
            ie = st;
        },
        setLights: (st) => {
            R = st;
        },
        credits: Et,
        fullscreen: Qt,
        get lights() {
            return R;
        },
        get camera() {
            return y.cams && y.cams.camera;
        },
        get running() {
            return m;
        },
    });
    window.rally = re;
    function Jt() {
        let st = new __ctx.is(1, 1), { cams: Lt, world: Pt, fx: $t } = y;
        i.setRenderTarget(st);
        try {
            for (let ae of [Pt.scene, $t.soft])
                ae && i.compile(ae, Lt.camera);
        }
        finally {
            (i.setRenderTarget(null), st.dispose());
        }
    }
    function nt() {
        let st = w, Lt = D, noWarm = location.hash.includes("nowarm") || g.name === "mobile";
        ((w = "grid"),
            (S = null),
            Vt(),
            noWarm || Jt(),
            Se(1 / 60));
        let Pt = noWarm
            ? () => { }
            : __ctx._b([y.world.scene, y.fx.soft], { shadowsOnce: !0 });
        try {
            (y.car.warmMirror && y.car.warmMirror(), b.render({ ...Rt, dt: 0 }));
        }
        finally {
            Pt();
        }
        (b.warm && !noWarm && b.warm(),
            (Rt.cut = !0),
            Se(1 / 60),
            (Rt.cut = !1),
            Se(1 / 60),
            (w = st),
            (D = Lt),
            (S = null));
    }
    function ct() {
        h.ready &&
            y.stage &&
            h.setStage(y.spec.course, { night: y.spec.condition === "night" });
    }
    (addEventListener("resize", rt),
        addEventListener("contextmenu", (st) => {
            st.target.tagName !== "INPUT" && st.preventDefault();
        }));
    let St = !1;
    (addEventListener("pointerdown", (st) => {
        St = !st.target.closest(".nav, .barw, button, input");
    }),
        addEventListener("wheel", (st) => {
            k && (Y.dz += __ctx.oo(st.deltaY / 100, -3, 3));
        }, { passive: !0 }),
        addEventListener("pointerup", () => {
            St = !1;
        }),
        addEventListener("pointermove", (st) => {
            (St || (k && document.pointerLockElement)) &&
                ((Y.dx += st.movementX), (Y.dy += st.movementY));
        }),
        addEventListener("keydown", (st) => {
            st.code === "F3" && (st.preventDefault(), c.toggle());
        }));
    let zt = !1, Wt = () => {
        re.stay || ((zt = !0), Zt(), h.ready && h.suspend());
    }, Kt = () => {
        ((d = 0), (zt = !1), h.ready && h.resume());
    };
    (addEventListener("blur", Wt),
        addEventListener("focus", Kt),
        document.addEventListener("visibilitychange", () => document.hidden ? Wt() : Kt()));
    for (let st of ["nav", "command"])
        l.on(st, () => {
            zt && !document.hidden && Kt();
        });
    let le = async () => {
        for (let st of ["pointerdown", "keydown", "touchstart"])
            removeEventListener(st, le, !0);
        te = !1;
        try {
            (h.ctx && !document.hidden && h.ctx.resume && h.ctx.resume().catch(() => {}),
                await h.init(n.folder("assets/audio/")),
                n.release("assets/audio/"),
                h.applySettings(Q()),
                y.spec && (h.setCar(y.spec.car, __ctx._a(y.spec.car)), ct()),
                h.music(ve === void 0 ? "menu" : ve),
                M && M.voice.reset(S ? S.s : 0),
                !document.hidden && h.ctx && h.ctx.state !== "running" && h.resume());
        }
        catch (st) {
            console.warn("no sound", st);
        }
    }, te = !0;
    for (let st of ["pointerdown", "keydown", "touchstart"])
        addEventListener(st, le, { capture: !0, passive: !0 });
    ((re.wake = le),
        l.on("device", (st) => {
            st === "pad" &&
                te &&
                le().then(() => setTimeout(() => {
                    h.ctx &&
                        h.ctx.state === "suspended" &&
                        !document.hidden &&
                        vt.toast("Click once or press a key for sound", 5e3);
                }, 600));
        }),
        __ctx.Ea.progress(0.31, "Reading the maps"));
    for (let st of ["forest", "snow"])
        for (let Lt of [!1, !0])
            (J.set(st + (Lt ? "-rev" : ""), __ctx.S0(__ctx.buildStage(st, { reverse: Lt, place: !1 }))),
                await new Promise((Pt) => setTimeout(Pt, 0)));
    ((u.on = Q().autoScale !== !1), rt());
    let qt = re.fromHash(e), he = qt || { ...bt.me.single, car: bt.me.car };
    (await y.ensure({
        course: he.course,
        reverse: !!he.reverse,
        condition: he.condition,
        car: he.car,
        livery: he.livery || bt.me.livery[he.car] || __ctx.zo(he.car)[0].id,
        num: Q().num,
    }, (st, Lt) => __ctx.Ea.progress(0.35 + st * 0.62, Lt)),
        (f.w = 0),
        rt(),
        __ctx.Ea.progress(0.98, "Warming up"),
        await new Promise((st) => setTimeout(st, 0)),
        nt(),
        !e.has("nohudwarm") && !e.has("nowarm") && (await vt.rehearse(y.stage)),
        qt
            ? await re.enter(qt, e)
            : (bt.go(e.get("page") === "menu" ? "menu" : "title"),
                e.get("page") && (await re.page(e.get("page")))),
        __ctx.Ea.done(),
        !e.has("freeze") && !e.has("still") && ke(!0),
        (re.ready = !0));
}
addEventListener("unhandledrejection", (s) => {
    !window.rally || !window.rally.ready
        ? __ctx.ro(s.reason, "loading")
        : console.error(s.reason);
});
addEventListener("error", (s) => {
    s.error && (!window.rally || !window.rally.ready) && __ctx.ro(s.error, "start");
});
x4().catch((s) => __ctx.ro(s, "start"));
}
