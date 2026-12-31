// @ts-nocheck
export function init(__ctx: any): void {
function hy(s) {
    let t = __ctx.Sr(s, {
        side: __ctx.nn,
        uniforms: {
            uK: { value: 0.8 },
            uAir: { value: 0 },
            uWh: { value: [0, 1, 2, 3].map(() => new __ctx._t()) },
        },
        vertexShader: __ctx.cy,
        fragmentShader: `uniform vec3 uCam, uBody; uniform mat4 uW2C; uniform float uK, uAir; uniform vec3 uWh[4]; ${__ctx.ly}
    void main(){ vec3 p = (uW2C * vec4(worldAt(), 1.)).xyz; float y = p.y + uAir; if (y > .20 || y < -.5) discard; vec2 d = abs(p.xz) - uBody.xz + .40; float s = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - .40, soft = .38 + uAir * 1.1, a = smoothstep(soft, -soft * 1.15, s) * .86; for (int i = 0; i < 4; i++) { vec2 q = (p.xz - uWh[i].xz) / vec2(.17, .30); a = max(a, .80 * exp(-dot(q, q) * .9)); }
      a *= uK * smoothstep(.20, .05, y) / (1. + uAir * 2.2); if (a < .004) discard; gl_FragColor = vec4(0., 0., 0., a); }`,
    }), e = new __ctx.Xe(new __ctx.Vr(3.4, 1.4, 6.2), t);
    return ((e.renderOrder = -5),
        (e.frustumCulled = !1),
        (e.matrixAutoUpdate = !1),
        e);
}
function fy(s) {
    let t = __ctx.Sr(s, {
        side: __ctx.nn,
        uniforms: { uAlb: { value: 0.4 } },
        vertexShader: __ctx.cy,
        fragmentShader: `uniform vec3 uCam; uniform vec3 uTailP[2], uTailD, uTailC, uFlashC; uniform vec4 uFlashP; uniform float uAlb; uniform mat4 uW2C; uniform vec3 uBody; ${__ctx.ly}
    void main(){ vec3 w = worldAt(), n = normalize(cross(dFdx(w), dFdy(w))); if (dot(n, uCam - w) < 0.) n = -n; vec3 c = (uW2C * vec4(w, 1.)).xyz; float own = c.y > .14 && c.z > -uBody.z - .34 && c.z < uBody.z && abs(c.x) < uBody.x + .06 ? 0. : 1.; vec3 s = vec3(0.);
      for (int i = 0; i < 2; i++) { vec3 d = uTailP[i] - w; float l = dot(d, d) + .04; d /= sqrt(l); s += uTailC * max(dot(n, d), 0.) * pow(clamp(.42 - .58 * dot(d, uTailD), 0., 1.), 2.2) / (l + .35); } vec3 f = uFlashP.xyz - w; float fl = dot(f, f) + .06; s += uFlashC * (.25 + .75 * max(dot(n, f) / sqrt(fl), 0.)) / fl * smoothstep(49., 9., fl); s *= uAlb * .3183 * own * smoothstep(5.8, 3.2, length(c.xz + vec2(0., uBody.z + 2.2))); if (dot(s, vec3(1.)) < 1e-4) discard; gl_FragColor = vec4(s, 0.); }`,
    }), e = new __ctx.Xe(new __ctx.Vr(12, 5, 12), t);
    return ((e.renderOrder = -4), (e.frustumCulled = !1), e);
}
var Rd = class {
    constructor(t) {
        let e = (this.N = 16), i = (this.geo = __ctx.ay());
        ((this.t = new Float32Array(e).fill(9)),
            (this.l = new Float32Array(e).fill(1)),
            (this.d = new Float32Array(e * 8)),
            (this.i = 0));
        let n = (r) => {
            let o = new __ctx.ui(new Float32Array(e * 4), 4);
            return (o.setUsage(__ctx.Si), i.setAttribute(r, o), o);
        };
        ((this.aP = n("iP")),
            (this.aD = n("iD")),
            (i.instanceCount = 0),
            (this.mat = __ctx.Sr(t, {
                uniforms: { uNoiseT: { value: __ctx.Qs() }, uK: { value: 1 } },
                vertexShader: "attribute vec4 iP, iD; uniform vec3 uCam; varying vec2 vU; varying float vT, vS; void main(){ vec3 V = normalize(iP.xyz - uCam), d = iD.xyz, s = normalize(cross(d, V) + 1e-4); float L = length(d), e = 1. - abs(dot(d / L, V)); vU = position.xy * .5 + .5; vT = iD.w; vS = iP.w; vec3 p = iP.xyz + d * (vU.x * mix(.35, 1., e) - .08) + s * position.y * iP.w; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",
                fragmentShader: `${__ctx.Fo} uniform sampler2D uNoiseT; uniform float uK, uTime; varying vec2 vU; varying float vT, vS; void main(){ vec2 u = vU; float n = texture2D(uNoiseT, vec2(u.x * .5 - vT * 1.6 + vS * 7., u.y * .35 + vS * 13.)).r, m = texture2D(uNoiseT, vec2(u.x * 1.4 - vT * 3., u.y * .9 + vS * 5.)).r; float y = abs(u.y - .5 + (n - .5) * .35 * u.x) * 2., w = mix(.42, .85, smoothstep(0., .45, u.x)) * (1. - smoothstep(.35, 1., u.x)) + .05; float b = smoothstep(w, w * .15, y) * smoothstep(0., .06, u.x) * smoothstep(1., .45, u.x + (m - .5) * .8 + vT * .5); b *= 1. - vT; b *= softFade(.08); if (b < .004) discard;
        vec3 c = mix(vec3(1., .22, .03), vec3(1., .62, .20), smoothstep(.2, .7, b)); c = mix(c, vec3(1., .92, .75), smoothstep(.65, 1., b)); c = mix(c, vec3(.25, .45, 1.), smoothstep(.22, .0, u.x) * .7); gl_FragColor = vec4(c * b * b * uK, 0.); }`,
            })),
            (this.mesh = new __ctx.Xe(i, this.mat)),
            (this.mesh.frustumCulled = !1),
            (this.mesh.renderOrder = 6.5));
    }
    fire(t, e) {
        let i = (this.i = (this.i + 1) % this.N);
        ((this.t[i] = 0), (this.l[i] = 0.055 + 0.06 * Math.random()));
        let n = this.d, r = i * 8, o = e * (0.7 + 0.7 * Math.random());
        ((n[r] = t.local.x), (n[r + 1] = t.local.y), (n[r + 2] = t.local.z));
        let a = Math.abs(t.local.x) > 0.8 ? Math.sign(t.local.x) : 0;
        ((n[r + 3] = a * o * 0.8 + (Math.random() - 0.5) * 0.1 * o),
            (n[r + 4] = (Math.random() - 0.3) * 0.12 * o),
            (n[r + 5] = -o),
            (n[r + 6] = 0.05 + 0.1 * e));
    }
    update(t, e, i) {
        let n = 0, r = this.aP.array, o = this.aD.array, a = this.d, l = this.v || (this.v = new __ctx._t());
        for (let h = 0; h < this.N; h++) {
            if (((this.t[h] += t), this.t[h] >= this.l[h]))
                continue;
            let c = h * 8, f = n++ * 4;
            (e.localToWorld(l.set(a[c], a[c + 1], a[c + 2])),
                (r[f] = l.x),
                (r[f + 1] = l.y),
                (r[f + 2] = l.z),
                (r[f + 3] = a[c + 6]),
                l.set(a[c + 3], a[c + 4], a[c + 5]).applyQuaternion(e.quaternion),
                (o[f] = l.x),
                (o[f + 1] = l.y),
                (o[f + 2] = l.z),
                (o[f + 3] = this.t[h] / this.l[h]));
        }
        return ((this.geo.instanceCount = n),
            (this.mesh.visible = n > 0),
            (this.aP.needsUpdate = this.aD.needsUpdate = !0),
            (this.mat.uniforms.uK.value = i),
            n);
    }
    dispose() {
        (this.geo.dispose(), this.mat.dispose());
    }
};
var pn = () => new __ctx._t(), no = (s, t, e) => (s < t ? t : s > e ? e : s), di = Math.random, ge = (s, t) => s + (t - s) * di(), kd = {
    low: { p: 0.35, layers: 3.5 },
    medium: { p: 0.6, layers: 6 },
    high: { p: 0.85, layers: 9 },
    ultra: { p: 1, layers: 16 },
}, Cd = [
    [1, 0.4, 0.05, 0],
    [1.2, 1, 0.1, 0],
    [0.16, 0.12, 0.9, 0],
    [0, 0.02, 0, 0.75],
    [0, 0, 0, 0.12],
    [0, 0, 0, 1.7],
    [0, 0.05, 0, 0],
    [0, 0, 0.4, 0],
], Do = (s, t, e) => new __ctx.Ae(s, t, e), so = Do(0.9, 0.93, 0.98), Mm = Do(0.66, 0.74, 0.84), uA = Do(0.55, 0.55, 0.56), dA = Do(0.86, 0.87, 0.88), pA = Do(1, 0.52, 0.16), uy = Do(0.62, 0.7, 0.8);
function createWorldFxLayer({ renderer: s, world: t, stage: e, quality: i = {} }) {
    let n = new __ctx.qs(), r = __ctx.Ox(), o = __ctx.Ux(), a = { ...r, ...o }, l = t.look, h = !!t.snow, c = !!l.night, f = !h && !c && !(l.mist > 0.3);
    ((n.name = "fx_soft"), (n.matrixWorldAutoUpdate = !0));
    let u = {
        ...(kd[i.name] || kd.ultra),
        ...(i.particles !== void 0 ? { p: i.particles } : {}),
    }, p = new __ctx.pd(a, 2600), g = new __ctx.gd(a, 1800), m = new __ctx.md(700), d = new __ctx.vd(1100), v = new __ctx.bd(a, 3600), x = new __ctx.Md(1400, h), b = new Rd(a), y = hy(a), w = fy(a);
    ((d.mat.uniforms.uSnow.value = h ? 1 : 0),
        o.uGnd.value.set(...(h ? [0.72, 0.77, 0.84] : [0.3, 0.24, 0.16])),
        (w.material.uniforms.uAlb.value = h ? 0.8 : 0.3));
    let S = [];
    h
        ? S.push({ a: new __ctx.wa(a, 11e3, "snow", [18, 11, 18], 0.0044), n: 11e3, k: 1 }, { a: new __ctx.wa(a, 15e3, "snow", [62, 26, 62], 0.0092), n: 15e3, k: 1 })
        : (S.push({
            a: new __ctx.wa(a, 900, "mote", [15, 7, 15], 0.0024),
            n: 900,
            k: 1,
        }),
            f &&
                S.push({
                    a: new __ctx.wa(a, 26, "leaf", [34, 12, 34], 0.022),
                    n: 26,
                    k: 1,
                }));
    let M = c && !i.volumetric ? new __ctx.Ad(a) : null;
    (n.add(y, w, p.mesh, g.mesh, b.mesh, ...S.map((At) => At.a.mesh)),
        M && n.add(M.mesh),
        t.scene && t.scene.add(m.mesh, d.group, v.mesh, x.mesh));
    let _ = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 }, T = (At, ht) => (e.ground(At, ht, _), _.h), E = (At, ht, Ut) => e.ground(At, ht, Ut);
    v.ground = x.ground = E;
    let k = [0, 1, 2, 3].map(() => ({
        p: pn(),
        prev: pn(),
        v: pn(),
        has: !1,
        ad: 0,
        as: 0,
        ag: 0,
        ac: 0,
        aw: 0,
        surf: 0,
        contact: !1,
    })), z = [0, 1, 2, 3, 4, 5, 6, 7].map(() => Do(0.4, 0.3, 0.2)), D = z.map(() => Do(0.2, 0.15, 0.1)), R = [], I = pn(), C = pn(), A = pn(), L = pn(), O = pn(), N = pn(), H = pn(), q = pn(), K = pn(), W = pn(), Y = pn(), j = pn(), Z = pn(), $ = pn(), Q = pn(), J = { cam: I, dir: L, k: 2, aspect: 1.8, car: pn(), chase: 0 }, lt = {
        variant: 0,
        gravity: 0,
        drag: 1.6,
        stretch: 0,
        turb: 0.5,
        ground: 0,
        fadeIn: 0.1,
    }, et = pn(), B = null, xt = null, yt = 0, it = 0, at = 0, dt = !0, ft = 0, Vt = 0, It = 0, G = 0, P = 0, F = 0, X = {
        puffs: 0,
        layers: 0,
        bits: 0,
        streaks: 0,
        debris: 0,
        flying: 0,
        jobs: 0,
    }, tt = () => {
        for (let At = 0; At < 8; At++)
            (t.dustColour && t.dustColour(At, z[At]),
                D[At].copy(z[At]).multiplyScalar(At >= 3 && At <= 5 ? 0.98 : 0.74));
    }, ot = (At, ht, Ut, Gt, Rt, U, Ot) => ((lt.variant = At < 0 ? (di() * 6) | 0 : At),
        (lt.gravity = ht),
        (lt.drag = Ut),
        (lt.stretch = Gt),
        (lt.turb = Rt),
        (lt.ground = U),
        (lt.fadeIn = Ot),
        lt);
    function wt(At, ht, Ut, Gt, Rt) {
        let U = k[At], Ot = Gt.wheel.radius, ie = ((At & 1 ? -1 : 1) * (At < 2 ? Gt.trackF : Gt.trackR)) / 2, Dt = ((At < 2 ? 1 : -1) * Gt.wheelbase) / 2;
        (U.prev.copy(U.p),
            K.set(ie, (ht.comp || 0) * 0.9 + 0, Dt)
                .applyQuaternion(B.group.quaternion)
                .add(B.group.position),
            U.p.copy(K),
            U.has || (U.prev.copy(U.p), (U.has = !0)),
            e.ground(K.x, K.z, _));
        let oe = _.h, ne = _.surf;
        U.surf = ne;
        let _e = K.y - oe;
        if (((U.contact = ht.contact !== void 0 ? ht.contact : _e < 0.06),
            U.prev.distanceToSquared(U.p) > 25 && (U.prev.copy(U.p), d.lift(At)),
            Ut < 0.001))
            return;
        if ((U.v.copy(U.p).sub(U.prev).divideScalar(Ut), !U.contact)) {
            d.lift(At);
            return;
        }
        d.put(At, K.x, K.z, ht.slide || 0, ne, Gt.wheel.width / 2, E);
        let xe = Cd[ne], we = -(ht.steer || 0);
        Y.copy(N).multiplyScalar(Math.cos(we)).addScaledVector(H, -Math.sin(we));
        let Se = (ht.omega || 0) * Ot, Ee = U.v.dot(H);
        (j.copy(U.v).addScaledVector(Y, -Se), (j.y = 0));
        let fe = Math.max(ht.slide || 0, 0);
        (j.length() > 30 && j.setLength(30), fe < 0.5 && j.multiplyScalar(0.3));
        let Ie = no((ht.load !== void 0 ? ht.load : 3300) / 3300, 0.25, 2.2), ve = At > 1, Fe = Math.min(Rt, 48), jt = Math.sqrt(Ie), ee = At & 1 ? -1 : 1, ue = u.p;
        if (!(Rt < 0.6 && fe < 0.8)) {
            if (xe[0] > 0) {
                U.ad +=
                    (Fe * (ve ? 1.15 : 0.4) + fe * (ve ? 9 : 6.5)) *
                        xe[0] *
                        jt *
                        ue *
                        Ut;
                let de = no((fe - 1.6) / 7, 0, 1), ke = (0.055 + 0.0032 * Fe + 0.25 * de) * Math.min(1, 0.3 + xe[0]);
                for (; U.ad > 1;) {
                    U.ad--;
                    let rt = di(), Tt = 0.55 +
                        0.9 *
                            Math.max(0, Math.sin(yt * 2.1 + At) * Math.sin(yt * 5.3 + At * 2) +
                                di() * 0.9), pt = ge(0.1, 0.42) * (1 - 0.3 * de), Ft = U.prev.x + (U.p.x - U.prev.x) * rt, V = U.prev.z + (U.p.z - U.prev.z) * rt, ut = ge(0.2, 0.34) + 0.16 * de + Fe * 0.003, bt = ge(0.25, 0.75);
                    p.add(Ft - N.x * 0.28 * di() + H.x * ee * 0.06, oe + ut * 0.55, V - N.z * 0.28 * di() + H.z * ee * 0.06, U.v.x * pt * 0.55 +
                        j.x * bt * 0.55 +
                        H.x * ee * ge(0, 0.9) +
                        ge(-0.6, 0.6), ge(0.25, 1) + de * ge(0.4, 2.6) + Fe * 0.018 * di(), U.v.z * pt * 0.55 +
                        j.z * bt * 0.55 +
                        H.z * ee * ge(0, 0.9) +
                        ge(-0.6, 0.6), ut, ge(0.75, 1.5) + Fe * 0.018 + de * ge(0.7, 2), ge(4.5, 8.5) + de * ge(2, 6), ke * Tt, z[ne], ot(-1, 0.05, ge(1.3, 2.3), 0, 0.45 + 0.5 * de, oe, 0.07));
                }
            }
            if (xe[3] > 0) {
                U.ad +=
                    (Fe * (ve ? 1.2 : 0.45) + fe * (ve ? 9 : 6)) * xe[3] * jt * ue * Ut;
                let de = no((fe - 1.2) / 7, 0, 1), ke = (0.05 + 0.0035 * Fe + 0.2 * de) *
                    (xe[3] > 1 ? 1.5 : xe[3] < 0.3 ? 0.7 : 1);
                for (; U.ad > 1;) {
                    U.ad--;
                    let rt = di(), Tt = ge(0.12, 0.5), pt = ge(0.16, 0.3) + 0.14 * de, Ft = ge(0.3, 0.85);
                    p.add(U.prev.x + (U.p.x - U.prev.x) * rt - N.x * 0.3 * di(), oe + pt * 0.5, U.prev.z + (U.p.z - U.prev.z) * rt - N.z * 0.3 * di(), U.v.x * Tt * 0.6 +
                        j.x * Ft * 0.6 +
                        H.x * ee * ge(0, 1.3) +
                        ge(-0.6, 0.6), ge(0.4, 1.6) +
                        de * ge(0.5, 3.4) +
                        (xe[3] > 1 ? ge(0.5, 2) : 0) +
                        Fe * 0.03 * di(), U.v.z * Tt * 0.6 +
                        j.z * Ft * 0.6 +
                        H.z * ee * ge(0, 1.3) +
                        ge(-0.6, 0.6), pt, ge(0.8, 1.6) + Fe * 0.015 + de * ge(0.5, 1.5), ge(2.2, 4.6) + de * ge(0.8, 2.2), ke * ge(0.5, 1.5), so, ot(-1, -0.55, ge(1.4, 2.4), 0.02, 0.6, oe, 0.06));
                }
                for (U.as += (Fe * 0.5 + fe * 16) * xe[3] * jt * ue * Ut; U.as > 1;)
                    (U.as--,
                        Bt(U, Y, Se, fe, ee, Rt),
                        g.add(U.p.x, oe + 0.06, U.p.z, G, P, F, ge(0.003, 0.01), so, 0.8, ge(0.5, 1.3), 0.45, 0, 1.1));
                for (U.ac +=
                    (Math.max(0, fe - 1.5) * 3.2 + (xe[3] > 1 ? Fe * 0.8 : 0)) *
                        Math.min(1, xe[3]) *
                        jt *
                        ue *
                        Ut; U.ac > 1;)
                    (U.ac--,
                        Bt(U, Y, Se, fe, ee, Rt),
                        m.add(U.p.x, oe + 0.08, U.p.z, G, P, F, 0.01 + 0.038 * di() ** 2.5, so, 1.8, 0.7, 1, 0.1));
            }
            if (xe[1] > 0) {
                for (U.as += (Fe * 0.16 + fe * 6) * xe[1] * jt * ue * Ut; U.as > 1;)
                    (U.as--,
                        Bt(U, Y, Se, fe, ee, Rt),
                        m.add(U.p.x + ge(-0.08, 0.08), oe + 0.05, U.p.z + ge(-0.08, 0.08), G, P, F, 0.006 + 0.022 * di() ** 3, di() < 0.4 ? z[ne] : D[ne], 2.6, 0.75, 1.1, 0.38));
                for (U.ag += (Fe * 0.7 + fe * 20) * xe[1] * jt * ue * Ut; U.ag > 1;)
                    (U.ag--,
                        Bt(U, Y, Se, fe, ee, Rt),
                        g.add(U.p.x + ge(-0.09, 0.09), oe + 0.04, U.p.z + ge(-0.09, 0.09), G, P, F, ge(0.0025, 0.0075), D[ne], 0.9, ge(0.4, 1.1), 0.05, 0, 0.7));
            }
            if (xe[2] > 0)
                for (U.ac += (Fe * 0.1 + fe * 2.6) * xe[2] * jt * ue * Ut; U.ac > 1;)
                    (U.ac--,
                        Bt(U, Y, Se, fe, ee, Rt),
                        m.add(U.p.x, oe + 0.06, U.p.z, G, P, F, 0.01 + 0.034 * di() ** 2, D[ne], 2.2, 0.7, 1.2, 0.12));
            if (ne === 7 && Rt > 2) {
                let de = Math.min(1.3, Rt / 16);
                for (U.aw += (40 + 130 * de) * ue * Ut; U.aw > 1;) {
                    U.aw--;
                    let ke = di(), rt = U.prev.x + (U.p.x - U.prev.x) * ke, Tt = U.prev.z + (U.p.z - U.prev.z) * ke, pt = di() < 0.78 ? ee : -ee, Ft = di() * di(), V = (1.4 + 5.8 * di()) * de * pt, ut = (1.5 + 7.2 * Ft) * de, bt = ge(0.1, 0.55), vt = U.v.x * bt + H.x * V, Et = U.v.z * bt + H.z * V;
                    (W.copy(z[7]),
                        di() < 0.3
                            ? p.add(rt, oe + 0.12, Tt, vt, ut, Et, ge(0.1, 0.2), ge(0.4, 0.9), ge(0.35, 0.7), ge(0.14, 0.34), Mm, ot(__ctx.Hl, -8.5, 0.45, 0.022, 0.15, oe - 1, 0.04))
                            : p.add(rt, oe + 0.2, Tt, vt * 0.85, ut * 0.8, Et * 0.85, ge(0.12, 0.24), ge(0.7, 1.6), ge(0.7, 1.6), ge(0.16, 0.4), Mm, ot(-1, -5.5, 1.3, 0.012, 0.5, oe - 0.4, 0.05)));
                    for (let Zt = 0; Zt < 9; Zt++) {
                        let Qt = ge(0.5, 1.5);
                        g.add(rt + ge(-0.1, 0.1), oe + 0.1, Tt + ge(-0.1, 0.1), vt * Qt + ge(-0.8, 0.8), ut * ge(0.6, 1.6), Et * Qt + ge(-0.8, 0.8), ge(0.002, 0.009), uy, 0.6, ge(0.6, 1.4), 1, 0, 0.35);
                    }
                }
            }
            if (ne === 6 && fe > 3.5)
                for (U.ad += (fe - 3) * 5 * ue * Ut; U.ad > 1;)
                    (U.ad--,
                        p.add(U.p.x, oe + 0.12, U.p.z, U.v.x * 0.25 + ge(-0.4, 0.4), ge(0.3, 0.9), U.v.z * 0.25 + ge(-0.4, 0.4), 0.18, ge(0.9, 1.6), ge(1.8, 3.6), 0.1, uA, ot(-1, 0.15, 1.8, 0, 0.5, oe, 0.1)));
        }
    }
    function Bt(At, ht, Ut, Gt, Rt, U) {
        let Ot = di(), ie = ge(0.25, 0.85), Dt = ge(0.1, 0.42), oe = Math.abs(Ut) * ge(0.02, 0.2), ne = ge(-0.3, 1) * Rt * (0.4 + Gt * 0.12);
        ((G = j.x * ie + ht.x * oe * 0.6 + H.x * ne + At.v.x * 0.08),
            (F = j.z * ie + ht.z * oe * 0.6 + H.z * ne + At.v.z * 0.08),
            (P =
                0.5 +
                    Ot * Ot * (1.2 + Gt * 0.45) +
                    j.length() * Dt * ie +
                    Math.min(U, 40) * 0.05 * di()));
    }
    function kt(At) {
        if (!B || !B.fxInfo)
            return;
        let ht = B.spec.id === "halden" ? 1 : B.spec.id === "vesper" ? 0.85 : 0.5;
        for (let Ut of B.fxInfo.exhausts) {
            if (Ut.local.z > -1 && di() < 0.35)
                continue;
            let Gt = 1 + ((di() * 2.5 * At) | 0);
            for (let Rt = 0; Rt < Gt; Rt++)
                b.fire(Ut, (0.18 + 0.42 * At) * ht * ge(0.7, 1.2));
            if (di() < 0.5)
                for (let Rt = 0; Rt < 4 * At; Rt++)
                    g.add(Ut.pos.x, Ut.pos.y, Ut.pos.z, et.x + Ut.dir.x * ge(3, 8) + ge(-0.8, 0.8), et.y + ge(-0.5, 1), et.z + Ut.dir.z * ge(3, 8) + ge(-0.8, 0.8), 0.0022, pA, 1, ge(0.1, 0.3), 0, 6 * Nt());
            o.uFlashP.value.set(Ut.pos.x + Ut.dir.x * 0.3, Ut.pos.y, Ut.pos.z + Ut.dir.z * 0.3, 1);
        }
        it = Math.max(it, 0.5 + 0.5 * At);
    }
    let Nt = () => 1 / Math.max(l.exposure || 1, 0.05), mt = __ctx.createParticleFx({
        puffs: p,
        streaks: g,
        debris: v,
        spots: x,
        stage: e,
        ground: (At, ht) => T(At, ht),
        surf: () => _.surf,
        O: ot,
        W: k,
        dustC: z,
        dirtC: D,
        still: et,
        om: Q,
        fwd: N,
        left: H,
        snow: h,
        night: c,
        dusk: f,
        lampK: Nt,
        shake: Yt,
    });
    function Mt(At) {
        if (mt.event(At))
            return;
        let ht = no(At.strength || 0, 0, 1);
        if (At.type === "land") {
            let Ut = no(ht + (At.speed || 0) * 0.06, 0.15, 1.2);
            if (!B)
                return;
            for (let Gt = 0; Gt < 4; Gt++) {
                let Rt = k[Gt];
                gt(Rt.p.x, T(Rt.p.x, Rt.p.z), Rt.p.z, Rt.surf, Ut, Gt & 1 ? -1 : 1);
            }
        }
        else
            At.type === "pop" && kt(no(ht || 0.6, 0.3, 1));
    }
    function gt(At, ht, Ut, Gt, Rt, U = 0) {
        let Ot = Cd[Gt], ie = Ot[3] > 0 ? so : Gt === 7 ? Mm : z[Gt], Dt = (8 + 20 * Rt) *
            u.p *
            Math.min(1, Ot[0] + Ot[3] + (Gt === 7 ? 1 : 0) + 0.2);
        for (let oe = 0; oe < Dt; oe++) {
            let ne = di() * 6.283, _e = ge(0.8, 4.2) * Rt + 0.4, xe = Math.cos(ne) * _e + H.x * U * 1.6 * Rt, we = Math.sin(ne) * _e + H.z * U * 1.6 * Rt;
            p.add(At + xe * 0.05, ht + 0.15, Ut + we * 0.05, xe + et.x * ge(0.15, 0.5), ge(0.3, 1.8) * Rt, we + et.z * ge(0.15, 0.5), ge(0.2, 0.36), ge(0.9, 2) * (0.6 + 0.5 * Rt), ge(2.5, 6), 0.1 + 0.16 * Rt, ie, ot(-1, Ot[3] > 0 ? -0.5 : 0, 2.4, 0, 0.5, ht, 0.05));
        }
        for (let oe = 0; oe < 26 * Rt * u.p; oe++) {
            let ne = di() * 6.283, _e = ge(1, 5) * Rt;
            g.add(At, ht + 0.05, Ut, Math.cos(ne) * _e + et.x * 0.5, ge(1, 4) * Rt, Math.sin(ne) * _e + et.z * 0.5, ge(0.003, 0.009), Ot[3] > 0 ? so : Gt === 7 ? uy : D[Gt], 0.9, ge(0.4, 1), Gt === 7 ? 1 : 0.1, 0, 0.7);
        }
        if (Ot[1] + Ot[3] > 0.3)
            for (let oe = 0; oe < 9 * Rt * u.p; oe++) {
                let ne = di() * 6.283, _e = ge(1, 4) * Rt;
                m.add(At, ht + 0.06, Ut, Math.cos(ne) * _e + et.x * 0.4, ge(1, 3.6) * Rt, Math.sin(ne) * _e + et.z * 0.4, ge(0.008, 0.026), Ot[3] > 0 ? so : D[Gt], 2.5, 0.8, 1, 0.25);
            }
    }
    function Yt(At, ht) {
        let Ut = 130 * u.p * (0.25 + ht);
        for (let Gt = 0; Gt < Ut; Gt++) {
            let Rt = ge(2.2, Math.min(11, (At.h || 9) * 0.75)), U = 0.4 + 1.5 * (1 - Rt / 13), Ot = di() * 6.283;
            R.push({
                t: ge(0, 0.4) + 1.1 * di() ** 2 + Rt * 0.06,
                x: At.x + Math.cos(Ot) * U * di(),
                y: At.y + Rt,
                z: At.z + Math.sin(Ot) * U * di(),
                gh: At.y,
            });
        }
    }
    function Xt(At, { vehicle: ht = null, state: Ut = null, car: Gt, camera: Rt, view: U = "outside", }) {
        let Ot = Ut || ht;
        if (!Gt || !Rt || !Ot)
            return;
        if (Gt !== B) {
            ((B = Gt),
                e && !B.stage && (B.stage = e),
                B.fxInfo && B.fxInfo.flat && (B.fxInfo.flat.visible = !1),
                (B.hideInMirror = [m.mesh, d.group, v.mesh, x.mesh]),
                mt.setCar(B),
                mt.setSpec({ size: [B.spec.body.L, B.spec.body.W, B.spec.body.H] }),
                (xt = null));
            for (let ve of k)
                ve.has = !1;
        }
        if (xt !== B.livery) {
            xt = B.livery;
            let ve = __ctx.zo(B.spec.id);
            Ht((ve.find((Fe) => Fe.id === xt) || ve[0]).colours);
        }
        ((At = Math.min(At, 0.05)),
            (yt += At),
            (ft -= At) < 0 && ((ft = 4), tt()));
        let ie = B.spec, Dt = B.fxInfo, oe = B.group.quaternion;
        (B.group.updateMatrixWorld(!0),
            N.set(0, 0, 1).applyQuaternion(oe),
            H.set(1, 0, 0).applyQuaternion(oe),
            q.set(0, 1, 0).applyQuaternion(oe));
        let ne = Ot.vel, _e = Ot.speed || 0;
        ne ? et.set(ne.x ?? ne[0], ne.y ?? ne[1], ne.z ?? ne[2]) : et.copy(B.vel);
        let xe = Ot.angvel;
        xe && Q.set(xe.x ?? xe[0], xe.y ?? xe[1], xe.z ?? xe[2]);
        let we = Ot.dmg && Ot.dmg.frame && Ot.dmg.frame.spec;
        (we && we !== mt.spec && mt.setSpec(we),
            Rt.updateMatrixWorld(),
            I.setFromMatrixPosition(Rt.matrixWorld),
            Rt.getWorldDirection(L),
            dt && C.copy(I),
            K.copy(I).sub(C),
            At > 0.001 &&
                (K.length() > 6
                    ? A.set(0, 0, 0)
                    : A.lerp(K.divideScalar(At), dt ? 1 : 0.4),
                    C.copy(I),
                    (dt = !1)),
            O.copy(A),
            (J.k = Rt.projectionMatrix.elements[5]),
            (J.aspect = Rt.aspect || 1.78),
            J.car.copy(B.group.position));
        {
            K.copy(I).sub(B.group.position);
            let ve = K.length(), Fe = -K.dot(N) / Math.max(ve, 0.1);
            J.chase =
                U === "outside"
                    ? no((15 - ve) / 5, 0, 1) * no((Fe - 0.35) / 0.35, 0, 1)
                    : 0;
        }
        let Se = t.sun && t.sun.lights;
        if ((o.uSunC.value
            .set(l.sunColor.r, l.sunColor.g, l.sunColor.b)
            .multiplyScalar(l.sunIntensity),
            Se && Se[0].shadow.map && Se[1] && Se[1].shadow.map
                ? ((o.uSh0.value = Se[0].shadow.map.texture),
                    (o.uSh1.value = Se[1].shadow.map.texture),
                    o.uSM0.value.copy(Se[0].shadow.matrix),
                    o.uSM1.value.copy(Se[1].shadow.matrix),
                    (o.uShOn.value = 1))
                : (o.uShOn.value = 0),
            o.uW2C.value.copy(B.group.matrixWorld).invert(),
            o.uBody.value.set(ie.body.W / 2, ie.body.H, ie.body.L / 2),
            Dt && Dt.beam)) {
            let ve = Dt.beam, Fe = Dt.tail;
            (o.uBeamP.value.copy(ve.pos),
                o.uBeamD.value.copy(ve.dir),
                o.uBeamR.value.copy(ve.right),
                o.uBeamU.value.copy(ve.up),
                o.uBeamC.value.copy(ve.colour),
                o.uTailP.value[0].copy(Fe.pos[0]),
                o.uTailP.value[1].copy(Fe.pos[1]),
                o.uTailD.value.copy(Fe.dir),
                o.uTailC.value.copy(Fe.colour),
                c || o.uTailC.value.multiplyScalar(0.12));
        }
        it *= Math.exp(-At * 26);
        let Ee = it * Nt() * (c ? 2.2 : 0.5);
        (o.uFlashC.value.set(Ee, Ee * 0.45, Ee * 0.13),
            (w.visible = c || it > 0.03),
            w.position
                .copy(B.group.position)
                .addScaledVector(N, -ie.body.L / 2 - 2.2),
            w.quaternion.copy(oe),
            y.matrix.copy(B.group.matrixWorld),
            (y.matrixWorldNeedsUpdate = !0));
        {
            let ve = y.material.uniforms;
            (e.ground(J.car.x, J.car.z, _),
                (ve.uAir.value = no(J.car.y - _.h, 0, 2)));
            let Fe = 0.74;
            ve.uK.value = Fe;
            for (let jt = 0; jt < 4; jt++)
                ve.uWh.value[jt].set(((jt & 1 ? -1 : 1) * (jt < 2 ? ie.trackF : ie.trackR)) / 2, 0, ((jt < 2 ? 1 : -1) * ie.wheelbase) / 2);
            y.visible = B.group.visible;
        }
        for (let ve = 0; ve < 4; ve++)
            wt(ve, Ot.wheels[ve], At, ie, _e);
        if ((d.flush(), At > 0.001)) {
            let ve = Cd[k[2].surf], Fe = Cd[k[3].surf], jt = k[2].contact || k[3].contact;
            for (It +=
                (ve[0] + Fe[0] + ve[3] + Fe[3]) *
                    0.5 *
                    Math.max(0, _e - 7) *
                    0.85 *
                    u.p *
                    At *
                    (jt ? 1 : 0); It > 1;) {
                It--;
                let ee = ve[3] > 0, ue = ge(0.15, 0.8), de = ge(0.32, 0.52), ke = ge(0.35, 0.62);
                K.copy(J.car)
                    .addScaledVector(N, -ie.body.L / 2 - ge(0.1, 0.7))
                    .addScaledVector(H, ge(-0.75, 0.75));
                let rt = T(K.x, K.z);
                p.add(K.x, rt + ue, K.z, et.x * ke + ge(-0.7, 0.7), ge(0, 0.8), et.z * ke + ge(-0.7, 0.7), de, ge(0.9, 1.9) + _e * 0.02, ee ? ge(2.2, 4.5) : ge(5, 9), (ee ? 0.055 : 0.05) + 0.0018 * _e, ee ? so : z[k[2].surf], ot(-1, ee ? -0.35 : 0.03, 1.5, 0, 0.7, rt, 0.2));
            }
            if (((at -= At),
                Ot.als &&
                    (Ot.throttle || 0) < 0.4 &&
                    at < 0 &&
                    _e > 3 &&
                    ((at = ge(0.05, 0.22)), kt(ge(0.3, 1))),
                h && _e < 9 && Dt))
                for (Vt += 9 * At * u.p; Vt > 1;) {
                    Vt--;
                    let ee = Dt.exhausts[0];
                    p.add(ee.pos.x, ee.pos.y, ee.pos.z, et.x * 0.6 + ee.dir.x * ge(0.8, 2) + ge(-0.2, 0.2), ge(0.1, 0.4), et.z * 0.6 + ee.dir.z * ge(0.8, 2) + ge(-0.2, 0.2), 0.07, ge(0.45, 0.9), ge(1, 2.2), 0.11, dA, ot(di() < 0.5 ? __ctx.Po : -1, 0.35, 1.6, 0, 0.4, ee.pos.y - 0.5, 0.15));
                }
            mt.update(At, Ot.status, Ot.wheels, _e, u.p);
            for (let ee = 0; ee < R.length; ee++) {
                let ue = R[ee];
                if (!((ue.t -= At) > 0) &&
                    ((R[ee--] = R[R.length - 1]),
                        R.pop(),
                        p.add(ue.x, ue.y, ue.z, ge(-0.5, 0.5), ge(-3, -0.8), ge(-0.5, 0.5), ge(0.22, 0.55), ge(0.7, 1.5), ge(2.2, 4.5), ge(0.16, 0.46), so, ot(-1, -1.5, 0.9, 0.03, 0.6, ue.gh, 0.15)),
                        di() < 0.5))
                    for (let de = 0; de < 3; de++)
                        m.add(ue.x + ge(-0.4, 0.4), ue.y, ue.z + ge(-0.4, 0.4), ge(-0.6, 0.6), ge(-2, 0), ge(-0.6, 0.6), 0.006 + 0.03 * di() ** 2, so, 3, 0.7, 1.2, 0.08);
            }
        }
        let fe = t.wind;
        fe && fe.dir && $.copy(fe.dir);
        let Ie = $.length();
        if ((Ie > 0 && Ie <= 1.001 && fe.speed && $.multiplyScalar(fe.speed),
            (p.budget = u.layers),
            p.update(At, $, (fe && fe.gust) || 0.3, J, T),
            g.update(At, T, O),
            m.update(At, T, O),
            v.update(At, E, O, $, I),
            x.flush(),
            b.update(At, B.group, 9 * Nt()),
            h)) {
            Z.set($.x * 0.8, -1.15 - 0.3 * Math.sin(yt * 0.3), $.z * 0.8);
            let ve = l.snowing || 0;
            for (let Fe of S)
                Fe.a.update(At, Z, O, L, Math.min(1, 0.35 + ve), Fe.n * Math.min(1, ve * 1.15) * u.p);
            M && M.update(Rt, 1e-4 + 24e-5 * ve + 6e-4 * (l.mist || 0));
        }
        else {
            Z.set($.x * 0.35, -0.05, $.z * 0.35);
            let ve = 1 / (1 + A.length() * 0.05);
            (S[0].a.update(At, Z, O, L, (f ? 0.9 : 0.5) * ve, S[0].n * u.p),
                S[1] &&
                    (Z.set($.x * 0.5, -0.7, $.z * 0.5),
                        S[1].a.update(At, Z, O, L, 1, S[1].n * u.p)),
                M && M.update(Rt, 5e-4 + 0.003 * (l.mist || 0)));
        }
        for (let ve of S)
            ve.a.u.uClear.value = 1;
        ((X.puffs = p.n),
            (X.layers = +p.layers.toFixed(2)),
            (X.bits = m.n),
            (X.streaks = g.geo.instanceCount),
            (X.debris = v.live),
            (X.flying = v.na),
            (X.jobs = mt.stats.jobs));
    }
    let Ht = (At) => {
        (At && At[0] && mt.body.set(At[0]),
            mt.second.set((At && At[1]) || (At && At[0]) || "#888"));
    };
    return (tt(),
        {
            soft: n,
            softUniforms: r,
            stats: X,
            update: Xt,
            event: Mt,
            uniforms: a,
            puffs: p,
            bits: m,
            streaks: g,
            tracks: d,
            debris: v,
            spots: x,
            crash: mt,
            restore(At) {
                mt.restore(At);
            },
            reset() {
                (p.clear(),
                    g.clear(),
                    m.clear(),
                    d.clear(),
                    v.clear(),
                    x.clear(),
                    mt.reset(),
                    (R.length = 0),
                    (dt = !0),
                    (it = 0));
                for (let At of k)
                    At.has = !1;
            },
            setQuality(At) {
                u = {
                    ...(kd[At.name] || kd.ultra),
                    ...(At.particles !== void 0 ? { p: At.particles } : {}),
                };
            },
            dispose() {
                for (let At of [m.mesh, d.group, v.mesh, x.mesh])
                    At.parent && At.parent.remove(At);
                for (let At of [p, g, m, d, v, x, b, M, ...S.map((ht) => ht.a)])
                    At && At.dispose();
                (y.geometry.dispose(),
                    y.material.dispose(),
                    w.geometry.dispose(),
                    w.material.dispose());
            },
        });
}
__ctx.createWorldFxLayer = createWorldFxLayer;
__ctx._m = `
in vec3 position; out vec2 vUv;
void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;
__ctx.dy = `
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D;
in vec2 vUv;
#define PI 3.14159265
uniform vec2 uNF;                                    // camera near, far
float lin(float d){ return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }      // depth buffer -> metres along the view axis
bool bad(float x){ return (floatBitsToUint(x) & 0x7f800000u) == 0x7f800000u; }   // inf or NaN; written with bits so that no compiler can fold it away
vec3 clean(vec3 c){ return vec3(bad(c.r) ? 0. : clamp(c.r, 0., 4096.), bad(c.g) ? 0. : clamp(c.g, 0., 4096.), bad(c.b) ? 0. : clamp(c.b, 0., 4096.)); }
float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float bayer4(ivec2 p){ int x = p.x & 3, y = p.y & 3, v = x ^ y; return float(((v & 1) << 3) | ((y & 1) << 2) | (v & 2) | ((y & 2) >> 1)) * .0625; }
`;
__ctx.py = `
uniform sampler2D tDepth; layout(location = 0) out vec4 o;
void main(){ ivec2 s = textureSize(tDepth, 0) - 1; o = vec4(lin(texelFetch(tDepth, min(ivec2(gl_FragCoord.xy) * 2, s), 0).r), 0., 0., 1.); }`;
__ctx.my = `
uniform sampler2D tZ; uniform vec4 uUn; uniform vec2 uFull; uniform vec3 uAO; layout(location = 0) out vec4 o;   // uAO: radius (m), pixels per metre at 1 m, fade distance
ivec2 HS;
vec3 P(ivec2 p){ p = clamp(p, ivec2(0), HS); float z = texelFetch(tZ, p, 0).r; vec2 uv = (vec2(p) * 2. + .5) / uFull; return vec3((uv * uUn.xy + uUn.zw) * z, -z); }
void main(){
  HS = textureSize(tZ, 0) - 1; ivec2 p = ivec2(gl_FragCoord.xy); vec3 c = P(p); float z = -c.z;
  float px = min(uAO.x * uAO.y / z, 72.);
  if (z > uAO.z || px < 1.6) { o = vec4(1., z, 0., 1.); return; }
  vec3 l = P(p - ivec2(1, 0)), r = P(p + ivec2(1, 0)), b = P(p - ivec2(0, 1)), t = P(p + ivec2(0, 1));
  if (p.x == 0) l = c + c - r; if (p.x == HS.x) r = c + c - l; if (p.y == 0) b = c + c - t; if (p.y == HS.y) t = c + c - b;
  vec3 dx = abs(l.z - c.z) < abs(r.z - c.z) ? c - l : r - c, dy = abs(b.z - c.z) < abs(t.z - c.z) ? c - b : t - c;
  vec3 n = normalize(cross(dx, dy)), v = normalize(-c);
  // leaves and needles: the depth jumps on both sides of the pixel in both directions, there is no surface to shade
  float jx = min(abs(l.z - c.z), abs(r.z - c.z)), jy = min(abs(b.z - c.z), abs(t.z - c.z)), leaf = smoothstep(.006, .03, min(jx, jy) / z);
  float jit = bayer4(p), jit2 = bayer4(p.yx + ivec2(1, 2)), vis = 0., torn = 0.;
  c += n * z * .0012;
  for (int i = 0; i < SLICES; i++) {
    float ph = (float(i) + jit) * PI / float(SLICES); vec2 om = vec2(cos(ph), sin(ph)); vec3 d = vec3(om, 0.), ax = normalize(cross(d, v)), od = d - dot(d, v) * v, pn = n - ax * dot(n, ax);
    float pl = length(pn), cn = clamp(dot(pn, v) / max(pl, 1e-4), 0., 1.), g = sign(dot(od, pn)) * acos(cn), acc = 0.;
    for (int s = 0; s < 2; s++) {
      float sg = s == 0 ? -1. : 1., low = cos(g + sg * PI * .5), h = low;
      for (int j = 0; j < STEPS; j++) {
        float q = (float(j) + .15 + .85 * jit2) / float(STEPS); vec2 off = om * sg * max(q * q * px, float(j) + 1.); vec3 e = P(p + ivec2(round(off))) - c; float L = length(e); torn += step(uAO.x * 1.3, abs(e.z));
        h = max(h, mix(low, dot(e, v) / L, clamp(1.6 - 1.6 * L / uAO.x, 0., 1.)));
      }
      float a = sg * acos(clamp(h, -1., 1.)); a = g + clamp(a - g, -PI * .5, PI * .5);
      acc += (cn + 2. * a * sin(g) - cos(2. * a - g)) * .25;
    }
    vis += acc * pl;
  }
  vis = clamp(vis / float(SLICES), 0., 1.);
  // many samples far in front or behind: twigs, crowns, silhouettes. Shading them only makes them dirty and gives halos
  float w = (1. - .72 * leaf) * (1. - .85 * smoothstep(.12, .5, torn / float(SLICES * STEPS * 2))) * smoothstep(uAO.z, uAO.z * .45, z) * smoothstep(1.6, 5., px);
  o = vec4(mix(1., vis, w), z, 0., 1.);
}`;
__ctx.Em = `
uniform sampler2D tIn; layout(location = 0) out vec4 o;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), s = textureSize(tIn, 0) - 1; vec4 c = texelFetch(tIn, p, 0);
#ifdef AO
  float z = c.g, a = 0., w = 0.;
  for (int j = -2; j < 2; j++) for (int i = -2; i < 2; i++) { vec2 q = texelFetch(tIn, clamp(p + ivec2(i, j), ivec2(0), s), 0).rg; float k = max(1e-4, 1. - abs(q.g - z) / (.02 * z + .02)); a += q.r * k; w += k; }
  o = vec4(a / w, z, 0., 1.);
