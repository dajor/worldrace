// @ts-nocheck
export function init(__ctx: any): void {
var nd = (s, t, e) => new __ctx._t(s, t, e), tm = new __ctx.Wi(new Uint8Array([255, 255, 255, 255]), 1, 1);
tm.needsUpdate = !0;
__ctx.Ge = {
    uInvView: { value: new __ctx.Pe() },
    uCam: { value: nd(0, 0, 0) },
    uTime: { value: 0 },
    uSunDir: { value: nd(0, 1, 0) },
    uFogA: { value: new __ctx.We(2e-4, 0.02, 0, 1) },
    uFogTint: { value: nd(1, 1, 1) },
    uFogSun: { value: nd(1, 0.8, 0.5) },
    uSky: { value: tm },
    uSkyP: { value: new __ctx.We(1, 0, 1, 0) },
    uCanopy: { value: tm },
    uMap: { value: new __ctx.We(0, 0, 1, 1) },
    uAmbMin: { value: 0.3 },
    uShadowOn: { value: 1 },
    uShift: { value: new __ctx.je() },
};
var em = `
uniform sampler2D uSky; uniform vec4 uSkyP;
vec3 skyTex(vec3 d, float lod){ vec2 uv = vec2(atan(d.z, d.x) * .15915494 + .5 + uSkyP.y, clamp((.5 - asin(clamp(d.y,-1.,1.)) * .31830989) / .5625, .002, .995)); vec3 t = textureLod(uSky, vec2(uv.x, 1. - uv.y), lod).rgb; return pow(t, vec3(2.4)) * uSkyP.x * uSkyP.z; }
`, wr = __ctx.Ke;
wr.fog_pars_vertex = `#ifdef USE_FOG
 varying vec3 vFogW; uniform mat4 uInvView;
#endif`;
wr.fog_vertex = `#ifdef USE_FOG
 vFogW = (uInvView * vec4(mvPosition.xyz, 1.)).xyz;
#endif`;
wr.fog_pars_fragment = `
#ifdef USE_FOG
varying vec3 vFogW; uniform vec3 fogColor; uniform float fogDensity;
uniform vec3 uCam, uSunDir, uFogTint, uFogSun; uniform vec2 uShift; uniform vec4 uFogA, uMap; uniform sampler2D uCanopy; uniform float uAmbMin, uTime;
${em}
float fogOD(vec3 a, vec3 v, float L){ float k = uFogA.y, t = k * v.y, m = abs(t) > 1e-3 ? (1. - exp(-t)) / t : 1. - .5 * t; return L * (uFogA.x * exp(-k * clamp(a.y - uFogA.z, -30., 900.)) * m + uFogA.w); }
vec3 fogIn(vec3 d){ float mu = max(dot(d, uSunDir), 0.); return skyTex(normalize(vec3(d.x, max(d.y, .035), d.z)), 5.) * uFogTint + uFogSun * (.22 * pow(mu, 5.) + .55 * pow(mu, 28.)); }
vec3 applyFog(vec3 c, vec3 wp){ vec3 v = wp - uCam; float L = length(v), T = exp(-fogOD(uCam, v, L)); return T > .996 ? c : c * T + fogIn(v / L) * (1. - T); }
vec4 canopyAt(vec3 wp){ return texture2D(uCanopy, (wp.xz - uMap.xy) * uMap.w); }
float ambientOpen(vec3 wp){ vec4 c = canopyAt(wp); return mix(max(c.r, uAmbMin), 1., smoothstep(1.5, 15., wp.y - c.a)); }
#endif`;
wr.fog_fragment = `#ifdef USE_FOG
 gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vFogW);
#endif`;
wr.aomap_fragment =
    `#ifdef USE_FOG
 { float amO = ambientOpen(vFogW); reflectedLight.indirectDiffuse *= amO; reflectedLight.indirectSpecular *= amO * amO;
 #if defined(USE_CLEARCOAT)
 clearcoatSpecularIndirect *= amO;
 #endif
 }
#endif
` + wr.aomap_fragment;
wr.shadowmap_pars_fragment =
    wr.shadowmap_pars_fragment +
        `
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 1 && defined(USE_FOG)
float pcfSoft(sampler2D m, vec2 size, vec2 uv, float z, float r){ // tent filter, bilinear weights
  #ifdef FAST_SHADOW // leaves and needles: four taps, their own detail hides the rest
  { vec2 t = uv * size - .5, f = fract(t), b = (floor(t) + .5) / size, d = 1. / size; vec4 k = vec4(step(z, unpackRGBAToDepth(texture2D(m, b))), step(z, unpackRGBAToDepth(texture2D(m, b + vec2(d.x, 0.)))), step(z, unpackRGBAToDepth(texture2D(m, b + vec2(0., d.y)))), step(z, unpackRGBAToDepth(texture2D(m, b + d)))); return mix(mix(k.x, k.y, f.x), mix(k.z, k.w, f.x), f.y); }
  #endif
  vec2 t = uv * size - .5, f = fract(t), b = (floor(t) + .5) / size, d = 1. / size; float s = 0., w = 0.;
  for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) { vec2 o = vec2(float(i), float(j)); vec2 k = max(vec2(0.), 1. - abs(o - f) / 2.); float q = k.x * k.y; s += q * step(z, unpackRGBAToDepth(texture2D(m, b + o * d * r))); w += q; }
  return s / w; }
float sunShadow(){
  vec3 a = vDirectionalShadowCoord[0].xyz, b = vDirectionalShadowCoord[1].xyz; vec4 c = canopyAt(vFogW); float up = smoothstep(3., 15., vFogW.y - c.a), far = mix(c.g, c.b, up);
  vec2 e = abs(a.xy * 2. - 1.), g = abs(b.xy * 2. - 1. - uShift); float ka = max(e.x, e.y), kb = max(g.x, g.y);
  if (kb >= .9 || b.z >= 1.) return far;
  float s, s1 = 1.;
  if (ka < .97) { s = pcfSoft(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, a.xy, a.z - .00018, 1.25); if (ka > .86) { s1 = pcfSoft(directionalShadowMap[1], directionalLightShadows[1].shadowMapSize, b.xy, b.z - .0007, 1.); s = mix(s, s1, smoothstep(.86, .97, ka)); } }
  else s = pcfSoft(directionalShadowMap[1], directionalLightShadows[1].shadowMapSize, b.xy, b.z - .0007, 1.);
  s *= mix(c.b, 1., 0.); return mix(s, far, smoothstep(.72, .9, kb)); }
#endif`;
{
    let s = wr.lights_fragment_begin, t = s.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"), e = s.indexOf("#endif", s.indexOf("#pragma unroll_loop_end", t)) + 6;
    wr.lights_fragment_begin =
        s.slice(0, t) +
            `#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  { DirectionalLight directionalLight = directionalLights[0]; getDirectionalLightInfo(directionalLight, directLight);
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 1 && defined(USE_FOG)
    if (receiveShadow) directLight.color *= sunShadow();
  #endif
  RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }
#endif` +
            s.slice(e);
}
function dn(s) {
    if (!s || s.userData.prepped)
        return s;
    s.userData.prepped = !0;
    let t = s.onBeforeCompile, e = s.customProgramCacheKey ? s.customProgramCacheKey() : "";
    return ((s.onBeforeCompile = (i, n) => {
        for (let r in __ctx.Ge)
            i.uniforms[r] || (i.uniforms[r] = __ctx.Ge[r]);
        t.call(s, i, n);
    }),
        (s.customProgramCacheKey = () => e),
        s);
}
__ctx.dn = dn;
var ox = {
    evening: {
        el: 19,
        az: 2.45,
        sun: [1, 0.69, 0.4],
        I: 19,
        gain: 0.92,
        ex: 0.7,
        fog: [0.001, 0.045, -8, 14e-5],
        tint: [1.02, 0.98, 0.92],
        glow: [1.9, 1.04, 0.48],
        amb: 0.42,
        env: 1,
        vol: 0.85,
        wind: 0.32,
        mist: 0.1,
    },
    mist: {
        el: 24,
        az: 0.9,
        sun: [1, 0.92, 0.8],
        I: 5.4,
        gain: 0.95,
        ex: 0.78,
        fog: [0.0062, 0.055, -9, 0.0011],
        tint: [1, 1, 1],
        glow: [0.62, 0.55, 0.44],
        amb: 0.5,
        env: 1.05,
        vol: 1,
        wind: 0.16,
        mist: 0.75,
    },
    clear: {
        el: 17,
        az: 2,
        sun: [1, 0.83, 0.66],
        I: 13,
        gain: 3.1,
        ex: 0.56,
        fog: [22e-5, 0.02, 90, 7e-5],
        tint: [0.92, 0.98, 1.1],
        glow: [1.1, 0.74, 0.46],
        amb: 0.6,
        env: 1,
        vol: 0.45,
        wind: 0.3,
        mist: 0,
    },
    night: {
        el: 34,
        az: 1.2,
        sun: [0.52, 0.68, 1],
        I: 0.16,
        gain: 0.05,
        ex: 2.6,
        fog: [0.0016, 0.012, 90, 0.0011],
        tint: [0.9, 1, 1.15],
        glow: [0.02, 0.03, 0.045],
        amb: 0.55,
        env: 1,
        vol: 0.6,
        wind: 0.42,
        mist: 0.25,
        night: !0,
        snowing: 0.85,
    },
}, dT = Math.PI / 180;
function ax({ scene: s, renderer: t, sky: e, texture: i, c: n, snow: r }) {
    let o = n.el * dT, a = new __ctx._t(Math.cos(o) * Math.cos(n.az), Math.sin(o), Math.cos(o) * Math.sin(n.az));
    ((i.wrapS = __ctx.gn),
        (i.needsUpdate = !0),
        __ctx.Ge.uSunDir.value.copy(a),
        (__ctx.Ge.uSky.value = i),
        __ctx.Ge.uSkyP.value.set(e.scale, e.u - (n.az / (2 * Math.PI) + 0.5), n.gain, 0),
        __ctx.Ge.uFogA.value.set(...n.fog),
        __ctx.Ge.uFogTint.value.set(...n.tint),
        __ctx.Ge.uFogSun.value.set(...n.glow),
        (__ctx.Ge.uAmbMin.value = n.amb));
    let l = n.night
        ? [1.4, 1.6, 2]
        : n.mist > 0.5
            ? [60, 52, 42]
            : [n.sun[0] * 420, n.sun[1] * 420, n.sun[2] * 420], h = new __ctx.Xi({
        side: __ctx.nn,
        depthWrite: !1,
        depthTest: !0,
        uniforms: {
            uSky: __ctx.Ge.uSky,
            uSkyP: __ctx.Ge.uSkyP,
            uSunDir: __ctx.Ge.uSunDir,
            uFogTint: __ctx.Ge.uFogTint,
            uFogSun: __ctx.Ge.uFogSun,
            uDisc: { value: new __ctx._t(...l) },
            uGround: {
                value: new __ctx.Ae(...(r ? [0.6, 0.66, 0.75] : [0.07, 0.075, 0.045])).multiplyScalar(n.night ? 0.02 : 1),
            },
            uEnv: { value: 0 },
            uHaze: { value: n.mist > 0.5 ? 0.9 : n.night ? 0.5 : 0.28 },
            uDark: { value: 1 },
        },
        vertexShader: "varying vec3 d; uniform float uEnv; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); if (uEnv < .5) gl_Position.z = gl_Position.w * .99999; }",
        fragmentShader: em +
            `varying vec3 d; uniform vec3 uSunDir, uDisc, uFogTint, uFogSun, uGround; uniform float uEnv, uHaze;
      void main(){ vec3 n = normalize(d); vec3 c = textureLod(uSky, vec2(0.), 0.).rgb * 0. + skyTex(vec3(n.x, max(n.y, .004), n.z), 0.); float mu = max(dot(n, uSunDir), 0.);
        vec3 hz = skyTex(normalize(vec3(n.x, max(n.y, .035), n.z)), 5.) * uFogTint + uFogSun * (.22 * pow(mu, 5.) + .55 * pow(mu, 28.)); c = mix(c, hz, uHaze * exp(-max(n.y, 0.) * 9.));
        if (uEnv > .5) { c = mix(c, uGround * 3., smoothstep(.01, -.06, n.y)); }
        else { float a = acos(min(mu, 1.)); c += uDisc * smoothstep(.0062, .0042, a) + uFogSun * (.9 * exp(-a * 26.) + .25 * exp(-a * 7.)); }
        gl_FragColor = vec4(min(c, vec3(900.)), 1.); }`,
    }), c = new __ctx.Sc(50, 48, 32), f = new __ctx.Xe(c, h);
    ((f.frustumCulled = !1),
        (f.renderOrder = 50),
        (f.name = "sky"),
        f.layers.enable(1));
    let u = new __ctx.ul(t), p = new __ctx.qs(), g = new __ctx.Xe(c, h);
    (p.add(g), (h.uniforms.uEnv.value = 1));
    let m = u.fromScene(p, 0, 0.1, 100);
    return ((h.uniforms.uEnv.value = 0),
        u.dispose(),
        (s.environment = m.texture),
        (s.environmentIntensity = n.env),
        s.add(f),
        {
            dir: a,
            dome: f,
            dispose() {
                (c.dispose(), h.dispose(), m.dispose(), i.dispose());
            },
        });
}
function lx({ scene: s, dir: t, c: e, quality: i }) {
    let n = new __ctx.Ae(...e.sun), r = [26, 105], o = [i.shadow, i.shadow], a = new __ctx._t(0, 1, 0), l = new __ctx._t().crossVectors(a, t).normalize(), h = new __ctx._t().crossVectors(t, l).normalize(), c = r.map((v, x) => {
        let b = new __ctx.na(n, x ? 0 : e.I);
        ((b.castShadow = !0), b.shadow.mapSize.set(o[x], o[x]));
        let y = b.shadow.camera;
        return ((y.left = y.bottom = -v),
            (y.right = y.top = v),
            (y.near = 1),
            (y.far = 420),
            (b.shadow.autoUpdate = !1),
            (b.shadow.normalBias = x ? 0.1 : 0.025),
            (b.shadow.bias = 0),
            (b.shadow.radius = 1),
            b.layers.enable(1),
            s.add(b, b.target),
            b);
    }), f = __ctx.Ge.uShift.value, u = [new __ctx._t(1e6, 0, 0), new __ctx._t(1e6, 0, 0)], p = new __ctx._t(), g = new __ctx._t(), m = [0, 0], d = 0;
    return {
        lights: c,
        centre: u,
        R: r,
        shift: f,
        update(v, x, b) {
            (d++,
                g.set(0, 0, -1).applyQuaternion(v.quaternion),
                (g.y *= 0.3),
                g.normalize());
            let y = v.position.distanceTo(x), w = __ctx.Bc.smoothstep(y, 25, 65);
            for (let S = 0; S < 2; S++) {
                let M = r[S];
                (S
                    ? (p
                        .copy(v.position)
                        .addScaledVector(g, Math.max(M * 0.64, y - 60)),
                        (p.y = x.y))
                    : p
                        .copy(v.position)
                        .lerp(x, 0.5 + 0.5 * w)
                        .addScaledVector(g, M * 0.55 * (1 - w)),
                    (m[0] = p.dot(l)),
                    (m[1] = p.dot(h)));
                let _ = (2 * M) / o[S], T = Math.round(p.dot(l) / _) * _ - p.dot(l), E = Math.round(p.dot(h) / _) * _ - p.dot(h);
                p.addScaledVector(l, T).addScaledVector(h, E);
                let k = p.distanceTo(u[S]);
                if (S && !b && !(k > 8 || (d % 30 === 0 && k > 0.3) || d % 120 === 0))
                    continue;
                let z = c[S];
                (u[S].copy(p),
                    z.target.position.copy(p),
                    z.position.copy(p).addScaledVector(t, 210),
                    z.updateMatrixWorld(),
                    z.target.updateMatrixWorld(),
                    (z.shadow.needsUpdate = !0));
            }
            f.set((m[0] - u[1].dot(l)) / r[1], (m[1] - u[1].dot(h)) / r[1]);
        },
        dispose() {
            for (let v of c)
                v.dispose();
        },
    };
}
function* cx(s, t) {
    let e = s.terrain, i = 5, n = Math.floor(s.size / i), r = -s.size / 2, o = new Float32Array(n * n), a = new Float32Array(n * n), l = new Float32Array(n * n), h = new Uint16Array(n * n * 4), c = __ctx.Hr.toHalfFloat;
    for (let M = 0; M < n; M++)
        for (let _ = 0; _ < n; _++)
            o[M * n + _] = s.terr(r + (_ + 0.5) * i, r + (M + 0.5) * i);
    yield;
    let f = s.trees;
    if (f)
        for (let M = 0; M < f.n; M++) {
            let _ = M * 5, T = __ctx.hs[f.names[f.kind[M]]], E = f.data[_ + 3], k = (f.data[_] - r) / i - 0.5, z = (f.data[_ + 2] - r) / i - 0.5, D = Math.floor(k), R = Math.floor(z), I = k - D, C = z - R, A = ((Math.PI * (T.c * E) ** 2) / (i * i)) * (T.sap ? 0.5 : 1), L = T.h * E;
            if (D < 0 || R < 0 || D >= n - 1 || R >= n - 1)
                continue;
            let O = R * n + D;
            ((l[O] += A * (1 - I) * (1 - C)),
                (l[O + 1] += A * I * (1 - C)),
                (l[O + n] += A * (1 - I) * C),
                (l[O + n + 1] += A * I * C));
            let N = (I > 0.5 ? 1 : 0) + (C > 0.5 ? n : 0);
            L > a[O + N] && (a[O + N] = L);
        }
    yield;
    let u = Math.hypot(t.x, t.z), p = t.x / u, g = t.z / u, m = t.y / u, d = i, v = new Float32Array(n * n), x = new Float32Array(n * n), b = new Float32Array(n * n), y = -1e9;
    for (let M of o)
        M > y && (y = M);
    for (let M = 0; M < n; M++) {
        for (let _ = 0; _ < n; _++) {
            let T = M * n + _, E = o[T] + 0.4, k = 0, z = 1;
            for (let I = 1; I < 170; I++) {
                let C = _ + (p * I * d) / i, A = M + (g * I * d) / i, L = Math.round(C), O = Math.round(A), N = E + m * I * d;
                if (L < 0 || O < 0 || L >= n || O >= n || N > y + 26)
                    break;
                let H = O * n + L, q = N - o[H];
                if (q < 0) {
                    if (((z = Math.min(z, Math.max(0, 1 + q / 5))), z <= 0))
                        break;
                }
                else
                    k < 6 &&
                        q < a[H] &&
                        (k += Math.min(1.2, l[H]) * (q < a[H] * 0.25 ? 0.16 : 0.34));
                if (I > 60 && k >= 6 && q > 60)
                    break;
            }
            ((v[T] = Math.exp(-k) * z), (x[T] = z));
            let D = 0, R = 0;
            for (let I = -2; I <= 2; I++)
                for (let C = -2; C <= 2; C++) {
                    let A = Math.min(n - 1, Math.max(0, M + I)) * n +
                        Math.min(n - 1, Math.max(0, _ + C)), L = 1 / (1 + C * C + I * I);
                    ((D += Math.min(1.3, l[A]) * L), (R += L));
                }
            b[T] = Math.exp((-1.25 * D) / R);
        }
        M % 60 === 59 && (yield);
    }
    for (let M = 0; M < n * n; M++)
        ((h[M * 4] = c(b[M])),
            (h[M * 4 + 1] = c(v[M])),
            (h[M * 4 + 2] = c(x[M])),
            (h[M * 4 + 3] = c(o[M])));
    let w = new __ctx.Wi(h, n, n, __ctx.Ni, __ctx.Bn);
    ((w.magFilter = w.minFilter = __ctx.fi),
        (w.generateMipmaps = !1),
        (w.needsUpdate = !0),
        (__ctx.Ge.uCanopy.value = w),
        __ctx.Ge.uMap.value.set(r, r, 0, 1 / (n * i)));
    let S = (M, _) => {
        let T = Math.floor((M - r) / i), E = Math.floor((_ - r) / i);
        return T < 0 || E < 0 || T >= n || E >= n ? -1 : E * n + T;
    };
    return {
        texture: w,
        open: (M, _) => {
            let T = S(M, _);
            return T < 0 ? 1 : b[T];
        },
        sun: (M, _) => {
            let T = S(M, _);
            return T < 0 ? 1 : v[T];
        },
    };
}
var pT = {
    forest: {
        n: 8,
        gain: [
            [1.16, 1.12, 1.08],
            [1.18, 1.17, 1.15],
            [0.92, 1.02, 0.8],
            [0.36, 0.47, 0.38],
            [0.5, 0.6, 0.74],
            [0.8, 0.84, 0.78],
            [0.52, 0.55, 0.58],
            [0.95, 0.95, 0.95],
        ],
        size: [2.6, 2.9, 2.4, 2.6, 2.7, 4.2, 3.4, 2.6],
        rough: [0.96, 0.97, 0.95, 0.97, 0.95, 0.86, 0.9, 0.82],
    },
    snow: {
        n: 6,
        gain: [
            [1.98, 1.9, 1.68],
            [1.84, 1.74, 1.54],
            [1.42, 1.43, 1.46],
            [1.15, 1.08, 1.5],
            [0.7, 0.75, 0.75],
            [2.6, 2.3, 2.6],
        ],
        size: [3, 2.8, 4.6, 5.2, 3.2, 3.6],
        rough: [0.62, 0.72, 0.84, 0.85, 0.8, 0.16],
    },
    bavaria: {
        n: 8,
        tex: "forest",
        key: "bavaria",
        gain: [
            [1.12, 1.12, 1.1],
            [1.1, 1.12, 1.1],
            [0.58, 1.12, 0.5],
            [0.6, 1.04, 0.52],
            [0.68, 1.08, 0.55],
            [0.92, 0.92, 0.9],
            [0.5, 0.51, 0.53],
            [0.85, 0.84, 0.8],
        ],
        size: [2.6, 2.9, 2.4, 2.6, 2.7, 4.2, 3.4, 2.6],
        rough: [0.96, 0.97, 0.95, 0.97, 0.95, 0.86, 0.86, 0.86],
    },
    srilanka: {
        n: 8,
        tex: "forest",
        key: "srilanka",
        gain: [
            [1.1, 1.12, 1.08],
            [1.05, 1.06, 1.05],
            [0.5, 1.22, 0.42],
            [0.55, 1.1, 0.48],
            [0.6, 1.12, 0.45],
            [1.05, 1.02, 0.95],
            [0.45, 0.46, 0.48],
            [1.55, 1.32, 0.92],
        ],
        size: [2.6, 2.9, 2.4, 2.6, 2.7, 4.2, 3.4, 2.6],
        rough: [0.96, 0.97, 0.95, 0.97, 0.95, 0.86, 0.82, 0.8],
    },
};
async function hx(s, t, e, i, n, r) {
    let o = r ? 512 : 1024, a = new Uint8Array(o * o * 4 * i), l = new OffscreenCanvas(o, o), h = l.getContext("2d", { willReadFrequently: !0 });
    await Promise.all(Array.from({ length: i }, async (f, u) => {
        let p = await s.texture(`assets/ground/${t}_${u}_${e}.webp`, {
            flipY: !1,
            mipmaps: !1,
        }), g = p.image;
        (h.drawImage(g, 0, 0, o, o),
            a.set(h.getImageData(0, 0, o, o).data, o * o * 4 * u),
            p.dispose(),
            g.close && g.close());
    }));
    let c = new __ctx.Jo(a, o, o, i);
    return ((c.format = __ctx.Ni),
        (c.type = __ctx.Sn),
        (c.colorSpace = e === "a" ? __ctx.Ri : __ctx.gs),
        (c.wrapS = c.wrapT = __ctx.gn),
        (c.magFilter = __ctx.fi),
        (c.minFilter = __ctx.Pi),
        (c.generateMipmaps = !0),
        (c.anisotropy = Math.min(8, n.capabilities.getMaxAnisotropy())),
        (c.needsUpdate = !0),
        (c.onUpdate = () => {
            ((c.image.data = null), (c.onUpdate = null));
        }),
        c);
}
function mT() {
    let t = new Uint8Array(262144), e = (r, o, a) => {
        let l = Math.sin(r * 127.1 + o * 311.7 + a * 74.7) * 43758.5453;
        return l - Math.floor(l);
    }, i = (r, o, a, l) => {
        let h = Math.floor(r), c = Math.floor(o), f = r - h, u = o - c;
        ((f = f * f * (3 - 2 * f)), (u = u * u * (3 - 2 * u)));
        let p = h % a, g = (h + 1) % a, m = c % a, d = (c + 1) % a;
        return __ctx.cs(__ctx.cs(e(p, m, l), e(g, m, l), f), __ctx.cs(e(p, d, l), e(g, d, l), f), u);
    };
    for (let r = 0; r < 256; r++)
        for (let o = 0; o < 256; o++)
            for (let a = 0; a < 4; a++) {
                let l = [4, 9, 23, 61][a], h = 0, c = 0.5, f = l;
                for (let u = 0; u < 3; u++)
                    ((h += c * i((o / 256) * f, (r / 256) * f, f, a * 9 + u)),
                        (c *= 0.5),
                        (f *= 2));
                t[(r * 256 + o) * 4 + a] = __ctx.$e((h / 0.875 - 0.5) * 1.5 + 0.5) * 255;
            }
    let n = new __ctx.Wi(t, 256, 256);
    return ((n.wrapS = n.wrapT = __ctx.gn),
        (n.magFilter = __ctx.fi),
        (n.minFilter = __ctx.Pi),
        (n.generateMipmaps = !0),
        (n.needsUpdate = !0),
        n);
}
var gT = (s, t) => `
precision highp sampler2DArray; uniform sampler2DArray uAlb, uNrm; uniform sampler2D uCtl, uNoise; uniform vec4 uT; uniform float uWetAll, uWater;
const vec3 gGain[${t.n}] = vec3[${t.n}](${t.gain.map((e) => `vec3(${e.map((i) => i.toFixed(3))})`).join(",")});
const float gSize[${t.n}] = float[${t.n}](${t.size.map((e) => e.toFixed(2)).join(",")});
const float gRough[${t.n}] = float[${t.n}](${t.rough.map((e) => e.toFixed(2)).join(",")});
vec3 sC; vec2 sN; float sR, sW, sH; // the mix so far: colour, slope, roughness, weight, height
mat2 gRot = mat2(.8, .6, -.6, .8);
void lay(int i, float w, vec2 p, float bump, float far, float nz){ // one material: two sizes, blended so that no tile repeats
  if (w < .015) return; vec2 a = p / gSize[i], b = gRot * p / (gSize[i] * 3.37) + .37; float k = clamp(.28 + .5 * far + (nz - .5) * .7, 0., .8);
  vec3 c = texture(uAlb, vec3(a, float(i))).rgb, c2 = texture(uAlb, vec3(b, float(i))).rgb; vec3 n = texture(uNrm, vec3(a, float(i))).xyz; c = mix(c, c2, k);
  if (far < .98) { vec3 n2 = texture(uNrm, vec3(b, float(i))).xyz; vec2 s2 = transpose(gRot) * vec2(n2.x - .5, .5 - n2.y); n.xy = mix(vec2(n.x - .5, .5 - n.y), s2, k); n.z = mix(n.z, n2.z, k); } else n.xy = vec2(n.x - .5, .5 - n.y);
  float hw = w * (.12 + n.z * n.z * 1.6) * smoothstep(.0, .25, w); sC += c * gGain[i] * hw; sN += n.xy * 2. * bump * hw; sR += gRough[i] * hw; sH += n.z * hw; sW += hw; }
void layRock(int i, float w, vec3 wp, vec3 N, float bump, float far){ if (w < .015) return; vec3 an = abs(N); float x = an.x / (an.x + an.z + 1e-4); vec2 p = x > .5 ? wp.zy : wp.xy; float sg = x > .5 ? sign(N.x) : sign(N.z);
  vec2 a = p / gSize[i], b = gRot * p / (gSize[i] * 4.1); vec3 c = mix(texture(uAlb, vec3(a, float(i))).rgb, texture(uAlb, vec3(b, float(i))).rgb, .4 + .3 * far); vec3 n = texture(uNrm, vec3(a, float(i))).xyz, n2 = texture(uNrm, vec3(b, float(i))).xyz; vec2 q = (mix(n.xy, n2.xy, .4) - .5) * 2.;
  float hw = w * (.12 + n.z * n.z * 1.6); sC += c * gGain[i] * hw; sN += (x > .5 ? vec2(0., q.x) : vec2(q.x, 0.)) * bump * hw; sR += gRough[i] * hw; sH += n.z * hw; sW += hw; }
vec4 ctlAt(vec3 wp){ return texture2D(uCtl, (wp.xz - uT.xy) * uT.z + uT.w); }
void natureGround(vec3 wp, vec3 N, float D, float meadow, float open, float far, vec4 nz, vec4 nf, float w){
${s
    ? `
  float rock = smoothstep(.80, .66, N.y + (nf.r - .5) * .22 + (nz.g - .5) * .16);
  float lump = clamp(smoothstep(.45, .7, nz.g) * .8 + smoothstep(9., 3., D) * .6, 0., 1.);
  lay(2, w * (1. - rock) * (1. - lump * .75), wp.xz, .55, far, nf.g); lay(1, w * (1. - rock) * lump * .75, wp.xz, .6, far, nf.b); layRock(3, w * rock, wp, N, 1.1, far);`
    : `
  float rock = smoothstep(${t.key === "bavaria" ? ".68, .48" : ".82, .66"}, N.y + (nf.r - .5) * .2)${t.key === "bavaria" ? " + smoothstep(470., 820., wp.y) * .6" : ""}, wetB = smoothstep(uWater + 1.3 + nz.g, uWater + .1, wp.y);
  float grass = clamp(smoothstep(13., 4.5, D + (nz.g - .5) * 11. + (nf.r - .5) * 6.) * (.45 + .8 * open) + meadow${t.key === "bavaria" ? " + .4" : t.key === "srilanka" ? " + .25" : ""}, 0., 1.), lit = smoothstep(.36, .62, nz.r * .55 + nf.r * .45 + (.5 - open) * .5); float a = 1. - rock; 
  lay(2, w * a * grass, wp.xz, .9, far, nf.g); lay(3, w * a * (1. - grass) * (1. - lit), wp.xz, 1., far, nf.b); lay(4, w * a * (1. - grass) * lit, wp.xz, 1., far, nf.g); layRock(5, w * rock, wp, N, 1.1, far); lay(7, w * wetB, wp.xz, .8, far, nf.b);`}
}`;
function fx(s, t, e, i) {
    const isFreshHash = typeof location !== "undefined" && new URLSearchParams(location.hash.slice(1)).has("fresh");
    const snowPro = !!t && !isFreshHash;
    if (snowPro)
        s.uSarvazOn = __ctx.Ge.uSarvazSnow || (__ctx.Ge.uSarvazSnow = { value: 1 });
    const gfx20On = !t && !isFreshHash;
    const gfx20Mode = e && e.key === "bavaria" ? 2 : e && e.key === "srilanka" ? 3 : 1;
    if (gfx20On)
        s.uGfx20On = __ctx.Ge.uBiomeGfxOn || (__ctx.Ge.uBiomeGfxOn = { value: 1 });
    let n = new __ctx.rn({ color: 16777215, roughness: 1, metalness: 0 });
    return ((n.name = i ? "road" : "land"),
        (n.envMapIntensity = 1),
        (n.onBeforeCompile = (r) => {
            (Object.assign(r.uniforms, s),
                i
                    ? (r.vertexShader = r.vertexShader
                        .replace("#include <common>", `#include <common>
attribute vec4 aRoad; attribute vec3 aKind; varying vec4 vRoad; varying vec3 vKind; varying vec3 vNw;`)
                        .replace("#include <begin_vertex>", `#include <begin_vertex>
 vRoad = aRoad; vKind = aKind; vNw = normal;`))
                    : (r.vertexShader = r.vertexShader
                        .replace("#include <common>", `#include <common>
uniform sampler2D uH; uniform vec4 uHp; varying vec3 vNw;`)
                        .replace("#include <begin_vertex>", "vec2 gw = position.xz + instanceMatrix[3].xz; ivec2 gi = clamp(ivec2(floor((gw - uHp.xy) / uHp.z + .5)), ivec2(0), ivec2(int(uHp.w) - 1)); vec3 transformed = vec3(position.x, texelFetch(uH, gi, 0).r + position.y, position.z);")
                        .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0., 1., 0.);")),
                (r.fragmentShader = r.fragmentShader
                    .replace("#include <common>", `#include <common>
${i ? "varying vec4 vRoad; varying vec3 vKind; varying vec3 vNw;" : "varying vec3 vNw;"} vec3 gN; float gRo, gAO, gWet; ${snowPro ? "uniform float uSarvazOn;" : ""}${gfx20On ? "uniform float uGfx20On;" : ""}`)
                    .replace("#include <map_pars_fragment>", "")
                    .replace("void main() {", gT(t, e) +
                    `
void main() {`)
                    .replace("#include <map_fragment>", `
        { vec3 wp = vFogW; float dist = length(wp - uCam), far = smoothstep(18., 90., dist); vec4 ct = ctlAt(wp), nz = texture2D(uNoise, wp.xz / 97.), nf = texture2D(uNoise, wp.zx / 23.); vec4 cn = canopyAt(wp);
          sC = vec3(0.); sN = vec2(0.); sR = sW = sH = 0.; gWet = 0.; float puddle = 0.; vec3 N;
          ${i
                    ? `N = normalize(vNw); float s = vRoad.x, d = vRoad.y, w = vRoad.z, ad = abs(d), e = ad - w; float tar = vKind.x, ice = vKind.y, wet = vKind.z; float en = e + (nf.g - .5) * 1.3 + (nf.a - .5) * .35;
          float on = 1. - smoothstep(-.12, .55, en); vec2 rp = vec2(d, s); float rut = exp(-pow((ad - .79) / .30, 2.));
          ${t
                        ? `
            float edge = smoothstep(-1.15, -.2, en), iceM = clamp(ice * smoothstep(.30, .62, nf.r * .55 + nz.g * .3 + .35 * rut + ice * .25), 0., 1.) * on * (1. - edge);
            lay(0, on * (1. - edge * .7) * (1. - iceM), rp, .9, far, nf.b); lay(1, on * edge * .8, wp.xz, .8, far, nf.g); lay(5, iceM, wp.xz, .35, far, nf.b); lay(4, on * (1. - edge) * smoothstep(.66, .80, nf.b * .6 + nz.b * .4 + rut * .14) * .7 * (1. - iceM), wp.xz, .7, far, nf.g);
            natureGround(wp, N, max(e, 0.), 0., cn.r, far, nz, nf, 1. - on); float pol = on * rut * (1. - iceM);`
                        : `
            float loose = clamp(smoothstep(-1.05, -.25, en) + .85 * exp(-pow(d / .42, 2.)) * smoothstep(.25, .6, nf.b + .15) + smoothstep(.62, .8, nz.b) * .6, 0., 1.) * (1. - rut * .8), tr = tar * (1. - smoothstep(-.5, -.12, en));
            lay(6, on * tr, wp.xz, .6, far, nf.b); lay(0, on * (1. - tr) * (1. - loose), wp.xz, .95, far, nf.g); lay(1, on * (1. - tr) * loose, wp.xz, 1.05, far, nf.b); lay(7, wet * .8, wp.xz, .6, far, nf.r);
            float mudv = (1. - on) * smoothstep(1.5, .4, e) * .5; lay(1, mudv, wp.xz, 1., far, nf.b); natureGround(wp, N, max(e, 0.), ct.a, cn.r, far, nz, nf, (1. - on) * (1. - mudv)); float pol = on * rut * (1. - tr) * .7;
            puddle = on * smoothstep(.55, .72, nz.b * .55 + nf.r * .3 + rut * .22 - loose * .2) * uWetAll; gWet = clamp(max(uWetAll * .85, wet * 1.2), 0., 1.);`}`
                    : "N = vec3(ct.r * 2. - 1.004, 0., ct.g * 2. - 1.004); N.y = sqrt(max(.02, 1. - dot(N.xz, N.xz))); natureGround(wp, N, ct.b * 51., ct.a, cn.r, far, nz, nf, 1.); float pol = 0.; gWet = uWetAll * .6;"}
          sC /= sW; sN /= sW; sR /= sW; sH /= sW;
          sN *= 1. - .55 * smoothstep(60., 260., dist);
          ${gfx20On && i && gfx20Mode === 1 ? `if (uGfx20On > 0.5) {
              float pmG = smoothstep(0.53, 0.69, nz.b * 0.5 + nf.g * 0.33 + rut * 0.2) * on;
              float ripG = sin(wp.x * 7.3 + uTime * 2.3) * cos(wp.z * 6.9 - uTime * 1.8);
              sR = mix(sR, 0.04, pmG * 0.96);
              sC *= mix(1.0, 0.45, pmG);
              sN = mix(sN, vec2(ripG * 0.03), pmG);
          }` : ""}${gfx20On && i && gfx20Mode === 3 ? `if (uGfx20On > 0.5) {
              float wmS = smoothstep(0.44, 0.66, nz.g * 0.56 + nf.b * 0.36) * on;
              vec2 rc = fract(wp.xz * 1.7) - 0.5;
              float rr = sin(length(rc) * 36.0 - uTime * 21.0) * exp(-length(rc) * 4.2);
              sR = mix(sR, 0.07, wmS * 0.9);
              sC *= mix(1.0, 0.70, wmS * 0.85);
              sN += vec2(rr * 0.04, -rr * 0.03) * wmS;
          }` : ""}${gfx20On && !i && gfx20Mode === 2 ? `if (uGfx20On > 0.5) {
              float rockM = smoothstep(0.80, 0.52, N.y);
              float strata = 0.5 + 0.5 * sin(wp.y * 2.7 + nz.r * 5.0 + nf.g * 2.0);
              sC *= mix(1.0, mix(0.80, 1.12, strata), rockM * 0.62);
              sN += vec2(strata - 0.5, nf.r - 0.5) * 0.28 * rockM;
              sC *= mix(vec3(1.0), vec3(0.95, 1.06, 0.91), (1.0 - rockM) * 0.7);
              vec2 fc = floor(wp.xz * 11.0);
              vec3 fh = fract(sin(vec3(dot(fc, vec2(127.1, 311.7)), dot(fc, vec2(269.5, 183.3)), dot(fc, vec2(419.2, 371.9)))) * 43758.5453);
              float patchM = smoothstep(0.45, 0.62, nz.g) * (1.0 - far) * smoothstep(0.80, 0.94, N.y);
              float fl = step(0.935, fh.x) * patchM;
              vec3 flCol = mix(vec3(0.92, 0.74, 0.06), vec3(0.95, 0.94, 0.88), step(0.5, fh.y));
              sC = mix(sC, flCol, fl * 0.88);
          }` : ""} ${t ? (snowPro && i ? "if (uSarvazOn < 0.5) { sR = mix(sR, .42, pol * .8); sC *= mix(1., .90, pol); sN *= mix(1., .55, pol); } else { sR = mix(sR, .36, pol * .85); sC *= mix(1., .92, pol); sN *= mix(1., .65, pol); float iceRut = on * exp(-pow((ad - .79) / .26, 2.)) * (.7 + .3 * nf.r) * (1. - edge); sR = mix(sR, .05, iceRut * .92); sC = mix(sC, sC * vec3(.78, .92, 1.08), iceRut * .85); float sastR = sin(dot(wp.xz, vec2(2.4, 1.3)) + nz.g * 7.); sN += vec2(.12, .08) * sastR * (1. - on) * (1. - far * .5); }" : "sR = mix(sR, .42, pol * .8); sC *= mix(1., .90, pol); sN *= mix(1., .55, pol);") : "sC *= mix(vec3(1.), vec3(.80, .79, .78), pol); sN *= mix(1., .6, pol);"}
          float mac = texture2D(uNoise, wp.xz / 310.).r * .6 + nz.g * .4; sC *= ${t ? "mix(.94, 1.05, mac)" : "mix(vec3(.74, .76, .74), vec3(1.26, 1.2, 1.14), mac)"};
          ${t ? "" : "float dk = gWet * (1. - .35 * sH); sC *= mix(1., .52, dk); sR = mix(sR, .46 + .3 * sH, gWet * .8); puddle *= smoothstep(.62, .30, sH); sR = mix(sR, .05, puddle); sC *= mix(1., .55, puddle); sN *= 1. - puddle * .97;"}
          ${snowPro && !i ? "if (uSarvazOn > 0.5) { float sas = sin(dot(wp.xz, vec2(2.1, 1.2)) + nz.b * 6.) * .6 + sin(dot(wp.xz, vec2(-1.3, 2.6)) + nf.g * 7.) * .4; sN += vec2(sas * .42, sas * .3) * (1. - far * .35); sC *= mix(vec3(.91, .95, 1.04), vec3(1.05, 1.03, 1.0), .5 + .5 * sas); }" : ""}
          gRo = sR; gAO = mix(1., .45 + .75 * sH, .55 * (1. - .6 * far)); gAO = min(gAO, 1.); gN = normalize(vec3(N.x + sN.x, N.y, N.z + sN.y)); diffuseColor.rgb = sC; }`)
                    .replace("#include <roughnessmap_fragment>", "float roughnessFactor = gRo;")
                    .replace("#include <normal_fragment_begin>", "float faceDirection = 1.; vec3 normal = normalize((viewMatrix * vec4(gN, 0.)).xyz); vec3 nonPerturbedNormal = normal;")
                    .replace("#include <normal_fragment_maps>", "")
                    .replace("#include <aomap_fragment>", `reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO;
#include <aomap_fragment>`)
                    .replace("#include <opaque_fragment>", t
                    ? `{ // snow crystals that catch the sun, and light that comes back out of the snow
          vec3 wp = vFogW, V = normalize(uCam - wp); float dist = length(uCam - wp); vec2 c = floor(wp.xz * 55.); vec3 h = fract(sin(vec3(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3)), dot(c, vec2(419.2, 371.9)))) * 43758.5453); vec3 fn = normalize(vec3(h.x - .5, .55 + h.z * .5, h.y - .5)); float gl = pow(max(dot(fn, normalize(V + uSunDir)), 0.), 420.) * smoothstep(34., 6., dist) * step(.5, h.z);
          outgoingLight += reflectedLight.directDiffuse * gl * 16.; ${snowPro ? "if (uSarvazOn > 0.5) { float fwdS = pow(max(dot(-V, uSunDir), 0.), 4.); outgoingLight += sC * (vec3(.30, .44, .72) * .03 + vec3(1., .92, .8) * fwdS * .14); }" : ""} }
#include <opaque_fragment>`
                    : "#include <opaque_fragment>")));
        }),
        (n.customProgramCacheKey = () => "ground" + t + i + (e.key ? "-" + e.key : "") + (snowPro ? "-sar2" : "") + (gfx20On ? "-g20m" + gfx20Mode : "")),
        dn(n));
}
var Zs = 64;
function vT(s, t) {
    let e = Zs / s, i = e + 3, n = new Float32Array(i * i * 3), r = [];
    for (let a = 0; a < i; a++)
        for (let l = 0; l < i; l++) {
            let h = __ctx.$e(l - 1, 0, e), c = __ctx.$e(a - 1, 0, e), f = (a * i + l) * 3;
            if (((n[f] = h * s * t),
                (n[f + 1] =
                    l === 0 || a === 0 || l === i - 1 || a === i - 1 ? -1.2 * s : 0),
                (n[f + 2] = c * s * t),
                l && a)) {
                let u = a * i + l;
                (l + a) & 1
                    ? r.push(u, u - i, u - 1, u - 1, u - i, u - i - 1)
                    : r.push(u, u - i, u - i - 1, u, u - i - 1, u - 1);
            }
        }
    let o = new __ctx.Ci();
    return (o.setAttribute("position", new __ctx.qe(n, 3)),
        o.setAttribute("normal", new __ctx.qe(new Float32Array(n.length), 3)),
        o.setIndex(r),
        o);
}
async function ux({ scene: s, stage: t, assets: e, renderer: i, quality: n, condition: r, tick: o, }) {
    let a = t.id === "snow", l = pT[t.id], h = t.terrain, c = h.N, f = h.gs, u = [], p = n.name === "low", [g, m] = await Promise.all([
        hx(e, l.tex || t.id, "a", l.n, i, p),
        hx(e, l.tex || t.id, "n", l.n, i, p),
    ]);
    (u.push(g, m), await o(0.18, "Ground"));
    let d = new Uint8Array(c * c * 4), v = h.H, x = (t.trees ? t.trees.clear : []).filter((Y) => Y[2] > 28);
    for (let Y = 0; Y < c; Y++)
        for (let j = 0; j < c; j++) {
            let Z = Y * c + j, $ = v[Y * c + Math.min(c - 1, j + 1)] - v[Y * c + Math.max(0, j - 1)], Q = v[Math.min(c - 1, Y + 1) * c + j] - v[Math.max(0, Y - 1) * c + j], J = -$ / (2 * f), lt = -Q / (2 * f), et = 1 / Math.sqrt(1 + J * J + lt * lt);
            ((d[Z * 4] = (J * et * 0.5 + 0.5) * 254 + 0.5),
                (d[Z * 4 + 1] = (lt * et * 0.5 + 0.5) * 254 + 0.5),
                (d[Z * 4 + 2] =
                    h.I[Z] < 0 ? 255 : __ctx.$e((h.D[Z] - t.hw[h.I[Z]]) * 5, 0, 255)));
        }
    for (let Y of x) {
        let j = Math.max(0, Math.floor((Y[0] - Y[2] - 8 - h.x0) / f)), Z = Math.min(c - 1, Math.ceil((Y[0] + Y[2] + 8 - h.x0) / f)), $ = Math.max(0, Math.floor((Y[1] - Y[2] - 8 - h.z0) / f)), Q = Math.min(c - 1, Math.ceil((Y[1] + Y[2] + 8 - h.z0) / f));
        for (let J = $; J <= Q; J++)
            for (let lt = j; lt <= Z; lt++) {
                let et = Math.hypot(h.x0 + lt * f - Y[0], h.z0 + J * f - Y[1]), B = (J * c + lt) * 4 + 3;
                d[B] = Math.max(d[B], 255 * (1 - __ctx.Gi(Y[2] - 6, Y[2] + 6, et)));
            }
    }
    let b = new __ctx.Wi(d, c, c);
    ((b.magFilter = __ctx.fi),
        (b.minFilter = __ctx.Pi),
        (b.generateMipmaps = !0),
        (b.anisotropy = 4),
        (b.needsUpdate = !0));
    let y = mT();
    u.push(b, y);
    let w = {
        uAlb: { value: g },
        uNrm: { value: m },
        uCtl: { value: b },
        uNoise: { value: y },
        uT: { value: new __ctx.We(h.x0, h.z0, 1 / (c * f), 0.5 / c) },
        uWetAll: { value: r === "mist" ? 0.8 : 0 },
        uWater: { value: t.id === "srilanka" ? 4.4 : t.water },
    };
    await o(0.24, "Ground");
    let S = Math.floor((c - 1) / Zs) + 1, M = [], _ = [1, 2, 4, 8], T = [];
    for (let Y = 0; Y < S; Y++)
        for (let j = 0; j < S; j++) {
            let Z = 1e9, $ = -1e9;
            for (let et = Y * Zs; et <= Math.min(c - 1, (Y + 1) * Zs); et += 2)
                for (let B = j * Zs; B <= Math.min(c - 1, (j + 1) * Zs); B += 2) {
                    let xt = h.HR[et * c + B];
                    (xt < Z && (Z = xt), xt > $ && ($ = xt));
                }
            let Q = h.x0 + j * Zs * f, J = h.z0 + Y * Zs * f, lt = Zs * f;
            j * Zs >= c - 1 ||
                Y * Zs >= c - 1 ||
                M.push({
                    x: Q,
                    z: J,
                    box: new __ctx.wn(new __ctx._t(Q, Z - 8, J), new __ctx._t(Q + lt, $ + 1, J + lt)),
                });
        }
    _.forEach((Y, j) => {
        let Z = h.HR;
        if (j) {
            Z = Float32Array.from(h.HR);
            for (let et = 0; et < c * c; et++)
                h.I[et] >= 0 &&
                    h.D[et] - t.hw[h.I[et]] < 2.6 + Y * f * 0.75 &&
                    (Z[et] = Math.min(Z[et], t.y[h.I[et]] - 0.55 - 0.5 * Y));
        }
        let $ = new __ctx.Wi(Z, c, c, __ctx.Mo, __ctx._n);
        $.needsUpdate = !0;
        let Q = fx({ ...w, uH: { value: $ }, uHp: { value: new __ctx.We(h.x0, h.z0, f, c) } }, a, l, !1), J = vT(Y, f), lt = new __ctx.Zn(J, Q, M.length);
        ((lt.frustumCulled = !1),
            (lt.receiveShadow = !0),
            (lt.count = 0),
            (lt.name = "land" + Y),
            (lt.renderOrder = 6),
            lt.instanceMatrix.setUsage(__ctx.Si),
            s.add(lt),
            T.push(lt),
            u.push($, Q, J, lt));
    });
    let E = new __ctx.Zn(T[2].geometry, T[2].material, 40);
    ((E.frustumCulled = !1),
        (E.count = 0),
        E.layers.set(1),
        (E.receiveShadow = !0),
        (E.name = "land in mirrors"),
        s.add(E),
        u.push(E),
        await o(0.3, "Road"));
    let k = fx(w, a, l, !0);
    u.push(k);
    let z = [0, 0.26, 0.52, 0.66, 0.79, 0.92, 1.06, 1.32, 1.7, 2.15], D = [-0.6, -0.35, -0.1, 0.15, 0.45, 0.8, 1.2, 1.7, 2.5, 3.6, 5.2], R = [0, 0.79, 1.6], I = [-0.4, 0.15, 0.8, 1.7, 3.2, 5.2], C = (Y, j, Z) => [
        ...Y.map(($) => Math.min($, Z - 0.8)),
        ...j.map(($) => Z + $),
    ], A = 96, L = [], O = t.n, N = (Y, j, Z, $, Q) => {
        let J = $.length + Q.length, lt = J * 2 - 1, et = Math.floor((j - Y) / Z) + 1, B = new Float32Array(et * lt * 3), xt = new Float32Array(et * lt * 4), yt = new Uint8Array(et * lt * 3), it = new Uint32Array((et - 1) * (lt - 1) * 6);
        for (let It = 0; It < et; It++) {
            let G = Math.min(O - 1, Y + It * Z), P = C($, Q, t.hw[G]);
            for (let F = 0; F < lt; F++) {
                let X = F - J + 1, tt = X < 0 ? -P[-X] : P[X], ot = t.x[G] - t.tz[G] * tt, wt = t.z[G] + t.tx[G] * tt, Bt = It * lt + F, kt = t.H2(G, tt, ot, wt) - (Math.abs(X) === J - 1 ? 0.3 : 0);
                ((B[Bt * 3] = ot),
                    (B[Bt * 3 + 1] = kt),
                    (B[Bt * 3 + 2] = wt),
                    (xt[Bt * 4] = G),
                    (xt[Bt * 4 + 1] = tt),
                    (xt[Bt * 4 + 2] = t.hw[G]),
                    (yt[Bt * 3] = t.tar[G] * 255),
                    (yt[Bt * 3 + 1] = t.ice[G] * 255),
                    (yt[Bt * 3 + 2] = t.wet[G] * 255));
            }
        }
        let at = 0;
        for (let It = 1; It < et; It++)
            for (let G = 1; G < lt; G++) {
                let P = It * lt + G;
                ((it[at++] = P),
                    (it[at++] = P - 1),
                    (it[at++] = P - lt),
                    (it[at++] = P - 1),
                    (it[at++] = P - lt - 1),
                    (it[at++] = P - lt));
            }
        let dt = new __ctx.Ci();
        (dt.setAttribute("position", new __ctx.qe(B, 3)),
            dt.setAttribute("aRoad", new __ctx.qe(xt, 4)),
            dt.setAttribute("aKind", new __ctx.qe(yt, 3, !0)),
            dt.setIndex(new __ctx.qe(it, 1)));
        let ft = new Float32Array(et * lt * 3);
        for (let It = 0; It < et; It++)
            for (let G = 0; G < lt; G++) {
                let P = Math.min(O - 1, Y + It * Z), F = It * lt + G, X = Math.max(1, G - 1), tt = Math.min(lt - 2, G + 1), ot = (It * lt + X) * 3, wt = (It * lt + tt) * 3, Bt = xt[F * 4 + 1], kt = Math.hypot(B[wt] - B[ot], B[wt + 2] - B[ot + 2]) || 1, Nt = (B[wt + 1] - B[ot + 1]) / kt, mt = Math.max(0.35, 1 - t.k[P] * Bt), Mt = B[F * 3], gt = B[F * 3 + 2], Yt = G === 0 || G === lt - 1
                    ? 0
                    : (t.H2(P + 0.7 / mt, Bt, Mt + t.tx[P] * 0.7, gt + t.tz[P] * 0.7) -
                        t.H2(P - 0.7 / mt, Bt, Mt - t.tx[P] * 0.7, gt - t.tz[P] * 0.7)) /
                        1.4, Xt = Yt * t.tx[P] - Nt * t.tz[P], Ht = Yt * t.tz[P] + Nt * t.tx[P], At = 1 / Math.sqrt(1 + Xt * Xt + Ht * Ht);
                ((ft[F * 3] = -Xt * At),
                    (ft[F * 3 + 1] = At),
                    (ft[F * 3 + 2] = -Ht * At));
            }
        (dt.setAttribute("normal", new __ctx.qe(ft, 3)),
            dt.computeBoundingSphere(),
            u.push(dt));
        let Vt = new __ctx.Xe(dt, k);
        return ((Vt.receiveShadow = !0),
            (Vt.renderOrder = 2),
            (Vt.name = "road"),
            (Vt.matrixAutoUpdate = !1),
            Vt.layers.enable(1),
            s.add(Vt),
            Vt);
    };
    for (let Y = 0; Y < O - 1; Y += A) {
        let j = Math.min(O - 1, Y + A);
        (L.push([
            N(Y, j, 1, z, D),
            N(Y, Y + Math.ceil((j - Y) / 4) * 4, 4, R, I),
        ]),
            L.length % 24 === 0 && (await o(0.3 + (0.14 * Y) / O, "Road")));
    }
    let H = xT(y, a);
    if ((u.push(H), t.water > -900 && t.id !== "srilanka")) {
        let Y = [], j = [], $ = t.water;
        for (let Q = -t.size / 2; Q < t.size / 2; Q += 40)
            for (let J = -t.size / 2; J < t.size / 2; J += 40) {
                let lt = !1;
                for (let B = 0; B <= 40 && !lt; B += 8)
                    for (let xt = 0; xt <= 40; xt += 8)
                        if (t.terr(J + xt, Q + B) < $ + 0.1) {
                            lt = !0;
                            break;
                        }
                if (!lt)
                    continue;
                let et = Y.length / 4;
                (Y.push(J, $, Q, 1, J + 40, $, Q, 1, J, $, Q + 40, 1, J + 40, $, Q + 40, 1),
                    j.push(et, et + 2, et + 1, et + 1, et + 2, et + 3));
            }
        j.length && q(Y, j);
    }
    for (let Y of t.feats)
        if (Y.t === "water") {
            let j = [], Z = [], $ = Y.i, Q = t.y[$] + 0.1, J = [
                -9, -7, -5.5, -4.5, -3.8, -3.2, -2.4, -1.4, -0.5, 0.5, 1.4, 2.4,
                3.2, 3.8, 4.5, 5.5, 7, 9,
            ];
            for (let lt = -20; lt <= 20; lt++)
                J.forEach((et, B) => {
                    let xt = $ + lt, yt = t.x[xt] - t.tz[xt] * et, it = t.z[xt] + t.tx[xt] * et;
                    if ((j.push(yt, Q, it, Q - t.H2(xt, et, yt, it)), lt > -20 && B)) {
                        let at = j.length / 4 - 1, dt = J.length;
                        Z.push(at, at - 1, at - dt, at - 1, at - dt - 1, at - dt);
                    }
                });
            q(j, Z);
        }
    function q(Y, j) {
        let Z = new __ctx.Ci(), $ = new __ctx.xo(new Float32Array(Y), 4);
        (Z.setAttribute("position", new __ctx.Wr($, 3, 0)),
            Z.setAttribute("aDepth", new __ctx.Wr($, 1, 3)),
            Z.setIndex(j));
        let Q = new __ctx.Xe(Z, H);
        ((Q.name = "water"), (Q.renderOrder = 60), s.add(Q), u.push(Z));
    }
    {
        let segs = t.id === "bavaria" ? 576 : 288, rings = t.id === "bavaria" ? 96 : 44, Z = new Float32Array(segs * rings * 3), Q = [], J = t.size / 2;
        for (let yt = 0; yt < rings; yt++)
            for (let it = 0; it < segs; it++) {
                let at = (it / segs) * Math.PI * 2, dt = Math.cos(at), ft = Math.sin(at), Vt = (J - 6) / Math.max(Math.abs(dt), Math.abs(ft)), It = yt / (rings - 1), G = Vt + (a ? 11e3 : t.id === "bavaria" ? 12e3 : 5200) * It ** (t.id === "bavaria" ? 1.12 : 2.1), P = dt * G, F = ft * G, X = t.natural(P, F), tt = G - Vt;
                if (a) {
                    let wt = __ctx.Xu(P * 33e-5 + 2.3, F * 33e-5 + 7.7, 6);
                    ((X +=
                        __ctx.Gi(0, 1800, tt) * (wt * 1500 - 330) + __ctx.Gi(400, 5e3, tt) * 240),
                        yt === 0 && (X -= 3));
                }
                else if (t.id === "bavaria") {
                    let rg1 = 1 - Math.abs(2 * __ctx.Xu(P * 0.00052 + 5.4, F * 0.00052 + 2.7, 5) - 1), rg2 = 1 - Math.abs(2 * __ctx.Xu(P * 0.0013 + 1.9, F * 0.0013 + 8.1, 4) - 1), rg = 0.68 * rg1 + 0.32 * rg2, sm = rg * rg * (3 - 2 * rg);
                    X += __ctx.Gi(2200, 4800, tt) * (sm * 1480 + 220 + __ctx.Xu(P * 0.0032, F * 0.0032, 3) * 60) + __ctx.Gi(4800, 10500, tt) * 180;
                    if (yt === 0)
                        X -= 2;
                }
                else if (t.id === "srilanka")
                    (yt === 0 && (X -= 2));
                else
                    X +=
                        (yt === 0
                            ? -2
                            : 11 +
                                5 * __ctx.an(P * 0.021, F * 0.021) +
                                3 * __ctx.an(P * 0.06, F * 0.06)) +
                            __ctx.Gi(600, 4e3, tt) * 46 * (0.6 + __ctx.an(P * 0.0011, F * 0.0011));
                let ot = (yt * segs + it) * 3;
                if (((Z[ot] = P), (Z[ot + 1] = X), (Z[ot + 2] = F), yt)) {
                    let wt = (it + 1) % segs, Bt = (yt - 1) * segs + it, kt = (yt - 1) * segs + wt, Nt = yt * segs + it, mt = yt * segs + wt;
                    Q.push(Bt, kt, Nt, kt, mt, Nt);
                }
            }
        let lt = new __ctx.Ci();
        if ((lt.setAttribute("position", new __ctx.qe(Z, 3)),
            lt.setIndex(Q),
            lt.computeVertexNormals(),
            lt.attributes.normal.getY(segs * 5) < 0)) {
            let yt = lt.index;
            for (let it = 0; it < yt.count; it += 3) {
                let at = yt.getX(it);
                (yt.setX(it, yt.getX(it + 1)), yt.setX(it + 1, at));
            }
            lt.computeVertexNormals();
        }
        let farKind = a ? "snow" : t.id === "bavaria" ? "bavaria" : t.id === "srilanka" ? "srilanka" : "forest";
        let farGlsl = farKind === "snow"
            ? "float rk = smoothstep(.80, .58, normalize(vNo).y + (b.g - .5) * .28 + (c.b - .5) * .3), tr = smoothstep(.42, .60, a.g * .6 + b.b * .4) * smoothstep(330., 190., wp.y + (a.r - .5) * 130.) * (1. - rk); vec3 col = mix(vec3(.80, .84, .90), vec3(.135, .13, .14) * (.6 + c.g), rk); col = mix(col, vec3(.075, .095, .085) * (.7 + b.a), tr * .85);"
            : farKind === "bavaria"
                ? "float ny = normalize(vNo).y, treeline = smoothstep(480., 660., wp.y + (b.g - .5) * 120.), rk = max(treeline, smoothstep(.86, .62, ny + (b.g - .5) * .3 + (c.b - .5) * .2)), sn = smoothstep(1280., 1820., wp.y + (a.r - .5) * 300. + (c.r - .5) * 210.) * smoothstep(.38, .74, ny + (b.g - .5) * .32); vec3 col = mix(vec3(.05, .11, .03), vec3(.13, .22, .055), clamp(a.g * .8 + b.b * .4, 0., 1.)); col = mix(col, vec3(.21, .22, .25) * (.55 + 1.0 * c.g), rk); col = mix(col, vec3(.88, .91, .97), clamp(sn, 0., 1.));"
                : farKind === "srilanka"
                    ? "float ny = normalize(vNo).y; vec3 col = mix(vec3(.028, .085, .022), vec3(.08, .16, .04), clamp(b.b * .6 + a.g * .5, 0., 1.)) * (.7 + .6 * c.a); col = mix(col, vec3(.42, .35, .2), smoothstep(2.2, .3, wp.y) * smoothstep(-1., .2, wp.y)); col *= mix(1., .75, smoothstep(.8, .4, ny));"
                    : "vec3 col = mix(vec3(.030, .042, .018), vec3(.085, .10, .035), clamp(b.b * .7 + (a.g - .5) * .9, 0., 1.)) * (.55 + .8 * b.a);";
        let B = new __ctx.rn({ color: 16777215, roughness: 1 });
        ((B.name = "far"),
            (B.onBeforeCompile = (yt) => {
                ((yt.uniforms.uNoise = { value: y }),
                    (yt.vertexShader = yt.vertexShader
                        .replace("#include <common>", `#include <common>
varying vec3 vNo;`)
                        .replace("#include <begin_vertex>", `#include <begin_vertex>
vNo = normal;`)),
                    (yt.fragmentShader = yt.fragmentShader
                        .replace("#include <common>", `#include <common>
uniform sampler2D uNoise; varying vec3 vNo;`)
                        .replace("#include <map_fragment>", `{ vec3 wp = vFogW; vec4 a = texture2D(uNoise, wp.xz / 900.), b = texture2D(uNoise, wp.xz / 210.), c = texture2D(uNoise, vec2(wp.x + wp.z, wp.y * 2.) / 330.);
      ${farGlsl} diffuseColor.rgb = col; }`)));
            }),
            (B.customProgramCacheKey = () => "far-" + farKind),
            dn(B));
        let xt = new __ctx.Xe(lt, B);
        ((xt.frustumCulled = !1),
            (xt.renderOrder = 9),
            (xt.name = "far"),
            s.add(xt),
            u.push(lt, B));
    }
    let K = new __ctx.Pe(), W = new __ctx._t();
    return {
        uniforms: w,
        noise: y,
        mirrors(Y) {
            E.count = 0;
            for (let j of M)
                E.count < 40 &&
                    j.box.distanceToPoint(Y) < 260 &&
                    E.setMatrixAt(E.count++, K.makeTranslation(j.x, 0, j.z));
            E.instanceMatrix.needsUpdate = !0;
        },
        update(Y, j, Z) {
            for (let Q of T)
                Q.count = 0;
            let $ = Y.position;
            for (let Q of M) {
                if (!j.intersectsBox(Q.box))
                    continue;
                let J = Q.box.distanceToPoint($) * Z, lt = J < 200 ? 0 : J < 430 ? 1 : J < 900 ? 2 : 3, et = T[lt];
                et.setMatrixAt(et.count++, K.makeTranslation(Q.x, 0, Q.z));
            }
            for (let Q of T)
                ((Q.instanceMatrix.needsUpdate = !0), (Q.visible = Q.count > 0));
            for (let [Q, J] of L) {
                let lt = Q.geometry.boundingSphere, et = Math.max(0, W.copy(lt.center).distanceTo($) - lt.radius) * Z, B = et < 2600;
                ((Q.visible = B && et < 130), (J.visible = B && !Q.visible));
            }
            H.uniforms.uTime.value = __ctx.Ge.uTime.value;
        },
        dispose() {
            for (let Y of u)
                Y.dispose();
        },
    };
}
function xT(s, t) {
    let e = new __ctx.Xi({
        fog: !0,
        transparent: !0,
        depthWrite: !1,
        uniforms: {
            ...__ctx.su.clone(__ctx.ze.fog),
            uNoise: { value: s },
            uTime: { value: 0 },
            uSunC: { value: new __ctx.Ae(1, 1, 1) },
        },
        vertexShader: `#include <fog_pars_vertex>
attribute float aDepth; varying float vDep; void main(){ vDep = aDepth; vec4 mvPosition = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
        fragmentShader: `#include <common>
#include <fog_pars_fragment>
      uniform sampler2D uNoise; uniform vec3 uSunC; varying float vDep;
      void main(){ vec3 wp = vFogW, V = normalize(uCam - wp); float dist = length(uCam - wp), fl = 1. / (1. + dist * .012); vec2 q = wp.xz; vec4 a = texture2D(uNoise, q / 7. + uTime * vec2(.021, .013)), b = texture2D(uNoise, q.yx / 2.3 - uTime * vec2(.05, .031)), c = texture2D(uNoise, q / 61. + uTime * .004);
        vec2 s = (vec2(a.b, b.g) - .5) * .20 + (vec2(b.r, a.a) - .5) * .12; s *= fl * (.25 + c.r); vec3 N = normalize(vec3(s.x, 1., s.y)), R = reflect(-V, N); R.y = abs(R.y); float F = .02 + .98 * pow(1. - max(dot(N, V), 0.), 5.);
        vec4 cn = canopyAt(wp); float line = .10 + .10 * (texture2D(uNoise, vec2(atan(R.z, R.x) * 1.9, .3)).b); float tree = smoothstep(line + .05, line - .05, R.y); vec3 sky = skyTex(R, 1.5); vec3 refl = mix(sky, vec3(.012, .017, .008) * dot(skyTex(vec3(0., 1., 0.), 5.), vec3(.6)) + fogIn(R) * .10, tree * .85);
        float dep = min(vDep, max(uMap.z, vDep)); float al = smoothstep(.0, .10, vDep); vec3 deep = vec3(.020, .021, .012) * dot(skyTex(vec3(0., 1., 0.), 5.), vec3(.5)) * cn.r * 3.; float sp = pow(max(dot(N, normalize(V + uSunDir)), 0.), 900.) * cn.g; 
        vec3 col = mix(deep, refl, F) + uSunC * sp * 60. * F; float op = mix(.62 * smoothstep(0., .5, vDep) + .1, 1., max(F, smoothstep(.4, 1., vDep))); gl_FragColor = vec4(applyFog(col, wp), al * op); }`,
    });
    return ((e.name = "water"), dn(e));
}
var bs = {
    uLodA: { value: new __ctx.We(38, 95, 1, 0) },
    uCamP: { value: new __ctx._t() },
    uCentre: { value: new __ctx.We() },
    uCentre2: { value: new __ctx.We() },
    uPush: { value: new __ctx.We(0, 0, 0, 0) },
}, ph = {
    uTime: __ctx.Ge.uTime,
    uWind: { value: new __ctx._t(1, 0, 0.4) },
    uGust: { value: 0.35 },
}, yT = `
  { float dO = distance(uCamP.xz, wpos0.xz) * uLodA.z; FADE
    vTint = fract(sin(dot(wpos0.xz, vec2(12.9898, 78.233))) * 43758.5453); }
`, bT = {
    lod0: "vFade = 1. - smoothstep(uLodA.x - 3. * uLodA.z, uLodA.x + uLodA.z, dO);",
    lod1: "vFade = dO < .5 * (uLodA.x + uLodA.y) ? -smoothstep(uLodA.x - 3. * uLodA.z, uLodA.x + uLodA.z, dO) : 1. - smoothstep(uLodA.y - 8. * uLodA.z, uLodA.y, dO);",
    none: "vFade = 1.;",
}, wT = "{ float dz = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (vFade < .999 && (vFade >= 0. ? dz > vFade : dz < 1. + vFade - .0)) discard; }", MT = `vFade = 1.; float rk = fract(sin(dot(wpos0.xz, vec2(39.3468, 11.135))) * 24634.6345); float ds = min(distance(uCentre.xyz, wpos0.xyz) / uCentre.w, distance(uCentre2.xyz, wpos0.xyz) / uCentre2.w); float lim = 1.02 - smoothstep(.35, 1., ds); float gk = smoothstep(0., .14, lim - rk * .98); transformed *= gk;
    { vec2 q = wpos0.xz - uPush.xz; float l = length(q); float p = smoothstep(1.7, .7, l) * step(abs(uPush.y - wpos0.y), 1.5); transformed.y *= 1. - .8 * p; transformed.xz += q / max(l, .01) * p * .25 * color.g; }`, ST = `
  vec4 wpos0 = modelMatrix *
  #ifdef USE_INSTANCING
    instanceMatrix *
  #endif
  vec4(0.,0.,0.,1.);
  float ph = dot(wpos0.xz, vec2(.13,.17)); float w = color.g;
  float sway = sin(uTime*.9+ph)*.6 + sin(uTime*2.1+ph*2.3)*.3;
  float flut = sin(uTime*5.3 + color.b*31. + ph*7.) * .06;
  transformed.xz += uWind.xz * uGust * (w*w*(1.+sway) + w*flut);
`;
function sd(s, t, { trans: e = 0.55, tint: i = 0.16, windOn: n = !0, sharpen: r = !0, cut: o = 0.4, bias: a = -0.5, soft: l = 1, crisp: h = /spruce|pine|birch/.test(s.name) ? 1 : 0.3, band: c = 3, aoDir: f = 0.8, aoInd: u = 0.3, fade: p = "none", plant: g = !1, } = {}) {
    if (((s = s.clone()), (s.vertexColors = !0), (s.metalness = 0), t === "leaf")) {
        let m = new __ctx.Mn();
        (__ctx.rn.prototype.copy.call(m, s),
            (m.defines = { STANDARD: "", PHYSICAL: "", FAST_SHADOW: 1 }),
            (m.specularIntensity = 0.2),
            (m.roughness = 1),
            (m.name = s.name),
            (s = m));
    }
    return (t === "leaf" &&
        ((s.alphaTest = o), (s.transparent = !1), (s.alphaToCoverage = r)),
        (s.onBeforeCompile = (m) => {
            (Object.assign(m.uniforms, ph, bs),
                (m.vertexShader = m.vertexShader
                    .replace("#include <common>", `#include <common>
uniform float uTime; uniform vec3 uWind; uniform float uGust; uniform vec4 uLodA, uCentre, uCentre2, uPush; uniform vec3 uCamP; varying float vFade; varying float vTint;`)
                    .replace("#include <begin_vertex>", `#include <begin_vertex>
` +
                    ST.replace("transformed.xz +=", n ? "transformed.xz +=" : "vec2 unusedW =") +
                    yT.replace("FADE", g ? MT : bT[p]))));
            let d = m.fragmentShader
                .replace("#include <common>", `#include <common>
varying float vFade; varying float vTint;`)
                .replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
` + wT);
            ((d = d.replace("#include <color_fragment>", t === "leaf"
                ? `float vAO = vColor.r; diffuseColor.rgb *= (1. + (vColor.b-.5)*vec3(${(i * 1.6).toFixed(3)},${i.toFixed(3)},${(i * 0.4).toFixed(3)})) * mix(vec3(.82,.88,.86), vec3(1.2,1.1,.96), vTint);`
                : "float vAO = vColor.r;")),
                t === "leaf"
                    ? (d = d
                        .replace("#include <map_fragment>", __ctx.Ke.map_fragment.replace("texture2D( map, vMapUv )", `texture2D( map, vMapUv, ${a.toFixed(2)} )`) +
                        `
        { vec2 ts = vec2(textureSize(map,0)); vec2 dx=dFdx(vMapUv*ts), dy=dFdy(vMapUv*ts); lMip=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))+(${a.toFixed(2)})); 
          // local contrast: minification averages needles and gaps into one flat sheet; compare with a blurrier mip and push both apart again
          { vec4 lo = texture2D(map, vMapUv, ${(a + c).toFixed(2)}); float g = smoothstep(.2,1.6,lMip+${(-a).toFixed(2)}) * ${h.toFixed(2)}; const vec3 lw = vec3(.3,.5,.2);
            diffuseColor.a = clamp(diffuseColor.a + (diffuseColor.a-lo.a)*1.5*g, 0., 1.); diffuseColor.rgb *= pow(clamp((dot(sampledDiffuseColor.rgb,lw)+.004)/(dot(lo.rgb,lw)+.004), .45, 2.2), 1.3*g); }
          diffuseColor.a *= 1.+lMip*.06;
          vec3 gN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); diffuseColor.a *= smoothstep(.04,.22,abs(dot(gN, normalize(vViewPosition)))); }`)
                        .replace("#include <alphatest_fragment>", r
                        ? `{ float ra = diffuseColor.a, sa = clamp((ra-${o.toFixed(2)})/max(fwidth(ra),.0001)+.5,0.,1.); // near: crisp edge; far (blurred mips): keep the partial coverage so that sprays stay see-through instead of turning into solid shapes
          diffuseColor.a = mix(sa, smoothstep(.08,.92,ra), smoothstep(.6,2.2,lMip)*${l.toFixed(2)}); if(diffuseColor.a<=.03) discard; }`
                        : `if(diffuseColor.a<${o.toFixed(2)}) discard;`)
                        .replace("#include <normal_fragment_begin>", `float faceDirection = 1.0; vec3 normal = normalize(vNormal);
#ifdef USE_NORMALMAP_TANGENTSPACE
 mat3 tbn = getTangentFrame(-vViewPosition, normal, vNormalMapUv);
#endif
 vec3 nonPerturbedNormal = normal;`)
                        .replace("#include <lights_physical_pars_fragment>", __ctx.Ke.lights_physical_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;", `vec3 irradiance = dotNL * directLight.color * uAOd;
          { float b = saturate(-dot(geometryNormal, directLight.direction)*.55+.45); float vs = pow(saturate(dot(-geometryViewDir, directLight.direction)), 4.); reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(material.diffuseColor) * mix(vec3(1.1,1.15,.55), vec3(.42,.46,.52), smoothstep(.22,.45,material.diffuseColor.b)) * (b*.45 + vs*1.4) * ${e.toFixed(2)} * uAOd; }`))
                        .replace("#include <common>", `#include <common>
float uAOd = 1.; float lMip = 0.;`)
                        .replace("#include <lights_fragment_begin>", `uAOd = mix(${f.toFixed(2)},1.,vAO);
#include <lights_fragment_begin>`))
                    : (d = d.replace("float vAO = vColor.r;", "float vAO = vColor.r; { float sm = smoothstep(.34,.60, vColor.b*.9 + (dot(diffuseColor.rgb,vec3(.33))-.12)*.6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80,.84,.90), sm*step(.02,vColor.b)); }")),
                (d = d.replace("#include <aomap_fragment>", `#include <aomap_fragment>
reflectedLight.indirectDiffuse *= ${t === "leaf" ? `mix(${u.toFixed(2)},1.,vAO)` : "vAO"}; reflectedLight.indirectSpecular *= vAO*vAO;`)),
                (m.fragmentShader = d));
        }),
        (s.customProgramCacheKey = () => t +
            e +
            i +
            n +
            r +
            o +
            a +
            "_" +
            l +
            "_" +
            h +
            "_" +
            c +
            "_" +
            f +
            "_" +
            u +
            p +
            g),
        dn(s));
}
function mh(s, t, e, { trans: i = 0.5, blend: n = !0, near: r = "smoothstep(uLodA.y - 8. * uLodA.z, uLodA.y, dO)", lift: o = 1, } = {}) {
    let a = e.blocks || 1, l = new __ctx.rn({
        map: s,
        normalMap: t,
        roughness: 0.85,
        alphaTest: 0.4,
        side: __ctx.ps,
        alphaToCoverage: !0,
    });
    return ((l.defines.FAST_SHADOW = 1),
        (l.onBeforeCompile = (h) => {
            (Object.assign(h.uniforms, bs),
                (h.vertexShader = h.vertexShader
                    .replace("#include <common>", `#include <common>
      attribute vec4 aImp; attribute vec4 aPos; uniform vec4 uLodA; uniform vec3 uCamP; varying float vFade; varying float vTint;
      varying vec2 vC; varying float vF; varying vec3 vR; varying vec3 vU; varying vec3 vFw;`)
                    .replace("#include <begin_vertex>", `
      vec3 org = (modelMatrix * vec4(aPos.xyz, 1.)).xyz; vec3 tc = cameraPosition - org; vec3 fw = normalize(vec3(tc.x,0.,tc.z)); vec3 rt = vec3(fw.z,0.,-fw.x);
      float sc = aPos.w; { float dO = distance(uCamP.xz, org.xz) * uLodA.z; vFade = ${r}; vTint = fract(sin(dot(org.xz, vec2(12.9898, 78.233))) * 43758.5453); if (vFade <= 0.) sc = 0.; }
      vec3 transformed = rt*position.x*aImp.z*sc + vec3(0.,1.,0.)*position.y*aImp.w*sc + fw*aImp.z*sc*.0;
      float az = (atan(fw.x,fw.z) - aImp.y) / 6.2831853 * ${e.cols}.0; az = mod(az + ${e.cols}.0*4., ${e.cols}.0);
      vC = vec2(position.x+.5, position.y); vF = az; vR = (viewMatrix*vec4(rt,0.)).xyz; vU=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; vFw=(viewMatrix*vec4(fw,0.)).xyz; vRow = aImp.x;`)
                    .replace("#include <common>", `#include <common>
varying float vRow;`)
                    .replace("#include <project_vertex>", "vec4 mvPosition = viewMatrix * vec4(org + transformed, 1.); gl_Position = projectionMatrix * mvPosition;")
                    .replace("#include <worldpos_vertex>", "vec4 worldPosition = vec4(org + transformed, 1.);")),
                (h.fragmentShader = h.fragmentShader
                    .replace("#include <common>", `#include <common>
      varying vec2 vC; varying float vF; varying float vRow; varying vec3 vR; varying vec3 vU; varying vec3 vFw; float iAO; varying float vFade; varying float vTint;
      vec2 cuv(float c){ float v=floor(vRow+.5), row=floor(v/${a}.0+.01), blk=v-row*${a}.0; return vec2((blk*${e.cols}.0+mod(c,${e.cols}.0)+clamp(vC.x,.004,.996))/${e.cols * a}.0, (row+1.-clamp(vC.y,.002,.998))/${e.rows}.0); }`)
                    .replace("#include <map_fragment>", `
        float dz0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (vFade < .999 && dz0 < 1. - vFade) discard; float c0=floor(vF), t=${n ? "clamp((vF-c0-.5)*8.+.5,0.,1.)" : "step(.5,vF-c0)"}; float dz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); float pick = t>dz ? c0+1. : c0; vec2 iuv=cuv(pick);
        vec2 gx=dFdx(vC)/vec2(${e.cols * a}.0,-${e.rows}.0), gy=dFdy(vC)/vec2(${e.cols * a}.0,-${e.rows}.0);
        vec4 ic=textureGrad(map,iuv,gx,gy); vec2 ts=vec2(textureSize(map,0)); float mip=max(0.,.5*log2(max(dot(gx*ts,gx*ts),dot(gy*ts,gy*ts)))); ic.a*=1.+mip*.18; diffuseColor*=ic; vec4 inr=textureGrad(normalMap,iuv,gx,gy); iAO=inr.b; diffuseColor.rgb *= ${o.toFixed(2)} * ${a > 1 ? "vec3(1.)" : "mix(vec3(.82,.88,.86), vec3(1.2,1.1,.96), vTint)"};`)
                    .replace("#include <alphatest_fragment>", "if(diffuseColor.a<.4) discard; diffuseColor.a=1.;")
                    .replace("#include <normal_fragment_begin>", "vec2 nxy=inr.rg*2.-1.; vec3 normal=normalize(vR*nxy.x+vU*nxy.y+vFw*sqrt(max(0.05,1.-dot(nxy,nxy)))); vec3 nonPerturbedNormal=normal;")
                    .replace("#include <normal_fragment_maps>", "")
                    .replace("#include <lights_physical_pars_fragment>", __ctx.Ke.lights_physical_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;", `vec3 irradiance = dotNL * directLight.color * mix(.06,.72,iAO*iAO);
          { float b = saturate(-dot(geometryNormal, directLight.direction)*.55+.45); float vs = pow(saturate(dot(-geometryViewDir, directLight.direction)), 4.); reflectedLight.directDiffuse += directLight.color*BRDF_Lambert(material.diffuseColor)*mix(vec3(1.1,1.15,.55), vec3(.42,.46,.52), smoothstep(.22,.45,material.diffuseColor.b))*(b*.4+vs*1.3)*${i.toFixed(2)}*mix(.1,.8,iAO); }`))
                    .replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse *= mix(.12,.9,iAO); reflectedLight.indirectSpecular *= iAO*iAO*.5;")));
        }),
        (l.customProgramCacheKey = () => ["imp", e.cols, e.rows, a, i, n, r, o].join("_")),
        dn(l));
}
function rd(s, { cover: t = new __ctx.Ae(0.085, 0.11, 0.03), coverMap: e = null, amount: i = 0.8, tile: n = 0.6, rough: r = 0.95, up: o = 0, } = {}) {
    return ((s = s.clone()),
        (s.vertexColors = !0),
        (s.metalness = 0),
        (s.onBeforeCompile = (a) => {
            ((a.uniforms.uCover = { value: t }),
                (a.uniforms.uCoverAmt = { value: i }),
                (a.uniforms.uCoverMap = { value: e }),
                (a.vertexShader = a.vertexShader
                    .replace("#include <common>", `#include <common>
varying vec3 vWp; varying float vUp;`)
                    .replace("#include <begin_vertex>", `#include <begin_vertex>
      { vec4 w4 = vec4(transformed,1.); vec3 n3 = normal;
      #ifdef USE_INSTANCING
        w4 = instanceMatrix*w4; n3 = mat3(instanceMatrix)*n3;
      #endif
      vWp = (modelMatrix*w4).xyz; vUp = normalize(mat3(modelMatrix)*n3).y; }`)),
                (a.fragmentShader = a.fragmentShader
                    .replace("#include <common>", `#include <common>
varying vec3 vWp; varying float vUp; uniform vec3 uCover; uniform float uCoverAmt; uniform sampler2D uCoverMap; float cv;`)
                    .replace("#include <color_fragment>", `float vAO = vColor.r; { float l = dot(diffuseColor.rgb, vec3(.33)); cv = smoothstep(.40,.62, max(vColor.g, ${o.toFixed(2)}*smoothstep(.05,.5,vUp)*smoothstep(.1,.4,vAO))*(.35+uCoverAmt) + (l-.14)*1.2 - .12);
        vec3 cc = uCover; ${e ? `cc *= texture2D(uCoverMap, vWp.xz*${n.toFixed(2)}).rgb*2.2;` : ""} diffuseColor.rgb = mix(diffuseColor.rgb*(.85+.3*vColor.b), cc, cv); }`)
                    .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
normal = normalize(mix(normal, nonPerturbedNormal, cv*.7));`)
                    .replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse *= vAO; reflectedLight.indirectSpecular *= vAO*vAO; reflectedLight.directDiffuse *= mix(.6,1.,vAO);")));
        }),
        (s.customProgramCacheKey = () => "cover" + !!e + n + "_" + o),
        dn(s));
}
function dx(s, { snow: t = 0, sway: e = 0.1, people: i = !1 } = {}) {
    return ((s = s.clone()),
        (s.vertexColors = !0),
        (s.metalness = 0),
        (s.onBeforeCompile = (n) => {
            (Object.assign(n.uniforms, ph),
                (n.uniforms.uSnow = { value: t }),
                (n.vertexShader = n.vertexShader
                    .replace("#include <common>", `#include <common>
varying vec3 vWp; uniform float uTime; uniform vec3 uWind; uniform float uGust;`)
                    .replace("#include <begin_vertex>", `#include <begin_vertex>
      { mat4 mw = modelMatrix;
      #ifdef USE_INSTANCING
        mw = modelMatrix*instanceMatrix;
      #endif
      vec3 w4 = (mw*vec4(transformed,1.)).xyz; vWp = w4; float sw = color.g*${e.toFixed(3)}*(.4+uGust*2.);
      ${i
                    ? `vec3 o3 = mw[3].xyz; float ph = fract(sin(dot(floor(o3.xz * 2.), vec2(12.9898, 78.233))) * 4375.5453) * 6.28, g = color.g, ex = .35 + .65 * fract(ph * 7.3);
        transformed.x += g * (.035 * sin(uTime * (1.7 + ex) + ph) + .05 * ex * sin(uTime * 5.1 * ex + ph * 3.)); transformed.y += g * .055 * ex * abs(sin(uTime * (3.2 + ex * 2.) + ph)); transformed.z += g * .03 * sin(uTime * 2.3 + ph * 2.);`
                    : "transformed += transpose(mat3(mw))*vec3(uWind.x,.25,uWind.z)*sw*(sin(uTime*7.+w4.x*3.1+w4.y*4.+w4.z*2.3)+.5*sin(uTime*11.7+w4.z*5.));"} }`)),
                (n.fragmentShader = n.fragmentShader
                    .replace("#include <common>", `#include <common>
varying vec3 vWp; uniform float uSnow; float sv;`)
                    .replace("#include <color_fragment>", "float vAO = vColor.r; { float l = dot(diffuseColor.rgb, vec3(.33)); float nz = sin(vWp.x*5.1+sin(vWp.z*3.7))*sin(vWp.z*4.3+vWp.y*3.)*.12; sv = uSnow*smoothstep(.42,.66, vColor.b + nz + (l-.2)*.25); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80,.84,.90), sv); }")
                    .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .9, sv);`)
                    .replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse *= vAO; reflectedLight.indirectSpecular *= vAO*vAO; reflectedLight.directDiffuse *= mix(.55,1.,vAO);")));
        }),
        (s.customProgramCacheKey = () => "prop" + e + i),
        dn(s));
}
function px(s, t, e) {
    let i = new __ctx.bo({ depthPacking: __ctx.ll, map: s, alphaTest: 0.4, side: __ctx.Mi });
    return ((i.onBeforeCompile = (n) => {
        ((n.uniforms.uSunH = { value: new __ctx.je(e.x, e.z) }),
            (n.vertexShader = n.vertexShader
                .replace("#include <common>", `#include <common>
attribute vec4 aImp; attribute vec4 aPos; uniform vec2 uSunH; varying vec2 vC; varying float vCol; varying float vRow;`)
                .replace("#include <begin_vertex>", `vec3 transformed = aPos.xyz + vec3(uSunH.y, 0., -uSunH.x) * position.x * aImp.z * aPos.w + vec3(0., position.y * aImp.w * aPos.w, 0.);
        vC = vec2(position.x + .5, position.y); vCol = floor(mod((atan(uSunH.x, uSunH.y) - aImp.y) / 6.2831853 * ${t.cols}.0 + ${t.cols}.0 * 4.5 - .5 + .5, ${t.cols}.0)); vRow = aImp.x;`)),
            (n.fragmentShader = n.fragmentShader
                .replace("#include <common>", `#include <common>
varying vec2 vC; varying float vCol; varying float vRow;`)
                .replace("#include <map_fragment>", `diffuseColor.a = texture2D(map, vec2((floor(vCol + .5) + clamp(vC.x, .01, .99)) / ${t.cols}.0, (floor(vRow + .5) + 1. - clamp(vC.y, .004, .996)) / ${t.rows}.0)).a;`)));
    }),
        (i.customProgramCacheKey = () => ["shq", t.cols, t.rows].join("_")),
        i);
}
var Di = 32;
async function mx({ world: s, scene: t, stage: e, assets: i, quality: n, snow: r, tick: o, sun: a, ground: l, }) {
    let h = e.trees, c = [], f = h.names, u = f.length, p = h.data, g = h.kind, m = e.size / 2, d = Math.ceil(e.size / Di), v = n.name === "low", x = [...new Set(f.map((mt) => mt.split("_")[0]))], b = {};
    for (let mt of x)
        b[mt] = await i.gltf(`assets/veg/${mt}.glb`);
    (await o(0.5, "Trees"),
        (ph.uGust.value = s.wind.gust),
        ph.uWind.value.copy(s.wind.dir));
    let y = new Uint32Array(d * d + 1), w = new Uint32Array(h.n), S = (mt) => Math.min(d - 1, Math.floor((p[mt * 5 + 2] + m) / Di)) * d +
        Math.min(d - 1, Math.floor((p[mt * 5] + m) / Di));
    for (let mt = 0; mt < h.n; mt++)
        y[S(mt) + 1]++;
    for (let mt = 0; mt < d * d; mt++)
        y[mt + 1] += y[mt];
    {
        let mt = y.slice();
        for (let Mt = 0; Mt < h.n; Mt++)
            w[mt[S(Mt)]++] = Mt;
    }
    let M = new Float32Array(d * d).fill(1e9), _ = new Float32Array(d * d).fill(-1e9);
    for (let mt = 0; mt < h.n; mt++) {
        let Mt = S(mt), gt = p[mt * 5 + 1];
        (gt < M[Mt] && (M[Mt] = gt), gt > _[Mt] && (_[Mt] = gt));
    }
    let T = new Map(), E = (mt, Mt) => {
        let gt = mt.name + Mt;
        if (!T.has(gt)) {
            for (let Ht of [mt.map, mt.normalMap])
                Ht && (Ht.anisotropy = 4);
            let Yt = /^leaf/.test(mt.name), Xt = sd(mt, Yt ? "leaf" : "bark", {
                fade: Mt,
                trans: /birch/.test(mt.name) ? 0.8 : 0.5,
                ...(r && Yt ? { crisp: 0.3, aoInd: 0.5 } : {}),
                soft: n.msaa ? 1 : 0,
                sharpen: n.msaa > 0,
            });
            (r && Yt && Xt.color.setScalar(1), T.set(gt, Xt), c.push(Xt));
        }
        return T.get(gt);
    }, k = (mt, Mt) => {
        let [gt] = mt.split("_"), Yt = b[gt].scene.getObjectByName(`${mt}_LOD${Mt}`), Xt = [];
        return (Yt.traverse((Ht) => {
            Ht.isMesh && Xt.push(Ht);
        }),
            Xt);
    }, z = 420, D = 1500, R = v ? 700 : 1600, I = [], C = new __ctx.Vi(), A = (mt, Mt, gt, Yt) => {
        let Xt = new __ctx.Zn(mt, Mt, gt);
        return ((Xt.frustumCulled = !1),
            (Xt.count = 0),
            Xt.instanceMatrix.setUsage(__ctx.Si),
            (Xt.receiveShadow = !0),
            (Xt.name = Yt),
            (Xt.renderOrder =
                (/_0$/.test(Yt) ? 1 : 4) + (/^leaf/.test(Mt.name) ? 1.5 : 0)),
            (Xt.matrixAutoUpdate = !1),
            t.add(Xt),
            c.push(Xt),
            Xt);
    };
    for (let mt = 0; mt < u; mt++) {
        let Mt = f[mt], gt = __ctx.hs[Mt].sap, Yt = [0, 1].map((At) => {
            let ht = k(Mt, At), Ut = At ? D : z, Gt = new __ctx.ui(new Float32Array(Ut * 16), 16);
            return (Gt.setUsage(__ctx.Si),
                {
                    cap: Ut,
                    n: 0,
                    A: Gt,
                    meshes: ht.map((Rt) => {
                        let U = A(Rt.geometry, E(Rt.material, At ? "lod1" : "lod0"), 1, `${Mt}_${At}`);
                        return ((U.instanceMatrix = Gt), U);
                    }),
                });
        }), Xt = new __ctx.ui(new Float32Array(R * 16), 16);
        Xt.setUsage(__ctx.Si);
        let Ht = {
            n0: 0,
            n: 0,
            A: Xt,
            meshes: gt && v
                ? []
                : k(Mt, 1).map((At) => {
                    let ht = A(At.geometry, E(At.material, "lod1"), 1, `${Mt}_s`);
                    return ((ht.instanceMatrix = Xt),
                        (ht.castShadow = !0),
                        (ht.receiveShadow = !1),
                        (ht.onBeforeShadow = (Ut, Gt, Rt, U) => {
                            ht.count = U.right > 60 ? Ht.n : Ht.n0;
                        }),
                        (ht.onAfterShadow = () => {
                            ht.count = 0;
                        }),
                        ht);
                }),
        };
        (I.push({ L: Yt, S: Ht, sap: gt }),
            mt % 5 === 4 && (await o(0.5 + (0.06 * mt) / u, "Trees")));
    }
    let L = i.json("assets/veg/impostors.json"), O = 10, N = [], H = new Map(), q = new __ctx.Gs(1, 1);
    q.translate(0, 0.5, 0);
    let K = (mt) => mt.replace(/_[abc]$/, "");
    for (let mt of f)
        if (!__ctx.hs[mt].sap) {
            let Mt = K(mt);
            if (H.has(Mt))
                continue;
            let gt = L[Mt], [Yt, Xt] = await Promise.all([
                i.texture("assets/veg/" + gt.color, { srgb: !0, anisotropy: 4 }),
                i.texture("assets/veg/" + gt.normal, { anisotropy: 2 }),
            ]), Ht = mh(Yt, Xt, gt, { trans: 0.5, lift: r ? 1 : 0.92 });
            (H.set(Mt, {
                I: gt,
                m: Ht,
                row: Object.fromEntries(gt.variants.map((At, ht) => [At.name, ht])),
            }),
                c.push(Ht, Yt, Xt));
        }
    let W = v ? 2500 : 5e3, Y = (() => {
        let mt = s.sun.dir, Mt = Math.hypot(mt.x, mt.z) || 1;
        return { x: mt.x / Mt, z: mt.z / Mt };
    })(), j = new Map();
    for (let [mt, Mt] of H) {
        let gt = new __ctx.Yi(), Yt = new __ctx.ui(new Float32Array(W * 4), 4), Xt = new __ctx.ui(new Float32Array(W * 4), 4);
        gt.index = q.index;
        for (let ht of ["position", "normal", "uv"])
            gt.setAttribute(ht, q.attributes[ht]);
        (Yt.setUsage(__ctx.Si),
            Xt.setUsage(__ctx.Si),
            gt.setAttribute("aPos", Yt),
            gt.setAttribute("aImp", Xt),
            (gt.instanceCount = 0));
        let Ht = new __ctx.Xe(gt, new __ctx.Kn({ side: __ctx.Mi, map: Mt.m.map, alphaTest: 0.4 })), At = { g: gt, P: Yt, A: Xt, n0: 0, n: 0 };
        ((Ht.customDepthMaterial = px(Mt.m.map, Mt.I, Y)),
            (Ht.castShadow = !0),
            (Ht.frustumCulled = !1),
            (Ht.matrixAutoUpdate = !1),
            (Ht.name = "tree shadows"),
            (Ht.onBeforeShadow = (ht, Ut, Gt, Rt) => {
                gt.instanceCount = Rt.right > 60 ? At.n : Rt.right > 0 ? At.n0 : 0;
            }),
            (Ht.onAfterShadow = () => {
                gt.instanceCount = 0;
            }),
            t.add(Ht),
            j.set(mt, At),
            c.push(gt, Ht.material, Ht.customDepthMaterial));
    }
    let Z = 700, $ = new Map();
    if ((n.reflections ?? 1) > 0)
        for (let [mt, Mt] of H) {
            let gt = mh(Mt.m.map, Mt.m.normalMap, Mt.I, {
                trans: 0.5,
                lift: r ? 1 : 0.92,
                near: "1.",
            }), Yt = new __ctx.Yi();
            Yt.index = q.index;
            for (let ht of ["position", "normal", "uv"])
                Yt.setAttribute(ht, q.attributes[ht]);
            let Xt = new __ctx.ui(new Float32Array(Z * 4), 4), Ht = new __ctx.ui(new Float32Array(Z * 4), 4);
            (Xt.setUsage(__ctx.Si),
                Ht.setUsage(__ctx.Si),
                Yt.setAttribute("aPos", Xt),
                Yt.setAttribute("aImp", Ht),
                (Yt.instanceCount = 0));
            let At = new __ctx.Xe(Yt, gt);
            ((At.frustumCulled = !1),
                At.layers.set(1),
                (At.receiveShadow = !0),
                (At.name = "trees in mirrors"),
                t.add(At),
                $.set(mt, { P: Xt, A: Ht, g: Yt, n: 0 }),
                c.push(gt, Yt));
        }
    let Q = new __ctx._t(1e9, 0, 0);
    function J(mt) {
        Q.copy(mt);
        for (let At of $.values())
            At.n = 0;
        let Mt = 85, gt = Math.max(0, Math.floor((mt.x - Mt + m) / Di)), Yt = Math.min(d - 1, Math.floor((mt.x + Mt + m) / Di)), Xt = Math.max(0, Math.floor((mt.z - Mt + m) / Di)), Ht = Math.min(d - 1, Math.floor((mt.z + Mt + m) / Di));
        for (let At = Xt; At <= Ht; At++)
            for (let ht = gt; ht <= Yt; ht++) {
                let Ut = At * d + ht;
                for (let Gt = y[Ut]; Gt < y[Ut + 1]; Gt++) {
                    let Rt = w[Gt], U = f[g[Rt]];
                    if (__ctx.hs[U].sap)
                        continue;
                    let Ot = p[Rt * 5], ie = p[Rt * 5 + 2];
                    if ((Ot - mt.x) ** 2 + (ie - mt.z) ** 2 > Mt * Mt)
                        continue;
                    let Dt = K(U), oe = $.get(Dt), ne = H.get(Dt);
                    if (oe.n >= Z)
                        continue;
                    let _e = ne.row[U], xe = ne.I.variants[_e], we = p[Rt * 5 + 3], Se = oe.n++ * 4;
                    ((oe.P.array[Se] = Ot),
                        (oe.P.array[Se + 1] = p[Rt * 5 + 1] + xe.y0 * we),
                        (oe.P.array[Se + 2] = ie),
                        (oe.P.array[Se + 3] = we),
                        (oe.A.array[Se] = _e),
                        (oe.A.array[Se + 1] = p[Rt * 5 + 4]),
                        (oe.A.array[Se + 2] = xe.width),
                        (oe.A.array[Se + 3] = xe.height));
                }
            }
        for (let At of $.values())
            ((At.g.instanceCount = At.n),
                (At.P.needsUpdate = At.A.needsUpdate = !0));
        l.mirrors(mt);
    }
    let lt = n.trees > 0.8, et = Math.ceil(d / O);
    await o(0.58, "Forest");
    for (let mt = 0; mt < et; mt++) {
        for (let Mt = 0; Mt < et; Mt++) {
            let gt = new Map(), Yt = 1e9, Xt = -1e9, Ht = -m + (Mt + 0.5) * O * Di, At = -m + (mt + 0.5) * O * Di;
            for (let Ut = mt * O; Ut < Math.min(d, (mt + 1) * O); Ut++)
                for (let Gt = Mt * O; Gt < Math.min(d, (Mt + 1) * O); Gt++) {
                    let Rt = Ut * d + Gt;
                    for (let U = y[Rt]; U < y[Rt + 1]; U++) {
                        let Ot = w[U], ie = f[g[Ot]];
                        if (__ctx.hs[ie].sap ||
                            (!lt && ((Ot * 7919) % 1e3) / 1e3 > 0.45 + 0.6 * n.trees))
                            continue;
                        let Dt = K(ie), oe = gt.get(Dt);
                        (oe || gt.set(Dt, (oe = [])), oe.push(Ot));
                    }
                    ((Yt = Math.min(Yt, M[Rt])), (Xt = Math.max(Xt, _[Rt])));
                }
            if (!gt.size)
                continue;
            let ht = {
                box: new __ctx.wn(new __ctx._t(Ht - (O * Di) / 2 - 5, Yt - 1, At - (O * Di) / 2 - 5), new __ctx._t(Ht + (O * Di) / 2 + 5, Xt + 28, At + (O * Di) / 2 + 5)),
                meshes: [],
            };
            for (let [Ut, Gt] of gt) {
                let Rt = H.get(Ut), U = new __ctx.Yi(), Ot = new Float32Array(Gt.length * 4), ie = new Float32Array(Gt.length * 4);
                ((U.index = q.index),
                    U.setAttribute("position", q.attributes.position),
                    U.setAttribute("normal", q.attributes.normal),
                    U.setAttribute("uv", q.attributes.uv),
                    Gt.forEach((oe, ne) => {
                        let _e = f[g[oe]], xe = Rt.row[_e], we = Rt.I.variants[xe], Se = p[oe * 5 + 3];
                        ((Ot[ne * 4] = p[oe * 5] - Ht),
                            (Ot[ne * 4 + 1] = p[oe * 5 + 1] + we.y0 * Se),
                            (Ot[ne * 4 + 2] = p[oe * 5 + 2] - At),
                            (Ot[ne * 4 + 3] = Se),
                            (ie[ne * 4] = xe),
                            (ie[ne * 4 + 1] = p[oe * 5 + 4]),
                            (ie[ne * 4 + 2] = we.width),
                            (ie[ne * 4 + 3] = we.height));
                    }),
                    U.setAttribute("aPos", new __ctx.ui(Ot, 4)),
                    U.setAttribute("aImp", new __ctx.ui(ie, 4)),
                    (U.instanceCount = Gt.length));
                let Dt = new __ctx.Xe(U, Rt.m);
                (Dt.position.set(Ht, 0, At),
                    Dt.updateMatrix(),
                    Dt.updateMatrixWorld(),
                    (Dt.matrixAutoUpdate = !1),
                    (Dt.frustumCulled = !1),
                    (Dt.receiveShadow = !0),
                    (Dt.visible = !1),
                    (Dt.name = "far trees"),
                    (Dt.renderOrder = 8),
                    t.add(Dt),
                    ht.meshes.push(Dt),
                    c.push(U));
            }
            N.push(ht);
        }
        mt % 4 === 3 && (await o(0.58 + (0.1 * mt) / et, "Forest"));
    }
    let B = 1, xt = 1, yt = { low: 70, medium: 130, high: 210, ultra: 300 }[n.name] || 200, it = { low: 500, medium: 800, high: 1300, ultra: 1900 }[n.name] || 1200, at = [], dt = new Map(), ft = new __ctx.wn(), Vt = new __ctx.vi(), It = new __ctx.vi(), G = new __ctx.Pe(), P = new __ctx._t(), F = new __ctx._t(), X = new __ctx._t(0, 1, 0), tt = __ctx.cs(0.55, 1, n.trees);
    function ot(mt, Mt, gt) {
        let Yt = gt * 5, Xt = mt.array, Ht = Mt * 16, At = p[Yt + 3], ht = p[Yt + 4], Ut = dt.size ? dt.get(gt) : void 0;
        if (Ut) {
            (Vt.setFromAxisAngle(Ut.axis, Ut.a).multiply(It.setFromAxisAngle(X, ht)),
                G.compose(P.set(p[Yt], p[Yt + 1], p[Yt + 2]), Vt, F.setScalar(At)).toArray(Xt, Ht));
            return;
        }
        let Gt = Math.cos(ht) * At, Rt = Math.sin(ht) * At;
        ((Xt[Ht] = Gt),
            (Xt[Ht + 1] = 0),
            (Xt[Ht + 2] = -Rt),
            (Xt[Ht + 3] = 0),
            (Xt[Ht + 4] = 0),
            (Xt[Ht + 5] = At),
            (Xt[Ht + 6] = 0),
            (Xt[Ht + 7] = 0),
            (Xt[Ht + 8] = Rt),
            (Xt[Ht + 9] = 0),
            (Xt[Ht + 10] = Gt),
            (Xt[Ht + 11] = 0),
            (Xt[Ht + 12] = p[Yt]),
            (Xt[Ht + 13] = p[Yt + 1]),
            (Xt[Ht + 14] = p[Yt + 2]),
            (Xt[Ht + 15] = 1));
    }
    let wt = (mt, Mt) => {
        (mt.clearUpdateRanges(),
            Mt && (mt.addUpdateRange(0, Mt * 16), (mt.needsUpdate = !0)));
    }, Bt = Math.hypot(a.lights[0].position.x - a.lights[0].target.position.x, 1) &&
        (() => {
            let mt = s.sun.dir, Mt = Math.hypot(mt.x, mt.z);
            return { x: mt.x / Mt, z: mt.z / Mt, tan: mt.y / Mt };
        })(), kt = new __ctx._t(1e9, 0, 0);
    function Nt(mt) {
        kt.copy(a.centre[0]);
        let Mt = a.R[1] * 1.05, gt = a.R[0] * 1.2 + 15, Yt = a.centre[1], Xt = a.centre[0], Ht = Math.min(110, 24 / Bt.tan), At = v ? 16 : 30;
        for (let Ut of I)
            Ut.S.n = Ut.S.n0 = 0;
        for (let Ut of j.values())
            Ut.n = Ut.n0 = 0;
        let ht = (Ut, Gt, Rt, U) => {
            let Ot = Ut - Rt.x, ie = Gt - Rt.z, Dt = Ot * Bt.x + ie * Bt.z, oe = Ot * -Bt.z + ie * Bt.x;
            return Math.abs(oe) < U + 4 && Dt > -U - 4 && Dt < U + Ht;
        };
        for (let [Ut, Gt, Rt] of [
            [0, Xt, gt],
            [1, Yt, Mt],
        ]) {
            let U = (Rt + Ht) * 1.2, Ot = Math.max(0, Math.floor((Gt.x - U + m) / Di)), ie = Math.min(d - 1, Math.floor((Gt.x + U + m) / Di)), Dt = Math.max(0, Math.floor((Gt.z - U + m) / Di)), oe = Math.min(d - 1, Math.floor((Gt.z + U + m) / Di));
            for (let ne = Dt; ne <= oe; ne++)
                for (let _e = Ot; _e <= ie; _e++) {
                    let xe = ne * d + _e;
                    for (let we = y[xe]; we < y[xe + 1]; we++) {
                        let Se = w[we], Ee = p[Se * 5], fe = p[Se * 5 + 2];
                        if (!ht(Ee, fe, Gt, Rt) || (Ut && ht(Ee, fe, Xt, gt)))
                            continue;
                        let Ie = I[g[Se]], ve = Ie.S;
                        if (Ie.sap ||
                            dt.has(Se) ||
                            (!Ut && (Ee - mt.x) ** 2 + (fe - mt.z) ** 2 < At * At)) {
                            ve.n < R && ve.meshes.length && ot(ve.A, ve.n++, Se);
                            continue;
                        }
                        let Fe = f[g[Se]], jt = K(Fe), ee = j.get(jt), ue = H.get(jt);
                        if (ee.n >= W)
                            continue;
                        let de = ue.row[Fe], ke = ue.I.variants[de], rt = p[Se * 5 + 3], Tt = ee.n++ * 4, pt = ee.P.array, Ft = ee.A.array;
                        ((pt[Tt] = Ee),
                            (pt[Tt + 1] = p[Se * 5 + 1] + ke.y0 * rt),
                            (pt[Tt + 2] = fe),
                            (pt[Tt + 3] = rt),
                            (Ft[Tt] = de),
                            (Ft[Tt + 1] = p[Se * 5 + 4]),
                            (Ft[Tt + 2] = ke.width),
                            (Ft[Tt + 3] = ke.height));
                    }
                }
            if (!Ut) {
                for (let ne of I)
                    ne.S.n0 = ne.S.n;
                for (let ne of j.values())
                    ne.n0 = ne.n;
            }
        }
        for (let Ut of I)
            wt(Ut.S.A, Ut.S.n);
        for (let Ut of j.values())
            for (let Gt of [Ut.P, Ut.A])
                (Gt.clearUpdateRanges(),
                    Ut.n && (Gt.addUpdateRange(0, Ut.n * 4), (Gt.needsUpdate = !0)));
    }
    return {
        fall(mt, Mt) {
            dt.set(mt, { axis: Mt, a: 0, w: 1.5 });
        },
        reset() {
            dt.clear();
        },
        keep() {
            let mt = [...dt].map(([Mt, gt]) => [Mt, { ...gt }]);
            return () => {
                dt.clear();
                for (let [Mt, gt] of mt)
                    dt.set(Mt, gt);
            };
        },
        update(mt, Mt, gt, Yt, Xt) {
            for (let fe of dt.values())
                fe.a < 1.42 &&
                    ((fe.w += 0.09), (fe.a = Math.min(1.42, fe.a + fe.w / 60)));
            let Ht = mt.position.x, At = mt.position.z, ht = 38 * tt, Ut = 94 * tt, Gt = Math.min(ht / gt, 78) * B, Rt = Math.max(Math.min(Ut / gt, 250) * xt, Gt + 14);
            ((bs.uLodA.value.x = Gt * gt),
                (bs.uLodA.value.y = Rt * gt),
                (bs.uLodA.value.z = gt),
                bs.uCamP.value.copy(mt.position));
            for (let fe of I)
                for (let Ie of fe.L)
                    Ie.n = 0;
            let U = Math.max(0, Math.floor((Ht - Rt + m) / Di)), Ot = Math.min(d - 1, Math.floor((Ht + Rt + m) / Di)), ie = Math.max(0, Math.floor((At - Rt + m) / Di)), Dt = Math.min(d - 1, Math.floor((At + Rt + m) / Di)), oe = Math.max(0, Gt - 4) ** 2, ne = (Gt + 2) ** 2, _e = (Rt + 1) ** 2, xe = 0;
            for (let fe = ie; fe <= Dt; fe++)
                for (let Ie = U; Ie <= Ot; Ie++) {
                    let ve = fe * d + Ie;
                    if (y[ve] === y[ve + 1] ||
                        (ft.min.set(-m + Ie * Di - 4, M[ve] - 1, -m + fe * Di - 4),
                            ft.max.set(-m + (Ie + 1) * Di + 4, _[ve] + 27, -m + (fe + 1) * Di + 4),
                            !Mt.intersectsBox(ft)))
                        continue;
                    let Fe = at[xe] || (at[xe] = { q: 0, d: 0 });
                    (xe++,
                        (Fe.q = ve),
                        (Fe.d =
                            (-m + (Ie + 0.5) * Di - Ht) ** 2 +
                                (-m + (fe + 0.5) * Di - At) ** 2));
                }
            ((at.length = xe), at.sort((fe, Ie) => fe.d - Ie.d));
            for (let { q: fe } of at)
                for (let Ie = y[fe]; Ie < y[fe + 1]; Ie++) {
                    let ve = w[Ie], Fe = p[ve * 5] - Ht, jt = p[ve * 5 + 2] - At, ee = Fe * Fe + jt * jt;
                    if (ee > _e)
                        continue;
                    let ue = I[g[ve]].L;
                    (ee < ne && ue[0].n < z && ot(ue[0].A, ue[0].n++, ve),
                        ee > oe && ue[1].n < D && ot(ue[1].A, ue[1].n++, ve));
                }
            let we = 0, Se = 0;
            for (let fe of I)
                ((we += fe.L[0].n), (Se += fe.L[1].n));
            ((B = we > yt ? B * 0.93 : Math.min(1, B * 1.015)),
                (xt = Se > it ? xt * 0.95 : Math.min(1, xt * 1.015)));
            for (let fe of I)
                for (let Ie of fe.L) {
                    wt(Ie.A, Ie.n);
                    for (let ve of Ie.meshes)
                        ((ve.count = Ie.n), (ve.visible = Ie.n > 0));
                }
            let Ee = v ? 900 : 3400;
            for (let fe of N) {
                let Ie = Mt.intersectsBox(fe.box) &&
                    fe.box.distanceToPoint(mt.position) * gt < Ee;
                for (let ve of fe.meshes)
                    ve.visible = Ie;
            }
            ((a.lights[1].shadow.needsUpdate || kt.distanceTo(a.centre[0]) > 8) &&
                Nt(mt.position),
                $.size && Q.distanceTo(Yt) > 18 && J(Yt));
        },
        dispose() {
            for (let mt of c)
                mt.dispose();
            q.dispose();
        },
        count: () => I.map((mt, Mt) => [f[Mt], mt.L[0].n, mt.L[1].n, mt.S.n0, mt.S.n]),
        clampK: __ctx.$e,
    };
}
var ws = 16, gx = 520;
async function vx({ scene: s, stage: t, assets: e, quality: i, snow: n, tick: r, }) {
    let o = await e.gltf("assets/veg/undergrowth.glb"), a = await e.gltf("assets/veg/rocks.glb"), l = await e.gltf("assets/veg/deadwood.glb"), h = [], c = t.size / 2, f = t.terrain, u = i.grass;
    await r(0.7, "Grass");
    let p = await e.texture("assets/veg/moss_tile.webp", {
        srgb: !0,
        repeat: !0,
    });
    h.push(p);
    let g = (K, W) => {
        let Y;
        return (K.scene.getObjectByName(W).traverse((j) => {
            j.isMesh && !Y && (Y = j);
        }),
            Y);
    }, m = new Map(), d = (K) => {
        if (!m.has(K)) {
            let W = K.name === "leaf_under", Y = W
                ? sd(K, "leaf", {
                    plant: !0,
                    trans: 0.7,
                    crisp: 0.3,
                    soft: i.msaa ? 1 : 0,
                    sharpen: i.msaa > 0,
                })
                : rd(K, n
                    ? { cover: new __ctx.Ae(0.78, 0.82, 0.88), amount: 1, up: 1 }
                    : {
                        cover: new __ctx.Ae(0.42, 0.46, 0.36),
                        coverMap: p,
                        amount: K.name === "rock_moss" ? 1.2 : 0.7,
                    });
            (W && n && Y.color.setRGB(1, 0.92, 0.8), m.set(K, Y), h.push(Y));
        }
        return m.get(K);
    }, v = [], x = {}, b = (K, W, Y, j, Z) => {
        let $ = g(W, Y), Q = new __ctx.Zn($.geometry, d($.material), j);
        ((Q.frustumCulled = !1),
            (Q.count = 0),
            (Q.receiveShadow = !0),
            (Q.castShadow = !!Z),
            (Q.renderOrder = 5),
            (Q.matrixAutoUpdate = !1),
            Q.instanceMatrix.setUsage(__ctx.Si),
            (Q.name = K),
            s.add(Q),
            h.push(Q),
            (x[K] = v.length),
            v.push({ id: K, im: Q, cap: j, n: 0 }));
    };
    for (let K of [
        "grass_green_a",
        "grass_green_b",
        "grass_dry_a",
        "grass_tall_a",
        "grass_tall_b",
        "fern_a",
        "fern_b",
        "bilberry_a",
        "bilberry_b",
        "heather_a",
        "heather_b",
        "juniper_a",
        "juniper_b",
        "fireweed_a",
        "daisy_a",
        "moss_a",
        "moss_b",
        "moss_c",
    ])
        b(K, o, K, 9e3);
    (b("stone", a, "boulder_f_LOD2", 9e3),
        b("stone2", a, "boulder_e_LOD1", 1500, !0));
    for (let K of ["branch_a", "branch_b", "branch_c"])
        b(K, l, K + "_LOD1", 900);
    (b("log_a", l, "log_a_LOD0", 200, !0),
        b("log_b", l, "log_b_LOD0", 200, !0),
        b("stump_a", l, "stump_a_LOD0", 300, !0));
    let y = new Map(), w = v.length, S = {}, M = new __ctx.Pe(), _ = new __ctx.vi(), T = new __ctx.In(), E = new __ctx._t(), k = new __ctx._t(), z = (t.trees ? t.trees.clear : []).filter((K) => K[2] > 28), D = Array.from({ length: w }, () => []);
    function R(K, W) {
        let Y = __ctx.va(((K * 92821) ^ (W * 68917)) >>> 0), j = K * ws, Z = W * ws, $ = z.some((B) => (B[0] - j - 8) ** 2 + (B[1] - Z - 8) ** 2 < (B[2] + 2) ** 2);
        for (let B of D)
            B.length = 0;
        let Q = 0, J = (() => {
            let B = __ctx.$e(Math.round((j + 8 - f.x0) / f.gs), 0, f.N - 1), xt = __ctx.$e(Math.round((Z + 8 - f.z0) / f.gs), 0, f.N - 1), yt = xt * f.N + B;
            return f.I[yt] < 0 ? 99 : f.D[yt];
        })(), lt = J < 22 || $ ? 0.5 : 0.8, et = Math.round(ws / lt);
        for (let B = 0; B < et; B++)
            for (let xt = 0; xt < et; xt++) {
                let yt = j + (xt + Y()) * lt, it = Z + (B + Y()) * lt, at = Y(), dt = Y(), ft = Y(), Vt = Y() * 6.283;
                if (at > 0.98 || (t.ground(yt, it, S), S.h < t.water + 0.05))
                    continue;
                let It = -1, G = 1, P = 0.02, F = 0, X = Math.abs(S.d) < 90
                    ? Math.abs(S.d) - t.hw[__ctx.$e(S.s | 0, 0, t.n - 1)]
                    : 99, tt = S.ny < 0.7, ot = __ctx.an(yt * 0.09, it * 0.09), wt = __ctx.an(yt * 0.031 + 7, it * 0.031);
                if (tt)
                    if (at < 0.1 && !n)
                        It = dt < 0.5 ? x.moss_a : x.fern_b;
                    else
                        continue;
                else if (n)
                    if (X < 0.25)
                        if (X > -0.9 && at < 0.1)
                            ((It = x.stone), (G = 0.1 + 0.22 * ft * ft), (P = 0.01));
                        else
                            continue;
                    else if (X < 12)
                        if (at < 0.035 + 0.06 * __ctx.Gi(0.1, 0.6, ot))
                            ((It =
                                dt < 0.55
                                    ? x.grass_dry_a
                                    : dt < 0.9
                                        ? x.grass_tall_b
                                        : x.stone),
                                (G = 0.7 + 0.6 * ft),
                                (P = 0.12));
                        else
                            continue;
                    else if (at < 0.012 + 0.05 * __ctx.Gi(0.2, 0.7, ot))
                        ((It =
                            dt < 0.5
                                ? x.grass_tall_b
                                : dt < 0.8
                                    ? x.grass_dry_a
                                    : dt < 0.9
                                        ? x.juniper_a
                                        : x.stone2),
                            (G = 0.7 + 0.7 * ft),
                            (P = 0.15));
                    else
                        continue;
                else if (X < 0.55)
                    if (X < -0.75 || t.tar[S.s | 0] > 0.5)
                        if (at < 0.012 && X > -2.6)
                            ((It = x.stone), (G = 0.05 + 0.09 * ft));
                        else
                            continue;
                    else if (at < 0.34)
                        ((It = x.stone), (G = 0.08 + 0.26 * ft * ft * ft), (P = 0.012));
                    else if (at < 0.42 && X > 0.2)
                        ((It = dt < 0.6 ? x.grass_green_a : x.grass_dry_a),
                            (G = 0.5 + 0.4 * ft));
                    else
                        continue;
                else if (X < 3.2) {
                    let kt = 0.52 + 0.3 * ot;
                    if (at > kt)
                        if (at > 0.955)
                            ((It = x.stone), (G = 0.15 + 0.4 * ft));
                        else
                            continue;
                    else
                        ((It =
                            dt < 0.34
                                ? x.grass_green_a
                                : dt < 0.58
                                    ? x.grass_green_b
                                    : dt < 0.76
                                        ? x.grass_dry_a
                                        : dt < 0.9
                                            ? X > 1.3
                                                ? ft < 0.5
                                                    ? x.grass_tall_a
                                                    : x.grass_tall_b
                                                : x.grass_green_b
                                            : dt < 0.945
                                                ? x.daisy_a
                                                : dt < 0.975
                                                    ? x.fireweed_a
                                                    : x.moss_b),
                            (G = 0.75 + 0.65 * ft));
                }
                else if ($) {
                    if (at > 0.62)
                        continue;
                    ((It =
                        dt < 0.3
                            ? x.grass_tall_a
                            : dt < 0.6
                                ? x.grass_tall_b
                                : dt < 0.8
                                    ? x.grass_green_b
                                    : dt < 0.95
                                        ? x.grass_dry_a
                                        : x.daisy_a),
                        (G = 0.8 + 0.6 * ft));
                }
                else if (X < 10) {
                    let kt = 0.36 + 0.22 * ot;
                    if (at > kt)
                        continue;
                    ((It =
                        dt < 0.2
                            ? x.grass_tall_a
                            : dt < 0.36
                                ? x.grass_tall_b
                                : dt < 0.5
                                    ? x.grass_green_b
                                    : dt < 0.6
                                        ? x.fern_a
                                        : dt < 0.68
                                            ? x.fern_b
                                            : dt < 0.76
                                                ? x.heather_a
                                                : dt < 0.86
                                                    ? x.bilberry_b
                                                    : dt < 0.92
                                                        ? x.moss_a
                                                        : dt < 0.94 && wt > 0.1
                                                            ? x.fireweed_a
                                                            : dt < 0.955
                                                                ? x.juniper_b
                                                                : dt < 0.985
                                                                    ? x.branch_a + ((ft * 3) | 0)
                                                                    : x.stone2),
                        (G = It === x.stone2 ? 0.3 + 0.5 * ft : 0.8 + 0.6 * ft));
                }
                else {
                    let kt = 0.4 + 0.28 * ot;
                    if (at > kt)
                        continue;
                    ((It =
                        dt < 0.3
                            ? x.bilberry_a
                            : dt < 0.52
                                ? x.bilberry_b
                                : dt < 0.6
                                    ? x.heather_a
                                    : dt < 0.66
                                        ? x.heather_b
                                        : dt < 0.73
                                            ? wt > 0
                                                ? x.fern_a
                                                : x.grass_tall_b
                                            : dt < 0.78
                                                ? x.fern_b
                                                : dt < 0.84
                                                    ? x.grass_green_b
                                                    : dt < 0.915
                                                        ? x.moss_a + ((ft * 3) | 0)
                                                        : dt < 0.945
                                                            ? x.juniper_a
                                                            : dt < 0.986
                                                                ? x.branch_a + ((ft * 3) | 0)
                                                                : dt < 0.9925
                                                                    ? x.stone2
                                                                    : dt < 0.9955
                                                                        ? x.log_a
                                                                        : dt < 0.9978
                                                                            ? x.log_b
                                                                            : x.stump_a),
                        (G = It === x.stone2 ? 0.4 + 0.9 * ft * ft : 0.8 + 0.6 * ft));
                }
                if (t.id === "srilanka") {
                    const slBad = new Set([x.fireweed_a, x.heather_a, x.heather_b, x.daisy_a, x.juniper_a, x.juniper_b]);
                    if (slBad.has(It))
                        It = dt < 0.55 ? x.grass_green_a : x.fern_a;
                    const isStone = It === x.stone || It === x.stone2;
                    if (isStone && X < 12)
                        continue;
                }
                if (It < 0 ||
                    (v[It].id.startsWith("log") && ((G = 0.8 + 0.4 * ft), (P = 0.05)),
                        !n && u < 1 && Y() > 0.25 + 0.75 * u && It < x.stone))
                    continue;
                let Bt = It === x.stone || It === x.stone2;
                if ((Bt && (F = Y() * 6.28),
                    T.set(Bt ? (Y() - 0.5) * 0.9 : Math.atan2(S.nz, S.ny) * 0.8, Vt, Bt ? (Y() - 0.5) * 0.9 : -Math.atan2(S.nx, S.ny) * 0.8, "XZY"),
                    Bt))
                    _.setFromEuler(T);
                else if ((_.setFromAxisAngle(E.set(0, 1, 0), Vt), It >= x.branch_a)) {
                    let kt = new __ctx.vi().setFromUnitVectors(E.set(0, 1, 0), k.set(S.nx, S.ny, S.nz));
                    _.premultiply(kt);
                }
                (M.compose(E.set(yt, S.h - P * (Bt ? G : 1), it), _, k.setScalar(G)),
                    D[It].push(...M.elements),
                    Q++);
            }
        return {
            a: K,
            b: W,
            use: 0,
            put: Q,
            L: D.map((B) => (B.length ? Float32Array.from(B) : null)),
        };
    }
    let I = 0, C = 1e9, A = 1e9, L = 1e9, O = 1e9, N = !0, H = 0, q = [];
    return {
        update(K, W, Y, j, Z) {
            let $ = 34 + 34 * u, Q = K.position, J = Q.distanceTo(j) > 34, lt = __ctx.$e(1 / Y, 1, 1.6), et = J ? j.x : Q.x, B = J ? j.z : Q.z, xt = J ? j.y : Q.y, yt = $ * (J ? 0.75 * lt : 1), it = J ? 26 : 1;
            (bs.uCentre.value.set(et, xt, B, yt),
                bs.uCentre2.value.set(Q.x, Q.y, Q.z, it),
                bs.uPush.value.set(j.x, j.y, j.z, 0));
            let at = Math.floor(et / 6), dt = Math.floor(B / 6), ft = J ? Math.floor(Q.x / 6) : 0, Vt = J ? Math.floor(Q.z / 6) : 0;
            if (((at !== C ||
                dt !== A ||
                ft !== L ||
                Vt !== O ||
                Math.abs(yt - H) > 4) &&
                ((C = at), (A = dt), (L = ft), (O = Vt), (H = yt), (N = !0)),
                !N))
                return;
            (I++, (q.length = 0));
            let It = (F, X, tt) => {
                for (let ot = Math.floor((X - tt) / ws); ot <= Math.floor((X + tt) / ws); ot++)
                    for (let wt = Math.floor((F - tt) / ws); wt <= Math.floor((F + tt) / ws); wt++) {
                        if (Math.abs(wt * ws) > c - ws || Math.abs(ot * ws) > c - ws)
                            continue;
                        let Bt = Math.max(Math.abs((wt + 0.5) * ws - F) - 8, 0), kt = Math.max(Math.abs((ot + 0.5) * ws - X) - 8, 0), Nt = Math.hypot(Bt, kt);
                        Nt < tt && q.push([Nt, wt, ot]);
                    }
            };
            (It(et, B, yt), J && It(Q.x, Q.z, it), q.sort((F, X) => F[0] - X[0]));
            let G = Z ? 400 : 3, P = !1;
            for (let F of v)
                F.n = 0;
            for (let [, F, X] of q) {
                let tt = F * 4096 + X, ot = y.get(tt);
                if (!ot) {
                    if (G-- <= 0) {
                        P = !0;
                        continue;
                    }
                    y.set(tt, (ot = R(F, X)));
                }
                if (ot.use !== I) {
                    ot.use = I;
                    for (let wt = 0; wt < w; wt++) {
                        let Bt = ot.L[wt];
                        if (!Bt)
                            continue;
                        let kt = v[wt], Nt = Math.min(Bt.length / 16, kt.cap - kt.n);
                        Nt > 0 &&
                            (kt.im.instanceMatrix.array.set(Nt * 16 === Bt.length ? Bt : Bt.subarray(0, Nt * 16), kt.n * 16),
                                (kt.n += Nt));
                    }
                }
            }
            for (let F of v) {
                let X = F.im.instanceMatrix;
                ((F.im.count = F.n),
                    (F.im.visible = F.n > 0),
                    X.clearUpdateRanges(),
                    F.n && (X.addUpdateRange(0, F.n * 16), (X.needsUpdate = !0)));
            }
            if (((N = P), y.size > gx)) {
                let F = [...y]
                    .filter((X) => X[1].use !== I)
                    .sort((X, tt) => X[1].use - tt[1].use)
                    .slice(0, gx / 3);
                for (let [X] of F)
                    y.delete(X);
            }
        },
        counts: () => v.map((K) => [K.id, K.n]),
        dispose() {
            for (let K of h)
                K.dispose();
            y.clear();
        },
    };
}
async function xx({ world: s, scene: t, stage: e, assets: i, quality: n, snow: r, tick: o, renderer: a, }) {
    let l = [], [h, c, f] = await Promise.all(["props/props", "veg/rocks", "props/people"].map((J) => i.gltf(`assets/${J}.glb`))), u = i.json("assets/props/manifest.json"), p = Object.fromEntries(u.props.map((J) => [J.name, Math.max(...J.size)]));
    await o(0.8, "Roadside");
    let g = await i.texture("assets/veg/moss_tile.webp", {
        srgb: !0,
        repeat: !0,
    });
    l.push(g);
    let m = s.look.night, d = new Map(), v = (J) => {
        if (!d.has(J)) {
            let lt = /^rock/.test(J.name)
                ? rd(J, r
                    ? { cover: new __ctx.Ae(0.78, 0.82, 0.88), amount: 1, up: 1 }
                    : {
                        cover: new __ctx.Ae(0.42, 0.46, 0.36),
                        coverMap: g,
                        amount: 0.62,
                    })
                : dx(J, /people/.test(J.name)
                    ? { snow: 0, people: !0 }
                    : { snow: r ? 1 : 0 });
            for (let et of [lt.map, lt.normalMap])
                et && (et.anisotropy = 8);
            (J.name === "prop_screen" &&
                ((lt.emissive = new __ctx.Ae(1, 1, 1)),
                    (lt.emissiveMap = lt.map),
                    (lt.emissiveIntensity = m ? 0.35 : 0.9)),
                d.set(J, lt),
                l.push(lt));
        }
        return d.get(J);
    }, x = new Map(), b = [], y = new Set(), w = new __ctx.Pe(), S = new __ctx.vi(), M = new __ctx.In(), _ = new __ctx._t(), T = new __ctx._t(), E = new __ctx._t(), k = (J, lt) => {
        let et = [];
        for (let B = 0; B < 3; B++) {
            let xt = J.scene.getObjectByName(`${lt}_LOD${B}`);
            if (!xt)
                break;
            let yt = [];
            (xt.traverse((it) => {
                it.isMesh && yt.push(it);
            }),
                et.push(yt));
        }
        return et;
    };
    function z(J, lt, et, B, xt, yt) {
        let it = x.get(J);
        if (!it) {
            let dt = k(lt, J);
            if (!dt.length)
                return (console.warn("no model", J), null);
            ((it = { name: J, L: dt, list: [], range: xt, cast: yt }),
                x.set(J, it),
                b.push(it));
        }
        let at = {
            m: Float32Array.from(B.elements),
            x: B.elements[12],
            y: B.elements[13],
            z: B.elements[14],
            ref: et,
            lv: -1,
        };
        return (it.list.push(at), at);
    }
    let D = (J) => (M.set(-J.tilt || 0, J.yaw, 0, "YXZ"),
        w.compose(_.set(J.x, J.y, J.z), S.setFromEuler(M), T.set(J.scale, J.scale, J.scale * (J.sz || 1)))), R = (J) => {
        let lt = Math.max(J, 0.35);
        return [
            __ctx.$e(lt * 11 + 7, 12, 90),
            __ctx.$e(lt * 42 + 20, 45, 330),
            __ctx.$e(lt * 240 + 60, 140, 2600),
        ];
    }, I = [];
    for (let J of e.items) {
        let lt = (p[J.name] || 1) * J.scale, et = z(J.name, h, J, D(J), J.name === "wire" ? [60, 200, 420] : R(lt * 0.5), J.name !== "wire" && !/tape/.test(J.name));
        ((J.view = et), J.name === "gantry_finish" && I.push(J));
    }
    for (let J of I)
        for (let lt of u.extra_nodes) {
            let et = h.scene.getObjectByName(lt);
            et &&
                et.traverse((B) => {
                    if (!B.isMesh)
                        return;
                    let xt = new __ctx.Xe(B.geometry, v(B.material));
                    ((xt.matrixAutoUpdate = !1),
                        xt.matrix.copy(D(J)),
                        (xt.receiveShadow = !0),
                        t.add(xt));
                });
        }
    let C = {
        boulder_a: 1.5,
        boulder_b: 1.2,
        boulder_c: 0.9,
        boulder_d: 0.6,
        boulder_e: 0.4,
        boulder_f: 0.2,
        rock_face_a: 2.5,
        rock_face_b: 1.9,
        cliff_a: 15,
    };
    for (let J of e.rocks)
        z(J.name, c, J, D({ ...J, tilt: 0 }), R((C[J.name] || 1) * J.scale * 1.25), !0);
    for (let J of b) {
        let lt = J.list.length;
        ((J.meshes = J.L.map((et, B) => et.map((xt) => {
            let yt = new __ctx.Zn(xt.geometry, v(xt.material), lt);
            return ((yt.frustumCulled = !1),
                (yt.count = 0),
                yt.instanceMatrix.setUsage(__ctx.Si),
                (yt.castShadow =
                    (J.cast && B < 2 && n.name !== "low") || (J.cast && B === 0)),
                (yt.receiveShadow = !0),
                (yt.matrixAutoUpdate = !1),
                (yt.name = J.name),
                t.add(yt),
                l.push(yt),
                yt);
        }))),
            (J.n = J.L.map(() => 0)));
    }
    await o(0.9, "Spectators");
    let A = e.people, L = new Map(), O = 260;
    for (let J of new Set(A.map((lt) => lt.v))) {
        let lt = k(f, __ctx.Cl[J].n).map((et) => et.map((B) => {
            let xt = new __ctx.Zn(B.geometry, v(B.material), Math.min(O, A.length));
            return ((xt.frustumCulled = !1),
                (xt.count = 0),
                (xt.castShadow = xt.receiveShadow = !0),
                (xt.matrixAutoUpdate = !1),
                (xt.name = __ctx.Cl[J].n),
                xt.instanceMatrix.setUsage(__ctx.Si),
                t.add(xt),
                l.push(xt),
                xt);
        }));
        L.set(J, { L: lt, n: lt.map(() => 0) });
    }
    let N = null;
    if (A.length) {
        let J = i.json("assets/props/impostors.json").people, [lt, et] = await Promise.all([
            i.texture("assets/props/" + J.color, { srgb: !0, anisotropy: 4 }),
            i.texture("assets/props/" + J.normal, { anisotropy: 2 }),
        ]), B = mh(lt, et, J, {
            trans: 0,
            blend: !1,
            near: "smoothstep(uLodA.w - 2., uLodA.w, dO)",
        }), xt = new __ctx.Yi(), yt = new __ctx.Gs(1, 1);
        (yt.translate(0, 0.5, 0),
            (xt.index = yt.index),
            xt.setAttribute("position", yt.attributes.position),
            xt.setAttribute("normal", yt.attributes.normal),
            xt.setAttribute("uv", yt.attributes.uv));
        let it = new Float32Array(A.length * 4), at = new Float32Array(A.length * 4);
        (A.forEach((dt, ft) => {
            let Vt = J.variants[dt.v];
            (it.set([dt.x, dt.y + Vt.y0, dt.z, dt.sc], ft * 4),
                at.set([dt.v, dt.yaw, Vt.width, Vt.height], ft * 4));
        }),
            xt.setAttribute("aPos", new __ctx.ui(it, 4)),
            xt.setAttribute("aImp", new __ctx.ui(at, 4)),
            (xt.instanceCount = A.length),
            (N = new __ctx.Xe(xt, B)),
            (N.frustumCulled = !1),
            (N.receiveShadow = !0),
            (N.name = "far people"),
            t.add(N),
            l.push(xt, B, lt, et));
    }
    let H = 0, q = [], K = {}, W = new __ctx._t(1e9, 0, 0), Y = 0, j = !0, Z = 55, $ = [];
    function Q(J, lt) {
        for (let et of b) {
            et.n.fill(0);
            let B = et.range;
            for (let xt of et.list) {
                let yt = Math.hypot(xt.x - J.x, xt.y - J.y, xt.z - J.z) * lt, it = yt < B[0] ? 0 : yt < B[1] ? 1 : 2;
                if (yt > B[2])
                    continue;
                it >= et.L.length && (it = et.L.length - 1);
                let at = et.n[it]++;
                for (let dt of et.meshes[it])
                    dt.instanceMatrix.array.set(xt.m, at * 16);
            }
            et.meshes.forEach((xt, yt) => {
                for (let it of xt)
                    ((it.count = et.n[yt]),
                        (it.visible = et.n[yt] > 0),
                        it.instanceMatrix.clearUpdateRanges(),
                        et.n[yt] &&
                            (it.instanceMatrix.addUpdateRange(0, et.n[yt] * 16),
                                (it.instanceMatrix.needsUpdate = !0)));
            });
        }
    }
    return {
        hit(J, lt) {
            if (!J)
                return;
            let et = J.item;
            if (!et) {
                J.tree != null && s.fallTree && s.fallTree(J.tree, lt);
                return;
            }
            if (y.has(et))
                return;
            (y.add(et), (et.down = !0));
            for (let dt of et.solids)
                dt.down = !0;
            let B = et.view;
            if (!B)
                return;
            let xt = J.launch || lt || [0, 0, 0], yt = J.spin, it = [
                xt[0],
                Math.max(xt[1] || 0, 0.5 + 0.12 * Math.hypot(xt[0], xt[2])),
                xt[2],
            ], at = Math.hypot(it[0], it[2]) || 1;
            q.push({
                it: et,
                e: B,
                p: [et.x, et.y, et.z],
                v: it,
                q: S.setFromEuler(M.set(-et.tilt || 0, et.yaw, 0, "YXZ")).clone(),
                w: yt
                    ? [...yt]
                    : [
                        (it[2] / at) * at * 0.8,
                        (Math.random() - 0.5) * 5,
                        (-it[0] / at) * at * 0.8,
                    ],
                t: 0,
                r: Math.min(0.5, (p[et.name] || 1) * 0.12),
            });
        },
        keep() {
            let J = [...y].map((B) => ({
                it: B,
                m: B.view && B.view.m.slice(),
                x: B.view && B.view.x,
                y: B.view && B.view.y,
                z: B.view && B.view.z,
            })), lt = q.map((B) => ({
                ...B,
                p: [...B.p],
                v: [...B.v],
                w: [...B.w],
                q: B.q.clone(),
            })), et = A.map((B) => [B.ox, B.oz]);
            return () => {
                this.reset();
                for (let { it: B, m: xt, x: yt, y: it, z: at } of J) {
                    (y.add(B), (B.down = !0));
                    for (let dt of B.solids)
                        dt.down = !0;
                    B.view &&
                        (B.view.m.set(xt),
                            (B.view.x = yt),
                            (B.view.y = it),
                            (B.view.z = at));
                }
                (q.push(...lt),
                    A.forEach((B, xt) => {
                        [B.ox, B.oz] = et[xt];
                    }));
            };
        },
        reset() {
            q.length = 0;
            for (let J of y) {
                J.down = !1;
                for (let lt of J.solids)
                    lt.down = !1;
                J.view &&
                    (J.view.m.set(D(J).elements),
                        (J.view.x = J.x),
                        (J.view.y = J.y),
                        (J.view.z = J.z));
            }
            y.clear();
            for (let J of A)
                J.ox = J.oz = 0;
            j = !0;
        },
        update(J, lt, et, B, xt, yt, it) {
            let at = lt.position;
            H++;
            for (let It = q.length - 1; It >= 0; It--) {
                let G = q[It];
                ((G.t += J), (G.v[1] -= 9.81 * J));
                for (let F = 0; F < 3; F++)
                    G.p[F] += G.v[F] * J;
                if ((e.ground(G.p[0], G.p[2], K), G.p[1] < K.h + G.r * 0.4)) {
                    ((G.p[1] = K.h + G.r * 0.4), G.v[1] < 0 && (G.v[1] *= -0.28));
                    let F = Math.exp(-5 * J);
                    ((G.v[0] *= F), (G.v[2] *= F));
                    for (let X = 0; X < 3; X++)
                        G.w[X] *= Math.exp(-4 * J);
                }
                let P = Math.hypot(...G.w);
                (P > 0.001 &&
                    G.q.premultiply(S.setFromAxisAngle(E.set(G.w[0] / P, G.w[1] / P, G.w[2] / P), Math.min(1, P * J))),
                    w.compose(_.set(...G.p), G.q, T.set(G.it.scale, G.it.scale, G.it.scale * (G.it.sz || 1))),
                    G.e.m.set(w.elements),
                    ([G.e.x, G.e.y, G.e.z] = G.p),
                    (j = !0),
                    (G.t > 7 || (G.t > 1.2 && Math.hypot(...G.v) < 0.12 && P < 0.2)) &&
                        q.splice(It, 1));
            }
            if (((j || it || W.distanceTo(at) > 3 || Math.abs(B - Y) > 0.06) &&
                (Q(at, B), W.copy(at), (Y = B), (j = !1)),
                !A.length))
                return;
            let dt = yt && yt.cars && yt.cars[0], ft = dt && dt.pos, Vt = dt && dt.vel;
            for (let It of L.values())
                It.n.fill(0);
            ((bs.uLodA.value.w = Z), ($.length = 0));
            for (let It of A) {
                if (ft) {
                    let mt = It.x + It.ox - ft[0], Mt = It.z + It.oz - ft[2], gt = mt * mt + Mt * Mt;
                    if (gt < 3600) {
                        let Yt = Math.hypot(Vt[0], Vt[2]), Xt = !1, Ht = mt, At = Mt;
                        if (Yt > 5) {
                            let Ut = Vt[0] / Yt, Gt = Vt[2] / Yt, Rt = mt * Ut + Mt * Gt, U = mt * -Gt + Mt * Ut;
                            if (Rt > -3 && Rt < Yt * 1.5 + 5 && Math.abs(U) < 2.9) {
                                Xt = !0;
                                let Ot = U >= 0 ? 1 : -1;
                                ((Ht = -Gt * Ot), (At = Ut * Ot));
                            }
                        }
                        gt < 7 && (Xt = !0);
                        let ht = Math.hypot(Ht, At) || 1;
                        if (Xt) {
                            let Ut = Math.min(J * (gt < 9 ? 9 : 4.2), 0.4);
                            Math.hypot(It.ox + (Ht / ht) * Ut, It.oz + (At / ht) * Ut) <
                                6 && ((It.ox += (Ht / ht) * Ut), (It.oz += (At / ht) * Ut));
                        }
                        else if (gt > 200) {
                            let Ut = Math.exp(-0.7 * J);
                            ((It.ox *= Ut), (It.oz *= Ut));
                        }
                    }
                }
                let G = It.x + It.ox, P = It.z + It.oz, F = Math.hypot(G - at.x, P - at.z) * B;
                if (F > Z)
                    continue;
                let X = L.get(It.v), tt = F < 13 ? 0 : Math.min(1, X.L.length - 1), ot = X.n[tt];
                if (ot >= O)
                    continue;
                X.n[tt]++;
                let wt = It.ox || It.oz ? e.terr(G, P) : It.y, Bt = It.yaw;
                if (ft && F < 40) {
                    let mt = Math.atan2(ft[0] - G, ft[2] - P), Mt = Math.atan2(Math.sin(mt - Bt), Math.cos(mt - Bt)), gt = Math.max(0, 1 - Math.hypot(ft[0] - G, ft[2] - P) / 70);
                    Bt += __ctx.$e(Mt, -1.1, 1.1) * gt;
                }
                let kt = Math.cos(Bt) * It.sc, Nt = Math.sin(Bt) * It.sc;
                for (let mt of X.L[tt]) {
                    let Mt = mt.instanceMatrix.array, gt = ot * 16;
                    ((Mt[gt] = kt),
                        (Mt[gt + 1] = 0),
                        (Mt[gt + 2] = -Nt),
                        (Mt[gt + 3] = 0),
                        (Mt[gt + 4] = 0),
                        (Mt[gt + 5] = It.sc),
                        (Mt[gt + 6] = 0),
                        (Mt[gt + 7] = 0),
                        (Mt[gt + 8] = Nt),
                        (Mt[gt + 9] = 0),
                        (Mt[gt + 10] = kt),
                        (Mt[gt + 11] = 0),
                        (Mt[gt + 12] = G),
                        (Mt[gt + 13] = wt),
                        (Mt[gt + 14] = P),
                        (Mt[gt + 15] = 1));
                }
            }
            for (let It of L.values())
                It.L.forEach((G, P) => {
                    for (let F of G)
                        ((F.count = It.n[P]),
                            (F.visible = It.n[P] > 0),
                            It.n[P] &&
                                (F.instanceMatrix.clearUpdateRanges(),
                                    F.instanceMatrix.addUpdateRange(0, It.n[P] * 16),
                                    (F.instanceMatrix.needsUpdate = !0)));
                });
        },
        dispose() {
            for (let J of l)
                J.dispose();
            for (let J of e.items)
                J.view = null;
        },
    };
}
async function im({ renderer: s, stage: t, condition: e, quality: i, assets: n, progress: r = () => { }, }) {
    let o = ox[e];
    if (t.id === "bavaria" && e === "clear")
        o = { ...o, el: 33, az: 2.15, I: 14, gain: 2.05, ex: 0.58, fog: [7e-5, 0.005, 160, 1.2e-5], tint: [0.94, 0.98, 1.08] };
    else if (t.id === "bavaria" && e === "evening")
        o = { ...o, el: 14, az: 2.3, I: 20 };
    else if (t.id === "srilanka" && e === "clear")
        o = { ...o, el: 40, az: 0.65, I: 16, gain: 2.5, ex: 0.55, fog: [9e-5, 0.015, 110, 4e-5] };
    else if (t.id === "srilanka" && e === "evening")
        o = { ...o, el: 6.5, az: -1.02, sun: [1, 0.5, 0.22], I: 16, gain: 0.85, ex: 0.72, glow: [2.5, 0.85, 0.28], tint: [1.1, 0.93, 0.82], fog: [0.00032, 0.035, 40, 6e-5] };
    let a = t.id === "snow", l = new __ctx.qs(), h = [], c = [], f = async (k, z) => {
        (c.push([z, Math.round(performance.now())]),
            r(k, z),
            await new Promise((D) => setTimeout(D, 0)));
    };
    ((l.fog = new __ctx.mc(16777215, 0.001)),
        (l.matrixWorldAutoUpdate = !0),
        await f(0.02, "Sky"));
    let u = ax({
        scene: l,
        renderer: s,
        c: o,
        snow: a,
        sky: n.json("assets/sky/sky.json")[e],
        texture: await n.texture(`assets/sky/${e}.webp`, { flipY: !0 }),
    });
    (h.push(u), await f(0.06, "Light"));
    let p = cx(t, u.dir), g;
    for (; !(g = p.next()).done;)
        await f(0.08, "Light");
    let m = g.value;
    h.push(m.texture);
    let d = lx({ scene: l, dir: u.dir, c: o, quality: i });
    h.push(d);
    let v = {
        times: c,
        scene: l,
        condition: e,
        snow: a,
        stage: t,
        canopy: m,
        quality: i,
        wind: { dir: new __ctx._t(0.92, 0, 0.39), gust: o.wind },
        sun: { dir: u.dir, lights: d.lights, shift: d.shift },
        look: {
            exposure: o.ex,
            night: !!o.night,
            sunColor: new __ctx.Ae(...o.sun),
            sunIntensity: o.I,
            snowing: o.snowing || 0,
            mist: o.mist,
            bloom: 1,
            saturation: 1,
            contrast: 1,
            tint: [1, 1, 1],
            vol: o.vol,
        },
    }, x = {
        world: v,
        scene: l,
        stage: t,
        assets: n,
        renderer: s,
        quality: i,
        condition: e,
        snow: a,
        canopy: m,
        tick: f,
        sun: d,
    }, b = await ux(x);
    (h.push(b), (x.ground = b));
    let y = await mx(x);
    h.push(y);
    let w = await vx(x);
    h.push(w);
    let S = await xx(x);
    h.push(S);
    let custom = __ctx.buildCustomScenery && (t.id === "bavaria" || t.id === "srilanka" || ((t.id === "forest" || t.id === "snow") && !(typeof location !== "undefined" && new URLSearchParams(location.hash.slice(1)).has("fresh")))) ? await __ctx.buildCustomScenery(x, v) : null;
    let M = new __ctx.yo(), _ = new __ctx.Pe(), T = new __ctx._t(1e9, 0, 0), E = !0;
    return (Object.assign(v, {
        update(k, z, D, R) {
            z.updateMatrixWorld();
            let I = z.position;
            ((__ctx.Ge.uTime.value += k),
                __ctx.Ge.uCam.value.setFromMatrixPosition(z.matrixWorld),
                __ctx.Ge.uInvView.value.copy(z.matrixWorld));
            let C = E || T.distanceTo(I) > 12;
            (T.copy(I),
                (E = !1),
                _.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse),
                M.setFromProjectionMatrix(_));
            let A = Math.min(1.25, Math.tan((z.fov * Math.PI) / 360) / 0.5);
            (d.update(z, D, C),
                b.update(z, M, A),
                y.update(z, M, A, D, C),
                w.update(z, M, A, D, C),
                S.update(k, z, M, A, D, R, C),
                custom && custom.update(k, z, D, R));
        },
        custom,
        dustColour: (k, z) => a
            ? k === 6
                ? z.setRGB(0.42, 0.42, 0.43)
                : z.setRGB(0.83, 0.87, 0.93)
            : k === 2
                ? z.setRGB(0.16, 0.125, 0.07)
                : k === 7
                    ? z.setRGB(0.11, 0.085, 0.055)
                    : k === 6
                        ? z.setRGB(0.3, 0.27, 0.23)
                        : z.setRGB(0.43, 0.345, 0.25),
        hit: S.hit,
        reset() {
            (S.reset(), y.reset());
        },
        keep() {
            let k = S.keep(), z = y.keep();
            return () => {
                (k(), z());
            };
        },
        fallTree(k, z) {
            let D = Math.hypot(z[0], z[2]) || 1;
            y.fall(k, new __ctx._t(z[2] / D, 0, -z[0] / D));
        },
        setQuality(k) {
            Object.assign(i, k);
        },
        dispose() {
            (custom && custom.dispose());
            for (let k of h)
                k.dispose();
            (l.clear(), (l.environment = null));
        },
    }),
        await f(1, "Ready"),
        v);
}
__ctx.im = im;
var yx = [1.62, 0.08], Ll = 0.42, bx = 0.1;
function wx(s) {
    let t = s.cam_bonnet, e = s.cam_bumper, i = t.clone(), n = e.clone(), r = 0, o = 0, a = 0, l = null, h = null, c = { need: 0, front: 0 };
    function f(p, g, m, d) {
        let v = -9, x = -9;
        for (let b of p.parts) {
            let y = b.i * 8, w = d ? d[b.i] : 0;
            if (w === 2 ||
                (m && m[y + 3] <= 0) ||
                b.name === "cell" ||
                b.name === "lamp_pod" ||
                b.name.startsWith("glass"))
                continue;
            let S = b.name === "bumper_F" || b.name === "front_struct", M = m && w === 1;
            for (let _ = b.a; _ < b.e; _++) {
                let T = g[_ * 3], E = g[_ * 3 + 1], k = g[_ * 3 + 2];
                if (k < 0)
                    continue;
                if (M) {
                    let D = m[y + 4], R = m[y + 5], I = m[y + 6], C = m[y + 7], A = 2 * (R * k - I * E), L = 2 * (I * T - D * k), O = 2 * (D * E - R * T), N = T + C * A + R * O - I * L, H = E + C * L + I * A - D * O;
                    ((k += C * O + D * L - R * A + m[y + 2]),
                        (T = N + m[y]),
                        (E = H + m[y + 1]));
                }
                let z = k - i.z;
                if (T < 0.5 && T > -0.5 && z > -0.35 && z < 1.3) {
                    let D = E + (z > 0.2 ? (z - 0.2) * 0.12 : 0);
                    D > v && (v = D);
                }
                S && T < 0.22 && T > -0.22 && E > 0.3 && E < 0.8 && k > x && (x = k);
            }
        }
        ((c.need = v), (c.front = x));
    }
    function u(p, g) {
        let m = p && (p.any || p.skin.damaged) ? p.skin : null, d = 0, v = 0, x = 0;
        if (m)
            ((!l || h !== m) &&
                (f(m, m.x0, null, null),
                    (l = { need: c.need, front: c.front }),
                    (h = m)),
                f(m, m.x, p.T, p.state),
                (d = Math.max(0, c.need - l.need - 0.02)),
                (v = Math.max(0, l.front - c.front)),
                (x = v > bx ? 1 : 0));
        else {
            if (!r && !o && !a)
                return;
            r = o = a = 0;
        }
        let b = 1 - Math.exp(-g * 22), y = 1 - Math.exp(-g * 3);
        ((r += (d - r) * (d > r ? b : y)),
            (o += (Math.min(v, bx) - o) * b),
            (a += (x - a) * (x > a ? b : y)));
        let w = Math.min(1, Math.max(0, (r - Ll * 0.5) / (Ll * 0.5)));
        ((w *= w * (3 - 2 * w)),
            (t.y =
                i.y + Math.min(r, Ll) + (Math.max(yx[0], i.y + Ll) - i.y - Ll) * w),
            (t.z = i.z + (yx[1] - i.z) * w),
            (t.tilt = Math.min(r / Ll, 1) * -0.09 - w * 0.13),
            (e.tilt = t.tilt * a),
            (e.x = n.x + (t.x - n.x) * a),
            (e.y = n.y + (t.y - n.y) * a),
            (e.z = n.z - o + (t.z - n.z + o) * a));
    }
    return { follow: u };
}
__ctx.wx = wx;
var eo = 128, Is = 4, _T = 1.6, nm = 127;
__ctx.sm = /^((arm|strut|rod|shaft)_(FL|FR|RL|RR)|lamp_pod)$/;
__ctx.od = class {
    constructor(t, e) {
        let i = t.nodes, n = Math.ceil((i * 2) / eo), r = (o, a, l) => {
            let h = new __ctx.Wi(o, a, l, __ctx.Ni, __ctx._n);
            return ((h.minFilter = h.magFilter = __ctx.sn),
                (h.generateMipmaps = !1),
                (h.needsUpdate = !0),
                h);
        };
        ((this.data = t),
            (this.a = new Float32Array(eo * n * 4)),
            (this.p = new Float32Array(eo * 3 * 4)),
            (this.nodeT = r(this.a, eo, n)),
            (this.partT = r(this.p, eo, 3)),
            (this.names = t.parts.map((o) => o.name)),
            (this.index = new Map(this.names.map((o, a) => [o, a]))),
            (this.seen = new Int32Array(t.parts.length).fill(-1)),
            (this.shown = null),
            (this.uniforms = {
                uNodeT: { value: this.nodeT },
                uPartT: { value: this.partT },
                uDmg: { value: 0 },
            }),
            (this.moving = t.parts
                .map((o, a) => a)
                .filter((o) => __ctx.sm.test(this.names[o]))),
            e &&
                this.names.forEach((o, a) => {
                    /plastic|carbon/.test(e.parts[o]?.sheet) &&
                        (this.p[(eo * 2 + a) * 4] = 1);
                }),
            (this.prims = new Map(t.prims.map((o) => [o[0] + "/" + o[1], o]))),
            this._rings(),
            this.clear());
    }
    dispose() {
        (this.nodeT.dispose(), this.partT.dispose());
    }
    _rings() {
        let { links: t, nodes: e, x: i } = this.data, n = (this.ra = new Uint32Array(e + 1));
        for (let o = 0; o < t.length; o++)
            n[t[o] + 1]++;
        for (let o = 0; o < e; o++)
            n[o + 1] += n[o];
        let r = n.slice();
        ((this.rn = new Uint16Array(t.length)),
            (this.sig = new Float32Array(e).fill(1 / 0.1 ** 2)));
        for (let o = 0; o < t.length; o += 2) {
            let a = t[o], l = t[o + 1];
            ((this.rn[r[a]++] = l), (this.rn[r[l]++] = a));
        }
        for (let o = 0; o < e; o++) {
            let a = 0;
            for (let l = n[o]; l < n[o + 1]; l++) {
                let h = this.rn[l] * 3;
                a += Math.hypot(i[h] - i[o * 3], i[h + 1] - i[o * 3 + 1], i[h + 2] - i[o * 3 + 2]);
            }
            n[o + 1] > n[o] &&
                (this.sig[o] = ((n[o + 1] - n[o]) / (_T * a)) ** 2);
        }
        ((this._d = new Float64Array(64)),
            (this._k = new Int32Array(64)),
            (this._s = new Int32Array(e)),
            (this._t = 0));
    }
    bind(t, e, i, n) {
        let r = this.prims.get(t + "/" + e);
        if (!r || r[3] !== n)
            return null;
        let { own: o, x: a, n: l, parts: h } = this.data, c = new Uint16Array(n * Is), f = new Uint8Array(n * Is), u = new Uint8Array(n), p = this._d, g = this._k, m = this._s;
        this._of ||= (() => {
            let d = new Uint8Array(this.data.nodes);
            return (h.forEach((v, x) => d.fill(x + 1, v.first, v.first + v.count)),
                d);
        })();
        for (let d = 0; d < n; d++) {
            let v = o[r[2] + d];
            if (v === 65535)
                continue;
            let x = v & 16383;
            if (((u[d] = this._of[x]), v & 32768)) {
                ((c[d * Is] = x), (f[d * Is] = 255));
                continue;
            }
            let b = i[d * 3], y = i[d * 3 + 1], w = i[d * 3 + 2], S = 0, M = 255;
            if (v & 16384) {
                let R = x * 3, I = (a[R] - b) * l[R] +
                    (a[R + 1] - y) * l[R + 1] +
                    (a[R + 2] - w) * l[R + 2], C = Math.min(1, Math.max(0, (0.16 - I) / 0.1));
                ((b += l[R] * I),
                    (y += l[R + 1] * I),
                    (w += l[R + 2] * I),
                    (M *= C * C * (3 - 2 * C)),
                    (u[d] = nm));
            }
            let _ = (R) => {
                let I = 1 -
                    ((a[R * 3] - b) ** 2 +
                        (a[R * 3 + 1] - y) ** 2 +
                        (a[R * 3 + 2] - w) ** 2) *
                        this.sig[R];
                if (I <= 0)
                    return;
                let C = -I * I, A = S < 63 ? S++ : S - 1;
                for (; A && p[A - 1] > C;)
                    ((p[A] = p[A - 1]), (g[A] = g[A - 1]), A--);
                ((p[A] = C), (g[A] = R));
            }, { ra: T, rn: E } = this, k = ++this._t;
            ((m[x] = k), _(x));
            for (let R = T[x]; R < T[x + 1]; R++) {
                let I = E[R];
                m[I] !== k && ((m[I] = k), _(I));
            }
            for (let R = T[x]; R < T[x + 1]; R++) {
                let I = E[R];
                for (let C = T[I]; C < T[I + 1]; C++) {
                    let A = E[C];
                    m[A] !== k && ((m[A] = k), _(A));
                }
            }
            let z = S > Is ? -p[Is] : 0, D = 0;
            for (let R = 0; R < Is && R < S; R++)
                D += -p[R] - z;
            if (!(D > 1e-6)) {
                ((c[d * Is] = x), (f[d * Is] = M));
                continue;
            }
            for (let R = 0; R < Is && R < S; R++)
                ((c[d * Is + R] = g[R]),
                    (f[d * Is + R] = Math.round(((-p[R] - z) / D) * M)));
        }
        return { N: c, W: f, part: u };
    }
    clear() {
        let { a: t, p: e } = this;
        t.fill(0);
        for (let i = 0; i < this.data.nodes; i++)
            t[i * 8 + 7] = 1;
        for (let i = 0; i < eo; i++) {
            ((e[i * 4] = e[i * 4 + 1] = e[i * 4 + 2] = 0), (e[i * 4 + 3] = 1));
            let n = (eo + i) * 4;
            ((e[n] = e[n + 1] = e[n + 2] = 0), (e[n + 3] = 1));
        }
        (this.seen.fill(-1),
            (this.shown = null),
            (this.uniforms.uDmg.value = 0),
            (this.nodeT.needsUpdate = this.partT.needsUpdate = !0));
    }
    update(t, e) {
        if (!(!!t && t.damaged))
            this.uniforms.uDmg.value && this.clear();
        else {
            this.shown !== t && ((this.shown = t), this.seen.fill(-1));
            let { x: n, q: r, strain: o, scrape: a, lost: l, soil: h } = t, c = this.data.x, f = this.a, u = !1;
            for (let p of t.parts) {
                if (this.seen[p.i] === p.version)
                    continue;
                ((this.seen[p.i] = p.version), (u = !0), t.turn && t.turn(p));
                let g = p.name === "cell" ? 64 : 127;
                for (let m = p.a; m < p.e; m++) {
                    let d = m * 3, v = m * 4, x = m * 8, b = c[d], y = c[d + 1], w = c[d + 2], S = r[v], M = r[v + 1], _ = r[v + 2], T = r[v + 3], E = 2 * (M * w - _ * y), k = 2 * (_ * b - S * w), z = 2 * (S * y - M * b);
                    ((f[x] = n[d] - (b + T * E + M * z - _ * k)),
                        (f[x + 1] = n[d + 1] - (y + T * k + _ * E - S * z)),
                        (f[x + 2] = n[d + 2] - (w + T * z + S * k - M * E)),
                        (f[x + 3] =
                            Math.floor(o[m] * g) +
                                128 * Math.floor(a[m] * 63) +
                                8192 * Math.round(l[m] * 31) +
                                262144 * Math.floor(h[m] * 63)),
                        (f[x + 4] = S),
                        (f[x + 5] = M),
                        (f[x + 6] = _),
                        (f[x + 7] = T));
                }
            }
            (u && (this.nodeT.needsUpdate = !0), (this.uniforms.uDmg.value = 1));
        }
        if (e) {
            let n = this.p;
            for (let r = 0; r < this.names.length; r++) {
                let o = r * 8, a = r * 4, l = (eo + r) * 4;
                ((n[a] = e[o]),
                    (n[a + 1] = e[o + 1]),
                    (n[a + 2] = e[o + 2]),
                    (n[a + 3] = e[o + 3]),
                    (n[l] = e[o + 4]),
                    (n[l + 1] = e[o + 5]),
                    (n[l + 2] = e[o + 6]),
                    (n[l + 3] = e[o + 7]));
            }
            this.partT.needsUpdate = !0;
        }
    }
    depthMaterial() {
        let t = new __ctx.bo({ depthPacking: __ctx.ll, side: __ctx.Mi }), e = this.uniforms;
        return ((t.onBeforeCompile = (i) => {
            (Object.assign(i.uniforms, e),
                (i.vertexShader = i.vertexShader
                    .replace("#include <common>", `#include <common>
attribute vec4 aC;
` + __ctx.om)
                    .replace("#include <begin_vertex>", "vec3 transformed = position, dfN = normal; deform(transformed, dfN);")),
                (i.fragmentShader = i.fragmentShader
                    .replace("#include <common>", `#include <common>
varying vec4 vDm;`)
                    .replace("#include <map_fragment>", "if (vDm.z > .5) discard;")));
        }),
            (t.customProgramCacheKey = () => "car-depth-deform"),
            t);
    }
};
__ctx.rm = `
float triW(float x){ return abs(fract(x) * 2. - 1.) * 2. - 1.; }
vec3 crumple(vec3 p){
  vec3 w = sin(p.yzx * vec3(9.1, 11.3, 8.3) + p.zxy * vec3(6.1, 5.3, 7.7) + vec3(.3, 1.9, 4.1));
  vec3 a = vec3(triW(dot(p, vec3(2.1, 8.7, 6.3)) + w.x * .8), triW(dot(p, vec3(5.1, 1.9, 9.3)) + w.y * .8), triW(dot(p, vec3(8.9, 6.7, 1.3)) + w.z * .8));
  vec3 b = vec3(triW(dot(p, vec3(-4.3, 13.1, -17.9)) + w.y * .9), triW(dot(p, vec3(16.7, 3.1, -14.9)) + w.z * .9), triW(dot(p, vec3(-15.1, 18.3, 5.9)) + w.x * .9));
  return max(a, a.yzx) + max(b, b.yzx) * .2 - .4;
}
`;
__ctx.Mx = `
vec3 foldW(float x, vec3 d){ return d * (sign(fract(x) - .5) * 4. * min(1., (1. - abs(triW(x))) * 7.)); }
vec3 crumpleSlope(vec3 p, vec3 n){
  vec3 q = p.yzx * vec3(9.1, 11.3, 8.3) + p.zxy * vec3(6.1, 5.3, 7.7) + vec3(.3, 1.9, 4.1), w = sin(q), c = cos(q), X = c.x * vec3(0., 9.1, 6.1), Y = c.y * vec3(5.3, 0., 11.3), Z = c.z * vec3(8.3, 7.7, 0.);
  vec3 d1 = vec3(2.1, 8.7, 6.3), d2 = vec3(5.1, 1.9, 9.3), d3 = vec3(8.9, 6.7, 1.3), e1 = vec3(-4.3, 13.1, -17.9), e2 = vec3(16.7, 3.1, -14.9), e3 = vec3(-15.1, 18.3, 5.9);
  vec3 a = vec3(dot(p, d1), dot(p, d2), dot(p, d3)) + w * .8, b = vec3(dot(p, e1), dot(p, e2), dot(p, e3)) + w.yzx * .9;
  vec3 A1 = foldW(a.x, d1 + .8 * X), A2 = foldW(a.y, d2 + .8 * Y), A3 = foldW(a.z, d3 + .8 * Z), B1 = foldW(b.x, e1 + .9 * Y), B2 = foldW(b.y, e2 + .9 * Z), B3 = foldW(b.z, e3 + .9 * X);
  a = vec3(triW(a.x), triW(a.y), triW(a.z)); b = vec3(triW(b.x), triW(b.y), triW(b.z));
  return n.x * ((a.x > a.y ? A1 : A2) + .2 * (b.x > b.y ? B1 : B2)) + n.y * ((a.y > a.z ? A2 : A3) + .2 * (b.y > b.z ? B2 : B3)) + n.z * ((a.z > a.x ? A3 : A1) + .2 * (b.z > b.x ? B3 : B1));
}
`;
__ctx.om = `
attribute vec4 aN, aW; uniform highp sampler2D uNodeT, uPartT; uniform float uDmg; varying vec4 vDm; varying vec2 vPl;
${__ctx.rm}
vec3 qRot(vec4 q, vec3 v){ vec3 t = 2. * cross(q.xyz, v); return v + q.w * t + cross(q.xyz, t); }
void deform(inout vec3 p, inout vec3 n){
  vDm = vec4(0., 0., 0., 1.); vPl = vec2(0.); int c = int(aC.x * 255. + .5), k = c & 127; if (k == 0 || (uDmg < .5 && c < 128)) return;
  if (uDmg > .5) {
    vec3 P = vec3(0.), Nn = vec3(0.), m = vec3(0.); float s = 0., e = 0.;
    for (int i = 0; i < 4; i++) { float w = aW[i]; if (w <= 0.) continue; int o = int(aN[i] + .5) * 2; ivec2 t = ivec2(o & 127, o >> 7); vec4 a = texelFetch(uNodeT, t, 0), q = texelFetch(uNodeT, t + ivec2(1, 0), 0);
      P += w * (a.xyz + qRot(q, p)); Nn += w * qRot(q, n); float u = a.w, h = floor(u / 262144.); u -= h * 262144.; float l = floor(u / 8192.); u -= l * 8192.; float g = floor(u / 128.); m += w * vec3((u - g * 128.) / 127., g / 63., l / 31.); e += w * h; s += w; }
    if (k == ${nm}) { p = P + (1. - s) * p; n = normalize(Nn + (1. - s) * n); return; }
    if (s > 0.) { p = P / s; n = normalize(Nn); vDm.xyz = m / s; vPl.y = e / (s * 63.); if (vDm.x > .02) p += crumple(aRest_) * .0105 * smoothstep(.35, 1., vDm.x); }
  }
  if (k == ${nm}) return;
  vec4 T = texelFetch(uPartT, ivec2(k - 1, 0), 0), R = texelFetch(uPartT, ivec2(k - 1, 1), 0); p = T.w < .5 ? vec3(0., -1e4, 0.) : qRot(R, p) + T.xyz; n = qRot(R, n); vDm.w = T.w; vPl.x = texelFetch(uPartT, ivec2(k - 1, 2), 0).x;
}
`.replace("aRest_", "position");
__ctx.ye = {
    PLAIN: 0,
    ATLAS: 1,
    HEAD_L: 2,
    HEAD_R: 3,
    TAIL_L: 4,
    TAIL_R: 5,
    BRAKE_L: 6,
    BRAKE_R: 7,
    REV_L: 8,
    REV_R: 9,
    IND_L: 10,
    IND_R: 11,
    POD: 12,
    DISC: 13,
    SCREEN: 14,
    GAUGE: 15,
    TYRE: 16,
    LETTER: 17,
    RIM: 18,
    FLAP: 19,
    SCREENGLASS: 20,
    FOGLAMP: 21,
    INNER: 22,
    STRUCT: 23,
};
__ctx.gh = 24;
__ctx.zl = ["FL", "FR", "RL", "RR"];
__ctx.Sx = new Set([
    "lamp_pod",
    "steering_wheel",
    "driver_arm_L",
    "driver_arm_R",
    "driver_head",
    "codriver_head",
    ...__ctx.zl.flatMap((s) => ["wheel_" + s, "brake_" + s, "mudflap_" + s]),
    "needle_rev",
    "needle_speed",
    "needle_boost",
    "needle_oilp",
    "needle_oilt",
    "needle_water",
]);
__ctx.ET = new Set([
    "interior",
    "driver",
    "codriver",
    "steering_wheel",
    "driver_arm_L",
    "driver_arm_R",
    "codriver_arm_L",
    "codriver_arm_R",
    "driver_head",
    "codriver_head",
]);
__ctx.Tx = /^(bumper|bonnet|boot|fender|quarter|splitter|mirror|wing|lamp|front_struct|rear_struct|radiator|intercooler|airbox|battery|exhaust|wheel_)/;
__ctx.TT = new Set([
    "primer",
    "interior_dark",
    "fabric",
    "interior_detail",
    "interior_atlas",
    "gauge",
    "screen",
    "helmet",
    "visor",
]);
__ctx.AT = new Set(["glass", "glass_lamp", "lamp_pod_glass"]);
__ctx.Gn = new __ctx._t();
__ctx.io = new __ctx._t();
__ctx.RT = new __ctx.Ae();
__ctx._x = new __ctx.Pe();
__ctx.ad = new __ctx.Pe();
__ctx.Ex = new __ctx.Ze();
}
