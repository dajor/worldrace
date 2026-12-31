// @ts-nocheck
export function init(__ctx: any): void {
function createPostProcessor({ renderer: s, quality: t = {} }) {
    let e = s.getContext(), i = __ctx.Bn, n = __ctx.Ni, r = __ctx.sn, o = __ctx.fi, a = s.capabilities.maxSamples || 4, l = Object.assign({
        name: "high",
        scale: 1,
        msaa: 4,
        ao: !0,
        volumetric: !0,
        motionBlur: 1,
        dof: !0,
    }, t), h = {
        motionBlur: 1,
        dof: !0,
        grain: 1,
        bloom: 1,
        ao: 1,
        vol: 1,
        sharpen: 1,
        vignette: 1,
        autoExposure: 1,
        lens: 1,
        flare: 1,
        fxaa: "auto",
    }, c = new __ctx.Ci();
    c.setAttribute("position", new __ctx.qe(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    let f = new __ctx.Xe(c, null), u = new __ctx.qs(), p = new __ctx.jr(-1, 1, 1, -1, 0, 1);
    ((f.frustumCulled = !1),
        (f.matrixAutoUpdate = !1),
        u.add(f),
        (u.matrixWorldAutoUpdate = !1));
    let g = new Map(), m = { value: new __ctx.je(0.1, 1e3) }, d = { value: new __ctx.We() }, v = { value: new __ctx.je(1, 1) }, x = { value: new __ctx.je(1, 1) }, b = (pt = 0, Ft = 0) => new __ctx.je(pt, Ft), y = (pt = 0, Ft = 0, V = 0) => new __ctx._t(pt, Ft, V), w = (pt = 0, Ft = 0, V = 0, ut = 0) => new __ctx.We(pt, Ft, V, ut), S = () => new __ctx.Pe(), M = () => ({ value: null });
    function _(pt, Ft, V = {}, ut = {}, bt = __ctx._m, vt = !1) {
        let Et = new __ctx._c({
            name: "post-" + pt,
            glslVersion: __ctx.Uc,
            vertexShader: bt,
            fragmentShader: __ctx.dy + Ft,
            uniforms: { uNF: m, ...V },
            defines: ut,
            depthTest: !1,
            depthWrite: !1,
            toneMapped: !1,
            blending: __ctx.Xs,
        });
        return (vt &&
            ((Et.blending = __ctx.cr),
                (Et.blendSrc = __ctx.Ts),
                (Et.blendDst = __ctx.vo),
                (Et.blendSrcAlpha = __ctx.il),
                (Et.blendDstAlpha = __ctx.Ts)),
            g.set(pt, Et),
            Et);
    }
    let T = (pt, Ft, V) => {
        V === !1
            ? Ft in pt.defines && (delete pt.defines[Ft], (pt.needsUpdate = !0))
            : pt.defines[Ft] !== V &&
                ((pt.defines[Ft] = V), (pt.needsUpdate = !0));
    }, E = (pt, Ft) => {
        ((f.material = pt), s.setRenderTarget(Ft), s.render(u, p));
    }, k = { value: S() }, z = { value: S() }, D = { value: S() }, R = {
        tZ: M(),
        uUn: d,
        uFull: v,
        uCamW: { value: S() },
        uFrom: { value: y() },
    }, I = {
        halfz: _("halfz", __ctx.py, { tDepth: M() }),
        ao: _("ao", __ctx.my, { tZ: M(), uUn: d, uFull: v, uAO: { value: y(1, 500, 90) } }, { SLICES: 2, STEPS: 4 }),
        aoBlur: _("aoBlur", __ctx.Em, { tIn: M() }, { AO: 1 }),
        volSun: _("volSun", __ctx.vy, {
            ...R,
            uTime: __ctx.Ge.uTime,
            tS0: M(),
            tS1: M(),
            uCanopy: __ctx.Ge.uCanopy,
            uM0: { value: S() },
            uM1: { value: S() },
            uMap: __ctx.Ge.uMap,
            uShift: __ctx.Ge.uShift,
            uFogA: __ctx.Ge.uFogA,
            uSunDir: __ctx.Ge.uSunDir,
            uTint: { value: y() },
            uVol: { value: y() },
        }, { STEPS: 24 }),
        volSpot: _("volSpot", __ctx.xy, {
            ...R,
            uTime: __ctx.Ge.uTime,
            tS0: M(),
            tS1: M(),
            tC0: M(),
            uM0: { value: S() },
            uM1: { value: S() },
            uSP: { value: [w(), w(), w(), w()] },
            uSD: { value: [w(), w(), w(), w()] },
            uSC: { value: [y(), y(), y(), y()] },
            uSh: { value: y() },
            uN: { value: 0 },
            uVol: { value: w() },
            uWind: { value: y() },
        }, { STEPS: 9 }),
        volBlur: _("volBlur", __ctx.Em, { tIn: M() }, { STEP2: 2, STRIDE: 1 }),
        combine: _("combine", __ctx.yy, {
            tScene: M(),
            tDepth: M(),
            tAO: M(),
            tVol: M(),
            uOn: { value: b() },
            uAOk: { value: 1 },
        }),
        softUp: _("softUp", __ctx.by, { tSoft: M(), tDepth: M(), tZ: M() }, {}, __ctx._m, !0),
        velocity: _("velocity", __ctx.wy, {
            tDepth: M(),
            uRe: k,
            uToCar: z,
            uCarPrev: D,
            uUn: d,
            uRes: v,
            uShut: { value: b() },
            uHalf: { value: y() },
            uMid: { value: y() },
            uWh: { value: [w(), w(), w(), w()] },
            uWa: { value: w() },
            uWr: { value: 0 },
        }),
        tileX: _("tileX", __ctx.Tm, { tIn: M(), uStep: { value: b(1, 0) }, uK: { value: 32 } }, { SKIP: 2 }),
        tileY: _("tileY", __ctx.Tm, { tIn: M(), uStep: { value: b(0, 1) }, uK: { value: 32 } }, { SKIP: 1 }),
        tileN: _("tileN", __ctx.My, { tIn: M() }),
        mblur: _("mblur", __ctx.Sy, { tIn: M(), tVel: M(), tTile: M(), uRes: v, uK: { value: 32 } }, { SAMPLES: 12 }),
        dofPre: _("dofPre", __ctx.Ey, {
            tIn: M(),
            tDepth: M(),
            uCoc: { value: y() },
        }),
        dofTileX: _("dofTileX", __ctx.Am, { tIn: M(), uStep: { value: b(1, 0) }, uK: { value: 16 } }, { NEARCOC: "-c.a" }),
        dofTileY: _("dofTileY", __ctx.Am, { tIn: M(), uStep: { value: b(0, 1) }, uK: { value: 16 } }, { NEARCOC: "c.r" }),
        dofGather: _("dofGather", __ctx.Ty, {
            tIn: M(),
            tTile: M(),
            uHalfRes: x,
            uK: { value: 16 },
            uMax: { value: 16 },
        }, { SAMPLES: 40 }),
        dofOut: _("dofOut", __ctx.Ay, {
            tIn: M(),
            tDof: M(),
            tDepth: M(),
            uHalfRes: x,
            uCoc: null,
        }),
        downFirst: _("downFirst", __ctx.Rm, { tIn: M(), uPx: { value: b() } }, { FIRST: 1, KARIS: ".35", CAP: "260." }),
        down: _("down", __ctx.Rm, { tIn: M(), uPx: { value: b() } }),
        up: _("up", __ctx.Ry, {
            tIn: M(),
            tSame: M(),
            uPx: { value: b() },
            uW: { value: b() },
        }),
        expose: _("expose", __ctx.ky, {
            tIn: M(),
            tPrev: M(),
            uE: { value: w() },
            uL: { value: w() },
        }),
        final: _("final", __ctx.Iy, {
            tIn: M(),
            tBloom: M(),
            tLens: M(),
            tLut: M(),
            tExp: M(),
            tDepth: M(),
            uIn: v,
            uOut: { value: b() },
            uB: { value: w() },
            uG: { value: w() },
            uF: { value: w() },
            uLens: { value: w() },
            uSunC: { value: y() },
            uDmg: { value: y() },
            uSeed: { value: 0 },
            uSunS: { value: w() },
            uSunR: { value: b() },
        }, { LUTLO: __ctx.Ld.toFixed(4), LUTHI: __ctx.Cm.toFixed(4) }, __ctx.Cy),
        fxaa: _("fxaa", __ctx.Ly, { tIn: M(), uPx: { value: b() } }),
        copy: _("copy", __ctx.zy, {
            tIn: M(),
            uK: { value: w(1) },
            uMode: { value: 0 },
        }),
    };
    I.dofOut.uniforms.uCoc = I.dofPre.uniforms.uCoc;
    let C = (pt, Ft, V = {}) => new __ctx.is(Math.max(1, pt | 0), Math.max(1, Ft | 0), {
        type: i,
        format: n,
        minFilter: o,
        magFilter: o,
        depthBuffer: !1,
        stencilBuffer: !1,
        generateMipmaps: !1,
        ...V,
    }), A = null, L = 0, O = 0, N = 0, H = 0, q = null, K = [0, 1].map(() => C(1, 1, { minFilter: r, magFilter: r })), W = 0;
    function Y() {
        if (A) {
            for (let pt in A) {
                let Ft = A[pt];
                Array.isArray(Ft)
                    ? Ft.forEach((V) => V.dispose())
                    : Ft &&
                        (Ft.depthTexture && Ft.depthTexture.dispose(), Ft.dispose());
            }
            A = null;
        }
    }
    let j = { minFilter: r, magFilter: r }, Z = { ...j, format: __ctx.zc }, $ = { ...j, format: __ctx.Mo }, Q = (pt) => C(x.value.x, x.value.y, pt), J = {
        hz: () => Q({ ...$, type: __ctx._n }),
        ao1: () => Q(Z),
        ao2: () => Q(Z),
        vol: () => Q(j),
        vol2: () => Q(j),
        soft: () => Q(),
        d1: () => Q(),
        d2: () => Q(),
        ldr: () => C(N, H, { type: __ctx.Sn }),
        vel: () => C(L, O, j),
        t1: () => C(Math.ceil(L / ve()), O, Z),
        t2: () => C(Math.ceil(L / ve()), Math.ceil(O / ve()), Z),
        t3: () => C(Math.ceil(L / ve()), Math.ceil(O / ve()), Z),
        dt1: () => C(Math.ceil(x.value.x / B), x.value.y, $),
        dt2: () => C(Math.ceil(x.value.x / B), Math.ceil(x.value.y / B), $),
    }, lt = (pt) => A[pt] || (A[pt] = J[pt]()), et = (pt) => {
        A && A[pt] && (A[pt].dispose(), delete A[pt]);
    }, B = 0;
    function xt() {
        let pt = __ctx._r(q ?? l.scale ?? 1, 0.3, 2), Ft = Math.max(16, Math.round(N * pt)), V = Math.max(16, Math.round(H * pt));
        if (A && L === Ft && O === V && A.scene.samples === yt())
            return;
        (Y(), (L = Ft), (O = V), v.value.set(Ft, V));
        let ut = (Ft + 1) >> 1, bt = (V + 1) >> 1;
        x.value.set(ut, bt);
        let vt = new __ctx.ia(Ft, V, __ctx.hr);
        ((vt.minFilter = vt.magFilter = r),
            (A = {
                scene: C(Ft, V, {
                    depthBuffer: !0,
                    depthTexture: vt,
                    samples: yt(),
                    minFilter: r,
                    magFilter: r,
                }),
                a: C(Ft, V),
                b: C(Ft, V),
            }));
        let Et = (A.bd = []);
        A.bu = [];
        let Zt = ut, Qt = bt;
        for (let re = 0; re < 7 && Qt >= 4 && Zt >= 4; re++)
            (Et.push(C(Zt, Qt)),
                re && A.bu.push(C(Et[re - 1].width, Et[re - 1].height)),
                (Zt = Math.max(1, Zt >> 1)),
                (Qt = Math.max(1, Qt >> 1)));
        ie = !0;
    }
    let yt = () => Math.min(l.msaa | 0, a), it = null, at = null, dt = new Float64Array(6).fill(NaN), ft = "";
    function Vt(pt, Ft) {
        let V = pt.tint, ut = [
            pt.saturation ?? 1,
            pt.contrast ?? 1,
            V ? V[0] : 1,
            V ? V[1] : 1,
            V ? V[2] : 1,
        ], bt = it && ft === Ft;
        for (let vt = 0; vt < 5; vt++)
            dt[vt] !== ut[vt] && ((bt = !1), (dt[vt] = ut[vt]));
        bt || ((ft = Ft), (it = __ctx.Dy(pt, Ft, 40, it)));
    }
    let It = { exposure: 1, bloom: 1, vol: 0 }, G = e.getExtension("EXT_disjoint_timer_query_webgl2"), P = {}, F = [], X = !1, tt = null, ot = [];
    function wt(pt) {
        if (!(!X || !G) &&
            (tt && (e.endQuery(G.TIME_ELAPSED_EXT), ot.push(tt), (tt = null)), pt)) {
            let Ft = F.pop() || { q: e.createQuery(), n: "" };
            ((Ft.n = pt), e.beginQuery(G.TIME_ELAPSED_EXT, Ft.q), (tt = Ft));
        }
    }
    function Bt() {
        for (; ot.length && e.getQueryParameter(ot[0].q, e.QUERY_RESULT_AVAILABLE);) {
            let pt = ot.shift(), Ft = e.getQueryParameter(pt.q, e.QUERY_RESULT) / 1e6;
            ((P[pt.n] = P[pt.n] === void 0 ? Ft : P[pt.n] * 0.9 + Ft * 0.1),
                F.push(pt));
        }
    }
    let kt = S(), Nt = S(), mt = S(), Mt = S(), gt = S(), Yt = S(), Xt = S(), Ht = y(), At = y(), ht = y(), Ut = y(), Gt = y(), Rt = y(), U = new __ctx.Ae(), Ot = w(), ie = !0, Dt = !0, oe, ne = !1, _e = 0, xe = null, we = !1, Se = (pt, Ft) => (pt.isVector3 ? pt.getComponent(Ft) : pt[Ft]);
    function Ee(pt, Ft, V) {
        let ut = pt.look, bt = pt.sun && pt.sun.lights, vt = I.volSun, Et = vt.uniforms, Zt = bt && bt[0] && bt[0].shadow.map, Qt = bt && bt[1] && bt[1].shadow.map;
        return Zt
            ? ((Et.tS0.value = Zt.texture),
                Et.uM0.value.copy(bt[0].shadow.matrix),
                (Et.tS1.value = Qt ? Qt.texture : Zt.texture),
                Qt && Et.uM1.value.copy(bt[1].shadow.matrix),
                Et.uTint.value.copy(__ctx.Ge.uFogSun.value).multiplyScalar(3.2 * V),
                Et.uVol.value.set(0.0125 *
                    __ctx._r(Math.exp(-((Ft.userData.height || 0) - 6) * 0.07), 0.08, 1) *
                    (1 + 1.5 * (ut.mist || 0)), ut.volReach || 130, Qt ? 2 : 1),
                (R.tZ.value = A.hz.texture),
                E(vt, A.vol),
                !0)
            : !1;
    }
    function fe(pt, Ft, V) {
        let ut = Ft && Ft.lights && Ft.lights.spots;
        if (!ut || !ut.length)
            return !1;
        let bt = I.volSpot.uniforms, vt = 0;
        (bt.uSh.value.set(0, 0, 0),
            (bt.tS0.value = bt.tS1.value = bt.tC0.value = __ctx.Ge.uCanopy.value));
        for (let Jt = 0; Jt < 2; Jt++)
            for (let nt = 0; nt < ut.length && vt < 4; nt++) {
                let ct = ut[nt], St = ct.castShadow && ct.shadow && ct.shadow.map;
                !ct.visible ||
                    !(ct.intensity > 0) ||
                    !!St != (Jt === 0) ||
                    (Gt.setFromMatrixPosition(ct.matrixWorld),
                        Rt.setFromMatrixPosition(ct.target.matrixWorld).sub(Gt).normalize(),
                        bt.uSP.value[vt].set(Gt.x, Gt.y, Gt.z, Math.min(ct.distance || 90, 90)),
                        bt.uSD.value[vt].set(Rt.x, Rt.y, Rt.z, Math.cos(ct.angle)),
                        bt.uSC.value[vt]
                            .set(ct.color.r, ct.color.g, ct.color.b)
                            .multiplyScalar(ct.intensity),
                        St && vt === 0
                            ? ((bt.tS0.value = St.texture),
                                bt.uM0.value.copy(ct.shadow.matrix),
                                (bt.uSh.value.x = 1),
                                ct.map && ((bt.tC0.value = ct.map), (bt.uSh.value.z = 1)))
                            : St &&
                                vt === 1 &&
                                ((bt.tS1.value = St.texture),
                                    bt.uM1.value.copy(ct.shadow.matrix),
                                    (bt.uSh.value.y = 1)),
                        vt++);
            }
        if (!vt)
            return !1;
        let Et = pt.look, Zt = Et.snowing || 0, Qt = Et.mist || 0, re = pt.wind;
        return ((bt.uN.value = vt),
            bt.uVol.value.set(V * (0.002 + 0.0026 * Zt + 0.006 * Qt), 0.004 + 0.006 * Zt + 0.01 * Qt, 0.25 + 0.5 * Zt, 0.5),
            re && re.dir && bt.uWind.value.copy(re.dir).multiplyScalar(1.6),
            (bt.uWind.value.y = -0.6),
            (R.tZ.value = A.hz.texture),
            E(I.volSpot, A.vol),
            !0);
    }
    function Ie(pt, Ft) {
        let { camera: V, car: ut, photo: bt, wheels: vt } = pt, Et = h.motionBlur * (l.motionBlur ?? 1), Zt = __ctx._r(__ctx.MA / __ctx._r(Ft, 1 / 400, 0.5), 0, 1), Qt = ie || !!pt.cut;
        ((ie = !1), (Dt = !1));
        let re = V.userData.cut;
        (re !== oe && ((Qt = !0), (oe = re)),
            V.getWorldPosition(Ht),
            V.getWorldDirection(ht),
            (Ht.distanceToSquared(At) > 36 || ht.dot(Ut) < 0.8) && (Qt = !0),
            kt.multiplyMatrices(V.projectionMatrix, V.matrixWorldInverse),
            Nt.copy(kt).invert());
        let Jt = ut && ut.group;
        if (Jt && (Mt.copy(Jt.matrixWorld), ne)) {
            let St = Mt.elements, zt = gt.elements;
            (St[12] - zt[12]) ** 2 +
                (St[13] - zt[13]) ** 2 +
                (St[14] - zt[14]) ** 2 >
                16 && (Qt = !0);
        }
        let nt = Ft * (pt.rate ?? 1);
        if (bt && bt.vel) {
            let St = bt.shutter ?? 0.008, zt = Se(bt.vel, 0), Wt = Se(bt.vel, 1), Kt = Se(bt.vel, 2);
            (Yt.copy(V.matrixWorld),
                (Yt.elements[12] -= zt * St),
                (Yt.elements[13] -= Wt * St),
                (Yt.elements[14] -= Kt * St),
                mt.multiplyMatrices(V.projectionMatrix, Yt.invert()),
                gt.copy(Mt),
                (gt.elements[12] -= zt * St),
                (gt.elements[13] -= Wt * St),
                (gt.elements[14] -= Kt * St),
                (Zt = 1),
                (Qt = !1),
                (nt = St),
                (ne = !!Jt));
        }
        let ct = !Qt && Et > 0.01 && (Ft > 0 || bt);
        if (ct) {
            let St = I.velocity.uniforms;
            if ((k.value.multiplyMatrices(mt, Nt),
                St.uShut.value.set(Zt * Et, ve() * 0.98),
                Jt && ne)) {
                (Yt.copy(Mt).invert(),
                    z.value.multiplyMatrices(Yt, V.matrixWorld),
                    D.value.multiplyMatrices(mt, gt));
                let zt = ut.obb;
                zt
                    ? (St.uHalf.value.copy(zt.half), St.uMid.value.copy(zt.centre))
                    : (St.uHalf.value.set(1, 0.8, 2.2), St.uMid.value.set(0, 0.8, 0));
                let Wt = St.uMid.value.y - St.uHalf.value.y, Kt = St.uMid.value.y + St.uHalf.value.y + 0.05, le = Math.max(Wt, 0.03);
                if ((St.uHalf.value.set(St.uHalf.value.x + 0.05, (Kt - le) / 2, St.uHalf.value.z + 0.06),
                    (St.uMid.value.y = (Kt + le) / 2),
                    (St.uWr.value = 0),
                    vt && vt.length === 4)) {
                    let te = 0;
                    for (let qt = 0; qt < 4; qt++) {
                        let he = vt[qt], st = he.hub;
                        if (!st) {
                            te = 0;
                            break;
                        }
                        ((te = he.radius || (ut.wheelRadius ?? 0.325)),
                            St.uWh.value[qt].set(Se(st, 0), Se(st, 1), Se(st, 2), 0),
                            St.uWa.value.setComponent(qt, __ctx.Fd(he.omega, 0) * nt));
                    }
                    St.uWr.value = te * 1.01;
                }
            }
            else
                (St.uHalf.value.set(-1, -1, -1), (St.uWr.value = 0));
        }
        return (mt.copy(kt),
            Jt && gt.copy(Mt),
            (ne = !!Jt),
            At.copy(Ht),
            Ut.copy(ht),
            (Dt = Qt),
            ct);
    }
    let ve = () => __ctx._r(Math.round(O / 34), 8, 60);
    function Fe(pt) {
        let { scene: Ft, camera: V, soft: ut, softUniforms: bt, world: vt, car: Et, view: Zt, photo: Qt, time: re, } = pt;
        (A || (s.getDrawingBufferSize(ue), rt.setSize(ue.x, ue.y)),
            (xe = pt),
            _e++);
        let Jt = __ctx._r(__ctx.Fd(pt.dt, 1 / 60), 0, 0.5), nt = (vt && vt.look) || It, ct = (vt && vt.condition) || "evening", St = s.autoClear, zt = s.toneMapping, Wt = s.info.autoReset;
        s.getClearColor(U);
        let Kt = s.getClearAlpha();
        (Vt(nt, ct),
            X && Bt(),
            (s.toneMapping = __ctx.ms),
            (s.info.autoReset = !1),
            s.info.reset(),
            m.value.set(V.near, V.far),
            wt("scene"),
            (s.autoClear = !1),
            s.setRenderTarget(A.scene),
            s.setClearColor(0, 1),
            s.clear(!0, !0, !1),
            s.render(Ft, V));
        let le = V.projectionMatrix.elements, te = A.scene.depthTexture;
        (d.value.set(2 / le[0], 2 / le[5], (le[8] - 1) / le[0], (le[9] - 1) / le[5]),
            R.uCamW.value.copy(V.matrixWorld),
            R.uFrom.value.setFromMatrixPosition(V.matrixWorld));
        let qt = !!nt.night, he = (nt.vol ?? 0) * h.vol, st = l.ao !== !1 && h.ao > 0, Lt = l.name === "low" || l.name === "medium", Pt = !1, $t = !1;
        ((st || (l.volumetric !== !1 && he > 0) || (Lt && ut)) &&
            (wt("halfz"),
                lt("hz"),
                (I.halfz.uniforms.tDepth.value = te),
                E(I.halfz, A.hz)),
            st &&
                (wt("ao"),
                    lt("ao1"),
                    lt("ao2"),
                    (I.ao.uniforms.tZ.value = A.hz.texture),
                    I.ao.uniforms.uAO.value.set(1.1, le[5] * x.value.y * 0.5, 90),
                    E(I.ao, A.ao1),
                    (I.aoBlur.uniforms.tIn.value = A.ao1.texture),
                    E(I.aoBlur, A.ao2),
                    (Pt = !0)),
            l.volumetric !== !1 &&
                he > 0 &&
                vt &&
                (wt("shafts"),
                    lt("vol"),
                    lt("vol2"),
                    ($t = qt ? fe(vt, Et, he) : Ee(vt, V, he)),
                    $t &&
                        ((I.volBlur.uniforms.tIn.value = A.vol.texture),
                            E(I.volBlur, A.vol2))),
            wt("combine"));
        {
            let me = I.combine, Te = me.uniforms;
            (T(me, "AO", Pt ? 1 : !1),
                T(me, "VOL", $t ? 1 : !1),
                (Te.tScene.value = A.scene.texture),
                (Te.tDepth.value = te),
                (Te.tAO.value = Pt ? A.ao2.texture : null),
                (Te.tVol.value = $t ? A.vol2.texture : null),
                (Te.uAOk.value = nt.exposure ?? 1),
                E(me, A.a));
        }
        if (ut && ut.children.length && ut.visible) {
            wt("particles");
            let me = bt || ut.userData.uniforms, Te = Lt, Me = A.a;
            (Te && (Me = lt("soft")),
                me &&
                    (me.uDepth && (me.uDepth.value = te),
                        me.uRes && me.uRes.value.set(Me.width, Me.height),
                        me.uNearFar && me.uNearFar.value.set(V.near, V.far)),
                s.setRenderTarget(Me),
                Te && (s.setClearColor(0, 0), s.clear(!0, !1, !1)),
                s.render(ut, V),
                Te &&
                    ((I.softUp.uniforms.tSoft.value = Me.texture),
                        (I.softUp.uniforms.tDepth.value = te),
                        (I.softUp.uniforms.tZ.value = A.hz.texture),
                        E(I.softUp, A.a)));
        }
        let ae = A.a, ce = A.b;
        if (Ie(pt, Jt)) {
            wt("motion");
            let me = ve();
            (lt("vel"),
                lt("t1"),
                lt("t2"),
                lt("t3"),
                (I.velocity.uniforms.tDepth.value = te),
                E(I.velocity, A.vel),
                (I.tileX.uniforms.tIn.value = A.vel.texture),
                (I.tileX.uniforms.uK.value = me),
                E(I.tileX, A.t1),
                (I.tileY.uniforms.tIn.value = A.t1.texture),
                (I.tileY.uniforms.uK.value = me),
                E(I.tileY, A.t2),
                (I.tileN.uniforms.tIn.value = A.t2.texture),
                E(I.tileN, A.t3));
            let Te = I.mblur.uniforms;
            (T(I.mblur, "SAMPLES", Qt ? 48 : l.name === "ultra" ? 26 : l.name === "high" ? 18 : 10),
                (Te.tIn.value = ae.texture),
                (Te.tVel.value = A.vel.texture),
                (Te.tTile.value = A.t3.texture),
                (Te.uK.value = me),
                E(I.mblur, ce),
                (ae = A.b),
                (ce = A.a));
        }
        let Le = Qt || (h.dof && l.dof !== !1 && V.userData.dof) || null;
        if (Le && Le.focus > 0 && (Le.fstop || Le.aperture) < 30) {
            wt("dof");
            let me = le[5] * __ctx.Oy * 0.5, Te = Math.max(Le.focus, me * 4), Me = ((me * me) / ((Le.fstop || Le.aperture) * (Te - me)) / __ctx.Oy) *
                x.value.y *
                0.5 *
                h.dof, Ue = __ctx._r(x.value.y * (Qt ? 0.045 : 0.026), 4, 60);
            if (Me > 0.3) {
                let si = Math.ceil(Ue);
                (B !== si && (et("dt1"), et("dt2"), (B = si)),
                    lt("d1"),
                    lt("d2"),
                    lt("dt1"),
                    lt("dt2"),
                    I.dofPre.uniforms.uCoc.value.set(Me, Te, Ue),
                    (I.dofPre.uniforms.tIn.value = ae.texture),
                    (I.dofPre.uniforms.tDepth.value = te),
                    E(I.dofPre, A.d1),
                    (I.dofTileX.uniforms.tIn.value = A.d1.texture),
                    (I.dofTileX.uniforms.uK.value = si),
                    E(I.dofTileX, A.dt1),
                    (I.dofTileY.uniforms.tIn.value = A.dt1.texture),
                    (I.dofTileY.uniforms.uK.value = si),
                    E(I.dofTileY, A.dt2));
                let yi = I.dofGather.uniforms;
                (T(I.dofGather, "SAMPLES", Qt ? 140 : 40),
                    (yi.tIn.value = A.d1.texture),
                    (yi.tTile.value = A.dt2.texture),
                    (yi.uK.value = si),
                    (yi.uMax.value = Ue),
                    E(I.dofGather, A.d2));
                let zi = I.dofOut.uniforms;
                ((zi.tIn.value = ae.texture),
                    (zi.tDof.value = A.d2.texture),
                    (zi.tDepth.value = te),
                    E(I.dofOut, ce),
                    (ae = ce));
            }
        }
        wt("bloom");
        let Oe = A.bd, Ve = A.bu, se = Oe.length, pe = ae;
        for (let me = 0; me < se; me++) {
            let Te = me ? I.down : I.downFirst;
            ((Te.uniforms.tIn.value = pe.texture),
                Te.uniforms.uPx.value.set(1 / pe.width, 1 / pe.height),
                E(Te, Oe[me]),
                (pe = Oe[me]));
        }
        for (let me = se - 2, Te = Oe[se - 1], Me = 0.7; me >= 0; me--) {
            let Ue = me === 0 ? 0.8 : me === 1 || me < 4 ? 1 : 0.85, si = Ve[me], yi = I.up.uniforms;
            ((yi.tIn.value = Te.texture),
                (yi.tSame.value = Oe[me].texture),
                yi.uPx.value.set(1 / Te.width, 1 / Te.height),
                yi.uW.value.set(Ue / (Me + Ue), Me / (Me + Ue)),
                (Me += Ue),
                E(I.up, si),
                (Te = si));
        }
        wt("exposure");
        {
            let me = I.expose.uniforms, Te = (nt.exposure ?? 1) * ((qt && V.userData.gain) || 1), Me = nt.key || __ctx.SA[ct] || 0.12, Ue = 0.36 * h.autoExposure;
            ((me.tIn.value = Oe[Math.min(se - 1, 4)].texture),
                (me.tPrev.value = K[W].texture),
                me.uE.value.set(Te, Ue, Jt, Dt || !we ? 1 : 0),
                me.uL.value.set(0.62, 1.55, Me, 0),
                (W ^= 1),
                E(I.expose, K[W]),
                (we = !0));
        }
        ((jt = ae),
            (ee = te),
            de(pt, null),
            wt(null),
            (s.autoClear = St),
            (s.toneMapping = zt),
            s.setClearColor(U, Kt),
            (s.info.autoReset = Wt),
            rt.debug && ke(rt.debug));
    }
    let jt = null, ee = null, ue = b();
    function de(pt, Ft) {
        let { camera: V, world: ut, photo: bt } = pt, vt = (ut && ut.look) || It, Et = I.final, Zt = Et.uniforms, Qt = !!vt.night, re = L < N - 1, Jt = h.lens > 0 && !bt ? V.userData.lens || pt.lens : null, nt = V.projectionMatrix.elements;
        (T(Et, "UPSCALE", re ? 1 : !1),
            T(Et, "LENS", Jt && (Jt.drops > 0.01 || Jt.specks > 0.01) ? 1 : !1));
        let ct = 0;
        if (!Qt && ut && h.flare > 0) {
            let zt = __ctx.Ge.uSunDir.value;
            Ot.set(zt.x, zt.y, zt.z, 0).applyMatrix4(V.matrixWorldInverse);
            let Wt = -Ot.z;
            if (Wt > 0.05) {
                let Kt = ((Ot.x / Wt) * nt[0] - nt[8]) * 0.5 + 0.5, le = ((Ot.y / Wt) * nt[5] - nt[9]) * 0.5 + 0.5;
                Kt > -0.15 &&
                    Kt < 1.15 &&
                    le > -0.15 &&
                    le < 1.15 &&
                    ((ct = h.flare * (vt.flare ?? 1)),
                        Zt.uSunS.value.set(Kt, le, 1, ct),
                        Zt.uSunR.value.set((0.018 * H) / N, 0.018),
                        Zt.uSunC.value.copy(__ctx.Ge.uFogSun.value).multiplyScalar(0.55));
            }
        }
        (ct || Zt.uSunS.value.set(0, 0, 0, 0),
            T(Et, "FLARE", ct > 0 ? 1 : !1),
            Jt && !at && (at = __ctx.Ny()),
            (Zt.tLens.value = at),
            (Zt.tIn.value = jt.texture),
            (Zt.tBloom.value = (A.bu[0] || A.bd[0]).texture),
            (Zt.tExp.value = K[W].texture),
            (Zt.tLut.value = it),
            (Zt.tDepth.value = ee),
            Zt.uOut.value.set(N, H),
            Zt.uB.value.set(__ctx._r(0.045 * (vt.bloom ?? 1) * h.bloom, 0, 0.5), Jt ? 0.35 * h.lens : 0, 0.55 * h.sharpen, 1),
            Zt.uG.value.set((0.016 * h.grain * (Qt ? 1.7 : 1)) / Math.sqrt(1080 / H), 0.1 * h.vignette, bt ? 2 ** (bt.exposure || 0) : 1, 40),
            Zt.uF.value.set(__ctx._r(__ctx.Fd(pt.fade, 0), 0, 1), N / H, 0, 0),
            Jt &&
                Zt.uLens.value.set((Jt.drops || 0) * h.lens, (Jt.specks || 0) * h.lens, Jt.seed || 0, 0),
            Zt.uDmg.value.set(bt ? 0 : __ctx._r(__ctx.Fd(pt.damageFlash, 0), 0, 1), 0, 0),
            (Zt.uSeed.value = _e % 65536));
        let St = h.fxaa === !0 || (h.fxaa === "auto" && yt() === 0);
        (wt("final"),
            St
                ? (lt("ldr"),
                    E(Et, A.ldr),
                    wt("fxaa"),
                    (I.fxaa.uniforms.tIn.value = A.ldr.texture),
                    I.fxaa.uniforms.uPx.value.set(1 / N, 1 / H),
                    E(I.fxaa, Ft))
                : E(Et, Ft),
            s.setRenderTarget(null));
    }
    function ke(pt) {
        let Ft = I.copy.uniforms, V = {
            ao: [A.ao2, 1, 1],
            vol: [A.vol2, 3, 1],
            vel: [A.vel, 2, 0.05],
            tile: [A.t3, 2, 0.05],
            bloom: [A.bu[0], 3, 1],
            hz: [A.hz, 1, 0.01],
            dof: [A.d2, 3, 1],
            scene: [A.scene, 3, 1],
        }[pt];
        !V ||
            !V[0] ||
            ((Ft.tIn.value = V[0].texture),
                (Ft.uMode.value = V[1]),
                (Ft.uK.value.x = V[2]),
                E(I.copy, null),
                s.setRenderTarget(null));
    }
    let rt = {
        settings: h,
        times: P,
        debug: null,
        materials: I,
        get size() {
            return { width: L, height: O };
        },
        get lut() {
            return it;
        },
        setSize(pt, Ft, V) {
            ((N = Math.max(16, pt | 0)),
                (H = Math.max(16, Ft | 0)),
                V !== void 0 && (q = V),
                xt());
        },
        render: Fe,
        setQuality(pt) {
            if (((l = Object.assign({}, l, pt)), N)) {
                let Ft = yt();
                ((!A || A.scene.samples !== Ft) && Y(), xt());
            }
            for (let Ft in J)
                et(Ft);
            (T(I.volSun, "STEPS", l.name === "ultra" ? 32 : l.name === "high" ? 24 : 16),
                T(I.volSpot, "STEPS", l.name === "ultra" ? 12 : 8),
                T(I.ao, "SLICES", l.name === "ultra" || l.name === "high" ? 2 : 1),
                (ie = !0));
        },
        cut() {
            ie = !0;
        },
        screenshot({ scale: pt = 1, type: Ft = "image/png", quality: V } = {}) {
            if (!xe)
                return Promise.resolve(null);
            let ut = s.domElement;
            if (pt > 1) {
                let bt = q, vt = { ...xe, dt: 0 };
                ((q = Math.min(2, (bt ?? l.scale ?? 1) * pt)),
                    xt(),
                    (ie = !1),
                    Fe(vt));
                let Et = Tt(ut, Ft, V);
                return ((q = bt), xt(), Et);
            }
            return (de(xe, null), Tt(ut, Ft, V));
        },
        profile(pt) {
            return ((X = !!pt && !!G), X);
        },
        warm() {
            let pt = C(8, 8), Ft = C(8, 8, { type: __ctx.Sn }), V = !!I.final.defines.UPSCALE;
            for (let [ut, bt] of g)
                ut !== "final" &&
                    ut !== "combine" &&
                    E(bt, ut === "fxaa" ? Ft : pt);
            for (let ut of [1, !1])
                for (let bt of [1, !1])
                    (T(I.combine, "AO", ut),
                        T(I.combine, "VOL", bt),
                        E(I.combine, pt));
            for (let ut of V ? [1] : [!1, 1])
                for (let bt of [1, !1])
                    for (let vt of [1, !1])
                        (T(I.final, "UPSCALE", ut),
                            T(I.final, "LENS", bt),
                            T(I.final, "FLARE", vt),
                            E(I.final, Ft));
            (s.setRenderTarget(null), pt.dispose(), Ft.dispose());
        },
        dispose() {
            (Y(), K.forEach((pt) => pt.dispose()));
            for (let pt of g.values())
                pt.dispose();
            (c.dispose(),
                it && it.dispose(),
                at && at.dispose(),
                (it = at = null),
                (xe = null));
        },
    }, Tt = (pt, Ft, V) => new Promise((ut) => pt.toBlob(ut, Ft, V));
    return (rt.setQuality(l), rt);
}
__ctx.createPostProcessor = createPostProcessor;
__ctx.De = (s, t, e) => (s < t ? t : s > e ? e : s);
__ctx.li = (s, t, e) => s + (t - s) * e;
__ctx.ji = (s, t, e) => ((e = __ctx.De((e - s) / (t - s), 0, 1)), e * e * (3 - 2 * e));
__ctx.Er = (s) => ((s = (s + Math.PI) % (2 * Math.PI)),
    s < 0 && (s += 2 * Math.PI),
    s - Math.PI);
__ctx._i = (s, t = 0) => (Number.isFinite(s) ? s : t);
__ctx.Gl = Math.PI / 180;
__ctx.bh = (s, t) => 1 - Math.exp(-s * t);
__ctx.Pn = (s, t) => s.isVector3 || s.isQuaternion || s.x !== void 0
    ? t === 0
        ? s.x
        : t === 1
            ? s.y
            : t === 2
                ? s.z
                : s.w
    : s[t];
__ctx.ei = class {
    constructor(t = 8, e = 1, i = 0) {
        ((this.w = t), (this.z = e), (this.x = i), (this.v = 0));
    }
    set(t, e = 0) {
        return ((this.x = t), (this.v = e), t);
    }
    to(t, e, i = 0) {
        if (!(e > 0))
            return this.x;
        let n = Math.min(40, Math.max(1, Math.ceil(e * 240))), r = e / n, o = this.w * this.w, a = 2 * this.z * this.w;
        for (let l = 0; l < n; l++) {
            let h = t - i * e * (1 - (l + 1) / n);
            ((this.v +=
                ((o * (h - this.x) + a * (i - this.v)) * r) /
                    (1 + a * r + o * r * r)),
                (this.x += this.v * r));
        }
        return (Number.isFinite(this.x) || ((this.x = __ctx._i(t)), (this.v = 0)),
            this.x);
    }
    turn(t, e, i = 0) {
        let n = __ctx.Er(t - this.x);
        return this.to(this.x + n, e, i);
    }
};
__ctx.Tr = (s, t) => 0.5 * Math.sin(s * 0.83 + t * 1.7) +
    0.3 * Math.sin(s * 1.93 + t * 3.1 + 1) +
    0.16 * Math.sin(s * 4.1 + t * 5.3 + 2) +
    0.08 * Math.sin(s * 8.7 + t * 7.9 + 4);
__ctx.Pd = class {
    constructor() {
        ((this.p = new Float64Array(3)),
            (this.q = new Float64Array(4)),
            (this.q[3] = 1),
            (this.v = new Float64Array(3)),
            (this.a = new Float64Array(3)),
            (this.f = new Float64Array(3)),
            (this.u = new Float64Array(3)),
            (this.l = new Float64Array(3)),
            (this.speed = 0),
            (this.vh = 0),
            (this.yaw = 0),
            (this.velYaw = 0),
            (this.along = 0),
            (this.s = 0),
            (this.d = 0),
            (this.wheels = null),
            (this.steer = 0),
            (this.yawRate = 0),
            (this.air = 0),
            (this.o = { s: 0, d: 0 }),
            (this.known = !1));
    }
    read(t, e, i) {
        let n = t.vehicle || t.car || t, r = t.pos || n.pos, o = t.quat || n.quat, a = t.vel || n.vel, l = t.accel || n.accel;
        i && (this.known = !1);
        for (let v = 0; v < 3; v++)
            ((this.p[v] = __ctx._i(__ctx.Pn(r, v))),
                (this.v[v] = a ? __ctx._i(__ctx.Pn(a, v)) : 0),
                (this.a[v] = l ? __ctx._i(__ctx.Pn(l, v)) : 0));
        for (let v = 0; v < 4; v++)
            this.q[v] = __ctx._i(__ctx.Pn(o, v), v === 3 ? 1 : 0);
        let h = this.q[0], c = this.q[1], f = this.q[2], u = this.q[3], p = this.f, g = this.u, m = this.l;
        ((p[0] = 2 * (h * f + u * c)),
            (p[1] = 2 * (c * f - u * h)),
            (p[2] = 1 - 2 * (h * h + c * c)),
            (g[0] = 2 * (h * c - u * f)),
            (g[1] = 1 - 2 * (h * h + f * f)),
            (g[2] = 2 * (c * f + u * h)),
            (m[0] = 1 - 2 * (c * c + f * f)),
            (m[1] = 2 * (h * c + u * f)),
            (m[2] = 2 * (h * f - u * c)));
        let d = this.v;
        return ((this.speed = Math.hypot(d[0], d[1], d[2])),
            (this.vh = Math.hypot(d[0], d[2])),
            (this.along = d[0] * p[0] + d[1] * p[1] + d[2] * p[2]),
            Math.hypot(p[0], p[2]) > 0.35 &&
                g[1] > -0.2 &&
                (this.yaw = Math.atan2(p[0], p[2])),
            (this.velYaw = this.vh > 0.5 ? Math.atan2(d[0], d[2]) : this.yaw),
            (this.wheels = n.wheels || null),
            (this.steer = __ctx._i(n.steerWheel)),
            (this.yawRate = __ctx._i(n.yawRate)),
            (this.air = __ctx._i(n.airTime)),
            e &&
                (e.project(this.p[0], this.p[2], this.known ? this.s : null, this.o),
                    (this.s = this.o.s),
                    (this.d = this.o.d),
                    (this.known = !0)),
            this);
    }
};
}
