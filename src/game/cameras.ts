// @ts-nocheck
export function init(__ctx: any): void {
function Sr(s, t) {
    let e = new __ctx.Xi({
        transparent: !0,
        depthWrite: !1,
        depthTest: !1,
        premultipliedAlpha: !0,
        blending: __ctx.cr,
        blendSrc: __ctx.Ts,
        blendDst: __ctx.vo,
        blendEquation: __ctx.nr,
        side: __ctx.Mi,
        ...t,
        defines: { USE_FOG: "", ...(t.defines || {}) },
    });
    return ((e.uniforms = { ...__ctx.Ge, ...s, ...(t.uniforms || {}) }),
        (e.fog = !1),
        e);
}
__ctx.Sr = Sr;
var um = null, wi = 48;
function KT(s) {
    let t = new Float32Array(wi * wi * wi);
    for (let n = 0, r = 4, o = 1; n < 4; n++, r *= 2, o *= 0.55) {
        let a = new Float32Array(r * r * r);
        for (let c = 0; c < a.length; c++)
            a[c] = __ctx.Rn(c, n, s);
        let l = new Int32Array(wi), h = new Float32Array(wi);
        for (let c = 0; c < wi; c++) {
            let f = (c / wi) * r;
            l[c] = f | 0;
            let u = f - l[c];
            h[c] = u * u * (3 - 2 * u);
        }
        for (let c = 0; c < wi; c++) {
            let f = (l[c] % r) * r * r, u = ((l[c] + 1) % r) * r * r, p = h[c];
            for (let g = 0; g < wi; g++) {
                let m = (l[g] % r) * r, d = ((l[g] + 1) % r) * r, v = h[g];
                for (let x = 0; x < wi; x++) {
                    let b = l[x] % r, y = (l[x] + 1) % r, w = h[x], S = ((a[f + m + b] * (1 - w) + a[f + m + y] * w) * (1 - v) +
                        (a[f + d + b] * (1 - w) + a[f + d + y] * w) * v) *
                        (1 - p) +
                        ((a[u + m + b] * (1 - w) + a[u + m + y] * w) * (1 - v) +
                            (a[u + d + b] * (1 - w) + a[u + d + y] * w) * v) *
                            p;
                    t[(c * wi + g) * wi + x] += o * S;
                }
            }
        }
    }
    let e = 9, i = -9;
    for (let n of t)
        (n < e && (e = n), n > i && (i = n));
    for (let n = 0; n < t.length; n++)
        t[n] = (t[n] - e) / (i - e);
    return t;
}
var ZT = 8;
__ctx.Hl = 6;
__ctx.Po = 7;
function Bx(s = 88) {
    if (um)
        return um;
    let t = KT(5), e = s * 4, i = s * 2, n = new Uint8Array(e * i * 4), r = new Uint8Array(e * i * 4), o = ((s * 5) / 8) | 0, a = s * s * o, l = new Float32Array(a), h = [0, 1, 2, 3, 4, 5].map(() => new Float32Array(a)), c = (u, p, g) => {
        ((u = ((u % wi) + wi) % wi),
            (p = ((p % wi) + wi) % wi),
            (g = ((g % wi) + wi) % wi));
        let m = u | 0, d = p | 0, v = g | 0, x = u - m, b = p - d, y = g - v, w = (m + 1) % wi, S = ((d + 1) % wi) * wi, M = ((v + 1) % wi) * wi * wi, _ = d * wi, T = v * wi * wi;
        return (((t[T + _ + m] * (1 - x) + t[T + _ + w] * x) * (1 - b) +
            (t[T + S + m] * (1 - x) + t[T + S + w] * x) * b) *
            (1 - y) +
            ((t[M + _ + m] * (1 - x) + t[M + _ + w] * x) * (1 - b) +
                (t[M + S + m] * (1 - x) + t[M + S + w] * x) * b) *
                y);
    };
    for (let u = 0; u < ZT; u++) {
        let p = __ctx.Rn(u, 1, 9) * wi, g = __ctx.Rn(u, 2, 9) * wi, m = __ctx.Rn(u, 3, 9) * wi, d = u === __ctx.Hl, v = u === __ctx.Po, x = d ? 20 : v ? 15 : 17 + 5 * __ctx.Rn(u, 4, 9), b = 0.88 + 0.24 * __ctx.Rn(u, 5, 9);
        for (let M = 0; M < o; M++)
            for (let _ = 0; _ < s; _++)
                for (let T = 0; T < s; T++) {
                    let E = ((T + 0.5) / s) * 2 - 1, k = ((_ + 0.5) / s) * 2 - 1, z = (((M + 0.5) / o) * 2 - 1) * 0.92, D = Math.sqrt(E * E * b + (k * k) / b + z * z), R = (M * s + _) * s + T;
                    if (D > 0.99) {
                        l[R] = 0;
                        continue;
                    }
                    let I;
                    if (d) {
                        let A = c(p + E * 7 + 3, g + k * 26, m + z * 6), L = 1 - Math.abs(2 * c(p + E * 11, g + k * 40, m + z * 9) - 1);
                        I = (0.62 - D * 0.85 + (A - 0.5) * 1.5 + (L - 0.6) * 0.9) * 3;
                    }
                    else {
                        let A = 1 - Math.abs(2 * c(p + E * x, g + k * x, m + z * x) - 1), L = c(p + 9 + E * x * 2.3, g + k * x * 2.3, m + z * x * 2.3), O = c(p + E * x * 0.5, g + 5 + k * x * 0.5, m + z * x * 0.5);
                        I = v
                            ? (0.74 -
                                D * 0.9 +
                                (O - 0.5) * 1.6 +
                                (L - 0.5) * 0.8 +
                                (A - 0.5) * 0.3) *
                                1.5
                            : (0.66 -
                                D +
                                (A - 0.5) * 0.62 +
                                (L - 0.5) * 0.34 +
                                (O - 0.5) * 0.55) *
                                2.9;
                    }
                    let C = 1 - D;
                    ((I *= C < 0.12 ? C / 0.12 : 1),
                        (l[R] = I <= 0 ? 0 : I > 1 ? 1 : I));
                }
        let y = (d ? 5 : 8.5) / s, w = ((y * s) / o) * 0.92, S = (M) => 0.74 * Math.exp(-M) + 0.26 * Math.exp(-M * 0.22);
        for (let M = 0; M < o; M++)
            for (let _ = 0; _ < s; _++) {
                let T = 0, E = 0, k = (M * s + _) * s;
                for (let z = s - 1; z >= 0; z--)
                    ((T += l[k + z] * y), (h[0][k + z] = S(T)));
                for (let z = 0; z < s; z++)
                    ((E += l[k + z] * y), (h[3][k + z] = S(E)));
            }
        for (let M = 0; M < o; M++)
            for (let _ = 0; _ < s; _++) {
                let T = 0, E = 0, k = M * s * s + _;
                for (let z = s - 1; z >= 0; z--)
                    ((T += l[k + z * s] * y), (h[1][k + z * s] = S(T)));
                for (let z = 0; z < s; z++)
                    ((E += l[k + z * s] * y), (h[4][k + z * s] = S(E)));
            }
        for (let M = 0; M < s; M++)
            for (let _ = 0; _ < s; _++) {
                let T = 0, E = 0, k = M * s + _, z = s * s;
                for (let H = o - 1; H >= 0; H--)
                    ((T += l[k + H * z] * w), (h[2][k + H * z] = S(T)));
                for (let H = 0; H < o; H++)
                    ((E += l[k + H * z] * w), (h[5][k + H * z] = S(E)));
                let D = 1, R = [0, 0, 0, 0, 0, 0], I = 0;
                for (let H = o - 1; H >= 0; H--) {
                    let q = l[k + H * z];
                    if (q <= 0)
                        continue;
                    let K = D * (1 - Math.exp(-q * w * 0.62));
                    for (let W = 0; W < 6; W++)
                        R[W] += K * h[W][k + H * z];
                    ((I += K), (D *= Math.exp(-q * w * 0.62)));
                }
                let C = ((((u / 4) | 0) * s + M) * e + (u % 4) * s + _) * 4, A = 1 - D, L = I > 0.004 ? 1 / I : 0, O = ((_ + 0.5) / s) * 2 - 1, N = ((M + 0.5) / s) * 2 - 1;
                for (let H = 0; H < 3; H++)
                    ((n[C + H] = L ? Math.min(255, R[H] * L * 255) : 150),
                        (r[C + H] = L ? Math.min(255, R[H + 3] * L * 255) : 150));
                ((n[C + 3] = Math.min(255, A * 1.12 * 255)),
                    (r[C + 3] =
                        255 *
                            Math.max(0, Math.min(1, 0.5 * c(p + O * 30, g + N * 30, 7) +
                                0.75 * (1 - Math.sqrt(O * O + N * N))))));
            }
    }
    let f = (u) => {
        let p = new __ctx.Wi(u, e, i);
        return ((p.minFilter = __ctx.Pi),
            (p.magFilter = __ctx.fi),
            (p.generateMipmaps = !0),
            (p.needsUpdate = !0),
            p);
    };
    return (um = { a: f(n), b: f(r), N: s, dataA: n, dataB: r, W: e, H: i });
}
var Ji = 44, vh = 36, JT = 1.35, dm = 2048;
__ctx.pd = class {
    constructor(t, e) {
        ((this.max = e), (this.n = 0));
        let i = () => new Float32Array(e);
        for (let c of [
            "x",
            "y",
            "z",
            "vx",
            "vy",
            "vz",
            "r",
            "r0",
            "gr",
            "age",
            "life",
            "al",
            "rot",
            "rv",
            "va",
            "cr",
            "cg",
            "cb",
            "gy",
            "dr",
            "st",
            "gh",
            "sn",
            "tb",
            "near",
            "fi",
        ])
            this[c] = i();
        ((this.keys = Object.keys(this).filter((c) => this[c] instanceof Float32Array)),
            (this.key = i()),
            (this.ord = new Uint16Array(e)),
            (this.cnt = new Uint32Array(dm + 1)),
            (this.grid = new Float32Array(Ji * Ji * vh)),
            (this.cut = 0.004),
            (this.big = 1),
            (this.layers = 0),
            (this.budget = 12),
            (this.tick = 0),
            (this.time = 0));
        let n = 4, r = [], o = [];
        for (let c = 0; c < n; c++)
            for (let f = 0; f < n; f++)
                if ((r.push((f / (n - 1)) * 2 - 1, (c / (n - 1)) * 2 - 1, 0), f && c)) {
                    let u = c * n + f;
                    o.push(u, u - 1, u - n, u - 1, u - n - 1, u - n);
                }
        let a = (this.geo = new __ctx.Yi());
        (a.setAttribute("position", new __ctx.qe(new Float32Array(r), 3)),
            a.setIndex(o));
        let l = (c) => {
            let f = new __ctx.ui(new Float32Array(e * 4), 4);
            return (f.setUsage(__ctx.Si), a.setAttribute(c, f), f);
        };
        ((this.aP = l("iP")),
            (this.aC = l("iC")),
            (this.aM = l("iM")),
            (this.aS = l("iS")),
            (a.instanceCount = 0));
        let h = Bx();
        ((this.mat = Sr(t, {
            uniforms: {
                uA: { value: h.a },
                uB: { value: h.b },
                uNoiseT: { value: __ctx.Qs() },
            },
            vertexShader: `
      attribute vec4 iP, iC, iM, iS; ${__ctx.Bl}
      varying vec2 vU, vQ; varying vec4 vW, vV, vCol; varying vec3 vSun, vAmb, vLoc, vFogC; varying float vFogT, vWear, vR;
      void main(){
        vec3 c = iP.xyz, V = c - uCam; float dist = length(V); V /= max(dist, 1e-3);
        vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        R = normalize(R - V * dot(R, V)); Up = cross(R, V); float rot = iM.x; vec2 s = vec2(dot(iS.xyz, R), dot(iS.xyz, Up)); float sl = length(s); if (iM.y > ${__ctx.Hl - 0.5} && iM.y < ${__ctx.Hl + 0.5} && sl > .001) rot = atan(s.y, s.x);
        float cr = cos(rot), sr = sin(rot); vec3 X = R * cr + Up * sr, Y = Up * cr - R * sr; vec2 q = position.xy; vec3 off = (X * q.x + Y * q.y) * iP.w; if (sl > .001) { vec3 sd = (R * s.x + Up * s.y) / sl; off += sd * dot(off, sd) / iP.w * sl; }
        vec3 p = c + off; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); vR = iP.w;
        float id = floor(iM.y + .5); vU = (vec2(mod(id, 4.), floor(id / 4.)) + (q * .985 * .5 + .5)) * vec2(.25, .5); vQ = q * .5 + vec2(id * .37, iM.x * .3); vWear = iM.z;
        vec3 S = uSunDir, l = vec3(dot(S, X), dot(S, Y), dot(S, -V)); vW = vec4(max(l, 0.) * max(l, 0.), 0.); vV = vec4(max(-l, 0.) * max(-l, 0.), 0.);
        float mu = dot(V, S), ph = .80 * phaseHG(mu, -.12) + .20 * phaseHG(mu, .55) + .055 * phaseHG(mu, .86), sh = airShadow(c + off * .75);
        vec3 alb = iC.rgb; vSun = alb * uSunC * .3183 * sh * iM.w * ph; vec3 sky = skyAmb(c); vAmb = alb * sky; vLoc = alb * lampAir(p) * .16; vCol = vec4(alb * (sky * .5 + uSunC * max(uSunDir.y, .05) * .3183 * sh * .6) * uGnd * .8, iC.a);
        float T = exp(-fogOD(uCam, c - uCam, dist)); vFogT = T; vFogC = fogIn(V) * (1. - T); vFogW = c;
      }`,
            fragmentShader: `${__ctx.Fo}
      uniform sampler2D uA, uB, uNoiseT; uniform float uTime; varying vec2 vU, vQ; varying vec4 vW, vV, vCol; varying vec3 vSun, vAmb, vLoc, vFogC; varying float vFogT, vWear, vR;
      void main(){
        vec4 n = texture2D(uNoiseT, vQ * .55 + vWear * .10), n2 = texture2D(uNoiseT, vQ * 1.6 - vWear * .17); vec2 u = vU + (vec2(n.r, n2.r) - .5) * vec2(.035, .07) * (.35 + vWear);
        vec4 a = texture2D(uA, u), b = texture2D(uB, u); if (a.a < .004) discard;
        float er = vWear * .62, al = smoothstep(er * .9, er * .9 + .55, a.a * (.55 + .30 * b.a + .30 * n.r + .18 * n2.r)) * a.a; // old puffs come apart at the thin places
        al *= vCol.a * softFade(vR * .55 + .12); if (al < .0015) discard;
        float sun = dot(a.rgb, vW.xyz) + dot(b.rgb, vV.xyz); vec3 c = vSun * sun * 1.25 + vAmb * (.42 + .75 * a.g + .12 * b.g) * .8 + vCol.rgb * (.3 + b.g) + vLoc * (.45 + .7 * max(b.b, a.b));
        gl_FragColor = vec4((c * vFogT + vFogC) * al, al);
      }`,
        })),
            (this.mesh = new __ctx.Xe(a, this.mat)),
            (this.mesh.frustumCulled = !1),
            (this.mesh.renderOrder = 4),
            (this.ax = new __ctx._t()),
            (this.ay = new __ctx._t()),
            (this.cx = this.cy = this.cz = 0));
    }
    add(t, e, i, n, r, o, a, l, h, c, f, u) {
        if (this.n >= this.max) {
            let m = 0, d = -1;
            for (let v = 0; v < 12; v++) {
                let x = (Math.random() * this.n) | 0, b = this.age[x] / this.life[x];
                b > d && ((d = b), (m = x));
            }
            this.kill(m);
        }
        let p = this.n++;
        ((this.x[p] = t),
            (this.y[p] = e),
            (this.z[p] = i),
            (this.vx[p] = n),
            (this.vy[p] = r),
            (this.vz[p] = o),
            (this.r[p] = this.r0[p] = a),
            (this.gr[p] = l),
            (this.age[p] = 0),
            (this.life[p] = h),
            (this.al[p] = c),
            (this.rot[p] = Math.random() * 6.283),
            (this.rv[p] = (Math.random() - 0.5) * 0.5),
            (this.va[p] =
                u && u.variant !== void 0 ? u.variant : (Math.random() * 6) | 0));
        let g = 0.92 + 0.16 * Math.random();
        return ((this.cr[p] = f.r * g),
            (this.cg[p] = f.g * g),
            (this.cb[p] = f.b * g),
            (this.gy[p] = (u && u.gravity) || 0),
            (this.dr[p] = u && u.drag !== void 0 ? u.drag : 1.6),
            (this.st[p] = (u && u.stretch) || 0),
            (this.tb[p] = u && u.turb !== void 0 ? u.turb : 0.5),
            (this.gh[p] = u && u.ground !== void 0 ? u.ground : e - a),
            (this.sn[p] = 0.7),
            (this.near[p] = 1),
            (this.fi[p] = u && u.fadeIn !== void 0 ? u.fadeIn : 0.1),
            p);
    }
    kill(t) {
        let e = --this.n;
        if (t !== e)
            for (let i of this.keys)
                this[i][t] = this[i][e];
    }
    clear() {
        ((this.n = 0), (this.geo.instanceCount = 0));
    }
    update(t, e, i, n, r) {
        this.time += t;
        let o = this.time, a = __ctx.Ge.uSunDir.value;
        this.tick++;
        for (let l = 0; l < this.n; l++) {
            if (((this.age[l] += t), this.age[l] >= this.life[l])) {
                this.kill(l--);
                continue;
            }
            let h = this.age[l], c = Math.max(this.y[l] - this.gh[l], 0), f = (0.35 + 0.65 * Math.min(c / 3.5, 1)) *
                (1 + i * Math.sin(o * 0.7 + this.x[l] * 0.05 + this.z[l] * 0.04)), u = 1 - Math.exp(-this.dr[l] * t), p = this.tb[l] * Math.min(1, h * 2), g = Math.sin(this.y[l] * 1.3 + this.z[l] * 0.9 + o * 1.3) +
                0.6 * Math.sin(this.z[l] * 2.1 - o * 1.9 + this.y[l] * 1.7), m = Math.sin(this.x[l] * 1.1 + this.z[l] * 1.2 - o * 1.1) * 0.7, d = Math.sin(this.x[l] * 1.2 - this.y[l] * 1.5 + o * 1.2) +
                0.6 * Math.sin(this.x[l] * 2.3 + o * 1.7);
            ((this.vx[l] += (e.x * f - this.vx[l]) * u + g * p * t * 1.4),
                (this.vy[l] += -this.vy[l] * u + this.gy[l] * t + m * p * t),
                (this.vz[l] += (e.z * f - this.vz[l]) * u + d * p * t * 1.4),
                (this.x[l] += this.vx[l] * t),
                (this.y[l] += this.vy[l] * t),
                (this.z[l] += this.vz[l] * t),
                (this.r[l] =
                    this.r0[l] +
                        this.gr[l] * (1 - Math.exp(-h * 1.15)) +
                        this.gr[l] * 0.14 * h),
                (this.rot[l] +=
                    this.rv[l] * t * (1 + Math.hypot(this.vx[l], this.vz[l]) * 0.3)),
                r &&
                    ((l + this.tick) & 31) === 0 &&
                    (this.gh[l] = r(this.x[l], this.z[l])));
            let v = this.gh[l] + this.r[l] * 0.38;
            this.y[l] < v &&
                this.gy[l] > -4 &&
                ((this.y[l] += (v - this.y[l]) * Math.min(1, t * 5)),
                    t > 0 && this.vy[l] < 0 && (this.vy[l] *= 0.8));
        }
        (this.shade(a, n.car, t), this.write(n));
    }
    shade(t, e, i) {
        let n = this.grid, r = this.n;
        if (!r)
            return;
        n.fill(0);
        let o = this.ax.set(t.z, 0, -t.x), a = Math.hypot(o.x, o.z) || 1;
        o.multiplyScalar(1 / a);
        let l = this.ay.crossVectors(t, o), h = 0, c = 0, f = 0;
        for (let w = 0; w < r; w++)
            ((h += this.x[w]), (c += this.y[w]), (f += this.z[w]));
        let u = 26, p = e.x + Math.max(-u, Math.min(u, h / r - e.x)), g = c / r, m = e.z + Math.max(-u, Math.min(u, f / r - e.z)), d = Ji / 2, v = vh / 2, x = 1 / JT;
        for (let w = 0; w < r; w++) {
            let S = this.x[w] - p, M = this.y[w] - g, _ = this.z[w] - m, T = (S * o.x + _ * o.z) * x + d - 0.5, E = (S * l.x + M * l.y + _ * l.z) * x + d - 0.5, k = (S * t.x + M * t.y + _ * t.z) * x * 0.7 + v - 0.5, z = T | 0, D = E | 0, R = k | 0;
            if (T < 0 ||
                E < 0 ||
                k < 0 ||
                z >= Ji - 1 ||
                D >= Ji - 1 ||
                R >= vh - 1)
                continue;
            let I = T - z, C = E - D, A = k - R, L = this.al[w] *
                Math.min(1, this.r0[w] / this.r[w] + 0.2) *
                this.r[w] *
                this.r[w] *
                1.35 *
                x *
                x, O = (R * Ji + D) * Ji + z;
            ((n[O] += L * (1 - I) * (1 - C) * (1 - A)),
                (n[O + 1] += L * I * (1 - C) * (1 - A)),
                (n[O + Ji] += L * (1 - I) * C * (1 - A)),
                (n[O + Ji + 1] += L * I * C * (1 - A)));
            let N = O + Ji * Ji;
            ((n[N] += L * (1 - I) * (1 - C) * A),
                (n[N + 1] += L * I * (1 - C) * A),
                (n[N + Ji] += L * (1 - I) * C * A),
                (n[N + Ji + 1] += L * I * C * A));
        }
        let b = Ji * Ji;
        for (let w = vh - 2; w >= 0; w--) {
            let S = w * b;
            for (let M = 0; M < b; M++)
                n[S + M] += n[S + b + M];
        }
        let y = 1 - Math.exp(-i * 9);
        for (let w = 0; w < r; w++) {
            let S = this.x[w] - p, M = this.y[w] - g, _ = this.z[w] - m, T = (S * o.x + _ * o.z) * x + d - 0.5, E = (S * l.x + M * l.y + _ * l.z) * x + d - 0.5, k = (S * t.x + M * t.y + _ * t.z) * x * 0.7 + v + 0.35, z = T | 0, D = E | 0, R = k | 0, I = 1;
            if (!(T < 0 ||
                E < 0 ||
                k < 0 ||
                z >= Ji - 1 ||
                D >= Ji - 1 ||
                R >= vh - 1)) {
                let C = T - z, A = E - D, L = k - R, O = (R * Ji + D) * Ji + z, N = O + b, H = n[O] * (1 - C) * (1 - A) +
                    n[O + 1] * C * (1 - A) +
                    n[O + Ji] * (1 - C) * A +
                    n[O + Ji + 1] * C * A, q = n[N] * (1 - C) * (1 - A) +
                    n[N + 1] * C * (1 - A) +
                    n[N + Ji] * (1 - C) * A +
                    n[N + Ji + 1] * C * A, K = H + (q - H) * L;
                I = 0.8 * Math.exp(-K * 0.85) + 0.2 * Math.exp(-K * 0.16);
            }
            this.sn[w] += (I - this.sn[w]) * (this.age[w] < 0.05 ? 1 : y);
        }
    }
    write(t) {
        let e = this.n, i = t.cam.x, n = t.cam.y, r = t.cam.z, o = t.dir.x, a = t.dir.y, l = t.dir.z, h = this.cnt, c = this.key, f = this.aP.array, u = this.aC.array, p = this.aM.array, g = this.aS.array, m = this.cut, d = this.big, v = 0, x = 0;
        h.fill(0);
        let b = t.car.x - i, y = t.car.y + 0.5 - n, w = t.car.z - r, S = b * b + y * y + w * w || 1;
        for (let _ = 0; _ < e; _++) {
            let T = this.x[_] - i, E = this.y[_] - n, k = this.z[_] - r, z = T * o + E * a + k * l, D = this.r[_];
            if (((c[_] = -1), z < -D))
                continue;
            let R = Math.sqrt(T * T + E * E + k * k), I = this.age[_] / this.life[_], C = this.al[_] *
                Math.min(1, this.age[_] / this.fi[_] + 0.05) *
                Math.pow(1 - I, 1.25) *
                Math.pow(this.r0[_] / D, 0.62), A = (R - 0.9 - D * 0.22) / 1.9;
            if (((C *= A <= 0 ? 0 : A >= 1 ? 1 : A * A * (3 - 2 * A)), t.chase > 0)) {
                let H = (T * b + E * y + k * w) / S;
                if (H > 0 && H < 1.02) {
                    let q = Math.hypot(T - b * H, E - y * H, k - w * H);
                    C *=
                        1 -
                            t.chase *
                                0.8 *
                                (1 - Math.min(1, Math.max(0, (q - 0.3 - D * 0.3) / 1.1)));
                }
            }
            if (C < m)
                continue;
            C *= Math.min(1, (C - m) / m);
            let L = (D * D * 0.55 * t.k * t.k) / (Math.max(z, 0.5) ** 2 * t.aspect), O = Math.min(1, L);
            if (O < 3e-7 ||
                (L > d && ((C *= Math.max(0, 1 - (L - d) / (d * 1.2))), C < m)))
                continue;
            ((v += O), (this.near[_] = C));
            let N = Math.min(dm - 1, Math.max(0, (Math.log2(Math.max(z, 0.5) + 1) * 220) | 0));
            ((c[_] = N), h[N]++, x++);
        }
        ((this.layers = v),
            (this.cut = Math.max(0.003, Math.min(0.05, m * (v > this.budget ? 1.06 : 0.98)))),
            (this.big = Math.max(0.1, Math.min(1.2, d * (v > this.budget ? 0.94 : 1.02)))));
        let M = 0;
        for (let _ = dm - 1; _ >= 0; _--) {
            let T = h[_];
            ((h[_] = M), (M += T));
        }
        for (let _ = 0; _ < e; _++) {
            if (c[_] < 0)
                continue;
            let T = h[c[_]]++ * 4, E = this.st[_];
            ((f[T] = this.x[_]),
                (f[T + 1] = this.y[_]),
                (f[T + 2] = this.z[_]),
                (f[T + 3] = this.r[_]),
                (u[T] = this.cr[_]),
                (u[T + 1] = this.cg[_]),
                (u[T + 2] = this.cb[_]),
                (u[T + 3] = this.near[_]),
                (p[T] = this.rot[_]),
                (p[T + 1] = this.va[_]),
                (p[T + 2] = Math.min(1, (this.age[_] / this.life[_]) * 1.1)),
                (p[T + 3] = this.sn[_]),
                (g[T] = this.vx[_] * E),
                (g[T + 1] = this.vy[_] * E),
                (g[T + 2] = this.vz[_] * E),
                (g[T + 3] = 0));
        }
        this.geo.instanceCount = x;
        for (let _ of [this.aP, this.aC, this.aM, this.aS])
            (_.clearUpdateRanges(),
                _.addUpdateRange(0, x * 4),
                (_.needsUpdate = !0));
    }
    dispose() {
        (this.geo.dispose(), this.mat.dispose());
    }
};
__ctx.md = class {
    constructor(t) {
        ((this.max = t), (this.n = 0));
        let e = (l) => new Float32Array(t * l);
        ((this.p = e(3)),
            (this.v = e(3)),
            (this.w = e(4)),
            (this.s = e(3)),
            (this.c = e(3)),
            (this.t = e(1)),
            (this.l = e(1)),
            (this.gh = e(1)),
            (this.rs = e(1)),
            (this.b = e(1)),
            (this.tick = 0));
        let i = new __ctx.Mc(1, 1), n = i.attributes.position;
        for (let l = 0; l < n.count; l++) {
            let h = n.getX(l), c = n.getY(l), f = n.getZ(l), u = 0.72 +
                0.5 *
                    __ctx.Rn(Math.round(h * 9), Math.round(c * 9) + 40, Math.round(f * 9) + 90);
            n.setXYZ(l, h * u, c * u * 0.8, f * u);
        }
        i.computeVertexNormals();
        let r = (this.geo = new __ctx.Yi());
        (r.setAttribute("position", n),
            r.setAttribute("normal", i.attributes.normal));
        let o = (l, h) => {
            let c = new __ctx.ui(new Float32Array(t * h), h);
            return (c.setUsage(__ctx.Si), r.setAttribute(l, c), c);
        };
        ((this.aP = o("iP", 3)),
            (this.aS = o("iS", 3)),
            (this.aR = o("iR", 4)),
            (this.aC = o("iC", 3)),
            (this.aV = o("iV", 3)),
            (r.instanceCount = 0));
        let a = (this.mat = new __ctx.rn({ roughness: 0.9 }));
        ((this.uV = { value: new __ctx._t() }),
            (a.onBeforeCompile = (l) => {
                ((l.uniforms.uCamV = this.uV),
                    (l.vertexShader =
                        `attribute vec3 iP, iS, iC, iV; attribute vec4 iR; varying vec3 vC; uniform vec3 uCamV;
vec3 rotq(vec3 v, vec4 q){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
` +
                            l.vertexShader
                                .replace("#include <beginnormal_vertex>", "vec3 objectNormal = normalize(rotq(normal / max(iS, vec3(1e-4)), iR)); vC = iC; if (min(iC.x, iC.z) > .7) objectNormal = normalize(objectNormal + vec3(0., 1.6, 0.));")
                                .replace("#include <begin_vertex>", "vec3 transformed = rotq(position * iS, iR); { vec3 rv = iV - uCamV; float L = length(rv); if (L > .5) { vec3 d = rv / L; float a = max(iS.x, max(iS.y, iS.z)); transformed += d * dot(transformed, d) / a * min(L * .0045, a * 2.2); } } transformed += iP;")),
                    (l.fragmentShader =
                        `varying vec3 vC;
` +
                            l.fragmentShader.replace("#include <map_fragment>", "diffuseColor.rgb = vC;")));
            }),
            (a.customProgramCacheKey = () => "fx-bits"),
            __ctx.dn(a),
            (this.mesh = new __ctx.Xe(r, a)),
            (this.mesh.frustumCulled = !1),
            (this.mesh.castShadow = !1),
            (this.mesh.receiveShadow = !0),
            (this.mesh.name = "fx_bits"));
    }
    add(t, e, i, n, r, o, a, l, h = 3, c = 1, f = 1, u = 0.35) {
        let p = this.n;
        p >= this.max ? (p = (Math.random() * this.max) | 0) : this.n++;
        let g = p * 3, m = p * 4;
        ((this.p[g] = t),
            (this.p[g + 1] = e),
            (this.p[g + 2] = i),
            (this.v[g] = n),
            (this.v[g + 1] = r),
            (this.v[g + 2] = o));
        let d = Math.random() * 6.283, v = Math.random() * 2 - 1, x = Math.sqrt(1 - v * v);
        ((this.w[m] = Math.cos(d) * x),
            (this.w[m + 1] = v),
            (this.w[m + 2] = Math.sin(d) * x),
            (this.w[m + 3] = (Math.random() - 0.5) * 60),
            (this.s[g] = a * (0.7 + 0.6 * Math.random())),
            (this.s[g + 1] = a * c * (0.6 + 0.5 * Math.random())),
            (this.s[g + 2] = a * f));
        let b = 0.75 + 0.5 * Math.random();
        ((this.c[g] = l.r * b),
            (this.c[g + 1] = l.g * b),
            (this.c[g + 2] = l.b * b),
            (this.t[p] = 0),
            (this.l[p] = h * (0.7 + 0.6 * Math.random())),
            (this.gh[p] = -1e9),
            (this.rs[p] = Math.random() * 6),
            (this.b[p] = u));
    }
    kill(t) {
        let e = --this.n;
        if (t !== e) {
            for (let i of ["p", "v", "s", "c"])
                for (let n = 0; n < 3; n++)
                    this[i][t * 3 + n] = this[i][e * 3 + n];
            for (let i = 0; i < 4; i++)
                this.w[t * 4 + i] = this.w[e * 4 + i];
            for (let i of ["t", "l", "gh", "rs", "b"])
                this[i][t] = this[i][e];
        }
    }
    clear() {
        ((this.n = 0), (this.geo.instanceCount = 0));
    }
    update(t, e, i) {
        (this.tick++, this.uV.value.copy(i));
        let n = this.p, r = this.v, o = this.w;
        for (let p = 0; p < this.n; p++) {
            if ((this.t[p] += t) > this.l[p]) {
                this.kill(p--);
                continue;
            }
            let g = p * 3;
            if (!(o[p * 4 + 3] === 0) && t > 0) {
                r[g + 1] -= 9.81 * t;
                let d = Math.abs(r[g]) + Math.abs(r[g + 1]) + Math.abs(r[g + 2]), v = 1 - Math.min(0.2, 0.012 * d * t);
                ((r[g] *= v),
                    (r[g + 1] *= v),
                    (r[g + 2] *= v),
                    (n[g] += r[g] * t),
                    (n[g + 1] += r[g + 1] * t),
                    (n[g + 2] += r[g + 2] * t),
                    (this.rs[p] += o[p * 4 + 3] * t),
                    (this.gh[p] < -1e8 ||
                        (((p + this.tick) & 3) === 0 && r[g + 1] < 2)) &&
                        (this.gh[p] = e(n[g], n[g + 2])));
                let x = this.gh[p] + this.s[g + 1] * 0.5;
                if (n[g + 1] < x && r[g + 1] < 0) {
                    n[g + 1] = x;
                    let b = this.b[p];
                    r[g + 1] > -0.7
                        ? ((r[g] *= 0.55),
                            (r[g + 2] *= 0.55),
                            (r[g + 1] = 0),
                            (o[p * 4 + 3] *= 0.5),
                            Math.abs(r[g]) + Math.abs(r[g + 2]) < 0.25 &&
                                (o[p * 4 + 3] = 0))
                        : ((r[g + 1] *= -b * (0.6 + 0.6 * Math.random())),
                            (r[g] = r[g] * 0.62 + (Math.random() - 0.5) * d * 0.1),
                            (r[g + 2] = r[g + 2] * 0.62 + (Math.random() - 0.5) * d * 0.1),
                            (o[p * 4 + 3] *= 0.7),
                            b < 0.12 && (this.t[p] = Math.max(this.t[p], this.l[p] - 0.5)));
                }
            }
        }
        let a = this.n, l = this.aP.array, h = this.aS.array, c = this.aR.array, f = this.aC.array, u = this.aV.array;
        for (let p = 0; p < a; p++) {
            let g = p * 3, m = p * 4, d = Math.min(1, (this.l[p] - this.t[p]) * 3), v = this.rs[p] * 0.5, x = Math.sin(v);
            for (let b = 0; b < 3; b++)
                ((l[g + b] = n[g + b]),
                    (h[g + b] = this.s[g + b] * d),
                    (f[g + b] = this.c[g + b]),
                    (u[g + b] = r[g + b]),
                    (c[m + b] = o[m + b] * x));
            c[m + 3] = Math.cos(v);
        }
        ((this.geo.instanceCount = a), (this.mesh.visible = a > 0));
        for (let p of [this.aP, this.aS, this.aR, this.aC, this.aV])
            (p.clearUpdateRanges(),
                p.addUpdateRange(0, a * p.itemSize),
                (p.needsUpdate = !0));
    }
    dispose() {
        (this.geo.dispose(), this.mat.dispose());
    }
};
__ctx.gd = class {
    constructor(t, e) {
        ((this.max = e), (this.n = 0), (this.head = 0));
        let i = (o) => new Float32Array(e * o);
        ((this.p = i(3)),
            (this.v = i(3)),
            (this.c = i(4)),
            (this.k = i(4)),
            (this.t = i(1)),
            (this.l = i(1).fill(-1)),
            (this.g = i(1)),
            (this.tick = 0));
        let n = (this.geo = new __ctx.Yi());
        (n.setAttribute("position", new __ctx.qe(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)),
            n.setIndex([0, 1, 2, 0, 2, 3]));
        let r = (o, a) => {
            let l = new __ctx.ui(new Float32Array(e * a), a);
            return (l.setUsage(__ctx.Si), n.setAttribute(o, l), l);
        };
        ((this.aP = r("iP", 4)),
            (this.aV = r("iV", 4)),
            (this.aC = r("iC", 4)),
            (n.instanceCount = 0),
            (this.uV = { value: new __ctx._t() }),
            (this.mat = Sr(t, {
                uniforms: { uCamV: this.uV },
                vertexShader: `attribute vec4 iP, iV, iC; uniform vec3 uCamV; uniform vec2 uRes; ${__ctx.Bl} varying vec2 vU; varying vec4 vC; varying float vL;
      void main(){ vec3 c = iP.xyz, V = c - uCam; float d = length(V); V /= max(d, 1e-3); vec3 rv = iV.xyz - uCamV * .85; float px = d / (projectionMatrix[1][1] * max(uRes.y, 540.) * .5); vec3 half_ = rv * (iC.a > 1. ? .0075 : .0036); half_ -= V * dot(half_, V); float L = length(half_); vec3 dir = L > 1e-4 ? half_ / L : vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        float w = max(iP.w, px * .62), thin = iP.w / w; L = min(L, .5) + w; // sparks burn a longer line into the picture
        vec3 side = normalize(cross(dir, V)); vec3 p = c + dir * position.x * L + side * position.y * w; vL = L / w; vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        float mu = dot(V, uSunDir), sh = airShadow(c), shine = iV.w; vec3 sky = skyAmb(c); vec3 lit = iC.rgb * (uSunC * .3183 * sh * (mix(.8, .35, shine) + shine * 5. * pow(max(mu, 0.), 6.) + shine * .9) + sky * mix(1., 1.4, shine) + lampAir(c) * .32 * (1. + shine));
        float glow = max(iC.a - 1., 0.), a = iC.a > 1. ? 0. : iC.a; float sp = clamp(thin * w / L * 1.7 + .06, 0., 1.); a *= sp * mix(1., thin, .8); float near = smoothstep(.35, 1.1, d); vC = vec4(iC.a > 1. ? iC.rgb * glow * mix(1., thin, .7) : lit * a, a) * near; float T = exp(-fogOD(uCam, c - uCam, d)); vC.rgb = vC.rgb * T + fogIn(V) * (1. - T) * vC.a; vFogW = c; }`,
                fragmentShader: `${__ctx.Fo} varying vec2 vU; varying vec4 vC; varying float vL; void main(){ float x = max(abs(vU.x) * vL - (vL - 1.), 0.), r = x * x + vU.y * vU.y; if (r > 1.) discard; float a = (1. - r * r) * softFade(.04); if (a < .003) discard; gl_FragColor = vC * a; }`,
            })),
            (this.mesh = new __ctx.Xe(n, this.mat)),
            (this.mesh.frustumCulled = !1),
            (this.mesh.renderOrder = 5));
    }
    add(t, e, i, n, r, o, a, l, h, c, f = 0, u = 0, p = 0.6, g = 9.81) {
        let m = this.head;
        ((this.head = (m + 1) % this.max),
            (this.n = Math.min(this.max, this.n + 1)));
        let d = m * 3, v = m * 4;
        ((this.p[d] = t),
            (this.p[d + 1] = e),
            (this.p[d + 2] = i),
            (this.v[d] = n),
            (this.v[d + 1] = r),
            (this.v[d + 2] = o),
            (this.c[v] = l.r),
            (this.c[v + 1] = l.g),
            (this.c[v + 2] = l.b),
            (this.c[v + 3] = h),
            (this.k[v] = a),
            (this.k[v + 1] = f),
            (this.k[v + 2] = u),
            (this.k[v + 3] = p),
            (this.t[m] = 0),
            (this.l[m] = c),
            (this.g[m] = g));
    }
    clear() {
        (this.l.fill(-1), (this.n = this.head = 0), (this.geo.instanceCount = 0));
    }
    update(t, e, i) {
        (this.uV.value.copy(i), this.tick++);
        let n = 0, r = this.p, o = this.v, a = this.aP.array, l = this.aV.array, h = this.aC.array;
        for (let c = 0; c < this.n; c++) {
            if (this.t[c] >= this.l[c])
                continue;
            let f = c * 3, u = c * 4;
            this.t[c] += t;
            let p = Math.exp(-this.k[u + 3] * t);
            if (((o[f] *= p),
                (o[f + 1] = o[f + 1] * p - this.g[c] * t),
                (o[f + 2] *= p),
                (r[f] += o[f] * t),
                (r[f + 1] += o[f + 1] * t),
                (r[f + 2] += o[f + 2] * t),
                t > 0 &&
                    o[f + 1] < 0 &&
                    ((c + this.tick) & 3) === 0 &&
                    r[f + 1] < e(r[f], r[f + 2])))
                if (this.k[u + 2] > 0 && o[f + 1] < -1)
                    ((o[f + 1] *= -0.4), (r[f + 1] += 0.02));
                else {
                    this.t[c] = this.l[c];
                    continue;
                }
            let g = n * 4, m = 1 - this.t[c] / this.l[c];
            ((a[g] = r[f]),
                (a[g + 1] = r[f + 1]),
                (a[g + 2] = r[f + 2]),
                (a[g + 3] = this.k[u]),
                (l[g] = o[f]),
                (l[g + 1] = o[f + 1]),
                (l[g + 2] = o[f + 2]),
                (l[g + 3] = this.k[u + 1]));
            let d = this.k[u + 2];
            h[g] = this.c[u];
            let v = d > 0 ? m : 1;
            ((h[g + 1] = this.c[u + 1] * (0.3 + 0.7 * v)),
                (h[g + 2] = this.c[u + 2] * v * v),
                (h[g + 3] =
                    d > 0
                        ? 1 + d * m * m
                        : Math.min(1, this.c[u + 3] * Math.min(1, m * 2.5))),
                n++);
        }
        ((this.geo.instanceCount = n), (this.mesh.visible = n > 0));
        for (let c of [this.aP, this.aV, this.aC])
            (c.clearUpdateRanges(),
                c.addUpdateRange(0, n * 4),
                (c.needsUpdate = !0));
    }
    dispose() {
        (this.geo.dispose(), this.mat.dispose());
    }
};
var kn = 7;
__ctx.vd = class {
    constructor(t) {
        ((this.rows = t),
            (this.ribs = []),
            (this.group = new __ctx.tn()),
            (this.group.name = "fx_tracks"),
            (this.mat = new __ctx.Xi({
                transparent: !0,
                depthWrite: !1,
                polygonOffset: !0,
                polygonOffsetFactor: -3,
                polygonOffsetUnits: -6,
                blending: __ctx.cr,
                blendSrc: __ctx.df,
                blendDst: __ctx.uf,
                blendSrcAlpha: __ctx.il,
                blendDstAlpha: __ctx.Ts,
                side: __ctx.Mi,
                defines: { USE_FOG: "" },
                uniforms: {
                    ...__ctx.Ge,
                    uNoiseT: { value: __ctx.Qs() },
                    uSnow: { value: 0 },
                    uRowMax: { value: t },
                    uHead: { value: [0, 0, 0, 0] },
                    fogColor: { value: new __ctx.Ae() },
                    fogDensity: { value: 0 },
                },
                vertexShader: "attribute vec4 aT; attribute vec3 aD; uniform float uHead[4], uRowMax; uniform mat4 uInvView; varying vec2 vU; varying float vS, vK, vF; varying vec3 vP, vD; void main(){ vP = position; vec4 mv = viewMatrix * vec4(position, 1.); float d = -mv.z; mv.xyz *= 1. - .0009; gl_Position = projectionMatrix * mv; vU = aT.xy; vS = aT.z; vK = floor(aT.w / 8.); float w = mod(aT.w, 8.); float head = w < .5 ? uHead[0] : w < 1.5 ? uHead[1] : w < 2.5 ? uHead[2] : uHead[3]; vF = clamp((aD.z + uRowMax - 2. - head) / (uRowMax * .25), 0., 1.) * smoothstep(170., 60., d); vD = vec3(aD.x, 0., aD.y); }",
                fragmentShader: `#include <fog_pars_fragment>
      uniform sampler2D uNoiseT; uniform float uSnow; varying vec2 vU; varying float vS, vK, vF; varying vec3 vP, vD;
      // vU.x metres across from the middle of the tyre, vU.y metres along; vS slide 0..1; vK surface
      float bx(float x, float w, float a){ return smoothstep(w + a, w - a, abs(x)); }
      void main(){ if (vF < .01) discard;
        float x = vU.x, y = vU.y, px = max(fwidth(x), 1e-4), py = fwidth(y), fine = smoothstep(.030, .012, max(px, py)); vec4 n = texture2D(uNoiseT, vec2(x * .9, y * .35)), m = texture2D(uNoiseT, vP.xz * 1.9), l = texture2D(uNoiseT, vP.xz * .23), st = texture2D(uNoiseT, vec2(y * .22, x * 2.6)); float hw = .098 + .035 * vS, wob = (m.r - .5) * .022, tyre = smoothstep(hw + .014 + px, hw - .012 - px, abs(x) + wob), ridge = exp(-pow((abs(x) - hw - .030) / (.022 + .012 * vS + px), 2.)) * (.45 + .9 * m.g);
        float r = fract(y / .056 + abs(x) * 6.), g = abs(r - .5) * 2., tread = smoothstep(.40, .62, g) * step(.012, abs(x)), h = mix(.5, tread * bx(x, hw, .01), fine * (1. - vS * .85));
        bool snow = vK > 2.5 && vK < 5.5; float dark, relief; if (snow) { dark = mix(.93, .80, smoothstep(.3, 1.2, vK - 3.)) - .10 * vS; if (vK > 3.5 && vK < 4.5) dark = 1.10; relief = 1.; } else { dark = vK > 5.5 && vK < 6.5 ? .82 - .3 * vS : mix(.92, .76, clamp(vS * 1.1, 0., 1.)) + (l.g - .5) * .22 + (m.a - .5) * .14; relief = .5; }
        float smear = mix(1., .82 + .36 * st.a, vS * .9), f = 1.; f = mix(f, dark * smear * (1. + (h - .5) * -.16 * relief) * (.94 + .12 * m.g), tyre * (.55 + .45 * l.r + .3 * vS)); f *= 1. + ridge * (snow ? .08 : .06) * (.4 + vS);
        float s = sign(x) * dot(normalize(vD + 1e-5), uSunDir) * (1. - uSunDir.y); f *= 1. + relief * s * ridge * (snow ? .45 : .28) * (.5 + .6 * vS) * smoothstep(.06, .02, px); // side of the little berm that faces the sun
        float T = exp(-fogOD(uCam, vP - uCam, length(vP - uCam))), k = vF * T * min(1., vS * .5 + (vK > 3.5 && vK < 4.5 ? .35 : .75)); vec3 c = mix(vec3(1.), snow ? vec3(f) * mix(vec3(1.), vec3(.965, .99, 1.02), tyre) : vec3(f) * mix(vec3(1.), vec3(1., .975, .94), tyre), k); gl_FragColor = vec4(clamp(c, 0., 1.9) * .5, 1.); }`,
            })));
        for (let e = 0; e < 4; e++) {
            let i = new __ctx.Ci(), n = t * kn, r = new __ctx.qe(new Float32Array(n * 3), 3), o = new __ctx.qe(new Float32Array(n * 4), 4), a = new __ctx.qe(new Float32Array(n * 3), 3), l = new __ctx.qe(new Uint16Array(t * (kn - 1) * 6), 1);
            for (let c of [r, o, a, l])
                c.setUsage(__ctx.Si);
            (i.setAttribute("position", r),
                i.setAttribute("aT", o),
                i.setAttribute("aD", a),
                i.setIndex(l));
            let h = new __ctx.Xe(i, this.mat);
            ((h.frustumCulled = !1),
                (h.renderOrder = 1 + e * 0.01),
                (h.receiveShadow = !1),
                this.group.add(h),
                this.ribs.push({
                    g: i,
                    pos: r,
                    t: o,
                    d: a,
                    ix: l,
                    seq: 0,
                    on: !1,
                    x: 0,
                    z: 0,
                    len: 0,
                    s: 0,
                }));
        }
        ((this.o = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0 }), (this.step = 0.2));
    }
    clear() {
        for (let t of this.ribs)
            ((t.seq = 0),
                (t.on = !1),
                t.ix.array.fill(0),
                t.ix.clearUpdateRanges(),
                (t.ix.needsUpdate = !0),
                t.t.array.fill(0));
        this.mat.uniforms.uHead.value.fill(0);
    }
    lift(t) {
        this.ribs[t].on = !1;
    }
    put(t, e, i, n, r, o, a) {
        let l = this.ribs[t], h = e - l.x, c = i - l.z, f = Math.hypot(h, c);
        if ((l.on && f < this.step) || (f > 3 && (l.on = !1), f < 0.001))
            return;
        if (r === 7) {
            ((l.on = !1), (l.x = e), (l.z = i));
            return;
        }
        ((h /= f), (c /= f), l.on || ((l.dx = h), (l.dz = c)));
        let u = l.dx * 0.4 + h * 0.6, p = l.dz * 0.4 + c * 0.6, g = Math.hypot(u, p) || 1, m = -p / g, d = u / g;
        ((l.dx = u / g), (l.dz = p / g), (l.len = l.on ? l.len + f : 0));
        let v = l.seq % this.rows, x = Math.min(1, Math.max(0, (n - 1.2) / 7));
        l.s += (x - l.s) * 0.5;
        let b = this.o, y = l.pos.array, w = l.t.array, S = l.d.array, M = o * 1.9;
        for (let z = 0; z < kn; z++) {
            let D = ((z / (kn - 1)) * 2 - 1) * M, R = v * kn + z, I = e + m * D, C = i + d * D;
            (a(I, C, b),
                (y[R * 3] = I + b.nx * 0.012),
                (y[R * 3 + 1] = b.h + 0.012),
                (y[R * 3 + 2] = C + b.nz * 0.012),
                (w[R * 4] = (D / o) * 0.098),
                (w[R * 4 + 1] = l.len % 500),
                (w[R * 4 + 2] = l.s),
                (w[R * 4 + 3] = r * 8 + t),
                (S[R * 3] = m),
                (S[R * 3 + 1] = d),
                (S[R * 3 + 2] = l.seq));
        }
        let _ = l.ix.array, T = v * (kn - 1) * 6, E = (v + this.rows - 1) % this.rows, k = ((v + 1) % this.rows) * (kn - 1) * 6;
        for (let z = 0; z < kn - 1; z++) {
            let D = E * kn + z, R = v * kn + z, I = T + z * 6;
            if (l.on)
                ((_[I] = D),
                    (_[I + 1] = R),
                    (_[I + 2] = D + 1),
                    (_[I + 3] = D + 1),
                    (_[I + 4] = R),
                    (_[I + 5] = R + 1));
            else
                for (let C = 0; C < 6; C++)
                    _[I + C] = 0;
            for (let C = 0; C < 6; C++)
                _[k + z * 6 + C] = 0;
        }
        (l.pos.addUpdateRange(v * kn * 3, kn * 3),
            l.t.addUpdateRange(v * kn * 4, kn * 4),
            l.d.addUpdateRange(v * kn * 3, kn * 3),
            l.ix.addUpdateRange(T, (kn - 1) * 6),
            l.ix.addUpdateRange(k, (kn - 1) * 6),
            (l.dirty = !0),
            (l.on = !0),
            (l.x = e),
            (l.z = i),
            l.seq++,
            (this.mat.uniforms.uHead.value[t] = l.seq));
    }
    flush() {
        for (let t of this.ribs)
            t.dirty &&
                ((t.pos.needsUpdate =
                    t.t.needsUpdate =
                        t.d.needsUpdate =
                            t.ix.needsUpdate =
                                !0),
                    (t.dirty = !1));
    }
    dispose() {
        for (let t of this.ribs)
            t.g.dispose();
        this.mat.dispose();
    }
};
var Vx = {
    PAINT: [0.32, 0, 1, 5, 0.28, 0.55, 0],
    PLASTIC: [0.55, 0, 0, 9, 0.34, 0.6, 0],
    CLEAR: [0.1, 0, 0, 10, 0.34, 0.62, 0],
    METAL: [0.38, 0.85, 0, 20, 0.4, 0.62, 0.55],
    GLASS: [0.06, 0, 0, 13, 0.32, 0.62, 1],
    WOOD: [0.8, 0, 0, 8, 0.28, 0.5, 0.3],
    BARK: [0.95, 0, 1, 6, 0.12, 0.4, 0.25],
    STONE: [0.92, 0, 0, 24, 0.42, 0.66, 1],
    EARTH: [0.98, 0, 0, 20, 0.1, 0.42, 1],
    TURF: [0.98, 0, 1, 14, 0.08, 0.35, 0.8],
    SNOW: [0.85, 0, 0, 12, 0.06, 0.4, 1],
    RUBBER: [0.88, 0, 0, 11, 0.42, 0.5, 0.1],
    LEAF: [0.75, 0, 0, 1.25, 0, 0.2, 0],
    TWIG: [0.9, 0, 0, 4.2, 0.05, 0.25, 0.2],
}, wd = Object.keys(Vx), Hx = wd.length, ti = Object.fromEntries(wd.map((s, t) => [s, t])), xd = wd.map((s) => Vx[s]), QT = {
    PAINT: [0.17, 0.17, 0.165],
    BARK: [0.46, 0.29, 0.15],
    TURF: [0.075, 0.05, 0.032],
}, Fn = Math.random;
function yd(s, t, e) {
    let i = s.updateRanges[0];
    if (i) {
        let n = Math.max(i.start + i.count, e * 4 + 4);
        ((i.start = Math.min(i.start, t * 4)), (i.count = n - i.start));
    }
    else
        s.addUpdateRange(t * 4, (e - t + 1) * 4);
    s.needsUpdate = !0;
}
__ctx.bd = class {
    constructor(t, e) {
        ((this.max = e),
            (this.head = 0),
            (this.live = 0),
            (this.na = 0),
            (this.clock = 0),
            (this.instant = !1),
            (this.sw = 0),
            (this.tick = 0));
        let i = (g) => new Float32Array(e * g);
        ((this.v = i(3)),
            (this.w = i(3)),
            (this.gh = i(1)),
            (this.age = i(1)),
            (this.born = i(1)),
            (this.st = new Uint8Array(e)),
            (this.act = new Uint16Array(e)),
            (this.inA = new Uint8Array(e)),
            (this.kd = new Uint8Array(e)));
        let n = [], r = [], o = [], a = (g) => [Math.cos((g * Math.PI) / 3), Math.sin((g * Math.PI) / 3)], l = (g, m, d, v) => {
            let x = g < 0 ? [0, 0] : a(g);
            (n.push(x[0], m, x[1]), r.push(d, g < 0 ? 6 : g % 6), o.push(...v));
        };
        for (let g = 0; g < 6; g++) {
            let m = a(g + 0.5), d = [m[0], 0, m[1]];
            (l(-1, 1, 0, [0, 1, 0]),
                l(g + 1, 1, 0, [0, 1, 0]),
                l(g, 1, 0, [0, 1, 0]),
                l(-1, -1, 1, [0, -1, 0]),
                l(g, -1, 1, [0, -1, 0]),
                l(g + 1, -1, 1, [0, -1, 0]),
                l(g, -1, 2, d),
                l(g, 1, 2, d),
                l(g + 1, 1, 2, d),
                l(g, -1, 2, d),
                l(g + 1, 1, 2, d),
                l(g + 1, -1, 2, d));
        }
        let h = (this.geo = new __ctx.Yi());
        (h.setAttribute("position", new __ctx.qe(new Float32Array(n), 3)),
            h.setAttribute("normal", new __ctx.qe(new Float32Array(o), 3)),
            h.setAttribute("aF", new __ctx.qe(new Float32Array(r), 2)));
        let c = (g) => {
            let m = new __ctx.ui(new Float32Array(e * 4), 4);
            return (m.setUsage(__ctx.Si), h.setAttribute(g, m), m);
        };
        ((this.aP = c("iP")),
            (this.aS = c("iS")),
            (this.aR = c("iR")),
            (this.aC = c("iC")),
            (this.aV = c("iV")),
            (h.instanceCount = 0),
            (this.top = 0));
        let f = (this.mat = new __ctx.rn({ roughness: 0.8, flatShading: !0 }));
        this.uV = { value: new __ctx._t() };
        let u = { value: xd.map((g) => new __ctx.We(g[0], g[1], g[2], g[6])) }, p = { value: wd.map((g) => new __ctx._t(...(QT[g] || [0, 0, 0]))) };
        ((f.onBeforeCompile = (g) => {
            (Object.assign(g.uniforms, {
                uCamV: this.uV,
                uKind: u,
                uBack: p,
                uResD: t.uRes,
            }),
                (g.vertexShader =
                    `attribute vec4 iP, iS, iR, iC, iV; attribute vec2 aF; varying vec3 vC; varying vec4 vM; uniform vec3 uCamV, uBack[${Hx}]; uniform vec4 uKind[${Hx}]; uniform vec2 uResD;
      vec3 rotq(vec3 v, vec4 q){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); } float hd(float n){ return fract(sin(n * 91.345 + 7.13) * 47453.5453); }
` +
                        g.vertexShader
                            .replace("#include <beginnormal_vertex>", "int kd = int(iC.a + .5); vec4 kv = uKind[kd]; vec3 objectNormal = rotq(normal, iR);")
                            .replace("#include <begin_vertex>", `vec3 S = iS.xyz; float sd = iP.w, a_ = max(S.x, max(S.y, S.z)), dist = length(iP.xyz - cameraPosition), px = dist / (projectionMatrix[1][1] * max(uResD.y, 540.) * .5) * .75, keep = 1.;
        if (a_ < px) { keep = a_ / px; keep *= keep; S *= px / max(a_, 1e-5); } S.y = max(S.y, px * .22); // smaller than a pixel: fewer, not dimmer
        float lump = kv.w, c_ = aF.y, h1 = hd(c_ + sd * 57.), h2 = hd(c_ + 11. + sd * 83. + (aF.x > .5 && position.y < 0. ? 5. : 0.)); vec3 q = position;
        if (c_ < 5.5) { float an = (hd(c_ + 23. + sd * 41.) - .5) * .95, sn = sin(an), cs = cos(an); q.xz = vec2(cs * q.x - sn * q.z, sn * q.x + cs * q.z) * mix(.40 + .85 * h1, .62 + .5 * h2, lump); q.y *= mix(1., .35 + .6 * h2, lump); q.xz *= mix(1., .86, lump); } else q.y *= mix(1., 1.05, lump);
        vec3 transformed = q * S; transformed.y += (1. - lump) * (hd(sd * 31.) - .35) * .55 * (q.x * q.x * S.x + .4 * q.z * abs(q.z) * S.z) * iS.w; transformed = rotq(transformed, iR);
        vec3 rv = iV.xyz - uCamV; float L = length(rv) * iV.w; if (L > .5) { vec3 d = rv / length(rv); transformed += d * dot(transformed, d) / a_ * min(L * .0045, a_ * 2.5 + .01); } // a short exposure smears what is fast
        transformed = a_ < 1e-6 || hd(sd * 17.) > keep ? vec3(0., -1e4, 0.) : transformed + iP.xyz; float back = kv.z * step(.5, aF.x); vC = mix(iC.rgb, uBack[kd], back); vM = vec4(kv.x + .25 * back, kv.y, iC.a, sd);`)),
                (g.fragmentShader =
                    `varying vec3 vC; varying vec4 vM;
` +
                        g.fragmentShader
                            .replace("#include <map_fragment>", "diffuseColor.rgb = vC;")
                            .replace("#include <roughnessmap_fragment>", "float roughnessFactor = vM.x;")
                            .replace("#include <metalnessmap_fragment>", "float metalnessFactor = vM.y;")
                            .replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
if (vM.z > ${ti.SNOW - 0.5} && vM.z < ${ti.SNOW + 0.5}) normal = normalize(normal * .45 + viewMatrix[1].xyz); else if (vM.z > ${ti.LEAF - 0.5}) normal = normalize(normal + viewMatrix[1].xyz * .5);`)));
        }),
            (f.customProgramCacheKey = () => "fx-debris"),
            __ctx.dn(f),
            (this.mesh = new __ctx.Xe(h, f)),
            (this.mesh.frustumCulled = !1),
            (this.mesh.receiveShadow = !0),
            (this.mesh.visible = !1),
            (this.mesh.name = "fx_debris"),
            (this.g = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 }),
            (this.lo = e),
            (this.hi = -1),
            (this.alo = e),
            (this.ahi = -1));
    }
    add(t, e, i, n, r, o, a, l, h, c, f, u, p, g = 0.5, m = 22) {
        let d = this.head;
        ((this.head = (d + 1) % this.max), d >= this.top && (this.top = d + 1));
        let v = d * 3, x = d * 4, b = this.aP.array, y = this.aS.array, w = this.aC.array, S = this.aR.array, M = this.aV.array, _ = 0.82 + 0.36 * Fn();
        (this.st[d] === 0 && this.live++,
            (b[x] = e),
            (b[x + 1] = i),
            (b[x + 2] = n),
            (b[x + 3] = Fn()),
            (y[x] = l),
            (y[x + 1] = h),
            (y[x + 2] = c),
            (y[x + 3] = g),
            (w[x] = f * _),
            (w[x + 1] = u * _),
            (w[x + 2] = p * _),
            (w[x + 3] = t),
            (M[x] = r),
            (M[x + 1] = o),
            (M[x + 2] = a),
            (M[x + 3] = 1));
        let T = Fn() - 0.5, E = Fn() - 0.5, k = Fn() - 0.5, z = Fn() - 0.5, D = 1 / (Math.hypot(T, E, k, z) || 1);
        ((S[x] = T * D),
            (S[x + 1] = E * D),
            (S[x + 2] = k * D),
            (S[x + 3] = z * D));
        let R = this.v, I = this.w;
        ((R[v] = r),
            (R[v + 1] = o),
            (R[v + 2] = a),
            (I[v] = (Fn() - 0.5) * 2 * m),
            (I[v + 1] = (Fn() - 0.5) * 2 * m),
            (I[v + 2] = (Fn() - 0.5) * 2 * m),
            (this.gh[d] = -1e9),
            (this.age[d] = 0),
            (this.born[d] = this.clock),
            (this.kd[d] = t),
            this.inA[d] || ((this.inA[d] = 1), (this.act[this.na++] = d)),
            (this.st[d] = 1),
            d < this.alo && (this.alo = d),
            d > this.ahi && (this.ahi = d),
            this.instant && this.drop(d));
    }
    stick(t, e, i, n, r, o, a, l, h, c, f, u, p, g) {
        this.add(t, e, i, n, 0, 0, 0, a, l, h, c, f, u, p, 0);
        let m = (this.head - 1 + this.max) % this.max, d = m * 4, v = this.aR.array, x = Math.atan2(r, o) / 2, b = Math.sin(x), y = Math.cos(x), w = Math.SQRT1_2, S = w * y, M = w * b, _ = -w * b, T = w * y, E = Math.sin(g / 2), k = Math.cos(g / 2);
        ((v[d] = S * k - _ * E),
            (v[d + 1] = M * k + T * E),
            (v[d + 2] = _ * k + S * E),
            (v[d + 3] = T * k - M * E),
            this.rest(m),
            (this.aP.array[d] = e),
            (this.aP.array[d + 1] = i),
            (this.aP.array[d + 2] = n));
    }
    drop(t) {
        let e = this.aP.array, i = t * 4, n = t * 3, r = this.v, o = xd[this.kd[t]][3];
        this.ground(e[i], e[i + 2], this.g);
        let a = Math.max(0, e[i + 1] - this.g.h), l = Math.min((r[n + 1] +
            Math.sqrt(Math.max(0, r[n + 1] * r[n + 1] + 19.6 * a))) /
            9.81, 1.5) +
            (a / o) * 0.3, h = (l / (1 + (l * Math.hypot(r[n], r[n + 2]) * 9.81) / (o * o))) *
            (1.2 + Fn() * 0.5);
        ((e[i] += r[n] * h),
            (e[i + 2] += r[n + 2] * h),
            this.lie(t, 1),
            this.rest(t));
    }
    clear() {
        (this.st.fill(0),
            this.inA.fill(0),
            this.aS.array.fill(0),
            (this.live = this.na = this.top = this.head = 0),
            (this.geo.instanceCount = 0),
            (this.mesh.visible = !1),
            (this.alo = 0),
            (this.ahi = this.max - 1));
    }
    lie(t, e) {
        let i = t * 4, n = this.aP.array, r = this.aR.array, o = this.aS.array, a = this.g, l = xd[this.kd[t]][6], h = r[i], c = r[i + 1], f = r[i + 2], u = r[i + 3];
        this.ground(n[i], n[i + 2], a);
        let p = 2 * (h * c - u * f), g = 1 - 2 * (h * h + f * f), m = 2 * (c * f + u * h), d = p * a.nx + g * a.ny + m * a.nz < 0 ? -1 : 1, v = a.nx * d, x = a.ny * d, b = a.nz * d;
        if (l < 0.9) {
            let S = g * b - m * x, M = m * v - p * b, _ = p * x - g * v, T = 1 + p * v + g * x + m * b, E = 1 / Math.hypot(S, M, _, T);
            ((S *= E * e),
                (M *= E * e),
                (_ *= E * e),
                (T = T * E * e + 1 - e),
                (E = 1 / Math.hypot(S, M, _, T)),
                (S *= E),
                (M *= E),
                (_ *= E),
                (T *= E),
                (r[i] = T * h + S * u + M * f - _ * c),
                (r[i + 1] = T * c - S * f + M * u + _ * h),
                (r[i + 2] = T * f + S * c - M * h + _ * u),
                (r[i + 3] = T * u - S * h - M * c - _ * f));
        }
        let y = a.surf === 5 ? 0.5 : a.surf === 2 || a.surf === 3 ? 0.8 : 1, w = (l < 0.9
            ? o[i + 1] * 0.9 + 0.002
            : (o[i] + o[i + 1] + o[i + 2]) * 0.2) * y;
        n[i + 1] += (a.h + w - n[i + 1]) * e;
    }
    rest(t) {
        this.st[t] = 3;
        let e = t * 4;
        this.aV.array[e] =
            this.aV.array[e + 1] =
                this.aV.array[e + 2] =
                    this.aV.array[e + 3] =
                        0;
    }
    update(t, e, i, n, r) {
        if (((this.ground = e),
            (this.clock += t),
            this.tick++,
            this.uV.value.copy(i),
            !this.live && this.ahi < 0)) {
            this.mesh.visible = !1;
            return;
        }
        let o = this.aP.array, a = this.aR.array, l = this.aV.array, h = this.aS.array, c = this.v, f = this.w, u = this.g, p = this.alo, g = this.ahi;
        if (t > 0)
            for (let m = 0; m < this.na; m++) {
                let d = this.act[m], v = d * 4, x = d * 3, b = xd[this.kd[d]];
                if (this.st[d] === 0 || this.st[d] === 3) {
                    ((this.inA[d] = 0),
                        (this.act[m--] = this.act[--this.na]),
                        d < p && (p = d),
                        d > g && (g = d));
                    continue;
                }
                if ((d < p && (p = d),
                    d > g && (g = d),
                    (this.age[d] += t),
                    this.st[d] === 2)) {
                    (this.lie(d, Math.min(1, t * 16)),
                        this.age[d] > 0.3 && this.rest(d));
                    continue;
                }
                let y = b[3], w = y < 4 ? 0.8 : 0.1, S = n.x * w, M = n.z * w, _ = c[x] - S, T = c[x + 1] - 9.81 * t, E = c[x + 2] - M, k = Math.hypot(_, T, E), z = 1 / (1 + (9.81 / (y * y)) * k * t);
                if (((_ *= z), (T *= z), (E *= z), y < 4 && k < 6)) {
                    let yt = this.age[d] * (3 + 4 * o[v + 3]) + o[v + 3] * 40;
                    ((_ += Math.sin(yt) * 3.2 * t),
                        (E += Math.cos(yt * 0.83) * 3.2 * t));
                }
                ((c[x] = _ + S),
                    (c[x + 1] = T),
                    (c[x + 2] = E + M),
                    (o[v] += c[x] * t),
                    (o[v + 1] += T * t),
                    (o[v + 2] += c[x + 2] * t),
                    (l[v] = c[x]),
                    (l[v + 1] = T),
                    (l[v + 2] = c[x + 2]));
                let D = f[x] * t * 0.5, R = f[x + 1] * t * 0.5, I = f[x + 2] * t * 0.5, C = a[v], A = a[v + 1], L = a[v + 2], O = a[v + 3], N = C + D * O + R * L - I * A, H = A + R * O + I * C - D * L, q = L + I * O + D * A - R * C, K = O - D * C - R * A - I * L, W = 1 / Math.hypot(N, H, q, K);
                ((a[v] = N * W),
                    (a[v + 1] = H * W),
                    (a[v + 2] = q * W),
                    (a[v + 3] = K * W),
                    (this.gh[d] < -1e8 || ((d + this.tick) & 3) === 0) &&
                        (e(o[v], o[v + 2], u), (this.gh[d] = u.h)));
                let Y = (h[v] + h[v + 1] + h[v + 2]) * 0.28;
                if (o[v + 1] > this.gh[d] + Y ||
                    (e(o[v], o[v + 2], u), (this.gh[d] = u.h), o[v + 1] > u.h + Y))
                    continue;
                o[v + 1] = u.h + Y;
                let j = c[x] * u.nx + c[x + 1] * u.ny + c[x + 2] * u.nz;
                if (j > 0)
                    continue;
                let Z = u.surf === 2 || u.surf === 3 || u.surf === 7
                    ? 0.35
                    : u.surf === 5
                        ? 0.05
                        : u.surf === 1
                            ? 0.7
                            : 1, $ = -j > 0.55 ? b[4] * Z * (0.5 + Fn()) : 0, Q = u.surf === 4 ? 0.95 : b[5] * (Z < 0.5 ? 0.7 : 1), J = c[x] - j * u.nx, lt = c[x + 1] - j * u.ny, et = c[x + 2] - j * u.nz, B = Math.hypot(J, lt, et), xt = $ > 0 ? B * 0.12 : 0;
                if (((c[x] = J * Q - j * $ * u.nx + (Fn() - 0.5) * xt),
                    (c[x + 1] = lt * Q - j * $ * u.ny + Fn() * xt * 0.6),
                    (c[x + 2] = et * Q - j * $ * u.nz + (Fn() - 0.5) * xt),
                    $ > 0)) {
                    let yt = Math.min(30, 6 + B * 4);
                    ((f[x] = f[x] * 0.4 + (Fn() - 0.5) * yt),
                        (f[x + 1] = f[x + 1] * 0.4 + (Fn() - 0.5) * yt),
                        (f[x + 2] = f[x + 2] * 0.4 + (Fn() - 0.5) * yt));
                }
                else
                    ((f[x] *= 0.6),
                        (f[x + 1] *= 0.6),
                        (f[x + 2] *= 0.6),
                        B < 0.5 && ((this.st[d] = 2), (this.age[d] = 0)));
            }
        for (let m = 0; m < 24 && this.top; m++) {
            let d = (this.sw = (this.sw + 1) % this.top), v = d * 4;
            this.st[d] === 3 &&
                (this.clock - this.born[d] > 240 ||
                    Math.abs(o[v] - r.x) + Math.abs(o[v + 2] - r.z) > 420) &&
                ((this.st[d] = 0),
                    this.live--,
                    (h[v] = h[v + 1] = h[v + 2] = 0),
                    d < this.alo && (this.alo = d),
                    d > this.ahi && (this.ahi = d));
        }
        if (g >= p)
            for (let m of [this.aP, this.aR, this.aV])
                yd(m, p, g);
        if (this.ahi >= this.alo)
            for (let m of [this.aS, this.aC])
                yd(m, this.alo, this.ahi);
        ((this.alo = this.max),
            (this.ahi = -1),
            (this.geo.instanceCount = this.top),
            (this.mesh.visible = this.live > 0));
    }
    dispose() {
        (this.geo.dispose(), this.mat.dispose());
    }
};
var zs = {
    DROP: 0,
    TRAIL: 1,
    FURROW: 2,
    SCRATCH: 3,
    DIRT: 4,
    GLASS: 5,
    WET: 6,
};
__ctx.Md = class {
    constructor(t, e) {
        ((this.max = t),
            (this.head = 0),
            (this.top = 0),
            (this.lo = t),
            (this.hi = -1),
            (this.o = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 }),
            (this.ground = null));
        let i = (this.geo = new __ctx.Yi());
        (i.setAttribute("position", new __ctx.qe(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3)),
            i.setAttribute("normal", new __ctx.qe(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]), 3)),
            i.setIndex([0, 2, 1, 0, 3, 2]));
        let n = (l) => {
            let h = new __ctx.ui(new Float32Array(t * 4), 4);
            return (h.setUsage(__ctx.Si), i.setAttribute(l, h), h);
        };
        ((this.aA = n("iA")),
            (this.aB = n("iB")),
            (this.aH = n("iH")),
            (this.aK = n("iK")),
            (i.instanceCount = 0),
            (this.all = [this.aA, this.aB, this.aH, this.aK]));
        let r = (this.mat = new __ctx.rn({
            roughness: 0.5,
            transparent: !0,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -3,
            polygonOffsetUnits: -6,
            side: __ctx.Mi,
        })), o = { value: __ctx.Qs() }, a = { value: e ? 1 : 0 };
        ((r.onBeforeCompile = (l) => {
            ((l.uniforms.uNoiseT = o),
                (l.uniforms.uSnowS = a),
                (l.vertexShader =
                    `attribute vec4 iA, iB, iH, iK; varying vec4 vS; varying vec4 vQ; varying vec3 vW, vCol;
` +
                        l.vertexShader
                            .replace("#include <beginnormal_vertex>", "vec3 al = vec3(iB.x, (iH.y + iH.z - iH.x - iH.w) * .25, iB.y), ac = vec3(iB.z, (iH.z + iH.w - iH.x - iH.y) * .25, iB.w); vec3 objectNormal = normalize(cross(ac, al)); if (objectNormal.y < 0.) objectNormal = -objectNormal;")
                            .replace("#include <begin_vertex>", "float hh = position.z < 0. ? (position.x < 0. ? iH.x : iH.y) : (position.x < 0. ? iH.w : iH.z); vec3 transformed = iA.xyz + vec3(iB.x * position.x + iB.z * position.z, hh, iB.y * position.x + iB.w * position.z); vW = transformed; vQ = vec4(position.xz, length(iB.xy), length(iB.zw)); vS = vec4(iA.w, iK.x, floor(iK.y) / 100., fract(iK.y)); float c_ = iK.z; vCol = vec3(floor(c_ / 65536.), floor(mod(c_, 65536.) / 256.), mod(c_, 256.)) / 255.; vCol *= vCol;")
                            .replace("#include <project_vertex>", `#include <project_vertex>
{ vec4 q_ = mvPosition; q_.xyz *= 1. - .0009; gl_Position = projectionMatrix * q_; }`)),
                (l.fragmentShader =
                    `uniform sampler2D uNoiseT; uniform float uSnowS; varying vec4 vS, vQ; varying vec3 vW, vCol; float hd2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
` +
                        l.fragmentShader
                            .replace("#include <map_fragment>", `float kd = vS.x, sd = vS.y, k_ = vS.z, hgt = 0., rg = .5, al_ = 0.; vec2 q = vQ.xy, sz = vQ.zw, me = q * sz; float pxm = max(fwidth(vW.x) + fwidth(vW.z), 1e-4); vec4 n1 = texture2D(uNoiseT, vW.xz * 1.7 + sd), n2 = texture2D(uNoiseT, vW.xz * 7.3 + sd * 3.); vec3 co = vCol;
        if (kd < .5) { float r = length(q), e = .62 + .55 * (n1.r - .5) + .30 * (n2.r - .5); al_ = smoothstep(e + .16, e - .10, r); hgt = al_ * .002; rg = .10 + .35 * n2.g * (1. - uSnowS); al_ *= .9; }
        else if (kd < 1.5) { float w = .55 + .8 * (n1.r - .5) + .45 * (n2.r - .5), x = abs(q.y); al_ = smoothstep(w + .3, w - .15, x) * smoothstep(1., .8, abs(q.x)) * smoothstep(.12, .42, n2.r * .5 + n1.g * .6); rg = .14 + .35 * n2.g; hgt = al_ * .001; al_ *= .85; }
        else if (kd < 2.5) { float x = q.y + (n1.r - .5) * .55 + (n2.r - .5) * .3, a = abs(x) * (.8 + .5 * n1.g), ch = n2.g * .6 + n2.r * .5; float groove = smoothstep(.50, .20, a), berm = exp(-pow((a - .62) / .16, 2.)) * (.55 + ch); hgt = (berm * .55 - groove + (ch - .5) * .5) * min(sz.y, .16) * .55; al_ = clamp(groove * .95 + berm * .8 * smoothstep(.45, .8, ch), 0., 1.) * smoothstep(1., .78, a); al_ *= smoothstep(1.02, .92, abs(q.x)); co *= mix(.8, uSnowS > .5 ? .8 : .36, groove) * (.65 + .6 * ch); rg = .95; }
        else if (kd < 3.5) { float x = q.y * sz.y, l = texture2D(uNoiseT, vec2(q.x * sz.x * .22 + sd, x * 9. + sd * 7.)).a; al_ = smoothstep(.62, .86, l) * smoothstep(1., .5, abs(q.y)) * .75 * smoothstep(1., .85, abs(q.x)); rg = .4; }
        else if (kd < 4.5) { float r = length(q), d = n2.b * .75 + n1.b * .5; al_ = max(smoothstep(.30 + r * .55, .42 + r * .6, d + .25 * n1.r) , .55 * smoothstep(1., .15, r + (n1.r - .5) * .9)) * smoothstep(1., .72, r); hgt = d * .008; co *= .7 + .6 * n2.g; rg = .97; }
        else if (kd < 5.5) { float r = length(q); vec2 g_ = vW.xz * 150. + n2.rg * 1.2, c = mod(floor(g_), 511.); float h = hd2(c), fine = smoothstep(.011, .004, pxm), cover = .15 * smoothstep(1., .05, r + (n1.r - .5) * .9) * smoothstep(.30, .72, n2.g * .6 + n1.b * .5), o_ = length(fract(g_) - .5); al_ = mix(cover * .45, step(1. - cover, h) * smoothstep(.62, .40, o_), fine); co *= mix(.62, .25 + 1.05 * hd2(c + 7.), fine); rg = mix(.8, .16, fine); }
        else { float r = length(q), e = .60 + .55 * (n1.r - .5) + .16 * (n2.r - .5), wet = smoothstep(e + .07, e - .07, r); al_ = max(wet * .86, smoothstep(e + .30, e + .08, r + .1 * n2.g) * .55); hgt = n2.g * .0015 * (1. - wet); rg = mix(.6, .06, wet); }
        diffuseColor.rgb = co; diffuseColor.a *= al_ * k_; if (diffuseColor.a < .006) discard;`)
                            .replace("#include <roughnessmap_fragment>", "float roughnessFactor = rg;")
                            .replace("#include <aomap_fragment>", "reflectedLight.indirectSpecular *= kd > 5.5 ? .38 : 1.; // the car stands over a puddle and hides most of the sky")
                            .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec3 px_ = dFdx(-vViewPosition), py_ = dFdy(-vViewPosition), r1 = cross(py_, normal), r2 = cross(normal, px_); float dt_ = dot(px_, r1), f_ = smoothstep(.03, .006, pxm); normal = normalize(abs(dt_) * normal - sign(dt_) * f_ * (dFdx(hgt) * r1 + dFdy(hgt) * r2)); }`)));
        }),
            (r.customProgramCacheKey = () => "fx-spots"),
            __ctx.dn(r),
            (this.mesh = new __ctx.Xe(i, r)),
            (this.mesh.frustumCulled = !1),
            (this.mesh.receiveShadow = !0),
            (this.mesh.renderOrder = 1.1),
            (this.mesh.visible = !1),
            (this.mesh.name = "fx_spots"));
    }
    add(t, e, i, n, r, o, a, l) {
        let h = this.head;
        return ((this.head = (h + 1) % this.max),
            h >= this.top && (this.top = h + 1),
            this.put(h, t, e, i, n, r, o, a, l, Math.random()),
            h);
    }
    put(t, e, i, n, r, o, a, l, h, c) {
        let f = t * 4, u = this.aA.array, p = this.aB.array, g = this.aH.array, m = this.aK.array, d = this.o, v = Math.hypot(r, o) || 0.001, x = (-o / v) * a, b = (r / v) * a;
        this.ground(i, n, d);
        let y = d.h + 0.006;
        ((u[f] = i),
            (u[f + 1] = y),
            (u[f + 2] = n),
            (u[f + 3] = e),
            (p[f] = r),
            (p[f + 1] = o),
            (p[f + 2] = x),
            (p[f + 3] = b),
            this.ground(i - r - x, n - o - b, d),
            (g[f] = d.h + 0.006 - y),
            this.ground(i + r - x, n + o - b, d),
            (g[f + 1] = d.h + 0.006 - y),
            this.ground(i + r + x, n + o + b, d),
            (g[f + 2] = d.h + 0.006 - y),
            this.ground(i - r + x, n - o + b, d),
            (g[f + 3] = d.h + 0.006 - y),
            (m[f] = c),
            (m[f + 1] = Math.round(Math.min(1, l) * 100) + 0.5));
        let w = (S) => Math.round(Math.sqrt(Math.max(0, Math.min(1, S))) * 255);
        ((m[f + 2] = w(h.r) * 65536 + w(h.g) * 256 + w(h.b)),
            t < this.lo && (this.lo = t),
            t > this.hi && (this.hi = t));
    }
    clear() {
        (this.aB.array.fill(0),
            (this.head = this.top = 0),
            (this.lo = 0),
            (this.hi = this.max - 1),
            (this.geo.instanceCount = 0),
            (this.mesh.visible = !1));
    }
    flush() {
        if (((this.geo.instanceCount = this.top),
            (this.mesh.visible = this.top > 0),
            !(this.hi < this.lo))) {
            for (let t of this.all)
                yd(t, this.lo, this.hi);
            ((this.lo = this.max), (this.hi = -1));
        }
    }
    dispose() {
        (this.geo.dispose(), this.mat.dispose());
    }
};
var $T = (s, t = 0, e = 1) => (s < t ? t : s > e ? e : s), Fs = (s, t, e) => $T((s - t) / (e - t)), qx = ["FL", "FR", "RL", "RR"], xh = [0, 0, 0, 0, 0, 0, 0, 0], Wx = new WeakMap();
function tA(s) {
    let t = Wx.get(s);
    if (t)
        return t;
    let e = s.parts || {}, i = s.axles || {
        F: { z: 1.27, track: 1.6, r: 0.32 },
        R: { z: -1.27, track: 1.6, r: 0.32 },
    }, n = (s.size || [4.1])[0] / 2, r = (l, h, c, f, u) => {
        let p = e[l] && e[l].box;
        return p
            ? {
                x: (p.min[0] + p.max[0]) / 2,
                y: (p.min[1] + p.max[1]) / 2,
                z: (p.min[2] + p.max[2]) / 2,
                r: (p.max[0] - p.min[0]) / 2,
                lo: p.min[1],
                hi: p.max[1],
                f: p.max[2],
                b: p.min[2],
            }
            : {
                x: h,
                y: c,
                z: f,
                r: u,
                lo: c - 0.15,
                hi: c + 0.15,
                f: f + 0.15,
                b: f - 0.15,
            };
    }, o = e.bumper_F ? e.bumper_F.box.max[2] : n, a = e.bumper_R ? e.bumper_R.box.min[2] : -n;
    return ((t = {
        nose: o,
        tail: a,
        hood: r("bonnet", 0, 0.86, i.F.z, 0.6),
        radiator: r("radiator", 0, 0.46, o - 0.25, 0.4),
        engine: r("engine", 0, 0.5, i.F.z + 0.1, 0.28),
        gearbox: r("gearbox", 0.2, 0.4, i.F.z, 0.2),
        tank: r("fuel_cell", 0, 0.48, a + 0.45, 0.36),
        exhaust: r("exhaust", -0.35, 0.33, a + 0.1, 0.04),
        diff: r("diff_R", 0, 0.33, i.R.z, 0.15),
        wheel: qx.map((l, h) => {
            let c = h < 2 ? i.F : i.R, f = s.susp && s.susp[l], u = h & 1 ? -1 : 1;
            return {
                x: f ? f.hub[0] : (u * c.track) / 2,
                y: c.r,
                z: f ? f.hub[2] : c.z,
                r: c.r,
                sx: u,
                bx: f ? f.ball[0] : u * (c.track / 2 - 0.1),
                by: f ? f.ball[1] : 0.22,
            };
        }),
    }),
        Wx.set(s, t),
        t);
}
function Gx(s, t, e) {
    let i = 0;
    if (!s || !s.h)
        return 0;
    let n = tA(t), r = s.h, o = s.crush || xh, a = s.lost || xh, l = s.flat || xh, h = s.rub || xh, c = s.shred || xh, f = !s.dead && !s.stalled, u = (R, I, C, A, L, O = 0, N = -1) => {
        if (!(I > 0.01))
            return;
        let H = e[i] || (e[i] = { kind: "", k: 0, x: 0, y: 0, z: 0, r: 0, w: -1 });
        (i++,
            (H.kind = R),
            (H.k = I > 1 ? 1 : I),
            (H.x = C),
            (H.y = A),
            (H.z = L),
            (H.r = O),
            (H.w = N));
    }, p = Math.max(0.35, 1 - (o[0] || 0) / Math.max(0.6, n.nose - 0.9)), g = Math.max(0.35, 1 - (o[1] || 0) / Math.max(0.6, -n.tail - 0.9)), m = (R) => (R > 0.9 ? 0.9 + (R - 0.9) * p : R), d = (R) => (R < -0.9 ? -0.9 + (R + 0.9) * g : R), v = s.temp ?? 88, x = s.coolant ?? 1, b = r.radiator || 0, y = r.engine || 0, w = n.radiator, S = n.engine, M = Fs(b, 0.05, 0.55), _ = 0.25 + 0.75 * Fs(v, 70, 108);
    (u("steam", v > 60
        ? Math.max(M * _ * Math.min(1, x * 2.6 + 0.04) * Fs(v, 60, 78), 0.75 * Fs(v, 114, 132) * Math.min(1, x * 3), x < 0.05 && v > 100 ? 0.1 : 0)
        : 0, w.x, w.hi - 0.04, m(w.z) - 0.03, w.r),
        i &&
            u("steam", e[0].k * 0.7, 0, n.hood.hi - 0.03, m(n.hood.b + (n.hood.f - n.hood.b) * 0.4), n.hood.r * 0.7),
        s.gasket > 0.15 &&
            f &&
            u("steam", 0.5 * Fs(s.gasket, 0.1, 0.8) * Math.min(1, x * 4 + 0.1), n.exhaust.x, n.exhaust.y, d(n.exhaust.b), 0.04),
        u("coolant", x > 0
            ? Math.min(1, b * b * 1.5 + Fs(b, 0.05, 0.3) * 0.15) *
                Math.min(1, x * 3 + 0.1)
            : 0, w.x + w.r * 0.3, w.lo, m(w.z), w.r * 0.6));
    let T = s.oil ?? 1, E = r.gearbox || 0;
    (u("oil", y > 0.25 && T > 0
        ? Math.min(1, (y - 0.15) * 1.25) * Math.min(1, T * 4)
        : 0, S.x, S.lo, m(S.z), S.r * 0.6),
        u("oil", E > 0.3 && (s.goil ?? 1) > 0
            ? E * 0.6 * Math.min(1, (s.goil ?? 1) * 4)
            : 0, n.gearbox.x, n.gearbox.lo, m(n.gearbox.z), 0.08),
        (r.diff_R || 0) > 0.5 &&
            u("oil", 0.3 * r.diff_R, n.diff.x, n.diff.lo, d(n.diff.z), 0.06));
    let k = Fs(v, 60, 100), z = s.bearing || 0, D = Math.max(Fs(z, 0.15, 0.9), Fs(y, 0.35, 0.9) * 0.8, Fs(v, 126, 150) * 0.6);
    (s.dead && s.dead !== "fuel"
        ? (u("smoke", (0.35 + 0.65 * Fs(v, 80, 150)) * k, S.x, S.hi, m(S.z), S.r),
            u("oilsmoke", 0.2 * k, S.x, S.hi, m(S.z) + 0.1, S.r))
        : u("oilsmoke", D * k * (f ? 1 : 0.5), S.x, S.hi, m(S.z), S.r),
        f &&
            z > 0.3 &&
            u("oilsmoke", z, n.exhaust.x, n.exhaust.y, d(n.exhaust.b), 0.04),
        u("fuel", (r.fuel_cell || 0) > 0.3 && (s.fuel ?? 1) > 0
            ? Math.min(1, (r.fuel_cell - 0.2) * 1.2)
            : 0, n.tank.x, n.tank.lo, d(n.tank.z), n.tank.r * 0.5));
    for (let R = 0; R < 4; R++) {
        let I = n.wheel[R], C = qx[R], A = R < 2 ? m(I.z) : d(I.z);
        ((r["brake_" + C] || 0) > 0.7 &&
            (s.fluid ?? 1) > 0.47 &&
            u("brakefluid", 0.5, I.bx, I.by, A, 0.03, R),
            !a[R] &&
                h[R] > 0.02 &&
                u("smoke", Math.min(1, h[R] * 1.3), I.x + I.sx * 0.12, I.y + I.r * 0.75, A - I.r * 0.55, 0.08, R),
            a[R]
                ? u("sparks", 1, I.bx, 0.02, A, 0.05, R)
                : l[R] &&
                    c[R] > 0.55 &&
                    u("sparks", Fs(c[R], 0.5, 1), I.x, 0.02, A, 0.08, R));
    }
    return i;
}
var Re = Math.random, Ct = (s, t) => s + (t - s) * Re(), Sd = (s, t, e) => (s < t ? t : s > e ? e : s), Vl = () => new __ctx._t(), ri = (s, t, e) => new __ctx.Ae(s, t, e), eA = new __ctx._t(0, 1, 0), _d = ri(0.018, 0.018, 0.019), iA = ri(0.1, 0.1, 0.105), Xx = ri(0.42, 0.46, 0.47), jx = ri(0.42, 0.012, 0.008), Yx = ri(0.55, 0.17, 0.012), Kx = ri(0.42, 0.42, 0.43), Ed = ri(0.16, 0.075, 0.035), Zx = ri(0.56, 0.58, 0.52), Wl = ri(0.56, 0.38, 0.21), Jx = ri(0.42, 0.22, 0.1), pm = ri(0.105, 0.075, 0.05), mm = ri(0.17, 0.085, 0.045), Qx = ri(0.52, 0.5, 0.46), nA = ri(0.27, 0.26, 0.25), gm = ri(0.44, 0.42, 0.39), $x = ri(0.52, 0.39, 0.16), sA = ri(0.075, 0.095, 0.025), ty = ri(0.035, 0.062, 0.02), rA = ri(0.12, 0.075, 0.03), oA = ri(0.42, 0.27, 0.03), aA = ri(0.16, 0.2, 0.03), ey = ri(0.1, 0.075, 0.055), jn = ri(0.9, 0.93, 0.98), yh = ri(0.88, 0.89, 0.9), iy = ri(0.33, 0.41, 0.53), lA = ri(0.055, 0.055, 0.06), vm = ri(0.5, 0.5, 0.51), ny = ri(0.016, 0.016, 0.017), cA = ri(1, 0.72, 0.36), sy = ri(0.01, 0.008, 0.006), ry = ri(0.045, 0.055, 0.028), xm = ri(0.18, 0.52, 0.16), hA = ri(0.05, 0.045, 0.035), ym = ri(0.55, 0.66, 0.52), bm = ri(0.02, 0.015, 0.01), wm = ri(0.3, 0.23, 0.16), Td = ri(0.06, 0.043, 0.028), fA = (s) => s === "tree"
    ? "tree"
    : /snowbank/.test(s)
        ? "snow"
        : /guardrail|lattice|van_|tractor|pickup|camera|wire|steel|car/.test(s)
            ? "steel"
            : /rock|stone|wall|parapet|barrier|boulder|cliff|bank/.test(s)
                ? "rock"
                : /bale/.test(s)
                    ? "straw"
                    : /cone|tape|flag|ad_/.test(s)
                        ? "soft"
                        : "wood";
