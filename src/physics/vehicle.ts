// @ts-nocheck
export function init(__ctx: any): void {
var Al = 9.81, V2 = 1.2, Ys = 60 / (2 * Math.PI), qE = 480, W2 = 24;
__ctx.Wu = 28;
var He = (s, t, e) => (s < t ? t : s > e ? e : s), q2 = (s) => {
    let t = __ctx.ls[s & 7].bk;
    return t < 5e4 ? 0.35 : t < 14e4 ? 0.7 : 1;
}, $r = (s) => (Number.isFinite(s) ? s : 0), oh = (s, t) => (s === !0 ? 1 : s === !1 ? 0 : Number.isFinite(s) ? s : t), ah = (s) => ((s = He(s, 0, 1)), s * s * (3 - 2 * s));
function G2(s, t) {
    let e = s.length;
    if (t <= s[0][0])
        return s[0][1] * Math.max(0, t / s[0][0]);
    for (let i = 1; i < e; i++)
        if (t < s[i][0]) {
            let n = s[i - 1], r = s[i];
            return n[1] + ((r[1] - n[1]) * (t - n[0])) / (r[0] - n[0]);
        }
    return s[e - 1][1];
}
var xr = new Float64Array(9), ma = new Float64Array(3), ga = new Float64Array(3), on = new Float64Array(6), GE = new Float64Array(0), X2 = 7, kl = 12, yr = new Float64Array(kl), Y2 = new Float64Array(kl), br = new Float64Array(kl), K2 = new Float64Array(kl), lh = new Float64Array(kl), pa = new Float64Array(kl), Cs = 0;
function K0(s, t, e, i, n, r) {
    let o = (yr[Cs] = s[0] * t + s[1] * e + s[2] * i);
    Y2[Cs] = s[3] * t + s[4] * e + s[5] * i;
    let a = (br[Cs] = s[6] * t + s[7] * e + s[8] * i);
    ((K2[Cs] = n - r * (lh[Cs] = Math.sqrt(o * o + a * a))), Cs++);
}
function j2(s, t, e, i) {
    for (let n = 0; n < Cs; n++)
        if (n !== e && n !== i && yr[n] * s + br[n] * t > pa[n] + 1e-9)
            return !1;
    return !0;
}
function XE(s, t, e, i, n, r, o, a) {
    let l = o + a, h = 0, c = 0;
    Cs = 0;
    for (let S = 0; S < 3; S++)
        ((h += ((ma[S] + ga[S]) / 2) * s[3 + S]),
            (c += ((ga[S] - ma[S]) / 2) * Math.abs(s[3 + S])),
            K0(s, S === 0 ? 1 : 0, S === 1 ? 1 : 0, S === 2 ? 1 : 0, ga[S], a),
            K0(s, S === 0 ? -1 : 0, S === 1 ? -1 : 0, S === 2 ? -1 : 0, -ma[S], a));
    for (let S = 0; S < t.length; S += 4)
        K0(s, t[S], t[S + 1], t[S + 2], t[S + 3], a);
    let f = Math.max(h - c, n), u = (Math.min(h + c, r) - f) / X2;
    if (u <= 0)
        return 0;
    let p = 0, g = 0, m = 0, d = 0, v = !1, x = 0, b = 0, y = 0, w = 0;
    for (let S = 0; S < X2; S++) {
        let M = f + u * (S + 0.5), _ = 9, T = 0, E = 0, k = e, z = i, D = !1, R = !1;
        for (let I = 0; I < Cs; I++) {
            let C = (pa[I] = K2[I] - Y2[I] * M), A = lh[I];
            if (A < 0.001) {
                C < 0 && (D = !0);
                continue;
            }
            let L = (C - yr[I] * e - br[I] * i) / A;
            (L < -l && (D = !0),
                L < 0 && (R = !0),
                L < _ && ((_ = L), (T = -yr[I] / A), (E = -br[I] / A)));
        }
        if (!D) {
            if (R) {
                let I = 1e9;
                for (let A = 0; A < Cs && I > 1e8; A++) {
                    let L = (pa[A] - yr[A] * e - br[A] * i) / (lh[A] * lh[A]);
                    if (lh[A] < 0.001 || L >= 0)
                        continue;
                    let O = e + yr[A] * L, N = i + br[A] * L;
                    j2(O, N, A, A) &&
                        ((k = O), (z = N), (I = (O - e) * (O - e) + (N - i) * (N - i)));
                }
                if (I > 1e8)
                    for (let A = 0; A < Cs; A++)
                        for (let L = A + 1; L < Cs; L++) {
                            let O = yr[A] * br[L] - br[A] * yr[L];
                            if (Math.abs(O) < 1e-6)
                                continue;
                            let N = (pa[A] * br[L] - br[A] * pa[L]) / O, H = (yr[A] * pa[L] - pa[A] * yr[L]) / O, q = (N - e) * (N - e) + (H - i) * (H - i);
                            q < I && j2(N, H, A, L) && ((I = q), (k = N), (z = H));
                        }
                let C = Math.sqrt(I);
                if (C >= l)
                    continue;
                ((_ = l - C), C > 1e-6 && ((T = (k - e) / C), (E = (z - i) / C)));
            }
            else
                _ += l;
            (v || ((v = !0), (d = M - u / 2), (x = k), (b = z)),
                _ > p + 0.02 && (y = M - u / 2),
                _ > p - 0.02 && (w = M + u / 2),
                _ > p && ((p = _), (g = T), (m = E)));
        }
    }
    return p > r - d
        ? ((on[0] = on[2] = 0),
            (on[1] = 1),
            (on[3] = x),
            (on[4] = r),
            (on[5] = b),
            r - d)
        : ((on[0] = g),
            (on[1] = 0),
            (on[2] = m),
            (on[3] = e + g * o),
            (on[4] = He(-0.05, y, w)),
            (on[5] = i + m * o),
            p);
}
__ctx.VehiclePhysics = class {
    constructor(t, e, i, n) {
        ((this.car = t),
            (this.stage = e),
            (this.settings = Object.assign({
                abs: 1,
                tc: 0.5,
                stability: 0.5,
                steerAssist: 1,
                autoGear: !0,
                damage: 1,
            }, i || {})),
            (this.pos = new Float64Array(3)),
            (this.quat = new Float64Array(4)),
            (this.quat[3] = 1),
            (this.vel = new Float64Array(3)),
            (this.angvel = new Float64Array(3)),
            (this.accel = new Float64Array(3)),
            (this.speed = 0),
            (this.forwardSpeed = 0),
            (this.beta = 0),
            (this.yawRate = 0),
            (this.time = 0),
            (this.airTime = 0),
            (this.grounded = 4),
            (this.upY = 1),
            (this.hold = !1),
            (this.steerWheel = 0),
            (this.steerAngle = 0),
            (this.throttle = 0),
            (this.brake = 0),
            (this.handbrake = 0),
            (this.aligning = 0),
            (this.events = []),
            (this.engine = {
                rpm: t.engine.idle,
                idle: t.engine.idle,
                redline: t.engine.redline,
                throttle: 0,
                load: 0,
                boost: 0,
                gear: 1,
                shifting: !1,
                limiter: !1,
                als: !1,
                torque: 0,
            }),
            (this.damage = {
                body: 0,
                engine: 0,
                gearbox: 0,
                suspension: 0,
                steering: 0,
                lights: 0,
            }),
            (this.wheels = []));
        for (let v = 0; v < 4; v++)
            this.wheels.push({
                steer: 0,
                spin: 0,
                omega: 0,
                comp: 0,
                hub: new Float64Array(3),
                contact: !1,
                load: 0,
                slipRatio: 0,
                slipAngle: 0,
                slide: 0,
                surf: 0,
                px: 0,
                py: 0,
                pz: 0,
                nx: 0,
                ny: 1,
                nz: 0,
                punctured: !1,
                bent: 0,
                camber: 0,
                brake: 0,
                wear: 0,
            });
        ((this.cg = new Float64Array(3)),
            (this.q = this.quat),
            (this.v = this.vel),
            (this.w = this.angvel));
        let r = () => new Float64Array(4);
        ((this.comp = r()),
            (this.cd = r()),
            (this.om = r()),
            (this.ux = r()),
            (this.uy = r()),
            (this.spin = r()),
            (this.gnx = r()),
            (this.gny = r()),
            (this.gnz = r()),
            (this.mu = r()),
            (this.N = r()),
            (this.dragW = r()),
            (this.surfW = new Int32Array(4)),
            (this.steerW = r()),
            (this.toe = r()),
            (this.camb = r()),
            (this.kap = r()),
            (this.alp = r()),
            (this.sld = r()),
            (this.rhoY = r()),
            (this.muN = r()),
            (this.absF = r()),
            (this.punct = new Uint8Array(4)),
            (this.rx = r()),
            (this.ry = r()),
            (this.rz = r()),
            (this.cx = r()),
            (this.cy = r()),
            (this.cz = r()),
            (this.fx = r()),
            (this.fy = r()),
            (this.fz = r()),
            (this.sx = r()),
            (this.sy = r()),
            (this.sz = r()),
            (this.tvx = r()),
            (this.tvy = r()),
            (this.secx = r()),
            (this.secy = r()),
            (this.dx = r()),
            (this.dy = r()),
            (this.cl = r()),
            (this.ply = r()),
            (this.nN = r()),
            (this.kn = r()),
            (this.cn = r()),
            (this.iE = r()),
            (this.wF = r()),
            (this.fu = r()),
            (this.fs = r()),
            (this.kk = r()),
            (this.cc = r()),
            (this.brT = r()),
            (this.lamB = r()),
            (this.wOld = r()),
            (this.pen = r()),
            (this.fx1 = r()),
            (this.fy1 = r()),
            (this.stub = r()),
            (this._w = r()),
            (this._i = r()),
            (this._b = r()),
            (this.lamC = 0),
            (this.lamF = 0),
            (this.lamM = 0),
            (this.lamR = 0),
            (this.we = t.engine.idle / Ys),
            (this._g = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 }));
        let o = t, a = o.wheelbase;
        this.M = o.mass + (o.crew || 0);
        let l = 2 * o.wheel.unsprungF + 2 * o.wheel.unsprungR;
        ((this.Ms = this.M - l),
            (this.cgY = o.cg.y),
            (this.cgZ = o.cg.z),
            (this.I = [o.inertia.pitch, o.inertia.yaw, o.inertia.roll]),
            (this.wx = Float64Array.of(o.trackF / 2, -o.trackF / 2, o.trackR / 2, -o.trackR / 2)),
            (this.wz = Float64Array.of(a / 2, a / 2, -a / 2, -a / 2)),
            (this.mw = Float64Array.of(o.wheel.unsprungF, o.wheel.unsprungF, o.wheel.unsprungR, o.wheel.unsprungR)));
        let h = (this.Ms * Al * (a / 2 + o.cg.z)) / a / 2, c = (this.Ms * Al * (a / 2 - o.cg.z)) / a / 2;
        ((this.Fs0 = Float64Array.of(h, h, c, c)),
            (this.N0 = Float64Array.from(this.Fs0, (v, x) => v + this.mw[x] * Al)),
            (this.R0 = Float64Array.from(this.N0, (v) => o.wheel.radius + v / o.tyre.kv)),
            this._buildBodyPoints(),
            (this.dmg = new __ctx.VehicleDamageModel(this, n)),
            (this.K = this.dmg.K));
        let f = this.dmg.C, u = this.cgY, p = this.cgZ, g = 0.05, m = this.boxW - 0.17;
        ((this.cell = {
            lo: [-m, f.min[1] - u, f.min[2] + g - p],
            hi: [m, f.max[1] - g - u, f.max[2] - g - p],
            cut: Float64Array.from((f.planes || [])
                .filter((v) => v.filter((x, b) => b < 3 && x).length > 1)
                .flatMap((v) => [v[0], v[1], v[2], v[3] - g - v[1] * u - v[2] * p])),
        }),
            (this.kSteer = 0),
            (this.kThr = 0),
            (this.kBrk = 0),
            (this.delta = 0),
            (this.turbo = 0),
            (this.thrE = 0),
            (this.Te = 0),
            (this.clCap = 0),
            (this.tcF = 1),
            (this.gear = 1),
            (this.shiftT = 0),
            (this.sinceShift = 9),
            (this.liftT = 0),
            (this.revT = 0),
            (this.limT = 0),
            (this.popT = 0),
            (this.prevUp = !1),
            (this.prevDn = !1),
            (this.reverseMode = !1),
            (this.pathRate = 0),
            (this.assistM = 0),
            (this.hbCut = 0),
            (this.scrapeT = 0),
            (this.hitT = 0),
            (this.rolled = !1),
            (this.stalled = !1),
            (this.rnd = 1234567),
            (this.tick = 0),
            (this.pv = new Float64Array(3)),
            (this.sol = new Array(W2).fill(null)),
            (this.nsol = 0),
            (this._solCb = (v) => {
                !v.down && this.nsol < W2 && (this.sol[this.nsol++] = v);
            }),
            (this.good = new Float64Array(24)),
            (this.tyreGrip = new Float64Array(8).fill(1)),
            (this.wearRate = 1),
            (this.punctureRate = 1),
            (this.wear = r()),
            (this.axF = this.axR = 1),
            (this.slideT = 0),
            (this.rideH = 0),
            (this.finalK = 1),
            (this.diffK = 1),
            (this.bias = t.brakes.bias),
            this._setSurfaces());
        let d = e && Number.isFinite(e.startS) ? e.startS : 0;
        this.reset(d, 0);
    }
    _setSurfaces() {
        let t = this.stage && this.stage.surfaces;
        ((this.sMu = new Float64Array(8)),
            (this.sDrag = new Float64Array(8)),
            (this.sPl = new Float64Array(8)));
        for (let e = 0; e < 8; e++) {
            let i = (t && t[e]) || __ctx.nh[e], n = __ctx.nh[e];
            ((this.sMu[e] =
                (Number.isFinite(i.mu) ? i.mu : n.mu) * this.tyreGrip[e]),
                (this.sDrag[e] = Number.isFinite(i.drag) ? i.drag : n.drag),
                (this.sPl[e] =
                    __ctx.ls[e].plough *
                        (Number.isFinite(i.loose) && n.loose > 0
                            ? He(i.loose / n.loose, 0.3, 1.6)
                            : 1)));
        }
    }
    _buildBodyPoints() {
        let t = this.car.body, e = t.W / 2, i = t.L / 2, n = t.H, r = t.clearance, o = this.car.wheelbase / 2, a = [
            [e - 0.14, 0.26, i - 0.1],
            [-(e - 0.14), 0.26, i - 0.1],
            [0, r + 0.02, o + 0.12],
            [0.42, r, 0.35],
            [-0.42, r, 0.35],
            [0, r + 0.02, -o + 0.25],
            [e - 0.05, 0.22, 0],
            [-(e - 0.05), 0.22, 0],
            [e - 0.14, 0.32, -i + 0.08],
            [-(e - 0.14), 0.32, -i + 0.08],
            [e * 0.8, 0.86, i - 0.42],
            [-e * 0.8, 0.86, i - 0.42],
            [e * 0.66, n - 0.03, 0.3],
            [-e * 0.66, n - 0.03, 0.3],
            [e * 0.66, n - 0.02, -0.8],
            [-e * 0.66, n - 0.02, -0.8],
            [e - 0.02, 0.72, 0.1],
            [-(e - 0.02), 0.72, 0.1],
            [e * 0.8, 0.92, -i + 0.15],
            [-e * 0.8, 0.92, -i + 0.15],
            [e * 0.62, t.wingY, t.wingZ],
            [-e * 0.62, t.wingY, t.wingZ],
        ], l = a.length + 4, h = this.car.wheel.radius;
        for (let c = 0; c < 4; c++)
            a.push([
                this.wx[c] - Math.sign(this.wx[c]) * 0.09,
                h - 0.13,
                this.wz[c],
            ]);
        ((this.bn = l - 4),
            (this.bLow = 10),
            (this.bx = new Float64Array(l)),
            (this.by = new Float64Array(l)),
            (this.bz = new Float64Array(l)),
            (this.bh = new Float64Array(l).fill(-1e9)),
            (this.bnx = new Float64Array(l)),
            (this.bny = new Float64Array(l).fill(1)),
            (this.bnz = new Float64Array(l)),
            (this.bgx = new Float64Array(l)),
            (this.bgz = new Float64Array(l)),
            (this.bs = new Int32Array(l)),
            (this.bon = new Uint8Array(l)),
            (this.bOnPrev = new Uint8Array(l)),
            (this.bact = new Int32Array(l)),
            (this.nact = 0));
        for (let c = 0; c < l; c++)
            ((this.bx[c] = a[c][0]),
                (this.by[c] = a[c][1] - this.cgY),
                (this.bz[c] = a[c][2] - this.cgZ));
        ((this.boxW = e - 0.02),
            (this.boxF = i - this.cgZ),
            (this.boxR = -i - this.cgZ),
            (this.boxB = 0.16 - this.cgY),
            (this.boxT = n - this.cgY),
            (this.bx0 = this.bx.slice()),
            (this.by0 = this.by.slice()),
            (this.bz0 = this.bz.slice()),
            (this.boxF0 = this.boxF),
            (this.boxR0 = this.boxR));
    }
    reset(t, e = 0, i) {
        let n = this.stage, r = n.n, o = n.ds || 1, a = He(t / o, 0, r - 1.001), l = Math.floor(a), h = a - l, c = (d) => d[l] + (d[l + 1] - d[l]) * h, f = c(n.tx), u = c(n.tz), p = Math.hypot(f, u) || 1;
        ((f /= p), (u /= p), i && i.reverse && ((f = -f), (u = -u)));
        let g = c(n.x) - u * e * (i && i.reverse ? -1 : 1), m = c(n.z) + f * e * (i && i.reverse ? -1 : 1);
        this.resetAt(g, m, Math.atan2(f, u));
    }
    resetAt(t, e, i) {
        let n = this._g, r = this.stage, o = this.car.wheelbase, a = this.car.trackF, l = Math.sin(i), h = Math.cos(i), c = h, f = -l, u = [0, 0, 0, 0];
        for (let D = 0; D < 4; D++)
            (r.ground(t + l * this.wz[D] + c * this.wx[D], e + h * this.wz[D] + f * this.wx[D], n),
                (u[D] = n.h));
        let p = (u[0] + u[1] + u[2] + u[3]) / 4, g = (u[0] + u[1] - u[2] - u[3]) / 2 / o, m = (u[0] + u[2] - u[1] - u[3]) / 2 / a, d = l, v = g, x = h, b = Math.hypot(d, v, x);
        ((d /= b), (v /= b), (x /= b));
        let y = c, w = m, S = f, M = y * d + w * v + S * x;
        ((y -= M * d),
            (w -= M * v),
            (S -= M * x),
            (b = Math.hypot(y, w, S)),
            (y /= b),
            (w /= b),
            (S /= b));
        let _ = v * S - x * w, T = x * y - d * S, E = d * w - v * y;
        (this._quatFromBasis(y, w, S, _, T, E, d, v, x),
            (this.cg[0] = t + _ * this.cgY + d * this.cgZ),
            (this.cg[1] = p + T * this.cgY + v * this.cgZ + this.rideH),
            (this.cg[2] = e + E * this.cgY + x * this.cgZ),
            this.v.fill(0),
            this.w.fill(0),
            this.comp.fill(-this.rideH),
            this.cd.fill(0),
            this.om.fill(0),
            this.ux.fill(0),
            this.uy.fill(0),
            this.lamB.fill(0),
            this.gnx.fill(0),
            this.gny.fill(1),
            this.gnz.fill(0),
            this.N.set(this.N0),
            this.absF.fill(1),
            (this.lamC = this.lamF = this.lamM = this.lamR = 0),
            (this.we = this.car.engine.idle / Ys),
            (this.turbo = 0),
            (this.thrE = 0),
            (this.Te = 0),
            (this.clCap = 0),
            (this.tcF = 1),
            (this.gear = 1),
            (this.shiftT = 0),
            (this.sinceShift = 9),
            (this.kSteer = this.kThr = this.kBrk = this.delta = 0),
            (this.reverseMode = !1),
            (this.revT = 0),
            (this.airTime = 0),
            (this.rolled = !1),
            (this.pathRate = 0),
            (this.assistM = 0),
            (this.axF = this.axR = 1),
            (this.slideT = 0),
            (this.nact = 0),
            (this.nsol = 0),
            (this.hbCut = 0),
            this.bh.fill(-1e9),
            this.bon.fill(0),
            this.bOnPrev.fill(0),
            this.accel.fill(0),
            this.dmg.moved());
        for (let D = 0; D < 4; D++)
            ((this.surfW[D] = 0), (this.mu[D] = 0));
        let k = this.hold, z = this.events.length;
        this.hold = !0;
        for (let D = 0; D < 90; D++)
            this.step(1 / 120, null);
        ((this.hold = k),
            (this.events.length = Math.min(this.events.length, z)),
            this.v.fill(0),
            this.w.fill(0),
            this.cd.fill(0),
            this._save(),
            this._outputs(0));
    }
    _quatFromBasis(t, e, i, n, r, o, a, l, h) {
        let c = this.q, f = t + r + h;
        if (f > 0) {
            let u = Math.sqrt(f + 1) * 2;
            ((c[3] = u / 4),
                (c[0] = (o - l) / u),
                (c[1] = (a - i) / u),
                (c[2] = (e - n) / u));
        }
        else if (t > r && t > h) {
            let u = Math.sqrt(1 + t - r - h) * 2;
            ((c[3] = (o - l) / u),
                (c[0] = u / 4),
                (c[1] = (n + e) / u),
                (c[2] = (a + i) / u));
        }
        else if (r > h) {
            let u = Math.sqrt(1 + r - t - h) * 2;
            ((c[3] = (a - i) / u),
                (c[0] = (n + e) / u),
                (c[1] = u / 4),
                (c[2] = (l + o) / u));
        }
        else {
            let u = Math.sqrt(1 + h - t - r) * 2;
            ((c[3] = (e - n) / u),
                (c[0] = (a + i) / u),
                (c[1] = (l + o) / u),
                (c[2] = u / 4));
        }
    }
    repair(t) {
        if ((this.dmg.repair(t === void 0 ? null : Array.isArray(t) ? t : [t]), !t)) {
            this.punct.fill(0);
            for (let e of this.wheels)
                ((e.punctured = !1), (e.lost = !1));
        }
    }
    setTyre(t) {
        for (let e = 0; e < 8; e++)
            this.tyreGrip[e] =
                t && t.grip && Number.isFinite(t.grip[e]) ? t.grip[e] : 1;
        ((this.wearRate = t && Number.isFinite(t.wear) ? t.wear : 1),
            (this.punctureRate = t && Number.isFinite(t.puncture) ? t.puncture : 1),
            this.wear.fill(0),
            this._setSurfaces());
    }
    applySetup(t) {
        ((t = t || {}),
            (this.rideH = He($r(t.rideHeight), -0.03, 0.03)),
            (this.finalK = Number.isFinite(t.finalDrive)
                ? He(t.finalDrive, 0.8, 1.25)
                : 1),
            (this.diffK = Number.isFinite(t.diffLock)
                ? 0.35 + 1.3 * He(t.diffLock, 0, 1)
                : 1),
            (this.bias = He(this.car.brakes.bias +
                (Number.isFinite(t.brakeFront) ? t.brakeFront - 0.62 : 0), 0.35, 0.8)));
    }
    getDamage() {
        return this.dmg.save();
    }
    setDamage(t, e) {
        if (!t || t.v === 1) {
            this.dmg.load(t, e);
            return;
        }
        let i = this.dmg.faults;
        for (let n of Object.keys(t))
            n in i.h && i.hurt(n, He($r(t[n]), 0, 1), !0);
        i.apply();
    }
    lostWheel(t, e) {
        let i = this.wheels[t];
        ((i.lost = !0),
            (i.contact = !1),
            (this.N[t] = this.nN[t] = 0),
            (this.punct[t] = 0),
            e ||
                this._ev("part", 1, this.cg[0] + this.rx[t], this.cg[1] + this.ry[t], this.cg[2] + this.rz[t], 0, 1, 0, {
                    name: "wheel_" + ["FL", "FR", "RL", "RR"][t],
                    state: 2,
                    mass: 30,
                    size: this.car.wheel.radius * 2,
                    omega: this.om[t],
                }),
            (this.om[t] = 0));
    }
    _ev(t, e, i, n, r, o, a, l, h) {
        if (this.events.length > 63)
            return null;
        let c = {
            type: t,
            strength: He($r(e), 0, 1),
            pos: [i, n, r],
            normal: [o, a, l],
            solid: null,
        };
        return (h && Object.assign(c, h), this.events.push(c), c);
    }
    _rand() {
        return ((this.rnd = (Math.imul(this.rnd, 1103515245) + 12345) & 2147483647),
            this.rnd / 2147483647);
    }
    step(t, e) {
        if (!(t > 0))
            return;
        (t > 0.05 && (t = 0.05),
            (this.time += t),
            this.tick++,
            this._controls(t, e),
            this._nearGround(t));
        let i = this.v, n = this.cg;
        ((this.nsol = 0),
            this.stage.solids &&
                this.stage.solids(n[0], n[2], 2.9 + this.speed * t * 1.5, this._solCb));
        let r = Math.max(1, Math.ceil(t * qE - 1e-6)), o = t / r, a = this.dmg;
        a.begin(t);
        let l = i[0], h = i[1], c = i[2];
        for (let f = 0; f < r; f++)
            (this._sub(o), this.nsol && this._solids(o), a.sub(o));
        ((this.pen[0] > 0.4 ||
            this.pen[1] > 0.4 ||
            this.pen[2] > 0.4 ||
            this.pen[3] > 0.4) &&
            this._unbury(),
            this._ok() ? (this.tick & 31) === 0 && this._save() : this._restore(),
            (this.pv[0] = l),
            (this.pv[1] = h),
            (this.pv[2] = c),
            this._outputs(t),
            a.end(t));
    }
    _unbury() {
        let t = this._g, e = this.cg;
        this.stage.ground(e[0], e[2], t);
        let i = t.h + (this.upY > 0.5 ? this.cgY : 0.75) - e[1];
        if (i > 0.25) {
            (this.dmg.lifted(),
                (e[1] += i),
                this.v[1] < 0 && (this.v[1] = 0),
                (this.v[0] *= 0.7),
                (this.v[2] *= 0.7));
            for (let n = 0; n < 3; n++)
                this.w[n] *= 0.4;
            (this.bh.fill(-1e9), (this.nact = 0));
        }
        this.pen.fill(0);
    }
    _ok() {
        let t = this.cg, e = this.v, i = this.w, n = this.q, r = t[0] +
            t[1] +
            t[2] +
            e[0] +
            e[1] +
            e[2] +
            i[0] +
            i[1] +
            i[2] +
            n[0] +
            n[1] +
            n[2] +
            n[3] +
            this.om[0] +
            this.om[1] +
            this.om[2] +
            this.om[3] +
            this.we +
            this.comp[0] +
            this.comp[1] +
            this.comp[2] +
            this.comp[3];
        return (Number.isFinite(r) &&
            Math.abs(e[0]) < 200 &&
            Math.abs(e[1]) < 200 &&
            Math.abs(e[2]) < 200 &&
            Math.abs(i[0]) < 60 &&
            Math.abs(i[1]) < 60 &&
            Math.abs(i[2]) < 60);
    }
    _save() {
        let t = this.good;
        (t.set(this.cg, 0), t.set(this.q, 3));
        for (let e = 0; e < 4; e++)
            t[7 + e] = this.comp[e];
    }
    _restore() {
        let t = this.good;
        for (let e = 0; e < 3; e++)
            ((this.cg[e] = t[e]), (this.v[e] = 0), (this.w[e] = 0));
        for (let e = 0; e < 4; e++)
            ((this.q[e] = t[3 + e]),
                (this.comp[e] = He($r(t[7 + e]), -0.1, 0.1)),
                (this.cd[e] = 0),
                (this.om[e] = 0),
                (this.ux[e] = 0),
                (this.uy[e] = 0),
                (this.lamB[e] = 0),
                (this.absF[e] = 1),
                (this.mu[e] = 0));
        ((this.we = this.car.engine.idle / Ys),
            (this.lamC = this.lamF = this.lamM = this.lamR = 0),
            (this.Te = 0),
            (this.turbo = 0),
            (this.delta = 0),
            (this.pathRate = 0),
            (this.assistM = 0),
            this.accel.fill(0),
            this.dmg.moved(),
            (this.restored = (this.restored || 0) + 1));
    }
    _controls(t, e) {
        let i = this.car, n = i.engine, r = this.settings, o = this.K, a = this.q, l = this.v, h = this.w, c = 0, f = 0, u = 0, p = 0, g = 0, m = !0, d = !1, v = !1, x = !1;
        e &&
            ((c = He($r(+e.steer), -1, 1)),
                (f = He($r(+e.throttle), 0, 1)),
                (u = He($r(+e.brake), 0, 1)),
                (p = He($r(+e.handbrake), 0, 1)),
                (g = He($r(+e.clutch), 0, 1)),
                (m = !!e.analog),
                (d = !!e.raw),
                (v = !!e.gearUp),
                (x = !!e.gearDown));
        let b = v && !this.prevUp, y = x && !this.prevDn;
        ((this.prevUp = v), (this.prevDn = x));
        let w = a[0], S = a[1], M = a[2], _ = a[3], T = 1 - 2 * (S * S + M * M), E = 2 * (w * S + _ * M), k = 2 * (w * M - _ * S), z = 2 * (w * S - _ * M), D = 1 - 2 * (w * w + M * M), R = 2 * (S * M + _ * w), I = 2 * (w * M + _ * S), C = 2 * (S * M - _ * w), A = 1 - 2 * (w * w + S * S), L = l[0] * T + l[1] * E + l[2] * k, O = l[0] * I + l[1] * C + l[2] * A, N = h[0] * z + h[1] * D + h[2] * R, H = Math.hypot(L, O), q = Math.abs(O);
        ((this.vF = O), (this.vL = L), (this.wY = N));
        let K = !!r.autoGear;
        if ((K && !this.hold
            ? this.reverseMode
                ? ((this.revT = f > 0.1 && O > -0.8 ? this.revT + t : 0),
                    this.revT > 0.05 &&
                        ((this.reverseMode = !1), (this.revT = 0), this._shift(1)))
                : ((this.revT =
                    H < 0.6 && u > 0.5 && f < 0.1 && p < 0.1 ? this.revT + t : 0),
                    this.revT > 0.35 &&
                        this.shiftT <= 0 &&
                        ((this.reverseMode = !0), (this.revT = 0), this._shift(-1)))
            : K || (this.reverseMode = !1),
            this.reverseMode)) {
            let Rt = f;
            ((f = u * He((9.5 + O) / 2.5, 0, 1)), (u = Rt));
        }
        m
            ? ((this.kThr = f), (this.kBrk = u))
            : ((this.kThr += He(f - this.kThr, -t / 0.07, t / 0.16)),
                (this.kBrk += He(u - this.kBrk, -t / 0.06, t / 0.18)));
        let W = this.kThr, Y = this.kBrk;
        (this.hold && (Y = 1),
            (this.handbrake = this.hold ? 1 : p),
            (this.brake = Y));
        let j = i.steer.lock * o.lock, Z = L + N * (i.wheelbase / 2 - this.cgZ), $ = O > 1.5 ? Math.atan2(-Z, O) * ah((O - 1.5) / 4) : 0;
        this.frontDir = $;
        let Q, J = i.steer.rate;
        if (d)
            ((this.kSteer = c), (Q = c * j), (J = 4.5));
        else {
            let Rt = oh(r.steerAssist, 1);
            if (m)
                this.kSteer = c * (0.65 + 0.35 * Math.abs(c));
            else {
                let xe = ah(q / 32), we = 4.4 - 2.5 * xe, Se = 6 - 1.6 * xe, Ee = this.kSteer, fe = c - Ee, Ie = c === 0 ? Se : Ee * c < 0 ? Se + we * 0.6 : we;
                this.kSteer = Ee + He(fe, -Ie * t, Ie * t);
            }
            let U = this.surfW[0], Ot = __ctx.ls[U] || __ctx.ls[0], ie = this.sMu[U], Dt = (i.wheelbase * ie * Al * 1.15) / Math.max(O * O, 1) +
                Math.atan(Ot.py) * (m ? 1.1 : 0.95), oe = j + (Math.min(j, Dt) - j) * He(0.35 + 0.65 * Rt, 0, 1), ne = i.steer.counter * (m ? 0.48 + 0.24 * Rt : 0.48 + 0.52 * Rt), _e = this.kSteer;
            if (m) {
                let xe = L - N * (i.wheelbase / 2 + this.cgZ), we = O > 1.5 ? Math.atan2(-xe, O) * ah((O - 1.5) / 4) : 0;
                Q =
                    _e * (oe + (_e * we > 0 ? Math.abs(we) * (1 - ne) : 0)) +
                        we * ne +
                        (N - this.pathRate) * 0.0012 * Rt * Math.max(O, 0);
            }
            else
                Q = _e * (0.55 + 0.45 * Math.abs(_e)) * oe + $ * ne;
            (!m || Rt > 0) && (J *= 1 + 0.4 * Rt);
        }
        ((Q = He(Q, -j, j)),
            o.on &&
                ((Q += o.pull),
                    o.play > 0 && Math.abs(Q - this.delta) < o.play && (Q = this.delta)),
            (J *= o.rate),
            (this.delta += He(Q - this.delta, -J * t, J * t)));
        let lt = this.delta, et = (i.steer.ackermann * lt * lt * i.trackF) / (2 * i.wheelbase);
        if (((this.steerW[0] = -(lt - et) + this.toe[0]),
            (this.steerW[1] = -(lt + et) + this.toe[1]),
            (this.steerW[2] = this.toe[2]),
            (this.steerW[3] = this.toe[3]),
            o.on))
            for (let Rt = 0; Rt < 2; Rt++)
                o.rod[Rt] && (this.steerW[Rt] = this.dmg.faults.flop[Rt]);
        ((this.steerAngle = lt), (this.steerWheel = lt * i.steer.ratio));
        {
            let Rt = this.N0[0] + this.N0[1], U = this.N0[2] + this.N0[3], Ot = this.N[0] + this.N[1], ie = this.N[2] + this.N[3], Dt = Math.min(1, t / 0.09), oe = 0;
            (Ot + ie > 0.35 * (Rt + U) &&
                (oe = ((Ot / (Ot + ie)) * (Rt + U)) / Rt - 1),
                (oe = He(oe, -0.6, 0.6)));
            let ne = (oe > 0 ? 0.4 : 0.1) * (1 - 0.8 * He((H - 16) / 16, 0, 1));
            ((this.axF += (He(1 + ne * oe, 0.8, 1.25) - this.axF) * Dt),
                (this.axR +=
                    (He(1 - (ne * oe * Rt) / U, 0.88, 1.2) - this.axR) * Dt));
        }
        let B = oh(r.stability, 0);
        if (B > 0 && this.grounded >= 2 && H > 5 && O > 0) {
            let Rt = Math.abs(Math.atan2(L, O)), U = m ? (Rt - 0.34 + 0.3 * B) / 0.25 : Rt / 0.1;
            this.slideT = Math.max(this.slideT - t * (m ? 1.7 : 0.8), He(U, 0, 1));
            let Ot = B *
                (1.5 + 1.9 * He((Rt - 0.22) / 0.45, 0, 1)) *
                He((H - 5) / 8, 0, 1) *
                Math.max(this.slideT, He(1.5 * B - 0.75, 0, 1));
            this.assistM = He(-(N - this.pathRate) * Ot, -3.2, 3.2) * this.I[1];
        }
        else
            this.assistM = 0;
        ((this.sinceShift += t),
            this.shiftT > 0 &&
                ((this.shiftT -= t), this.shiftT < 0 && (this.shiftT = 0)));
        let xt = i.wheel.radius, yt = i.gears.final * this.finalK;
        if (this.shiftT <= 0 && !this.hold) {
            if (K)
                this.reverseMode || this._autoShift(t, W, Y, O);
            else if (b && this.gear < 6 && !(this.gear === -1 && O < -3))
                this._shift(this.gear + 1);
            else if (y && this.gear > -1) {
                let Rt = this.gear - 1, U = Rt > 0
                    ? (Math.abs(O) / xt) * i.gears.ratios[Rt - 1] * yt * Ys
                    : 0;
                (Rt > 0 ? U < n.redline * 1.06 : Rt === 0 || O < 2) &&
                    this._shift(Rt);
            }
        }
        let it = this.gear > 0
            ? i.gears.ratios[this.gear - 1] * yt
            : this.gear < 0
                ? -i.gears.reverse * yt
                : 0;
        ((this.G = it), (this.hbCut = this.handbrake > 0.25 ? 1 : 0));
        let at = i.diff.split === 0, dt = at ? 0 : this.hbCut ? 1 : i.diff.split;
        ((this.aF = dt * 0.5),
            (this.aR = (1 - dt) * 0.5),
            o.prop && (this.aR = 0));
        let ft = this.om, Vt = 0;
        if (this.gear !== 0) {
            let Rt = Math.max(q, 6);
            for (let U = 0; U < 4; U++)
                if ((U < 2 ? this.aF : this.aR) > 0 && this.N[U] > 0) {
                    let ie = (Math.abs(ft[U]) * xt - q) / Rt;
                    ie > Vt && (Vt = ie);
                }
        }
        let It = He(oh(r.tc, 0), 0, 1);
        if (It > 0 && !this.hold) {
            let Rt = __ctx.ls[this.surfW[2]] || __ctx.ls[0], U = m ? It : Math.min(1, It * 1.4), Ot = He(1.3 - q / 7, 0, 1) *
                He(1.4 - Math.abs(this.delta) * 7, 0, 1) *
                He(this.sMu[this.surfW[2]] * 1.4, 0, 1), ie = Rt.px * (1.1 + 3.2 * (1 - U)) + (1 - U) * 0.15 + Ot * 0.7, Dt = 1 -
                He((Vt - ie) / (ie + 0.25), 0, 0.85 - 0.35 * Ot) *
                    Math.min(1, U * 1.6), oe = Math.abs(this.beta), ne = this.beta * (N - this.pathRate) > 0 ? 1 : 0;
            (H > 3 &&
                oe > 0.5 &&
                (Dt *=
                    1 -
                        He((oe - 0.5) / 0.4, 0, 1) *
                            (at ? 0.85 : 0.5) *
                            Math.min(1, U * 1.4) *
                            (0.35 + 0.65 * ne)),
                (this.tcF +=
                    (Dt - this.tcF) * Math.min(1, t * (Dt < this.tcF ? 28 : 12))));
        }
        else
            this.tcF = 1;
        W *= this.tcF;
        let G = this.we, P = G * Ys, F = 1 / (0.35 + P / 5e3);
        this.thrE += (W - this.thrE) * Math.min(1, t / 0.025);
        let X = this.thrE;
        this.limT = Math.max(0, this.limT - t);
        let tt = this.hold || (this.handbrake > 0.5 && H < 1) ? n.launchRpm : n.limiter;
        P > tt && (this.limT = 0.045);
        let ot = this.limT > 0, wt = n.na < 1 ? ah((P - 1700) / 2300) : 0, Bt = X, kt = !1;
        if ((n.als > 0 &&
            P > 2800 &&
            X < 0.35 &&
            (H > 5 || this.hold) &&
            ((kt = !0), (Bt = Math.max(Bt, n.als))),
            n.na < 1)) {
            let Rt = Bt > this.turbo ? n.turboLag * F : n.turboLag * 0.55;
            this.turbo += (Bt - this.turbo) * Math.min(1, t / Math.max(Rt, 0.02));
        }
        let Nt = n.na < 1 ? this.turbo : 1, mt = G2(n.curve, P) * (n.na + (1 - n.na) * Nt) * o.torque;
        o.misfire > 0 && this.dmg.faults.rand() < o.misfire && (mt *= 0.15);
        let Mt = n.friction[0] + n.friction[1] * P + n.friction[2] * P * P, gt;
        if (this.shiftT > 0) {
            let Rt = Math.max(n.idle / Ys, Math.abs(this._wIn()));
            ((gt = He(((Rt - G) * n.inertia) / 0.02, -Mt * 2.5, mt * 1.2)),
                (X = gt > 0 ? gt / Math.max(mt, 1) : 0));
        }
        else {
            gt = (ot ? 0 : mt * X) - Mt * (1 - X) * (kt ? 0.45 : 1);
            let Rt = n.idle * (1 + (kt ? 0.4 : 0));
            P < Rt * 1.08 &&
                (gt += He((Rt * 1.05 - P) / 250, 0, 1) * 85 * (n.na < 1 ? 1 : 0.6));
        }
        (P > n.limiter * 1.12 && (gt = Math.min(gt, -Mt)),
            o.on &&
                (o.run
                    ? o.friction > 1 && (gt -= Mt * (o.friction - 1))
                    : ((gt = -Mt * 2.5 - 8 - (this.dmg.faults.jam ? 500 : 0)),
                        (X = 0))),
            (this.Te = gt));
        let Yt = this.engine;
        if (((Yt.boost = n.na < 1 ? wt * this.turbo : 0),
            (Yt.throttle = X),
            (Yt.load = He(gt > 0 ? gt / Math.max(G2(n.curve, 5e3), 1) : 0, 0, 1)),
            (Yt.limiter = ot),
            (Yt.als = kt),
            (Yt.torque = gt),
            (this.popT -= t),
            this.popT <= 0 &&
                ((kt && H > 5) ||
                    (X < 0.05 && P > n.redline * 0.62 && this._rand() < 0.1)))) {
            this.popT = 0.06 + 0.16 * this._rand();
            let Rt = 0.3, U = -i.body.L / 2;
            this._ev("pop", 0.4 + 0.6 * this._rand(), this.pos[0] + I * U + z * Rt, this.pos[1] + C * U + D * Rt, this.pos[2] + A * U + R * Rt, -I, -C, -A);
        }
        let Xt = Math.abs(this._wIn()), Ht = 0;
        if (it !== 0 &&
            this.shiftT <= 0 &&
            !this.hold &&
            !(this.hbCut && (at || H < 1.5))) {
            let Rt = n.idle / Ys, U = Math.abs(this.gear) === 1 ? 1 : 0.25, Ot = Rt * 1.15 + this.thrE * U * (n.launchRpm / Ys - Rt * 1.15), ie = He((G - Rt * 1.02) / Math.max(Ot - Rt * 1.02, Rt * 0.25), 0, 1.4), Dt = ah((Xt / Ot - 0.62) / 0.33);
            Ht =
                n.clutch *
                    Math.max(this.thrE > 0.02 || Xt > Rt * 0.7 ? ie * ie * 0.9 : 0, Dt * (G > Rt * 0.55 ? 1 : 0));
        }
        ((Ht *= 1 - g),
            o.on &&
                (o.noDrive || (!o.run && (Math.abs(O) < 3 || this.dmg.faults.jam))) &&
                (Ht = 0),
            (this.clCap = Ht));
        let At = i.brakes.max * Y, ht = i.brakes.hand * this.handbrake, Ut = He(oh(r.abs, 0), 0, 1), Gt = this.brT;
        for (let Rt = 0; Rt < 4; Rt++) {
            let U = At * (Rt < 2 ? this.bias : 1 - this.bias) * 0.5;
            if (Ut > 0 && U > 0 && q > 2.5 && !this.hold) {
                let Ot = __ctx.ls[this.surfW[Rt]] || __ctx.ls[0], ie = this.rhoY[Rt], Dt = Math.sqrt(Math.max(0.12, 1 - ie * ie * 0.85)), oe = this.muN[Rt] * xt * 0.96 * Dt + 25, ne = -this.kap[Rt], _e = 1 - He((ne - Ot.px * 1.1) / (Ot.px * 1.6), 0, 0.92);
                this.absF[Rt] +=
                    (_e - this.absF[Rt]) *
                        Math.min(1, t * (_e < this.absF[Rt] ? 60 : 18));
                let xe = Math.min(U, oe * this.absF[Rt]);
                U += (xe - U) * Ut;
            }
            else
                this.absF[Rt] = 1;
            (Rt > 1 && (U += ht * 0.5),
                o.on &&
                    (U =
                        U * o.brake[Rt] * this.dmg.faults.fluid +
                            o.rub[Rt] * o.rub[Rt] * 2600),
                (Gt[Rt] = U),
                (this.wheels[Rt].brake = U));
        }
    }
    _wIn() {
        return (this.G *
            (this.aF * (this.om[0] + this.om[1]) +
                this.aR * (this.om[2] + this.om[3])));
    }
    _shift(t) {
        let e = this.car, i = this.gear;
        if (t === i)
            return;
        let n = this.K;
        if (n.on) {
            if (n.stuck)
                return;
            for (; t > 0 && t < 7 && !n.gear[t];)
                t += t > i ? 1 : -1;
            if (t > 6 || t === i || (t < 1 && i > 0 && !n.gear[1] && i !== 1)) {
                this.sinceShift = 0;
                return;
            }
        }
        ((this.gear = t),
            (this.sinceShift = 0),
            (this.lastUp = t > i),
            (this.shiftT = (t > i ? e.gears.shiftUp : e.gears.shiftDown) * n.shift),
            n.shift > 2.2 &&
                this.dmg.faults.rand() < (n.shift - 2.2) * 0.12 &&
                (this.shiftT += 0.35),
            this._ev("shift", 0.5, this.pos[0], this.pos[1], this.pos[2], 0, 1, 0, {
                from: i,
                to: t,
            }));
    }
    _autoShift(t, e, i, n) {
        let r = this.car, o = r.engine, a = this.gear, l = r.wheel.radius, h = r.gears.ratios, c = r.gears.final * this.finalK;
        if (a < 1) {
            this._shift(1);
            return;
        }
        let f = o.shiftRpm, u = 0;
        if (this.K.on) {
            let x = 0;
            for (let b = 0; b < 4; b++)
                if (!this.K.lost[b] && this.K.shaft[b] < 1) {
                    let y = b < 2 ? this.aF : this.aR;
                    ((u += Math.abs(this.om[b]) * y), (x += y));
                }
            u = x > 0 ? u / x : Math.abs(n) / l;
        }
        else
            for (let x = 0; x < 4; x++)
                u += Math.abs(this.om[x]) * (x < 2 ? this.aF : this.aR);
        u *= l;
        let p = Math.max(Math.abs(n), Math.min(u, 0.8 * u + 0.2 * Math.abs(n)) * 0.85), g = (c * Ys) / l, m = u * h[a - 1] * g, d = p * h[a - 1] * g, v = e < 0.25;
        if (((this.liftT = v ? this.liftT + t : 0),
            a < 6 && this.sinceShift > 0.16 && this.airTime < 0.25)) {
            let x = e > 0.6 ? f : f * (0.6 + 0.65 * e), y = Math.abs(n) * h[a - 1] * g > f * (a === 1 ? 0.45 : 0.66);
            if (!v && m > x && this.we * Ys > x * 0.94 && y) {
                this._shift(a + 1);
                return;
            }
            if (v &&
                i < 0.05 &&
                (m > f * 1.03 || (this.liftT > 1.6 && m > f * 0.62)) &&
                y) {
                this._shift(a + 1);
                return;
            }
        }
        if (a > 1 &&
            this.sinceShift > (i > 0.2 ? 0.14 : this.lastUp ? 1.1 : 0.4)) {
            let x = (d * h[a - 2]) / h[a - 1], b = i > 0.2 ? f * 0.8 : f * (0.36 + 0.4 * He(e, 0, 1));
            x < b && this._shift(a - 1);
        }
    }
    _nearGround(t) {
        let e = this.q, i = this.cg, n = this._g, r = this.stage, o = e[0], a = e[1], l = e[2], h = e[3], c = 1 - 2 * (a * a + l * l), f = 2 * (o * a + h * l), u = 2 * (o * l - h * a), p = 2 * (o * a - h * l), g = 1 - 2 * (o * o + l * l), m = 2 * (a * l + h * o), d = 2 * (o * l + h * a), v = 2 * (a * l - h * o), x = 1 - 2 * (o * o + a * a), b = Math.min(this.gny[0], this.gny[1], this.gny[2], this.gny[3]) < 0.8 ||
            this.steepNear > 0, y = g < 0.86 || b;
        this.steepNear > 0 && this.steepNear--;
        let w = y ? this.bn : this.bLow, S = this.tick, M = 0;
        for (let _ = 0; _ < w; _++) {
            let T = this.bx[_], E = this.by[_], k = this.bz[_], z = i[0] + c * T + p * E + d * k, D = i[1] + f * T + g * E + v * k, R = i[2] + u * T + m * E + x * k;
            if ((D - this.bh[_]) * this.bny[_] < 0.25 ||
                (S & 1) === 0 ||
                this.bh[_] < -1e8) {
                (r.ground(z, R, n),
                    (this.bh[_] = n.h),
                    (this.bnx[_] = n.nx),
                    (this.bny[_] = n.ny),
                    (this.bnz[_] = n.nz),
                    (this.bgx[_] = z),
                    (this.bgz[_] = R),
                    (this.bs[_] = n.surf | 0),
                    n.ny < 0.8 && (this.steepNear = 12));
                let C = (D - n.h) * n.ny;
                if ((C < 0.14 + Math.abs(this.v[1]) * 0.012
                    ? (this.bact[M++] = _)
                    : (this.bon[_] = 0),
                    !this.bon[_] && C < 0.25)) {
                    let A = this.v, L = this.w, O = z - i[0], N = D - i[1], H = R - i[2], q = -((A[0] + L[1] * H - L[2] * N) * n.nx +
                        (A[1] + L[2] * O - L[0] * H) * n.ny +
                        (A[2] + L[0] * N - L[1] * O) * n.nz);
                    C < q * t * 1.5 + 0.08 &&
                        this.dmg.ground(_, q * q2(n.surf | 0), n.nx, n.ny, n.nz);
                }
            }
            else
                this.bon[_] = 0;
        }
        if (!y)
            for (let _ = this.bLow; _ < this.bn; _++)
                this.bon[_] = 0;
        if (this.K.nLost)
            for (let _ = 0; _ < 4; _++) {
                let T = this.bn + _;
                if (!this.K.lost[_]) {
                    this.bon[T] = 0;
                    continue;
                }
                let E = this.bx[T], k = this.by[T] + this.comp[_], z = this.bz[T], D = i[0] + c * E + p * k + d * z, R = i[1] + f * E + g * k + v * z, I = i[2] + u * E + m * k + x * z;
                (r.ground(D, I, n),
                    (this.bh[T] = n.h),
                    (this.bnx[T] = n.nx),
                    (this.bny[T] = n.ny),
                    (this.bnz[T] = n.nz),
                    (this.bgx[T] = D),
                    (this.bgz[T] = I),
                    (this.bs[T] = n.surf | 0),
                    (this.bact[M++] = T));
            }
        this.nact = M;
    }
    _sub(t) {
        let e = this.car, i = this.q, n = this.cg, r = this.v, o = this.w, a = this.stage, l = this._g, h = e.susp, c = e.tyre, f = i[0], u = i[1], p = i[2], g = i[3], m = 1 - 2 * (u * u + p * p), d = 2 * (f * u + g * p), v = 2 * (f * p - g * u), x = 2 * (f * u - g * p), b = 1 - 2 * (f * f + p * p), y = 2 * (u * p + g * f), w = 2 * (f * p + g * u), S = 2 * (u * p - g * f), M = 1 - 2 * (f * f + u * u), _ = r[0], T = r[1], E = r[2], k = o[0], z = o[1], D = o[2], R = this.K, I = this.comp, C = this.cd, A = this.om, L = this.ux, O = this.uy, N = e.wheel.radius, H = e.wheel.width * 0.5, q = N - this.cgY, K = 0, W = 0, Y = 0, j = 0, Z = 0, $ = 0, Q = 0, J = e.wheel.inertia, lt = oh(this.settings.stability, 0);
        for (let U = 0; U < 4; U++) {
            let Ot = this.wx[U], ie = q + I[U], Dt = this.wz[U] - this.cgZ, oe = R.lost[U], ne = m * Ot + x * ie + w * Dt, _e = d * Ot + b * ie + S * Dt, xe = v * Ot + y * ie + M * Dt;
            ((this.rx[U] = ne), (this.ry[U] = _e), (this.rz[U] = xe));
            let we = n[0] + ne, Se = n[1] + _e, Ee = n[2] + xe, fe = this.steerW[U], Ie = Math.sin(fe), ve = Math.cos(fe), Fe = m * ve - w * Ie, jt = d * ve - S * Ie, ee = v * ve - M * Ie, ue = w * ve + m * Ie, de = S * ve + d * Ie, ke = M * ve + v * Ie, rt = this.R0[U] - (this.punct[U] ? 0.045 + R.sink[U] : 0), Tt = we - this.gnx[U] * rt, pt = Ee - this.gnz[U] * rt;
            a.ground(Tt, pt, l);
            let Ft = l.nx, V = l.ny, ut = l.nz, bt = l.surf & 7;
            ((this.gnx[U] = Ft), (this.gny[U] = V), (this.gnz[U] = ut));
            let vt = (we - Tt) * Ft + (Se - l.h) * V + (Ee - pt) * ut, Et = Ft * Fe + V * jt + ut * ee, Qt = rt * Math.sqrt(Math.max(0, 1 - Et * Et)) +
                H * Math.abs(Et) * 0.9 -
                vt;
            this.pen[U] = Qt;
            let re = C[U], Jt = _ + z * xe - D * _e + x * re, nt = T + D * ne - k * xe + b * re, ct = E + k * _e - z * ne + y * re, St = 0, zt = 0, Wt = 0;
            if (Qt > 0 && !oe) {
                let Lt = Jt * Ft + nt * V + ct * ut;
                ((zt = c.kv),
                    (Wt = c.cv),
                    this.punct[U] && (zt *= 0.8),
                    (St = zt * Qt - Wt * Lt));
                let Pt = this.punct[U] ? 0.075 - R.sink[U] : 0.075;
                (Qt > Pt && ((St += 7e5 * (Qt - Pt)), (zt += 7e5)),
                    Qt > 0.035 &&
                        Lt > 0 &&
                        (St *=
                            1 - 0.65 * He((Qt - 0.035) / 0.04, 0, 1) * He(Lt * 2, 0, 1)),
                    St > 65e3 && (St = 65e3),
                    Qt > 0.16 && Lt > 1.5 && (St *= He((3 - Lt) / 1.5, 0, 1)),
                    St < 0 && (St = 0));
            }
            if (((this.nN[U] = St), St > 0)) {
                this.surfW[U] !== bt && (this.surfW[U] = bt);
                let Lt = __ctx.ls[bt], Pt = vt > 0.12 ? vt : 0.12, $t = -Ft * Pt, ae = -V * Pt, ce = -ut * Pt, Ne = ne + $t, Le = _e + ae, Oe = xe + ce;
                ((this.cx[U] = Ne), (this.cy[U] = Le), (this.cz[U] = Oe));
                let Ve = Jt + z * ce - D * ae, se = nt + D * $t - k * ce, pe = ct + k * ae - z * $t, me = ue * Ft + de * V + ke * ut, Te = ue - Ft * me, Me = de - V * me, Ue = ke - ut * me, si = 1 / Math.sqrt(Te * Te + Me * Me + Ue * Ue + 1e-12);
                ((Te *= si), (Me *= si), (Ue *= si));
                let yi = V * Ue - ut * Me, zi = ut * Te - Ft * Ue, ni = Ft * Me - V * Te;
                ((this.fx[U] = Te),
                    (this.fy[U] = Me),
                    (this.fz[U] = Ue),
                    (this.sx[U] = yi),
                    (this.sy[U] = zi),
                    (this.sz[U] = ni));
                let Qi = Ve * Te + se * Me + pe * Ue, Ns = Ve * yi + se * zi + pe * ni;
                ((this.tvx[U] = Qi), (this.tvy[U] = Ns));
                let Cr = this.sMu[bt] *
                    (U < 2 ? c.gripF : c.gripR) *
                    (this.punct[U] ? 0.82 * R.mu[U] : 1) *
                    (1 - 0.1 * this.wear[U]), Ss = Math.abs(Qi), Bo = Ss + Math.abs(Ns), ao = this.mu[U];
                ((ao =
                    ao === 0 ? Cr : ao + (Cr - ao) * Math.min(1, t * (Bo * 3 + 5))),
                    (this.mu[U] = ao));
                let ii = ao *
                    St *
                    He(1 - Lt.ls * c.loadSens * (St / this.N0[U] - 1), 0.72, 1.12) *
                    (U < 2 ? this.axF : this.axR);
                this.muN[U] = ii;
                let bi = 1 / (1 + (t * Ss) / Lt.lx), $i = 1 / (1 + (t * Ss) / Lt.ly);
                ((this.dx[U] = bi), (this.dy[U] = $i));
                let ln = bi * (L[U] + t * (A[U] * N - Qi)), _s = $i * (O[U] - t * Ns), Ir = ln / Lt.lx, Ta = _s / Lt.ly, lo = Ir / Lt.px, Ql = Ta / Lt.py, Dn = Math.sqrt(lo * lo + Ql * Ql) + 1e-6, y1 = Math.sqrt(Ir * Ir + Ta * Ta) + 1e-9, Xd = U < 2 ? Lt.a : Math.min(3, Lt.a + c.rearBite), b1 = Lt.p, kb = Dn < 1
                    ? Dn * (Xd + Dn * (3 - 2 * Xd + Dn * (Xd - 2)))
                    : b1 + ((1 - b1) * 2 * Dn) / (1 + Dn * Dn), _h = Dn < 1 ? 0 : Dn < 3 ? (Dn - 1) * 0.5 : 1, w1 = ii * kb;
                ((this.secx[U] =
                    w1 * ((1 - _h) / (Dn * Lt.lx * Lt.px) + _h / (y1 * Lt.lx))),
                    (this.secy[U] =
                        w1 * ((1 - _h) / (Dn * Lt.ly * Lt.py) + _h / (y1 * Lt.ly))),
                    (this.rhoY[U] = Math.min(1, Math.abs(Ql) / Math.max(Dn, 1))),
                    (this.cl[U] = Bo < 3 ? St * 0.9 * (1 - Bo / 3) : 0),
                    (this.ply[U] = (this.sPl[bt] * St) / (Math.abs(Ns) + 3.5)),
                    (this.dragW[U] = this.sDrag[bt]));
                let M1 = this.cl[U], S1 = this.secx[U] * bi, _1 = J + t * t * N * N * S1 + t * N * N * M1;
                ((this.iE[U] = 1 / _1),
                    (this.wF[U] =
                        (J * A[U] - t * N * S1 * (L[U] - t * Qi) + t * N * M1 * Qi) /
                            _1));
            }
            else
                ((this.iE[U] = 1 / J),
                    (this.wF[U] = A[U]),
                    (this.secx[U] = 0),
                    (this.secy[U] = 0),
                    (this.cl[U] = 0),
                    (this.muN[U] = 0),
                    (this.rhoY[U] = 0),
                    (this.dragW[U] = 0),
                    (this.tvx[U] = 0),
                    (this.tvy[U] = 0),
                    (L[U] *= 0.9),
                    (O[U] *= 0.9));
            this.wOld[U] = A[U];
            let Kt = I[U], le = U < 2, te = le ? h.kF : h.kR, qt = this.Fs0[U] + te * (Kt + this.rideH), he = te, st;
            if ((qt < 0 && ((qt = 0), (he = 0)), Kt > h.stopAt)) {
                let Lt = Kt - h.stopAt, Pt = re >= 0 ? 1 : re < -0.4 ? 0.3 : 1 + re * 1.75;
                ((qt += h.stopK * Lt * Lt * Pt),
                    (he += 2 * h.stopK * Lt * Pt),
                    Kt > h.bump &&
                        ((qt += 6e5 * (Kt - h.bump) * Pt), (he += 6e5 * Pt)));
            }
            else
                Kt < -h.droop && ((qt += 9e4 * (Kt + h.droop)), (he += 9e4));
            if (re > 0) {
                if (((st = le ? h.bumpF : h.bumpR),
                    (qt +=
                        re < h.knee ? st * re : st * (h.knee + (re - h.knee) * h.high)),
                    re > h.knee && (st *= h.high),
                    Kt > h.stopAt)) {
                    let Lt = (h.stopC * (Kt - h.stopAt)) / (h.bump - h.stopAt);
                    ((qt += Lt * re), (st += Lt));
                }
            }
            else
                ((st = le ? h.rebF : h.rebR),
                    re < -1 ? (qt += st * (-1 + (re + 1) * 0.8)) : (qt += st * re));
            if (R.on) {
                let Lt = R.ks[U], Pt = R.cs[U], $t = this.Fs0[U] + te * (Kt + this.rideH), ae = -R.drop[U] * te;
                if (($t > 0 && ((qt += (Lt - 1) * $t + ae), (he *= Lt)), Pt < 1)) {
                    let ce = (re > 0 ? (le ? h.bumpF : h.bumpR) : le ? h.rebF : h.rebR) * re;
                    ((qt -= (1 - Pt) * ce), (st *= Pt));
                }
                oe &&
                    ((qt = 3e4 * (Kt + 0.02)),
                        (he = 3e4),
                        (st = 1500),
                        (qt += st * re));
            }
            ((this.fs[U] = qt),
                (this.kk[U] = he),
                (this.cc[U] = st),
                (this.kn[U] = zt),
                (this.cn[U] = Wt));
        }
        {
            let U = h.arbF * (I[0] - I[1]) * 0.5;
            ((this.fs[0] += U),
                (this.fs[1] -= U),
                (this.kk[0] += h.arbF * 0.5),
                (this.kk[1] += h.arbF * 0.5),
                (U = h.arbR * (I[2] - I[3]) * 0.5),
                (this.fs[2] += U),
                (this.fs[3] -= U),
                (this.kk[2] += h.arbR * 0.5),
                (this.kk[3] += h.arbR * 0.5));
        }
        this._drivetrain(t);
        let et = 0;
        for (let U = 0; U < 4; U++) {
            let Ot = this.nN[U], ie = 0;
            if (Ot > 0) {
                let Ee = __ctx.ls[this.surfW[U]], fe = this.tvx[U], Ie = this.tvy[U], ve = A[U] * N, Fe = this.dx[U] * (L[U] + t * (ve - fe)), jt = this.dy[U] * (O[U] - t * Ie), ee = this.secx[U] * Fe + this.cl[U] * (ve - fe), ue = this.secy[U] * jt - this.cl[U] * Ie, de = this.muN[U] * 1.02, ke = Math.sqrt(ee * ee + ue * ue);
                if (ke > de) {
                    let ct = de / ke;
                    ((ee *= ct), (ue *= ct));
                }
                let rt = Fe / (Ee.lx * Ee.px), Tt = jt / (Ee.ly * Ee.py), pt = Math.sqrt(rt * rt + Tt * Tt), Ft = 1.15 + Math.abs(fe) * 0.6;
                if (pt > Ft) {
                    let ct = Ft / pt;
                    ((Fe *= ct), (jt *= ct));
                }
                ((L[U] = Fe), (O[U] = jt));
                let V = Math.sqrt(fe * fe + Ie * Ie);
                if (((ue -= this.ply[U] * Ie), V > 0.02)) {
                    let ct = (this.dragW[U] * Ot * (0.7 + 0.05 * V)) / (V + 0.6);
                    ((ee -= ct * fe), (ue -= ct * Ie));
                }
                ((this.fx1[U] = ee), (this.fy1[U] = ue));
                let ut = Ot * this.gnx[U] + ee * this.fx[U] + ue * this.sx[U], bt = Ot * this.gny[U] + ee * this.fy[U] + ue * this.sy[U], vt = Ot * this.gnz[U] + ee * this.fz[U] + ue * this.sz[U];
                ie = ut * x + bt * b + vt * y;
                let Et = ut - ie * x, Zt = bt - ie * b, Qt = vt - ie * y;
                ((K += Et), (W += Zt), (Y += Qt));
                let re = this.cx[U], Jt = this.cy[U], nt = this.cz[U];
                ((Z += Jt * Qt - nt * Zt),
                    ($ += nt * Et - re * Qt),
                    (Q += re * Zt - Jt * Et),
                    (this.sld[U] = Math.sqrt((ve - fe) * (ve - fe) + Ie * Ie)),
                    (this.kap[U] = (ve - fe) / Math.max(Math.abs(fe), 1.5)),
                    (this.alp[U] = V > 0.5 ? Math.atan2(-Ie, Math.abs(fe) + 0.01) : 0));
            }
            else
                ((this.sld[U] = 0),
                    (this.kap[U] = 0),
                    (this.alp[U] = 0),
                    (this.fx1[U] = 0),
                    (this.fy1[U] = 0));
            this.fu[U] = ie;
            let Dt = this.fs[U];
            j += Dt;
            let oe = this.rx[U], ne = this.ry[U], _e = this.rz[U], xe = x * Dt, we = b * Dt, Se = y * Dt;
            ((Z += ne * Se - _e * we),
                ($ += _e * xe - oe * Se),
                (Q += oe * we - ne * xe),
                (et += A[U] - this.wOld[U]),
                (this.spin[U] += A[U] * t));
        }
        {
            let U = -0.1 * (K * w + W * S + Y * M);
            ((Z += m * U), ($ += d * U), (Q += v * U));
        }
        {
            let U = (-J * et) / t, Ot = (-e.engine.inertia * this.dwe) / t;
            ((Z += m * U),
                ($ += d * U),
                (Q += v * U),
                e.engine.axis === "x"
                    ? ((Z += m * Ot), ($ += d * Ot), (Q += v * Ot))
                    : ((Z += w * Ot), ($ += S * Ot), (Q += M * Ot)));
        }
        {
            let U = e.aero, Ot = Math.sqrt(_ * _ + T * T + E * E);
            if (Ot > 0.5) {
                let Dt = 0.5 * V2 * U.cdA * R.cdA * Ot, oe = -Dt * _, ne = -Dt * T * 1.6, _e = -Dt * E;
                ((K += oe), (W += ne), (Y += _e));
                let xe = U.y - this.cgY, we = x * xe, Se = b * xe, Ee = y * xe;
                ((Z += Se * _e - Ee * ne),
                    ($ += Ee * oe - we * _e),
                    (Q += we * ne - Se * oe));
                let fe = _ * w + T * S + E * M;
                if (fe > 3) {
                    let Ie = 0.5 * V2 * fe * fe, ve = -U.clF * Ie * R.clF, Fe = -U.clR * Ie * R.clR, jt = ve + Fe, ee = e.wheelbase * 0.5;
                    ((K += x * jt), (W += b * jt), (Y += y * jt));
                    let ue = ve * (ee - this.cgZ) + Fe * (-ee - this.cgZ);
                    ((Z -= m * ue), ($ -= d * ue), (Q -= v * ue));
                }
            }
            if (this.grounded === 0) {
                let Dt = 260 + 1300 * lt * (b > 0.6 ? 1 : 0.2), oe = k * m + z * d + D * v, ne = k * w + z * S + D * M;
                ((Z -= (m * oe + w * ne * 0.4) * Dt),
                    ($ -= (d * oe + S * ne * 0.4) * Dt),
                    (Q -= (v * oe + M * ne * 0.4) * Dt));
            }
            let ie = this.assistM;
            ((Z += x * ie), ($ += b * ie), (Q += y * ie));
        }
        let B = this.nact;
        for (let U = 0; U < B; U++) {
            let Ot = this.bact[U], ie = this.bx[Ot], Dt = Ot < this.bn ? this.by[Ot] : this.by[Ot] + I[Ot - this.bn], oe = this.bz[Ot], ne = m * ie + x * Dt + w * oe, _e = d * ie + b * Dt + S * oe, xe = v * ie + y * Dt + M * oe, we = this.bnx[Ot], Se = this.bny[Ot], Ee = this.bnz[Ot], fe = -((n[0] + ne - this.bgx[Ot]) * we +
                (n[1] + _e - this.bh[Ot]) * Se +
                (n[2] + xe - this.bgz[Ot]) * Ee);
            if (fe <= 0) {
                this.bon[Ot] = 0;
                continue;
            }
            let Ie = __ctx.ls[this.bs[Ot] & 7], ve = _ + z * xe - D * _e, Fe = T + D * ne - k * xe, jt = E + k * _e - z * ne, ee = ve * we + Fe * Se + jt * Ee;
            this.bon[Ot] ||
                ((this.bon[Ot] = 1),
                    this._bodyTouch(Ot, -ee, ne, _e, xe, we, Se, Ee));
            let ue = Ie.bk * Math.min(fe, 0.5) * (ee > 0 ? 0.35 : 1) -
                Ie.bc * Math.min(ee, 0);
            (ue > 16e4 && (ue = 16e4),
                fe > 0.25 && ee > 1.5 && (ue *= He((3 - ee) / 1.5, 0, 1)));
            let de = ve - ee * we, ke = Fe - ee * Se, rt = jt - ee * Ee, Tt = Math.sqrt(de * de + ke * ke + rt * rt) + 1e-6, pt = Math.min(Ie.bm * ue, 5e3 * Tt) / Tt, Ft = ue * we - pt * de, V = ue * Se - pt * ke, ut = ue * Ee - pt * rt;
            ((K += Ft),
                (W += V),
                (Y += ut),
                (Z += _e * ut - xe * V),
                ($ += xe * Ft - ne * ut),
                (Q += ne * V - _e * Ft),
                Tt > 1.5 &&
                    this.scrapeT <= 0 &&
                    ue > 800 &&
                    ((this.scrapeT = 0.09),
                        this._ev("scrape", Tt / 25, n[0] + ne, n[1] + _e, n[2] + xe, we, Se, Ee, { surf: this.bs[Ot], steel: Ot >= this.bn, speed: Tt })));
        }
        let xt = 1 / this.M, yt = 1 / this.Ms, it = (K * x + W * b + Y * y) * (yt - xt) + j * yt, at = K * xt + x * it, dt = W * xt + b * it - Al, ft = Y * xt + y * it;
        ((r[0] = _ + at * t), (r[1] = T + dt * t), (r[2] = E + ft * t));
        let Vt = this.I, It = Z * m + $ * d + Q * v, G = Z * x + $ * b + Q * y, P = Z * w + $ * S + Q * M, F = k * m + z * d + D * v, X = k * x + z * b + D * y, tt = k * w + z * S + D * M, ot = (It - X * tt * (Vt[2] - Vt[1])) / Vt[0], wt = (G - tt * F * (Vt[0] - Vt[2])) / Vt[1], Bt = (P - F * X * (Vt[1] - Vt[0])) / Vt[2];
        ((F += ot * t), (X += wt * t), (tt += Bt * t));
        let kt = F * m + X * x + tt * w, Nt = F * d + X * b + tt * S, mt = F * v + X * y + tt * M, Mt = (kt - k) / t, gt = (Nt - z) / t, Yt = (mt - D) / t;
        ((o[0] = kt), (o[1] = Nt), (o[2] = mt));
        let Xt = at * x + dt * b + ft * y + Al * b;
        for (let U = 0; U < 4; U++) {
            let Ot = this.rx[U], ie = this.ry[U], Dt = this.rz[U], oe = gt * Dt - Yt * ie, ne = Yt * Ot - Mt * Dt, _e = Mt * ie - gt * Ot, xe = kt * Ot + Nt * ie + mt * Dt, we = kt * kt + Nt * Nt + mt * mt, Se = Xt +
                (oe + kt * xe - Ot * we) * x +
                (ne + Nt * xe - ie * we) * b +
                (_e + mt * xe - Dt * we) * y, Ee = this.mw[U], fe = this.gnx[U] * x + this.gny[U] * b + this.gnz[U] * y, Ie = fe * fe, ve = this.kn[U] * Ie + this.kk[U], Fe = this.cn[U] * Ie + this.cc[U], jt = (C[U] * (Ee / t + Fe) + this.fu[U] - this.fs[U] - Ee * Se) /
                (Ee / t + Fe + ve * t);
            jt > 14 ? (jt = 14) : jt < -14 && (jt = -14);
            let ee = I[U] + jt * t;
            (ee > h.bump + 0.045
                ? ((ee = h.bump + 0.045), jt > 0 && (jt = 0))
                : ee < -h.droop - 0.02 &&
                    ((ee = -h.droop - 0.02), jt < 0 && (jt = 0)),
                (I[U] = ee),
                (C[U] = jt),
                (this.N[U] = this.nN[U]));
        }
        ((n[0] += r[0] * t), (n[1] += r[1] * t), (n[2] += r[2] * t));
        let Ht = t * 0.5, At = f + Ht * (kt * g + Nt * p - mt * u), ht = u + Ht * (Nt * g + mt * f - kt * p), Ut = p + Ht * (mt * g + kt * u - Nt * f), Gt = g - Ht * (kt * f + Nt * u + mt * p), Rt = 1 / Math.sqrt(At * At + ht * ht + Ut * Ut + Gt * Gt);
        ((i[0] = At * Rt), (i[1] = ht * Rt), (i[2] = Ut * Rt), (i[3] = Gt * Rt));
    }
    _drivetrain(t) {
        let e = this.K;
        if (e.on && (e.shaft[0] || e.shaft[1] || e.shaft[2] || e.shaft[3])) {
            this._broken(t);
            return;
        }
        this._drive(t);
    }
    _broken(t) {
        let e = this.K.shaft, i = this.stub, n = this.brT;
        for (let r = 0; r < 4; r++)
            e[r] &&
                ((this._w[r] = this.wF[r]),
                    (this._i[r] = this.iE[r]),
                    (this._b[r] = n[r]),
                    (this.wF[r] = i[r]),
                    (this.iE[r] = 6),
                    (n[r] = 1.5));
        this._drive(t);
        for (let r = 0; r < 4; r++)
            if (e[r]) {
                i[r] = this.om[r];
                let o = (this._b[r] +
                    0.013 *
                        this.car.wheel.radius *
                        this.nN[r] *
                        (this.punct[r] ? 4 * this.K.roll[r] : 1)) *
                    t *
                    this._i[r], a = this._w[r];
                ((a = a > o ? a - o : a < -o ? a + o : 0),
                    (this.om[r] = a),
                    (this.lamB[r] = 0),
                    (n[r] = this._b[r]));
            }
    }
    _drive(t) {
        let e = this.K, i = this.car, n = this.wF, r = this.iE, o = this.lamB, a = i.diff, l = i.engine, h = i.wheel.radius, c = 1 / l.inertia, f = this.G, u = this.aF, p = this.aR, g = n[0], m = n[1], d = n[2], v = n[3], x = r[0], b = r[1], y = r[2], w = r[3], S = this.we + t * this.Te * (this.Te > 0 ? i.gears.eff : 1) * c, M = this.clCap * t, _ = (this.lamC / t) * f, T = this.lamC * (f >= 0 ? 1 : -1) >= 0, E = (yt, it) => (yt.preload + (T ? yt.ramp : yt.coast) * Math.abs(_) * it) *
            t *
            this.diffK, k = u > 0 ? E(a.front, u * 2) : 0, z = this.hbCut ? 0 : a.split > 0 ? E(a.centre, 1) : 0, D = p > 0 ? E(a.rear, p * 2) : a.split > 0 ? a.rear.preload * t : 0, R = He(this.lamC, -M, M), I = He(this.lamF, -k, k), C = He(this.lamM, -z, z), A = He(this.lamR, -D, D), L = f * u, O = f * p, N = 1 / (c + L * L * (x + b) + O * O * (y + w)), H = 1 / (x + b), q = 1 / (y + w), K = 4 / (x + b + y + w), W = 0.013 * h * t, Y = this.nN, j = this.brT, Z = j[0] * t + W * Y[0] * (this.punct[0] ? 4 * e.roll[0] : 1), $ = j[1] * t + W * Y[1] * (this.punct[1] ? 4 * e.roll[1] : 1), Q = j[2] * t + W * Y[2] * (this.punct[2] ? 4 * e.roll[2] : 1), J = j[3] * t + W * Y[3] * (this.punct[3] ? 4 * e.roll[3] : 1), lt = He(o[0], -Z, Z), et = He(o[1], -$, $), B = He(o[2], -Q, Q), xt = He(o[3], -J, J);
        ((S -= R * c),
            (g += (R * L - I - C * 0.5 + lt) * x),
            (m += (R * L + I - C * 0.5 + et) * b),
            (d += (R * O - A + C * 0.5 + B) * y),
            (v += (R * O + A + C * 0.5 + xt) * w));
        for (let yt = 0; yt < 6; yt++) {
            let it, at;
            (M > 0 &&
                ((it = (S - L * (g + m) - O * (d + v)) * N),
                    (at = R),
                    (R += it),
                    (R = R > M ? M : R < -M ? -M : R),
                    (it = R - at),
                    (S -= it * c),
                    (g += it * L * x),
                    (m += it * L * b),
                    (d += it * O * y),
                    (v += it * O * w)),
                k > 0 &&
                    ((it = (g - m) * H),
                        (at = I),
                        (I += it),
                        (I = I > k ? k : I < -k ? -k : I),
                        (it = I - at),
                        (g -= it * x),
                        (m += it * b)),
                D > 0 &&
                    ((it = (d - v) * q),
                        (at = A),
                        (A += it),
                        (A = A > D ? D : A < -D ? -D : A),
                        (it = A - at),
                        (d -= it * y),
                        (v += it * w)),
                z > 0 &&
                    ((it = (g + m - d - v) * 0.5 * K),
                        (at = C),
                        (C += it),
                        (C = C > z ? z : C < -z ? -z : C),
                        (it = (C - at) * 0.5),
                        (g -= it * x),
                        (m -= it * b),
                        (d += it * y),
                        (v += it * w)),
                (it = -g / x),
                (at = lt),
                (lt += it),
                (lt = lt > Z ? Z : lt < -Z ? -Z : lt),
                (g += (lt - at) * x),
                (it = -m / b),
                (at = et),
                (et += it),
                (et = et > $ ? $ : et < -$ ? -$ : et),
                (m += (et - at) * b),
                (it = -d / y),
                (at = B),
                (B += it),
                (B = B > Q ? Q : B < -Q ? -Q : B),
                (d += (B - at) * y),
                (it = -v / w),
                (at = xt),
                (xt += it),
                (xt = xt > J ? J : xt < -J ? -J : xt),
                (v += (xt - at) * w));
        }
        (S < 0 && (S = 0),
            (this.dwe = S - this.we),
            (this.we = S),
            (this.om[0] = g),
            (this.om[1] = m),
            (this.om[2] = d),
            (this.om[3] = v),
            (this.lamC = R),
            (this.lamF = I),
            (this.lamM = C),
            (this.lamR = A),
            (o[0] = lt),
            (o[1] = et),
            (o[2] = B),
            (o[3] = xt));
    }
    _solids(t) {
        let e = this.q, i = this.cg, n = this.v, r = this.w, o = this.I, a = e[0], l = e[1], h = e[2], c = e[3], f = 1 - 2 * (l * l + h * h), u = 2 * (a * l + c * h), p = 2 * (a * h - c * l), g = 2 * (a * l - c * h), m = 1 - 2 * (a * a + h * h), d = 2 * (l * h + c * a), v = 2 * (a * h + c * l), x = 2 * (l * h - c * a), b = 1 - 2 * (a * a + l * l), y = 0.22, w = this.dmg, S = w.on, M = this.cell;
        ((xr[0] = f),
            (xr[1] = g),
            (xr[2] = v),
            (xr[3] = u),
            (xr[4] = m),
            (xr[5] = x),
            (xr[6] = p),
            (xr[7] = d),
            (xr[8] = b));
        for (let _ = 0; _ < this.nsol; _++) {
            let T = this.sol[_];
            if (T.down)
                continue;
            let E = S && !(T.mass > 0), k = T.x - i[0], z = T.z - i[2], D = 2.75 + T.r;
            if (k * k + z * z > D * D)
                continue;
            let R = T.y, I = T.y + (T.h || 2);
            if (E)
                for (let Ut = 0; Ut < 3; Ut++)
                    ((ma[Ut] = M.lo[Ut]), (ga[Ut] = M.hi[Ut]));
            else
                ((ma[0] = -this.boxW),
                    (ga[0] = this.boxW),
                    (ma[1] = this.boxB),
                    (ga[1] = this.boxT),
                    (ma[2] = this.boxR),
                    (ga[2] = this.boxF));
            let C = XE(xr, E ? M.cut : GE, k, z, R - i[1], I - i[1], T.r, y);
            if (C <= 0)
                continue;
            let A = on[0], L = on[1], O = on[2], N = (f * on[3] + u * on[4] + p * on[5]) * 0.18, H = on[3] - f * N, q = on[4] - u * N, K = on[5] - p * N, W = n[0] + r[1] * K - r[2] * q, Y = n[1] + r[2] * H - r[0] * K, j = n[2] + r[0] * q - r[1] * H, Z = W * A + Y * L + j * O, Q = T.mass > 0 && -Z > 0.7 + Math.min(T.mass, 400) * 0.006;
            if (!Q) {
                let Ut = C * 0.6;
                ((i[0] += A * Ut),
                    (i[1] += L * Ut),
                    (i[2] += O * Ut),
                    w.shift(A * Ut, L * Ut, O * Ut));
            }
            if (Z >= 0)
                continue;
            let J = q * O - K * L, lt = K * A - H * O, et = H * L - q * A, B = (J * f + lt * u + et * p) / o[0], xt = (J * g + lt * m + et * d) / o[1], yt = (J * v + lt * x + et * b) / o[2], it = B * f + xt * g + yt * v, at = B * u + xt * m + yt * x, dt = B * p + xt * d + yt * b, ft = 1 / this.M +
                (at * K - dt * q) * A +
                (dt * H - it * K) * L +
                (it * q - at * H) * O, It = (-(1 + (Q ? 0.05 : E ? 0 : -Z > 2 ? 0.14 : 0)) * Z) /
                (ft + (Q ? 1 / T.mass : 0));
            (Q && (It += Math.min(T.mass, 400) * 1.2),
                Q && (It = Math.min(It, -Z / ft)));
            let G = W - Z * A, P = Y - Z * L, F = j - Z * O, X = Math.sqrt(G * G + P * P + F * F) + 1e-6, tt = Math.min(0.32 * It, X * this.M * 0.3) / X, ot = It * A - tt * G, wt = It * L - tt * P * 0.5, Bt = It * O - tt * F;
            ((n[0] += ot / this.M), (n[1] += wt / this.M), (n[2] += Bt / this.M));
            let kt = q * Bt - K * wt, Nt = K * ot - H * Bt, mt = H * wt - q * ot, Mt = (kt * f + Nt * u + mt * p) / o[0], gt = (kt * g + Nt * m + mt * d) / o[1], Yt = (kt * v + Nt * x + mt * b) / o[2];
            ((r[0] += Mt * f + gt * g + Yt * v),
                (r[1] += Mt * u + gt * m + Yt * x),
                (r[2] += Mt * p + gt * d + Yt * b));
            let Xt = It / this.M, Ht = i[0] + H, At = i[1] + q, ht = i[2] + K;
            if (Q) {
                T.down = !0;
                let Ut = Math.min(1.15, 0.65 + 60 / (T.mass + 60)), Gt = 1.2 + Math.min(-Z, 25) * 0.12 * (0.6 + 0.8 * this._rand()), Rt = [W * Ut, Gt, j * Ut], U = [j * 0.5, (this._rand() - 0.5) * 8, -W * 0.5];
                (this._ev("hit", He((-Z / 28) * Math.min(1, 0.35 + T.mass / 120), 0.05, 1), Ht, At, ht, A, L, O, { solid: T, dv: Xt, speed: -Z, launch: Rt, spin: U }),
                    w.post(T, (W * (C + 0.1)) / -Z, (j * (C + 0.1)) / -Z));
            }
            else
                Xt > 0.5
                    ? (this._ev("hit", Xt / 16, Ht, At, ht, A, L, O, {
                        solid: T,
                        dv: Xt,
                        speed: -Z,
                    }),
                        E && w.cabin(Xt))
                    : X > 1.5 &&
                        this.scrapeT <= 0 &&
                        ((this.scrapeT = 0.09),
                            this._ev("scrape", X / 25, Ht, At, ht, A, L, O, {
                                solid: T,
                                speed: X,
                            }));
        }
    }
    _bodyTouch(t, e, i, n, r, o, a, l) {
        let h = q2(this.bs[t]);
        if ((this.dmg.ground(t, e * h, o, a, l), e < 1.2 || this.hitT > 0))
            return;
        this.hitT = 0.12;
        let c = e * h;
        this._ev("hit", c / 14, this.cg[0] + i, this.cg[1] + n, this.cg[2] + r, o, a, l, { dv: c * 0.5, speed: e, surf: this.bs[t] });
    }
    _outputs(t) {
        let e = this.car, i = this.q, n = this.cg, r = this.v, o = this.wheels, a = i[0], l = i[1], h = i[2], c = i[3], f = 1 - 2 * (l * l + h * h), u = 2 * (a * l + c * h), p = 2 * (a * h - c * l), g = 2 * (a * l - c * h), m = 1 - 2 * (a * a + h * h), d = 2 * (l * h + c * a), v = 2 * (a * h + c * l), x = 2 * (l * h - c * a), b = 1 - 2 * (a * a + l * l);
        ((this.pos[0] = n[0] - g * this.cgY - v * this.cgZ),
            (this.pos[1] = n[1] - m * this.cgY - x * this.cgZ),
            (this.pos[2] = n[2] - d * this.cgY - b * this.cgZ),
            (this.upY = m),
            (this.speed = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2])));
        let y = r[0] * v + r[1] * x + r[2] * b, w = r[0] * f + r[1] * u + r[2] * p;
        ((this.forwardSpeed = y),
            (this.yawRate = this.w[0] * g + this.w[1] * m + this.w[2] * d),
            (this.beta = this.speed > 1.5 ? Math.atan2(-w, y) : 0));
        let S = 0, M = 0, _ = 0, T = this.airTime;
        for (let O = 0; O < 4; O++) {
            let N = o[O], H = this.N[O];
            ((N.steer = this.steerW[O]),
                (N.omega = this.om[O]),
                (N.spin = this.spin[O] % 6283.185307179586),
                (N.comp = this.comp[O]),
                (N.hub[0] = this.wx[O]),
                (N.hub[1] = e.wheel.radius + this.comp[O]),
                (N.hub[2] = this.wz[O]),
                (N.contact = H > 0),
                (N.load = H),
                (N.slipRatio = this.kap[O]),
                (N.slipAngle = this.alp[O]),
                (N.slide = this.sld[O]),
                (N.surf = this.surfW[O]),
                (N.camber =
                    (this.wx[O] > 0 ? 1 : -1) *
                        (-0.02 - this.comp[O] * 0.22 - this.camb[O])),
                (N.nx = this.gnx[O]),
                (N.ny = this.gny[O]),
                (N.nz = this.gnz[O]),
                H > 0 &&
                    (S++,
                        (N.px = n[0] + this.cx[O]),
                        (N.py = n[1] + this.cy[O]),
                        (N.pz = n[2] + this.cz[O]),
                        O < 2 && ((M += this.fy1[O]), (_ += this.muN[O]))));
        }
        if (t > 0)
            for (let O = 0; O < 4; O++) {
                let N = o[O];
                ((this.wear[O] = Math.min(1, this.wear[O] + this.wearRate * this.muN[O] * N.slide * t * 22e-8)),
                    (N.wear = this.wear[O]));
            }
        ((this.grounded = S),
            (this.aligning +=
                ((_ > 0 ? He(M / _, -1, 1) : 0) - this.aligning) * 0.3));
        let E = this.engine;
        if (((E.rpm = this.we * Ys),
            (E.gear = this.gear),
            (E.shifting = this.shiftT > 0),
            !(t > 0)))
            return;
        ((this.scrapeT -= t), (this.hitT -= t));
        let k = this.pv, z = (r[0] - k[0]) / t, D = (r[1] - k[1]) / t, R = (r[2] - k[2]) / t, I = Math.min(1, t * 45), C = this.accel;
        ((C[0] += (He(z * f + D * u + R * p, -200, 200) - C[0]) * I),
            (C[1] += (He(z * g + D * m + R * d, -200, 200) - C[1]) * I),
            (C[2] += (He(z * v + D * x + R * b, -200, 200) - C[2]) * I));
        let A = r[0] * r[0] + r[2] * r[2], L = A > 16 ? He((r[2] * z - r[0] * R) / A, -3, 3) : this.yawRate;
        if (((this.pathRate += (L - this.pathRate) * Math.min(1, t * 12)), S === 0))
            ((this.airTime += t), (this.vyAir = r[1]));
        else {
            if (T > 0.1) {
                let O = 0, N = 0;
                for (let H = 0; H < 4; H++)
                    this.N[H] > 0 &&
                        ((O = Math.max(O, -(k[0] * this.gnx[H] + k[1] * this.gny[H] + k[2] * this.gnz[H]))),
                            (N = H));
                (this._ev("land", O / 8, o[N].px, o[N].py, o[N].pz, this.gnx[N], this.gny[N], this.gnz[N], { air: T, speed: O }),
                    this.dmg.land(O));
            }
            this.airTime = 0;
        }
        (!this.rolled && m < 0.1
            ? ((this.rolled = !0), this._ev("roll", 1, n[0], n[1], n[2], 0, 1, 0))
            : this.rolled && m > 0.8 && (this.rolled = !1),
            E.rpm < 200 && !this.stalled
                ? ((this.stalled = !0),
                    this._ev("stall", 1, n[0], n[1], n[2], 0, 1, 0))
                : E.rpm > 600 && (this.stalled = !1));
    }
    writePose(t, e = 0) {
        for (let n = 0; n < 3; n++)
            t[e + n] = this.pos[n];
        for (let n = 0; n < 4; n++)
            t[e + 3 + n] = this.quat[n];
        for (let n = 0; n < 4; n++) {
            let r = this.wheels[n];
            ((t[e + 7 + n * 3] = r.steer),
                (t[e + 8 + n * 3] = r.spin),
                (t[e + 9 + n * 3] = r.comp));
        }
        ((t[e + 19] = this.steerWheel),
            (t[e + 20] = this.engine.rpm),
            (t[e + 21] = this.engine.throttle),
            (t[e + 22] = this.brake),
            (t[e + 23] = this.gear),
            (t[e + 24] = this.speed));
        let i = 0;
        for (let n = 0; n < 4; n++)
            i = Math.max(i, this.wheels[n].slide);
        return ((t[e + 25] = i),
            (t[e + 26] = this.handbrake),
            (t[e + 27] = this.engine.boost),
            e + __ctx.Wu);
    }
};
var Ks = 9.81, gi = (s, t, e) => (s < t ? t : s > e ? e : s);
__ctx.qu = class {
    constructor(t, e, i = {}) {
        ((this.stage = t),
            (this.car = e),
            (this.skill = gi(i.skill ?? 0.85, 0, 1)),
            (this.style = gi(i.style ?? 0.5, 0, 1)),
            (this.tyre = i.tyre || null),
            (this.input = {
                steer: 0,
                throttle: 0,
                brake: 0,
                handbrake: 0,
                clutch: 0,
                gearUp: !1,
                gearDown: !1,
                analog: !0,
                raw: !0,
            }),
            (this.p = { s: 0, d: 0 }),
            (this.step = 2),
            this._line(i.iterations ?? 60),
            this._speeds(),
            this.reset());
    }
    reset() {
        ((this.s = null),
            (this.stuckT = 0),
            (this.backT = 0),
            (this.wantsReset = !1),
            (this.hbT = 0),
            (this.hbS = -1e9),
            (this.thr = 0),
            (this.brk = 0),
            (this.time = 0),
            (this.backs = 0),
            (this.bRef = 0),
            (this.dPrev = null),
            (this.dRate = 0));
    }
    _line(t) {
        let e = this.stage, i = this.step, n = e.ds || 1, r = Math.floor(((e.n - 1) * n) / i) + 1, o = () => new Float32Array(r);
        ((this.m = r),
            (this.cx = o()),
            (this.cz = o()),
            (this.rx = o()),
            (this.rz = o()),
            (this.o = o()),
            (this.lim = o()),
            (this.kc = o()));
        let a = this.car.body.W / 2;
        for (let x = 0; x < r; x++) {
            let b = Math.min(e.n - 1, Math.round((x * i) / n));
            ((this.cx[x] = e.x[b]),
                (this.cz[x] = e.z[b]),
                (this.rx[x] = -e.tz[b]),
                (this.rz[x] = e.tx[b]),
                (this.kc[x] = e.k[b]),
                (this.lim[x] = Math.max(0.05, e.hw[b] - a - 0.35)));
        }
        let l = Float32Array.from(this.lim);
        for (let x = 0; x < r; x++) {
            let b = l[x];
            for (let y = Math.max(0, x - 2); y <= Math.min(r - 1, x + 2); y++)
                b = Math.min(b, l[y]);
            this.lim[x] = b;
        }
        let h = this.o, { cx: c, cz: f, rx: u, rz: p, lim: g } = this;
        for (let x of [24, 12, 6, 3, 1]) {
            let b = x === 1 ? t : t * 2;
            for (let y = 0; y < b; y++)
                for (let w = 2 * x; w < r - 2 * x; w += x) {
                    let S = w - 2 * x, M = w - x, _ = w + x, T = w + 2 * x, E = (-(c[S] + h[S] * u[S]) +
                        4 * (c[M] + h[M] * u[M]) +
                        4 * (c[_] + h[_] * u[_]) -
                        (c[T] + h[T] * u[T])) /
                        6, k = (-(f[S] + h[S] * p[S]) +
                        4 * (f[M] + h[M] * p[M]) +
                        4 * (f[_] + h[_] * p[_]) -
                        (f[T] + h[T] * p[T])) /
                        6, z = (E - c[w]) * u[w] + (k - f[w]) * p[w];
                    h[w] = gi(h[w] + (z - h[w]) * 1.3, -g[w], g[w]);
                }
            if (x > 1)
                for (let y = 2 * x; y < r - 2 * x - x; y += x)
                    for (let w = 1; w < x; w++) {
                        let S = w / x;
                        h[y + w] = gi(h[y] + (h[y + x] - h[y]) * S, -g[y + w], g[y + w]);
                    }
        }
        let m = o(), d = o();
        for (let x = 0; x < r; x++)
            ((m[x] = c[x] + h[x] * u[x]), (d[x] = f[x] + h[x] * p[x]));
        ((this.x = m), (this.z = d), (this.k = o()), (this.len = o().fill(i)));
        let v = o();
        for (let x = 1; x < r - 1; x++) {
            let b = m[x] - m[x - 1], y = d[x] - d[x - 1], w = m[x + 1] - m[x], S = d[x + 1] - d[x], M = Math.hypot(b, y), _ = Math.hypot(w, S);
            ((this.len[x] = _),
                (v[x] = (b * S - y * w) / (M * _ * 0.5 * (M + _) + 1e-9)));
        }
        for (let x = 2; x < r - 2; x++)
            this.k[x] =
                (v[x - 2] + 2 * v[x - 1] + 3 * v[x] + 2 * v[x + 1] + v[x + 2]) / 9;
    }
    _speeds() {
        let t = this.stage, e = this.m, i = this.car, n = this.step, r = this.skill, o = () => new Float32Array(e), a = t.surfaces, l = { h: 0, nx: 0, ny: 1, nz: 0, surf: 0, s: 0, d: 0 }, h = o(), c = o(), f = o(), u = new Uint8Array(e), p = (z) => ((a && a[z]) || __ctx.nh[z]).mu *
            (this.tyre && this.tyre.grip ? (this.tyre.grip[z] ?? 1) : 1) *
            (z === 6 ? 0.87 : z === 4 ? 0.93 : 1);
        for (let z = 0; z < e; z++) {
            let D = 0, R = 0, I = 9, C = [];
            for (let A of [-0.75, 0.75]) {
                t.ground(this.x[z] + this.rx[z] * A, this.z[z] + this.rz[z] * A, l);
                let L = p(l.surf);
                ((D += l.h),
                    (R += L),
                    (I = Math.min(I, L)),
                    C.push(l.h),
                    (u[z] = l.surf));
            }
            ((h[z] = D / 2),
                (c[z] = 0.5 * (R / 2) + 0.5 * I),
                (f[z] = (C[0] - C[1]) / 1.5));
        }
        let g = o(), m = o(), d = o();
        for (let z = 0; z < e; z++) {
            let D = 0, R = 0, I = 9;
            for (let C = -2; C <= 2; C++) {
                let A = gi(z + C, 0, e - 1), L = 3 - Math.abs(C);
                ((D += h[A] * L),
                    (R += L),
                    Math.abs(C) < 3 && (I = Math.min(I, c[A])));
            }
            ((g[z] = D / R), (d[z] = I));
        }
        for (let z = 2; z < e - 2; z++)
            m[z] = (g[z + 2] - 2 * g[z] + g[z - 2]) / (4 * n * n);
        let v = Math.min(i.tyre.gripF, i.tyre.gripR), x = 0.6 + 0.35 * r, b = 0.8 + 1.3 * r * r, y = o(), w = this._top();
        this.mu = d;
        for (let z = 0; z < e; z++) {
            let D = Math.abs(this.k[z]), R = d[z] * v * x, I = gi(f[z], -0.2, 0.2) * Math.sign(this.k[z]), C = 0;
            for (let O = -2; O <= 2; O++)
                C = Math.min(C, m[gi(z + O, 0, e - 1)]);
            let A = D - R * C * (D > 0.004 ? 1 : 0), L = A > 1e-5 ? Math.sqrt((Ks * Math.max(0.05, R + I * 0.8)) / A) : 99;
            (C < -5e-4 && (L = Math.min(L, Math.sqrt((Ks * b) / -C))),
                (y[z] = Math.min(L, w)));
        }
        let S = Float32Array.from(y), M = 0.52 + 0.34 * r;
        for (let z = e - 2; z >= 0; z--) {
            let D = d[z] * v, R = (g[Math.min(e - 1, z + 1)] - g[Math.max(0, z - 1)]) / (2 * n), I = gi(1 + (y[z + 1] * y[z + 1] * Math.min(0, m[z])) / Ks, 0.15, 1), C = Math.min(1, (y[z + 1] * y[z + 1] * Math.abs(this.k[z])) / (D * Ks)), A = Math.max(0.25, Math.sqrt(1 - C * C * 0.92)) * D * Ks * M * I +
                R * Ks * 0.9;
            y[z] = Math.min(y[z], Math.sqrt(y[z + 1] * y[z + 1] + 2 * Math.max(0.4, A) * this.len[z]));
        }
        let _ = this._power(), T = i.mass + (i.crew || 0), E = i.diff.split > 0 ? 1 : 0.62, k = Float32Array.from(y);
        k[0] = Math.min(k[0], 5);
        for (let z = 1; z < e; z++) {
            let D = Math.max(k[z - 1], 4), R = d[z] * v, I = Math.min(1, (D * D * Math.abs(this.k[z])) / (R * Ks)), C = (g[Math.min(e - 1, z + 1)] - g[Math.max(0, z - 1)]) / (2 * n), A = Math.min(R * Ks * E * Math.sqrt(1 - I * I * 0.9), _ / (T * D)) -
                (0.6 * i.aero.cdA * D * D) / T -
                0.2 -
                C * Ks;
            k[z] = Math.min(y[z], Math.sqrt(Math.max(4, k[z - 1] * k[z - 1] + 2 * A * this.len[z])));
        }
        ((this.v = y), (this.vCorner = S), (this.vReal = k));
    }
    _top() {
        let t = this.car;
        return ((((t.engine.limiter / 60) * 2 * Math.PI) /
            (t.gears.ratios[5] * t.gears.final)) *
            t.wheel.radius *
            0.985);
    }
    _power() {
        let t = 0;
        for (let [e, i] of this.car.engine.curve)
            t = Math.max(t, (e * i * Math.PI) / 30);
        return t * this.car.gears.eff * 0.88;
    }
    _at(t, e) {
        let i = gi(e / this.step, 0, this.m - 1.001), n = i | 0;
        return t[n] + (t[n + 1] - t[n]) * (i - n);
    }
    targetSpeed(t) {
        return this._at(this.v, t);
    }
    offset(t) {
        return this._at(this.o, t);
    }
    estimate(t = this.stage.startS, e = this.stage.finishS) {
        let i = 0;
        for (let n = Math.ceil(t / this.step); n < e / this.step && n < this.m; n++)
            i += this.len[n] / Math.max(1, this.vReal[n]);
        return i;
    }
    control(t, e) {
        let i = this.input, n = this.stage, r = this.car, o = this.skill, a = this.p;
        this.time += e;
        let l = t.cg[0], h = t.cg[2], c = Math.hypot(t.vel[0], t.vel[2]), f = t.forwardSpeed;
        (n.project(l, h, this.s, a),
            Math.abs(a.d) > 60 && this.s != null && n.project(l, h, null, a));
        let u = (this.s = a.s), p = this._hw(u), g = __ctx.ls[t.wheels[0].surf & 7], m = r.diff.split === 0, d = r.steer.lock;
        ((i.gearUp = i.gearDown = !1),
            (i.handbrake = 0),
            (i.clutch = 0),
            this.dPrev !== null &&
                e > 0 &&
                (this.dRate +=
                    (gi((a.d - this.dPrev) / e, -15, 15) - this.dRate) *
                        Math.min(1, e * 10)),
            (this.dPrev = a.d));
        let v = p - r.body.W / 2 + 0.1, x = a.d + this.dRate * 0.6, b = gi((v - 0.1 - Math.max(Math.abs(a.d), Math.abs(x))) / 0.9, 0, 1), y = t.quat, w = 2 * (y[0] * y[2] + y[3] * y[1]), S = 1 - 2 * (y[0] * y[0] + y[1] * y[1]), M = gi(3.8 + 0.42 * c, 5, 26), _ = Math.min(u + M, (this.m - 2) * this.step), T = this._at(this.x, _), E = this._at(this.z, _), k = T - l, z = E - h, D = Math.hypot(k, z) || 1;
        ((k /= D), (z /= D));
        let R = gi((c - 2) / 4, 0, 1), I = f >= 0 ? 1 : -1, C = w * (1 - R) +
            (t.vel[0] / Math.max(c, 0.1)) * R * (I > 0 ? 1 : 0) +
            (I < 0 ? w * R : 0), A = S * (1 - R) +
            (t.vel[2] / Math.max(c, 0.1)) * R * (I > 0 ? 1 : 0) +
            (I < 0 ? S * R : 0), L = Math.hypot(C, A) || 1;
        ((C /= L), (A /= L));
        let O = Math.atan2(C * z - A * k, C * k + A * z), N = (2 * Math.sin(gi(O, -1.3, 1.3))) / D, H = this._at(this.mu, u) * r.tyre.gripF * Ks, q = this._at(this.k, u), K = r.wheelbase, W = K / 2 - r.cg.z, Y = K / 2 + r.cg.z, j = r.mass + (r.crew || 0), Z = Math.atan(g.py), $ = c > 2 && f > 0 ? t.beta : 0, Q = -t.yawRate, J = Math.abs($), lt = (1.12 * H) / Math.max(c, 3), et = gi(N * c, -lt, lt), B = gi((N * c * c) / H, -1.2, 1.2), xt = Math.abs(B), yt = Math.sign(B), it = gi((g.py - 0.12) / 0.1, 0.15, 1), at = this.style *
            it *
            b *
            (m ? 0.75 : 0.62) *
            gi((42 - c) / 20, 0.15, 1) *
            gi((xt - 0.3) / 0.4, 0, 1), dt = gi((Y * et) / Math.max(c, 4) -
            yt *
                (Z *
                    (1 - Math.sqrt(Math.max(0, 1 - Math.min(xt, 0.97)))) *
                    0.9 +
                    at), -0.85, 0.85);
        ((dt *= gi((c - 4) / 4, 0, 1)),
            (this.bRef =
                (this.bRef || 0) + (dt - (this.bRef || 0)) * Math.min(1, e * 7)),
            (dt = this.bRef));
        let ft = gi(et + 3.2 * ($ - dt), -2.6, 2.6), Vt = 7.5 * (ft - Q), It = et * c + gi(et * c + t.pathRate * c, -0.5 * H, 0.5 * H) * 0.35, G = ((j * Ks * Y) / K) * 0.5 * 2, P = r.inertia.yaw, F = ((j * It * Y) / K + ((P * Vt) / K) * 1) /
            (Math.max(0.12, this._at(this.mu, u)) * r.tyre.gripF * G), X = Math.min(Math.abs(F), 1.6), tt = X < 0.96 ? 1 - Math.sqrt(1 - X) : 0.8 + (X - 0.96) * 0.6, ot = K * N, wt = gi((c - 1.5) / 4, 0, 1), Bt = Math.sign(F) * Z * tt, kt = c > 1.5 && f > 0
            ? (t.frontDir + Bt) * wt + ot * 1.15 * (1 - wt)
            : gi(O * 1.6, -1, 1) * d, Nt = gi(kt / d, -1, 1), mt = this._at(this.v, u + c * 0.1), Mt = this._at(this.v, u + c * 0.32), gt = Math.min(mt, Mt), Yt = Math.abs(a.d) - v, Xt = x * this.dRate > 0 ? Math.abs(x) - v : -1;
        (Yt > 0 && (gt = Math.min(gt, Math.max(8, gt * (1 - 0.25 * Yt)))),
            u > n.finishS &&
                (gt = Math.min(gt, Math.sqrt(((2 * 3.2 * H) / 7.5) *
                    Math.max(0, (n.n - 1) * (n.ds || 1) - u - 14)))),
            (gt *= 1 - gi((Math.abs(O) - 0.35) * 0.8, 0, 0.6)));
        let Ht = gt - c, At = 0, ht = 0;
        (Ht < -0.6
            ? (ht = gi((-Ht - 0.4) * (0.2 + 0.06 * o), 0, 1))
            : (At = gi(0.3 + Ht * 0.55, 0, 1)),
            gt < 1 && u > n.finishS && ((At = 0), (ht = Math.max(ht, 0.4))),
            Xt > 0 &&
                c > 8 &&
                ((At *= gi(1 - 1.1 * Xt, 0.12, 1)),
                    Xt > 0.7 && ht < 0.25 && (ht = Math.min(0.25, (Xt - 0.7) * 0.5))),
            t.airTime > 0.03 && ((ht = 0), (At = Math.min(At, 0.4))));
        let Ut = 0;
        for (let ne = m ? 2 : 0; ne < 4; ne++)
            t.wheels[ne].contact && (Ut = Math.max(Ut, t.wheels[ne].omega));
        let Gt = (Ut * r.wheel.radius - Math.max(f, 0)) / Math.max(f, 6), Rt = g.px * (m ? 1.25 : 1.8);
        Gt > Rt && (At *= gi(1 - (Gt - Rt) * (m ? 2.2 : 1.1), 0.12, 1));
        let U = Math.abs(dt), Ot = J - Math.max(U, 0.3);
        (Ot > 0.08 && (At *= gi(1 - (Ot - 0.08) * (m ? 2.4 : 0.9), 0.12, 1)),
            J > 0.5 && (ht *= 0.4),
            (this.hbT -= e));
        let ie = this._at(this.k, u + c * 0.3), Dt = yt !== 0 && ($ - dt) * yt > 0.16;
        if (o > 0.3 &&
            this.hbT <= -0.6 &&
            u - this.hbS > 18 &&
            c > 7 &&
            b > 0.3 &&
            Math.sign(ie) === yt &&
            Dt &&
            t.airTime === 0) {
            let ne = Math.abs(this._turn(u, 26));
            c < 19 && Math.abs(ie) > 0.058 && ne > 0.9
                ? ((this.hbT = 0.55), (this.hbS = u))
                : this.style > 0.35 &&
                    c < 25 &&
                    Math.abs(ie) > 0.017 &&
                    ne > 0.45 &&
                    it > 0.6 &&
                    Ht < 2 &&
                    ((this.hbT = 0.3 + 0.25 * (this.style - 0.35)), (this.hbS = u));
        }
        this.hbT > 0
            ? Math.abs($) > Math.abs(dt) * 0.72 || F * yt < 0 || b === 0
                ? (this.hbT = 0)
                : ((i.handbrake = 1), (At = 0), (ht = Math.min(ht, 0.35)))
            : Dt &&
                this.style > 0.3 &&
                Math.abs(q) > 0.012 &&
                xt > 0.45 &&
                Ht > -2.5 &&
                b > 0.2 &&
                (At = Math.max(At, this.style * (m ? 0.7 : 0.9)));
        let oe = u < n.finishS + 20;
        if ((c < 1.2 && oe && this.time > 1.5 && !t.hold
            ? (this.stuckT += e)
            : this.backT <= 0 &&
                (this.stuckT = Math.max(0, this.stuckT - e * 2)),
            this.backT > 0
                ? ((this.backT -= e),
                    (At = 0),
                    (ht = 1),
                    (Nt = -Nt),
                    (this.stuckT = 0),
                    this.backT <= 0 && (this.time = 0))
                : this.stuckT > 1.1 &&
                    ((this.backT = 2.2), (this.stuckT = 0), this.backs++),
            (this.backs > 3 || (t.upY < 0.3 && c < 1.5) || Math.abs(a.d) > 45) &&
                (this.wantsReset = !0),
            !t.settings.autoGear && !t.engine.shifting)) {
            let ne = t.engine, _e = r.engine.shiftRpm, xe = ne.gear, we = r.gears.ratios, Se = this.pressed;
            if (((this.pressed = !1),
                Se ||
                    ((this.backT > 0 && c < 2 ? -1 : 0) < 0 && xe > -1
                        ? (i.gearDown = this.pressed = !0)
                        : this.backT <= 0 && xe < 1
                            ? (i.gearUp = this.pressed = !0)
                            : xe > 0 &&
                                xe < 6 &&
                                ne.rpm > _e &&
                                At > 0.3 &&
                                c * we[xe - 1] >
                                    (0.6 * _e * r.wheel.radius) / r.gears.final / 9.549
                                ? (i.gearUp = this.pressed = !0)
                                : xe > 1 &&
                                    (ne.rpm * we[xe - 2]) / we[xe - 1] <
                                        _e * (ht > 0.2 ? 0.8 : 0.72) &&
                                    (i.gearDown = this.pressed = !0)),
                xe === -1 && this.backT > 0)) {
                let Ee = At;
                ((At = ht * 0.7), (ht = Ee));
            }
        }
        return ((this.thr += gi(At - this.thr, -e * 12, e * 7)),
            (this.brk += gi(ht - this.brk, -e * 12, e * 9)),
            (i.throttle = this.thr),
            (i.brake = this.brk),
            (i.steer = Nt),
            this.backT <= 0 && c < 0.8 && i.brake > 0.4 && (i.brake = 0.4),
            i);
    }
    _hw(t) {
        let e = this.stage, i = gi(Math.round(t / (e.ds || 1)), 0, e.n - 1);
        return e.hw[i];
    }
    _turn(t, e) {
        let i = 0, n = Math.max(0, Math.floor(t / this.step)), r = Math.min(this.m - 1, Math.ceil((t + e) / this.step));
        for (let o = n; o < r; o++)
            i += this.k[o] * this.len[o];
        return i;
    }
};
__ctx.$e = (s, t = 0, e = 1) => (s < t ? t : s > e ? e : s);
__ctx.cs = (s, t, e) => s + (t - s) * e;
__ctx.Gi = (s, t, e) => ((e = __ctx.$e((e - s) / (t - s))), e * e * (3 - 2 * e));
}
