// @ts-nocheck
export function init(__ctx: any): void {
function createGameUi(s, { onAction: t = () => { }, input: e = null, settings: i = {}, onSettings: n = null, } = {}) {
    let r = document.createElement("div");
    ((r.className = "sf"), (r.dataset.device = "keys"));
    let o = document.createElement("style");
    ((o.textContent = __ctx.Sv), document.head.append(o), s.append(r));
    let a = __ctx.createHudDom(r), l = document.createElement("div");
    ((l.className = "toasts"), r.append(l), (a.el.style.display = "none"));
    let h = (N, H = {}) => t({ type: N, ...H }), c = new __ctx.Lu((N) => h("sound", { name: N })), f = __ctx.b0(i), u = {}, p = {}, g = [1920, 1080], m = null, d = null, v = null, x = !1, b = !0, y = null, w = () => {
        let N = s.clientWidth || innerWidth, H = s.clientHeight || innerHeight, q = Math.min(N / 1920, H / 1080), K = g.join();
        (r.style.setProperty("--u", q.toFixed(5) + "px"),
            (g = [Math.round(N / q), Math.round(H / q)]),
            K !== g.join() && d && d.name === "select" && _());
    };
    w();
    let S = typeof ResizeObserver < "u" ? new ResizeObserver(w) : null;
    S ? S.observe(s) : addEventListener("resize", w);
    let M = {
        get name() {
            return d && d.name;
        },
        get data() {
            return d && d.data;
        },
        get el() {
            return d && d.el;
        },
        get held() {
            return m;
        },
        settings: f,
        cache: p,
        emit: h,
        ui: null,
        refresh(N) {
            d && _(N);
        },
    };
    function _(N) {
        let { page: H, el: q, data: K } = d, W = N ? null : c.on && c.on.dataset.id;
        q.classList.remove("enter");
        let Y = q.querySelector(".scroll")?.scrollTop;
        ((q.innerHTML = __ctx.A2(H.render(K, M))),
            H.hasFocus !== !1 ? c.attach(q, W) : ((c.root = q), (c.on = null)));
        let j = Y != null && !N && q.querySelector(".scroll");
        (j && (j.scrollTop = Y), H.mount && H.mount(q, K, M));
    }
    let T = (N) => {
        ((m = N), d.page.moved && d.page.moved(c.on, d.data, M));
    };
    c.onmove = (N) => {
        (N.dataset.id !== m && (m = null),
            d &&
                !v &&
                ((u[d.name] = N.dataset.id),
                    d.page.moved && d.page.moved(N, d.data, M)));
    };
    let E = {
        root: r,
        hudView: a,
        sheet: () => g,
        get screen() {
            return d ? d.name : "hud";
        },
        get hidden() {
            return x;
        },
        settings: f,
        show(N, H = {}) {
            let q = d && d.name, K = N === "menu" ||
                (N === "pause" &&
                    ["settings", "controls", "photo", "replay"].includes(q)) ||
                ((N === "results" || N === "podium") && q === "replay");
            (x &&
                !(N === q ||
                    (N === "replay" && q === "photo") ||
                    (N === "photo" && q === "replay")) &&
                E.hide(!1),
                z(),
                d && (d.el.remove(), (d = null)),
                (c.root = c.on = m = null),
                (c.last = {}));
            let W = N === "hud";
            if (((a.el.style.display = W && b ? "" : "none"),
                (r.dataset.screen = N),
                E.context(),
                W))
                return (H.stage && (a.begin(H.stage), a.units(f.units)), E);
            let Y = __ctx.$c[N];
            if (!Y)
                throw new Error("No such page: " + N);
            let j = document.createElement("section");
            return ((j.className = `scr enter ${Y.cls || ""}`),
                (j.dataset.page = N),
                r.insertBefore(j, l),
                (d = { name: N, page: Y, el: j, data: H }),
                (j.innerHTML = __ctx.A2(Y.render(H, M))),
                Y.hasFocus !== !1
                    ? c.attach(j, H.focus || (K && u[N]))
                    : (c.root = j),
                Y.mount && Y.mount(j, H, M),
                E);
        },
        patch(N) {
            return (d && (Object.assign(d.data, N), _()), E);
        },
        context() {
            if (!e)
                return;
            let N = d ? d.name : r.dataset.screen;
            e.context(N === "hud"
                ? "drive"
                : N === "replay"
                    ? "replay"
                    : N === "photo"
                        ? "photo"
                        : "menu");
        },
        hud: (N) => a.update(N),
        event: (N) => a.event(N),
        rehearse: (N) => __ctx.v2(r, N),
        progress(N, H) {
            d && d.name === "loading" && d.page.progress(d.el, N, H, d.data);
        },
        replayTime(N) {
            d && d.name === "replay" && d.page.tick(d.el, N, d.data);
        },
        toast(N, H = 2800) {
            let q = document.createElement("div");
            ((q.className = "toast"),
                (q.textContent = N),
                l.append(q),
                setTimeout(() => {
                    (q.classList.add("bye"), setTimeout(() => q.remove(), 320));
                }, H));
        },
        hide(N = !x) {
            return ((x = N),
                r.classList.toggle("hidden", N),
                h("hidden", { value: N }),
                N);
        },
        ask({ title: N, text: H, yes: q = "Yes", no: K = "No" }, W) {
            (z(),
                (v = document.createElement("div")),
                (v.className = "veil"),
                (v.innerHTML = `<div class="ask"><h2>${__ctx.Ce(N)}</h2><p>${__ctx.Ce(H)}</p><div class="two"><div class="nav" data-id="no" data-first>${__ctx.Ce(K)}</div><div class="nav" data-id="yes">${__ctx.Ce(q)}</div></div></div>`),
                r.append(v),
                (y = W),
                (E.beforeAsk = c.on),
                c.attach(v));
        },
        setSetting(N, H) {
            f[N] !== H &&
                ((f[N] = H),
                    D(N),
                    h("setting", { key: N, value: H, settings: f }),
                    n && n(f));
        },
        nav(N) {
            if (x) {
                d &&
                    !v &&
                    (d.page.blind
                        ? d.page.blind(N, d.data, M)
                        : N === "back" && d.page.back && d.page.back(d.data, M));
                return;
            }
            if (v) {
                if (N === "ok")
                    return k(c.on && c.on.dataset.id === "yes");
                if (N === "back")
                    return k(!1);
                ["left", "right", "up", "down"].includes(N) &&
                    c.move(N === "up" ? "left" : N === "down" ? "right" : N);
                return;
            }
            if (!d)
                return;
            let { page: H, data: q } = d, K = c.on, W = !!K && "grab" in K.dataset;
            if (W && (N === "ok" || N === "start"))
                return (h("sound", { name: "ok" }), T(m ? null : K.dataset.id));
            if (m && N === "back")
                return (h("sound", { name: "back" }), T(null));
            if (N === "ok" || N === "start") {
                if (H.ok)
                    return (h("sound", { name: "ok" }), H.ok(q, M));
                K && (h("sound", { name: "ok" }), H.act(K.dataset.id, q, M));
            }
            else
                N === "back"
                    ? H.back && (h("sound", { name: "back" }), H.back(q, M))
                    : N === "prev" || N === "next"
                        ? H.tab &&
                            (h("sound", { name: "move" }),
                                H.tab(N === "next" ? 1 : -1, q, M))
                        : N === "x" || N === "y" || N === "cam"
                            ? H[N] && (h("sound", { name: "ok" }), H[N](q, M))
                            : K && K.closest(".cells")
                                ? N === "left" || N === "right"
                                    ? c.move(N)
                                    : "adj" in K.dataset &&
                                        (h("sound", { name: "move" }),
                                            H.adjust(K.dataset.id, N === "up" ? 1 : -1, q, M))
                                : (N === "left" || N === "right") &&
                                    K &&
                                    "adj" in K.dataset &&
                                    (!W || m)
                                    ? (h("sound", { name: "move" }),
                                        H.adjust(K.dataset.id, N === "right" ? 1 : -1, q, M))
                                    : c.move(N);
        },
        command(N) {
            N === "hide"
                ? d
                    ? E.hide()
                    : ((x = !1),
                        (b = !b),
                        (a.el.style.display = b ? "" : "none"),
                        h("hidden", { value: !b }))
                : d && d.name === "replay" && N === "replayCamera"
                    ? __ctx.$c.replay.cam(d.data, M)
                    : d &&
                        d.name === "replay" &&
                        (N === "free" || N === "restart" || N === "play")
                        ? __ctx.$c.replay.act(N, d.data, M)
                        : d && d.name === "replay" && /^(back|ahead)\d$/.test(N)
                            ? __ctx.$c.replay.step((N[0] === "b" ? -1 : 1) * +N.at(-1), d.data, M)
                            : h("command", { name: N });
        },
        dispose() {
            (removeEventListener("pointermove", L),
                removeEventListener("pointerup", O),
                removeEventListener("pointercancel", O),
                removeEventListener("blur", O),
                S && S.disconnect(),
                r.remove(),
                o.remove());
        },
    };
    M.ui = E;
    function k(N) {
        let H = y, q = E.beforeAsk;
        (z(),
            d && c.attach(d.el, q && q.dataset.id),
            h("sound", { name: N ? "ok" : "back" }),
            H && H(N));
    }
    function z() {
        v && (v.remove(), (v = null), (y = null));
    }
    function D(N) {
        ((N === "units" || !N) && a.units(f.units),
            (N === "uiScale" || !N) &&
                a.el.style.setProperty("--ui", f.uiScale / 100),
            (N === "hud" || !N) && (b = f.hud),
            e && (N === "rumble" || !N) && (e.rumble = f.rumble));
    }
    D();
    let R = -1, I = -1;
    r.addEventListener("mousemove", (N) => {
        if (N.clientX === R && N.clientY === I)
            return;
        ((R = N.clientX), (I = N.clientY));
        let H = N.target.closest(".nav");
        H && c.root && c.root.contains(H) && H !== c.on && c.set(H, !1, !0);
    });
    let C = !1, A = (N) => {
        let H = d.el.querySelector("[data-time]").getBoundingClientRect();
        d.page.seek(Math.max(0, Math.min(1, (N.clientX - H.left) / H.width)), d.data, M);
    };
    r.addEventListener("pointerdown", (N) => {
        N.button ||
            !d ||
            v ||
            !N.target.closest("[data-time]") ||
            ((C = !0), h("replay", { op: "hold", value: !0 }), A(N));
    });
    let L = (N) => {
        C && d && d.name === "replay" && A(N);
    }, O = () => {
        C && ((C = !1), h("replay", { op: "hold", value: !1 }));
    };
    return (addEventListener("pointermove", L),
        addEventListener("pointerup", O),
        addEventListener("pointercancel", O),
        addEventListener("blur", O),
        r.addEventListener("click", (N) => {
            if (N.target.tagName === "INPUT")
                return;
            let H = N.target.closest("[data-hint]"), q = N.target.closest(".nav"), K = N.target.closest("[data-tab]");
            if (H) {
                H.dataset.hint === "hide" ? E.command("hide") : E.nav(H.dataset.hint);
                return;
            }
            if (!d && !v)
                return;
            if (K) {
                d.page.pickTab(+K.dataset.tab, d.data, M);
                return;
            }
            if (!q)
                return;
            if (v)
                return k(q.dataset.id === "yes");
            c.set(q, !0, !0);
            let W = N.target.closest("[data-step]"), Y = "adj" in q.dataset && [...q.querySelectorAll(".chev")], j = N.target.closest(".chev");
            if (W)
                d.page.adjust(q.dataset.id, +W.dataset.step, d.data, M);
            else if (j && Y)
                d.page.adjust(q.dataset.id, Y.indexOf(j) ? 1 : -1, d.data, M);
            else if (q.classList.contains("sl")) {
                let Z = q.querySelector(".ticks").getBoundingClientRect(), $ = (N.clientX - Z.left) / Z.width, Q = +getComputedStyle(q.querySelector(".ticks")).getPropertyValue("--v");
                d.page.adjust(q.dataset.id, $ > Q ? 1 : -1, d.data, M);
            }
            else
                (h("sound", { name: "ok" }), d.page.act(q.dataset.id, d.data, M));
        }),
        e &&
            (e.on("nav", (N) => E.nav(N)),
                e.on("command", (N) => E.command(N)),
                e.on("device", (N) => {
                    r.dataset.device = N;
                })),
        E);
}
__ctx.createGameUi = createGameUi;
__ctx.ls = [
    {
        px: 0.17,
        py: 0.23,
        a: 2.35,
        p: 0.94,
        plough: 0.12,
        ls: 0.07,
        lx: 0.24,
        ly: 0.42,
        bk: 26e4,
        bc: 9e3,
        bm: 0.45,
    },
    {
        px: 0.26,
        py: 0.33,
        a: 2.05,
        p: 0.99,
        plough: 0.12,
        ls: 0.05,
        lx: 0.26,
        ly: 0.46,
        bk: 18e4,
        bc: 9e3,
        bm: 0.5,
    },
    {
        px: 0.2,
        py: 0.28,
        a: 2,
        p: 0.9,
        plough: 0.14,
        ls: 0.06,
        lx: 0.26,
        ly: 0.46,
        bk: 13e4,
        bc: 9e3,
        bm: 0.52,
    },
    {
        px: 0.15,
        py: 0.21,
        a: 2.25,
        p: 0.92,
        plough: 0.09,
        ls: 0.05,
        lx: 0.24,
        ly: 0.42,
        bk: 2e5,
        bc: 8e3,
        bm: 0.18,
    },
    {
        px: 0.09,
        py: 0.14,
        a: 2.2,
        p: 0.8,
        plough: 0,
        ls: 0.08,
        lx: 0.22,
        ly: 0.38,
        bk: 26e4,
        bc: 8e3,
        bm: 0.08,
    },
    {
        px: 0.3,
        py: 0.36,
        a: 1.8,
        p: 1,
        plough: 0.3,
        ls: 0.03,
        lx: 0.3,
        ly: 0.5,
        bk: 34e3,
        bc: 9e3,
        bm: 0.22,
    },
    {
        px: 0.1,
        py: 0.14,
        a: 2.3,
        p: 0.82,
        plough: 0,
        ls: 0.1,
        lx: 0.22,
        ly: 0.36,
        bk: 3e5,
        bc: 9e3,
        bm: 0.4,
    },
    {
        px: 0.24,
        py: 0.32,
        a: 1.9,
        p: 0.93,
        plough: 0.15,
        ls: 0.05,
        lx: 0.26,
        ly: 0.46,
        bk: 9e4,
        bc: 9e3,
        bm: 0.35,
    },
];
__ctx.nh = [
    {
        name: "packed gravel",
        mu: 0.78,
        loose: 0.35,
        drag: 0.01,
        rough: 0.004,
        dust: 1,
    },
    {
        name: "loose gravel",
        mu: 0.68,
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
        mu: 0.42,
        loose: 0.3,
        drag: 0.012,
        rough: 0.003,
        dust: 0.6,
    },
    { name: "ice", mu: 0.23, loose: 0, drag: 0.002, rough: 0.001, dust: 0.1 },
    {
        name: "deep snow",
        mu: 0.36,
        loose: 1,
        drag: 0.18,
        rough: 0.01,
        dust: 1,
    },
    { name: "asphalt", mu: 0.98, loose: 0, drag: 0, rough: 0.001, dust: 0 },
    { name: "mud", mu: 0.45, loose: 0.8, drag: 0.08, rough: 0.008, dust: 0 },
];
}