function createParticleFx(s) {
    let { puffs: t, streaks: e, debris: i, spots: n, stage: r, ground: o, O: a, dustC: l, dirtC: h, still: c, om: f, fwd: u, left: p, snow: g, night: m, lampK: d, shake: v, } = s, x = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 }, b = Vl(), y = Vl(), w = Vl(), S = Vl(), M = Vl(), _ = Vl(), T = ri(0.3, 0.3, 0.3), E = ri(0.2, 0.2, 0.2), k = [1, 1, 1, 1], z = [], D = new Float32Array(40), R = [0, 1, 2, 3].map(() => ({ on: !1, x: 0, z: 0 })), I = { x: 0, z: 0, t: -9, name: "" }, C = [0, 1, 2, 3].map(() => ({ x: 0, z: 0, on: !1 })), A = null, L = null, O = !1, N = 1, H = 0, q = 0, K = { i: -1, x: 0, z: 0, r: 0 }, W = { i: -1, x: 0, z: 0, r: 0 }, Y = { jobs: 0, dropped: 0 }, j = Array.from({ length: 72 }, () => ({
        fn: null,
        left: 0,
        rate: 0,
        want: 0,
        wait: 0,
        x: 0,
        y: 0,
        z: 0,
        nx: 0,
        ny: 1,
        nz: 0,
        lx: 0,
        ly: 0,
        lz: 0,
        on: !1,
        s: 0,
        zone: 0,
        slim: 0,
        surf: 0,
        tree: null,
        mat: "",
        col: null,
        gh: 0,
        r: 0,
        puff: !1,
    })), Z = (rt, Tt, pt, Ft) => O
        ? rt.set(_.x + Ct(-1, 1), _.y + Ct(-0.3, 0.3), _.z + Ct(-1, 1))
        : A.group.localToWorld(rt.set(Tt, pt, Ft)), $ = (rt, Tt, pt, Ft, V, ut, bt, vt, Et, Zt, Qt, re, Jt, nt, ct, St, zt = 0.06) => {
        O ||
            t.add(rt, Tt, pt, Ft, V, ut, bt, vt, Et, Zt, Qt, a(re, Jt, nt, 0, ct, St, zt));
    }, Q = (rt, Tt, pt, Ft, V, ut, bt, vt, Et, Zt, Qt, re, Jt, nt) => {
        O || e.add(rt, Tt, pt, Ft, V, ut, bt, vt, Et, Zt, Qt, re, Jt, nt);
    }, J = (rt, Tt, pt, Ft, V, ut, bt, vt, Et, Zt, Qt, re, Jt) => i.add(rt, Tt, pt, Ft, V, ut, bt, vt, Et, Zt, Qt.r, Qt.g, Qt.b, re, Jt);
    function lt(rt, Tt, pt, Ft, V, ut, bt, vt, Et = 0.6) {
        let Zt = (m ? 24 : s.dusk ? 17 : 7) * d();
        for (let Qt = (rt * N) | 0; Qt > 0; Qt--) {
            let re = vt * Ct(0.1, 0.45), Jt = Et * Ct(0.4, 1.25);
            Q(Tt + Ct(-0.03, 0.03), pt + Ct(0, 0.03), Ft + Ct(-0.03, 0.03), M.x * Jt + V * re + Ct(-1, 1) * vt * 0.3, M.y * Jt * 0.5 + ut * re + vt * 0.34 * Re() ** 2 + Ct(0.1, 0.7), M.z * Jt + bt * re + Ct(-1, 1) * vt * 0.3, Ct(9e-4, 0.0022), cA, 1, Ct(0.1, 0.28) + 0.5 * Re() ** 4, 0, Zt * Ct(0.4, 1.4), 1.2, 9.81);
        }
    }
    let et = (rt) => (rt.on ? Z(y, rt.lx, rt.ly, rt.lz) : y.set(rt.x, rt.y, rt.z),
        y);
    function B(rt, Tt = 1) {
        let pt = rt.s, Ft = Re() < 0.5 ? -1 : 1, V = Re() * Re();
        (S.set(rt.nx, rt.ny, rt.nz).cross(eA),
            S.lengthSq() < 0.05 && S.set(Math.cos(V * 40), 0, Math.sin(V * 40)),
            S.normalize());
        let ut = M.x * rt.nx + M.y * rt.ny + M.z * rt.nz, bt = Ct(0.25, 0.95);
        if (rt.slim > 0 && Re() < 0.8) {
            let vt = rt.slim + Ct(0.02, 0.35);
            (y.addScaledVector(S, Ft * vt),
                b
                    .copy(M)
                    .multiplyScalar(bt)
                    .addScaledVector(S, Ft * pt * Ct(0.03, 0.32) * Tt),
                (b.x -= rt.nx * pt * 0.05),
                (b.z -= rt.nz * pt * 0.05),
                (b.y += Ct(0.2, 1.6) + pt * 0.22 * V));
        }
        else {
            b.set(M.x - ut * rt.nx, M.y - ut * rt.ny, M.z - ut * rt.nz)
                .multiplyScalar(bt)
                .addScaledVector(S, Ft * pt * Ct(0.05, 0.5) * Tt);
            let vt = pt * Ct(0.04, 0.3) * Tt + 0.4;
            ((b.x += rt.nx * vt),
                (b.y += Math.max(0, rt.ny) * vt + Ct(0.2, 1.4) + pt * 0.26 * V),
                (b.z += rt.nz * vt));
        }
        return ((b.x += Ct(-0.7, 0.7)), (b.z += Ct(-0.7, 0.7)), b);
    }
    let xt = (rt, Tt, pt, Ft, V, ut, bt) => J(rt, y.x, y.y, y.z, b.x, b.y, b.z, Tt, pt, Ft, V, ut, bt), yt = (rt, Tt, pt, Ft, V, ut = 0.6, bt = 2.4) => {
        let vt = Tt + (pt - Tt) * Re() ** bt;
        xt(rt, vt * Ct(0.55, 1), Ft, vt * Ct(0.7, 1.6), V, ut, 16);
    };
    function it(rt) {
        (et(rt),
            (y.x += Ct(-0.25, 0.25)),
            (y.y += Ct(-0.22, 0.22)),
            (y.z += Ct(-0.25, 0.25)),
            B(rt));
        let Tt = Re(), pt = rt.zone, Ft = Re() < 0.72 ? T : E;
        pt === 0
            ? Tt < 0.32
                ? yt(ti.PLASTIC, 0.005, 0.075, 0.0016, _d, 0.6, 2.8)
                : Tt < 0.54
                    ? yt(ti.PAINT, 0.006, 0.075, 0.0018, Ft, 0.6, 2.8)
                    : Tt < 0.74
                        ? yt(ti.PAINT, 0.003, 0.013, 3e-4, Ft, 0.9)
                        : Tt < 0.83
                            ? yt(ti.PLASTIC, 0.006, 0.05, 0.0014, iA)
                            : Tt < 0.91
                                ? at()
                                : dt()
            : pt === 1
                ? Tt < 0.32
                    ? yt(ti.PLASTIC, 0.005, 0.07, 0.0016, _d, 0.6, 2.8)
                    : Tt < 0.55
                        ? yt(ti.PAINT, 0.006, 0.07, 0.0018, Ft, 0.6, 2.8)
                        : Tt < 0.77
                            ? yt(ti.PAINT, 0.003, 0.013, 3e-4, Ft, 0.9)
                            : Tt < 0.84
                                ? yt(ti.CLEAR, 0.003, 0.022, 0.0014, jx)
                                : Tt < 0.92
                                    ? at()
                                    : dt()
                : Tt < 0.62
                    ? yt(ti.PAINT, 0.0025, 0.014, 3e-4, Ft, 0.9)
                    : Tt < 0.76
                        ? yt(ti.PLASTIC, 0.004, 0.05, 0.0014, _d)
                        : Tt < 0.82
                            ? at()
                            : dt();
    }
    function at() {
        Re() < 0.6
            ? xt(ti.METAL, Ct(0.003, 0.008), Ct(0.002, 0.006), Ct(0.004, 0.014), Re() < 0.25 ? Ed : Kx, 0, 40)
            : xt(ti.METAL, Ct(0.005, 0.014), 9e-4, Ct(0.015, 0.06), Re() < 0.3 ? Ed : Kx, 0.9, 25);
    }
    function dt() {
        let rt = g && Re() < 0.75 ? jn : h[0], Tt = 0.003 + 0.022 * Re() ** 3;
        xt(rt === jn ? ti.SNOW : ti.EARTH, Tt * Ct(0.7, 1.2), Tt * Ct(0.35, 0.8), Tt * Ct(0.8, 1.4), rt, 0, 14);
    }
    function ft(rt) {
        let Tt = (Re() * 4) | 0, pt = A.spec;
        Z(y, (Tt & 1 ? -1 : 1) * (pt.trackF / 2 + Ct(-0.35, 0.12)), Ct(0.12, 0.55), ((Tt < 2 ? 1 : -1) * pt.wheelbase) / 2 + Ct(-0.4, 0.4));
        let Ft = Ct(0.45, 0.95);
        (b.set(M.x * Ft + Ct(-1.5, 1.5), M.y * 0.4 + Ct(-1.5, 1.2), M.z * Ft + Ct(-1.5, 1.5)),
            b.addScaledVector(p, (Tt & 1 ? -1 : 1) * Ct(-0.3, 1.8)),
            dt());
    }
    function Vt(rt) {
        let Tt = Re() < 0.75, pt = (Re() * 4) | 0, Ft = A.spec;
        Z(y, Tt
            ? (pt & 1 ? -1 : 1) * (Ft.trackF / 2 + Ct(-0.3, 0.15))
            : Ct(-0.8, 0.8), Ct(0.15, 0.45), Tt
            ? ((pt < 2 ? 1 : -1) * Ft.wheelbase) / 2 + Ct(-0.35, 0.35)
            : Ct(-1.6, 1.6));
        let V = Ct(0.25, 0.8), ut = (pt & 1 ? -1 : 1) * Ct(0.2, 2.4), bt = rt.s;
        $(y.x, y.y, y.z, M.x * V + p.x * ut + Ct(-0.8, 0.8), Ct(-0.2, 0.9) + bt * 0.03, M.z * V + p.z * ut + Ct(-0.8, 0.8), Ct(0.14, 0.3), Ct(0.9, 1.9) + bt * 0.03, g ? Ct(1.8, 3.6) : Ct(3, 7), (g ? 0.22 : 0.3) * Ct(0.45, 1.15), g ? jn : l[0], -1, g ? -0.6 : 0.02, 2.3, 0.55, o(y.x, y.z), 0.05);
    }
    function It(rt) {
        (et(rt), B(rt, 0.7));
        let Tt = Ct(0.15, 0.5), pt = g && rt.col === jn;
        $(y.x + Ct(-0.2, 0.2), y.y + Ct(-0.25, 0.25), y.z + Ct(-0.2, 0.2), b.x * Tt, Ct(0.1, 1.3) + rt.s * (pt ? 0.09 : 0.04) * Re(), b.z * Tt, Ct(0.1, 0.22) * (pt ? 1.5 : 1), Ct(0.6, 1.4) + rt.s * 0.035, pt ? Ct(1.6, 3.4) : Ct(1.8, 4.6), Ct(0.12, 0.34) * (pt ? 1.4 : 1), rt.col, -1, pt ? -0.9 : -0.1, 2.4, 0.5, rt.gh, 0.04);
    }
    function G(rt) {
        (et(rt),
            (y.y += Ct(-0.35, 0.55)),
            B(rt),
            rt.tree && b.multiplyScalar(0.75));
        let Tt = Re(), pt = rt.tree ? (rt.birch ? Qx : /pine/.test(rt.mat) ? mm : pm) : Wl;
        if (Tt < 0.42) {
            let Ft = 0.005 + 0.05 * Re() ** 2;
            xt(ti.BARK, Ft * Ct(0.5, 1), Ct(0.002, 0.008), Ft * Ct(1, 2.4), pt, 0.6, 14);
        }
        else if (Tt < 0.82) {
            let Ft = 0.012 + 0.15 * Re() ** 2.4;
            xt(ti.WOOD, Ct(0.0012, 0.003) + Ft * 0.035, Ct(0.001, 0.0022) + Ft * 0.02, Ft, Re() < 0.8 ? Wl : pt, 0.15, 18);
        }
        else {
            let Ft = Ct(0.002, 0.006);
            xt(ti.WOOD, Ft, Ft * 0.4, Ft * 1.8, Wl, 0, 30);
        }
    }
    function P(rt) {
        let Tt = rt.tree, pt = Ct(2, Math.min(10, Tt.h * 0.62)), Ft = (Tt.crown || 1.9) * (1.1 - pt / 16) * Math.sqrt(Re()), V = Re() * 6.283, ut = Re();
        if ((y.set(rt.x + Math.cos(V) * Ft, Tt.y + pt, rt.z + Math.sin(V) * Ft),
            b.set(Ct(-0.8, 0.8) - rt.nx * Ct(0, 1.4), Ct(-1.5, 0.4), Ct(-0.8, 0.8) - rt.nz * Ct(0, 1.4)),
            rt.birch))
            if (ut < 0.86) {
                let bt = Ct(0.012, 0.024);
                xt(ti.LEAF, bt * 0.7, 4e-4, bt, Re() < 0.7 ? oA : aA, 1.4, 9);
            }
            else {
                let bt = 0.02 + 0.13 * Re() ** 2;
                xt(ti.TWIG, bt * 0.025 + 0.001, bt * 0.025 + 0.001, bt, ey, 0.2, 8);
            }
        else if (ut < 0.7) {
            let bt = Ct(0.008, 0.016);
            xt(ti.LEAF, 0.0011, 9e-4, bt, Re() < 0.55 ? ty : rA, 0.5, 14);
        }
        else if (ut < 0.92) {
            let bt = 0.018 + 0.1 * Re() ** 2;
            xt(ti.TWIG, bt * 0.055 + 0.0015, bt * 0.04 + 0.001, bt, Re() < 0.6 ? ty : ey, 0.5, 7);
        }
        else {
            let bt = Ct(0.008, 0.02);
            xt(ti.BARK, bt, 0.0015, bt * 1.2, Re() < 0.5 ? pm : mm, 0.6, 9);
        }
    }
    function F(rt, Tt) {
        let pt = rt.tree, Ft = (0.42 + 0.5 * Tt) * Ct(0.85, 1.15), V = 0.13 + 0.3 * Tt, ut = Math.max(rt.gh + 0.16 + V * 0.7, rt.y), bt = Math.atan2(rt.nx, rt.nz), vt = /pine/.test(rt.mat) ? mm : rt.birch ? Qx : pm, Et = (16 + 24 * Tt) | 0, Zt = Re() * 6, Qt = (pt.r * Ft) / Et, re = (nt) => Math.sqrt(1 - nt * nt) *
            (0.7 +
                0.16 * Math.sin(nt * 9 + Zt) +
                0.14 * Math.sin(nt * 23 + Zt * 3)), Jt = (nt, ct, St, zt, Wt, Kt, le, te, qt, he) => {
            let st = ut + St, Lt = (pt.r / 1.05) * (1 + 0.36 * Math.exp(-(st - pt.y - 0.18) / 0.2)) +
                zt, Pt = bt + ct, $t = Math.sin(Pt), ae = Math.cos(Pt);
            i.stick(nt, rt.sx + $t * Lt, st, rt.sz + ae * Lt, $t, ae, Wt, Kt, le, te.r, te.g, te.b, qt, he);
        };
        for (let nt = 0; nt < Et; nt++) {
            let ct = ((nt + 0.5) / Et) * 2 - 1, St = V * re(ct);
            Jt(ti.WOOD, ct * Ft, 0, 0.001, Qt * 2.6, 0.0012, St, nt % 3 ? Jx : Wl, 0, 0);
        }
        for (let nt = 0; nt < Et * 2.6; nt++) {
            let ct = Ct(-0.97, 0.97), St = V * re(ct) * 1.12, zt = St * (0.12 + 0.6 * Re() ** 1.6);
            Jt(ti.WOOD, ct * Ft, (St - zt) * Ct(-1, 1), Ct(0.002, 0.005), Qt * Ct(0.25, 0.9), 0.0012, zt, Re() < 0.3 ? Jx : Wl, 0.06, Ct(-0.05, 0.05));
        }
        for (let nt = 0; nt < Et * 1.1; nt++) {
            let ct = Math.cos(Re() * 6.283), St = (Re() < 0.5 ? -1 : 1) * V * re(ct) * Ct(0.95, 1.1), zt = Ct(0.004, 0.013);
            Jt(ti.BARK, ct * Ft * Ct(1, 1.06), St, Ct(0.002, 0.006), zt, Ct(0.001, 0.0025), zt * Ct(1.6, 4), vt, 0.5, Ct(-0.15, 0.15));
        }
        for (let nt = 0; nt < 4 + 10 * Tt; nt++)
            Jt(ti.WOOD, Ct(-0.8, 0.8) * Ft, Ct(-0.7, 0.8) * V, Ct(0.005, 0.02), Ct(0.001, 0.003), 0.0011, Ct(0.03, 0.1), Wl, 0.3, Ct(-0.35, 0.35));
    }
    function X(rt) {
        (et(rt), (y.y += Ct(-0.2, 0.3)), B(rt, 1.2));
        let Tt = 0.0022 + 0.02 * Re() ** 3.5;
        xt(ti.STONE, Tt * Ct(0.7, 1.2), Tt * Ct(0.4, 0.9), Tt * Ct(0.8, 1.5), Re() < 0.5 ? nA : gm, 0, 40);
    }
    function tt(rt) {
        (et(rt), (y.y = Math.max(rt.gh + 0.03, y.y - 0.1)), B(rt, 1.1));
        let Tt = rt.surf;
        if (((b.y += Re() ** 3 * Math.min(4, rt.s * 0.4)), Tt >= 3 && Tt <= 5))
            return ot(0.028);
        let pt = 0.004 + 0.038 * Re() ** 3;
        Tt === 2 && Re() < 0.4
            ? xt(ti.TURF, pt * Ct(0.9, 1.5), pt * 0.45, pt * Ct(0.9, 1.5), sA, 0, 12)
            : Tt === 1 || (Tt === 0 && Re() < 0.5) || Tt === 6
                ? xt(ti.STONE, pt * 0.5, pt * 0.35, pt * 0.6, h[Tt], 0, 30)
                : xt(ti.EARTH, pt, pt * 0.7, pt * 1.1, Tt === 2 ? Td : h[Tt], 0, 14);
    }
    let ot = (rt) => {
        let Tt = 0.003 + rt * Re() ** 3.2;
        xt(ti.SNOW, Tt, Tt * Ct(0.7, 0.95), Tt * Ct(0.9, 1.15), jn, 0, 8);
    };
    function wt(rt) {
        (et(rt), B(rt, 1.2), ot(0.032));
    }
    function Bt(rt) {
        (et(rt), (y.y += Ct(-0.3, 0.4)), B(rt));
        let Tt = Ct(0.015, 0.1);
        xt(ti.LEAF, 0.0016, 0.0012, Tt, $x, 0.4, 14);
    }
    function kt(rt) {
        (et(rt), B(rt), at());
    }
    function Nt(rt) {
        (et(rt),
            B(rt),
            yt(ti.PLASTIC, 0.004, 0.05, 0.0014, Re() < 0.5 ? Yx : jn));
    }
    let mt = {
        tree: G,
        wood: G,
        rock: X,
        snow: wt,
        steel: kt,
        straw: Bt,
        soft: Nt,
    }, Mt = {
        tree: wm,
        wood: wm,
        rock: gm,
        snow: jn,
        steel: Ed,
        straw: $x,
        soft: wm,
    };
    function gt(rt) {
        let Tt = rt.box, pt;
        if (Tt && !O) {
            let bt = Re(), vt = Tt.min[0], Et = Tt.max[0];
            (Et - vt > 0.5
                ? ((pt =
                    rt.zone === 1
                        ? Tt.min[2] + (Tt.max[2] - Tt.min[2]) * bt
                        : Tt.max[2] + (Tt.min[2] - Tt.max[2]) * bt),
                    y.set(Ct(vt, Et), Tt.min[1] + (Tt.max[1] - Tt.min[1]) * bt, pt))
                : y.set(vt > 0 ? Et + (vt - Et) * bt : vt + (Et - vt) * bt, Tt.min[1] + (Tt.max[1] - Tt.min[1]) * bt, Ct(Tt.min[2], Tt.max[2])),
                A.group.localToWorld(y));
        }
        else
            y.set(rt.x + Ct(-0.4, 0.4), rt.y + Ct(-0.25, 0.25), rt.z + Ct(-0.4, 0.4));
        let Ft = rt.s * Re() ** 2.4, V = Ct(0.62, 1);
        b.set(M.x * V + rt.nx * Ft + Ct(-0.8, 0.8), M.y * 0.6 + rt.ny * Ft * 0.6 + Ct(-0.4, 1.5), M.z * V + rt.nz * Ft + Ct(-0.8, 0.8));
        let ut = Re() < 0.93 ? Ct(0.0021, 0.0042) : Ct(0.006, 0.016);
        xt(ti.GLASS, ut * Ct(0.7, 1.2), ut < 0.005 ? ut * 0.8 : 0.0026, ut * Ct(0.8, 1.3), Zx, 0, 45);
    }
    function Yt(rt) {
        let Tt = Ct(0.3, 0.6), pt = Math.hypot(M.x, M.z), Ft = Ct(0.35, 0.6) + pt * 0.05, V = rt.x + M.x * (Tt - 0.45) + rt.nx * rt.s * 0.12 + Ct(-0.35, 0.35), ut = rt.z + M.z * (Tt - 0.45) + rt.nz * rt.s * 0.12 + Ct(-0.35, 0.35), bt = pt > 1 ? M.x / pt : 1, vt = pt > 1 ? M.z / pt : 0;
        o(V, ut);
        let Et = s.surf();
        Et === 5 ||
            Et === 7 ||
            n.add(zs.GLASS, V, ut, bt * Ft, vt * Ft, Ct(0.3, 0.55), Ct(0.7, 1) * (Et === 3 ? 0.3 : Et === 2 ? 0.6 : 1), Zx);
    }
    function Xt(rt) {
        (et(rt),
            y.addScaledVector(p, Ct(-0.18, 0.18)),
            (y.y += Ct(-0.08, 0.08)),
            B(rt, 0.9));
        let Tt = Re();
        if (Tt < 0.7) {
            let pt = 0.003 + 0.022 * Re() ** 2.5;
            xt(ti.CLEAR, pt * Ct(0.5, 1), 0.0012, pt * Ct(0.8, 1.7), rt.col, 0.8, 22);
        }
        else
            Tt < 0.86
                ? yt(ti.PLASTIC, 0.004, 0.04, 0.0014, _d)
                : xt(ti.METAL, Ct(0.005, 0.02), 8e-4, Ct(0.008, 0.03), Xx, 1, 18);
    }
    function Ht(rt) {
        let Tt = 0.01 + 0.11 * Re() ** 2;
        (et(rt),
            (y.y += Ct(-0.1, 0.2)),
            b.set(M.x * Ct(0.2, 1.1) + Ct(-3, 3), Ct(0.5, 5.5), M.z * Ct(0.2, 1.1) + Ct(-3, 3)),
            xt(ti.RUBBER, 0.003 + Tt * 0.2, Ct(0.0015, 0.004), Tt, ny, 1.6, 26));
    }
    function At(rt) {
        (et(rt), y.addScaledVector(p, Ct(-0.3, 0.3)));
        let Tt = Ct(0.3, 1);
        if ((Q(y.x, y.y, y.z, M.x * Tt + Ct(-2, 2) + rt.nx * 1.5, Ct(-0.5, 3), M.z * Tt + Ct(-2, 2) + rt.nz * 1.5, Ct(0.0015, 0.005), rt.col, 0.75, Ct(0.4, 1), 1, 0, 0.5, 9.81),
            Re() < 0.1)) {
            o(y.x, y.z);
            let pt = Ct(0.02, 0.07);
            n.add(zs.DROP, y.x + Ct(-0.8, 0.8), y.z + Ct(-0.8, 0.8), pt, 0, pt * Ct(0.7, 1), 0.85, rt.col === bm ? sy : g ? xm : ry);
        }
    }
    function ht(rt) {
        (et(rt), y.addScaledVector(p, Ct(-0.35, 0.35)));
        let Tt = Ct(0.5, 0.9);
        $(y.x, y.y, y.z, M.x * Tt + Ct(-1.4, 1.4), Ct(0.6, 2.6), M.z * Tt + Ct(-1.4, 1.4), Ct(0.12, 0.26), Ct(1.1, 2.4), Ct(1.6, 3.8), Ct(0.25, 0.5), rt.col, Re() < 0.2 ? __ctx.Po : -1, 0.8, 1.6, 0.7, y.y - 1, 0.05);
    }
    let Ut = new Set([Vt, It, ht]);
    function Gt(rt, Tt, pt, Ft, V) {
        if (((Tt = (Tt * N + Re()) | 0), Tt < 1))
            return null;
        let ut = null;
        for (let bt of j)
            if (!bt.fn) {
                ut = bt;
                break;
            }
        if (!ut) {
            Y.dropped++;
            let bt = 1e9;
            for (let vt of j)
                vt.left < bt && ((bt = vt.left), (ut = vt));
            if (bt > Tt)
                return null;
        }
        ((ut.fn = rt),
            (ut.left = Tt),
            (ut.rate = Tt / Math.max(pt, 0.001)),
            (ut.want = 0),
            (ut.wait = Ft),
            (ut.puff = Ut.has(rt)),
            (ut.on = !1));
        for (let bt in V)
            ut[bt] = V[bt];
        if (O) {
            if (!ut.puff && rt !== At)
                for (let bt = Math.min(ut.left, 160); bt > 0; bt--)
                    rt(ut);
            ut.fn = null;
        }
        return ut;
    }
    function Rt(rt) {
        let Tt = 150 * N, pt = 44 * N, Ft = 0;
        for (let V of j) {
            if (!V.fn || (Ft++, (V.wait -= rt) > 0))
                continue;
            V.want += V.rate * rt;
            let ut = Math.min(V.left, Math.floor(V.want) || (V.left === 1 ? 1 : 0), Math.ceil(V.puff ? pt : Tt));
            if (ut <= 0) {
                V.want > V.left + 400 && (V.fn = null);
                continue;
            }
            ((V.want -= ut), (V.left -= ut), V.puff ? (pt -= ut) : (Tt -= ut));
            let bt = V.fn;
            for (; ut-- > 0;)
                bt(V);
            V.left < 1 && (V.fn = null);
        }
        Y.jobs = Ft;
    }
    let U = {
        x: 0,
        y: 0,
        z: 0,
        nx: 0,
        ny: 1,
        nz: 0,
        s: 0,
        zone: 0,
        slim: 0,
        surf: 0,
        tree: null,
        mat: "",
        birch: !1,
        col: null,
        gh: 0,
        box: null,
        sx: 0,
        sz: 0,
    }, Ot = { r: 0.15, h: 9, y: 0, crown: 1.9 };
    function ie(rt) {
        let Tt = rt.pos || [0, 0, 0], pt = rt.normal || [0, 1, 0];
        (_.set(Tt[0], Tt[1], Tt[2]),
            (U.x = Tt[0]),
            (U.y = Tt[1]),
            (U.z = Tt[2]),
            (U.nx = pt[0]),
            (U.ny = pt[1]),
            (U.nz = pt[2]),
            (U.gh = o(Tt[0], Tt[2])),
            (U.surf = s.surf()),
            rt.surf !== void 0 && !rt.solid && (U.surf = rt.surf),
            (U.s = Math.min(38, rt.speed ?? (rt.strength || 0) * 16)),
            (U.box = null),
            (U.col = null),
            (U.slim = 0),
            (U.tree = null),
            (U.mat = ""),
            (U.birch = !1),
            O
                ? M.set(-pt[0], 0, -pt[2]).multiplyScalar(U.s * 0.5)
                : (M.copy(c),
                    f.lengthSq() > 0.01 &&
                        A &&
                        (w.copy(_).sub(A.group.position),
                            (M.x += f.y * w.z - f.z * w.y),
                            (M.y += f.z * w.x - f.x * w.z),
                            (M.z += f.x * w.y - f.y * w.x))));
        let Ft = A.spec.body.L / 2, V = A.spec.body.H;
        if ((w.copy(_),
            O ? w.set(0, 0.5, Ft) : A.group.worldToLocal(w),
            (U.zone =
                w.z > Ft - 0.55
                    ? 0
                    : w.z < 0.55 - Ft
                        ? 1
                        : w.y > V - 0.35 || w.y < 0.22
                            ? 3
                            : 2),
            (U.lx = w.x),
            (U.ly = w.y),
            (U.lz = w.z),
            rt.solid)) {
            let ut = rt.solid.kind || "";
            U.mat = ut;
            let bt = fA(ut);
            if (bt === "tree") {
                ((U.sx = rt.solid.x),
                    (U.sz = rt.solid.z),
                    (U.slim = rt.solid.r || 0.15),
                    (Ot.r = U.slim),
                    (Ot.h = rt.solid.h || 9),
                    (Ot.y = rt.solid.y ?? U.gh));
                let vt = r && r.trees;
                if (vt && rt.solid.tree >= 0) {
                    let Et = vt.names[vt.kind[rt.solid.tree]] || "";
                    ((U.birch = /birch/.test(Et)),
                        (U.mat = Et),
                        (Ot.crown = __ctx.hs[Et]
                            ? __ctx.hs[Et].c * vt.data[rt.solid.tree * 5 + 3]
                            : 1.9));
                }
                U.tree = Ot;
            }
            else
                bt === "wood" &&
                    (rt.solid.r || 0) < 0.3 &&
                    (U.slim = rt.solid.r || 0.06);
            return bt;
        }
        return "";
    }
    let Dt = (rt, Tt, pt, Ft = 0, V = !1) => {
        let ut = Gt(rt, Tt, pt, Ft, U);
        return (ut && (ut.on = V), ut);
    }, oe = [0.3, 0.22, 0, 0, 0.04, 0, 1, 0];
    function ne(rt) {
        if (!A)
            return !1;
        let Tt = rt.type;
        if (!/^(hit|crunch|scrape|drag|glass|fault|part|clank|rattle|puncture)$/.test(Tt))
            return !1;
        let pt = ie(rt), Ft = Sd(rt.strength || 0, 0, 1);
        if (Tt === "hit") {
            let V = Sd((U.s - 1) / 20, 0, 1.4), ut = pt === "rock" || pt === "steel";
            if (U.s < 1.2)
                return (pt && Dt(mt[pt], 3 * Ft, 0.02), !0);
            if (pt) {
                if ((Dt(it, 3 + 95 * V, 0.07, 0, !0),
                    Dt(mt[pt], pt === "steel" ? 3 : 6 + 120 * V, 0.08),
                    (U.col = Mt[pt]),
                    Dt(It, 3 + (pt === "rock" ? 26 : pt === "snow" || g ? 60 : 16) * V, 0.1),
                    ut &&
                        !(U.surf >= 3 && U.surf <= 5) &&
                        we(10 + 70 * V, 4 + U.s * 0.5, 0.5),
                    U.tree &&
                        (V > 0.15 &&
                            U.y < U.gh + 3 &&
                            !rt.solid.mass &&
                            F(U, Math.min(1, V)),
                            g
                                ? O || v(rt.solid, Math.min(1.6, V * 1.6))
                                : Dt(P, 16 + 330 * V, 1.1 + V, 0.05)),
                    U.surf === 2 && V > 0.2 && pt !== "snow")) {
                    let bt = U.y;
                    ((U.y = U.gh + 0.05), Dt(tt, 40 * V, 0.1), (U.y = bt));
                }
            }
            else
                (Dt(tt, 4 + 90 * V, 0.08),
                    (U.col = U.surf >= 3 && U.surf <= 5 ? jn : l[U.surf]),
                    Dt(It, 3 + 26 * V * (U.surf === 6 ? 0.3 : 1), 0.08),
                    oe[U.surf] &&
                        lt(30 * V * oe[U.surf], U.x, U.y, U.z, 0, 1, 0, 3 + U.s * 0.4, 0.8),
                    V > 0.1 && Dt(it, 40 * V, 0.08, 0, !0),
                    V > 0.15 && U.ny > 0.5 && xe(U.x, U.z, 0.3 + 0.5 * V, 0.7));
            U.s > 2.6 && _e(V);
        }
        else if (Tt === "crunch") {
            let V = Math.min(6, rt.dv || 0);
            if (V < 0.25)
                return !0;
            (Dt(it, 6.5 * V, 0.05, 0, !0),
                pt
                    ? (Dt(mt[pt], (pt === "steel" ? 0.4 : 4.5) * V, 0.05),
                        (U.col = Mt[pt]),
                        Dt(It, 1.2 * V, 0.05),
                        U.tree && !g && V > 0.6 && Dt(P, 9 * V, 1.4, 0.1),
                        (rt.slide || 0) > 3 &&
                            (pt === "rock" || pt === "steel") &&
                            we(4 + 3 * V, 3.5, 0.7))
                    : Dt(tt, 4 * V, 0.05),
                (q += V),
                q > 1.2 && (_e(Math.min(1, q / 7), !0), (q = 0)));
        }
        else if (Tt === "scrape")
            Se(rt, pt, Ft, 1);
        else if (Tt === "drag")
            ((U.s = Math.min(30, rt.v || 6)),
                Se(rt, pt, Sd((rt.v || 6) / 18, 0.1, 1), 0),
                fe(rt));
        else if (Tt === "glass")
            Ie(rt, Ft);
        else if (Tt === "fault")
            Fe(rt, Ft);
        else if (Tt === "part")
            ((U.s = 2),
                (rt.state !== 1 || Re() < 0.5) &&
                    (Dt(it, rt.state === 1 ? 5 : 12 + 14 * Math.min(1, rt.size || 0.5), 0.05),
                        Dt(ft, 4 + 6 * (rt.size || 0.5), 0.08)));
        else if (Tt === "clank") {
            let V = rt.v || 2, ut = Math.min(1, V / 9) * Math.min(1.5, 0.3 + (rt.mass || 4) / 14);
            ((U.s = V * 0.5),
                M.multiplyScalar(0.3),
                (U.col = pt ? Mt[pt] : U.surf >= 3 && U.surf <= 5 ? jn : l[U.surf]),
                ut > 0.1 &&
                    (Dt(It, 10 * ut, 0.04),
                        Dt(pt ? mt[pt] : tt, 14 * ut, 0.04),
                        rt.sheet !== "plastic" &&
                            rt.sheet !== "glass" &&
                            rt.sheet !== "rubber" &&
                            (pt === "rock" || pt === "steel" || oe[U.surf] > 0.5) &&
                            lt(14 * ut, U.x, U.y, U.z, U.nx, 1, U.nz, V * 0.4, 0.6)));
        }
        else
            Tt === "rattle"
                ? Re() < 0.3 && ((U.s = 1), Dt(it, 1.2, 0.02))
                : Tt === "puncture" &&
                    ((U.s = 3),
                        Dt(Ht, 16, 0.12),
                        (U.col = g ? jn : l[U.surf]),
                        Dt(It, 9, 0.05));
        return !0;
    }
    function _e(rt, Tt) {
        (O && Tt) ||
            (Dt(ft, Tt ? 26 * rt : 14 + 80 * rt, 0.22, 0.01),
                Dt(Vt, Tt ? 10 * rt : 8 + 38 * rt, 0.18, 0.01));
    }
    function xe(rt, Tt, pt, Ft) {
        let V = Re() * 6.28;
        n.add(zs.DIRT, rt, Tt, Math.cos(V) * pt, Math.sin(V) * pt, pt * Ct(0.7, 1), Ft, U.surf >= 3 && U.surf <= 5 ? jn : U.surf === 2 ? Td : h[U.surf]);
    }
    let we = (rt, Tt, pt) => lt(rt, U.x - U.nx * 0.04, U.y, U.z - U.nz * 0.04, -U.nx * 0.3, 0.2, -U.nz * 0.3, Tt, pt);
    function Se(rt, Tt, pt, Ft) {
        let V = Math.min(40, O ? 8 : Math.hypot(M.x, M.z)), ut = rt.steel !== !1 &&
            !/plastic|glass|rubber|carbon/.test(rt.sheet || "");
        if (V < 1)
            return;
        if (((U.s = Math.max(1.5, V * 0.22)), Tt)) {
            ((Tt === "rock" || Tt === "steel") && ut
                ? we((8 + 40 * pt) * Math.min(1, V / 9), 2 + V * 0.16, 0.75)
                : Dt(mt[Tt], 2 + 10 * pt, 0.06),
                Dt(it, (1 + 7 * pt) * Ft, 0.06, 0, !0),
                Re() < 0.6 && ((U.col = Mt[Tt]), Dt(It, 1 + 2.5 * pt, 0.06)));
            return;
        }
        let bt = oe[U.surf], vt = U.surf >= 3 && U.surf <= 5;
        (bt &&
            ut &&
            lt((9 + 50 * pt) * bt * Math.min(1, V / 8), U.x, U.gh + 0.02, U.z, 0, 0.3, 0, 1.5 + V * 0.13, 0.8),
            (U.y = Math.max(U.gh + 0.04, Math.min(U.y, U.gh + 0.2))),
            M.multiplyScalar(0.75),
            U.surf !== 6
                ? (Dt(tt, (2 + 16 * pt) * Math.min(1, V / 7), 0.06),
                    (U.col = vt ? jn : l[U.surf]),
                    Dt(It, (1.2 + 5 * pt) * (U.surf === 2 ? 0.4 : 1), 0.06))
                : ((U.col = vm), Re() < 0.2 && Dt(It, 1, 0.03)),
            Ft &&
                (Re() < 0.5 && Dt(it, 3 * pt + 0.5, 0.06),
                    (U.ny > 0.5 || !rt.normal) &&
                        Ee(R[0], U.x, U.z, 0.05 + 0.1 * pt, 0.45 + 0.4 * pt)));
    }
    function Ee(rt, Tt, pt, Ft, V) {
        let ut = Tt - rt.x, bt = pt - rt.z, vt = Math.hypot(ut, bt);
        if (!(rt.on && vt < 0.22)) {
            if (rt.on && vt < 2.4) {
                let Et = U.surf === 6 || U.surf === 4, Zt = U.surf === 3 || U.surf === 5;
                U.surf !== 7 &&
                    n.add(Et ? zs.SCRATCH : zs.FURROW, (Tt + rt.x) / 2, (pt + rt.z) / 2, (ut / 2) * 1.06, (bt / 2) * 1.06, Et ? Ft : Ft * 1.7, V, Et
                        ? U.surf === 4
                            ? jn
                            : gm
                        : Zt
                            ? jn
                            : U.surf === 2
                                ? Td
                                : h[U.surf]);
            }
            ((rt.on = !0), (rt.x = Tt), (rt.z = pt));
        }
    }
    function fe(rt) {
        ((I.name !== rt.name || H - I.t > 0.3) && (R[1].on = !1),
            (I.name = rt.name),
            (I.t = H),
            Ee(R[1], U.x, U.z, 0.05, 0.7));
    }
    function Ie(rt, Tt) {
        let pt = L && L.parts && L.parts[rt.name], Ft = pt && pt.box, V = rt.name || "", ut = rt.area || 0.5;
        ((U.box = Ft), (U.nx = 0), (U.ny = 0.3), (U.nz = 0));
        let bt = /_door_|_L$|_R$/.test(V) ? (/L$/.test(V) ? 1 : -1) : 0, vt = /wind/.test(V) ? 1 : /rear/.test(V) ? -1 : 0;
        if (((U.zone = vt < 0 ? 1 : 0),
            (U.nx = p.x * bt + u.x * vt),
            (U.nz = p.z * bt + u.z * vt),
            Ft &&
                !O &&
                (Z(w, bt ? (Ft.min[0] + Ft.max[0]) / 2 : 0, (Ft.min[1] + Ft.max[1]) / 2, (Ft.min[2] + Ft.max[2]) / 2),
                    (U.x = w.x),
                    (U.y = w.y),
                    (U.z = w.z)),
            rt.kind === "crazed")) {
            ((U.s = 1.2), Dt(gt, 26 + 30 * ut, 0.06), (U.col = yh));
            for (let Et = 0; Et < 5 * N; Et++)
                $(U.x + p.x * Ct(-0.5, 0.5), U.y + Ct(-0.15, 0.15), U.z + p.z * Ct(-0.5, 0.5), M.x * 0.9 + Ct(-0.6, 0.6), Ct(0, 0.6), M.z * 0.9 + Ct(-0.6, 0.6), 0.07, Ct(0.3, 0.7), Ct(0.5, 1.2), 0.1, yh, -1, -0.6, 2, 0.4, U.gh, 0.03);
            return;
        }
        ((U.s = 1.5 + 3 * Tt),
            Dt(gt, 160 + 620 * Math.min(1.1, ut), 0.045),
            Dt(Yt, 5 + 5 * ut, 0.3, 0.4));
        for (let Et = 0; Et < 6 * N; Et++)
            $(U.x + Ct(-0.3, 0.3), U.y + Ct(-0.2, 0.2), U.z + Ct(-0.3, 0.3), M.x * 0.8 + Ct(-1, 1), Ct(-0.3, 0.6), M.z * 0.8 + Ct(-1, 1), 0.1, Ct(0.4, 0.9), Ct(0.5, 1.3), 0.09, yh, -1, -0.8, 2.2, 0.4, U.gh, 0.03);
    }
    let ve = (rt) => {
        let Tt = L && L.parts && L.parts[rt], pt = Tt && Tt.box;
        return !pt || O
            ? !1
            : ((U.lx = (pt.min[0] + pt.max[0]) / 2),
                (U.ly = (pt.min[1] + pt.max[1]) / 2),
                (U.lz = (pt.min[2] + pt.max[2]) / 2),
                Z(w, U.lx, U.ly, U.lz),
                (U.x = w.x),
                (U.y = w.y),
                (U.z = w.z),
                !0);
    };
    function Fe(rt, Tt) {
        let pt = rt.id || "", Ft = rt.level || 1;
        if (((U.nx = U.nz = 0),
            (U.ny = 1),
            (U.s = Sd(c.length() * 0.5, 2, 14)),
            /^lamp_/.test(pt))) {
            let V = ["HL", "HR", "TL", "TR"].indexOf(pt.slice(5)), ut = Ft >= 2 ? 1 : 0.35;
            if (V < 0 || k[V] <= 0 || !ve(pt))
                return;
            let bt = Math.min(k[V], ut);
            k[V] -= bt;
            let vt = V < 2 ? 1 : -1;
            ((U.nx = u.x * vt),
                (U.ny = 0.1),
                (U.nz = u.z * vt),
                (U.zone = V < 2 ? 0 : 1),
                (U.col = V < 2 ? Xx : jx),
                Dt(Xt, 62 * bt, 0.05, 0, !0),
                V > 1 && ((U.col = Yx), Dt(Xt, 14 * bt, 0.05, 0, !0)));
        }
        else if (pt === "radiator" && Ft >= 2) {
            if (!ve(pt))
                return;
            ((U.nx = u.x),
                (U.nz = u.z),
                (U.col = g ? xm : ym),
                Dt(At, 90, 0.3, 0.02, !0),
                (U.col = yh),
                Dt(ht, 26, 0.5, 0.06, !0));
        }
        else if ((pt === "engine" || pt === "gearbox") && Ft >= 3) {
            if (!ve(pt))
                return;
            ((U.col = bm),
                Dt(At, 70, 0.35, 0.02, !0),
                (U.col = iy),
                Dt(ht, 14, 0.6, 0.05, !0));
        }
        else if (pt === "fuel_cell" && Ft >= 2) {
            if (!ve(pt))
                return;
            ((U.col = ym), Dt(At, 40, 0.3, 0, !0));
        }
        else if (/^tyre_/.test(pt) && Ft >= 3) {
            let V = ["FL", "FR", "RL", "RR"].indexOf(pt.slice(5));
            (V >= 0 &&
                s.W[V].has &&
                ((U.x = s.W[V].p.x), (U.y = s.W[V].p.y + 0.2), (U.z = s.W[V].p.z)),
                Dt(Ht, 34, 0.3));
        }
        else
            pt === "exhaust" &&
                Ft >= 2 &&
                ve(pt) &&
                ((U.col = Ed), Dt(kt, 6, 0.05, 0, !0));
    }
    let jt = (rt, Tt, pt, Ft, V, ut, bt, vt, Et, Zt) => {
        if (vt < 0.4) {
            if (((rt.i < 0 || Math.hypot(rt.x - Tt, rt.z - pt) > 0.5) &&
                ((rt.i = n.add(bt, Tt, pt, 0.03, 0, 0.03, 0.8, ut)),
                    (rt.x = Tt),
                    (rt.z = pt),
                    (rt.r = 0.03),
                    (rt.seed = Re()),
                    (rt.t = 0)),
                (rt.r = Math.min(Et * 22, rt.r + (Ft * V * 0.0032) / (0.15 + rt.r))),
                (rt.t -= Ft) < 0)) {
                rt.t = 0.12;
                let Qt = rt.i;
                n.put(Qt, bt === zs.DROP ? zs.WET : bt, rt.x, rt.z, rt.r, 0, rt.r * 0.8, 0.9, ut, rt.seed);
            }
            return;
        }
        for (rt.i = -1, D[Zt] += Ft * Math.min(V * 1.4, 6 + vt * 2); D[Zt] > 1;) {
            D[Zt]--;
            let Qt = Re() * Ft, re = Et * Ct(0.45, 1.3), Jt = Math.min(0.8, vt * 0.02) * Ct(0.4, 1.3);
            (y.set(Tt, 0, pt).addScaledVector(c, -Qt),
                (y.x += Ct(-0.07, 0.07) * (1 + vt * 0.04)),
                (y.z += Ct(-0.07, 0.07) * (1 + vt * 0.04)),
                w.copy(c).setY(0).normalize(),
                Jt > re * 1.5
                    ? n.add(Re() < 0.5 ? zs.TRAIL : zs.DROP, y.x, y.z, w.x * (re + Jt), w.z * (re + Jt), re * 0.8, Ct(0.6, 0.95), ut)
                    : n.add(zs.DROP, y.x, y.z, re, 0, re * Ct(0.7, 1), Ct(0.65, 0.95), ut));
        }
    };
    function ee(rt, Tt, pt, Ft, V) {
        let ut = Gx(Tt, pt, z), bt = Math.min(1, V / 24);
        M.copy(c);
        for (let vt = 0; vt < ut && vt < 40; vt++) {
            let Et = z[vt], Zt = Et.k, Qt = Et.kind;
            Z(y, Et.x, Et.y, Et.z);
            let re = y.x, Jt = y.y, nt = y.z;
            if (Qt === "steam") {
                let ct = Et.r > 0.1;
                for (D[vt] += rt * (ct ? 14 + 50 * Zt : 10 * Zt) * (1 + 1.2 * bt) * N; D[vt] > 1;) {
                    D[vt]--;
                    let St = Ct(-1, 1) * Et.r, zt = ct ? Ct(-0.05, 0.4) : 0, Wt = Ct(0.76, 0.985), Kt = Re() * rt, le = re + p.x * St + u.x * zt - c.x * Kt, te = nt + p.z * St + u.z * zt - c.z * Kt;
                    $(le, Jt + Ct(-0.1, 0.12), te, c.x * Wt + Ct(-0.45, 0.45) + u.x * Ct(0, 0.8) * (1 - bt), Ct(0.5, 1.5) + 1.3 * Zt * Re() + 1.7 * bt, c.z * Wt + Ct(-0.45, 0.45) + u.z * Ct(0, 0.8) * (1 - bt), Ct(0.07, 0.15) * (1 + 0.9 * bt), Ct(0.75, 1.5) + 0.7 * Zt, Ct(1.5, 2.6) + 2.2 * Zt * (1 - 0.5 * bt), (0.1 + 0.4 * Zt) * Ct(0.6, 1.2), yh, Re() < 0.22 ? __ctx.Po : -1, 0.95, 1.1 + 0.5 * Re(), 0.6, Jt - 1.2, 0.1 - 0.07 * bt);
                }
            }
            else if (Qt === "oilsmoke")
                for (D[vt] += rt * (10 + 52 * Zt) * (1 + 1.8 * bt) * N; D[vt] > 1;) {
                    D[vt]--;
                    let ct = Ct(-1, 1) * Et.r, St = Ct(0.7, 0.95), zt = Re() * rt;
                    $(re + p.x * ct - c.x * zt, Jt + Ct(0, 0.15), nt + p.z * ct - c.z * zt, c.x * St + Ct(-0.35, 0.35), Ct(0.4, 1.2) * (1 - 0.6 * bt), c.z * St + Ct(-0.35, 0.35), Ct(0.08, 0.15) * (1 + bt), Ct(0.7, 1.5), Ct(2.5, 5.5), (0.14 + 0.5 * Zt) * Ct(0.6, 1.2), iy, Re() < 0.4 ? __ctx.Po : -1, 0.55, 1.3, 0.6, Jt - 1.2, 0.12 - 0.08 * bt);
                }
            else if (Qt === "smoke" && Et.w < 0)
                for (D[vt] += rt * (12 + 38 * Zt) * N; D[vt] > 1;) {
                    D[vt]--;
                    let ct = Ct(-1.2, 1.2) * Et.r, St = Ct(0.7, 0.95), zt = Re() * rt;
                    $(re + p.x * ct - c.x * zt, Jt + Ct(0, 0.15), nt + p.z * ct - c.z * zt, c.x * St + Ct(-0.3, 0.3), Ct(0.7, 1.7), c.z * St + Ct(-0.3, 0.3), Ct(0.09, 0.17), Ct(1, 2.1), Ct(3.5, 7), (0.16 + 0.44 * Zt) * Ct(0.6, 1.2), lA, Re() < 0.25 ? __ctx.Po : -1, 0.75, 1.2, 0.6, Jt - 1.2, 0.1);
                }
            else if (Qt === "smoke") {
                let ct = Ft[Et.w], St = Math.abs((ct && ct.omega) || 0) * 0.32;
                if (St < 1.5)
                    continue;
                let zt = Math.min(1, St / 14);
                for (D[vt] += rt * (10 + 60 * Zt) * zt * N; D[vt] > 1;) {
                    D[vt]--;
                    let Wt = Ct(0.55, 0.97);
                    ($(re + Ct(-0.1, 0.1), Jt + Ct(-0.15, 0.1), nt + Ct(-0.1, 0.1), c.x * Wt + Ct(-0.4, 0.4), Ct(0.2, 1.2), c.z * Wt + Ct(-0.4, 0.4), Ct(0.09, 0.17) * (1 + 0.5 * bt), Ct(0.6, 1.4), Ct(1.4, 3.2), (0.12 + 0.34 * Zt) * zt * Ct(0.6, 1.2), vm, -1, 0.3, 1.6, 0.5, Jt - 0.8, 0.04),
                        Re() < 0.05 && ((U.x = re), (U.y = Jt), (U.z = nt), ke(0.35)));
                }
            }
            else if (Qt === "coolant" ||
                Qt === "fuel" ||
                Qt === "oil" ||
                Qt === "brakefluid") {
                let ct = o(re, nt), St = Qt === "oil", zt = St ? sy : Qt === "coolant" ? (g ? xm : ry) : hA, Wt = (St ? 11 : Qt === "coolant" ? 26 : 9) * Zt;
                if (!O && Re() < rt * Wt * 1.6)
                    for (let Kt = 0; Kt < 2; Kt++)
                        e.add(re + Ct(-0.08, 0.08), Jt - 0.02, nt + Ct(-0.08, 0.08), c.x * 0.97, Ct(-1.2, 0), c.z * 0.97, Ct(0.0014, 0.0034), St ? bm : ym, 0.8, 0.5, 1, 0, 0.1, 9.81);
                Jt - ct < 0.9 &&
                    jt(St ? W : K, re + Ct(-0.02, 0.02), nt, rt, Wt, zt, zs.DROP, V, St ? 0.028 : 0.034, vt);
            }
            else if (Qt === "sparks") {
                let ct = o(re, nt), St = s.surf(), zt = C[Et.w];
                if (V < 0.8 || Jt - ct > 0.16) {
                    zt.on = !1;
                    continue;
                }
                ((U.surf = St),
                    (U.x = re),
                    (U.y = Jt),
                    (U.z = nt),
                    (U.gh = ct),
                    (U.nx = U.nz = 0),
                    (U.ny = 1),
                    (U.slim = 0),
                    (U.s = Math.max(1.5, V * 0.3)));
                let Wt = Math.min(1, V / 14), Kt = St >= 3 && St <= 5;
                if ((Ee(zt, re, nt, 0.05 + 0.04 * Zt, 0.9), oe[St])) {
                    D[vt] += rt * 260 * Zt * Wt * oe[St];
                    let le = D[vt] | 0;
                    ((D[vt] -= le),
                        le &&
                            lt(le, re, ct + 0.015, nt, -u.x * 0.3, 0.3, -u.z * 0.3, 2 + V * 0.2, 0.8));
                }
                if (St !== 6) {
                    let le = rt * 200 * Zt * Wt * N;
                    Re() < le % 1 && ue(Kt, St);
                    for (let te = le | 0; te > 0; te--)
                        ue(Kt, St);
                }
            }
        }
        for (let vt = 0; vt < 4; vt++)
            if (Tt.shred &&
                Tt.flat &&
                Tt.flat[vt] &&
                Tt.shred[vt] > 0.08 &&
                Tt.shred[vt] < 1 &&
                !Tt.lost[vt]) {
                let Et = Ft[vt], Zt = Math.abs((Et && Et.omega) || 0) * 0.32;
                if (Zt > 4 &&
                    Re() < rt * (12 + 50 * Tt.shred[vt]) * Math.min(1, Zt / 15) * N) {
                    let Qt = s.W[vt].p;
                    ((U.x = Qt.x),
                        (U.y = Qt.y + 0.12),
                        (U.z = Qt.z),
                        Re() < 0.5 && ke(1),
                        $(U.x, U.y + 0.05, U.z, c.x * Ct(0.3, 0.8) + Ct(-0.5, 0.5), Ct(0.2, 1), c.z * Ct(0.3, 0.8) + Ct(-0.5, 0.5), Ct(0.12, 0.22), Ct(0.6, 1.3), Ct(1.2, 2.8), Ct(0.12, 0.3), vm, -1, 0.25, 1.8, 0.5, Qt.y - 0.3, 0.05));
                }
            }
    }
    function ue(rt, Tt) {
        if ((de(), Re() < 0.45)) {
            let pt = rt ? jn : l[Tt];
            $(U.x, U.gh + 0.1, U.z, M.x * Ct(0.1, 0.6) + Ct(-1.1, 1.1), Ct(0.3, 1.9), M.z * Ct(0.1, 0.6) + Ct(-1.1, 1.1), Ct(0.18, 0.36), Ct(0.9, 2.2), rt ? Ct(1.4, 3) : Ct(2.5, 5), Ct(0.26, 0.58) * (Tt === 2 ? 0.4 : 1), pt, -1, rt ? -0.6 : 0, 2, 0.5, U.gh, 0.06);
        }
        if (Re() < 0.6)
            Q(y.x, y.y, y.z, b.x * Ct(0.8, 1.4), b.y * Ct(0.8, 1.7), b.z, Ct(0.002, 0.006), rt ? jn : h[Tt], 0.9, Ct(0.3, 0.8), rt ? 0.4 : 0.05, 0, 0.8, 9.81);
        else if (rt)
            ot(0.022);
        else {
            let pt = 0.003 + 0.016 * Re() ** 3;
            xt(Tt === 2 ? ti.EARTH : ti.STONE, pt, pt * 0.7, pt * 1.2, Tt === 2 ? Td : h[Tt], 0, 24);
        }
    }
    let de = () => {
        y.set(U.x + Ct(-0.06, 0.06), U.gh + 0.04, U.z + Ct(-0.06, 0.06));
        let rt = Ct(0.15, 0.8);
        b.set(M.x * rt + Ct(-2, 2), Ct(0.6, 1.8) + U.s * 0.75 * Re() * Re(), M.z * rt + Ct(-2, 2));
    };
    function ke(rt) {
        let Tt = (0.01 + 0.15 * Re() ** 2) * rt;
        (y.set(U.x + Ct(-0.1, 0.1), U.y, U.z + Ct(-0.1, 0.1)),
            b.set(M.x * Ct(0.1, 0.9) + Ct(-2, 2), Ct(0.8, 5), M.z * Ct(0.1, 0.9) + Ct(-2, 2)),
            xt(ti.RUBBER, 0.003 + Tt * 0.2, Ct(0.002, 0.0045), Tt, ny, 1.6, 26));
    }
    return {
        event: ne,
        stats: Y,
        body: T,
        second: E,
        jobs: j,
        setSpec(rt) {
            L = rt;
        },
        get spec() {
            return L;
        },
        setCar(rt) {
            A = rt;
        },
        reset() {
            for (let rt of j)
                rt.fn = null;
            k.fill(1);
            for (let rt of R)
                rt.on = !1;
            for (let rt of C)
                rt.on = !1;
            ((K.i = W.i = -1), D.fill(0), (q = 0));
        },
        update(rt, Tt, pt, Ft, V) {
            ((N = V),
                (H += rt),
                !(rt <= 0.001 || !A) &&
                    (M.copy(c), Rt(rt), Tt && Tt.h && ee(rt, Tt, L, pt, Ft)));
        },
        restore(rt) {
            ((O = !0), (i.instant = !0));
            try {
                for (let Tt of rt)
                    ne(Tt);
            }
            finally {
                ((O = !1), (i.instant = !1));
            }
        },
    };
}
__ctx.createParticleFx = createParticleFx;
__ctx.ay = () => {
    let s = new __ctx.Yi();
    return (s.setAttribute("position", new __ctx.qe(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)),
        s.setIndex([0, 1, 2, 0, 2, 3]),
        s);
};
__ctx.wa = class {
    constructor(t, e, i, n, r) {
        ((this.kind = i), (this.max = e));
        let o = (this.geo = __ctx.ay()), a = new Float32Array(e * 4);
        for (let l = 0; l < e; l++)
            for (let h = 0; h < 4; h++)
                a[l * 4 + h] = __ctx.Rn(l, h, i.length * 7 + (e % 97));
        (o.setAttribute("iS", new __ctx.ui(a, 4)),
            (o.instanceCount = 0),
            (this.u = {
                uBox: { value: new __ctx._t(...n) },
                uOff: { value: new __ctx._t() },
                uFall: { value: new __ctx._t() },
                uCamV: { value: new __ctx._t() },
                uSize: { value: r },
                uGain: { value: 1 },
                uFwd: { value: new __ctx._t() },
                uClear: { value: 1 },
            }),
            (this.mat = Sr(t, {
                uniforms: this.u,
                defines: { [i.toUpperCase()]: "" },
                vertexShader: `attribute vec4 iS; uniform vec3 uBox, uOff, uFall, uCamV, uFwd; uniform float uSize, uGain, uClear; uniform vec2 uRes; ${__ctx.Bl}
      varying vec2 vU; varying vec4 vC; varying float vL, vN;
      void main(){
        vec3 q = iS.xyz * uBox + uOff * (.75 + .5 * iS.w), ctr = uCam + uFwd * uBox * .34; float ph = iS.w * 6.283; q += vec3(sin(uTime * (.8 + iS.x) + ph), .4 * sin(uTime * 1.1 + ph * 2.), cos(uTime * (.7 + iS.z) + ph)) * ${i === "snow" ? ".22" : ".35"};
        vec3 c = mod(q - ctr + uBox * .5, uBox) - uBox * .5 + ctr; vec3 V = c - uCam; float d = length(V); V /= max(d, 1e-3);
        vec3 lc = (uW2C * vec4(c, 1.)).xyz; bool inside = uClear > .5 && abs(lc.x) < uBody.x && lc.y > -.1 && lc.y < uBody.y && abs(lc.z) < uBody.z;
        float px = d / (projectionMatrix[1][1] * max(uRes.y, 540.) * .5), size = uSize * (.55 + .9 * iS.w), w = max(size, px * .60), thin = size / w; vec3 rv = uFall - uCamV; vec3 st = rv * .0038; st -= V * dot(st, V); float L = min(length(st), .9); vec3 dir = L > 1e-4 ? st / L : vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 e = abs(c - ctr) / (uBox * .5); float edge = smoothstep(1., .82, max(e.x, max(e.y, e.z))), near = smoothstep(.45, ${i === "snow" ? "2.4" : "1.1"}, d);
      #ifdef LEAF
        float a = uTime * (1.5 + 2. * iS.x) + ph, b = uTime * (1. + 2. * iS.z) + ph * 3.; vec3 X = vec3(cos(a), sin(b) * .5, sin(a)), N = normalize(vec3(-sin(a) * cos(b), .6 + .4 * sin(b), cos(a) * cos(b))); X = normalize(X - N * dot(X, N)); vec3 Y = cross(N, X), p = c + X * position.x * w * 1.6 + Y * position.y * w + dir * dot(position.xy, vec2(.5)) * L * .4; vL = 1.; vN = abs(dot(N, V));
        vec3 alb = mix(vec3(.42, .27, .05), vec3(.30, .12, .03), iS.y) * (.7 + .6 * iS.z), sky = skyAmb(c); float sh = airShadow(c); vec3 lit = alb * (uSunC * .3183 * sh * (.35 * abs(dot(N, uSunDir)) + 1.2 * max(dot(V, uSunDir), 0.) * abs(dot(N, uSunDir)) + .25) + sky * .8); float al = near * edge;
      #else
        L += w; vec3 side = normalize(cross(dir, V)), p = c + dir * position.x * L + side * position.y * w; vL = L / w; vN = 1.; float mu = dot(V, uSunDir), sh = airShadow(c);
        #ifdef SNOW
        vec3 alb = vec3(.92, .95, 1.), sky = skyAmb(c), lit = alb * (uSunC * .3183 * sh * (.45 + 4.5 * pow(max(mu, 0.), 8.)) + sky * 1.05 + lampAir(c) * .62); float al = .85 * near * edge * thin * thin * clamp(w / L * 2.2 + .16, 0., 1.);
        #else
        float tw = .35 + .65 * pow(.5 + .5 * sin(uTime * (2. + 5. * iS.x) + ph), 3.); vec3 alb = mix(vec3(.75, .66, .5), vec3(1., .97, .9), iS.y), sky = skyAmb(c), lit = alb * (uSunC * .3183 * sh * (.5 + 9. * pow(max(mu, 0.), 5.)) * tw + sky * .35); float al = .55 * near * edge * thin * thin * clamp(w / L * 2. + .10, 0., 1.);
        #endif
      #endif
        al *= uGain; float T = exp(-fogOD(uCam, c - uCam, d)); vC = vec4(lit * al * T + fogIn(V) * (1. - T) * al, al); vFogW = c; vU = position.xy; gl_Position = inside || al < .002 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,
                fragmentShader: `${__ctx.Fo} varying vec2 vU; varying vec4 vC; varying float vL, vN; void main(){
      #ifdef LEAF
        float x = vU.x, y = vU.y, e = abs(y) - .85 * (1. - x * x) * (1. - .25 * x); if (e > 0.) discard; float a = smoothstep(0., -.15, e) * softFade(.03); gl_FragColor = vC * a * (.75 + .25 * smoothstep(.0, .12, abs(y)));
      #else
        float x = max(abs(vU.x) * vL - (vL - 1.), 0.), r = x * x + vU.y * vU.y; if (r > 1.) discard; float a = (1. - r) * softFade(.06); if (a < .003) discard; gl_FragColor = vC * min(a * 1.5, 1.);
      #endif
      }`,
            })),
            (this.mesh = new __ctx.Xe(o, this.mat)),
            (this.mesh.frustumCulled = !1),
            (this.mesh.renderOrder = 7));
    }
    update(t, e, i, n, r, o) {
        let a = this.u, l = a.uOff.value;
        l.addScaledVector(e, t);
        for (let h of ["x", "y", "z"]) {
            let c = a.uBox.value[h] * 4;
            l[h] = l[h] % c;
        }
        (a.uFall.value.copy(e),
            a.uCamV.value.copy(i),
            a.uFwd.value.copy(n),
            (a.uGain.value = r),
            (this.geo.instanceCount = Math.min(this.max, o | 0)),
            (this.mesh.visible = r > 0.003 && o > 0));
    }
    dispose() {
        (this.geo.dispose(), this.mat.dispose());
    }
};
__ctx.Ad = class {
    constructor(t) {
        this.u = { uInvVP: { value: new __ctx.Pe() }, uDens: { value: 0.002 } };
        let e = new __ctx.Ci();
        (e.setAttribute("position", new __ctx.qe(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)),
            (this.mat = Sr(t, {
                uniforms: { ...this.u, uNoiseT: { value: __ctx.Qs() } },
                vertexShader: "uniform mat4 uInvVP; varying vec3 vD; uniform vec3 uCam; void main(){ vec4 p = uInvVP * vec4(position.xy, 1., 1.); vD = p.xyz / p.w - uCam; gl_Position = vec4(position.xy, 0., 1.); }",
                fragmentShader: `uniform vec3 uCam; uniform float uTime; uniform sampler2D uDepth, uNoiseT; uniform vec2 uRes, uNearFar; uniform float uDens; uniform vec3 uTailP[2], uTailD, uTailC; varying vec3 vD; ${__ctx.ud}
      void main(){ vec3 D = normalize(vD), fw = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); float z = texture2D(uDepth, gl_FragCoord.xy / uRes).x, zl = uNearFar.x * uNearFar.y / max(uNearFar.y - z * (uNearFar.y - uNearFar.x), 1e-5), mx = min(zl / max(dot(D, fw), .05), 70.);
        // clip the ray to the half space in front of the lamps, then steps that grow with distance
        float dn = dot(D, uBeamD), h = dot(uBeamP - uCam, uBeamD), t0 = 0., t1 = mx; if (abs(dn) > 1e-4) { float t = h / dn; if (dn > 0.) t0 = max(t0, t); else t1 = min(t1, t); } vec3 s = vec3(0.); float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + uTime * 7.13);
        if (t1 > t0) for (int i = 0; i < 14; i++) { float a = float(i) / 14., b = float(i + 1) / 14.; float ta = t0 + (t1 - t0) * a * a, tb = t0 + (t1 - t0) * b * b, t = mix(ta, tb, j); vec3 p = uCam + D * t; float n = texture2D(uNoiseT, p.xz * .045 + uTime * .02).r * .8 + .6; s += beamAt(p) * n * (tb - ta) * smoothstep(.2, 2.5, length(p - uBeamP)); }
        gl_FragColor = vec4(min(s * uDens, vec3(30.)), 0.); }`,
            })),
            (this.mesh = new __ctx.Xe(e, this.mat)),
            (this.mesh.frustumCulled = !1),
            (this.mesh.renderOrder = 6),
            (this.m = new __ctx.Pe()));
    }
    update(t, e) {
        (this.u.uInvVP.value.multiplyMatrices(t.matrixWorld, t.projectionMatrixInverse),
            (this.u.uDens.value = e),
            (this.mesh.visible = e > 0));
    }
    dispose() {
        (this.mesh.geometry.dispose(), this.mat.dispose());
    }
};
__ctx.ly = `uniform mat4 uInvView; varying vec3 vRay; ${__ctx.Fo}
vec3 worldAt(){ return uCam + vRay * gl_FragCoord.w * sceneZ(); }`;
__ctx.cy = "uniform vec3 uCam; varying vec3 vRay; void main(){ vec4 w = modelMatrix * vec4(position, 1.), v = viewMatrix * w; vRay = w.xyz - uCam; gl_Position = projectionMatrix * v; }";
}