#else
  float z = c.a, w = 0.; vec3 a = vec3(0.);
  for (int j = -STEP2; j <= STEP2; j++) for (int i = -STEP2; i <= STEP2; i++) { vec4 q = texelFetch(tIn, clamp(p + ivec2(i, j) * STRIDE, ivec2(0), s), 0); float k = max(1e-3, 1. - abs(q.a - z) / (.06 * z + .1)); a += q.rgb * k; w += k; }
  o = vec4(a / w, z);
#endif
}`;
var gy = `
uniform sampler2D tZ; uniform vec4 uUn; uniform vec2 uFull; uniform mat4 uCamW; uniform vec3 uFrom; uniform float uTime; layout(location = 0) out vec4 o;
${__ctx.Ke.packing}
`;
__ctx.vy = gy +
    `
uniform sampler2D tS0, tS1, uCanopy; uniform mat4 uM0, uM1; uniform vec2 uShift; uniform vec4 uMap, uFogA; uniform vec3 uSunDir, uTint; uniform vec3 uVol;    // uVol: density (1/m), reach (m), cascades
float sh(sampler2D m, vec3 c, float b){ return step(c.z - b, unpackRGBAToDepth(textureLod(m, c.xy, 0.))); }
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy); float z = texelFetch(tZ, p, 0).r; vec2 uv = (vec2(p) * 2. + .5) / uFull;
  vec3 vd = vec3(uv * uUn.xy + uUn.zw, -1.); float len = length(vd); vec3 d = mat3(uCamW) * vd / len; float T = min(z * len, uVol.y), mu = dot(d, uSunDir);
  // forward scattering of fine dust and mist, plus a little to every side
  float ph = .085 + .34 * pow(max(mu, 0.), 6.) + .75 * pow(max(mu, 0.), 40.) + .05 * mu * mu;
  float jit = bayer4(p), sum = 0., od = 0., t0 = 0.; vec3 a = uFrom; 
  for (int i = 0; i < STEPS; i++) {
    float t1 = T * pow(float(i + 1) / float(STEPS), 1.6), t = mix(t0, t1, jit), dt = t1 - t0; vec3 w = a + d * t; t0 = t1; float s;
    vec3 c0 = (uM0 * vec4(w, 1.)).xyz, c1 = (uM1 * vec4(w, 1.)).xyz; vec2 e0 = abs(c0.xy - .5), e1 = abs(c1.xy - .5 - uShift * .5);
    if (uVol.z > .5 && max(e0.x, e0.y) < .49 && c0.z < 1.) s = sh(tS0, c0, .0004);
    else { vec4 c = texture(uCanopy, (w.xz - uMap.xy) * uMap.w); float up = smoothstep(3., 15., w.y - c.a), fr = mix(c.g, c.b, up); if (uVol.z > 1.5 && max(e1.x, e1.y) < .45 && c1.z < 1.) s = mix(sh(tS1, c1, .0008), fr, smoothstep(.37, .45, max(e1.x, e1.y))); else s = fr; s *= c.b; }
    float den = uVol.x * clamp(exp(-uFogA.y * (w.y - uFrom.y)), .25, 1.6) * (.12 + exp(-t * .022)), tr = exp(-od - .5 * den * dt); od += den * dt; sum += s * den * dt * tr;
  }
  vec3 c = uTint * ph * sum; o = vec4(bad(c.r + c.g + c.b) ? vec3(0.) : min(c, vec3(60.)), z);
}`;
__ctx.xy = gy +
    `
