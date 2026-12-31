// @ts-nocheck
export function init(__ctx: any): void {
function createInputManager({ target: s = globalThis, navigatorRef: t = globalThis.navigator, } = {}) {
    let e = new Set(), i = { nav: [], command: [], device: [] }, n = { gearUp: !1, gearDown: !1 }, r = (D, ...R) => {
        for (let I of i[D].slice())
            I(...R);
    }, o = {
        steer: 0,
        throttle: 0,
        brake: 0,
        handbrake: 0,
        clutch: 0,
        gearUp: !1,
        gearDown: !1,
        analog: !1,
    }, a = "menu", l = "keys", h = [], c = { dir: null, t: 0 }, f = null, u = !0, p = 0, g = !1, m = 0, d = {
        deadzone: 0.09,
        triggerDeadzone: 0.05,
        curve: 1.5,
        steerRate: 3,
        returnRate: 5.5,
    }, v = (D) => {
        D !== l && ((l = D), r("device", D));
    }, x = () => {
        let D = globalThis.document && document.activeElement;
        return (D &&
            (D.tagName === "INPUT" ||
                D.tagName === "TEXTAREA" ||
                D.isContentEditable));
    };
    function b(D, R) {
        if (D.ctrlKey || D.metaKey || D.altKey || x())
            return;
        let I = D.code;
        if ((v("keys"), a === "drive")) {
            (__ctx.KEY_BINDINGS[I]
                ? (R ? e.add(__ctx.KEY_BINDINGS[I]) : e.delete(__ctx.KEY_BINDINGS[I]), D.preventDefault())
                : __ctx.x2[I] && R && !D.repeat && y(__ctx.x2[I]),
                I === "Tab" && D.preventDefault());
            return;
        }
        if (a === "free") {
            (R
                ? I === "Escape" || I === "KeyF"
                    ? (e.clear(), y("back"))
                    : __ctx.y2[I]
                        ? D.repeat || y(__ctx.y2[I])
                        : I === "ArrowLeft" || I === "ArrowRight"
                            ? y((I === "ArrowLeft" ? "back" : "ahead") +
                                (D.shiftKey ? 1 : 5))
                            : e.add(I)
                : e.delete(I),
                D.preventDefault());
            return;
        }
        let C = a === "replay" ? __ctx.U_ : a === "photo" ? __ctx.B_ : __ctx.M2, A = C[I];
        if (!A) {
            a === "photo" && (R ? e.add(I) : e.delete(I), D.preventDefault());
            return;
        }
        (D.preventDefault(),
            R &&
                ((D.repeat && !__ctx.b2.includes(A)) ||
                    (A === "hide" ||
                        A === "replayCamera" ||
                        A === "free" ||
                        A === "restart"
                        ? y(A)
                        : r("nav", A))));
    }
    function y(D) {
        D === "gearUp" || D === "gearDown" ? (n[D] = !0) : r("command", D);
    }
    let w = (D) => b(D, !0), S = (D) => b(D, !1), M = () => {
        e.clear();
    };
    s.addEventListener &&
        (s.addEventListener("keydown", w),
            s.addEventListener("keyup", S),
            s.addEventListener("blur", M));
    let _ = () => {
        try {
            return [...(t.getGamepads ? t.getGamepads() : [])].filter((D) => D && D.connected !== !1);
        }
        catch {
            return [];
        }
    };
    function T() {
        let D = _();
        return D.length
            ? D.find((R) => R.index === f) || D[0]
            : ((f = null), null);
    }
    let E = (D, R) => {
        let I = Math.abs(D);
        return I < R ? 0 : (Math.sign(D) * (I - R)) / (1 - R);
    }, k = {
        drive: o,
        held: e,
        options: d,
        get device() {
            return l;
        },
        get mode() {
            return a;
        },
        on(D, R) {
            return (i[D].push(R),
                () => {
                    i[D].splice(i[D].indexOf(R), 1);
                });
        },
        context(D) {
            D !== a &&
                ((a = D),
                    e.clear(),
                    (c.dir = null),
                    (n.gearUp = n.gearDown = !1),
                    (g = !0),
                    D !== "drive" &&
                        Object.assign(o, {
                            steer: 0,
                            throttle: 0,
                            brake: 0,
                            handbrake: 0,
                            gearUp: !1,
                            gearDown: !1,
                        }));
        },
        update(D, R = 0) {
            let I = T(), C = (O) => I && I.buttons[O]
                ? typeof I.buttons[O] == "object"
                    ? I.buttons[O].value || (I.buttons[O].pressed ? 1 : 0)
                    : I.buttons[O]
                : 0, A = 0, L = 0;
            if (I) {
                f = I.index;
                let O = I.buttons.length, N = [];
                for (let q = 0; q < O; q++)
                    N[q] = C(q) > 0.5;
                ((A = E(I.axes[0] || 0, d.deadzone)),
                    (L = E(I.axes[1] || 0, 0.35)),
                    (N.some((q, K) => q && !h[K]) ||
                        Math.abs(A) > 0.25 ||
                        Math.abs(L) > 0.25) &&
                        v("pad"));
                let H = a === "drive" ? __ctx.V_ : a === "free" ? __ctx.H_ : __ctx.W_;
                if (a !== "off") {
                    for (let q in H)
                        if (N[q] && !h[q]) {
                            let K = H[q];
                            a === "drive" || a === "free"
                                ? y(K)
                                : __ctx.b2.includes(K)
                                    ? (r("nav", K), (c = { dir: K, t: 0.38, btn: +q }))
                                    : K === "hide"
                                        ? y(K)
                                        : a === "replay" && K === "x"
                                            ? y("free")
                                            : a === "replay" && K === "y"
                                                ? y("replayCamera")
                                                : r("nav", K);
                        }
                }
                if (a === "drive" && N[8]) {
                    let q = m;
                    ((m = q + D), q < __ctx.w2 && m >= __ctx.w2 && y("reset"));
                }
                else
                    m = 0;
                if (((h = N), c.btn != null || a === "menu" || a === "replay")) {
                    let q = Math.hypot(A, L) < 0.4;
                    q && (g = !1);
                    let K = q || g || a === "photo"
                        ? null
                        : Math.abs(A) > Math.abs(L)
                            ? A > 0
                                ? "right"
                                : "left"
                            : L > 0
                                ? "down"
                                : "up";
                    (c.btn != null
                        ? N[c.btn] || (c = { dir: null, t: 0 })
                        : K !== c.dir && ((c = { dir: K, t: 0.38 }), K && r("nav", K)),
                        c.dir &&
                            ((c.t -= D), c.t <= 0 && ((c.t = 0.11), r("nav", c.dir))));
                }
            }
            else
                h = [];
            if (a === "drive") {
                let O = (e.has("right") ? 1 : 0) - (e.has("left") ? 1 : 0), N = Math.sign(A) * Math.abs(A) ** d.curve, H = Math.max(0, E(C(6), d.triggerDeadzone)), q = Math.max(0, E(C(7), d.triggerDeadzone)), K = C(0) > 0.5 || C(1) > 0.5 ? 1 : 0, W = l === "pad" && !e.size;
                if (W)
                    ((o.steer = __ctx.th(o.steer, N, D * 14)),
                        (o.throttle = q),
                        (o.brake = H),
                        (o.handbrake = K));
                else {
                    let Y = 1 / (1 + Math.max(0, R - 8) * 0.035), j = 1 - Math.min(0.32, Math.max(0, R - 18) * 0.011), Z = O * j, $ = O && Math.sign(O) === Math.sign(o.steer || O);
                    ((o.steer = __ctx.th(o.steer, Z, D *
                        ($
                            ? d.steerRate *
                                (0.45 + 0.75 * Y) *
                                (Math.abs(o.steer) < 0.25 ? 1.5 : 1)
                            : d.returnRate))),
                        (o.throttle = __ctx.th(o.throttle, e.has("gas") ? 1 : 0, D * (e.has("gas") ? 5.5 : 9))),
                        (o.brake = __ctx.th(o.brake, e.has("brake") ? 1 : 0, D * (e.has("brake") ? 4.2 : 9))),
                        (o.handbrake = __ctx.th(o.handbrake, e.has("hand") ? 1 : 0, D * (e.has("hand") ? 14 : 18))));
                }
                ((o.analog = W),
                    (o.steer = __ctx.N0(o.steer, -1, 1)),
                    (o.gearUp = n.gearUp),
                    (o.gearDown = n.gearDown),
                    (n.gearUp = n.gearDown = !1));
            }
            return o;
        },
        sticks() {
            let D = T();
            if (!D)
                return null;
            let R = (C, A = 0.12) => E(C || 0, A), I = (C) => (D.buttons[C] && D.buttons[C].value) || 0;
            return {
                lx: R(D.axes[0]),
                ly: R(D.axes[1]),
                x: R(D.axes[2]),
                y: R(D.axes[3]),
                down: I(6),
                up: I(7),
                zoom: I(12) - I(13),
            };
        },
        set rumble(D) {
            u = D;
        },
        bump(D, R = 160) {
            z(Math.min(1, D), Math.min(1, D * 0.7), R);
        },
        feel({ slide: D = 0, rough: R = 0, abs: I = !1, limiter: C = !1, } = {}) {
            let A = globalThis.performance ? performance.now() : 0;
            if (A - p < 62)
                return;
            let L = __ctx.N0(R * 0.35 + (I ? 0.3 : 0), 0, 1), O = __ctx.N0(D * 0.4 + R * 0.25 + (C ? 0.25 : 0), 0, 1);
            L + O > 0.05 && ((p = A), z(L, O, 90));
        },
        dispose() {
            s.removeEventListener &&
                (s.removeEventListener("keydown", w),
                    s.removeEventListener("keyup", S),
                    s.removeEventListener("blur", M));
        },
    };
    function z(D, R, I) {
        if (!u || l !== "pad")
            return;
        let C = T(), A = C && C.vibrationActuator;
        if (!(!A || !A.playEffect))
            try {
                let L = A.playEffect("dual-rumble", {
                    startDelay: 0,
                    duration: I,
                    strongMagnitude: D,
                    weakMagnitude: R,
                });
                L && L.catch && L.catch(() => { });
            }
            catch { }
    }
    return k;
}
__ctx.createInputManager = createInputManager;
__ctx.S2 = {
    countdown: 5,
    nose: 2,
    startBox: 6,
    settle: 0.8,
    falseStart: 10,
    cutPenalty: 5,
    cutMargin: 1.4,
    cutSaves: 0.1,
    cutPace: 14,
    cutFades: 10,
    paceSide: 4.5,
    paceBrake: 4,
    paceGas: 2.5,
    paceTop: 40,
    paceFades: 5,
    controlMargin: 9,
    missedControl: 30,
    jumpLength: 30,
    jumpHold: 0.6,
    jumpPace: 16,
    resetPenalty: 10,
    resetBack: 6,
    resetCooldown: 1.2,
    stuckAfter: 3.5,
    stuckSpeed: 0.7,
    rolledAfter: 1.4,
    wrongWaySpeed: -2.5,
    wrongWayAfter: 1.2,
    offRoadMargin: 2,
    stopZone: 9,
};
}
