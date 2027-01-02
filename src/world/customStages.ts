// @ts-nocheck
import { createSarvazExtras } from './sarvazReference';
import { createBiomeGraphics20 } from './biomeGraphics20';

export function init(__ctx: any): void {
    const C = __ctx;
    const PI = Math.PI, TAU = PI * 2;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const lerp = (a, b, t) => a + (b - a) * t;

    function colArr(hex) {
        const c = new C.Ae(hex);
        return [c.r, c.g, c.b];
    }

    class F32Buf {
        constructor(cap = 1024) {
            this.arr = new Float32Array(cap);
            this.len = 0;
        }
        push(a, b, c) {
            const n = b === undefined ? 1 : c === undefined ? 2 : 3;
            if (this.len + n > this.arr.length)
                this._grow(this.len + n);
            const i = this.len;
            this.arr[i] = a;
            if (n > 1) this.arr[i + 1] = b;
            if (n > 2) this.arr[i + 2] = c;
            this.len += n;
        }
        push3(a, b, c) {
            if (this.len + 3 > this.arr.length)
                this._grow(this.len + 3);
            const i = this.len;
            this.arr[i] = a;
            this.arr[i + 1] = b;
            this.arr[i + 2] = c;
            this.len += 3;
        }
        _grow(min) {
            let cap = this.arr.length * 2;
            while (cap < min) cap *= 2;
            const next = new Float32Array(cap);
            next.set(this.arr.subarray(0, this.len));
            this.arr = next;
        }
        slice() {
            return this.arr.slice(0, this.len);
        }
    }

    class PB {
        constructor() {
            this.pos = new F32Buf();
            this.norm = new F32Buf();
            this.col = new F32Buf();
            this._c = new C.Ae();
        }
        mat(x, y, z, sx = 1, sy = 1, sz = 1, yaw = 0, pitch = 0, roll = 0) {
            const q = new C.vi().setFromEuler(new C.In().set(pitch, yaw, roll, "YXZ"));
            return new C.Pe().compose(new C._t(x, y, z), q, new C._t(sx, sy, sz));
        }
        addGeo(geo, m, hex, colorFn) {
            const p = geo.attributes.position.array, idx = geo.index ? geo.index.array : null, cnt = idx ? idx.length : p.length / 3, n = geo.attributes.normal ? geo.attributes.normal.array : null, e = m.elements;
            const sx = Math.hypot(e[0], e[1], e[2]) || 1, sy = Math.hypot(e[4], e[5], e[6]) || 1, sz = Math.hypot(e[8], e[9], e[10]) || 1;
            const a00 = e[0] / (sx * sx), a10 = e[1] / (sx * sx), a20 = e[2] / (sx * sx), a01 = e[4] / (sy * sy), a11 = e[5] / (sy * sy), a21 = e[6] / (sy * sy), a02 = e[8] / (sz * sz), a12 = e[9] / (sz * sz), a22 = e[10] / (sz * sz);
            if (hex != null)
                this._c.set(hex);
            const br = this._c.r, bg = this._c.g, bb = this._c.b;
            for (let k = 0; k < cnt; k++) {
                const vi = idx ? idx[k] : k, i = vi * 3;
                const px = p[i], py = p[i + 1], pz = p[i + 2];
                this.pos.push3(e[0] * px + e[4] * py + e[8] * pz + e[12], e[1] * px + e[5] * py + e[9] * pz + e[13], e[2] * px + e[6] * py + e[10] * pz + e[14]);
                if (n) {
                    const nx = n[i], ny = n[i + 1], nz = n[i + 2];
                    let tx = a00 * nx + a01 * ny + a02 * nz, ty = a10 * nx + a11 * ny + a12 * nz, tz = a20 * nx + a21 * ny + a22 * nz;
                    const il = 1 / (Math.hypot(tx, ty, tz) || 1);
                    this.norm.push3(tx * il, ty * il, tz * il);
                } else
                    this.norm.push3(0, 1, 0);
                if (colorFn) {
                    const cc = colorFn(px, py, pz);
                    this.col.push3(cc[0], cc[1], cc[2]);
                } else
                    this.col.push3(br, bg, bb);
            }
            return this;
        }
        box(x, y, z, sx, sy, sz, hex, yaw = 0, pitch = 0, roll = 0) {
            return this.addGeo(geoBox(), this.mat(x, y, z, sx, sy, sz, yaw, pitch, roll), hex);
        }
        sphere(x, y, z, rx, ry, rz, hex, colorFn, ws = 12, hs = 9) {
            const g = new C.Sc(1, ws, hs);
            return this.addGeo(g, this.mat(x, y, z, rx, ry, rz), hex, colorFn);
        }
        tube(pts, radii, radial, color, cap = true) {
            const N = pts.length;
            const rings = [];
            for (let i = 0; i < N; i++) {
                const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)];
                let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2];
                const tl = Math.hypot(tx, ty, tz) || 1;
                tx /= tl; ty /= tl; tz /= tl;
                let rx = 0, ry = 1, rz = 0;
                if (Math.abs(ty) > 0.92) { rx = 1; ry = 0; rz = 0; }
                let ux = ty * rz - tz * ry, uy = tz * rx - tx * rz, uz = tx * ry - ty * rx;
                const ul = Math.hypot(ux, uy, uz) || 1;
                ux /= ul; uy /= ul; uz /= ul;
                const vx = ty * uz - tz * uy, vy = tz * ux - tx * uz, vz = tx * uy - ty * ux;
                rings.push({ p: pts[i], u: [ux, uy, uz], v: [vx, vy, vz], r: radii[i] });
            }
            for (let i = 0; i < N - 1; i++) {
                const r0 = rings[i], r1 = rings[i + 1], cc = Array.isArray(color) ? color : colArr(color);
                for (let j = 0; j < radial; j++) {
                    const a0 = (j / radial) * TAU, a1 = ((j + 1) / radial) * TAU;
                    const pt = (ring, a) => [
                        ring.p[0] + (ring.u[0] * Math.cos(a) + ring.v[0] * Math.sin(a)) * ring.r,
                        ring.p[1] + (ring.u[1] * Math.cos(a) + ring.v[1] * Math.sin(a)) * ring.r,
                        ring.p[2] + (ring.u[2] * Math.cos(a) + ring.v[2] * Math.sin(a)) * ring.r,
                    ];
                    const nAt = (ring, a) => {
                        const x = ring.u[0] * Math.cos(a) + ring.v[0] * Math.sin(a), y = ring.u[1] * Math.cos(a) + ring.v[1] * Math.sin(a), z = ring.u[2] * Math.cos(a) + ring.v[2] * Math.sin(a), il = 1 / (Math.hypot(x, y, z) || 1);
                        return [x * il, y * il, z * il];
                    };
                    const A = pt(r0, a0), B = pt(r0, a1), D = pt(r1, a0), E = pt(r1, a1);
                    const nA = nAt(r0, a0), nB = nAt(r0, a1), nD = nAt(r1, a0), nE = nAt(r1, a1);
                    for (const [p, nn] of [[A, nA], [D, nD], [B, nB], [B, nB], [D, nD], [E, nE]]) {
                        this.pos.push(p[0], p[1], p[2]);
                        this.norm.push(nn[0], nn[1], nn[2]);
                        this.col.push(cc[0], cc[1], cc[2]);
                    }
                }
            }
            if (cap) {
                const c = colArr(color);
                for (const end of [0, N - 1]) {
                    const ring = rings[end], pA = end === 0 ? pts[0] : pts[N - 1], pB = end === 0 ? pts[1] : pts[N - 2];
                    let tx = pA[0] - pB[0], ty = pA[1] - pB[1], tz = pA[2] - pB[2];
                    const tl = Math.hypot(tx, ty, tz) || 1;
                    tx /= tl; ty /= tl; tz /= tl;
                    for (let j = 0; j < radial; j++) {
                        const a0 = (j / radial) * TAU, a1 = ((j + 1) / radial) * TAU, cc = Math.cos, ss = Math.sin;
                        const v0 = [ring.p[0] + (ring.u[0] * cc(a0) + ring.v[0] * ss(a0)) * ring.r, ring.p[1] + (ring.u[1] * cc(a0) + ring.v[1] * ss(a0)) * ring.r, ring.p[2] + (ring.u[2] * cc(a0) + ring.v[2] * ss(a0)) * ring.r];
                        const v1 = [ring.p[0] + (ring.u[0] * cc(a1) + ring.v[0] * ss(a1)) * ring.r, ring.p[1] + (ring.u[1] * cc(a1) + ring.v[1] * ss(a1)) * ring.r, ring.p[2] + (ring.u[2] * cc(a1) + ring.v[2] * ss(a1)) * ring.r];
                        const tri = end === 0 ? [ring.p, v1, v0] : [ring.p, v0, v1];
                        for (const p of tri) {
                            this.pos.push(p[0], p[1], p[2]);
                            this.norm.push(tx, ty, tz);
                            this.col.push(c[0], c[1], c[2]);
                        }
                    }
                }
            }
            return this;
        }
        tri(a, b, c, color) {
            const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
            let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            const il = 1 / (Math.hypot(nx, ny, nz) || 1), cc = Array.isArray(color) ? color : colArr(color);
            nx *= il; ny *= il; nz *= il;
            for (const p of [a, b, c]) {
                this.pos.push3(p[0], p[1], p[2]);
                this.norm.push3(nx, ny, nz);
                this.col.push3(cc[0], cc[1], cc[2]);
            }
            return this;
        }
        quad(a, b, c, d, color) {
            return this.tri(a, b, c, color).tri(a, c, d, color);
        }
        build() {
            const g = new C.Ci();
            g.setAttribute("position", new C.qe(this.pos.slice(), 3));
            g.setAttribute("normal", new C.qe(this.norm.slice(), 3));
            g.setAttribute("color", new C.qe(this.col.slice(), 3));
            g.computeBoundingSphere();
            return g;
        }
    }

    let _box = null;
    function geoBox() {
        return _box || (_box = new C.Vr(1, 1, 1));
    }

    function stdMat(opts, key, onBeforeCompile) {
        const m = new C.rn(opts);
        if (onBeforeCompile)
            m.onBeforeCompile = onBeforeCompile;
        m.customProgramCacheKey = () => key;
        return C.dn(m);
    }

    function physMat(opts, key, onBeforeCompile) {
        const m = new C.Mn(opts);
        if (onBeforeCompile) m.onBeforeCompile = onBeforeCompile;
        m.customProgramCacheKey = () => key;
        return C.dn(m);
    }

    function splitVehicleGeo(geo, chromeSet, glassSet, lampSet) {
        const pos = geo.attributes.position.array, norm = geo.attributes.normal.array, col = geo.attributes.color.array;
        const b = [[], [], [], []], bn = [[], [], [], []], bc = [[], [], [], []];
        for (let i = 0; i < pos.length; i += 9) {
            const rKey = col[i].toFixed(3) + ',' + col[i + 1].toFixed(3) + ',' + col[i + 2].toFixed(3);
            const k = lampSet.has(rKey) ? 3 : (glassSet.has(rKey) ? 2 : (chromeSet.has(rKey) ? 1 : 0));
            for (let v = 0; v < 3; v++) {
                const pi = i + v * 3;
                b[k].push(pos[pi], pos[pi + 1], pos[pi + 2]);
                bn[k].push(norm[pi], norm[pi + 1], norm[pi + 2]);
                bc[k].push(col[pi], col[pi + 1], col[pi + 2]);
            }
        }
        return b.map((arr, idx) => {
            if (!arr.length) return null;
            const g = new C.Ci();
            g.setAttribute('position', new C.qe(new Float32Array(arr), 3));
            g.setAttribute('normal', new C.qe(new Float32Array(bn[idx]), 3));
            g.setAttribute('color', new C.qe(new Float32Array(bc[idx]), 3));
            g.computeBoundingSphere();
            return g;
        });
    }

    function wheel(pb, x, y, z, r, w) {
        pb.tube([[x - w / 2, y, z], [x + w / 2, y, z]], [r, r], 14, 0x17181b, true);
        pb.tube([[x - w / 2 - 0.008, y, z], [x + w / 2 + 0.008, y, z]], [r * 0.57, r * 0.57], 10, 0x6e7680, true);
        pb.tube([[x - w / 2 - 0.013, y, z], [x + w / 2 + 0.013, y, z]], [r * 0.25, r * 0.25], 8, 0x2d2f33, true);
    }

    function gridPatch(pb, fn, nu, nv, color, outDir) {
        const P = [], N = [], D = [];
        for (let i = 0; i <= nu; i++) {
            P.push([]); N.push([]); D.push([]);
            for (let j = 0; j <= nv; j++) {
                const u = i / nu, v = j / nv, p = fn(u, v), od = outDir(u, v, p), il = 1 / (Math.hypot(od[0], od[1], od[2]) || 1);
                P[i].push(p); D[i].push([od[0] * il, od[1] * il, od[2] * il]);
            }
        }
        for (let i = 0; i <= nu; i++)
            for (let j = 0; j <= nv; j++) {
                const a = P[Math.min(nu, i + 1)][j], b = P[Math.max(0, i - 1)][j], c = P[i][Math.min(nv, j + 1)], d = P[i][Math.max(0, j - 1)];
                const tu = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], tv = [c[0] - d[0], c[1] - d[1], c[2] - d[2]];
                let nx = tu[1] * tv[2] - tu[2] * tv[1], ny = tu[2] * tv[0] - tu[0] * tv[2], nz = tu[0] * tv[1] - tu[1] * tv[0];
                const il = 1 / (Math.hypot(nx, ny, nz) || 1), od = D[i][j];
                nx *= il; ny *= il; nz *= il;
                if (nx * od[0] + ny * od[1] + nz * od[2] < 0) { nx = -nx; ny = -ny; nz = -nz; }
                N[i].push([nx, ny, nz]);
            }
        const fixed = typeof color === "number" ? colArr(color) : null;
        const pushV = (i, j) => {
            const p = P[i][j], n = N[i][j], cc = fixed || color(uAt(i, nu), j / nv, p);
            pb.pos.push(p[0], p[1], p[2]);
            pb.norm.push(n[0], n[1], n[2]);
            pb.col.push(cc[0], cc[1], cc[2]);
        };
        const uAt = (i) => i / nu;
        for (let i = 0; i < nu; i++)
            for (let j = 0; j < nv; j++) {
                const A = P[i][j], B = P[i + 1][j], C1 = P[i + 1][j + 1], Dd = P[i][j + 1], od = D[i][j];
                const gx = (B[1] - A[1]) * (Dd[2] - A[2]) - (B[2] - A[2]) * (Dd[1] - A[1]), gy = (B[2] - A[2]) * (Dd[0] - A[0]) - (B[0] - A[0]) * (Dd[2] - A[2]), gz = (B[0] - A[0]) * (Dd[1] - A[1]) - (B[1] - A[1]) * (Dd[0] - A[0]);
                if (gx * od[0] + gy * od[1] + gz * od[2] >= 0) {
                    pushV(i, j); pushV(i + 1, j); pushV(i + 1, j + 1);
                    pushV(i, j); pushV(i + 1, j + 1); pushV(i, j + 1);
                } else {
                    pushV(i, j); pushV(i + 1, j + 1); pushV(i + 1, j);
                    pushV(i, j); pushV(i, j + 1); pushV(i + 1, j + 1);
                }
            }
    }

    function makePalmGeo(variant) {
        const pb = new PB(), rng = C.va(700 + variant * 31), H = variant ? 9.4 : 8.1, bend = 1.15 + variant * 0.35;
        const pts = [], rad = [], N = 13;
        for (let i = 0; i < N; i++) {
            const t = i / (N - 1);
            pts.push([bend * t * t, H * t, 0.18 * Math.sin(t * 3)]);
            rad.push((0.27 * (1 - 0.36 * t) + 0.11 * Math.exp(-t * 9)) * (i % 2 ? 0.94 : 1.04));
        }
        for (let i = 0; i < N; i++) {
            const t = i / (N - 1);
            pb.tube(pts, rad.map((r, j) => j === i ? r : r), 9, i % 2 ? 0x7b6f5c : 0x665b4d, false);
        }
        pb.box(bend, H - 0.1, 0, 0.48, 0.35, 0.48, 0x6a5d3e);
        const greens = [0x2f6b1c, 0x3d7f23, 0x4f942b, 0x65a434];
        const gCols = greens.map(colArr);
        const nF = 12;
        for (let f = 0; f < nF; f++) {
            const a = (f / nF) * TAU + (variant ? 0.23 : 0) + (rng() - 0.5) * 0.18;
            const dx = Math.cos(a), dz = Math.sin(a), px = -dz, pz = dx;
            const ring = f % 3, pitch = ring === 0 ? 0.68 : ring === 1 ? 0.38 : 0.12, L = 3.4 + rng() * 0.7, droop = 0.42 + ring * 0.1;
            const hub = [bend, H, 0];
            const spine = (t) => [
                hub[0] + dx * L * t * Math.cos(pitch),
                hub[1] + L * t * Math.sin(pitch) - droop * L * t * t * 0.75,
                hub[2] + dz * L * t * Math.cos(pitch),
            ];
            for (let k = 1; k <= 9; k++) {
                const t = k / 10, s0 = spine(t - 0.035), s1 = spine(t + 0.03), cc = gCols[(f + k) % gCols.length];
                const len = 1.22 * Math.sin(PI * (0.1 + 0.84 * t)) + 0.15;
                for (const side of [-1, 1]) {
                    const r1 = [s0[0] + px * side * 0.03, s0[1], s0[2] + pz * side * 0.03];
                    const r2 = [s1[0] + px * side * 0.03, s1[1], s1[2] + pz * side * 0.03];
                    const tipMid = [
                        (r1[0] + r2[0]) * 0.5 + (px * side * 0.85 + dx * 0.45) * len * 0.55,
                        (r1[1] + r2[1]) * 0.5 - len * 0.42,
                        (r1[2] + r2[2]) * 0.5 + (pz * side * 0.85 + dz * 0.45) * len * 0.55,
                    ];
                    const b1 = [tipMid[0] - dx * 0.085, tipMid[1] + 0.02, tipMid[2] - dz * 0.085], b2 = [tipMid[0] + dx * 0.085, tipMid[1] + 0.02, tipMid[2] + dz * 0.085];
                    pb.quad(r1, r2, b2, b1, cc);
                }
            }
            const tip = spine(1.0);
            pb.tube([hub, spine(0.5), tip], [0.045, 0.03, 0.01], 4, 0x6d7c2c, false);
        }
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * TAU + 0.3;
            pb.sphere(bend + Math.cos(a) * 0.28, H - 0.34, Math.sin(a) * 0.28, 0.15, 0.17, 0.15, k % 2 ? 0x6b5b28 : 0x5d6c2a, null, 8, 6);
        }
        return pb.build();
    }

    function makeCowGeo(variant, grazing) {
        const pb = new PB(), seeds = [3.7, 19.1, 41.3], seed = seeds[variant % 3];
        const c1 = colArr([0x8f4b25, 0x232326, 0x9c5c30][variant % 3]), c2 = colArr(0xf1ede0);
        const patch = (x, y, z) => {
            const n = C.an(x * 5.1 + seed, z * 3.8 + y * 2.6 + seed * 0.7) + 0.22 * C.an(x * 11, z * 9 + y * 5);
            return n > (variant === 1 ? 0.12 : -0.02) ? c1 : c2;
        };
        pb.sphere(0, 1.1, 0, 0.4, 0.43, 0.98, null, patch, 16, 12);
        pb.sphere(0, 1.22, -0.45, 0.38, 0.34, 0.45, null, patch, 12, 9);
        for (const [lx, lz] of [[-0.23, 0.62], [0.23, 0.62], [-0.23, -0.62], [0.23, -0.62]]) {
            pb.box(lx, 0.56, lz, 0.135, 0.86, 0.145, variant === 1 ? 0x26262a : 0xeee8d8);
            pb.box(lx, 0.92, lz, 0.155, 0.3, 0.165, 0x8f4b25);
            pb.box(lx, 0.06, lz + 0.01, 0.145, 0.12, 0.16, 0x292420);
        }
        pb.sphere(0, 0.74, -0.58, 0.17, 0.13, 0.19, 0xe5b1a4);
        pb.tube([[0, 1.35, -0.95], [0.04, 1.0, -1.12], [0.06, 0.62, -1.14]], [0.035, 0.028, 0.025], 5, 0xd8ccb8, false);
        pb.sphere(0.06, 0.56, -1.15, 0.055, 0.09, 0.055, 0x3b2a1d);

        const hp = grazing ? [0, 0.78, 1.5] : [0, 1.43, 1.36], hpPitch = grazing ? -1.02 : -0.22;
        pb.tube([[0, 1.24, 0.82], [(hp[0]) * 0.5, (1.24 + hp[1]) * 0.5, (0.82 + hp[2]) * 0.5], hp], [0.24, 0.2, 0.16], 10, variant === 1 ? 0x26262a : 0x8f4b25, false);

        const q = new C.vi().setFromEuler(new C.In().set(hpPitch, 0, 0, "YXZ")), rot = (v) => {
            const p = new C._t(v[0], v[1], v[2]).applyQuaternion(q);
            return [p.x + hp[0], p.y + hp[1], p.z + hp[2]];
        };
        const mHead = new C.Pe().compose(new C._t(hp[0], hp[1], hp[2]), q, new C._t(1, 1, 1));
        pb.addGeo(new C.Sc(1, 12, 9), new C.Pe().multiplyMatrices(mHead, pb.mat(0, 0, 0, 0.2, 0.22, 0.28)), variant === 1 ? 0x222225 : 0x8f4b25);
        pb.addGeo(new C.Sc(1, 10, 8), new C.Pe().multiplyMatrices(mHead, pb.mat(0, 0.03, 0.1, 0.13, 0.16, 0.2)), 0xf1ede0);
        pb.addGeo(new C.Sc(1, 10, 8), new C.Pe().multiplyMatrices(mHead, pb.mat(0, -0.08, 0.25, 0.14, 0.1, 0.1)), 0xe2a094);
        for (const s of [-1, 1]) {
            pb.addGeo(new C.Sc(1, 8, 6), new C.Pe().multiplyMatrices(mHead, pb.mat(s * 0.052, -0.08, 0.34, 0.022, 0.02, 0.02)), 0x3a2622);
            pb.addGeo(new C.Sc(1, 8, 6), new C.Pe().multiplyMatrices(mHead, pb.mat(s * 0.17, 0.06, 0.12, 0.03, 0.03, 0.03)), 0x151312);
            pb.box(...rot([s * 0.26, 0.09, -0.02]), 0.17, 0.06, 0.1, 0xc0806a, s * 0.35, hpPitch, s * -0.2);
            pb.tube([rot([s * 0.1, 0.17, -0.04]), rot([s * 0.18, 0.29, -0.05]), rot([s * 0.2, 0.38, -0.01])], [0.042, 0.028, 0.01], 6, 0xefe5cc, false);
        }
        pb.box(0, 1.05, 1.08, 0.43, 0.11, 0.22, 0xc42a22, 0, -0.45, 0);
        pb.box(0, 0.9, 1.2, 0.15, 0.2, 0.13, 0xe2b236, 0, -0.3, 0);
        pb.box(0, 0.79, 1.22, 0.04, 0.05, 0.04, 0x5b4315);
        return pb.build();
    }

    function tukTukGeo(body, trim, shirt, canopyCol = 0x242629, paxShirt = null) {
        const pb = new PB();
        const skin = 0x9e6a44, hair = 0x1b1512, darkMetal = 0x1e2023, chrome = 0xc4cad1, tyreBlack = 0x1b1c1f;

        // Three wheels with closed tires and rims
        wheel(pb, 0, 0.23, 1.02, 0.23, 0.13);
        wheel(pb, -0.45, 0.23, -0.72, 0.23, 0.17);
        wheel(pb, 0.45, 0.23, -0.72, 0.23, 0.17);

        // Floor pan (tapered toward front), chassis and footboards
        gridPatch(pb, (u, v) => { const w = lerp(1.04, 0.68, u); return [lerp(-w / 2, w / 2, v), 0.34, lerp(-1.12, 0.98, u)]; }, 12, 4, 0x25262a, () => [0, 1, 0]);
        pb.box(0, 0.31, -0.08, 0.86, 0.07, 2.0, 0x191a1d);
        for (const s of [-1, 1]) {
            pb.box(s * 0.54, 0.32, 0.02, 0.1, 0.04, 0.44, tyreBlack);
            pb.box(s * 0.58, 0.335, 0.02, 0.012, 0.02, 0.44, chrome);
        }

        // Front mudguard (curved arch over front wheel) with chrome center strip
        const fTh0 = -1.45, fTh1 = 1.32, fR = 0.29;
        const fPt = (u, v, rOff = 0) => {
            const th = lerp(fTh0, fTh1, u), x = lerp(-0.115, 0.115, v), r = fR + rOff;
            return [x, 0.23 + r * Math.cos(th), 1.02 + r * Math.sin(th)];
        };
        const fOut = (u) => { const th = lerp(fTh0, fTh1, u); return [0, Math.cos(th), Math.sin(th)]; };
        gridPatch(pb, (u, v) => fPt(u, v, 0), 16, 4, body, fOut);
        gridPatch(pb, (u, v) => fPt(u, v, -0.012), 16, 4, body, (u) => { const d = fOut(u); return [-d[0], -d[1], -d[2]]; });
        pb.tube(Array.from({ length: 9 }, (_, k) => fPt(k / 8, 0.5, 0.008)), Array(9).fill(0.011), 6, chrome, false);
        // Front number plate mounted on front bumper bracket
        pb.box(0, 0.34, 1.278, 0.05, 0.03, 0.05, darkMetal);
        pb.box(0, 0.34, 1.296, 0.25, 0.095, 0.012, darkMetal);
        pb.box(0, 0.34, 1.303, 0.22, 0.075, 0.006, 0xf4f2ea);
        pb.box(0, 0.34, 1.307, 0.15, 0.016, 0.004, 0x22242a);

        // Sculpted rounded Bajaj nose cowl (superellipse cross-sections)
        const noseKeys = [
            { v: 0, y: 0.32, zc: 1.03, rx: 0.30, rz: 0.18 },
            { v: 0.32, y: 0.54, zc: 1.01, rx: 0.44, rz: 0.235 },
            { v: 0.68, y: 0.86, zc: 0.93, rx: 0.47, rz: 0.245 },
            { v: 1, y: 1.06, zc: 0.82, rx: 0.475, rz: 0.225 },
        ];
        const noseP = (u, v) => {
            const a = lerp(-Math.PI * 0.62, Math.PI * 0.62, u);
            let k0 = noseKeys[0], k1 = noseKeys[1];
            for (let m = 0; m < noseKeys.length - 1; m++)
                if (v >= noseKeys[m].v && v <= noseKeys[m + 1].v) { k0 = noseKeys[m]; k1 = noseKeys[m + 1]; break; }
            const t = clamp((v - k0.v) / (k1.v - k0.v || 1), 0, 1), st = t * t * (3 - 2 * t);
            const y = lerp(k0.y, k1.y, st), zc = lerp(k0.zc, k1.zc, st), rx = lerp(k0.rx, k1.rx, st), rz = lerp(k0.rz, k1.rz, st);
            return [rx * Math.sin(a), y, zc + rz * Math.cos(a)];
        };
        const noseOut = (u, v, p) => [p[0] * 2.2, (v - 0.25) * 0.5, (p[2] - 0.7) * 2.2];
        gridPatch(pb, noseP, 28, 14, (u, v) => colArr(v > 0.2 && v < 0.29 || v > 0.33 && v < 0.36 ? trim : body), noseOut);
        // Close nose bottom with dark undertray and top deck hood
        pb.box(0, 0.32, 0.97, 0.58, 0.05, 0.42, darkMetal);
        gridPatch(pb, (u, v) => {
            const a = lerp(-Math.PI * 0.62, Math.PI * 0.62, u), top = noseP(u, 1);
            const zBack = 0.83 - 0.04 * Math.cos(a), zFront = top[2] + 0.01;
            return [top[0], lerp(1.075, top[1], v), lerp(zFront, zBack, v)];
        }, 20, 4, body, () => [0, 1, 0]);

        // Headlamp with chrome bezel + amber indicators on the curved cowl (aligned to surface normal)
        const hp = noseP(0.5, 0.62), hN = (() => { const a = noseP(0.5, 0.64), b = noseP(0.5, 0.6), dy = a[1] - b[1], dz = a[2] - b[2], l = Math.hypot(dy, dz) || 1; return [-dz / l, dy / l]; })();
        pb.tube([[hp[0], hp[1] - hN[0] * 0.025, hp[2] - hN[1] * 0.025], [hp[0] + hN[0] * 0.024, hp[1] + hN[1] * 0.024, hp[2] + hN[1] * 0.024]], [0.132, 0.132], 20, chrome, true);
        pb.tube([[hp[0] + hN[0] * 0.022, hp[1] + hN[1] * 0.022, hp[2] + hN[1] * 0.022], [hp[0] + hN[0] * 0.034, hp[1] + hN[1] * 0.034, hp[2] + hN[1] * 0.034]], [0.105, 0.105], 18, 0xfff4cc, true);
        for (const s of [-1, 1]) {
            pb.tube(Array.from({ length: 7 }, (_, k) => { const p = noseP(0.5 + s * 0.27, 0.25 + k * 0.1); return [p[0], p[1], p[2] + 0.004]; }), Array(7).fill(0.016), 6, trim, false);
        }
        for (const s of [-1, 1]) {
            const u = 0.5 + s * 0.22, a = lerp(-Math.PI * 0.62, Math.PI * 0.62, u), nx = Math.sin(a), nz = Math.cos(a), tp = noseP(u, 0.56);
            pb.tube([[tp[0] - nx * 0.01, tp[1] - 0.003, tp[2] - nz * 0.01], [tp[0] + nx * 0.016, tp[1] + 0.005, tp[2] + nz * 0.016]], [0.044, 0.044], 12, chrome, true);
            pb.tube([[tp[0] + nx * 0.014, tp[1] + 0.004, tp[2] + nz * 0.014], [tp[0] + nx * 0.026, tp[1] + 0.008, tp[2] + nz * 0.026]], [0.034, 0.034], 12, 0xf59a18, true);
        }
        // Front bumper bar + chrome badge on forehead
        pb.tube([[-0.4, 0.34, 1.09], [-0.28, 0.34, 1.24], [0, 0.34, 1.265], [0.28, 0.34, 1.24], [0.4, 0.34, 1.09]], Array(5).fill(0.024), 10, chrome, true);
        const bp = noseP(0.5, 0.85);
        pb.box(bp[0], bp[1], bp[2] + 0.008, 0.09, 0.055, 0.022, chrome, 0, -0.42, 0);
        pb.box(bp[0], bp[1], bp[2] + 0.02, 0.055, 0.03, 0.01, trim, 0, -0.42, 0);

        // Rear mudguard arches over rear wheels
        for (const s of [-1, 1]) {
            const rTh0 = -1.25, rTh1 = 1.2, rR = 0.275, cx = s * 0.45, cz = -0.72;
            const rfPt = (u, v, off = 0) => {
                const th = lerp(rTh0, rTh1, u), x = cx + lerp(-0.115, 0.115, v), r = rR + off;
                return [x, 0.23 + r * Math.cos(th), cz + r * Math.sin(th)];
            };
            gridPatch(pb, (u, v) => rfPt(u, v, 0), 14, 4, body, (u) => { const th = lerp(rTh0, rTh1, u); return [0, Math.cos(th), Math.sin(th)]; });
            // Mudflaps with trim stripe behind rear wheels
            pb.box(cx, 0.2, -0.99, 0.24, 0.23, 0.018, tyreBlack);
            pb.box(cx, 0.21, -1.001, 0.2, 0.035, 0.006, trim);
        }

        // Lower side body panels with wheel-arch cutout, trim stripe, chrome sill
        for (const s of [-1, 1]) {
            const sideBottom = (u) => {
                const z = lerp(0.62, -1.1, u), dz = Math.abs(z + 0.72);
                return dz < 0.34 ? Math.max(0.38, 0.23 + Math.sqrt(0.34 * 0.34 - dz * dz) + 0.025) : 0.38;
            };
            const sideFn = (u, v) => {
                const z = lerp(0.62, -1.1, u), yb = sideBottom(u), yt = 0.78;
                return [s * 0.535, lerp(yb, yt, v), z];
            };
            gridPatch(pb, sideFn, 26, 5, (u, v) => colArr(v > 0.34 && v < 0.58 ? trim : body), () => [s, 0, 0]);
            gridPatch(pb, (u, v) => { const p = sideFn(u, v); p[0] -= s * 0.035; return p; }, 26, 5, body, () => [-s, 0, 0]);
            // Top chrome trim along door sill
            pb.tube(Array.from({ length: 9 }, (_, k) => { const u = k / 8; return [s * 0.535, 0.782, lerp(0.62, -1.1, u)]; }), Array(9).fill(0.011), 6, chrome, false);
            // Passenger safety bar across lower part of doorway opening
            pb.tube([[s * 0.49, 0.79, -0.06], [s * 0.515, 0.87, -0.08], [s * 0.515, 0.87, -0.98], [s * 0.51, 0.79, -1.0]], [0.012, 0.012, 0.012, 0.012], 8, chrome, true);
        }

        // Curved rear engine cover, vents, lights, plate and bumper
        const rearFn = (u, v) => {
            const x = lerp(-0.54, 0.54, u), bow = 0.07 * (1 - (x / 0.56) * (x / 0.56));
            return [x, lerp(0.39, 0.79, v), -1.11 - bow];
        };
        gridPatch(pb, rearFn, 20, 5, (u, v) => colArr(v > 0.52 && v < 0.75 ? trim : body), () => [0, 0, -1]);
        gridPatch(pb, (u, v) => { const p = rearFn(u, v); p[2] += 0.04; return p; }, 20, 5, body, () => [0, 0, 1]);
        // Close top and bottom of rear shell so no gap from above
        gridPatch(pb, (u, v) => { const a = rearFn(u, 1); return [a[0], a[1], lerp(a[2], -1.08, v)]; }, 20, 2, body, () => [0, 1, 0]);
        for (let k = 0; k < 3; k++)
            pb.box(0, 0.45 + k * 0.034, -1.178, 0.38, 0.013, 0.012, darkMetal);
        for (const s of [-1, 1]) {
            pb.box(s * 0.43, 0.67, -1.145, 0.14, 0.135, 0.03, darkMetal, s * -0.12, 0, 0);
            pb.box(s * 0.43, 0.675, -1.162, 0.115, 0.07, 0.02, 0xd92418, s * -0.12, 0, 0);
            pb.box(s * 0.43, 0.725, -1.162, 0.115, 0.032, 0.02, 0xf59a18, s * -0.12, 0, 0);
        }
        pb.tube([[-0.52, 0.37, -1.13], [-0.38, 0.37, -1.2], [0.38, 0.37, -1.2], [0.52, 0.37, -1.13]], Array(4).fill(0.022), 8, chrome, true);
        // Yellow Sri Lankan rear plate
        pb.box(0, 0.475, -1.184, 0.33, 0.12, 0.018, darkMetal);
        pb.box(0, 0.475, -1.194, 0.30, 0.095, 0.01, 0xf5d020);
        pb.box(0, 0.48, -1.2, 0.2, 0.018, 0.004, 0x1d1f22);
        pb.box(0, 0.455, -1.2, 0.24, 0.014, 0.004, 0x1d1f22);
        // Exhaust muffler on right side
        pb.tube([[0.28, 0.26, -0.35], [0.3, 0.26, -0.95], [0.32, 0.28, -1.18]], [0.036, 0.042, 0.03], 10, 0x6c7278, true);

        // Interior: cushioned rear bench + saddle for driver
        pb.box(0, 0.63, -0.77, 0.98, 0.13, 0.44, 0x27282d);
        pb.box(0, 0.696, -0.77, 0.98, 0.012, 0.44, 0x3a3b42);
        pb.box(0, 0.86, -1.02, 0.96, 0.34, 0.12, 0x2c2d33, 0, -0.12, 0);
        pb.box(0, 1.025, -1.04, 0.94, 0.03, 0.11, 0x3a3b42, 0, -0.12, 0);
        pb.box(0, 0.8, 0.35, 0.34, 0.1, 0.38, 0x232428);
        pb.box(0, 0.91, 0.2, 0.3, 0.16, 0.06, 0x232428, 0, -0.2, 0);

        // Handlebar with grips and control cables + mirrors
        pb.tube([[0, 0.84, 0.6], [0, 1.08, 0.66]], [0.028, 0.024], 8, darkMetal, true);
        pb.tube([[-0.33, 1.1, 0.61], [-0.19, 1.13, 0.66], [0, 1.13, 0.67], [0.19, 1.13, 0.66], [0.33, 1.1, 0.61]], Array(5).fill(0.016), 8, chrome, true);
        for (const s of [-1, 1]) {
            pb.tube([[s * 0.25, 1.115, 0.632], [s * 0.335, 1.1, 0.607]], [0.022, 0.022], 8, tyreBlack, true);
            pb.tube([[s * 0.46, 1.26, 0.76], [s * 0.59, 1.44, 0.76]], [0.008, 0.008], 6, chrome, true);
            pb.sphere(s * 0.6, 1.45, 0.76, 0.03, 0.085, 0.06, darkMetal, null, 10, 8);
            pb.sphere(s * 0.6, 1.45, 0.727, 0.025, 0.073, 0.008, 0xd4dde3, null, 10, 8);
        }

        // Curved windshield glass + rubber surround + wiper
        const wsPt = (u, v) => {
            const x = lerp(-0.45, 0.45, u), xt = x * 0.94;
            const zB = 0.88 - 0.08 * (x / 0.45) * (x / 0.45), zT = 0.76 - 0.06 * (xt / 0.42) * (xt / 0.42);
            return [lerp(x, xt, v), lerp(1.08, 1.51, v), lerp(zB, zT, v)];
        };
        gridPatch(pb, wsPt, 18, 5, (u, v) => colArr(v > 0.76 ? 0x3a657d : 0x244455), (u, v, p) => [p[0] * 0.4, 0.25, 1]);
        const wsLoop = [];
        for (let k = 0; k <= 8; k++) wsLoop.push(wsPt(k / 8, 0));
        for (let k = 1; k <= 4; k++) wsLoop.push(wsPt(1, k / 4));
        for (let k = 7; k >= 0; k--) wsLoop.push(wsPt(k / 8, 1));
        for (let k = 3; k >= 0; k--) wsLoop.push(wsPt(0, k / 4));
        pb.tube(wsLoop, Array(wsLoop.length).fill(0.018), 8, chrome, true);
        pb.tube([[0.16, 1.08, 0.905], [-0.06, 1.3, 0.85]], [0.007, 0.007], 5, darkMetal, true);
        pb.tube([[-0.17, 1.19, 0.882], [0.06, 1.42, 0.81]], [0.009, 0.009], 5, darkMetal, true);

        // Canvas canopy: cambered dome roof, underside, front header and side/rear valances
        const roofY = (x) => 1.615 + 0.075 * (1 - (x / 0.62) * (x / 0.62));
        const roofFn = (u, v, dy = 0) => { const x = lerp(-0.62, 0.62, u); return [x, roofY(x) + dy, lerp(1.0, -1.18, v)]; };
        gridPatch(pb, (u, v) => roofFn(u, v, 0), 16, 8, canopyCol, () => [0, 1, 0]);
        gridPatch(pb, (u, v) => roofFn(u, v, -0.035), 16, 8, 0x18191c, () => [0, -1, 0]);
        // Dark rubber roof edge piping
        pb.tube(Array.from({ length: 9 }, (_, k) => roofFn(k / 8, 0, 0.002)), Array(9).fill(0.013), 8, darkMetal, false);
        pb.tube(Array.from({ length: 9 }, (_, k) => roofFn(k / 8, 1, 0.002)), Array(9).fill(0.013), 8, darkMetal, false);
        for (const s of [-1, 1]) {
            pb.tube(Array.from({ length: 9 }, (_, k) => roofFn(s < 0 ? 0 : 1, k / 8, 0.002)), Array(9).fill(0.013), 8, darkMetal, false);
            // Side valance curtains hanging down with scalloped hem
            const valFn = (u, v) => {
                const z = lerp(0.94, -1.16, u), yt = roofY(s * 0.62) - 0.02, yb = 1.42 + 0.02 * Math.sin(u * Math.PI * 5);
                return [s * 0.612, lerp(yt, yb, v), z];
            };
            gridPatch(pb, valFn, 24, 3, canopyCol, () => [s, 0, 0]);
            gridPatch(pb, (u, v) => { const p = valFn(u, v); p[0] -= s * 0.012; return p; }, 24, 3, 0x1c1d20, () => [-s, 0, 0]);
            // Rolled-up fabric side curtain along upper doorway
            pb.tube([[s * 0.6, 1.43, 0.84], [s * 0.6, 1.43, -1.06]], [0.042, 0.042], 10, canopyCol, true);
            // Trim stripe along valance hem
            pb.tube(Array.from({ length: 25 }, (_, k) => { const p = valFn(k / 24, 0.82); p[0] += s * 0.006; return p; }), Array(25).fill(0.011), 6, trim, false);
            // Canvas header connecting windshield top to roof front
        }
        gridPatch(pb, (u, v) => {
            const a = wsPt(u, 1), x = lerp(-0.6, 0.6, u);
            return [lerp(a[0], x, v), lerp(a[1], roofY(x) - 0.02, v), lerp(a[2], 0.96, v)];
        }, 16, 3, canopyCol, (u, v, p) => [0, 0.5, 1]);
        // Rear valance curtain
        const rearVal = (u, v) => { const x = lerp(-0.61, 0.61, u); return [x, lerp(roofY(x) - 0.02, 1.45, v), -1.16]; };
        gridPatch(pb, rearVal, 16, 3, canopyCol, () => [0, 0, -1]);
        gridPatch(pb, rearVal, 16, 3, 0x1c1d20, () => [0, 0, 1]);

        // Frame struts: A-pillars (chrome) and rear C-pillars
        for (const s of [-1, 1]) {
            pb.tube([[s * 0.47, 0.78, 0.8], [s * 0.46, 1.54, 0.68], [s * 0.48, roofY(s * 0.48) - 0.03, 0.7]], [0.019, 0.019, 0.019], 8, chrome, true);
            pb.tube([[s * 0.52, 0.78, -1.07], [s * 0.53, 1.58, -1.1]], [0.023, 0.021], 8, canopyCol, true);
        }

        // Driver seated on saddle gripping handlebar (short-sleeve shirt, arms & legs)
        const legCol = 0x27303c;
        pb.tube([[0, 0.87, 0.34], [0, 1.05, 0.33], [0, 1.2, 0.31]], [0.145, 0.155, 0.15], 12, shirt, true);
        pb.sphere(0, 1.2, 0.31, 0.17, 0.085, 0.115, shirt, null, 12, 8);
        pb.tube([[0, 1.21, 0.315], [0, 1.28, 0.32]], [0.046, 0.044], 8, skin, true);
        pb.sphere(0, 1.335, 0.32, 0.096, 0.11, 0.098, skin, null, 12, 10);
        pb.sphere(0, 1.37, 0.305, 0.099, 0.075, 0.1, hair, null, 12, 8);
        pb.sphere(0, 1.335, 0.415, 0.018, 0.024, 0.022, skin, null, 8, 6);
        for (const s of [-1, 1]) {
            pb.tube([[s * 0.17, 1.19, 0.32], [s * 0.24, 1.12, 0.44]], [0.055, 0.048], 8, shirt, true);
            pb.tube([[s * 0.24, 1.12, 0.44], [s * 0.275, 1.105, 0.62]], [0.04, 0.032], 8, skin, true);
            pb.sphere(s * 0.28, 1.105, 0.625, 0.036, 0.036, 0.04, skin, null, 8, 6);
            pb.tube([[s * 0.11, 0.85, 0.36], [s * 0.19, 0.77, 0.64]], [0.078, 0.062], 10, legCol, true);
            pb.tube([[s * 0.19, 0.77, 0.64], [s * 0.19, 0.38, 0.62]], [0.052, 0.038], 8, legCol, true);
            pb.box(s * 0.19, 0.355, 0.68, 0.082, 0.055, 0.17, 0x1b1c1e);
        }

        // Optional passenger on rear bench
        if (paxShirt != null) {
            const px = 0.14;
            pb.tube([[px, 0.71, -0.74], [px, 0.9, -0.76], [px, 1.06, -0.78]], [0.15, 0.155, 0.15], 12, paxShirt, true);
            pb.sphere(px, 1.06, -0.78, 0.165, 0.08, 0.11, paxShirt, null, 12, 8);
            pb.tube([[px, 1.07, -0.78], [px, 1.14, -0.78]], [0.044, 0.042], 8, 0xa8744e, true);
            pb.sphere(px, 1.195, -0.78, 0.094, 0.108, 0.096, 0xa8744e, null, 12, 10);
            pb.sphere(px, 1.23, -0.795, 0.098, 0.075, 0.1, hair, null, 12, 8);
            for (const s of [-1, 1]) {
                pb.tube([[px + s * 0.16, 1.05, -0.78], [px + s * 0.2, 0.9, -0.69]], [0.05, 0.044], 8, paxShirt, true);
                pb.tube([[px + s * 0.2, 0.9, -0.69], [px + s * 0.12, 0.76, -0.52]], [0.038, 0.03], 8, 0xa8744e, true);
                pb.tube([[px + s * 0.1, 0.71, -0.72], [px + s * 0.12, 0.69, -0.4]], [0.075, 0.06], 8, 0x3a3d44, true);
                pb.tube([[px + s * 0.12, 0.69, -0.4], [px + s * 0.12, 0.39, -0.38]], [0.05, 0.038], 8, 0x3a3d44, true);
                pb.box(px + s * 0.12, 0.36, -0.33, 0.08, 0.05, 0.16, 0x1b1c1e);
            }
        }
        return pb.build();
    }

    const PIX5 = {
        A: ["01110", "10001", "11111", "10001", "10001"], B: ["11110", "10001", "11110", "10001", "11110"],
        C: ["01110", "10001", "10000", "10001", "01110"], D: ["11110", "10001", "10001", "10001", "11110"],
        E: ["11111", "10000", "11110", "10000", "11111"], F: ["11111", "10000", "11110", "10000", "10000"],
        G: ["01110", "10001", "10111", "10001", "01111"], H: ["10001", "10001", "11111", "10001", "10001"],
        I: ["01110", "00100", "00100", "00100", "01110"], J: ["00111", "00010", "00010", "10010", "01100"],
        K: ["10001", "10010", "11100", "10010", "10001"], L: ["10000", "10000", "10000", "10000", "11111"],
        M: ["10001", "11011", "10101", "10001", "10001"], N: ["10001", "11001", "10101", "10011", "10001"],
        O: ["01110", "10001", "10001", "10001", "01110"], P: ["11110", "10001", "11110", "10000", "10000"],
        Q: ["01110", "10001", "10001", "10010", "01101"], R: ["11110", "10001", "11110", "10010", "10001"],
        S: ["01111", "10000", "01110", "00001", "11110"], T: ["11111", "00100", "00100", "00100", "00100"],
        U: ["10001", "10001", "10001", "10001", "01110"], V: ["10001", "10001", "10001", "01010", "00100"],
        W: ["10001", "10001", "10101", "11011", "10001"], X: ["10001", "01010", "00100", "01010", "10001"],
        Y: ["10001", "01010", "00100", "00100", "00100"], Z: ["11111", "00010", "00100", "01000", "11111"],
    };

    function pixelText(pb, text, cx, cy, z, px, hex) {
        const totalW = (text.length * 6 - 1) * px, x0 = cx - totalW / 2 + px / 2;
        for (let c = 0; c < text.length; c++) {
            const gl = PIX5[text[c]];
            if (!gl) continue;
            for (let r = 0; r < 5; r++)
                for (let col = 0; col < 5; col++)
                    if (gl[r][col] === "1") pb.box(x0 + (c * 6 + col) * px, cy + (2 - r) * px, z, px * 0.94, px * 0.94, 0.016, hex);
        }
    }

    function busGeo(body, stripe, accent, roofCol, destText, opts = {}) {
        const pb = new PB(), chrome = 0xc8cfd6, darkMetal = 0x222428, glassDark = 0x162c3a, glassSky = 0x3b657e;
        const isSLTB = !!opts.sltb;

        // Wheels (wide tires + chrome arch trim)
        for (const s of [-1, 1]) {
            wheel(pb, s * 1.04, 0.47, 2.68, 0.47, 0.33);
            wheel(pb, s * 1.04, 0.47, -2.48, 0.47, 0.35);
            pb.tube(Array.from({ length: 9 }, (_, k) => { const th = lerp(-1.15, 1.15, k / 8); return [s * 1.165, 0.47 + 0.53 * Math.cos(th), 2.68 + 0.53 * Math.sin(th)]; }), Array(9).fill(0.016), 6, chrome, false);
            pb.tube(Array.from({ length: 9 }, (_, k) => { const th = lerp(-1.15, 1.15, k / 8); return [s * 1.165, 0.47 + 0.53 * Math.cos(th), -2.48 + 0.53 * Math.sin(th)]; }), Array(9).fill(0.016), 6, chrome, false);
        }

        // Lower chassis skirt, main body shell and cambered roof
        pb.box(0, 0.62, 0, 2.26, 0.32, 8.55, darkMetal);
        pb.box(0, 1.04, 0, 2.32, 0.56, 8.52, body);
        pb.box(0, 2.28, 0, 2.32, 0.42, 8.52, body);
        // Window band interior (dark core so windows read inset between pillars)
        pb.box(0, 1.85, 0, 2.26, 0.9, 8.42, 0x18252e);
        const roofFn = (u, v, dy = 0) => { const x = lerp(-1.15, 1.15, u); return [x, 2.7 + 0.13 * (1 - (x / 1.15) * (x / 1.15)) + dy, lerp(4.18, -4.18, v)]; };
        gridPatch(pb, (u, v) => roofFn(u, v, 0.03), 14, 6, roofCol, () => [0, 1, 0]);
        gridPatch(pb, (u, v) => roofFn(u, v, -0.06), 14, 6, body, () => [0, -1, 0]);

        // Side stripes, sweeping express chevrons and sticker dots
        for (const s of [-1, 1]) {
            pb.box(s * 1.165, 1.14, 0, 0.02, 0.24, 8.46, stripe);
            pb.box(s * 1.167, 0.96, 0, 0.018, 0.07, 8.46, accent);
            pb.box(s * 1.163, 1.41, 0, 0.02, 0.05, 8.46, chrome);
            pb.box(s * 1.163, 2.49, 0, 0.025, 0.05, 8.44, chrome);
            if (!isSLTB) {
                // Diagonal swoosh panels sweeping up toward rear
                pb.box(s * 1.172, 1.16, -1.7, 0.016, 0.18, 3.3, accent, 0, -0.16, 0);
                pb.box(s * 1.174, 1.28, -2.1, 0.016, 0.1, 2.6, body, 0, -0.2, 0);
                pb.box(s * 1.176, 0.84, -1.4, 0.016, 0.09, 3.8, stripe, 0, -0.1, 0);
            }
            const dotCols = [0xf5c400, 0xe83b2e, 0x28a050, 0x2574d8, 0xffffff];
            for (let k = 0; k < 18; k++)
                pb.box(s * 1.168, 0.79, -3.85 + k * 0.45, 0.018, 0.07, 0.2, dotCols[k % dotCols.length]);

            // Windows with sky-reflection band and pillars; passenger entry door on left (-X) side
            for (let j = 0; j < 8; j++) {
                const z = -3.36 + j * 0.96;
                const isDoor = s < 0 && j === 7;
                if (isDoor) {
                    pb.box(s * 1.155, 1.38, z, 0.03, 1.55, 0.82, 0x17242c);
                    pb.box(s * 1.168, 2.08, z, 0.015, 0.62, 0.7, glassDark);
                    pb.box(s * 1.17, 2.32, z, 0.01, 0.14, 0.68, glassSky);
                    pb.box(s * 1.175, 1.35, z, 0.012, 1.45, 0.03, chrome);
                    pb.tube([[s * 1.16, 0.72, z + 0.36], [s * 1.19, 1.6, z + 0.36]], [0.015, 0.015], 6, chrome, true);
                    continue;
                }
                const wz = (u, v) => [s * 1.158, lerp(1.47, 2.25, v), lerp(z - 0.39, z + 0.39, u)];
                gridPatch(pb, wz, 4, 4, glassDark, () => [s, 0, 0]);
                pb.box(s * 1.17, 1.47, z, 0.012, 0.025, 0.8, chrome);
            }
            // Vertical window pillars in body color
            for (let j = 0; j <= 8; j++)
                pb.box(s * 1.166, 1.86, -3.84 + j * 0.96, 0.026, 0.86, 0.09, body);
        }

        // Flush front shell (no roof top-hat steps): continuous panels around windshield and integrated destination band
        pb.box(0, 0.86, 4.24, 2.3, 0.52, 0.08, body);
        pb.box(0, 2.5, 4.24, 2.3, 0.34, 0.08, body);
        pb.box(0, 2.68, 4.2, 2.32, 0.1, 0.14, roofCol);
        pb.box(0, 1.5, -4.22, 2.3, 1.52, 0.06, body);
        pb.box(0, 2.48, -4.2, 2.3, 0.5, 0.08, body);

        // Curved glossy windshield set into chrome frame, integrated below destination band
        const wsB = (u, v) => { const x = lerp(-1.04, 1.04, u); return [x, lerp(1.12, 2.32, v), lerp(4.31, 4.26, v) - 0.04 * (x / 1.05) * (x / 1.05)]; };
        gridPatch(pb, wsB, 16, 6, (u, v) => colArr(v > 0.86 ? glassSky : glassDark), (u, v, p) => [p[0] * 0.3, 0.2, 1]);
        pb.tube([[0, 1.12, 4.32], [0, 2.32, 4.27]], [0.016, 0.016], 6, chrome, true);
        for (const s of [-1, 1]) pb.tube([[s * 1.05, 1.12, 4.26], [s * 1.05, 2.32, 4.22]], [0.022, 0.022], 8, chrome, true);
        pb.tube(Array.from({ length: 9 }, (_, k) => wsB(k / 8, 0)), Array(9).fill(0.018), 6, chrome, false);
        pb.tube(Array.from({ length: 9 }, (_, k) => wsB(k / 8, 1)), Array(9).fill(0.018), 6, chrome, false);
        for (const s of [-1, 1]) {
            pb.tube([[s * 0.48, 1.14, 4.33], [s * 0.14, 1.62, 4.29]], [0.012, 0.012], 6, darkMetal, true);
            pb.tube([[s * 0.48, 1.14, 4.34], [s * 0.8, 1.14, 4.28]], [0.01, 0.01], 5, chrome, true);
        }
        pb.box(0, 1.12, 4.29, 2.28, 0.055, 0.03, stripe);
        pb.box(0, 2.32, 4.27, 2.28, 0.045, 0.03, accent);
        // Slim sun visor under roof brow
        pb.box(0, 2.7, 4.28, 2.26, 0.05, 0.28, accent, 0, 0.12, 0);
        // Festive bunting pennants hanging below visor
        const penCols = [0xf5c400, 0xe83b2e, 0x28a050, 0x2574d8, 0xffffff, 0xff7b1c];
        for (let k = 0; k < 11; k++) {
            const x = -0.95 + k * 0.19;
            pb.tri([x - 0.075, 2.54, 4.4], [x + 0.075, 2.54, 4.4], [x, 2.43, 4.4], penCols[k % penCols.length]);
            pb.tri([x - 0.075, 2.54, 4.4], [x + 0.075, 2.54, 4.4], [x, 2.43, 4.4], penCols[k % penCols.length]);
        }

        // Destination board recessed cleanly inside front band
        pb.box(0, 2.49, 4.285, 1.98, 0.27, 0.03, darkMetal);
        pb.box(0, 2.49, 4.303, 1.88, 0.22, 0.012, 0xf8cf1d);
        pixelText(pb, destText, 0, 2.49, 4.313, 0.031, 0x1b1c1e);

        // Front grille, chrome slats, quad headlights and heavy chrome bullbar bumper
        pb.box(0, 1.02, 4.275, 1.1, 0.42, 0.03, darkMetal);
        for (let k = 0; k < 4; k++) pb.box(0, 0.88 + k * 0.09, 4.295, 1.04, 0.028, 0.02, chrome);
        pb.box(0, 1.25, 4.28, 1.16, 0.05, 0.03, chrome);
        for (const s of [-1, 1]) {
            for (const dx of [0.68, 0.93]) {
                pb.tube([[s * dx, 1.02, 4.24], [s * dx, 1.02, 4.31]], [0.095, 0.095], 14, chrome, true);
                pb.tube([[s * dx, 1.02, 4.3], [s * dx, 1.02, 4.325]], [0.072, 0.072], 14, 0xfff4cc, true);
            }
            pb.box(s * 0.8, 1.23, 4.285, 0.28, 0.06, 0.03, 0xf59a18);
        }
        // Chrome bumper + tubular bullbar guard in front of grille
        pb.box(0, 0.52, 4.38, 2.42, 0.22, 0.18, chrome);
        pb.tube([[-1.08, 0.62, 4.46], [-1.08, 1.22, 4.44], [-0.75, 1.34, 4.46], [0, 1.38, 4.48], [0.75, 1.34, 4.46], [1.08, 1.22, 4.44], [1.08, 0.62, 4.46]], Array(7).fill(0.03), 8, chrome, true);
        pb.tube([[-1.08, 0.82, 4.46], [0, 0.84, 4.49], [1.08, 0.82, 4.46]], [0.026, 0.026, 0.026], 8, chrome, true);
        // Chrome grille surround + yellow Sri Lankan plate
        pb.tube([[-0.56, 0.8, 4.29], [-0.56, 1.24, 4.29], [0.56, 1.24, 4.29], [0.56, 0.8, 4.29], [-0.56, 0.8, 4.29]], Array(5).fill(0.02), 8, chrome, false);
        pb.box(0, 0.52, 4.475, 0.46, 0.13, 0.012, 0xf5d020);
        pb.box(0, 0.52, 4.483, 0.34, 0.03, 0.006, 0x222428);

        // Long double-arm wing mirrors
        for (const s of [-1, 1]) {
            pb.tube([[s * 1.14, 2.42, 4.08], [s * 1.42, 2.42, 4.22], [s * 1.44, 1.88, 4.22], [s * 1.15, 1.88, 4.08]], [0.016, 0.016, 0.016, 0.016], 6, chrome, true);
            pb.box(s * 1.44, 2.15, 4.22, 0.09, 0.36, 0.18, darkMetal);
            pb.box(s * 1.44, 2.15, 4.128, 0.07, 0.3, 0.012, 0xd4dde3);
        }

        // Roof marker lights + luggage rack with luggage on express coaches
        for (let k = 0; k < 5; k++) pb.sphere(-0.56 + k * 0.28, 2.88, 4.12, 0.042, 0.04, 0.042, 0xf59a18, null, 8, 6);
        if (opts.rack) {
            const rx = 1.02, z0 = -3.6, z1 = 3.3, ry = 2.97;
            // Crossbars resting on roof arch
            for (const z of [-3.4, -2.1, -0.8, 0.5, 1.8, 3.1]) pb.tube([[-1.02, 2.85, z], [0, 2.89, z], [1.02, 2.85, z]], [0.024, 0.024, 0.024], 6, chrome, true);
            const railPts = [[-rx, ry, z1], [rx, ry, z1], [rx, ry, z0], [-rx, ry, z0], [-rx, ry, z1]];
            pb.tube(railPts, Array(5).fill(0.026), 8, chrome, false);
            const midRail = railPts.map(p => [p[0], ry - 0.15, p[2]]);
            pb.tube(midRail, Array(5).fill(0.018), 6, chrome, false);
            for (const s of [-1, 1]) {
                for (const z of [z0 + 0.1, -1.8, 0, 1.8, z1 - 0.1]) pb.tube([[s * rx, 2.75, z], [s * rx, ry, z]], [0.02, 0.02], 6, chrome, true);
            }
            // Luggage bundles and strapped bags sitting directly on crossbars
            const bags = [[0x7c4b2c, -0.48, -2.5, 0.82, 0.42, 1.25], [0x2c5c8f, 0.42, -2.3, 0.78, 0.4, 1.05], [0x667c34, -0.26, -0.95, 1.05, 0.45, 1.15], [0xc8bca0, 0.36, 0.65, 0.74, 0.4, 1.35], [0x9c3b30, -0.22, 2.05, 0.92, 0.36, 1.05]];
            for (const [c, bx, bz, sx, sy, sz] of bags) {
                pb.sphere(bx, 2.91 + sy * 0.52, bz, sx * 0.56, sy * 0.56, sz * 0.52, c, null, 10, 7);
                pb.box(bx, 2.91 + sy * 0.52, bz, sx + 0.03, 0.035, 0.06, darkMetal);
                pb.tube([[bx - sx * 0.3, 2.91, bz], [bx - sx * 0.3, 2.91 + sy, bz]], [0.014, 0.014], 5, darkMetal, false);
                pb.tube([[bx + sx * 0.3, 2.91, bz], [bx + sx * 0.3, 2.91 + sy, bz]], [0.014, 0.014], 5, darkMetal, false);
            }
        } else {
            // Low roof hatch / AC pod on SLTB roof
            pb.box(0, 2.91, -0.4, 1.5, 0.14, 3.2, roofCol);
            pb.box(0, 2.99, 1.2, 1.1, 0.06, 0.7, 0x555b62);
        }

        // Rear window, engine door, tail light clusters, bumper and mudflaps
        pb.box(0, 1.98, -4.265, 1.78, 0.76, 0.03, glassDark);
        pb.box(0, 2.2, -4.285, 1.74, 0.2, 0.012, glassSky);
        pb.box(0, 2.38, -4.275, 1.86, 0.04, 0.03, chrome);
        for (let k = 0; k < 4; k++) pb.box(0, 0.88 + k * 0.08, -4.275, 0.9, 0.024, 0.02, darkMetal);
        for (const s of [-1, 1]) {
            pb.box(s * 0.92, 1.05, -4.275, 0.2, 0.36, 0.03, darkMetal);
            pb.box(s * 0.92, 1.17, -4.29, 0.15, 0.1, 0.02, 0xd92418);
            pb.box(s * 0.92, 1.05, -4.29, 0.15, 0.09, 0.02, 0xf59a18);
            pb.box(s * 0.92, 0.94, -4.29, 0.15, 0.08, 0.02, 0xe8eef2);
            pb.box(s * 0.98, 0.23, -3.02, 0.4, 0.26, 0.02, 0x191a1d);
        }
        pb.box(0, 0.78, -4.275, 0.44, 0.13, 0.015, 0xf5d020);
        pb.box(0, 0.52, -4.36, 2.38, 0.2, 0.14, chrome);
        return pb.build();
    }

    function carGeo(body, roofCol) {
        const pb = new PB();
        for (const sx of [-0.78, 0.78])
            for (const sz of [1.2, -1.2])
                wheel(pb, sx, 0.31, sz, 0.31, 0.2);
        pb.box(0, 0.58, 0, 1.72, 0.56, 3.9, body);
        pb.box(0, 0.88, 0.2, 1.74, 0.12, 3.2, body);
        pb.box(0, 1.1, -0.15, 1.5, 0.52, 2.2, 0x1e2c36);
        pb.box(0, 1.38, -0.22, 1.44, 0.08, 1.9, roofCol || body);
        for (const sx of [-0.72, 0.72])
            for (const sz of [0.82, -1.2])
                pb.box(sx, 1.1, sz, 0.1, 0.52, 0.14, body);
        pb.box(0, 1.1, 0.92, 1.36, 0.48, 0.04, 0x223540, 0, -0.45, 0);
        pb.box(0, 1.08, -1.24, 1.34, 0.46, 0.04, 0x1e2c36, 0, 0.4, 0);
        for (const s of [-1, 1]) {
            pb.box(s * 0.6, 0.72, 1.96, 0.3, 0.16, 0.05, 0xfff3c4);
            pb.box(s * 0.62, 0.74, -1.96, 0.28, 0.16, 0.05, 0xd92418);
        }
        pb.box(0, 0.45, 1.97, 1.6, 0.14, 0.06, 0x25272a);
        pb.box(0, 0.45, -1.97, 1.6, 0.14, 0.06, 0x25272a);
        return pb.build();
    }

    function vanGeo(body) {
        const pb = new PB();
        for (const sx of [-0.84, 0.84])
            for (const sz of [1.45, -1.45])
                wheel(pb, sx, 0.35, sz, 0.35, 0.22);
        pb.box(0, 1.06, 0, 1.86, 1.78, 4.7, body);
        pb.box(0, 1.46, -0.15, 1.89, 0.56, 3.5, 0x1f2e38);
        pb.box(0, 1.98, -0.05, 1.82, 0.06, 4.4, body);
        pb.box(0, 1.42, 2.36, 1.7, 0.62, 0.05, 0x223540, 0, -0.15, 0);
        pb.box(0, 2.04, 0.1, 0.9, 0.08, 1.2, 0xe8e6de);
        for (const s of [-1, 1]) {
            pb.box(s * 0.66, 0.86, 2.36, 0.32, 0.2, 0.05, 0xfff3c4);
            pb.box(s * 0.78, 0.9, -2.36, 0.16, 0.34, 0.05, 0xd92418);
        }
        pb.box(0, 0.46, 2.38, 1.86, 0.2, 0.08, 0x2a2c2f);
        pb.box(0, 0.46, -2.38, 1.86, 0.2, 0.08, 0x2a2c2f);
        return pb.build();
    }

    function lorryGeo(cabCol) {
        const pb = new PB();
        for (const sz of [2.3, -1.4, -2.5])
            for (const sx of [-1.05, 1.05])
                wheel(pb, sx, 0.45, sz, 0.45, 0.28);
        pb.box(0, 0.62, 0, 2.2, 0.24, 7.2, 0x25272b);
        pb.box(0, 1.45, 2.5, 2.2, 1.65, 1.75, cabCol);
        pb.box(0, 2.0, 3.39, 1.92, 0.66, 0.05, 0x223540);
        pb.box(0, 2.32, 2.5, 2.16, 0.14, 1.72, cabCol);
        pb.box(0, 1.95, -1.05, 2.3, 1.95, 5.2, 0xcfd3d6);
        pb.box(0, 2.96, -1.05, 2.34, 0.08, 5.25, 0x8f969c);
        for (const s of [-1, 1]) {
            pb.box(s * 0.78, 1.0, 3.39, 0.32, 0.2, 0.05, 0xfff3c4);
            pb.box(s * 1.16, 1.95, -1.05, 0.04, 0.3, 5.1, 0x4d79a8);
        }
        pb.box(0, 0.46, 3.42, 2.28, 0.2, 0.1, 0x33363a);
        return pb.build();
    }

    function makeHouseGeo(variant) {
        const walls = [0xf4efe2, 0xd6ece4, 0xf5e4b4, 0xdbe8f8][variant % 4], roofCol = [0xb84c28, 0xa63e22, 0xc2562e, 0x9e3d24][variant % 4];
        const pb = new PB(), W = 8.6, D = 7.2, H = 3.1, rise = 2.0, ang = Math.atan2(rise, W / 2 + 0.6), slabL = Math.hypot(W / 2 + 0.6, rise);
        pb.box(0, 0.18, 0, W + 0.8, 0.36, D + 0.8, 0x8f8b80);
        pb.box(0, H / 2 + 0.3, 0, W, H, D, walls);
        for (const s of [-1, 1]) {
            const cx = s * (W / 4 + 0.1), cy = H + 0.3 + rise / 2;
            pb.box(cx, cy, 0, slabL + 0.2, 0.16, D + 1.2, roofCol, 0, 0, s === 1 ? ang : -ang);
            for (const z of [-D / 2 + 0.4, D / 2 - 0.4]) {
                pb.box(s * (W / 2 + 1.2), H / 2 + 0.25, z, 0.22, H - 0.2, 0.22, 0xf7f4ec);
                pb.box(s * 0.7, H / 2 + 0.25, z, 0.18, H - 0.2, 0.18, 0xf7f4ec);
            }
            pb.box(s * (W / 2 + 1.6), H + 0.28, 0, 2.2, 0.14, D + 1.0, roofCol, 0, 0, s * 0.18);
        }
        pb.box(0, H + rise + 0.32, 0, 0.26, 0.22, D + 1.3, 0x8e341b);
        pb.tri([-W / 2, H + 0.3, D / 2 + 0.01], [0, H + rise + 0.3, D / 2 + 0.01], [W / 2, H + 0.3, D / 2 + 0.01], walls);
        pb.tri([-W / 2, H + 0.3, -D / 2 - 0.01], [0, H + rise + 0.3, -D / 2 - 0.01], [W / 2, H + 0.3, -D / 2 - 0.01], walls);
        pb.tri([W / 2, H + 0.3, D / 2 + 0.01], [0, H + rise + 0.3, D / 2 + 0.01], [-W / 2, H + 0.3, D / 2 + 0.01], walls);
        pb.tri([-W / 2, H + 0.3, -D / 2 - 0.01], [0, H + rise + 0.3, -D / 2 - 0.01], [W / 2, H + 0.3, -D / 2 - 0.01], walls);
        pb.box(0, 1.35, D / 2 + 0.03, 1.25, 2.1, 0.06, 0x3b2a1f);
        for (const s of [-1, 1]) {
            pb.box(s * 2.6, 1.75, D / 2 + 0.03, 1.45, 1.2, 0.06, 0x28343b);
            pb.box(s * 2.6, 1.75, D / 2 + 0.06, 1.62, 0.1, 0.05, 0xffffff);
            pb.box(s * (W / 2 + 0.03), 1.75, -1.5, 0.06, 1.2, 1.4, 0x28343b);
            pb.box(s * (W / 2 + 0.03), 1.75, 1.5, 0.06, 1.2, 1.4, 0x28343b);
        }
        if (variant % 2 === 1) {
            pb.box(0, 2.6, D / 2 + 1.4, 4.6, 0.65, 0.06, 0xe33b2e);
            pb.box(0, 2.6, D / 2 + 1.43, 3.6, 0.22, 0.05, 0xf7d13b);
        }
        return pb.build();
    }

    function makeChurchGeo() {
        const pb = new PB();
        pb.box(0, 5.5, -2, 11, 11, 20, 0xf6f3ea);
        pb.box(0, 0.5, -2, 12, 1, 21, 0xcfc9bc);
        for (const s of [-1, 1]) {
            pb.box(s * 3.1, 12.6, -2, 6.8, 0.35, 21.4, 0x343b42, 0, 0, s * 0.56);
            for (let k = 0; k < 4; k++)
                pb.box(s * 5.53, 6.5, -9 + k * 4.8, 0.1, 3.4, 1.3, 0x263038);
        }
        pb.tri([-5.5, 11, 8.02], [0, 14.8, 8.02], [5.5, 11, 8.02], 0xf6f3ea);
        pb.tri([-5.5, 11, -12.02], [0, 14.8, -12.02], [5.5, 11, -12.02], 0xf6f3ea);
        pb.box(0, 13, 10.5, 6.4, 26, 6.4, 0xf6f3ea);
        pb.box(0, 0.8, 13.72, 2.4, 3.6, 0.12, 0x3d2b1d);
        for (const y of [21, 25])
            for (const s of [-1, 1])
                pb.box(s * 3.23, y, 10.5, 0.1, 2.2, 1.2, 0x232c33);
        pb.box(0, 22, 13.73, 1.5, 1.5, 0.08, 0xf0c94a);
        pb.box(0, 22, 13.78, 1.05, 1.05, 0.06, 0x1c2429);
        pb.tube([[0, 26, 10.5], [0, 27.2, 10.5], [0, 29.2, 10.5], [0, 31.2, 10.5], [0, 33.2, 10.5]], [3.5, 4.0, 3.3, 1.5, 0.15], 18, 0x4c7c6b, false);
        pb.tube([[0, 33.1, 10.5], [0, 35.2, 10.5]], [0.1, 0.1], 6, 0xe3b939, false);
        pb.box(0, 34.7, 10.5, 1.3, 0.14, 0.14, 0xe3b939);
        return pb.build();
    }

    function makeStupaGeo() {
        const pb = new PB();
        pb.tube([[0, 0, 0], [0, 1.4, 0]], [8.4, 8.2], 24, 0xefeae0, false);
        pb.tube([[0, 1.4, 0], [0, 3.1, 0]], [7.4, 7.2], 24, 0xfaf8f2, false);
        const g = new C.Sc(1, 24, 12, 0, TAU, 0, PI * 0.5);
        pb.addGeo(g, pb.mat(0, 3.0, 0, 6.8, 6.4, 6.8), 0xffffff);
        pb.box(0, 9.6, 0, 2.5, 1.5, 2.5, 0xf5f2ea);
        pb.tube([[0, 10.3, 0], [0, 12.0, 0], [0, 13.8, 0], [0, 15.2, 0]], [1.25, 0.8, 0.38, 0.05], 12, 0xf6f3ea, false);
        pb.tube([[0, 10.3, 0], [0, 10.7, 0]], [1.5, 1.5], 12, 0xe5b943, false);
        return pb.build();
    }

    function makeBoatGeo(hullCol) {
        const pb = new PB();
        pb.sphere(0, 0.32, 0, 0.62, 0.42, 4.1, hullCol, null, 14, 8);
        pb.box(0, 0.62, 0, 1.15, 0.1, 7.6, 0xf2e7c9);
        pb.box(0, 0.45, 3.9, 0.16, 1.4, 0.9, hullCol, 0, -0.25, 0);
        pb.box(0, 0.45, -3.9, 0.16, 1.0, 0.7, hullCol, 0, 0.2, 0);
        pb.box(0, 0.68, 0.6, 0.95, 0.08, 4.6, 0x5b432b);
        for (const z of [1.6, -1.4]) {
            pb.box(1.45, 0.85, z, 3.2, 0.08, 0.1, 0x9b7b46);
        }
        pb.tube([[2.9, 0.22, -2.6], [2.9, 0.22, 0], [2.9, 0.22, 2.6]], [0.09, 0.2, 0.09], 8, 0x7e6339, false);
        pb.tube([[0, 0.7, 0.2], [0, 5.8, 0.2]], [0.06, 0.04], 6, 0x5e462b, false);
        pb.quad([0.02, 5.4, 0.2], [0.02, 2.6, 0.2], [0.02, 2.6, -2.3], [0.02, 5.4, -1.1], 0xf4efe4);
        return pb.build();
    }

    function makeStiltFisherGeo() {
        const pb = new PB();
        pb.tube([[0, -2.5, 0], [0, 2.3, 0]], [0.06, 0.05], 6, 0x5f4a30, false);
        pb.box(0, 1.7, 0.2, 0.12, 0.1, 1.4, 0x6b5538, 0, 0.12, 0);
        pb.box(0, 2.05, 0.55, 0.42, 0.58, 0.28, 0xe8e4d8);
        pb.sphere(0, 2.46, 0.58, 0.13, 0.14, 0.13, 0x6e4a2f);
        for (const s of [-1, 1]) {
            pb.box(s * 0.14, 1.62, 0.78, 0.14, 0.42, 0.14, 0x2e3b4a, 0, 0.7, 0);
            pb.box(s * 0.26, 2.08, 0.55, 0.11, 0.4, 0.11, 0xe8e4d8, 0, 0.6, s * 0.3);
        }
        return pb.build();
    }

    function makeRoadMarkings(stage) {
        const pb = new PB(), white = colArr(0xf2f0e6);
        const hwAt = (i) => Array.isArray(stage.hw) || ArrayBuffer.isView(stage.hw) ? stage.hw[clamp(Math.round(i), 0, stage.n - 1)] : 3.8;
        const posAt = (s, d) => {
            const i0 = clamp(Math.floor(s), 0, stage.n - 2), t = s - i0, x = lerp(stage.x[i0], stage.x[i0 + 1], t), z = lerp(stage.z[i0], stage.z[i0 + 1], t), tx = lerp(stage.tx[i0], stage.tx[i0 + 1], t), tz = lerp(stage.tz[i0], stage.tz[i0 + 1], t), tl = Math.hypot(tx, tz) || 1;
            const wx = x - (tz / tl) * d, wz = z + (tx / tl) * d, y = stage.H2(s, d, wx, wz) + 0.035;
            return [wx, y, wz];
        };
        const strip = (s0, s1, d0, d1) => {
            const a = posAt(s0, d0 - 0.08), b = posAt(s0, d0 + 0.08), c = posAt(s1, d1 + 0.08), d = posAt(s1, d1 - 0.08);
            pb.quad(a, d, c, b, white);
        };
        const s0 = Math.min(stage.startS, stage.finishS) + 14, s1 = Math.max(stage.startS, stage.finishS) - 16;
        for (let s = s0; s < s1; s += 11)
            strip(s, Math.min(s1, s + 3.8), 0, 0);
        for (let s = s0; s < s1 - 4; s += 4) {
            const hw = hwAt((s + s1) * 0.5);
            for (const side of [-1, 1]) {
                const d = side * (hw - 0.38);
                strip(s, s + 4.2, d, d);
            }
        }
        return pb.build();
    }

    function makeOceanMesh(stage) {
        const mat = stdMat({ color: 0xffffff, roughness: 0.2, metalness: 0.05 }, "oceanSL_g20", (sh) => {
            sh.uniforms.uOceanTime = C.Ge.uTime;
            sh.uniforms.uGfx20On = C.Ge.uBiomeGfxOn || (C.Ge.uBiomeGfxOn = { value: 1 });
            sh.vertexShader = sh.vertexShader
                .replace("#include <common>", `#include <common>
varying vec3 vOPos;`)
                .replace("#include <begin_vertex>", `#include <begin_vertex>
vOPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
            sh.fragmentShader = sh.fragmentShader
                .replace("#include <common>", `#include <common>
uniform float uOceanTime; uniform float uGfx20On; varying vec3 vOPos; vec3 oN; float oFoam; float oShallow;
float oBx(float z){ return 95.0*sin(z*0.0016) + 40.0*sin(z*0.0037 + 1.3); }
float oSx(float z){ return oBx(z) + 42.0 + 8.0*sin(z*0.0043 + 0.8); }`)
                .replace("#include <map_fragment>", `{
  float d = vOPos.x - oSx(vOPos.z);
  float t = uOceanTime;
  float w1 = cos(d*0.108 + (vOPos.z*0.021) - t*1.25) * 0.20;
  float w2 = cos(d*0.42 - vOPos.z*0.19 - t*2.1) * 0.075;
  float w3 = cos(d*0.95 + vOPos.z*0.63 - t*3.2) * 0.035;
  float w4 = cos(d*1.9 - vOPos.z*1.7 - t*4.4) * 0.018;
  float chop = (w2 + w3 + w4);
  oN = normalize(vec3(-(w1*0.9 + chop), 1.0, -(sin(d*0.08 + t)*0.03 + chop*0.65)));
  vec3 shallowC = pow(vec3(0.14, 0.74, 0.66), vec3(2.2));
  vec3 midC = pow(vec3(0.04, 0.46, 0.66), vec3(2.2));
  vec3 deepC = pow(vec3(0.02, 0.24, 0.48), vec3(2.2));
  oShallow = 1.0 - smoothstep(5.0, 95.0, d);
  vec3 wc = mix(shallowC, midC, smoothstep(-1.0, 42.0, d));
  wc = mix(wc, deepC, smoothstep(55.0, 700.0, d));
  float nz = sin(vOPos.x*1.9 + sin(vOPos.z*2.3))*sin(vOPos.z*2.1 + cos(vOPos.x*1.7));
  float brk = pow(0.5 + 0.5*sin(d*0.145 + t*1.45 + nz*0.35), 7.0) * smoothstep(85.0, 20.0, d) * smoothstep(-2.0, 4.0, d);
  float wash = smoothstep(7.0, 0.4, abs(d - sin(t*0.75)*2.6 - 1.2)) * (0.75 + 0.25*nz);
  oFoam = clamp(brk*0.92 + wash*0.95, 0.0, 1.0);
  diffuseColor.rgb = mix(wc, vec3(0.92, 0.96, 0.98), oFoam);
}`)
                .replace("#include <roughnessmap_fragment>", `float roughnessFactor = mix(0.13, 0.85, oFoam);`)
                .replace("#include <normal_fragment_maps>", `vec3 oNview = normalize((viewMatrix * vec4(oN, 0.0)).xyz); normal = oNview;`)
                .replace("#include <opaque_fragment>", `{
    if (uGfx20On > 0.5) {
        vec3 OV = normalize(uCam - vOPos);
        float t = uOceanTime, d = vOPos.x - oSx(vOPos.z);
        float s1 = sin(d * 0.072 - vOPos.z * 0.049 - t * 1.05);
        float s2 = cos(d * 0.135 + vOPos.z * 0.083 - t * 1.62);
        oN = normalize(oN + vec3(s1 * 0.17 + s2 * 0.09, 0.0, s2 * 0.12 - s1 * 0.07));
        float cap = pow(max(0.0, s1 * 0.55 + s2 * 0.45), 9.0) * smoothstep(35.0, 160.0, d) * 0.42;
        oFoam = clamp(max(oFoam, cap), 0.0, 1.0);
        vec3 nW = normalize(oN + vec3(cos(vOPos.x * 0.53 + t * 2.7) * 0.055, 0.0, sin(vOPos.z * 0.61 - t * 2.3) * 0.055));
        vec3 R = reflect(-OV, nW);
        vec3 sunH = normalize(vec3(uSunDir.x, max(uSunDir.y, 0.06), uSunDir.z));
        float rs = max(dot(normalize(vec3(R.x, max(R.y, 0.015), R.z)), sunH), 0.0);
        float glitter = pow(rs, 150.0) * 2.4 + pow(rs, 16.0) * 0.32;
        outgoingLight = mix(outgoingLight, outgoingLight + vec3(1.25, 0.62, 0.24) * glitter + vec3(1.1, 0.45, 0.14) * pow(rs, 5.0) * 0.20, 1.0);
        outgoingLight = mix(outgoingLight, vec3(0.92, 0.95, 0.98) * 0.85, oFoam * 0.28);
    }
}
#include <opaque_fragment>`);
        });
        const group = new C.qs();
        const geos = [];
        const xs = [-500, 1200, 3600, 18000], zs = [];
        for (let z = -22000; z < 22000; z += 2200)
            zs.push(z);
        for (let i = 0; i < xs.length - 1; i++)
            for (let j = 0; j < zs.length - 1; j++) {
                const x0 = xs[i], x1 = xs[i + 1], z0 = zs[j], z1 = zs[j + 1];
                const g = new C.Ci(), p = new Float32Array([x0, 0, z0, x0, 0, z1, x1, 0, z0, x1, 0, z0, x0, 0, z1, x1, 0, z1]), n = new Float32Array(18);
                for (let k = 0; k < 6; k++) { n[k * 3] = 0; n[k * 3 + 1] = 1; n[k * 3 + 2] = 0; }
                g.setAttribute("position", new C.qe(p, 3));
                g.setAttribute("normal", new C.qe(n, 3));
                g.computeBoundingSphere();
                const m = new C.Xe(g, mat);
                m.name = "indianOcean";
                m.receiveShadow = false;
                m.renderOrder = 1;
                group.add(m);
                geos.push(g);
            }
        return { group, mat, geos };
    }

    function pbLocalBox(pb, ox, oy, oz, yaw, lx, ly, lz, sx, sy, sz, col, pitch = 0, roll = 0) {
        const c = Math.cos(yaw), s = Math.sin(yaw), wx = ox + lx * c + lz * s, wz = oz - lx * s + lz * c;
        pb.box(wx, oy + ly, wz, sx, sy, sz, col, yaw, pitch, roll);
    }

    function makeBirdFlock(group, disposables, regGeo, regMat, centers, perFlock = 8) {
        const pb = new PB();
        pb.box(0, 0, 0.05, 0.14, 0.13, 0.68, 0x20242c);
        pb.tri([0, 0.03, 0.26], [-1.05, 0.1, -0.16], [0, 0.03, -0.3], 0x1b1f26);
        pb.tri([0, 0.03, 0.26], [0, 0.03, -0.3], [1.05, 0.1, -0.16], 0x1b1f26);
        const geo = regGeo(pb.build());
        const mat = regMat(stdMat({ vertexColors: true, roughness: 0.92, side: C.Mi }, "atmoBirds", (sh) => {
            sh.uniforms.uTime = C.Ge.uTime;
            sh.vertexShader = sh.vertexShader
                .replace("#include <common>", `#include <common>\nuniform float uTime;`)
                .replace("#include <begin_vertex>", `#include <begin_vertex>
{ float ph = instanceMatrix[3].x * 0.41 + instanceMatrix[3].z * 0.33;
  transformed.y += abs(transformed.x) * 0.6 * sin(uTime * 8.5 + ph); }`);
        }));
        const total = centers.length * perFlock;
        const im = new C.Zn(geo, mat, total);
        im.frustumCulled = false;
        im.castShadow = false;
        im.receiveShadow = false;
        im.instanceMatrix.setUsage(C.Si);
        group.add(im);
        disposables.push(im);
        const m4 = new C.Pe(), q = new C.vi(), e = new C.In(), p = new C._t(), sc = new C._t(1.35, 1.35, 1.35);
        let t = 0;
        function update(dt) {
            t += dt || 0;
            let idx = 0;
            for (let ci = 0; ci < centers.length; ci++) {
                const c = centers[ci];
                for (let k = 0; k < perFlock; k++) {
                    const ph = (k / perFlock) * TAU + ci * 1.9, a = t * 0.13 + ph;
                    const rr = c.r * (0.75 + 0.25 * Math.sin(k * 2.1 + t * 0.2));
                    p.set(c.x + Math.cos(a) * rr, c.y + Math.sin(t * 0.8 + ph) * 2.5 + (k % 3) * 2.4, c.z + Math.sin(a) * rr);
                    e.set(0, Math.atan2(-Math.sin(a), Math.cos(a)), 0, "YXZ");
                    q.setFromEuler(e);
                    m4.compose(p, q, sc);
                    im.setMatrixAt(idx++, m4);
                }
            }
            im.instanceMatrix.needsUpdate = true;
        }
        update(0);
        return { update, count: total };
    }

    function buildSnowVariety(x, world) {
        const { scene, stage } = x;
        const group = new C.qs();
        scene.add(group);
        const disposables = [];
        const regMat = (m) => (disposables.push(m), m);
        const regGeo = (g) => (disposables.push(g), g);
        const rng = C.va(778899);
        const dsM = (stage.length || 6000) / (stage.n || 3000);
        const startS = stage.startS || 60, finishS = stage.finishS || (stage.n - 200);
        const feats = Array.isArray(stage.feats) ? stage.feats : [];
        const nearFeat = (i, padM = 40) => feats.some((f) => (f.t === "water" || f.t === "jump") && Math.abs(f.i - i) * dsM < padM);
        const frameAt = (sIdx) => {
            const i0 = clamp(Math.floor(sIdx), 0, stage.n - 2), t = clamp(sIdx - i0, 0, 1);
            const cx = lerp(stage.x[i0], stage.x[i0 + 1], t), cz = lerp(stage.z[i0], stage.z[i0 + 1], t);
            let tx = lerp(stage.tx[i0], stage.tx[i0 + 1], t), tz = lerp(stage.tz[i0], stage.tz[i0 + 1], t);
            const tl = Math.hypot(tx, tz) || 1;
            tx /= tl; tz /= tl;
            return { cx, cz, tx, tz, lx: -tz, lz: tx };
        };
        const atOffset = (sIdx, d) => {
            const f = frameAt(sIdx);
            return { x: f.cx + f.lx * d, z: f.cz + f.lz * d, tx: f.tx, tz: f.tz };
        };
        const terr = (gx, gz) => { try { const h = stage.terr(gx, gz); return Number.isFinite(h) ? h : 0; } catch { return 0; } };

        const pb = new PB(), pbWin = new PB(), pbIce = new PB();
        const wallCols = [0x6e472b, 0x7d5332, 0x5b3a23, 0x855a36], roofCols = [0x3a2f2b, 0x463830, 0x33333a];

        // 1) Snow-covered chalets with warm glowing windows (visual only, no physics colliders)
        let houseCount = 0;
        for (let d = startS + 90, k = 0; d < finishS - 90; d += 135, k++) {
            const i = clamp(Math.round(d), 0, stage.n - 1);
            if (nearFeat(i, 55)) continue;
            const side = k % 2 === 0 ? 1 : -1, off = side * (stage.hw[i] + 24 + rng() * 20);
            const p = atOffset(d, off), yaw = Math.atan2(-p.x + atOffset(d, 0).x, -p.z + atOffset(d, 0).z) + (rng() - 0.5) * 0.4;
            const sc = 1.0 + rng() * 0.35, W = 6.8 * sc, D = 8.2 * sc, H = 3.9 * sc;
            let gy = Infinity;
            for (const [ox, oz] of [[-W, -D], [W, -D], [-W, D], [W, D], [0, 0]])
                gy = Math.min(gy, terr(p.x + ox, p.z + oz));
            const wCol = wallCols[k % wallCols.length], rCol = roofCols[k % roofCols.length];
            pbLocalBox(pb, p.x, gy, p.z, yaw, 0, 0.6, 0, W + 0.3, 1.4, D + 0.3, 0x7b7f7d);
            pbLocalBox(pb, p.x, gy, p.z, yaw, 0, 1.4 + H / 2, 0, W, H, D, wCol);
            pbLocalBox(pb, p.x, gy, p.z, yaw, 0, 1.4 + H * 0.58, D / 2 + 0.35, W * 0.9, 0.24, 0.8, 0x4a2f1b);
            const halfSpan = W / 2 + 0.55, rise = 2.9 * sc, slopeLen = Math.hypot(halfSpan, rise), ang = Math.atan2(rise, halfSpan);
            for (const sx of [-1, 1]) {
                pbLocalBox(pb, p.x, gy, p.z, yaw, sx * halfSpan / 2, 1.4 + H + rise / 2, 0, slopeLen, 0.3 * sc, D + 0.9, rCol, 0, -sx * ang);
                pbLocalBox(pb, p.x, gy, p.z, yaw, sx * halfSpan / 2, 1.4 + H + rise / 2 + 0.24 * sc, 0, slopeLen * 0.99, 0.42 * sc, D + 1.0, 0xf4f8fc, 0, -sx * ang);
            }
            pbLocalBox(pb, p.x, gy, p.z, yaw, W * 0.24, 1.4 + H + rise + 0.6, -D * 0.2, 0.85, 1.8, 0.85, 0x686b6e);
            pbLocalBox(pb, p.x, gy, p.z, yaw, W * 0.24, 1.4 + H + rise + 1.55, -D * 0.2, 1.0, 0.2, 1.0, 0xf4f8fc);
            // Glowing warm windows on front/back + door
            for (const zs of [-1, 1]) {
                for (const lx of [-W * 0.3, 0, W * 0.3]) {
                    if (zs === 1 && lx === 0) continue;
                    pbLocalBox(pbWin, p.x, gy, p.z, yaw, lx, 1.4 + 2.2 * sc, zs * (D / 2 + 0.05), 1.15 * sc, 1.1 * sc, 0.08, 0xffd27a);
                }
            }
            pbLocalBox(pb, p.x, gy, p.z, yaw, 0, 1.4 + 1.1, D / 2 + 0.04, 1.1, 2.1, 0.12, 0x3d2615);
            houseCount++;
        }

        // 2) Red-white roadside piste poles (visual-only rhythm cues for strong speed feel)
        let poleCount = 0;
        for (let d = startS + 10; d < finishS - 10; d += 22) {
            const i = clamp(Math.round(d), 0, stage.n - 1);
            for (const side of [-1, 1]) {
                const p = atOffset(d, side * (stage.hw[i] + 1.7)), y = terr(p.x, p.z);
                for (let b = 0; b < 4; b++)
                    pb.tube([[p.x, y + b * 0.68, p.z], [p.x, y + (b + 1) * 0.68 + 0.02, p.z]], [0.085, 0.078], 6, b % 2 === 0 ? 0xd62822 : 0xf7f7f2, b === 3);
                poleCount++;
            }
        }

        // 3) Snowmen families near the verge (fun winter details in Classic and Kids)
        let snowmanCount = 0;
        for (let k = 0; k < 150 && snowmanCount < 180; k++) {
            const d = lerp(startS + 60, finishS - 60, rng()), i = clamp(Math.round(d), 0, stage.n - 1);
            if (nearFeat(i, 30)) continue;
            const side = rng() < 0.5 ? -1 : 1, p = atOffset(d, side * (stage.hw[i] + 9 + rng() * 18));
            const fam = rng() < 0.45 ? 2 : 1;
            for (let m = 0; m < fam; m++) {
                const sx = p.x + m * 1.6, sz = p.z + (m % 2) * 1.2, sy = terr(sx, sz) - 0.12, sc = m === 0 ? 1 : 0.72;
                pb.sphere(sx, sy + 0.55 * sc, sz, 0.62 * sc, 0.58 * sc, 0.62 * sc, 0xf6fbff, null, 10, 7);
                pb.sphere(sx, sy + 1.38 * sc, sz, 0.4 * sc, 0.4 * sc, 0.4 * sc, 0xffffff, null, 10, 7);
                pb.box(sx, sy + 1.35 * sc, sz + 0.48 * sc, 0.12 * sc, 0.12 * sc, 0.35 * sc, 0xf07818);
                pb.tube([[sx, sy + 1.68 * sc, sz], [sx, sy + 2.02 * sc, sz]], [0.26 * sc, 0.23 * sc], 8, 0x20252c, true);
                pb.box(sx, sy + 1.08 * sc, sz, 0.84 * sc, 0.16 * sc, 0.84 * sc, 0xd82924);
                snowmanCount++;
            }
        }

        // 4) Glossy ice crystal clusters along the verge
        let iceCount = 0;
        for (let k = 0; k < 130; k++) {
            const d = lerp(startS + 40, finishS - 40, (k + rng() * 0.6) / 130), i = clamp(Math.round(d), 0, stage.n - 1);
            if (nearFeat(i, 25)) continue;
            const side = rng() < 0.5 ? -1 : 1, p = atOffset(d, side * (stage.hw[i] + 7 + rng() * 14));
            const nSp = 3 + Math.floor(rng() * 3);
            for (let s = 0; s < nSp; s++) {
                const a = rng() * TAU, rr = rng() * 1.8, bx = p.x + Math.cos(a) * rr, bz = p.z + Math.sin(a) * rr, by = terr(bx, bz) - 0.3;
                const h = 1.8 + rng() * 3.4, rad = 0.45 + rng() * 0.5;
                pbIce.tube([[bx, by, bz], [bx + (rng() - 0.5) * 0.5, by + h * 0.55, bz + (rng() - 0.5) * 0.5], [bx + (rng() - 0.5) * 0.8, by + h, bz + (rng() - 0.5) * 0.8]], [rad, rad * 0.65, 0.05], 6, s % 2 ? 0x9fdcf2 : 0xcdf1ff, true);
                iceCount++;
            }
        }

        const solidMat = regMat(stdMat({ vertexColors: true, roughness: 0.85 }, "snowVarietySolid"));
        const winMat = regMat(stdMat({ vertexColors: true, color: 0xffd27a, emissive: 0xff9d2e, emissiveIntensity: 1.15, roughness: 0.4 }, "snowVarietyWin"));
        const iceMat = regMat(stdMat({ vertexColors: true, roughness: 0.14, metalness: 0.15 }, "snowVarietyIce"));
        for (const [b, m] of [[pb, solidMat], [pbWin, winMat], [pbIce, iceMat]]) {
            const g = regGeo(b.build()), mesh = new C.Xe(g, m);
            mesh.castShadow = m !== winMat;
            mesh.receiveShadow = true;
            group.add(mesh);
        }

        const bc = atOffset(startS + (finishS - startS) * 0.3, 0);
        const birds = makeBirdFlock(group, disposables, regGeo, regMat, [
            { x: bc.x, y: terr(bc.x, bc.z) + 75, z: bc.z, r: 55 },
        ], 9);
        window.__wrSnowVariety = { course: "snow", houseCount, poleCount, snowmanCount, iceCount, birdCount: birds.count, visualOnly: true };
        const groundH = (gx, gz) => { try { const g = stage.ground(gx, gz, { h: 0, nx: 0, ny: 0, nz: 0, surf: 0, s: 0, d: 0 }); return g && Number.isFinite(g.h) ? g.h : terr(gx, gz); } catch { return terr(gx, gz); } };
        const sarvaz = createSarvazExtras({ C, PB, stdMat, parentGroup: group, disposables, regMat, regGeo, stage, atOffset, frameAt, terr: groundH, scene });
        window.__wrSarvazGfx = { setEnabled: (v) => sarvaz.setEnabled(v), isEnabled: () => sarvaz.isEnabled(), stats: () => sarvaz.stats() };
        window.__wrBiomeGfx = { course: 'snow', setEnabled: (v) => sarvaz.setEnabled(v), isEnabled: () => sarvaz.isEnabled(), stats: () => sarvaz.stats() };
        return {
            update(dt, cam) {
                birds.update(dt || 0);
                sarvaz.update(dt || 0, cam);
            },
            dispose() {
                window.__wrSnowVariety = null;
                if (window.__wrBiomeGfx && window.__wrBiomeGfx.course === "snow") window.__wrBiomeGfx = null;
                window.__wrSarvazGfx = null;
                group.removeFromParent();
                for (const d of disposables) d.dispose && d.dispose();
            },
            debug() { return Object.assign({}, window.__wrSnowVariety || {}, { sarvaz: sarvaz.stats() }); },
        };
    }

    function buildForestVariety(x, world) {
        const { scene, stage } = x;
        const group = new C.qs();
        scene.add(group);
        const disposables = [];
        const regMat = (m) => (disposables.push(m), m);
        const regGeo = (g) => (disposables.push(g), g);
        const regTex = (t) => (disposables.push(t), t);
        const rng = C.va(90210);
        const gScratch = { h: 0, nx: 0, ny: 0, nz: 0, surf: 0, s: 0, d: 0 };
        const groundAt = (gx, gz) => {
            try { const g = stage.ground(gx, gz, gScratch); return g && Number.isFinite(g.h) ? g.h : 0; }
            catch { return 0; }
        };
        const dsM = (stage.length || 9000) / (stage.n || 4500);
        const startS = stage.startS || 60, finishS = stage.finishS || (stage.n - 200);
        const feats = Array.isArray(stage.feats) ? stage.feats : [];
        const kArr = stage.k || null;

        const frameAt = (sIdx) => {
            const i0 = clamp(Math.floor(sIdx), 0, stage.n - 2), t = clamp(sIdx - i0, 0, 1);
            const cx = lerp(stage.x[i0], stage.x[i0 + 1], t), cz = lerp(stage.z[i0], stage.z[i0 + 1], t);
            let tx = lerp(stage.tx[i0], stage.tx[i0 + 1], t), tz = lerp(stage.tz[i0], stage.tz[i0 + 1], t);
            const tl = Math.hypot(tx, tz) || 1;
            tx /= tl; tz /= tl;
            return { cx, cz, tx, tz, lx: -tz, lz: tx };
        };
        const atOffset = (sIdx, d) => {
            const f = frameAt(sIdx);
            return { x: f.cx + f.lx * d, z: f.cz + f.lz * d, cx: f.cx, cz: f.cz, tx: f.tx, tz: f.tz, lx: f.lx, lz: f.lz };
        };
        const localXZ = (ox, oz, yaw, lx, lz) => {
            const c = Math.cos(yaw), s = Math.sin(yaw);
            return [ox + lx * c + lz * s, oz - lx * s + lz * c];
        };
        const localBox = (pb, ox, oy, oz, yaw, lx, ly, lz, sx, sy, sz, col, pitch = 0, roll = 0) => {
            const [wx, wz] = localXZ(ox, oz, yaw, lx, lz);
            pb.box(wx, oy + ly, wz, sx, sy, sz, col, yaw, pitch, roll);
        };
        const addStaticPB = (pb, mat, cast = true) => {
            const g = regGeo(pb.build()), m = new C.Xe(g, mat);
            m.castShadow = cast;
            m.receiveShadow = true;
            group.add(m);
            return m;
        };
        const solidMat = regMat(stdMat({ vertexColors: true, roughness: 0.84, metalness: 0.0 }, "forestLandmarksSolid"));
        const meadowMat = regMat(stdMat({ vertexColors: true, roughness: 0.92, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, "forestMeadowMat"));

        const used = [];
        const overlapsUsed = (i, pad) => used.some(([u, r]) => Math.abs(i - u) < pad + r);
        const featNear = (i, padMeters) => feats.some((f) => (f.t === "water" || f.t === "jump" || f.t === "asphalt") && Math.abs(f.i - i) * dsM < padMeters);

        function makeNordicHouse(pb, hx, hz, yaw, sc, wallCol, roofCol) {
            const W = 7.2 * sc, D = 8.4 * sc, H = 4.4 * sc, rise = 2.5 * sc;
            const corners = [[-W / 2, -D / 2], [W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2]].map(([lx, lz]) => localXZ(hx, hz, yaw, lx, lz));
            const gy = Math.min(...corners.map(([gx, gz]) => groundAt(gx, gz))) - 0.35;
            const baseH = 1.5 * sc;
            localBox(pb, hx, gy, hz, yaw, 0, baseH / 2, 0, W + 0.15, baseH, D + 0.15, 0x64665f);
            localBox(pb, hx, gy, hz, yaw, 0, baseH + H / 2, 0, W, H, D, wallCol);
            for (const sx of [-1, 1])
                for (const sz of [-1, 1])
                    localBox(pb, hx, gy, hz, yaw, sx * (W / 2 - 0.06), baseH + H / 2, sz * (D / 2 + 0.02), 0.24, H, 0.08, 0xf4f3ec);
            const halfSpan = W / 2 + 0.45 * sc, slopeLen = Math.hypot(halfSpan, rise), ang = Math.atan2(rise, halfSpan);
            localBox(pb, hx, gy, hz, yaw, -halfSpan / 2, baseH + H + rise / 2, 0, slopeLen, 0.28 * sc, D + 0.9 * sc, roofCol, 0, ang);
            localBox(pb, hx, gy, hz, yaw, halfSpan / 2, baseH + H + rise / 2, 0, slopeLen, 0.28 * sc, D + 0.9 * sc, roofCol, 0, -ang);
            localBox(pb, hx, gy, hz, yaw, 0, baseH + H + rise, 0, 0.38 * sc, 0.32 * sc, D + 0.95 * sc, roofCol);
            for (let g = 0; g < 4; g++) {
                const gw = W * (1 - (g + 0.5) / 4), gh = rise / 4;
                localBox(pb, hx, gy, hz, yaw, 0, baseH + H + gh * (g + 0.5), 0, gw, gh + 0.02, D - 0.04, wallCol);
            }
            localBox(pb, hx, gy, hz, yaw, 0, baseH + 1.15 * sc, D / 2 + 0.05, 1.35 * sc, 2.3 * sc, 0.12, 0xf2efe6);
            localBox(pb, hx, gy, hz, yaw, 0, baseH + 1.15 * sc, D / 2 + 0.1, 1.08 * sc, 2.15 * sc, 0.1, 0x7a2c24);
            for (const wx of [-W * 0.31, W * 0.31]) {
                for (const wzSign of [1, -1]) {
                    localBox(pb, hx, gy, hz, yaw, wx, baseH + 2.3 * sc, wzSign * (D / 2 + 0.04), 1.5 * sc, 1.5 * sc, 0.12, 0xf6f5ef);
                    localBox(pb, hx, gy, hz, yaw, wx, baseH + 2.3 * sc, wzSign * (D / 2 + 0.09), 1.18 * sc, 1.18 * sc, 0.1, 0x2b4656);
                }
            }
            for (const sx of [-1, 1]) {
                localBox(pb, hx, gy, hz, yaw, sx * (W / 2 + 0.04), baseH + 2.3 * sc, 0, 0.12, 1.4 * sc, 1.6 * sc, 0xf6f5ef);
                localBox(pb, hx, gy, hz, yaw, sx * (W / 2 + 0.09), baseH + 2.3 * sc, 0, 0.1, 1.12 * sc, 1.3 * sc, 0x2b4656);
            }
            localBox(pb, hx, gy, hz, yaw, W * 0.22, baseH + H + rise * 0.72, -D * 0.22, 0.9 * sc, 2.1 * sc, 0.9 * sc, 0x7d7f7a);
        }

        function makeBarn(pb, hx, hz, yaw, sc) {
            makeNordicHouse(pb, hx, hz, yaw, sc * 1.3, 0x9c2b22, 0x33383c);
            const corners = [[-4.5, -5], [4.5, -5], [-4.5, 5], [4.5, 5]].map(([lx, lz]) => localXZ(hx, hz, yaw, lx * sc, lz * sc));
            const gy = Math.min(...corners.map(([gx, gz]) => groundAt(gx, gz)));
            localBox(pb, hx, gy, hz, yaw, 0, 2.1 * sc, 5.5 * sc * 1.3, 3.1 * sc, 3.4 * sc, 0.14, 0xe8e2d4);
            localBox(pb, hx, gy, hz, yaw, 0, 2.1 * sc, 5.5 * sc * 1.3 + 0.06, 2.8 * sc, 3.1 * sc, 0.12, 0x6e1f18);
        }

        function makeCowInto(pb, hx, hz, yaw, colBody) {
            const gy = groundAt(hx, hz);
            localBox(pb, hx, gy, hz, yaw, 0, 1.15, 0, 0.95, 1.05, 1.95, colBody);
            localBox(pb, hx, gy, hz, yaw, 0.12, 1.3, 0.35, 0.72, 0.8, 0.85, 0xf2efe4);
            localBox(pb, hx, gy, hz, yaw, -0.14, 1.25, -0.45, 0.7, 0.85, 0.65, 0xf2efe4);
            localBox(pb, hx, gy, hz, yaw, 0, 1.42, 1.16, 0.66, 0.68, 0.58, colBody);
            localBox(pb, hx, gy, hz, yaw, 0, 1.25, 1.46, 0.5, 0.38, 0.22, 0xe6b5a8);
            for (const lx of [-0.32, 0.32])
                for (const lz of [-0.68, 0.68]) {
                    localBox(pb, hx, gy, hz, yaw, lx, 0.4, lz, 0.18, 0.8, 0.2, colBody);
                    localBox(pb, hx, gy, hz, yaw, lx, 0.06, lz, 0.19, 0.14, 0.21, 0x2a2622);
                }
            for (const sx of [-1, 1]) {
                localBox(pb, hx, gy, hz, yaw, sx * 0.42, 1.68, 1.18, 0.26, 0.12, 0.12, colBody);
                localBox(pb, hx, gy, hz, yaw, sx * 0.3, 1.82, 1.2, 0.12, 0.28, 0.12, 0xe8dfbe, 0, -sx * 0.35);
            }
        }

        // ---------------- 1. Village stretch ----------------
        let houseCount = 0, villageS = -1;
        const vStartMin = startS + Math.round(350 / dsM), vEndMax = finishS - Math.round(380 / dsM);
        const winMeters = 300, winSamples = Math.round(winMeters / dsM);
        let bestV = null, bestVScore = Infinity;
        for (let i = vStartMin; i < vEndMax; i += Math.max(15, Math.round(25 / dsM))) {
            if (featNear(i + winSamples / 2, winMeters * 0.6)) continue;
            let curv = 0, n = 0;
            if (kArr) for (let j = i; j < i + winSamples; j += 5) { curv += Math.abs(kArr[j] || 0); n++; }
            curv = n ? curv / n : 0;
            const score = curv * 1000 + rng() * 0.35;
            if (score < bestVScore) { bestVScore = score; bestV = i; }
        }
        if (bestV !== null) {
            villageS = bestV;
            used.push([bestV + winSamples / 2, winSamples * 0.75]);
            const vpb = new PB(), fpb = new PB();
            const wallCols = [0xa82e26, 0xd99b26, 0xe8e2d0, 0xa82e26, 0xf1f0e8, 0x9e3b2b];
            const roofCols = [0x33383c, 0x5c2823, 0x3c4145];
            for (const side of [-1, 1]) {
                for (let k = 0; k < 8; k++) {
                    const dM = 16 + k * (winMeters - 28) / 7 + (rng() - 0.5) * 5;
                    const sIdx = bestV + dM / dsM + (side > 0 ? winSamples * 0.08 : 0);
                    const d = side * (14.5 + rng() * 5.5);
                    const p = atOffset(sIdx, d);
                    const yaw = Math.atan2(p.cx - p.x, p.cz - p.z) + (rng() - 0.5) * 0.14;
                    const gy = groundAt(p.x, p.z), gyRoad = groundAt(p.cx, p.cz);
                    if (Math.abs(gy - gyRoad) > 4.5) continue;
                    makeNordicHouse(vpb, p.x, p.z, yaw, 0.92 + rng() * 0.2, wallCols[(k + (side > 0 ? 3 : 0)) % wallCols.length], roofCols[(k + (side > 0 ? 1 : 0)) % roofCols.length]);
                    houseCount++;
                }
                const fenceD = side * 8.9;
                let prev = null;
                for (let dM = 4; dM < winMeters - 4; dM += 3.2) {
                    const sIdx = bestV + dM / dsM, q = atOffset(sIdx, fenceD), gy = groundAt(q.x, q.z);
                    fpb.box(q.x, gy + 0.62, q.z, 0.15, 1.24, 0.15, 0x8b6b45);
                    if (prev && Math.abs(gy - prev.gy) < 1.2) {
                        const mx = (q.x + prev.x) / 2, mz = (q.z + prev.z) / 2, horiz = Math.hypot(q.x - prev.x, q.z - prev.z), len = horiz + 0.08;
                        const fyaw = Math.atan2(q.x - prev.x, q.z - prev.z), pitch = -Math.atan2(gy - prev.gy, horiz || 1);
                        fpb.box(mx, (gy + prev.gy) / 2 + 0.98, mz, 0.1, 0.12, len, 0x9c7a4f, fyaw, pitch);
                        fpb.box(mx, (gy + prev.gy) / 2 + 0.55, mz, 0.1, 0.12, len, 0x9c7a4f, fyaw, pitch);
                    }
                    prev = { x: q.x, z: q.z, gy };
                }
            }
            addStaticPB(vpb, solidMat, true);
            addStaticPB(fpb, solidMat, false);
        }

        // ---------------- 2. Two waterfalls on rising slopes ----------------
        // Scrolling streak texture via DataTexture (no shader changes needed)
        const tw = 64, th = 128, texData = new Uint8Array(tw * th * 4);
        for (let y = 0; y < th; y++) {
            for (let x = 0; x < tw; x++) {
                const s1 = Math.sin(x * 0.7) * 0.5 + Math.sin(x * 1.9 + y * 0.11) * 0.3 + Math.sin(x * 3.7 - y * 0.23) * 0.2;
                const streak = clamp(0.62 + 0.32 * s1 + (rng() - 0.5) * 0.25, 0, 1);
                const edge = clamp(Math.min(x, tw - 1 - x) / 8, 0, 1);
                const idx = (y * tw + x) * 4;
                texData[idx] = Math.round(236 + streak * 19);
                texData[idx + 1] = Math.round(246 + streak * 9);
                texData[idx + 2] = 255;
                texData[idx + 3] = Math.round((195 + streak * 60) * edge);
            }
        }
        const wtex = regTex(new C.Jo(texData, tw, th));
        wtex.format = C.Ni;
        wtex.type = C.Sn;
        wtex.colorSpace = C.Ri;
        wtex.wrapS = wtex.wrapT = C.gn;
        wtex.magFilter = C.fi;
        wtex.minFilter = C.Pi;
        wtex.generateMipmaps = true;
        wtex.needsUpdate = true;
        const fallMat = regMat(stdMat({ map: wtex, transparent: true, opacity: 0.97, side: C.Mi, roughness: 0.35, metalness: 0.0, emissive: 0x4a6e7c, emissiveIntensity: 0.42 }, "forestFallWaterMat"));
        const poolMat = regMat(stdMat({ color: 0x2b8b9c, roughness: 0.16, metalness: 0.06 }, "forestFallPoolMat"));
        const foamMat = regMat(stdMat({ color: 0xeefbff, roughness: 0.6, metalness: 0.0 }, "forestFallFoamMat"));
        const mistMat = regMat(stdMat({ color: 0xf4fcff, transparent: true, opacity: 0.13, roughness: 1, depthWrite: false }, "forestFallMistMat"));
        const mistGeo = regGeo(new C.Sc(1, 10, 8));

        const waterfalls = [];
        const wfCandidates = [];
        const countTreesNear = (gx, gz, rad) => {
            let n = 0;
            try {
                stage.solids(gx, gz, rad, (s) => {
                    const ddx = (s.x || 0) - gx, ddz = (s.z || 0) - gz;
                    if (ddx * ddx + ddz * ddz <= rad * rad && !s.down) n++;
                });
            } catch {}
            return n;
        };
        for (let i = startS + Math.round(260 / dsM); i < finishS - Math.round(260 / dsM); i += 30) {
            if (overlapsUsed(i, Math.round(55 / dsM)) || featNear(i, 40)) continue;
            for (const side of [-1, 1]) {
                const pIn = atOffset(i, side * 12), pMid = atOffset(i, side * 23), pUp = atOffset(i, side * 48);
                const hMid = groundAt(pMid.x, pMid.z), hUp = groundAt(pUp.x, pUp.z);
                const rise = hUp - hMid, visibleRise = hMid - groundAt(pIn.cx, pIn.cz);
                let corridorTrees = 0;
                for (const dd of [side * 8, side * 13, side * 18]) {
                    const q = atOffset(i, dd);
                    corridorTrees += countTreesNear(q.x, q.z, 6.5);
                }
                const baseTrees = countTreesNear(pMid.x, pMid.z, 20);
                const score = rise * 1.1 + visibleRise - 4.5 * corridorTrees - 1.6 * baseTrees + rng() * 2;
                wfCandidates.push({ i, side, score, trees: corridorTrees + baseTrees });
            }
        }
        wfCandidates.sort((a, b) => b.score - a.score);
        const chosenWf = [];
        for (const c of wfCandidates) {
            if (chosenWf.some((o) => Math.abs(o.i - c.i) < Math.round(420 / dsM))) continue;
            chosenWf.push(c);
            used.push([c.i, Math.round(55 / dsM)]);
            if (chosenWf.length >= 2) break;
        }

        for (const cw of chosenWf) {
            const p = atOffset(cw.i, cw.side * 23);
            const wx = p.x, wz = p.z;
            const yaw = Math.atan2(p.cx - wx, p.cz - wz);
            const footYs = [[-12, -6], [12, -6], [-12, 8], [12, 8], [0, 0]].map(([lx, lz]) => {
                const [gx, gz] = localXZ(wx, wz, yaw, lx, lz);
                return groundAt(gx, gz);
            });
            const baseY = Math.min(...footYs) - 0.5;
            const cliffH = 29 + rng() * 6;
            const rpb = new PB();
            const rockCols = [0x4b514d, 0x5a615b, 0x656b63, 0x434945, 0x596452];
            const putBoulder = (lx, ly, lz, rx, ry, rz, col) => {
                const [bx, bz] = localXZ(wx, wz, yaw, lx, lz);
                const m = new C.vi().setFromEuler(new C.In().set(0, yaw + (rng() - 0.5) * 0.9, (rng() - 0.5) * 0.45, "YXZ"));
                rpb.addGeo(new C.Sc(1, 7, 5), new C.Pe().compose(new C._t(bx, ly, bz), m, new C._t(rx, ry, rz)), col);
            };
            // Natural rock massif: broad base, irregular shoulders left/right of cascade, darker wet gully behind water
            for (let row = 0; row < 8; row++) {
                const hFrac = row / 7, yLevel = baseY + hFrac * cliffH;
                const halfW = 13.5 - hFrac * 4.2;
                for (const sideRock of [-1, 1]) {
                    for (let layer = 0; layer < 2; layer++) {
                        const lx = sideRock * (3.4 + (halfW - 3.4) * (0.25 + 0.55 * layer)) + (rng() - 0.5) * 1.4;
                        const ly = yLevel + (rng() - 0.5) * 1.8;
                        const lz = -1.2 - layer * 3.2 - hFrac * 3.5 + (rng() - 0.5) * 1.2;
                        putBoulder(lx, ly, lz, 3.4 + rng() * 2.0, 2.8 + rng() * 1.5, 3.0 + rng() * 1.8, rockCols[(row + layer + (sideRock > 0 ? 2 : 0)) % rockCols.length]);
                    }
                }
                // Dark wet rock backing directly behind water so cascade contrasts and never shows through gaps
                localBox(rpb, wx, baseY, wz, yaw, (rng() - 0.5) * 0.6, hFrac * cliffH, -2.2 - hFrac * 2.5, 8.2 - hFrac * 1.2, cliffH / 7 + 1.6, 3.4, 0x2d3431, -0.04);
            }
            // Summit boulders framing the lip of the waterfall (irregular, natural skyline)
            for (let t = -2; t <= 2; t++) {
                putBoulder(t * 2.6 + (rng() - 0.5), baseY + cliffH + 0.6 + (rng() - 0.4) * 1.8, -4.5 - rng() * 2, 2.4 + rng(), 2.0 + rng() * 0.8, 2.5 + rng());
            }
            // Mossy boulders scattered at base and around plunge pool
            for (let b = 0; b < 16; b++) {
                const ang = (b / 16) * TAU + rng() * 0.3, rad = 7 + rng() * 9;
                const lx = Math.cos(ang) * rad, lz = 3.5 + Math.abs(Math.sin(ang)) * rad * 0.8 + (rng() - 0.5) * 2;
                if (Math.abs(lx) < 4.2 && lz < 6) continue;
                const [bx, bz] = localXZ(wx, wz, yaw, lx, lz), gy = groundAt(bx, bz), sz = 1.4 + rng() * 2.1;
                putBoulder(lx, gy + sz * 0.3, lz, sz * 1.2, sz * 0.85, sz, b % 4 === 0 ? 0x4d673b : rockCols[b % rockCols.length]);
            }
            addStaticPB(rpb, solidMat, true);

            // Main cascade hugs the rock face + secondary thinner side ribbon slightly faster
            const mainH = cliffH - 0.6;
            const wgeo = regGeo(new C.Vr(6.2, mainH, 0.4));
            const wmesh = new C.Xe(wgeo, fallMat);
            const [tcx, tcz] = localXZ(wx, wz, yaw, 0, -0.15);
            wmesh.position.set(tcx, baseY + mainH / 2 - 0.3, tcz);
            wmesh.rotation.set(-0.08, yaw, 0, "YXZ");
            wmesh.castShadow = false;
            wmesh.receiveShadow = true;
            group.add(wmesh);

            const wgeo2 = regGeo(new C.Vr(3.1, mainH * 0.88, 0.35));
            const wmesh2 = new C.Xe(wgeo2, fallMat);
            const [tcx2, tcz2] = localXZ(wx, wz, yaw, 0.5, 0.18);
            wmesh2.position.set(tcx2, baseY + mainH * 0.44, tcz2);
            wmesh2.rotation.set(-0.08, yaw, 0.03, "YXZ");
            wmesh2.castShadow = false;
            group.add(wmesh2);

            // Plunge pool basin + bright foam patch at impact line
            const [px, pz] = localXZ(wx, wz, yaw, 0, 3.8);
            const poolY = groundAt(px, pz);
            const pgeo = regGeo(new C.Vr(13.5, 0.45, 9.5));
            const pm = new C.Xe(pgeo, poolMat);
            pm.position.set(px, poolY + 0.1, pz);
            pm.rotation.y = yaw;
            pm.receiveShadow = true;
            group.add(pm);
            const [fxp, fzp] = localXZ(wx, wz, yaw, 0, 1.3);
            const fgeo = regGeo(new C.Vr(6.6, 0.2, 2.4));
            const fm = new C.Xe(fgeo, foamMat);
            fm.position.set(fxp, poolY + 0.35, fzp);
            fm.rotation.y = yaw;
            group.add(fm);

            const mists = [];
            for (let m = 0; m < 6; m++) {
                const mm = new C.Xe(mistGeo, mistMat);
                const [mx, mz] = localXZ(px, pz, yaw, (m - 2.5) * 1.9, (rng() - 0.3) * 2.5);
                mm.position.set(mx, poolY + 0.8 + rng() * 0.6, mz);
                mm.scale.set(3.6, 0.9, 3.2);
                group.add(mm);
                mists.push({ m: mm, y: mm.position.y, ph: m * 1.7 + rng() * 2 });
            }
            waterfalls.push({ x: wx, z: wz, baseY, mists, index: cw.i, side: cw.side });
        }

        // ---------------- 3. Two open clearings with cows, flowers and picnic tables ----------------
        let cowCount = 0, clearingCount = 0;
        const clearCandidates = [];
        for (let i = startS + Math.round(260 / dsM); i < finishS - Math.round(260 / dsM); i += 45) {
            if (overlapsUsed(i, Math.round(85 / dsM)) || featNear(i, 40)) continue;
            for (const side of [-1, 1]) {
                const p = atOffset(i, side * 35), gy = groundAt(p.x, p.z), gyRoad = groundAt(p.cx, p.cz);
                if (Math.abs(gy - gyRoad) > 9) continue;
                let solidsNear = 0;
                try { stage.solids(p.x, p.z, 25, () => { solidsNear++; }); } catch {}
                clearCandidates.push({ i, side, score: solidsNear + rng() * 2 });
            }
        }
        clearCandidates.sort((a, b) => a.score - b.score);
        const chosenClear = [];
        for (const c of clearCandidates) {
            if (chosenClear.some((o) => Math.abs(o.i - c.i) < Math.round(500 / dsM))) continue;
            chosenClear.push(c);
            used.push([c.i, Math.round(60 / dsM)]);
            if (chosenClear.length >= 2) break;
        }
        const flowerCols = [0xf6d34a, 0xf8f7ef, 0xec6fa8, 0xff8b3d];
        for (const cc of chosenClear) {
            clearingCount++;
            const p = atOffset(cc.i, cc.side * 35);
            const mPB = new PB(), dPB = new PB();
            const R = 24, rings = 5, segs = 24;
            for (let r = 0; r < rings; r++) {
                const r0 = (r / rings) * R, r1 = ((r + 1) / rings) * R;
                for (let a = 0; a < segs; a++) {
                    const a0 = (a / segs) * TAU, a1 = ((a + 1) / segs) * TAU;
                    const pt = (rr, aa) => {
                        const gx = p.x + Math.cos(aa) * rr, gz = p.z + Math.sin(aa) * rr;
                        return [gx, groundAt(gx, gz) + 0.14, gz];
                    };
                    const A = pt(r0, a0), B = pt(r1, a0), D = pt(r0, a1), E = pt(r1, a1);
                    const shade = r % 2 ? 0x74ad43 : 0x6aa63c;
                    if (r === 0) mPB.tri(A, B, E, shade);
                    else mPB.quad(A, B, E, D, shade);
                }
            }
            // Flowers on terrain
            for (let f = 0; f < 130; f++) {
                const ang = rng() * TAU, rad = Math.sqrt(rng()) * (R - 3);
                const fx = p.x + Math.cos(ang) * rad, fz = p.z + Math.sin(ang) * rad;
                const fy = groundAt(fx, fz) + 0.28;
                dPB.box(fx, fy, fz, 0.32, 0.3, 0.32, flowerCols[f % flowerCols.length], rng() * PI);
            }
            // Grazing cows
            for (let c = 0; c < 6; c++) {
                const ang = (c / 6) * TAU + rng() * 0.5, rad = 7 + rng() * 10;
                const cx = p.x + Math.cos(ang) * rad, cz = p.z + Math.sin(ang) * rad;
                makeCowInto(dPB, cx, cz, rng() * TAU, c % 3 === 0 ? 0x8b5230 : (c % 2 ? 0x3b2c24 : 0x5b3d2b));
                cowCount++;
            }
            // Picnic table + benches
            const [tx, tz] = [p.x - 6, p.z - 5], tgy = groundAt(tx, tz), tyaw = rng() * PI;
            localBox(dPB, tx, tgy, tz, tyaw, 0, 0.85, 0, 1.8, 0.12, 2.2, 0x9b7a4c);
            localBox(dPB, tx, tgy, tz, tyaw, -1.25, 0.5, 0, 0.42, 0.1, 2.2, 0x9b7a4c);
            localBox(dPB, tx, tgy, tz, tyaw, 1.25, 0.5, 0, 0.42, 0.1, 2.2, 0x9b7a4c);
            for (const lx of [-0.7, 0.7]) for (const lz of [-0.8, 0.8])
                localBox(dPB, tx, tgy, tz, tyaw, lx, 0.4, lz, 0.14, 0.8, 0.14, 0x7c5e38);
            // Hay bales & barn
            for (let hb = 0; hb < 5; hb++) {
                const bx = p.x + 9 + (hb % 3) * 2.2, bz = p.z + 8 + Math.floor(hb / 3) * 2.4, by = groundAt(bx, bz);
                dPB.tube([[bx - 0.9, by + 0.8, bz], [bx + 0.9, by + 0.8, bz]], [0.8, 0.8], 10, 0xe0c050, true);
            }
            const barnPos = { x: p.x + 2, z: p.z + 14 };
            makeBarn(dPB, barnPos.x, barnPos.z, Math.atan2(p.cx - barnPos.x, p.cz - barnPos.z), 0.9);
            addStaticPB(mPB, meadowMat, false);
            addStaticPB(dPB, solidMat, true);
        }

        // ---------------- 4. Water fords: marker posts & splash spray ----------------
        const fords = feats.filter((f) => f.t === "water").map((f) => f.i);
        if (fords.length) {
            const fpb = new PB();
            for (const fi of fords) {
                for (const off of [-14, -10, 10, 14]) {
                    for (const side of [-1, 1]) {
                        const q = atOffset(fi + off * 0.6, side * 6.8), gy = groundAt(q.x, q.z);
                        fpb.box(q.x, gy + 0.7, q.z, 0.18, 1.4, 0.18, 0x8b6b45);
                        fpb.box(q.x, gy + 1.25, q.z, 0.2, 0.28, 0.2, Math.abs(off) < 12 ? 0xe03028 : 0xf4f2ea);
                    }
                }
            }
            addStaticPB(fpb, solidMat, false);
        }

        const splashGeo = regGeo(new C.Sc(0.45, 6, 5));
        const splashMat = regMat(stdMat({ color: 0xeefbff, transparent: true, opacity: 0.86, roughness: 0.5, depthWrite: false }, "forestSplashMat"));
        const drops = [];
        for (let d = 0; d < 24; d++) {
            const m = new C.Xe(splashGeo, splashMat);
            m.visible = false;
            group.add(m);
            drops.push({ m, life: 0, maxLife: 0.5, vx: 0, vy: 0, vz: 0 });
        }
        let dropCursor = 0, splashAcc = 0;
        const wPos = window.__wrScenery || (window.__wrScenery = { waterfallCount: waterfalls.length, houseCount, cowCount, clearingCount, fordCount: fords.length, waterfallDist: Infinity, inWater: false });
        const forestBirds = makeBirdFlock(group, disposables, regGeo, regMat, [
            { x: atOffset(startS + 700, 0).x, y: groundAt(atOffset(startS + 700, 0).x, atOffset(startS + 700, 0).z) + 65, z: atOffset(startS + 700, 0).z, r: 45 },
            { x: atOffset(startS + 2200, 0).x, y: groundAt(atOffset(startS + 2200, 0).x, atOffset(startS + 2200, 0).z) + 70, z: atOffset(startS + 2200, 0).z, r: 60 },
        ], 7);

        function update(dt, cam) {
            const t = (update._t = (update._t || 0) + (dt || 0));
            forestBirds.update(dt || 0);
            if (wtex) wtex.offset.y = (wtex.offset.y + (dt || 0) * 1.75) % 1;
            for (const w of waterfalls) {
                for (const ms of w.mists) {
                    const s = 3.2 + 0.7 * Math.sin(t * 1.25 + ms.ph);
                    ms.m.scale.set(s * 1.25, s * 0.3, s * 1.05);
                    ms.m.position.y = ms.y + 0.7 * Math.sin(t * 0.85 + ms.ph * 1.3);
                }
            }
            const actor = (window.rally && window.rally.g && window.rally.g.actor) || (window.rally && window.rally.actor);
            const v = actor && actor.v;
            let minWf = Infinity, inWater = false, speed = 0;
            if (v && v.pos) {
                for (const w of waterfalls) {
                    const d = Math.hypot(v.pos[0] - w.x, v.pos[2] - w.z);
                    if (d < minWf) minWf = d;
                }
                speed = Number(v.speed) || 0;
                const wheels = v.wheels || [];
                for (let k = 0; k < wheels.length; k++) {
                    const ws = wheels[k] && wheels[k].surf;
                    if (ws === 7 || ws === "water") { inWater = true; break; }
                }
                if (!inWater && v.s != null)
                    inWater = fords.some((fi) => Math.abs(v.s - fi) < 11);
            }
            wPos.waterfallDist = minWf;
            wPos.inWater = inWater;
            wPos.waterfallCount = waterfalls.length;
            wPos.houseCount = houseCount;
            wPos.cowCount = cowCount;
            wPos.clearingCount = clearingCount;
            wPos.fordCount = fords.length;

            if (v && inWater && speed > 4 && dt > 0) {
                splashAcc += dt * 90;
                while (splashAcc >= 1) {
                    splashAcc -= 1;
                    const dr = drops[dropCursor];
                    dropCursor = (dropCursor + 1) % drops.length;
                    dr.life = dr.maxLife = 0.38 + rng() * 0.25;
                    const q = v.quat || [0, 0, 0, 1];
                    const yaw = Math.atan2(2 * (q[0] * q[2] + q[3] * q[1]), 1 - 2 * (q[1] * q[1] + q[2] * q[2]));
                    const side = rng() < 0.5 ? -1 : 1;
                    const lx = side * (1.0 + rng() * 0.4), lz = -1.2 + (rng() - 0.5) * 2.4;
                    dr.m.position.set(v.pos[0] + Math.cos(yaw) * lx + Math.sin(yaw) * lz, v.pos[1] + 0.2, v.pos[2] - Math.sin(yaw) * lx + Math.cos(yaw) * lz);
                    dr.vx = (rng() - 0.5) * 6 + side * 2.5;
                    dr.vy = 3.5 + rng() * 4.5;
                    dr.vz = (rng() - 0.5) * 6;
                    dr.m.visible = true;
                }
            }
            for (const dr of drops) {
                if (dr.life <= 0) continue;
                dr.life -= dt || 0;
                if (dr.life <= 0) { dr.m.visible = false; continue; }
                dr.vy -= 16 * (dt || 0);
                dr.m.position.x += dr.vx * (dt || 0);
                dr.m.position.y += dr.vy * (dt || 0);
                dr.m.position.z += dr.vz * (dt || 0);
                const sc = 0.45 + 0.9 * (dr.life / dr.maxLife);
                dr.m.scale.set(sc, sc, sc);
            }
        }

        const g20 = createBiomeGraphics20({
            C, PB, stdMat, parentGroup: group, disposables, regMat, regGeo, stage, course: 'forest',
            roadPos: (si, d) => { const p = atOffset(si, d); return [p.x, p.z]; },
            frameAt: (si) => { const f = frameAt(si); return { tx: f.tx, tz: f.tz }; },
            groundH: groundAt,
            avoidSolids: [],
        });
        window.__wrBiomeGfx = { course: 'forest', setEnabled: (v) => g20.setEnabled(v), isEnabled: () => g20.isEnabled(), planarNow: (cam) => g20.planarNow(cam), setExternalCam: (cam) => g20.setExternalCam(cam), stats: () => g20.stats() };
        const baseForestObj = {
            update,
            dispose() {
                window.__wrScenery = null;
                group.removeFromParent();
                for (const d of disposables) d.dispose && d.dispose();
            },
            debug() {
                return { course: stage.id, houseCount, cowCount, birdCount: forestBirds.count, waterfallCount: waterfalls.length, clearingCount, fordCount: fords.length, villageS, waterfallSamples: waterfalls.map((w) => w.index), clearingSamples: chosenClear.map((c) => c.i), points: { waterfalls: waterfalls.map((w) => ({ x: w.x, y: w.baseY + 16, z: w.z, i: w.index, side: w.side })), village: { i: villageS, d: 0 }, clearings: chosenClear.map((cc) => { const p = atOffset(cc.i, cc.side * 35); return { x: p.x, y: groundAt(p.x, p.z) + 2, z: p.z, i: cc.i, side: cc.side }; }) } };
            },
        };
        return {
            update(dt, cam) { baseForestObj.update(dt); g20.update(dt || 0, cam); },
            dispose() {
                if (window.__wrBiomeGfx && window.__wrBiomeGfx.course === 'forest') window.__wrBiomeGfx = null;
                baseForestObj.dispose();
            },
            debug() { const d = baseForestObj.debug(); d.g20 = g20.stats(); return d; },
        };
    }

    __ctx.buildCustomScenery = async function buildCustomScenery(x, world) {
        const { scene, stage, world: wctx } = x, id = stage.id, isBV = id === "bavaria", isSL = id === "srilanka";
        if (id === "forest") return buildForestVariety(x, world);
        if (id === "snow") return buildSnowVariety(x, world);
        const group = new C.qs();
        scene.add(group);
        const disposables = [], extraSolids = [];
        const regMat = (m) => (disposables.push(m), m);
        const regGeo = (g) => (disposables.push(g), g);
        const mkInst = (geo, mat, items, opts = {}) => {
            if (!items.length)
                return null;
            regGeo(geo);
            const im = new C.Zn(geo, mat, items.length);
            im.castShadow = opts.cast !== false;
            im.receiveShadow = true;
            im.frustumCulled = false;
            im.instanceMatrix.setUsage(C.Si);
            const m4 = new C.Pe(), q = new C.vi(), e = new C.In(), p = new C._t(), s = new C._t();
            items.forEach((it, idx) => {
                e.set(it.pitch || 0, it.yaw || 0, it.roll || 0, "YXZ");
                q.setFromEuler(e);
                p.set(it.x, it.y, it.z);
                const sc = it.scale || 1;
                s.set(sc, sc, sc);
                m4.compose(p, q, s);
                im.setMatrixAt(idx, m4);
            });
            im.instanceMatrix.needsUpdate = true;
            group.add(im);
            disposables.push(im);
            return im;
        };

        if (!stage.__extraWrap) {
            const orig = stage.solids || (() => {});
            stage.solids = (gx, gz, rad, cb) => {
                orig(gx, gz, rad, cb);
                const arr = stage.__extraSolids;
                if (arr)
                    for (let i = 0, n = arr.length; i < n; i++) {
                        const s = arr[i];
                        if (s.down)
                            continue;
                        const dx = s.x - gx, dz = s.z - gz, rr = rad + s.r;
                        if (dx * dx + dz * dz < rr * rr)
                            cb(s);
                    }
            };
            stage.__extraWrap = true;
        }
        stage.__extraSolids = extraSolids;

        const roadPos = (s, d) => {
            const i0 = clamp(Math.floor(s), 0, stage.n - 2), t = clamp(s - i0, 0, 1), cx = lerp(stage.x[i0], stage.x[i0 + 1], t), cz = lerp(stage.z[i0], stage.z[i0 + 1], t), tx = lerp(stage.tx[i0], stage.tx[i0 + 1], t), tz = lerp(stage.tz[i0], stage.tz[i0 + 1], t), tl = Math.hypot(tx, tz) || 1;
            return [cx - (tz / tl) * d, cz + (tx / tl) * d, tx / tl, tz / tl];
        };

        const meshMat = regMat(stdMat({ vertexColors: true, roughness: 0.72, metalness: 0.02 }, "customMat_" + id));
        let cowCount = 0, palmCount = 0, houseCount = 0, trafficCount = 0, vehicles = [], trafficSolids = [];
        let bvBirds = null, slBirds = null, bvCrossCount = 0, bvFencePosts = 0, slFlagCount = 0;

        const paintMat = regMat(stdMat({ color: 0xf4f2ea, roughness: 0.7, side: C.Mi, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, "markings_" + id));
        const markGeo = makeRoadMarkings(stage);
        regGeo(markGeo);
        const markMesh = new C.Xe(markGeo, paintMat);
        markMesh.name = "roadMarkings";
        markMesh.receiveShadow = true;
        group.add(markMesh);

        if (isBV) {
            const spots = stage.cowSpots || [];
            const buckets = new Map();
            spots.forEach((sp) => {
                const v = Math.floor(sp.seed * 3) % 3, key = v + (sp.grazing ? "-g" : "-s");
                if (!buckets.has(key))
                    buckets.set(key, { v, g: sp.grazing, list: [] });
                buckets.get(key).list.push(sp);
            });
            for (const { v, g, list } of buckets.values()) {
                const geo = makeCowGeo(v, g);
                mkInst(geo, meshMat, list.map((sp) => ({ x: sp.x, y: sp.y, z: sp.z, yaw: sp.yaw, scale: sp.scale })));
                cowCount += list.length;
            }

            const chGeo = regGeo(makeChurchGeo());
            const chPlaces = [];
            for (const [frac, side] of [[0.075, 1], [0.47, -1]]) {
                const si = Math.round(lerp(stage.startS, stage.finishS, frac));
                const [px, pz] = roadPos(si, side * (stage.hw[si] + 34));
                let base = Infinity;
                for (const [ox, oz] of [[-6, -6], [6, -6], [-6, 6], [6, 6], [0, 0]])
                    base = Math.min(base, stage.terr(px + ox, pz + oz));
                chPlaces.push({ x: px, y: base - 0.2, z: pz, yaw: Math.atan2(stage.x[si] - px, stage.z[si] - pz) });
                extraSolids.push({ x: px, z: pz, y: base, r: 6.5, h: 26, kind: "house", mass: 0, down: false });
            }
            mkInst(chGeo, meshMat, chPlaces);

            const pbBale = new PB();
            pbBale.tube([[-0.65, 0, 0], [0.65, 0, 0]], [0.76, 0.76], 14, 0xd6b257, true);
            pbBale.tube([[-0.67, 0, 0], [-0.64, 0, 0]], [0.6, 0.6], 14, 0xbe9946, false);
            const baleGeo = regGeo(pbBale.build()), bales = [], rngB = C.va(919);
            for (let k = 0; k < 140 && stage.cowSpots; k++) {
                const frac = 0.12 + rngB() * 0.82, si = Math.round(lerp(stage.startS, stage.finishS, frac)), side = rngB() < 0.5 ? -1 : 1, d = side * (stage.hw[si] + 14 + rngB() * 42);
                const [px, pz] = roadPos(si, d), gy = stage.terr(px, pz);
                if (gy > 580 || gy < stage.y[si] - 22 || stage.cowSpots.some((c) => (c.x - px) ** 2 + (c.z - pz) ** 2 < 16))
                    continue;
                bales.push({ x: px, y: gy + 0.72, z: pz, yaw: rngB() * TAU, pitch: 0, roll: PI / 2 });
                if (Math.abs(d) < 24)
                    extraSolids.push({ x: px, z: pz, y: gy, r: 0.85, h: 1.5, kind: "hay", mass: 0, down: false });
            }
            if (bales.length) {
                const bMat = regMat(stdMat({ vertexColors: true, roughness: 0.9 }, "baleBV"));
                mkInst(baleGeo, bMat, bales.map((b) => ({ x: b.x, y: b.y, z: b.z, yaw: b.yaw })));
            }

            // Bavarian wooden alpine fences along meadow stretches (visual-only, well off road)
            const pbF = new PB(), dsMbv = (stage.length || 9000) / (stage.n || 4500);
            for (const [frac, side] of [[0.06, 1], [0.22, -1], [0.53, 1], [0.75, -1]]) {
                const s0 = lerp(stage.startS, stage.finishS, frac), nPost = 42, stepIdx = (3.2 / dsMbv);
                let prevTop = null, prevMid = null;
                for (let k = 0; k <= nPost; k++) {
                    const si = Math.round(s0 + (k * stepIdx)), gyOff = stage.hw[clamp(si, 0, stage.n - 1)] + 7.5;
                    const [px, pz] = roadPos(si, side * gyOff), gy = stage.terr(px, pz);
                    pbF.box(px, gy + 0.65, pz, 0.18, 1.3, 0.18, 0x7d5c38);
                    bvFencePosts++;
                    if (prevTop) {
                        const mx = (px + prevTop[0]) / 2, mz = (pz + prevTop[1]) / 2, myTop = (gy + 1.2 + prevTop[2]) / 2, myMid = (gy + 0.65 + prevTop[3]) / 2;
                        const len = Math.hypot(px - prevTop[0], pz - prevTop[1]), yawR = Math.atan2(px - prevTop[0], pz - prevTop[1]), tilt = Math.atan2((gy + 1.2) - prevTop[2], len || 1);
                        pbF.box(mx, myTop, mz, 0.1, 0.12, len + 0.1, 0x8f6b42, yawR, -tilt, 0);
                        pbF.box(mx, myMid, mz, 0.1, 0.12, len + 0.1, 0x86623b, yawR, -tilt, 0);
                    }
                    prevTop = [px, pz, gy + 1.2, gy + 0.65];
                }
            }
            const pbFGeo = regGeo(pbF.build()), pbFMesh = new C.Xe(pbFGeo, meshMat);
            pbFMesh.castShadow = true; pbFMesh.receiveShadow = true;
            group.add(pbFMesh);

            // Bavarian summit cross on the highest pass point shoulder
            const spanA = Math.round(lerp(stage.startS, stage.finishS, 0.2)), spanB = Math.round(lerp(stage.startS, stage.finishS, 0.8));
            let sumI = spanA;
            for (let i = spanA; i < spanB; i++) if (stage.y[i] > stage.y[sumI]) sumI = i;
            const [cx, cz] = roadPos(sumI, stage.hw[sumI] + 26), cy = stage.terr(cx, cz);
            const pbC = new PB();
            pbC.tube([[cx, cy - 0.3, cz], [cx, cy + 1.4, cz], [cx, cy + 2.1, cz]], [2.1, 1.5, 0.9], 9, 0x7e8280, true);
            pbC.box(cx, cy + 6.2, cz, 0.55, 9.0, 0.55, 0x4c331e);
            pbC.box(cx, cy + 8.6, cz, 5.2, 0.5, 0.5, 0x4c331e);
            pbC.sphere(cx, cy + 8.6, cz + 0.3, 0.22, 0.22, 0.22, 0xf2c230, null, 8, 6);
            pbC.sphere(cx, cy + 10.75, cz, 0.28, 0.28, 0.28, 0xf2c230, null, 8, 6);
            const pbCGeo = regGeo(pbC.build()), pbCMesh = new C.Xe(pbCGeo, meshMat);
            pbCMesh.castShadow = true; pbCMesh.receiveShadow = true;
            group.add(pbCMesh);
            bvCrossCount = 1;
            bvBirds = makeBirdFlock(group, disposables, regGeo, regMat, [{ x: cx, y: cy + 48, z: cz, r: 52 }], 9);
        }

        if (isSL) {
            const palmGeos = [regGeo(makePalmGeo(0)), regGeo(makePalmGeo(1))];
            const palmMat = regMat(stdMat({ vertexColors: true, roughness: 0.78, side: C.Mi }, "palmSL", (sh) => {
                sh.vertexShader = sh.vertexShader
                    .replace("#include <common>", `#include <common>
uniform float uTime;`)
                    .replace("#include <begin_vertex>", `#include <begin_vertex>
{ float sw = smoothstep(5.8, 9.0, position.y); float ph = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
  transformed.x += sw * (0.22 * sin(uTime * 1.4 + ph) + 0.11 * sin(uTime * 2.9 + ph * 2.0));
  transformed.z += sw * (0.17 * cos(uTime * 1.7 + ph * 1.3)); }`);
            }));
            const spots = stage.palmSpots || [];
            const half = Math.ceil(spots.length / 2);
            mkInst(palmGeos[0], palmMat, spots.slice(0, half).map((sp) => ({ x: sp.x, y: sp.y, z: sp.z, yaw: sp.yaw, scale: sp.scale, roll: sp.lean })));
            mkInst(palmGeos[1], palmMat, spots.slice(half).map((sp) => ({ x: sp.x, y: sp.y, z: sp.z, yaw: sp.yaw + 1.1, scale: sp.scale * 0.96, roll: -sp.lean * 0.8 })));
            palmCount = spots.length;

            const hGeos = [0, 1, 2, 3].map((v) => regGeo(makeHouseGeo(v)));
            const houseMat = regMat(stdMat({ vertexColors: true, roughness: 0.84 }, "housesSL"));
            for (let v = 0; v < 4; v++) {
                const list = (stage.houseSpots || []).filter((h) => h.variant === v);
                mkInst(hGeos[v], houseMat, list);
                houseCount += list.length;
            }

            const ocean = makeOceanMesh(stage);
            for (const g of ocean.geos)
                regGeo(g);
            regMat(ocean.mat);
            group.add(ocean.group);

            const stupaGeo = regGeo(makeStupaGeo()), stupaMat = regMat(stdMat({ vertexColors: true, roughness: 0.65 }, "stupaSL")), stupas = [];
            for (const [dz, dx, sc] of [[-400, -640, 1.9], [950, -42, 0.42], [-1750, -46, 0.36]]) {
                const z = dz, x0 = C.sriBaseX(z) + dx, y0 = stage.terr(x0, z) - 0.3;
                stupas.push({ x: x0, y: y0, z, yaw: 0.4, scale: sc });
                extraSolids.push({ x: x0, z, y: y0, r: 8 * sc, h: 14 * sc, kind: "house", mass: 0, down: false });
            }
            mkInst(stupaGeo, stupaMat, stupas);

            const pbL = new PB();
            pbL.tube([[0, 0, 0], [0, 20, 0]], [2.6, 1.95], 18, 0xf7f5ef, false);
            pbL.tube([[0, 19.6, 0], [0, 20.2, 0]], [2.45, 2.45], 18, 0x22262b, false);
            pbL.tube([[0, 20.2, 0], [0, 22.4, 0]], [1.65, 1.65], 16, 0x1d2227, false);
            pbL.sphere(0, 22.5, 0, 1.75, 1.1, 1.75, 0x1d2227, null, 16, 10);
            pbL.box(0, 1.2, 2.5, 1.1, 2.2, 0.2, 0xb32721);
            const lhGeo = regGeo(pbL.build()), lhMat = regMat(stdMat({ vertexColors: true, roughness: 0.5 }, "lighthouseSL"));
            const finRoadZ = stage.z[clamp(Math.round(stage.finishS), 0, stage.n - 1)], lhZ = finRoadZ - 95, lhX = C.sriShoreX(lhZ) + 38;
            const pbM = new PB();
            pbM.sphere(0, 0, 0, 34, 7.5, 30, 0x9c8c6b, null, 20, 12);
            const moundGeo = regGeo(pbM.build());
            mkInst(moundGeo, regMat(stdMat({ vertexColors: true, roughness: 0.95 }, "moundSL")), [{ x: lhX, y: -1.5, z: lhZ, scale: 1 }]);
            mkInst(lhGeo, lhMat, [{ x: lhX, y: 4.6, z: lhZ, scale: 1 }]);
            extraSolids.push({ x: lhX, z: lhZ, y: 4.6, r: 3, h: 22, kind: "house", mass: 0, down: false });

            const boatCols = [0xd8322b, 0x1f78c8, 0x28a04b, 0xe8b41c], boatGeos = boatCols.map((c) => regGeo(makeBoatGeo(c)));
            const boatMat = regMat(stdMat({ vertexColors: true, roughness: 0.6 }, "boatsSL"));
            const boats = [];
            const rngBoat = C.va(333);
            for (let b = 0; b < 14; b++) {
                const z = lerp(stage.startS ? stage.z[stage.startS] : -3000, stage.z[stage.finishS] || 3000, (b + 0.5) / 14) + (rngBoat() - 0.5) * 220, x0 = C.sriShoreX(z) + 85 + rngBoat() * 360, m = new C.Xe(boatGeos[b % 4], boatMat);
                m.position.set(x0, 0.05, z);
                m.rotation.set(0, rngBoat() * TAU, 0);
                m.castShadow = false;
                group.add(m);
                boats.push({ m, x: x0, z, ph: rngBoat() * TAU, yaw: m.rotation.y });
            }

            const stiltGeo = regGeo(makeStiltFisherGeo()), stilts = [];
            for (let k = 0; k < 7; k++) {
                const z = -1500 + k * 95, x0 = C.sriShoreX(z) + 12 + (k % 2) * 4;
                stilts.push({ x: x0, y: 0, z, yaw: 0.3 * k, scale: 1 });
            }
            mkInst(stiltGeo, meshMat, stilts);

            const vDefs = [
                { name: "tukYellow", geo: tukTukGeo(0xd8a400, 0x2465c4, 0x2b5ea7, 0x242629, 0xe8e2d0), weight: 14, cruise: [10.5, 13.5], mass: 380, segs: [[-0.62, 0.72], [0.65, 0.72]], h: 1.72 },
                { name: "tukBlue", geo: tukTukGeo(0x2465c4, 0xf5d020, 0xf2efe4, 0x1e2636, 0xd83a2a), weight: 11, cruise: [10.5, 13.5], mass: 380, segs: [[-0.62, 0.72], [0.65, 0.72]], h: 1.72 },
                { name: "tukGreen", geo: tukTukGeo(0x2b9450, 0xf2e7c9, 0xd83a2a, 0x1f3326, null), weight: 11, cruise: [10.5, 13.5], mass: 380, segs: [[-0.62, 0.72], [0.65, 0.72]], h: 1.72 },
                { name: "tukRed", geo: tukTukGeo(0xb92b35, 0xf5c400, 0x2f6b40, 0x2a1e22, 0x2b6cb0), weight: 10, cruise: [10.5, 13.5], mass: 380, segs: [[-0.62, 0.72], [0.65, 0.72]], h: 1.72 },
                { name: "busExpressRed", geo: busGeo(0xd82320, 0xf8cc1a, 0x1d63c8, 0xf2e7ce, "GALLE", { rack: true }), weight: 7, cruise: [23, 29.5], mass: 5400, segs: [[-2.7, 1.15], [-0.9, 1.15], [0.9, 1.15], [2.7, 1.15]], h: 3.15, passer: true },
                { name: "busExpressBlue", geo: busGeo(0x1648a8, 0xf5d020, 0xe12b25, 0xf4efe2, "COLOMBO", { rack: true }), weight: 6, cruise: [22.5, 28.5], mass: 5400, segs: [[-2.7, 1.15], [-0.9, 1.15], [0.9, 1.15], [2.7, 1.15]], h: 3.15, passer: true },
                { name: "busExpressGreen", geo: busGeo(0x1e9448, 0xf7d13b, 0xe83b2e, 0xf4efe2, "KANDY", { rack: true }), weight: 5, cruise: [22, 28], mass: 5400, segs: [[-2.7, 1.15], [-0.9, 1.15], [0.9, 1.15], [2.7, 1.15]], h: 3.15, passer: true },
                { name: "busExpressViolet", geo: busGeo(0x8e2a9b, 0xffd21f, 0x29b6d8, 0x2b2333, "MATARA", { rack: true }), weight: 4, cruise: [24, 30], mass: 5400, segs: [[-2.7, 1.15], [-0.9, 1.15], [0.9, 1.15], [2.7, 1.15]], h: 3.15, passer: true },
                { name: "busSLTBRed", geo: busGeo(0xc91f1f, 0xf2ecdc, 0xf5c400, 0xf4efe6, "COLOMBO", { sltb: true }), weight: 4, cruise: [19, 24], mass: 5600, segs: [[-2.7, 1.15], [-0.9, 1.15], [0.9, 1.15], [2.7, 1.15]], h: 3.05, passer: true },
                { name: "carWhite", geo: carGeo(0xf1f2f4), weight: 7, cruise: [17, 22], mass: 1250, segs: [[-0.9, 0.86], [0.9, 0.86]], h: 1.5, passer: true },
                { name: "carSilver", geo: carGeo(0xa9b2ba), weight: 6, cruise: [17, 22], mass: 1250, segs: [[-0.9, 0.86], [0.9, 0.86]], h: 1.5, passer: true },
                { name: "carBlue", geo: carGeo(0x2456a8), weight: 5, cruise: [18, 23], mass: 1250, segs: [[-0.9, 0.86], [0.9, 0.86]], h: 1.5, passer: true },
                { name: "carRed", geo: carGeo(0xc42b2b), weight: 4, cruise: [18, 23], mass: 1250, segs: [[-0.9, 0.86], [0.9, 0.86]], h: 1.5, passer: true },
                { name: "vanWhite", geo: vanGeo(0xf3f2ec), weight: 6, cruise: [15, 19], mass: 1650, segs: [[-1.3, 0.94], [0, 0.94], [1.3, 0.94]], h: 2.0, passer: false },
                { name: "lorry", geo: lorryGeo(0xe06b24), weight: 3, cruise: [11, 13.5], mass: 6000, segs: [[-2.1, 1.12], [0, 1.12], [2.1, 1.12]], h: 2.85, passer: false },
            ];
            const chromeHexes = [0xc4cad1, 0xc8cfd6, 0x8b939d, 0xd4dde3, 0x6e7680];
            const glassHexes = [0x244455, 0x3a657d, 0x162c3a, 0x3b657e, 0x223540, 0x1e2c36];
            const lampHexes = [0xfff3c8, 0xfff4cc, 0xf59a18, 0xd92418];
            const keySet = (arr) => new Set(arr.map((h) => { const c = colArr(h); return c[0].toFixed(3) + ',' + c[1].toFixed(3) + ',' + c[2].toFixed(3); }));
            const chromeSet = keySet(chromeHexes), glassSet = keySet(glassHexes), lampSet = keySet(lampHexes);
            const vMatBody = regMat(physMat({ vertexColors: true, roughness: 0.72, metalness: 0.0, clearcoat: 0.0, specularIntensity: 0.14, envMapIntensity: 0.3 }, "trafficSLBodyCC"));
            const vMatChrome = regMat(stdMat({ vertexColors: true, roughness: 0.2, metalness: 0.86, envMapIntensity: 0.65 }, "trafficSLChrome"));
            const vMatGlass = regMat(physMat({ vertexColors: true, roughness: 0.2, metalness: 0.08, clearcoat: 0.6, clearcoatRoughness: 0.08, specularIntensity: 0.7, envMapIntensity: 1.0 }, "trafficSLGlassCC"));
            const vMatLamp = regMat(stdMat({ vertexColors: true, roughness: 0.22, metalness: 0.1 }, "trafficSLLamp", (sh) => {
                sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * 2.6;\n#include <opaque_fragment>');
            }));
            window.__wrTrafficMatStats = { buckets: 4, instancesMeshes: 0 };
            const totalW = vDefs.reduce((a, b) => a + b.weight, 0);
            const rngT = C.va(2026), minS = 35, maxS = stage.n - 35, span = maxS - minS, N = 152;
            for (let i = 0; i < N; i++) {
                let pick = rngT() * totalW, def = vDefs[0];
                for (const d of vDefs) {
                    if (pick < d.weight) { def = d; break; }
                    pick -= d.weight;
                }
                const dir = i % 2 === 0 ? 1 : -1, laneBase = def.name.startsWith("tuk") ? 1.78 : def.name.startsWith("bus") || def.name === "lorry" ? 2.05 : 1.95, laneD = -dir * laneBase + (rngT() - 0.5) * 0.24;
                const v = {
                    def,
                    dir,
                    laneD,
                    curD: laneD,
                    oppD: dir * (def.name.startsWith("bus") ? 1.98 : 1.9),
                    passing: 0,
                    passCooldown: rngT() * 7,
                    canPass: !!def.passer && (def.name.startsWith("bus") || rngT() < 0.5),
                    sPos: minS + span * (i / N) + (rngT() - 0.5) * 26,
                    cruise: lerp(def.cruise[0], def.cruise[1], rngT()),
                    curSpeed: def.cruise[0],
                    yaw: 0,
                    pitch: 0,
                    x: 0,
                    y: 0,
                    z: 0,
                    solids: def.segs.map(([off, r]) => {
                        const s = { x: 0, y: -50, z: 0, r, h: def.h, kind: "vehicle", mass: def.mass, down: false, off };
                        extraSolids.push(s);
                        trafficSolids.push(s);
                        return s;
                    }),
                };
                vehicles.push(v);
            }
            const imByDef = new Map();
            for (const def of vDefs) {
                const list = vehicles.filter((v) => v.def === def);
                if (!list.length)
                    continue;
                const parts = splitVehicleGeo(def.geo, chromeSet, glassSet, lampSet);
                const mats = [vMatBody, vMatChrome, vMatGlass, vMatLamp], ims = [];
                parts.forEach((g, pi) => {
                    if (!g) return;
                    regGeo(g);
                    const im = new C.Zn(g, mats[pi], list.length);
                    im.castShadow = pi !== 2;
                    im.receiveShadow = true;
                    im.frustumCulled = false;
                    im.instanceMatrix.setUsage(C.Si);
                    im.count = list.length;
                    group.add(im);
                    disposables.push(im);
                    ims.push(im);
                    window.__wrTrafficMatStats.instancesMeshes++;
                });
                list.forEach((v, idx) => { v.slot = idx; v.im = ims[0]; v.ims = ims; });
                imByDef.set(def, ims[0]);
            }
            trafficCount = vehicles.length;

            const gScratch = { h: 0, nx: 0, ny: 0, nz: 0, surf: 0, s: 0, d: 0 }, m4 = new C.Pe(), q = new C.vi(), eul = new C.In(), pv = new C._t(), sv = new C._t(1, 1, 1);
            const groundAtLane = (sPos, laneD) => {
                const i0 = clamp(Math.floor(sPos), 0, stage.n - 2), f = sPos - i0, cx = lerp(stage.x[i0], stage.x[i0 + 1], f), cz = lerp(stage.z[i0], stage.z[i0 + 1], f), tx = lerp(stage.tx[i0], stage.tx[i0 + 1], f), tz = lerp(stage.tz[i0], stage.tz[i0 + 1], f), tl = Math.hypot(tx, tz) || 1;
                const wx = cx - (tz / tl) * laneD, wz = cz + (tx / tl) * laneD, gy = stage.ground(wx, wz, gScratch).h;
                return [wx, Number.isFinite(gy) ? gy : lerp(stage.y[i0], stage.y[i0 + 1], f), wz, tx / tl, tz / tl];
            };
            const dirtySet = new Set();
            const relAlong = (v, o) => {
                const d = (((o.sPos - v.sPos) * v.dir) % span + span) % span;
                return d > span * 0.5 ? d - span : d;
            };
            const straightEnough = (v) => {
                const i0 = clamp(Math.floor(v.sPos), 0, stage.n - 2), iA = clamp(Math.floor(v.sPos + v.dir * 48), 0, stage.n - 2);
                return stage.tx[i0] * stage.tx[iA] + stage.tz[i0] * stage.tz[iA] > 0.96;
            };
            let overtakesDone = 0;
            const advance = (dt) => {
                if (dt > 0) {
                    for (const v of vehicles) {
                        v.passCooldown = Math.max(0, v.passCooldown - dt);
                        const prevD = v.curD;

                        if (!v.passing && v.canPass && v.passCooldown <= 0 && straightEnough(v)) {
                            let blocker = null, bestDs = 46;
                            for (const o of vehicles) {
                                if (o === v || o.dir !== v.dir || Math.abs(o.curD - v.curD) > 1.65) continue;
                                const sd = relAlong(v, o);
                                if (sd > 2 && sd < bestDs && o.curSpeed < v.cruise - 3.5) { blocker = o; bestDs = sd; }
                            }
                            if (blocker) {
                                const tPass = clamp(24 / Math.max(3.5, v.cruise - blocker.curSpeed), 1.6, 4.8);
                                const clearAhead = 48 + (v.curSpeed + 26) * tPass * 1.15;
                                let laneClear = true;
                                for (const u of vehicles) {
                                    if (u.dir === v.dir) continue;
                                    if (Math.abs(u.curD - v.oppD) > 2.5 && !u.passing) continue;
                                    const sdOn = relAlong(v, u);
                                    if (sdOn > -24 && sdOn < clearAhead) { laneClear = false; break; }
                                }
                                if (laneClear) {
                                    for (const w of vehicles) {
                                        if (w === v || !w.passing || Math.abs(w.curD - v.curD) > 3.5) continue;
                                        if (Math.abs(relAlong(v, w)) < 24) { laneClear = false; break; }
                                    }
                                }
                                if (laneClear) v.passing = 1;
                            }
                        }

                        if (v.passing === 1) {
                            v.curD += clamp(v.oppD - v.curD, -dt * 2.7, dt * 2.7);
                            let stillAhead = false;
                            for (const o of vehicles) {
                                if (o === v || o.dir !== v.dir || Math.abs(o.curD - v.laneD) > 1.35) continue;
                                const sd = relAlong(v, o);
                                if (sd > -15 && sd < 46 && o.curSpeed < v.cruise - 2) { stillAhead = true; break; }
                            }
                            if (!stillAhead) v.passing = 2;
                        } else if (v.passing === 2) {
                            v.curD += clamp(v.laneD - v.curD, -dt * 3.0, dt * 3.0);
                            if (Math.abs(v.curD - v.laneD) < 0.06) {
                                v.curD = v.laneD; v.passing = 0; overtakesDone++;
                                v.passCooldown = 8 + rngT() * 9;
                            }
                        }

                        let target = v.cruise;
                        const accel = v.def.name.startsWith("bus") ? 5.2 : 3.6;
                        for (const o of vehicles) {
                            if (o === v) continue;
                            if (o.dir === v.dir) {
                                if (Math.abs(o.curD - v.curD) > 1.75) continue;
                                const ds = relAlong(v, o);
                                if (ds > 0.2 && ds < 18 + v.curSpeed * 0.95) {
                                    const f = clamp((ds - 10) / 14, 0, 1);
                                    target = Math.min(target, o.curSpeed * f + (ds < 11.5 ? 0 : 1.2));
                                }
                            } else if (Math.abs(o.curD - v.curD) < 1.85) {
                                const sdOn = relAlong(v, o), closing = v.curSpeed + o.curSpeed;
                                if (sdOn > -5 && sdOn < 26 + closing * 1.5) {
                                    target = Math.min(target, Math.max(0, (sdOn - 11) * 0.4));
                                    if (v.passing === 1 && sdOn < 70) v.passing = 2;
                                }
                            }
                        }
                        v.curSpeed += clamp(target - v.curSpeed, -dt * 12, dt * accel);
                        v.curSpeed = clamp(v.curSpeed, 0, v.cruise);
                        v.sPos = minS + (((v.sPos - minS + v.dir * v.curSpeed * dt) % span) + span) % span;
                        v.latDrift = (v.curD - prevD) / dt;
                    }
                }
                dirtySet.clear();
                for (const v of vehicles) {
                    const p = groundAtLane(v.sPos, v.curD), pAhead = groundAtLane(v.sPos + v.dir * 1.5, v.curD), pBack = groundAtLane(v.sPos - v.dir * 1.5, v.curD), dy = pAhead[1] - pBack[1];
                    v.x = p[0]; v.y = p[1]; v.z = p[2];
                    const hx = v.dir > 0 ? p[3] : -p[3], hz = v.dir > 0 ? p[4] : -p[4];
                    let yaw = Math.atan2(hx, hz);
                    if (v.latDrift && Math.abs(v.latDrift) > 0.05 && v.curSpeed > 2) {
                        const dirX = -p[4], dirZ = p[3], latX = hx + (dirX * v.latDrift) / v.curSpeed, latZ = hz + (dirZ * v.latDrift) / v.curSpeed;
                        yaw = Math.atan2(latX, latZ);
                    }
                    v.yaw = yaw;
                    v.pitch = -Math.atan2(dy, 3);
                    eul.set(v.pitch, v.yaw, 0, "YXZ");
                    q.setFromEuler(eul);
                    pv.set(v.x, v.y, v.z);
                    m4.compose(pv, q, sv);
                    if (v.ims) for (const im of v.ims) { im.setMatrixAt(v.slot, m4); dirtySet.add(im); }
                    else { v.im.setMatrixAt(v.slot, m4); dirtySet.add(v.im); }
                    const sy = Math.sin(v.yaw), cy = Math.cos(v.yaw);
                    for (const s of v.solids) {
                        s.x = v.x + sy * s.off;
                        s.z = v.z + cy * s.off;
                        s.y = v.y - 0.08;
                    }
                }
                for (const im of dirtySet)
                    im.instanceMatrix.needsUpdate = true;
                stage.__overtakesDone = overtakesDone;
            };
            // Sri Lankan colorful Buddhist prayer-flag strings along roadside bamboo poles (visual-only)
            {
                const pbP = new PB(), pbFl = new PB(), fFlut = [];
                const flagCols = [0x1e6fd9, 0xf4c430, 0xe03a2e, 0xf7f7f2, 0xf28c28];
                const dsMsl = (stage.length || 9000) / (stage.n || 4500), spanIdx = Math.round(28 / dsMsl);
                for (let k = 0; k < 16; k++) {
                    const si = Math.round(lerp(stage.startS, stage.finishS, (k + 0.6) / 17)), side = k % 2 ? -1 : 1, dOff = side * (stage.hw[si] + 2.9);
                    const [x1, z1] = roadPos(si, dOff), [x2, z2] = roadPos(si + spanIdx, side * (stage.hw[clamp(si + spanIdx, 0, stage.n - 1)] + 2.9));
                    const gy1 = stage.terr(x1, z1), gy2 = stage.terr(x2, z2);
                    for (const [px, py, pz] of [[x1, gy1, z1], [x2, gy2, z2]]) {
                        pbP.tube([[px, py - 0.2, pz], [px, py + 5.3, pz]], [0.09, 0.07], 6, 0xc2ad68, true);
                        pbP.tube([[px, py + 4.6, pz], [px, py + 4.7, pz]], [0.105, 0.105], 6, 0x5d4b26, false);
                    }
                    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz) || 1, ux = dx / len, uz = dz / len, nFlags = 15, wHalf = 0.48, drop = 0.92;
                    for (let j = 0; j < nFlags; j++) {
                        const u0 = j / nFlags, u1 = (j + 0.78) / nFlags;
                        const xa = x1 + dx * u0, za = z1 + dz * u0, xb = x1 + dx * u1, zb = z1 + dz * u1;
                        const ya = lerp(gy1 + 5.0, gy2 + 5.0, u0) - 0.5 * Math.sin(Math.PI * u0), yb = lerp(gy1 + 5.0, gy2 + 5.0, u1) - 0.5 * Math.sin(Math.PI * u1);
                        const tl = [xa, ya, za], tr = [xb, yb, zb], br = [xb, yb - drop, zb], bl = [xa, ya - drop, za];
                        pbFl.quad(tl, tr, br, bl, flagCols[j % 5]);
                        fFlut.push(0, 0, 1, 0, 1, 1);
                    }
                    slFlagCount += nFlags;
                }
                const flGeo = regGeo(pbFl.build());
                flGeo.setAttribute("aFlutter", new C.qe(new Float32Array(fFlut), 1));
                const flMat = regMat(stdMat({ vertexColors: true, side: C.Mi, roughness: 0.82 }, "slPrayerFlags", (sh) => {
                    sh.uniforms.uTime = C.Ge.uTime;
                    sh.vertexShader = sh.vertexShader
                        .replace("#include <common>", `#include <common>\nuniform float uTime;\nattribute float aFlutter;`)
                        .replace("#include <begin_vertex>", `#include <begin_vertex>
transformed.x += aFlutter * 0.24 * sin(uTime * 4.6 + position.x * 0.35 + position.z * 0.45);
transformed.z += aFlutter * 0.2 * cos(uTime * 3.8 + position.z * 0.4);`);
                }));
                const pGeo = regGeo(pbP.build());
                const pMesh = new C.Xe(pGeo, regMat(stdMat({ vertexColors: true, roughness: 0.85 }, "slFlagPoles"))), fMesh = new C.Xe(flGeo, flMat);
                pMesh.castShadow = true; fMesh.castShadow = false;
                group.add(pMesh); group.add(fMesh);
                slBirds = makeBirdFlock(group, disposables, regGeo, regMat, [
                    { x: stage.x[Math.round(stage.startS + (stage.finishS - stage.startS) * 0.35)], y: 36, z: stage.z[Math.round(stage.startS + (stage.finishS - stage.startS) * 0.35)], r: 60 },
                ], 10);
            }

            advance(0);
            stage.__trafficVehicles = vehicles;

            const g20 = createBiomeGraphics20({
                C, PB, stdMat, parentGroup: group, disposables, regMat, regGeo, stage, course: 'srilanka',
                roadPos, frameAt: (si) => { const r = roadPos(si, 0); return { tx: r[2], tz: r[3] }; },
                groundH: (gx, gz) => stage.terr(gx, gz), avoidSolids: extraSolids,
            });
            window.__wrBiomeGfx = { course: 'srilanka', setEnabled: (v) => g20.setEnabled(v), isEnabled: () => g20.isEnabled(), setRain: (v) => g20.setRain(v), planarNow: (cam) => g20.planarNow(cam), setExternalCam: (cam) => g20.setExternalCam(cam), stats: () => g20.stats() };
            return {
                update(dt, cam) {
                    advance(dt || 0);
                    if (slBirds) slBirds.update(dt || 0);
                    const tm = (this._t = (this._t || 0) + (dt || 0));
                    for (const b of boats) {
                        b.m.position.y = 0.05 + 0.14 * Math.sin(tm * 1.4 + b.ph);
                        b.m.rotation.set(0.03 * Math.sin(tm * 1.1 + b.ph), b.yaw, 0.045 * Math.sin(tm * 1.6 + b.ph * 1.7));
                    }
                    g20.update(dt || 0, cam);
                },
                dispose() {
                    if (window.__wrBiomeGfx && window.__wrBiomeGfx.course === 'srilanka') window.__wrBiomeGfx = null;
                    if (stage.__extraSolids === extraSolids)
                        stage.__extraSolids = [];
                    for (const d of disposables)
                        d.dispose && d.dispose();
                    group.removeFromParent();
                },
                debug() {
                    return {
                        course: id,
                        g20: g20.stats(),
                        palmCount,
                        houseCount,
                        flagCount: slFlagCount,
                        birdCount: slBirds ? slBirds.count : 0,
                        trafficCount,
                        sampleTraffic: vehicles.slice(0, 10).map((v) => ({ type: v.def.name, dir: v.dir, s: +v.sPos.toFixed(2), laneD: +v.laneD.toFixed(2), speed: +v.curSpeed.toFixed(2), x: +v.x.toFixed(1), z: +v.z.toFixed(1) })),
                    };
                },
            };
        }

        const g20bv = createBiomeGraphics20({
            C, PB, stdMat, parentGroup: group, disposables, regMat, regGeo, stage, course: 'bavaria',
            roadPos, frameAt: (si) => { const r = roadPos(si, 0); return { tx: r[2], tz: r[3] }; },
            groundH: (gx, gz) => stage.terr(gx, gz), avoidSolids: extraSolids,
        });
        window.__wrBiomeGfx = { course: 'bavaria', setEnabled: (v) => g20bv.setEnabled(v), isEnabled: () => g20bv.isEnabled(), planarNow: (cam) => g20bv.planarNow(cam), setExternalCam: (cam) => g20bv.setExternalCam(cam), stats: () => g20bv.stats() };
        return {
            update(dt, cam) {
                if (bvBirds) bvBirds.update(dt || 0);
                g20bv.update(dt || 0, cam);
            },
            dispose() {
                if (window.__wrBiomeGfx && window.__wrBiomeGfx.course === 'bavaria') window.__wrBiomeGfx = null;
                if (stage.__extraSolids === extraSolids)
                    stage.__extraSolids = [];
                for (const d of disposables)
                    d.dispose && d.dispose();
                group.removeFromParent();
            },
            debug() {
                return { course: id, cowCount, palmCount, houseCount, fencePosts: bvFencePosts, summitCross: bvCrossCount, birdCount: bvBirds ? bvBirds.count : 0, g20: g20bv.stats() };
            },
        };
    };
}