uniform sampler2D tS0, tS1, tC0; uniform mat4 uM0, uM1; uniform vec4 uSP[4], uSD[4]; uniform vec3 uSC[4]; uniform vec3 uSh; uniform int uN; uniform vec4 uVol; uniform vec3 uWind;   // uSP: position, reach; uSD: direction, cos outer; uSC: colour x intensity; uVol: density, extinction, noise, cos inner factor
float h3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy); float z = texelFetch(tZ, p, 0).r; vec2 uv = (vec2(p) * 2. + .5) / uFull;
  vec3 vd = vec3(uv * uUn.xy + uUn.zw, -1.); float len = length(vd); vec3 d = mat3(uCamW) * vd / len, sum = vec3(0.); float T = z * len, jit = bayer4(p);
  for (int k = 0; k < 4; k++) { if (k >= uN) break;
    vec3 D = uSD[k].xyz, q = uFrom - uSP[k].xyz; float ca = uSD[k].w, R = uSP[k].w, c2 = ca * ca;
    // where the view ray is inside the cone
    float a = dot(d, D), b = dot(q, D), A = a * a - c2, B = a * b - c2 * dot(d, q), C = b * b - c2 * dot(q, q), t0 = 0., t1 = T, dis = B * B - A * C;
    bool in0 = b > 0. && C > 0.;
    if (dis < 0.) { if (!in0) continue; } else { float s = sqrt(dis), r0 = (-B - s) / A, r1 = (-B + s) / A; if (r0 > r1) { float x = r0; r0 = r1; r1 = x; }
      bool f0 = b + r0 * a > 0., f1 = b + r1 * a > 0.;
      if (A < 0.) { if (!f0 || !f1) { if (!in0) continue; } t0 = max(0., r0); t1 = min(T, r1); }
      else { if (in0 && r0 > 0. && f0) t1 = min(T, r0); else if (in0) { if (r1 > 0. && f1) t1 = min(T, r1); } else if (f1) t0 = max(0., r1); else if (f0) { t0 = 0.; t1 = min(T, r0); } else continue; } }
    float tc = -dot(d, q), h = sqrt(max(dot(q, q) - tc * tc, .02)); t0 = max(t0, tc - R); t1 = min(t1, tc + R); if (t1 <= t0) continue;
    // equal angle steps: samples crowd where the lamp is close
    float u0 = atan((t0 - tc) / h), u1 = atan((t1 - tc) / h);
    for (int i = 0; i < STEPS; i++) {
      float u = mix(u0, u1, (float(i) + jit) / float(STEPS)), t = tc + h * tan(u); vec3 w = uFrom + d * t, L = w - uSP[k].xyz; float r2 = dot(L, L), r = sqrt(r2), mu = dot(L, D) / r; if (mu < ca || r > R) continue;
      float s = 1.; 
      vec3 ck = vec3(1.); if (k == 0 && uSh.x > .5) { vec4 c = uM0 * vec4(w, 1.); c.xyz /= c.w; s = step(c.z - .0006, unpackRGBAToDepth(textureLod(tS0, c.xy, 0.))); if (uSh.z > .5) ck = textureLod(tC0, c.xy, 0.).rgb; }
      if (k == 1 && uSh.y > .5) { vec4 c = uM1 * vec4(w, 1.); c.xyz /= c.w; s = step(c.z - .0006, unpackRGBAToDepth(textureLod(tS1, c.xy, 0.))); }
      float ph = .05 + .09 * pow(max(dot(L / r, -d), 0.), 3.) + .10 * pow(max(dot(L / r, d), 0.), 3.);
      float nz = uVol.z > 0. ? mix(1., .35 + 1.3 * vn(w * .55 - uWind * uTime), uVol.z) : 1.;
      float edge = smoothstep(ca, mix(ca, 1., uVol.w), mu), win = 1. - r2 / (R * R);
      // equal angle: dt = (h^2 + (t - tc)^2) / h du, and that bracket is r2 when the lamp is the pivot
      sum += uSC[k] * ck * (s * edge * edge * win * win * ph * nz * uVol.x * exp(-uVol.y * (r + t)) * (h * h + (t - tc) * (t - tc)) / (h * (r2 + 8.)) * (u1 - u0) / float(STEPS));
    }
  }
  o = vec4(bad(sum.r + sum.g + sum.b) ? vec3(0.) : min(sum, vec3(40.)), z);
}`;
__ctx.yy = `
uniform sampler2D tScene, tDepth, tAO, tVol; uniform vec2 uOn; uniform float uAOk; layout(location = 0) out vec4 o;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy); vec3 c = clean(texelFetch(tScene, p, 0).rgb);
#if defined(AO) || defined(VOL)
  float z = lin(texelFetch(tDepth, p, 0).r); vec2 h = vec2(p) * .5, f = fract(h); ivec2 b = ivec2(h);
  vec4 w = vec4((1. - f.x) * (1. - f.y), f.x * (1. - f.y), (1. - f.x) * f.y, f.x * f.y); 
#ifdef AO
  ivec2 s = textureSize(tAO, 0) - 1;
#else
  ivec2 s = textureSize(tVol, 0) - 1;
#endif
  ivec2 q0 = min(b, s), q1 = min(b + ivec2(1, 0), s), q2 = min(b + ivec2(0, 1), s), q3 = min(b + ivec2(1, 1), s);
#ifdef VOL
  vec4 v0 = texelFetch(tVol, q0, 0), v1 = texelFetch(tVol, q1, 0), v2 = texelFetch(tVol, q2, 0), v3 = texelFetch(tVol, q3, 0); vec4 hz = vec4(v0.a, v1.a, v2.a, v3.a);
#endif
#ifdef AO
  vec2 a0 = texelFetch(tAO, q0, 0).rg, a1 = texelFetch(tAO, q1, 0).rg, a2 = texelFetch(tAO, q2, 0).rg, a3 = texelFetch(tAO, q3, 0).rg;
#ifndef VOL
  vec4 hz = vec4(a0.g, a1.g, a2.g, a3.g);
#endif
#endif
  w = (w + .002) / (abs(hz - z) / z + .004); w /= w.x + w.y + w.z + w.w;
#ifdef AO
  float ao = dot(w, vec4(a0.r, a1.r, a2.r, a3.r));
  // the image is sun plus sky light and only the sky part may be occluded: bright (sunlit) pixels take less of it
  float L = lum(c) * uAOk; ao = mix(ao, 1., .65 * smoothstep(.12, .9, L)); c *= ao;
#endif
#ifdef VOL
  c += v0.rgb * w.x + v1.rgb * w.y + v2.rgb * w.z + v3.rgb * w.w;
#endif
#endif
  o = vec4(c, 1.);
}`;
__ctx.by = `
uniform sampler2D tSoft, tDepth, tZ; layout(location = 0) out vec4 o;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy); float z = lin(texelFetch(tDepth, p, 0).r); vec2 h = vec2(p) * .5, f = fract(h); ivec2 b = ivec2(h), s = textureSize(tSoft, 0) - 1;
  ivec2 q0 = min(b, s), q1 = min(b + ivec2(1, 0), s), q2 = min(b + ivec2(0, 1), s), q3 = min(b + ivec2(1, 1), s); vec4 hz = vec4(texelFetch(tZ, q0, 0).r, texelFetch(tZ, q1, 0).r, texelFetch(tZ, q2, 0).r, texelFetch(tZ, q3, 0).r), r = abs(hz - z) / z;
  vec4 c;
  if (max(max(r.x, r.y), max(r.z, r.w)) < .05) c = texture(tSoft, (gl_FragCoord.xy * .5 + .25) / vec2(s + 1));
  else { vec4 w = (vec4((1. - f.x) * (1. - f.y), f.x * (1. - f.y), (1. - f.x) * f.y, f.x * f.y) + .002) / (r + .004); w /= w.x + w.y + w.z + w.w; c = texelFetch(tSoft, q0, 0) * w.x + texelFetch(tSoft, q1, 0) * w.y + texelFetch(tSoft, q2, 0) * w.z + texelFetch(tSoft, q3, 0) * w.w; }
  o = vec4(clean(c.rgb), bad(c.a) ? 0. : clamp(c.a, 0., 1.));
}`;
__ctx.wy = `
uniform sampler2D tDepth; uniform mat4 uRe, uToCar, uCarPrev; uniform vec4 uUn; uniform vec2 uRes, uShut; uniform vec3 uHalf, uMid; uniform vec4 uWh[4]; uniform vec4 uWa; uniform float uWr; layout(location = 0) out vec4 o;   // uShut: shutter share of the frame, longest half length
void main(){
  float d = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r, z = lin(d); vec2 uv = gl_FragCoord.xy / uRes, n = uv * 2. - 1.; vec4 h = uRe * vec4(n, d * 2. - 1., 1.);
  vec3 c = (uToCar * vec4((uv * uUn.xy + uUn.zw) * z, -z, 1.)).xyz, e = abs(c - uMid) - uHalf; float turn = 1.;
  if (max(max(e.x, e.y), e.z) < 0.) { vec3 q = c;
    if (uWr > 0.) for (int i = 0; i < 4; i++) { vec2 r = c.yz - uWh[i].yz; if (abs(c.x - uWh[i].x) < .15 && dot(r, r) < uWr * uWr) { float a = -uWa[i], k = min(abs(a), .5); turn = abs(a) / max(k, 1e-4); a = sign(a) * k; q.yz = uWh[i].yz + vec2(r.x * cos(a) - r.y * sin(a), r.x * sin(a) + r.y * cos(a)); break; } }
    h = uCarPrev * vec4(q, 1.); }
  vec2 v = h.w > 1e-4 ? (n - h.xy / h.w) * .25 * uRes * uShut.x * turn : vec2(0.); if (bad(v.x) || bad(v.y)) v = vec2(0.);
  float l = length(v); if (l > uShut.y) v *= uShut.y / l; o = vec4(v, z, 1.);
}`;
__ctx.Tm = `
uniform sampler2D tIn; uniform ivec2 uStep; uniform int uK; layout(location = 0) out vec4 o;
void main(){ ivec2 s = textureSize(tIn, 0) - 1, p = ivec2(gl_FragCoord.xy) * (ivec2(1) + uStep * (uK - 1)); vec2 m = vec2(0.); float b = 0.;
  for (int i = 0; i < 64; i += SKIP) { if (i >= uK) break; vec2 v = texelFetch(tIn, min(p + uStep * i, s), 0).rg; float l = dot(v, v); if (l > b) { b = l; m = v; } } o = vec4(m, 0., 1.); }`;
__ctx.My = `
uniform sampler2D tIn; layout(location = 0) out vec4 o;
void main(){ ivec2 s = textureSize(tIn, 0) - 1, p = ivec2(gl_FragCoord.xy); vec2 m = vec2(0.); float b = -1.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 v = texelFetch(tIn, clamp(p + ivec2(i, j), ivec2(0), s), 0).rg; float l = dot(v, v); if (i != 0 && j != 0 && l > 0. && abs(dot(v, vec2(i, j))) < .5 * sqrt(l)) l *= .25; if (l > b) { b = l; m = v; } } o = vec4(m, 0., 1.); }`;
__ctx.Sy = `
uniform sampler2D tIn, tVel, tTile; uniform vec2 uRes; uniform float uK; layout(location = 0) out vec4 o;
float cone(float t, float l){ return clamp(1. - t / l, 0., 1.); }
float cyl(float t, float l){ return 1. - smoothstep(.95 * l, 1.05 * l + .01, t); }
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), s = ivec2(uRes) - 1; vec3 c = clean(texelFetch(tIn, p, 0).rgb); float n1 = ign(gl_FragCoord.xy), n2 = ign(gl_FragCoord.yx + 17.3);
  ivec2 tl = ivec2(clamp((gl_FragCoord.xy + (vec2(n2, n1) - .5) * uK * .5) / uK, vec2(0.), vec2(textureSize(tTile, 0)) - .5)); vec2 vm = texelFetch(tTile, tl, 0).rg; float lm = length(vm);
  if (lm < .6) { o = vec4(c, 1.); return; }
  vec3 q = texelFetch(tVel, p, 0).rgb; float lx = max(length(q.rg), .5), zx = q.b; vec2 dm = vm / lm, dx = lx > .75 ? q.rg / lx : dm; if (dot(dx, dm) < 0.) dx = -dx;
  // half of the samples follow the fastest motion near by, half the pixel's own
  int n = clamp(int(lm * .7) * 2, 6, SAMPLES); float w = float(n) / (40. * lx), jit = n1 - .5; vec3 a = c * w;      // a sample every 3 pixels is enough
  for (int i = 0; i < SAMPLES; i++) { if (i >= n) break;
    float t = (float(i) + .5 + jit) / float(n) * 2. - 1.; bool own = (i & 1) == 1; vec2 d = own ? dx : dm; float L = own ? lx : lm; if (own && lx < .75) continue;
    vec2 off = d * t * L; ivec2 g = p + ivec2(round(off)); if (g.x < 0 || g.y < 0 || g.x > s.x || g.y > s.y) continue; float T = length(off);
    vec3 y = texelFetch(tVel, g, 0).rgb; float ly = max(length(y.rg), .5), k = 14. / min(zx, y.b), fg = clamp(1. + (zx - y.b) * k, 0., 1.), bg = clamp(1. + (y.b - zx) * k, 0., 1.), wa = abs(dot(d, dx)), wb = ly > .75 ? abs(dot(d, y.rg / ly)) : 1.;
    float m = fg * cone(T, ly) * wb + bg * cone(T, lx) * wa + cyl(T, min(lx, ly)) * max(wa, wb) * 2.;
    a += clean(textureLod(tIn, (gl_FragCoord.xy + off) / uRes, 0.).rgb) * m; w += m;
  }
  o = vec4(a / w, 1.);
}`;
var _y = `uniform vec3 uCoc; float coc(float z){ return clamp(uCoc.x * (z - uCoc.y) / z, -uCoc.z, uCoc.z); }
`;
__ctx.Ey = _y +
    `
uniform sampler2D tIn, tDepth; layout(location = 0) out vec4 o;
void main(){ ivec2 p = ivec2(gl_FragCoord.xy) * 2, s = textureSize(tIn, 0) - 1; vec4 k; vec3 a = vec3(0.); float w = 0., lo = 1e3, hi = -1e3;
  for (int i = 0; i < 4; i++) { ivec2 q = min(p + ivec2(i & 1, i >> 1), s); vec3 c = clean(texelFetch(tIn, q, 0).rgb); float r = coc(lin(texelFetch(tDepth, q, 0).r)), m = (abs(r) + .05) / (max(c.r, max(c.g, c.b)) * .25 + 1.); a += c * m; w += m; lo = min(lo, r); hi = max(hi, r); }
  o = vec4(a / w, -lo > hi ? lo : hi); }`;
__ctx.Am = `
uniform sampler2D tIn; uniform ivec2 uStep; uniform int uK; layout(location = 0) out vec4 o;
void main(){ ivec2 s = textureSize(tIn, 0) - 1, p = ivec2(gl_FragCoord.xy) * (ivec2(1) + uStep * (uK - 1)); float b = 0.;
  for (int i = 0; i < 64; i++) { if (i >= uK) break; vec4 c = texelFetch(tIn, min(p + uStep * i, s), 0); b = max(b, NEARCOC); } o = vec4(b, 0., 0., 1.); }`;
__ctx.Ty = `
uniform sampler2D tIn, tTile; uniform vec2 uHalfRes; uniform float uK, uMax; layout(location = 0) out vec4 o;
void main(){
  vec4 c0 = texture(tIn, vUv); ivec2 tl = ivec2(gl_FragCoord.xy / uK), ts = textureSize(tTile, 0) - 1; float nr = 0.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) nr = max(nr, texelFetch(tTile, clamp(tl + ivec2(i, j), ivec2(0), ts), 0).r);
  float R = max(abs(c0.a), nr); if (R < .6) { o = vec4(c0.rgb, 0.); return; }
  vec4 bg = vec4(c0.rgb, 1.) * .5, fg = vec4(0.); float inv = 1. / float(SAMPLES), rot = bayer4(ivec2(gl_FragCoord.xy)) * 2.4; 
  for (int i = 0; i < SAMPLES; i++) {
    float r = sqrt((float(i) + .5) * inv) * R, a = float(i) * 2.39996323 + rot; vec2 q = vec2(cos(a), sin(a)) * r; vec4 s = textureLod(tIn, vUv + q / uHalfRes, 0.);
    float bc = max(min(c0.a, s.a), 0.), wb = clamp(bc - r + 1.5, 0., 1.), wf = clamp(-s.a - r + 1.5, 0., 1.) * step(1., -s.a);
    // light is spread over the disc, so a wide disc is thin
    bg += vec4(s.rgb, 1.) * wb; fg += vec4(s.rgb, 1.) * wf * (R * R) / max(s.a * s.a, 1.);
  }
  bg.rgb /= bg.a; fg.rgb /= max(fg.a, 1e-4); float al = clamp(fg.a * inv * 1.15, 0., 1.); o = vec4(mix(bg.rgb, fg.rgb, al), al);
}`;
__ctx.Ay = _y +
    `
uniform sampler2D tIn, tDof, tDepth; uniform vec2 uHalfRes; layout(location = 0) out vec4 o;
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec3 c = clean(texelFetch(tIn, p, 0).rgb); float r = coc(lin(texelFetch(tDepth, p, 0).r)); vec2 h = .5 / uHalfRes;
  vec4 d = .25 * (texture(tDof, vUv + h) + texture(tDof, vUv - h) + texture(tDof, vUv + vec2(h.x, -h.y)) + texture(tDof, vUv + vec2(-h.x, h.y)));
  float f = smoothstep(.35, 1.1, r); o = vec4(mix(c, clean(d.rgb), f + d.a - f * d.a), 1.); }`;
__ctx.Rm = `
uniform sampler2D tIn; uniform vec2 uPx; layout(location = 0) out vec4 o;
vec3 S(float x, float y){ return
#ifdef FIRST
  clean(textureLod(tIn, vUv + vec2(x, y) * uPx, 0.).rgb);
#else
  textureLod(tIn, vUv + vec2(x, y) * uPx, 0.).rgb;
#endif
}
#ifdef FIRST
vec4 K(vec3 a, vec3 b, vec3 c, vec3 d){ vec3 m = (a + b + c + d) * .25; float w = 1. / (1. + lum(m) * KARIS); return vec4(m * w, w); }   // one hot pixel must not sparkle
#endif
void main(){
  vec3 a = S(-2., 2.), b = S(0., 2.), c = S(2., 2.), d = S(-2., 0.), e = S(0., 0.), f = S(2., 0.), g = S(-2., -2.), h = S(0., -2.), i = S(2., -2.), j = S(-1., 1.), k = S(1., 1.), l = S(-1., -1.), m = S(1., -1.);
#ifdef FIRST
  vec4 s = K(j, k, l, m) * .5 + (K(a, b, d, e) + K(b, c, e, f) + K(d, e, g, h) + K(e, f, h, i)) * .125; o = vec4(min(s.rgb / s.a, vec3(CAP)), 1.);
#else
  o = vec4(e * .125 + (a + c + g + i) * .03125 + (b + d + f + h) * .0625 + (j + k + l + m) * .125, 1.);
#endif
}`;
__ctx.Ry = `
uniform sampler2D tIn, tSame; uniform vec2 uPx, uW; layout(location = 0) out vec4 o;
vec3 S(float x, float y){ return textureLod(tIn, vUv + vec2(x, y) * uPx, 0.).rgb; }
void main(){ vec3 b = (S(0., 0.) * 4. + (S(-1., 0.) + S(1., 0.) + S(0., 1.) + S(0., -1.)) * 2. + S(-1., -1.) + S(1., -1.) + S(-1., 1.) + S(1., 1.)) * .0625; o = vec4(b * uW.y + textureLod(tSame, vUv, 0.).rgb * uW.x, 1.); }`;
__ctx.ky = `
uniform sampler2D tIn, tPrev; uniform vec4 uE; uniform vec4 uL; layout(location = 0) out vec4 o;      // uE: exposure of the look, strength, dt, snap; uL: lowest and highest gain relative to the look, key, -
void main(){ float s = 0., w = 0.;
  for (int j = 0; j < 9; j++) for (int i = 0; i < 16; i++) { vec2 u = (vec2(i, j) + .5) / vec2(16., 9.), c = (u - vec2(.5, .42)) * vec2(1.1, 1.5); float k = .25 + exp(-dot(c, c) * 4.), l = lum(clean(textureLod(tIn, u, 0.).rgb)); s += k * clamp(log2(max(l, 1e-4)), -12., 6.); w += k; }
  float m = s / w, g = uE.x * clamp(exp2((log2(uL.z / uE.x) - m) * uE.y), uL.x, uL.y), p = texelFetch(tPrev, ivec2(0), 0).r;
  if (bad(g)) g = uE.x; if (bad(p) || p < 1e-5 || uE.w > .5) p = g; 
  float k = 1. - exp(-uE.z * (g < p ? 3.6 : 2.2)); o = vec4(exp2(mix(log2(p), log2(g), k)), m, 0., 1.); }`;
__ctx.Cy = `
precision highp float; precision highp sampler2D;
in vec3 position; out vec2 vUv; flat out float vEx; flat out vec4 vSun; uniform sampler2D tExp, tDepth; uniform vec4 uSunS; uniform vec2 uSunR;     // uSunS: sun on the screen (uv), in view, strength
void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); vEx = texelFetch(tExp, ivec2(0), 0).r; float v = 0.;
  if (uSunS.z > .5) for (int i = 0; i < 16; i++) { float a = float(i) * 2.4, r = sqrt((float(i) + .5) / 16.); vec2 u = uSunS.xy + vec2(cos(a), sin(a)) * r * uSunR; if (u.x > 0. && u.y > 0. && u.x < 1. && u.y < 1.) v += step(.99995, textureLod(tDepth, u, 0.).r); }
  vSun = vec4(uSunS.xy, v / 16., uSunS.w); }`;
__ctx.Iy = `
flat in float vEx; flat in vec4 vSun;
uniform sampler2D tIn, tBloom, tLens; uniform sampler3D tLut; uniform vec2 uIn, uOut; uniform vec4 uB, uG, uF, uLens; uniform vec3 uSunC, uDmg; uniform float uSeed; layout(location = 0) out vec4 o;
// uB: bloom mix, dirt, sharpen, flare; uG: grain, vignette, exposure offset, lut size; uF: fade, aspect, -, -; uLens: drops, specks, streaks, time
uvec3 pcg(uvec3 v){ v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 grade(vec3 c){ vec3 t = clamp((log2(max(c, vec3(1e-5))) - LUTLO) / (LUTHI - LUTLO), 0., 1.); return textureLod(tLut, t * (uG.w - 1.) / uG.w + .5 / uG.w, 0.).rgb; }
vec3 fetch(vec2 uv){ return clean(textureLod(tIn, uv, 0.).rgb); }
vec3 sq(vec3 c){ return c / (1. + c); }
vec3 image(vec2 uv){
#ifdef UPSCALE
  vec2 p = uv * uIn - .5, f = fract(p), b = (floor(p) + .5) / uIn, t = 1. / uIn, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w12 = w1 + w2, o12 = w2 / w12;
  vec2 l = b - t, m = b + t * o12, h = b + 2. * t; vec3 s = sq(fetch(vec2(m.x, l.y)) * vEx) * w12.x * w0.y + sq(fetch(vec2(l.x, m.y)) * vEx) * w0.x * w12.y + sq(fetch(m) * vEx) * w12.x * w12.y + sq(fetch(vec2(h.x, m.y)) * vEx) * w3.x * w12.y + sq(fetch(vec2(m.x, h.y)) * vEx) * w12.x * w3.y;
  s /= w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y; s = clamp(s, 0., .9995); return s / (1. - s) / vEx;
#else
  vec3 c = fetch(uv); if (uB.z <= 0.) return c;
  // sharpen in a compressed range and never past the neighbours
  vec2 t = 1. / uIn; vec3 a = sq(fetch(uv + vec2(t.x, 0.)) * vEx), b = sq(fetch(uv - vec2(t.x, 0.)) * vEx), d = sq(fetch(uv + vec2(0., t.y)) * vEx), e = sq(fetch(uv - vec2(0., t.y)) * vEx), m = sq(c * vEx), lo = min(min(a, b), min(d, e)), hi = max(max(a, b), max(d, e));
  vec3 s = clamp(m + (m - (a + b + d + e) * .25) * uB.z, min(lo, m), max(hi, m)); s = min(s, vec3(.9995)); return s / (1. - s) / vEx;
#endif
}
float disc(vec2 u, vec2 c, float r, float soft){ vec2 d = (u - c) * vec2(uF.y, 1.); return smoothstep(r, r * (1. - soft), length(d)); }
void main(){
  vec2 uv = vUv; float speck = 1., wet = 0.;
#ifdef LENS
  // melted flakes or rain on the glass (rg normal, b mask), dust as soft dark spots (a)
  vec2 lu = vec2(uv.x * uF.y, uv.y) * .8 + uLens.zz * vec2(.37, .61); vec4 g = texture(tLens, lu); wet = g.b * uLens.x; uv += (g.rg * 2. - 1.) * wet * .045; speck = 1. - (1. - g.a) * uLens.y;
#endif
  vec3 c = wet > .02 ? mix(image(uv), textureLod(tBloom, uv, 0.).rgb, .35 * wet) : image(uv);
  vec3 bl = textureLod(tBloom, uv, 0.).rgb; float smudge = 1.;
#ifdef LENS
  smudge += uB.y * (1. - g.a) * 3.;
#endif
  c = mix(c, bl, uB.x) + bl * uB.x * (smudge - 1.);
#ifdef FLARE
  float sv = vSun.z * vSun.w; if (sv > .003) { vec2 s = vSun.xy, x = vec2(.5) - s; float edge = smoothstep(1.1, .5, length(x)); vec3 f = vec3(0.);
    f += vec3(.9, .55, .30) * disc(uv, s + x * 1.35, .045, .5) * .35; f += vec3(.35, .65, .55) * disc(uv, s + x * 1.72, .085, .25) * .16; f += vec3(.55, .45, .8) * disc(uv, s + x * 2.35, .16, .3) * .09; f += vec3(.9, .7, .4) * disc(uv, s + x * .62, .022, .6) * .4;
    vec2 q = (uv - s) * vec2(uF.y, 1.); float r = length(q); f += vec3(1., .72, .42) * (.020 / (r * r * 60. + .12)) * 1.6; c += f * uSunC * sv * edge * uB.w; }
#endif
  c *= vEx * uG.z * speck;
  vec2 v = (vUv - .5) * vec2(uF.y, 1.) / length(vec2(uF.y, 1.)) * 2.; float r2 = dot(v, v), vg = 1. / (1. + uG.y * r2) ; c *= vg * vg;
  if (uDmg.x > 0.) { c = mix(c, vec3(lum(c)) * vec3(1.05, .82, .78), uDmg.x * .55); c *= 1. - uDmg.x * .75 * smoothstep(.15, 1.1, r2); }
  vec3 d = grade(c);
  // fine grain, strongest in the middle tones, then fade and dither to 8 bit
  uvec3 h = pcg(uvec3(gl_FragCoord.xy, uint(uSeed))); vec3 n = vec3(h & 0xffffu) / 65535.; float L = lum(d), gr = n.x + n.y - 1.; d += gr * uG.x * (.35 + 2.2 * L * (1. - L)) * mix(vec3(1.), vec3(1.1, .95, 1.25), .5);
  d *= 1. - uF.x; o = vec4(d + (n.y + n.z - 1.) / 255., 1.);
}`;
__ctx.Ly = `
uniform sampler2D tIn; uniform vec2 uPx; layout(location = 0) out vec4 o;
void main(){ vec3 m = textureLod(tIn, vUv, 0.).rgb; float M = lum(m), a = lum(textureLod(tIn, vUv + vec2(-1., -1.) * uPx, 0.).rgb), b = lum(textureLod(tIn, vUv + vec2(1., -1.) * uPx, 0.).rgb), c = lum(textureLod(tIn, vUv + vec2(-1., 1.) * uPx, 0.).rgb), d = lum(textureLod(tIn, vUv + uPx, 0.).rgb) + .0026;
  float lo = min(M, min(min(a, b), min(c, d))), hi = max(M, max(max(a, b), max(c, d))); if (hi - lo < max(.045, hi * .11)) { o = vec4(m, 1.); return; }
  vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); g = clamp(g / (min(abs(g.x), abs(g.y)) + max((a + b + c + d) * .03125, .0078)), -8., 8.) * uPx;
  vec3 A = .5 * (textureLod(tIn, vUv - g / 6., 0.).rgb + textureLod(tIn, vUv + g / 6., 0.).rgb), B = A * .5 + .25 * (textureLod(tIn, vUv - g * .5, 0.).rgb + textureLod(tIn, vUv + g * .5, 0.).rgb); float l = lum(B); o = vec4(l < lo || l > hi ? A : B, 1.); }`;
__ctx.zy = `uniform sampler2D tIn; uniform vec4 uK; uniform int uMode; layout(location = 0) out vec4 o;
void main(){ vec4 c = textureLod(tIn, vUv, 0.); if (uMode == 1) c = vec4(vec3(c.r), 1.); else if (uMode == 2) c = vec4(abs(c.rg) * uK.x, 0., 1.); else if (uMode == 3) c = vec4(pow(clean(c.rgb) * uK.x, vec3(1. / 2.2)), 1.); else if (uMode == 4) c = vec4(vec3(1. - exp(-lin(c.r) * .02)), 1.); o = c; }`;
__ctx.Ld = -9.5;
__ctx.Cm = 6.5;
var zd = -12.47393, Py = 4.026069, gA = [
    0.856627153315983, 0.0951212405381588, 0.0482516061458583,
    0.137318972929847, 0.761241990602591, 0.101439036467562, 0.11189821299995,
    0.0767994186031903, 0.811302368396859,
], vA = [
    1.1271005818144368, -0.11060664309660323, -0.016493938717834573,
    -0.1413297634984383, 1.157823702216272, -0.016493938717834257,
    -0.14132976349843826, -0.11060664309660294, 1.2519364065950405,
], xA = [
    0.6274, 0.3293, 0.0433, 0.0691, 0.9195, 0.0113, 0.0164, 0.088, 0.8956,
], yA = [
    1.6605, -0.5876, -0.0728, -0.1246, 1.1329, -0.0083, -0.0182, -0.1006,
    1.1187,
], Id = (s, t) => {
    let e = t[0], i = t[1], n = t[2];
    ((t[0] = s[0] * e + s[1] * i + s[2] * n),
        (t[1] = s[3] * e + s[4] * i + s[5] * n),
        (t[2] = s[6] * e + s[7] * i + s[8] * n));
}, km = (s) => 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2], Ma = (s, t, e) => (s < t ? t : s > e ? e : s), ql = (s, t, e) => ((e = Ma((e - s) / (t - s), 0, 1)), e * e * (3 - 2 * e));
function bA(s, t, e) {
    let i = (-2.47393 - zd) / (Py - zd), n = Math.pow(0.18, 1 / 2.2), r = (h, c, f, u) => Math.pow(Math.pow(f * h, -u) * (Math.pow((f * h) / c, u) - 1), -1 / u), o = -r(i, n, s, t), a = r(1 - i, 1 - n, s, e), l = (h, c) => h / Math.pow(1 + Math.pow(h, c), 1 / c);
    return (h) => {
        let c = h < i ? o : a, f = h < i ? t : e;
        return c * l((s * (h - i)) / c, f) + n;
    };
}
var Fy = {
    evening: {
        slope: 3,
        toe: 1.5,
        sh: 1.55,
        sat: 1.3,
        lo: [-0.004, 0.002, 0.012],
        hi: [0.014, 0.004, -0.016],
    },
    mist: {
        slope: 2.75,
        toe: 1.6,
        sh: 1.6,
        sat: 1.18,
        lo: [0, 0.004, 0.008],
        hi: [0.004, 0.003, -0.003],
    },
    clear: {
        slope: 2.95,
        toe: 1.5,
        sh: 1.7,
        sat: 1.28,
        lo: [-0.006, 0, 0.014],
        hi: [0.008, 0.003, -0.008],
    },
    night: {
        slope: 2.85,
        toe: 1.5,
        sh: 1.5,
        sat: 1.15,
        lo: [-0.004, 0, 0.01],
        hi: [0.006, 0.003, -0.004],
    },
};
function wA(s = {}, t = "evening") {
    let e = Fy[t] || Fy.evening, i = bA(e.slope * (s.contrast ?? 1), e.toe, e.sh), n = e.sat * (s.saturation ?? 1), r = s.tint || [1, 1, 1], o = 0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2], a = [0, 0, 0];
    return (l, h, c, f) => {
        ((a[0] = (l * r[0]) / o),
            (a[1] = (h * r[1]) / o),
            (a[2] = (c * r[2]) / o),
            Id(xA, a),
            Id(gA, a));
        for (let M = 0; M < 3; M++)
            a[M] = i(Ma((Math.log2(Math.max(a[M], 1e-10)) - zd) / (Py - zd), 0, 1));
        Id(vA, a);
        for (let M = 0; M < 3; M++)
            a[M] = Math.pow(Math.max(a[M], 0), 2.2);
        Id(yA, a);
        let u = km(a), p = Math.max(a[0], a[1], a[2]), g = Math.min(a[0], a[1], a[2]), m = p > 1e-6 ? (p - Math.max(g, 0)) / p : 0, d = 1 +
            (n - 1) * (1 - 0.55 * ql(0.55, 0.95, m)) * (1 - 0.7 * ql(0.55, 1, u));
        for (let M = 0; M < 3; M++)
            a[M] = u + (a[M] - u) * d;
        u = Ma(km(a), 0, 1);
        let v = Math.min(a[0], a[1], a[2]), x = Math.max(a[0], a[1], a[2]), b = 1;
        (v < 0 && (b = Math.min(b, u / Math.max(1e-6, u - v))),
            x > 1 && (b = Math.min(b, (1 - u) / Math.max(1e-6, x - u))));
        for (let M = 0; M < 3; M++) {
            let _ = Ma(u + (a[M] - u) * b, 0, 1);
            ((_ =
                _ <= 0.0031308 ? 12.92 * _ : 1.055 * Math.pow(_, 1 / 2.4) - 0.055),
                (a[M] = _));
        }
        let y = km(a), w = (1 - y) * (1 - y) * ql(0, 0.1, y) * 1.5, S = y * y * (1 - ql(0.86, 1, y)) * 1.5;
        for (let M = 0; M < 3; M++)
            f[M] = Ma(a[M] + e.lo[M] * w + e.hi[M] * S, 0, 1);
        return f;
    };
}
function Dy(s, t, e, i) {
    let n = e, r = i ? i.image.data : new Uint16Array(n * n * n * 4), o = wA(s, t), a = [0, 0, 0], l = new Float64Array(n), h = __ctx.Hr.toHalfFloat, c = h(1), f = 0;
    for (let u = 0; u < n; u++)
        l[u] = u === 0 ? 0 : 2 ** (__ctx.Ld + ((__ctx.Cm - __ctx.Ld) * u) / (n - 1));
    for (let u = 0; u < n; u++)
        for (let p = 0; p < n; p++)
            for (let g = 0; g < n; g++)
                (o(l[g], l[p], l[u], a),
                    (r[f++] = h(a[0])),
                    (r[f++] = h(a[1])),
                    (r[f++] = h(a[2])),
                    (r[f++] = c));
    return (i ||
        ((i = new __ctx.ja(r, n, n, n)),
            (i.format = __ctx.Ni),
            (i.type = __ctx.Bn),
            (i.minFilter = i.magFilter = __ctx.fi),
            (i.wrapS = i.wrapT = i.wrapR = __ctx.es),
            (i.unpackAlignment = 1),
            (i.generateMipmaps = !1)),
        (i.needsUpdate = !0),
        i);
}
__ctx.Dy = Dy;
function Ny(s = 512, t = 5) {
    let e = t, i = () => {
        e = (e + 1831565813) | 0;
        let f = Math.imul(e ^ (e >>> 15), 1 | e);
        return ((f = (f + Math.imul(f ^ (f >>> 7), 61 | f)) ^ f),
            ((f ^ (f >>> 14)) >>> 0) / 4294967296);
    }, n = s, r = new Float32Array(n * n), o = new Float32Array(n * n).fill(1), a = new Uint8Array(n * n * 4), l = (f, u, p, g, m) => {
        let d = Math.ceil(g * 1.6);
        for (let v = -d; v <= d; v++)
            for (let x = -d; x <= d; x++) {
                let b = (((u + x) | 0) + n) % n, y = (((p + v) | 0) + n) % n;
                m(f, y * n + b, Math.hypot(x, v) / g, Math.atan2(v, x));
            }
    };
    for (let f = 0; f < 46; f++) {
        let u = i() * n, p = i() * n, g = 3 + 15 * i() ** 3, m = i() * 6, d = i() * 6, v = 0.12 + 0.1 * i();
        l(r, u, p, g, (x, b, y, w) => {
            ((y /= 1 + v * Math.sin(w * 2 + m) + v * 0.6 * Math.sin(w * 3 + d)),
                y < 1 &&
                    (x[b] = Math.max(x[b], Math.sqrt(1 - y * y) * Math.min(g, 9))));
        });
    }
    for (let f = 0; f < 60; f++) {
        let u = i() * n, p = i() * n, g = 2 + 7 * i() ** 2, m = 0.1 + 0.22 * i();
        l(o, u, p, g, (d, v, x) => {
            d[v] *= 1 - m * (1 - ql(0.45, 1.5, x));
        });
    }
    let h = (f, u) => r[((u + n) % n) * n + ((f + n) % n)];
    for (let f = 0; f < n; f++)
        for (let u = 0; u < n; u++) {
            let p = (f * n + u) * 4, g = (h(u + 1, f) - h(u - 1, f)) * 0.5, m = (h(u, f + 1) - h(u, f - 1)) * 0.5;
            ((a[p] = Ma(127.5 - g * 60, 0, 255)),
                (a[p + 1] = Ma(127.5 - m * 60, 0, 255)),
                (a[p + 2] = 255 * ql(0, 2.2, r[f * n + u])),
                (a[p + 3] = 255 * o[f * n + u]));
        }
    let c = new __ctx.Wi(a, n, n, __ctx.Ni, __ctx.Sn);
    return ((c.wrapS = c.wrapT = __ctx.gn),
        (c.minFilter = __ctx.Pi),
        (c.magFilter = __ctx.fi),
        (c.generateMipmaps = !0),
        (c.needsUpdate = !0),
        c);
}
__ctx.Ny = Ny;
__ctx.MA = 1 / 120;
__ctx.Oy = 0.02025;
__ctx.SA = { evening: 0.105, mist: 0.2, clear: 0.2, night: 0.03 };
__ctx.Fd = (s, t) => (Number.isFinite(s) ? s : t);
__ctx._r = (s, t, e) => (s < t ? t : s > e ? e : s);
}
