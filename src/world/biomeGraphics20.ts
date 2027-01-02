// @ts-nocheck
// World Race Graphics 2.0 for forest (Kaarnajoki), bavaria and srilanka (non-fresh only).
// Visual-only: never wraps stage.solids, never adds to stage.__extraSolids, engine constructors only.
export function createBiomeGraphics20(opts) {
    const { C, PB, stdMat, parentGroup, disposables, regMat, regGeo, stage, course, roadPos, frameAt, groundH, avoidSolids = [] } = opts;
    const PI = Math.PI, TAU = PI * 2;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const lerp = (a, b, t) => a + (b - a) * t;
    const rng = C.va(course === 'forest' ? 77123 : course === 'bavaria' ? 55219 : 31477);
    const startS = stage.startS || 60, finishS = stage.finishS || (stage.n - 200);
    const dsM = (stage.length || 7000) / (stage.n || 4500);

    const uOn = C.Ge.uBiomeGfxOn || (C.Ge.uBiomeGfxOn = { value: 1 });
    const uRainOn = { value: 1 };
    const uRainCam = { value: new C._t() };
    let sunSpriteRef = null;

    const rootGroup = new C.qs();
    rootGroup.name = 'biomeGraphics20_' + course;
    parentGroup.add(rootGroup);

    function sceneOf(o) {
        let p = o;
        while (p && p.parent) p = p.parent;
        return p && p.isScene ? p : null;
    }

    // Obstacles: tree trunks from stage.trees.data (stride 5), palms, houses, cows, existing static solids
    const treePts = [], hardCircles = [];
    {
        const tData = stage.trees && stage.trees.data;
        if (tData && tData.length) {
            const nT = stage.trees.n || Math.floor(tData.length / 5);
            for (let i = 0; i < nT; i++) {
                const tx = tData[i * 5], tz = tData[i * 5 + 2];
                if (Number.isFinite(tx) && Number.isFinite(tz)) treePts.push(tx, tz);
            }
        }
        for (const p of (stage.palmSpots || [])) hardCircles.push({ x: p.x, z: p.z, r: 2.2 });
        for (const h of (stage.houseSpots || [])) hardCircles.push({ x: h.x, z: h.z, r: 16 });
        for (const c of (stage.cowSpots || [])) hardCircles.push({ x: c.x, z: c.z, r: 4.5 });
        for (const s of avoidSolids || []) hardCircles.push({ x: s.x, z: s.z, r: (s.r || 3) + 3 });
    }
    const nTree = treePts.length / 2;
    const treesInCircle = (cx, cz, r) => {
        let n = 0;
        const r2 = r * r;
        for (let t = 0; t < nTree; t++) {
            const dx = treePts[t * 2] - cx, dz = treePts[t * 2 + 1] - cz;
            if (dx * dx + dz * dz < r2) n++;
        }
        return n;
    };

    const baseExtraSolidsLen = (stage.__extraSolids || []).length;

    // Shared planar pond builder (proven Sarvaz pattern, tinted per biome)
    const uReflAmt = { value: 1 };
    let rt = null, lakeMesh = null, lakeMat = null, mirCam = null, texMat = new C.Pe();
    let yLake = 0, pondCX = 0, pondCZ = 0, pondBlocked = -1, scenicCam = null, pondSpread = 0;
    const uLakeDeep = { value: new C._t(0.014, 0.065, 0.052) };
    const uLakeShallow = { value: new C._t(0.06, 0.2, 0.16) };
    const uLakeTint = { value: new C._t(0.9, 0.98, 1.02) };

    const lakeGroup = new C.qs();
    rootGroup.add(lakeGroup);

    function placePond(rLX, rLZ, minDistOff, waterColors) {
        const shapeW = (a) => 1 + 0.085 * Math.sin(3 * a + 1.3) + 0.045 * Math.cos(5 * a - 0.7);
        const radialNorm = (lx, lz) => {
            const a = Math.atan2(lz / rLZ, lx / rLX);
            return Math.hypot(lx / rLX, lz / rLZ) / shapeW(a);
        };
        let bestLake = null;
        for (let k = 0; k < 360; k++) {
            const frac = 0.06 + ((k * 47) % 360) / 360 * 0.88, side = k % 2 ? -1 : 1, distOff = minDistOff + (k % 5) * 11;
            const si = clamp(Math.round(lerp(startS, finishS, frac)), 0, stage.n - 1), hw = stage.hw[si] || 5;
            const p = roadPos(si, side * (hw + distOff)), f = frameAt(si), ux = f.tx, uz = f.tz, vx = -uz, vz = ux;
            let maxIn = -Infinity, minIn = Infinity;
            for (let gxOff = -rLX - 2; gxOff <= rLX + 2; gxOff += 3)
                for (let gzOff = -rLZ - 2; gzOff <= rLZ + 2; gzOff += 3) {
                    if (radialNorm(gxOff, gzOff) > 1.0) continue;
                    const h = groundH(p[0] + ux * gxOff + vx * gzOff, p[1] + uz * gxOff + vz * gzOff);
                    if (h > maxIn) maxIn = h;
                    if (h < minIn) minIn = h;
                }
            const wx = p[0], wz = p[1];
            let blocked = 0;
            for (let t = 0; t < nTree; t++) {
                const dx = treePts[t * 2] - wx, dz = treePts[t * 2 + 1] - wz;
                if (dx * dx + dz * dz > 40 * 40) continue;
                const lx = dx * ux + dz * uz, lz = dx * vx + dz * vz;
                if (radialNorm(lx, lz) <= 1.0) blocked++;
            }
            for (const hc of hardCircles) {
                const dx = hc.x - wx, dz = hc.z - wz, rr = Math.hypot(rLX, rLZ) + hc.r;
                if (dx * dx + dz * dz > rr * rr) continue;
                const lx = dx * ux + dz * uz, lz = dx * vx + dz * vz;
                if (radialNorm(lx, lz) <= 1.0 + hc.r / rLX * 0.85) blocked += 5;
            }
            const spread = maxIn - minIn;
            const score = blocked * 2000 + spread * 5 + distOff * 0.08;
            if (!bestLake || score < bestLake.score) bestLake = { x: wx, z: wz, ux, uz, vx, vz, maxIn, minIn, blocked, spread, score };
        }
        pondBlocked = bestLake.blocked;
        pondSpread = bestLake.spread;
        pondCX = bestLake.x; pondCZ = bestLake.z;
        yLake = bestLake.maxIn + 0.62;
        uLakeDeep.value.set(waterColors.deep[0], waterColors.deep[1], waterColors.deep[2]);
        uLakeShallow.value.set(waterColors.shallow[0], waterColors.shallow[1], waterColors.shallow[2]);
        uLakeTint.value.set(waterColors.tint[0], waterColors.tint[1], waterColors.tint[2]);

        const { ux, uz, vx, vz } = bestLake, nSeg = 104;
        const localXY = (i, rScale) => {
            const a = (i % nSeg) / nSeg * TAU, w = shapeW(a) * rScale;
            return [Math.cos(a) * rLX * w, Math.sin(a) * rLZ * w];
        };
        const worldPt = (lx, y, lz) => [pondCX + ux * lx + vx * lz, y, pondCZ + uz * lx + vz * lz];
        const pbShore = new PB();
        const pushUpTri = (a, b, c, col) => {
            const ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
            if (ny >= 0) pbShore.tri(a, b, c, col); else pbShore.tri(a, c, b, col);
        };
        const rings = [
            { r: 0.955, y: () => yLake - 0.55, col: [0.16, 0.24, 0.22] },
            { r: 1.005, y: () => yLake + 0.008, col: [0.42, 0.46, 0.38] },
            { r: 1.055, y: (x, z) => Math.max(yLake + 0.16, groundH(x, z) + 0.04), col: [0.56, 0.62, 0.42] },
            { r: 1.14, y: (x, z) => Math.max(yLake + 0.24, groundH(x, z) + 0.06), col: [0.42, 0.52, 0.30] },
            { r: 1.25, y: (x, z) => Math.max(yLake + 0.05, groundH(x, z) + 0.04), col: [0.40, 0.50, 0.28] },
            { r: 1.42, y: (x, z) => groundH(x, z) - 3.2, col: [0.38, 0.47, 0.27] },
        ];
        if (course === 'bavaria') {
            rings[1].col = [0.26, 0.32, 0.20];
            rings[2].col = [0.32, 0.44, 0.22];
            rings[3].col = [0.30, 0.43, 0.20];
            rings[4].col = [0.29, 0.41, 0.19];
            rings[5].col = [0.28, 0.40, 0.19];
        }
        const ringPts = rings.map((rg) => {
            const arr = [];
            for (let i = 0; i <= nSeg; i++) {
                const [lx, lz] = localXY(i, rg.r), w = worldPt(lx, 0, lz);
                arr.push([w[0], rg.y(w[0], w[2]), w[2]]);
            }
            return arr;
        });
        for (let ri = 0; ri < rings.length - 1; ri++)
            for (let i = 0; i < nSeg; i++) {
                const a0 = ringPts[ri][i], b0 = ringPts[ri + 1][i], b1 = ringPts[ri + 1][i + 1], a1 = ringPts[ri][i + 1];
                pushUpTri(a0, b0, b1, rings[ri].col);
                pushUpTri(a0, b1, a1, rings[ri].col);
            }
        const shoreMat = regMat(stdMat({ vertexColors: true, roughness: 0.86, side: C.Mi }, 'bg20Shore_' + course));
        const shoreGeo = regGeo(pbShore.build());
        const shoreMesh = new C.Xe(shoreGeo, shoreMat);
        shoreMesh.receiveShadow = true;
        lakeGroup.add(shoreMesh);

        // Lakeshore reeds + boulders for scale and shore richness (visual-only)
        const pbReed = new PB();
        for (let c = 0; c < 64; c++) {
            const a = (c / 64) * TAU;
            if (Math.sin(c * 3.7) > 0.35) continue;
            const [lx, lz] = localXY(Math.round(c / 64 * nSeg), 1.075), wp = worldPt(lx, 0, lz);
            const gy = groundH(wp[0], wp[2]);
            for (let s = 0; s < 7; s++) {
                const ox = (rng() - 0.5) * 2.1, oz = (rng() - 0.5) * 2.1, h = 1.1 + rng() * 0.85;
                pbReed.tube([[wp[0] + ox, gy - 0.2, wp[2] + oz], [wp[0] + ox + (rng() - 0.5) * 0.3, gy + h, wp[2] + oz + (rng() - 0.5) * 0.3]], [0.05, 0.015], 4, s % 3 ? 0x6c7d36 : 0x9c8d48, false);
            }
        }
        const reedMesh = new C.Xe(regGeo(pbReed.build()), regMat(stdMat({ vertexColors: true, roughness: 0.9, side: C.Mi }, 'bg20Reeds_' + course)));
        reedMesh.castShadow = true; reedMesh.receiveShadow = true;
        lakeGroup.add(reedMesh);

        const lp = [], lr = [], ln = [];
        for (let i = 0; i < nSeg; i++) {
            const [lx1, lz1] = localXY(i, 1.0), [lx2, lz2] = localXY(i + 1, 1.0);
            const p0 = [pondCX, yLake, pondCZ], p1 = worldPt(lx1, yLake, lz1), p2 = worldPt(lx2, yLake, lz2);
            const ny = (p1[2] - p0[2]) * (p2[0] - p0[0]) - (p1[0] - p0[0]) * (p2[2] - p0[2]);
            const ordered = ny >= 0 ? [[p0, 0], [p1, 1], [p2, 1]] : [[p0, 0], [p2, 1], [p1, 1]];
            for (const [pt, rr] of ordered) { lp.push(pt[0], yLake, pt[2]); lr.push(rr); ln.push(0, 1, 0); }
        }
        const lg = new C.Ci();
        lg.setAttribute('position', new C.qe(new Float32Array(lp), 3));
        lg.setAttribute('normal', new C.qe(new Float32Array(ln), 3));
        lg.setAttribute('aLakeR', new C.qe(new Float32Array(lr), 1));
        regGeo(lg);
        rt = new C.is(512, 512, { depthBuffer: true, stencilBuffer: false });
        rt.texture.generateMipmaps = false;
        disposables.push(rt);
        const uTexMat = { value: texMat }, tReflect = { value: rt.texture };

        lakeMat = stdMat({ color: 0xffffff, roughness: 0.08, metalness: 0.05, side: C.Mi }, 'bg20PondReflect_' + course, (sh) => {
            sh.uniforms.tReflect = tReflect;
            sh.uniforms.uTexMat = uTexMat;
            sh.uniforms.uReflAmt = uReflAmt;
            sh.uniforms.uBg20On = uOn;
            sh.uniforms.uLakeDeep = uLakeDeep;
            sh.uniforms.uLakeShallow = uLakeShallow;
            sh.uniforms.uLakeTint = uLakeTint;
            sh.uniforms.uTime = C.Ge.uTime;
            sh.vertexShader = sh.vertexShader
                .replace('#include <common>', '#include <common>\nattribute float aLakeR;\nuniform mat4 uTexMat;\nvarying vec4 vRefUv;\nvarying vec3 vLakeW;\nvarying float vLakeR;')
                .replace('#include <begin_vertex>', `#include <begin_vertex>
{ vec4 lw = modelMatrix * vec4(transformed, 1.0); vLakeW = lw.xyz; vRefUv = uTexMat * lw; vLakeR = aLakeR; }`);
            sh.fragmentShader = sh.fragmentShader
                .replace('#include <common>', `#include <common>
uniform sampler2D tReflect;
uniform float uReflAmt, uBg20On;
uniform vec3 uLakeDeep, uLakeShallow, uLakeTint;
varying vec4 vRefUv;
varying vec3 vLakeW;
varying float vLakeR;`)
                .replace('#include <opaque_fragment>', `{
    vec3 Vv = normalize(cameraPosition - vLakeW);
    float cosA = clamp(abs(Vv.y), 0.0, 1.0);
    float fres = pow(1.0 - cosA, 2.4);
    vec2 wave = vec2(
        sin(vLakeW.x * 0.38 + uTime * 0.85) + cos(vLakeW.z * 0.34 - uTime * 0.65) * 0.6,
        cos(vLakeW.x * 0.31 - uTime * 0.7) + sin(vLakeW.z * 0.47 + uTime * 1.05) * 0.5
    ) * 0.0026;
    vec2 ruv = clamp(vRefUv.xy / max(vRefUv.w, 1e-4) + wave, 0.003, 0.997);
    vec3 refl = texture2D(tReflect, ruv).rgb;
    vec3 waterC = mix(uLakeDeep, uLakeShallow, smoothstep(0.64, 1.0, vLakeR));
    vec3 skyF = mix(uLakeShallow * 1.4, vec3(0.55, 0.68, 0.86), clamp(fres, 0.0, 1.0));
    vec3 planC = mix(waterC, refl * uLakeTint, clamp(0.40 + 0.50 * fres, 0.0, 0.90));
    vec3 baseC = mix(waterC, skyF, clamp(0.38 + 0.42 * fres, 0.0, 0.85));
    vec3 col = mix(baseC, planC, clamp(uReflAmt, 0.0, 1.0));
    col += outgoingLight * 0.06;
    outgoingLight = mix(outgoingLight, col, uBg20On);
}
#include <opaque_fragment>`);
        });
        disposables.push(lakeMat);
        lakeMesh = new C.Xe(lg, lakeMat);
        lakeMesh.receiveShadow = false; lakeMesh.castShadow = false;
        lakeGroup.add(lakeMesh);

        // Scenic low camera: over the water toward dense trees / high backdrop
        let bestCam = null;
        for (let k = 0; k < 48; k++) {
            const a = (k / 48) * TAU, dx = Math.cos(a), dz = Math.sin(a);
            const cx = pondCX + dx * (rLX + 12), cz = pondCZ + dz * (rLX + 12);
            const cy = Math.max(yLake + 5.8, groundH(cx, cz) + 2.0);
            let corridorBlock = 0;
            for (let t = 0.1; t < 0.95; t += 0.08) {
                const gx = lerp(cx, pondCX, t), gz = lerp(cz, pondCZ, t), gy = lerp(cy, yLake, t);
                if (groundH(gx, gz) > gy + 0.35) corridorBlock++;
            }
            let backdrop = 0;
            for (const D of [90, 170, 320, 600]) {
                const mx = pondCX - dx * D, mz = pondCZ - dz * D;
                if (course === 'forest') backdrop += treesInCircle(mx, mz, 42) / (D / 90);
                else backdrop += (groundH(mx, mz) - yLake) * 2.2;
            }
            const lensTrees = treesInCircle(cx, cz, 11);
            const score = corridorBlock * 600 + lensTrees * 400 - backdrop * 3 + Math.abs(cy - (yLake + 5.8));
            if (!bestCam || score < bestCam.score) bestCam = { score, pos: [cx, cy, cz], target: [pondCX, yLake + 3.4, pondCZ] };
        }
        scenicCam = bestCam ? { pos: bestCam.pos.map((v) => +v.toFixed(2)), target: bestCam.target.map((v) => +v.toFixed(2)) } : null;
    }

    // Count helper
    let guardrailPosts = 0, guardrailRails = 0, boulderCount = 0, mistCount = 0, rayCount = 0, tunnelInfo = null, rainMesh = null, rainBaseCount = 0, sunDiscCount = 0;

    // ---------------- FOREST (Kaarnajoki) ----------------
    if (course === 'forest') {
        placePond(27, 19, 56, {
            deep: [0.018, 0.058, 0.048],
            shallow: [0.05, 0.16, 0.11],
            tint: [0.86, 0.97, 0.9],
        });

        // Mossy granite boulders along road verges and pond shore (no colliders)
        const pbRock = new PB();
        const rockTop = [0.19, 0.20, 0.21], rockBot = [0.10, 0.13, 0.09];
        const rockCol = (lx, ly) => {
            const k = clamp((ly + 0.6) / 1.2, 0, 1);
            return [lerp(rockBot[0], rockTop[0], k), lerp(rockBot[1], rockTop[1], k), lerp(rockBot[2], rockTop[2], k)];
        };
        const unitRock = regGeo(new C.Sc(1, 8, 6));
        const clears = (stage.trees && stage.trees.clear) || [];
        for (let k = 0; k < 220; k++) {
            const frac = 0.04 + rng() * 0.92, si = Math.round(lerp(startS, finishS, frac)), side = rng() < 0.5 ? -1 : 1;
            const hw = stage.hw[clamp(si, 0, stage.n - 1)] || 5, d = side * (hw + 7.5 + rng() * 14);
            const p = roadPos(si, d), px = p[0], pz = p[1];
            if (Math.hypot(px - pondCX, pz - pondCZ) < 44) continue;
            if (clears.some((cl) => (cl[0] - px) ** 2 + (cl[1] - pz) ** 2 < (cl[2] + 4) ** 2)) continue;
            if (hardCircles.some((hc) => (hc.x - px) ** 2 + (hc.z - pz) ** 2 < (hc.r + 2) ** 2)) continue;
            const gy = groundH(px, pz), sx = 1.1 + rng() * 1.6, sy = 0.45 + rng() * 0.55, sz = 1.0 + rng() * 1.5;
            pbRock.addGeo(unitRock, pbRock.mat(px, gy + sy * 0.35, pz, sx, sy, sz, rng() * TAU), 0xffffff, rockCol);
            boulderCount++;
        }
        const rockMesh = new C.Xe(regGeo(pbRock.build()), regMat(stdMat({ vertexColors: true, roughness: 0.88 }, 'forestG20Boulders')));
        rockMesh.castShadow = true; rockMesh.receiveShadow = true;
        rootGroup.add(rockMesh);

        // Ground mist banks (Bodennebel) + sun shafts (Sonnenstrahlen) in one quad mesh each
        const mPos = [], mUv = [], mSeed = [];
        for (let k = 0; k < 30; k++) {
            const frac = 0.05 + (k / 30) * 0.9, si = Math.round(lerp(startS, finishS, frac)), f = frameAt(si);
            const side = k % 2 ? -1 : 1, off = side * (12 + rng() * 22), p = roadPos(si, off);
            const cx = p[0], cz = p[1], cy = groundH(cx, cz) + 1.8, hwQ = 19 + rng() * 7, hhQ = 3.8 + rng() * 1.4;
            const yaw = Math.atan2(f.tx, f.tz), rx = Math.cos(yaw) * hwQ, rz = -Math.sin(yaw) * hwQ;
            const tl = [cx - rx, cy + hhQ, cz - rz], tr = [cx + rx, cy + hhQ, cz + rz], br = [cx + rx, cy - hhQ, cz + rz], bl = [cx - rx, cy - hhQ, cz - rz];
            const quad = [bl, tl, tr, bl, tr, br], uvs = [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]];
            for (let q = 0; q < 6; q++) { mPos.push(quad[q][0], quad[q][1], quad[q][2]); mUv.push(uvs[q][0], uvs[q][1]); mSeed.push(k * 0.73); }
            mistCount++;
        }
        const mGeo = new C.Ci();
        mGeo.setAttribute('position', new C.qe(new Float32Array(mPos), 3));
        mGeo.setAttribute('aGUv', new C.qe(new Float32Array(mUv), 2));
        mGeo.setAttribute('aSeed', new C.qe(new Float32Array(mSeed), 1));
        mGeo.computeBoundingSphere();
        regGeo(mGeo);
        const mistMat = regMat(stdMat({ color: 0xffffff, transparent: true, opacity: 1, depthWrite: false, roughness: 1, side: C.Mi }, 'forestG20Mist', (sh) => {
            sh.uniforms.uTime = C.Ge.uTime;
            sh.uniforms.uBg20On = uOn;
            sh.vertexShader = sh.vertexShader
                .replace('#include <common>', '#include <common>\nuniform float uTime;\nattribute vec2 aGUv;\nattribute float aSeed;\nvarying vec2 vGUv;\nvarying float vSeed;\nvarying vec3 vMW;')
                .replace('#include <begin_vertex>', `#include <begin_vertex>
transformed.x += sin(uTime * 0.16 + aSeed * 5.0) * 4.0;
transformed.z += cos(uTime * 0.12 + aSeed * 3.0) * 3.0;
vGUv = aGUv; vSeed = aSeed;
vMW = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
            sh.fragmentShader = sh.fragmentShader
                .replace('#include <common>', '#include <common>\nuniform float uBg20On;\nvarying vec2 vGUv;\nvarying float vSeed;\nvarying vec3 vMW;')
                .replace('#include <color_fragment>', `{

    vec2 c = (vGUv - 0.5) * vec2(2.0, 2.1);
    float r = dot(c, c);
    float wisp = 0.65 + 0.35 * sin(vGUv.x * 11.0 + vSeed * 4.0 + uTime * 0.35) * sin(vGUv.y * 5.0 - uTime * 0.22);
    diffuseColor.a = smoothstep(1.0, 0.05, r) * wisp * 0.16 * uBg20On;
}
#include <color_fragment>`)
                .replace('#include <opaque_fragment>', `{
    vec3 V = normalize(uCam - vMW);
    float back = pow(max(dot(-V, uSunDir), 0.0), 3.0);
    outgoingLight = mix(vec3(0.62, 0.70, 0.76), vec3(1.05, 0.86, 0.62), back * 0.75);
}
#include <opaque_fragment>`);
        }));
        const mistMesh = new C.Xe(mGeo, mistMat);
        mistMesh.renderOrder = 7;
        rootGroup.add(mistMesh);

        // Sun shafts: slanted tall soft quads leaning along sun rays through trees
        const sPos = [], sUv = [], sNorm = [], sSeed = [];
        const sunDirV = (C.Ge.uSunDir && C.Ge.uSunDir.value) || new C._t(0.5, 0.7, 0.3);
        for (let k = 0; k < 24; k++) {
            const frac = 0.04 + (k / 24) * 0.92, si = Math.round(lerp(startS, finishS, frac)), f = frameAt(si);
            const side = k % 2 ? -1 : 1, p = roadPos(si, side * (9 + rng() * 16));
            const bx = p[0], bz = p[1], by = groundH(bx, bz) + 0.5, H = 36 + rng() * 14;
            const dirX = sunDirV.x || 0.55, dirY = Math.max(0.45, sunDirV.y || 0.7), dirZ = sunDirV.z || 0.25;
            const dl = Math.hypot(dirX, dirY, dirZ) || 1;
            const topX = bx + (dirX / dl) * H * 0.85, topY = by + (dirY / dl) * H, topZ = bz + (dirZ / dl) * H * 0.85;
            const halfW = 2.4 + rng() * 2.6, yaw = k * 1.93 + rng();
            const rx = Math.cos(yaw) * halfW, rz = -Math.sin(yaw) * halfW;
            const tl = [topX - rx, topY, topZ - rz], tr = [topX + rx, topY, topZ + rz], br = [bx + rx, by, bz + rz], bl = [bx - rx, by, bz - rz];
            const quad = [bl, tl, tr, bl, tr, br], uvs = [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]];
            for (let q = 0; q < 6; q++) { sPos.push(quad[q][0], quad[q][1], quad[q][2]); sUv.push(uvs[q][0], uvs[q][1]); sNorm.push(rx, 0.001, rz); sSeed.push(k * 1.17); }
            rayCount++;
        }
        const sGeo = new C.Ci();
        sGeo.setAttribute('position', new C.qe(new Float32Array(sPos), 3));
        sGeo.setAttribute('aGUv', new C.qe(new Float32Array(sUv), 2));
        sGeo.setAttribute('aPerp', new C.qe(new Float32Array(sNorm), 3));
        sGeo.setAttribute('aSeed', new C.qe(new Float32Array(sSeed), 1));
        sGeo.computeBoundingSphere();
        regGeo(sGeo);
        const rayMat = regMat(stdMat({ color: 0xffffff, transparent: true, opacity: 1, depthWrite: false, roughness: 1, side: C.Mi }, 'forestG20SunRays', (sh) => {
            sh.uniforms.uTime = C.Ge.uTime;
            sh.uniforms.uBg20On = uOn;
            sh.vertexShader = sh.vertexShader
                .replace('#include <common>', '#include <common>\nattribute vec2 aGUv;\nattribute vec3 aPerp;\nattribute float aSeed;\nvarying vec2 vGUv;\nvarying float vSeed;\nvarying vec3 vPerpW;\nvarying vec3 vRayW;')
                .replace('#include <begin_vertex>', `#include <begin_vertex>
vGUv = aGUv; vSeed = aSeed; vPerpW = normalize(aPerp);
vRayW = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
            sh.fragmentShader = sh.fragmentShader
                .replace('#include <common>', '#include <common>\nuniform float uBg20On;\nvarying vec2 vGUv;\nvarying float vSeed;\nvarying vec3 vPerpW;\nvarying vec3 vRayW;')
                .replace('#include <color_fragment>', `{

    vec3 V = normalize(uCam - vRayW);
    float faceFade = pow(abs(dot(V, normalize(vec3(vPerpW.x, 0.0, vPerpW.z)))), 0.75);
    float sunAlign = pow(max(dot(-V, uSunDir), 0.0), 2.0);
    float horiz = sin(vGUv.x * 3.14159);
    float vert = smoothstep(0.0, 0.22, vGUv.y) * smoothstep(1.0, 0.55, vGUv.y);
    float shimmer = 0.8 + 0.2 * sin(uTime * 0.7 + vSeed * 6.0);
    diffuseColor.a = pow(horiz, 2.2) * vert * faceFade * (0.25 + 0.95 * sunAlign) * shimmer * 0.13 * uBg20On;
}
#include <color_fragment>`)
                .replace('#include <opaque_fragment>', `outgoingLight = vec3(1.15, 0.88, 0.52);\n#include <opaque_fragment>`);
        }));
        const rayMesh = new C.Xe(sGeo, rayMat);
        rayMesh.renderOrder = 8;
        rootGroup.add(rayMesh);
    }


    // ---------------- BAVARIA (Bavarian Alps) ----------------
    if (course === 'bavaria') {
        placePond(25, 17, 58, {
            deep: [0.012, 0.07, 0.095],
            shallow: [0.05, 0.26, 0.27],
            tint: [0.92, 1.0, 1.03],
        });

        // Metal guardrails along hairpins + reflector tabs (visual-only, no colliders)
        const pbGuard = new PB(), pbRefl = new PB();
        const nPts = stage.n;
        const curv = new Float32Array(nPts);
        for (let i = 2; i < nPts - 2; i++) {
            const cross = stage.tx[i - 1] * stage.tz[i + 1] - stage.tz[i - 1] * stage.tx[i + 1];
            const dot = stage.tx[i - 1] * stage.tx[i + 1] + stage.tz[i - 1] * stage.tz[i + 1];
            curv[i] = Math.atan2(cross, dot) / (2 * dsM);
        }
        const idxStep = Math.max(1, Math.round(3.8 / dsM));
        for (let i = Math.round(startS) + 10; i < Math.round(finishS) - 10; i += idxStep) {
            let kMax = 0, kSum = 0;
            for (let j = -idxStep; j <= idxStep; j++) { kMax = Math.max(kMax, Math.abs(curv[clamp(i + j, 0, nPts - 1)] || 0)); kSum += Math.abs(curv[clamp(i + j, 0, nPts - 1)] || 0); }
            if (kMax < 0.012) continue;
            const i2 = clamp(i + idxStep, 1, nPts - 2), hw1 = stage.hw[i] || 5, hw2 = stage.hw[i2] || 5;
            for (const side of [-1, 1]) {
                if (kMax < 0.028 && side === (curv[i] > 0 ? 1 : -1)) continue; // outside of bend primarily, both on hairpins
                const [x1, z1] = roadPos(i, side * (hw1 + 1.3)), [x2, z2] = roadPos(i2, side * (hw2 + 1.3));
                const g1 = groundH(x1, z1), g2 = groundH(x2, z2);
                const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
                if (len > 9.5 || len < 0.5) continue;
                const yawR = Math.atan2(dx, dz), tilt = Math.atan2(g2 - g1, len);
                pbGuard.box(x1, g1 + 0.34, z1, 0.13, 0.68, 0.13, 0x8b949c, yawR);
                guardrailPosts++;
                const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2, my = (g1 + g2) / 2 + 0.54;
                pbGuard.box(mx, my, mz, 0.12, 0.30, len + 0.12, 0xb6bec6, yawR, -tilt, 0);
                guardrailRails++;
                if (guardrailRails % 4 === 0) {
                    const rcol = side > 0 ? 0xd92b20 : 0xf5f5f0;
                    pbRefl.box(mx, my + 0.02, mz, 0.16, 0.11, 0.16, rcol, yawR);
                }
            }
        }
        const guardMat = regMat(stdMat({ vertexColors: true, roughness: 0.32, metalness: 0.72 }, 'bavariaG20Guardrail'));
        const guardMesh = new C.Xe(regGeo(pbGuard.build()), guardMat);
        guardMesh.castShadow = true; guardMesh.receiveShadow = true;
        rootGroup.add(guardMesh);
        if (guardrailRails) {
            const reflMat = regMat(stdMat({ vertexColors: true, roughness: 0.3, emissive: 0x331510, emissiveIntensity: 0.6 }, 'bavariaG20ReflTabs'));
            const reflMesh = new C.Xe(regGeo(pbRefl.build()), reflMat);
            rootGroup.add(reflMesh);
        }

        // Alpine tunnel / avalanche gallery: find straight low-curvature window away from pond
        const tunM = 128, tunStep = Math.max(1, Math.round(2.4 / dsM)), winIdx = Math.round(tunM / dsM);
        let bestWin = null;
        for (let c = Math.round(lerp(startS, finishS, 0.16)); c < Math.round(lerp(startS, finishS, 0.84)); c += winIdx / 4) {
            const i0 = clamp(Math.round(c - winIdx / 2), 5, nPts - 6), i1 = clamp(i0 + winIdx, 6, nPts - 5);
            const t0x = stage.tx[i0], t0z = stage.tz[i0], t1x = stage.tx[i1], t1z = stage.tz[i1];
            const bend = Math.abs(Math.atan2(t0x * t1z - t0z * t1x, t0x * t1x + t0z * t1z));
            const cx = stage.x[Math.round(c)], cz = stage.z[Math.round(c)];
            const pondDist = Math.hypot(cx - pondCX, cz - pondCZ);
            const score = bend * 1000 + (pondDist < 75 ? 800 : 0) + Math.abs(c - (startS + finishS) * 0.5) * 0.01;
            if (!bestWin || score < bestWin.score) bestWin = { score, i0, i1, bend, pondDist };
        }

        if (bestWin) {
            const { i0, i1 } = bestWin;
            const pbTun = new PB(), pbGlow = new PB(), pbPool = new PB();
            const ringsN = Math.ceil((i1 - i0) / tunStep);
            const nArch = 28;
            const R = 9.4, H = 6.8;
            const archPt = (si, k, rad, hgt) => {
                const a = PI - (k / nArch) * PI; // PI..0 left->right
                const off = Math.cos(a) * rad, h = Math.sin(a) * hgt;
                const p = roadPos(si, off);
                const gy = groundH(stage.x[si], stage.z[si]);
                return [p[0], gy + h, p[1]];
            };
            for (let r = 0; r < ringsN; r++) {
                const ia = i0 + r * tunStep, ib = Math.min(i1, ia + tunStep);
                for (let k = 0; k < nArch; k++) {
                    // inner lining (DoubleSide)
                    const a0 = archPt(ia, k, R, H), a1 = archPt(ia, k + 1, R, H), b1 = archPt(ib, k + 1, R, H), b0 = archPt(ib, k, R, H);
                    const col = k % 2 === 0 ? [0.075, 0.075, 0.08] : [0.10, 0.10, 0.11];
                    pbTun.tri(a0, b0, b1, col); pbTun.tri(a0, b1, a1, col);
                    // outer snow/rock hood (slightly above inner shell)
                    const c0 = archPt(ia, k, R + 1.5, H + 1.5), c1 = archPt(ia, k + 1, R + 1.5, H + 1.5), d1 = archPt(ib, k + 1, R + 1.5, H + 1.5), d0 = archPt(ib, k, R + 1.5, H + 1.5);
                    const sTop = Math.sin(PI - (k / nArch) * PI) > 0.55 ? [0.92, 0.95, 0.99] : [0.68, 0.70, 0.72];
                    pbTun.tri(c0, c1, d1, sTop); pbTun.tri(c0, d1, d0, sTop);
                }
                // vertical side walls inner + outer down to ground so no gap at base
                for (const kEnd of [0, nArch]) {
                    const iaP = archPt(ia, kEnd, R, H), ibP = archPt(ib, kEnd, R, H);
                    const gA = groundH(iaP[0], iaP[2]) - 1.5, gB = groundH(ibP[0], ibP[2]) - 1.5;
                    pbTun.tri([iaP[0], gA, iaP[2]], [ibP[0], gB, ibP[2]], ibP, [0.34, 0.33, 0.31]);
                    pbTun.tri([iaP[0], gA, iaP[2]], ibP, iaP, [0.34, 0.33, 0.31]);
                }
            }
            // Portal stone arches + wing walls at i0 and i1
            const buildPortal = (si) => {
                for (let k = 0; k < nArch; k++) {
                    const a = PI - (k / nArch) * PI, b = PI - ((k + 1) / nArch) * PI;
                    const pA = archPt(si, k, R, H), pB = archPt(si, k + 1, R, H);
                    const oA = archPt(si, k, R + 2.6, H + 2.6), oB = archPt(si, k + 1, R + 2.6, H + 2.6);
                    const iA = archPt(si, k, R - 0.6, H - 0.6), iB = archPt(si, k + 1, R - 0.6, H - 0.6);
                    pbTun.quad(pA, oA, oB, pB, 0xeae4d8);
                    pbTun.quad(iA, iB, pB, pA, 0xd8d0c4);
                }
                // wing walls left and right to ground
                for (const side of [-1, 1]) {
                    const pIn = roadPos(si, side * R), pOut = roadPos(si, side * (R + 7));
                    const yInTop = groundH(stage.x[si], stage.z[si]) + 5.2, yOutTop = groundH(pOut[0], pOut[1]) + 3.4;
                    pbTun.quad([pIn[0], yInTop, pIn[1]], [pOut[0], yOutTop, pOut[1]], [pOut[0], groundH(pOut[0], pOut[1]) - 2.5, pOut[1]], [pIn[0], groundH(pIn[0], pIn[1]) - 2.5, pIn[1]], 0xd6cfc2);
                    pbTun.quad([pIn[0], yInTop + 0.4, pIn[1]], [pOut[0], yOutTop + 0.4, pOut[1]], [pOut[0], yOutTop, pOut[1]], [pIn[0], yInTop, pIn[1]], 0xeae5db);
                }
            };
            buildPortal(i0);
            buildPortal(i1);
            for (const pSi of [i0, i1]) {
                const gyP = groundH(stage.x[pSi], stage.z[pSi]), pcP = roadPos(pSi, 0), yawP = Math.atan2(stage.tx[pSi], stage.tz[pSi]);
                pbTun.box(pcP[0], gyP + H + 1.85, pcP[1], 4.6, 0.95, 0.25, 0x1d3b63, yawP);
                pbTun.box(pcP[0], gyP + H + 1.85, pcP[1], 4.9, 1.15, 0.18, 0xf2f2ee, yawP);
            }

            // Warm tunnel lamps along ceiling shoulders + soft light pools on road surface
            for (let m = 8; m < tunM - 6; m += 11) {
                const si = Math.round(i0 + m / dsM), gy = groundH(stage.x[si], stage.z[si]);
                for (const side of [-1, 1]) {
                    const p = roadPos(si, side * 3.1), p2 = roadPos(si + Math.max(1, Math.round(2.2 / dsM)), side * 3.1);
                    const dx = p2[0] - p[0], dz = p2[1] - p[1], yawR = Math.atan2(dx, dz);
                    pbGlow.box((p[0] + p2[0]) / 2, gy + 5.35, (p[1] + p2[1]) / 2, 0.35, 0.22, 2.2, 0xffd79a, yawR);
                }
                const pc = roadPos(si, 0), yawC = Math.atan2(stage.tx[si], stage.tz[si]);
                pbPool.box(pc[0], gy + 0.06, pc[1], 11, 0.02, 9, 0xffc070, yawC);
            }
            const tunMat = regMat(stdMat({ vertexColors: true, roughness: 0.88, side: C.Mi }, 'bavariaG20Tunnel'));
            const tunMesh = new C.Xe(regGeo(pbTun.build()), tunMat);
            tunMesh.castShadow = false; tunMesh.receiveShadow = false;
            rootGroup.add(tunMesh);

            const glowMat = regMat(stdMat({ color: 0xffe2b0, emissive: 0xffb35c, emissiveIntensity: 2.2, roughness: 0.4 }, 'bavariaG20Lamps'));
            const glowMesh = new C.Xe(regGeo(pbGlow.build()), glowMat);
            rootGroup.add(glowMesh);

            const poolMat = regMat(stdMat({ vertexColors: true, transparent: true, opacity: 0.13, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }, 'bavariaG20LightPools'));
            const poolMesh = new C.Xe(regGeo(pbPool.build()), poolMat);
            poolMesh.renderOrder = 4;
            rootGroup.add(poolMesh);

            const midI = Math.round((i0 + i1) / 2), s0m = i0 * dsM, s1m = i1 * dsM;
            const roadY0 = groundH(stage.x[i0], stage.z[i0]);
            const preP = roadPos(clamp(i0 - Math.round(42 / dsM), 2, nPts - 3), 1.5), preY = groundH(preP[0], preP[1]);
            tunnelInfo = {
                s0: +s0m.toFixed(1), s1: +s1m.toFixed(1), lengthM: tunM, bendRad: +bestWin.bend.toFixed(4),
                center: { x: +stage.x[midI].toFixed(1), y: +groundH(stage.x[midI], stage.z[midI]).toFixed(1), z: +stage.z[midI].toFixed(1) },
                innerHalfWidth: R, innerHeight: H,
                portalCam: { pos: [preP[0], preY + 2.3, preP[1]], target: [stage.x[i0], roadY0 + 2.8, stage.z[i0]] },
            };
        }
    }

    // ---------------- SRI LANKA (Colombo - Galle) ----------------
    if (course === 'srilanka') {
        // GPU tropical rain streaks around camera in one static BufferGeometry (aRainOff per drop)
        const rp = [], ru = [], rn = [], ro = [];
        const RAIN_MAX = 760;
        for (let d = 0; d < RAIN_MAX; d++) {
            const ox = rng() * 64, oy = rng() * 26, oz = rng() * 64;
            const corners = [[-0.026, -0.36, 0, 0], [0.026, -0.36, 1, 0], [0.026, 0.36, 1, 1], [-0.026, -0.36, 0, 0], [0.026, 0.36, 1, 1], [-0.026, 0.36, 0, 1]];
            for (const [cxq, cyq, uuq, uvq] of corners) {
                rp.push(cxq, cyq, 0);
                ru.push(uuq, uvq);
                rn.push(0, 0, 1);
                ro.push(ox, oy, oz);
            }
        }
        const quadG = new C.Ci();
        quadG.setAttribute('position', new C.qe(new Float32Array(rp), 3));
        quadG.setAttribute('aRainUv', new C.qe(new Float32Array(ru), 2));
        quadG.setAttribute('normal', new C.qe(new Float32Array(rn), 3));
        quadG.setAttribute('aRainOff', new C.qe(new Float32Array(ro), 3));
        regGeo(quadG);

        const rainMat = regMat(stdMat({ color: 0xd8e8f4, transparent: true, opacity: 1, depthWrite: false, roughness: 1, side: C.Mi }, 'srilankaG20RainV2', (sh) => {
            sh.uniforms.uTime = C.Ge.uTime;
            sh.uniforms.uBg20On = uOn;
            sh.uniforms.uRainOn = uRainOn;
            sh.uniforms.uRainCam = uRainCam;
            sh.vertexShader = sh.vertexShader
                .replace('#include <common>', `#include <common>
uniform float uTime, uRainOn;
attribute vec2 aRainUv;
attribute vec3 aRainOff;
uniform vec3 uRainCam;
varying vec2 vRainUv;
varying float vCamDist;`)
                .replace('#include <begin_vertex>', `vec3 transformed;
{
    float boxW = 64.0, boxH = 26.0;
    float fy = mod(aRainOff.y - uTime * 19.5, boxH);
    vec2 fxz = mod(aRainOff.xz + vec2(uTime * 1.9, uTime * 0.7), vec2(boxW));
    vec3 center = vec3(uRainCam.x + fxz.x - boxW * 0.5, uRainCam.y - 5.0 + fy, uRainCam.z + fxz.y - boxW * 0.5);
    vec3 toCam = uRainCam - center; toCam.y = 0.0;
    float tl = length(toCam);
    vec3 right = tl > 0.05 ? vec3(-toCam.z / tl, 0.0, toCam.x / tl) : vec3(1.0, 0.0, 0.0);
    vec3 fallDir = normalize(vec3(-1.9, 19.5, -0.7));
    transformed = center + right * position.x * 1.6 + fallDir * position.y * 2.1;
    vRainUv = aRainUv;
    vCamDist = length(transformed - uRainCam);
}`);
            sh.fragmentShader = sh.fragmentShader
                .replace('#include <common>', '#include <common>\nuniform float uBg20On, uRainOn;\nvarying vec2 vRainUv;\nvarying float vCamDist;')
                .replace('#include <color_fragment>', `{
    float fade = smoothstep(2.5, 6.0, vCamDist) * (1.0 - smoothstep(26.0, 36.0, vCamDist));
    float stripe = 1.0 - abs(vRainUv.x - 0.5) * 1.4;
    diffuseColor.a = fade * stripe * 0.42 * uBg20On * uRainOn;
}
#include <color_fragment>`)
                .replace('#include <opaque_fragment>', `outgoingLight = vec3(1.18, 1.26, 1.38);
#include <opaque_fragment>`);
        }));

        rainMesh = new C.Xe(quadG, rainMat);
        rainMesh.frustumCulled = false;
        rainMesh.castShadow = false; rainMesh.receiveShadow = false;
        rainMesh.renderOrder = 12;
        rainBaseCount = RAIN_MAX;
        quadG.setDrawRange(0, RAIN_MAX * 6);
        rootGroup.add(rainMesh);

        // Big tropical sunset sun disc + halo low over Indian Ocean horizon (east = +X seaward)
        const sunGeo = new C.Ci();
        sunGeo.setAttribute('position', new C.qe(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
        sunGeo.setAttribute('uv', new C.qe(new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]), 2));
        regGeo(sunGeo);
        const sunMat = regMat(new C.rn({ color: 0xffffff, transparent: true, opacity: 1, depthWrite: false, depthTest: false, roughness: 1, side: C.Mi }));
        sunMat.customProgramCacheKey = () => 'srilankaG20SunsetDisc';
        sunMat.onBeforeCompile = (sh) => {
            sh.uniforms.uBg20On = uOn;
            sh.vertexShader = sh.vertexShader
                .replace('#include <common>', '#include <common>\nvarying vec2 vSunUv;')
                .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSunUv = uv;');
            sh.fragmentShader = sh.fragmentShader
                .replace('#include <common>', '#include <common>\nuniform float uBg20On;\nvarying vec2 vSunUv;')
                .replace('#include <color_fragment>', `{

    float r = length((vSunUv - 0.5) * 2.0);
    float disc = smoothstep(0.285, 0.245, r);
    float corona = pow(max(0.0, 1.0 - r), 2.6);
    diffuseColor.a = clamp(disc * 0.96 + corona * 0.26, 0.0, 1.0) * uBg20On;
}
#include <color_fragment>`)
                .replace('#include <opaque_fragment>', `float sr = length((vSunUv - 0.5) * 2.0); outgoingLight = mix(vec3(1.05, 0.28, 0.05), vec3(1.85, 1.05, 0.28), smoothstep(0.29, 0.06, sr));
#include <opaque_fragment>`);
        };
        const sunSprite = new C.Xe(sunGeo, sunMat);
        sunSprite.scale.set(520, 520, 1);
        sunSprite.frustumCulled = false;
        sunSprite.renderOrder = 15;
        sunSprite.name = 'g20SunsetSun';
        rootGroup.add(sunSprite);
        sunDiscCount = 1;
        sunSpriteRef = sunSprite;
    }

    // Planar reflection pass & per-frame updates
    let externalCam = null;
    let on = true, frameNo = 0, reflRenders = 0, reflSkips = 0, qualitySeen = '', lastReflErr = null, lastCamDiag = null;
    const viewP = new C._t(), viewT = new C._t(), upV = new C._t();

    function setEnabled(v) {
        on = !!v;
        uOn.value = on ? 1 : 0;
        rootGroup.visible = on;
    }

    function setRain(v) {
        uRainOn.value = v ? 1 : 0;
        if (rainMesh) rainMesh.visible = on && !!v;
    }

    function runPlanarPass(cam) {
        const renderer = (typeof window !== 'undefined' && window.rally && window.rally.g && window.rally.g.renderer) || null, rootScene = sceneOf(rootGroup);
        if (!renderer || !rootScene || !cam) { reflSkips++; return false; }
        const ce = cam.matrixWorld.elements;
        const camPosX = ce[12], camPosY = ce[13], camPosZ = ce[14];
        if (!mirCam) mirCam = cam.clone();
        mirCam.parent = null;
        viewP.set(camPosX, 2 * yLake - camPosY, camPosZ);
        const fxw = -ce[8], fyw = -ce[9], fzw = -ce[10];
        viewT.set(camPosX + fxw * 20, 2 * yLake - (camPosY + fyw * 20), camPosZ + fzw * 20);
        upV.set(ce[4], -ce[5], ce[6]);
        mirCam.position.copy(viewP);
        mirCam.up.copy(upV);
        mirCam.lookAt(viewT);
        mirCam.far = cam.far || 1000;
        mirCam.near = cam.near || 0.2;
        mirCam.updateMatrixWorld(true);
        mirCam.projectionMatrix.copy(cam.projectionMatrix);
        mirCam.projectionMatrixInverse.copy(mirCam.projectionMatrix).invert();

        texMat.set(
            0.5, 0.0, 0.0, 0.5,
            0.0, 0.5, 0.0, 0.5,
            0.0, 0.0, 0.5, 0.5,
            0.0, 0.0, 0.0, 1.0
        );
        texMat.multiply(mirCam.projectionMatrix);
        texMat.multiply(mirCam.matrixWorldInverse);

        const me = mirCam.matrixWorldInverse.elements, pe = mirCam.projectionMatrix.elements;
        const nXv = me[4], nYv = me[5], nZv = me[6];
        const pXv = me[0] * pondCX + me[4] * yLake + me[8] * pondCZ + me[12];
        const pYv = me[1] * pondCX + me[5] * yLake + me[9] * pondCZ + me[13];
        const pZv = me[2] * pondCX + me[6] * yLake + me[10] * pondCZ + me[14];
        let cX = nXv, cY = nYv, cZ = nZv, cW = -(nXv * pXv + nYv * pYv + nZv * pZv);
        const aXv = me[0] * pondCX + me[4] * (yLake + 10) + me[8] * pondCZ + me[12];
        const aYv = me[1] * pondCX + me[5] * (yLake + 10) + me[9] * pondCZ + me[13];
        const aZv = me[2] * pondCX + me[6] * (yLake + 10) + me[10] * pondCZ + me[14];
        if (cX * aXv + cY * aYv + cZ * aZv + cW < 0) { cX = -cX; cY = -cY; cZ = -cZ; cW = -cW; }
        const qX = (Math.sign(cX) + pe[8]) / pe[0];
        const qY = (Math.sign(cY) + pe[9]) / pe[5];
        const qZ = -1.0;
        const qW = (1.0 + pe[10]) / pe[14];
        const scale = 2.0 / (cX * qX + cY * qY + cZ * qZ + cW * qW);
        if (!Number.isFinite(scale) || scale <= 0) {
            mirCam.projectionMatrix.copy(cam.projectionMatrix);
        } else {
            pe[2] = cX * scale;
            pe[6] = cY * scale;
            pe[10] = cZ * scale + 1.0 - 0.003;
            pe[14] = cW * scale;
            mirCam.projectionMatrixInverse.copy(mirCam.projectionMatrix).invert();
        }

        const prevTarget = renderer.getRenderTarget ? renderer.getRenderTarget() : null;
        const prevShadowAuto = renderer.shadowMap ? renderer.shadowMap.autoUpdate : true;
        try {
            lakeMesh.visible = false;
            if (renderer.shadowMap) renderer.shadowMap.autoUpdate = false;
            renderer.setRenderTarget(rt);
            if (renderer.clear) renderer.clear();
            renderer.render(rootScene, mirCam);
            reflRenders++;
            return true;
        } catch (e) {
            reflSkips++;
            lastReflErr = String((e && e.message) || e).slice(0, 180);
            return false;
        } finally {
            renderer.setRenderTarget(prevTarget || null);
            if (renderer.shadowMap) renderer.shadowMap.autoUpdate = prevShadowAuto;
            lakeMesh.visible = true;
        }
    }

    function syncCam(cam) {
        if (!cam || !cam.matrixWorld) return;
        cam.updateMatrixWorld();
        const cPos = cam.matrixWorld.elements;
        uRainCam.value.set(cPos[12], cPos[13], cPos[14]);
        if (sunSpriteRef) {
            const cx = cPos[12], cy = cPos[13], cz = cPos[14];
            const sd = (C.Ge.uSunDir && C.Ge.uSunDir.value) || { x: 0.8, z: 0.2 };
            let hx = sd.x, hz = sd.z || 0;
            if (Math.hypot(hx, hz) < 0.1) { hx = 1; hz = 0.2; }
            const hl = Math.hypot(hx, hz);
            hx /= hl; hz /= hl;
            sunSpriteRef.position.set(cx + hx * 3200, cy + 86, cz + hz * 3200);
            sunSpriteRef.lookAt(cx, cy, cz);
            sunSpriteRef.updateMatrixWorld();
        }
    }

    function update(dt, cam) {
        frameNo++;
        const rallyG = (typeof window !== 'undefined' && window.rally && window.rally.g) || {};
        const rcam = externalCam || cam || rallyG.camera;
        syncCam(rcam);
        const cPos = rcam && rcam.matrixWorld ? rcam.matrixWorld.elements : null;

        if (!on) return;

        if (rainMesh) {
            const qn = (rallyG.quality && rallyG.quality.name) || 'high';
            const rc = (qn === 'mobile' || qn === 'low') ? 180 : qn === 'medium' ? 360 : rainBaseCount;
            rainMesh.geometry.setDrawRange(0, rc * 6);
        }

        const qname = (rallyG.quality && rallyG.quality.name) || 'high';
        qualitySeen = qname;
        const allowPlanar = qname !== 'mobile' && qname !== 'low';
        if (!allowPlanar) {
            uReflAmt.value = 0;
            if (lakeMesh) reflSkips++;
            return;
        }
        if (!lakeMesh || !rcam) { uReflAmt.value = 0; return; }
        const ce = rcam.matrixWorld.elements;
        const dist = Math.hypot(ce[12] - pondCX, ce[13] - yLake, ce[14] - pondCZ);
        lastCamDiag = { camX: +ce[12].toFixed(1), camY: +ce[13].toFixed(2), camZ: +ce[14].toFixed(1), yLake: +yLake.toFixed(2), dist: +dist.toFixed(1), frameNo, quality: qname };
        uReflAmt.value = 1;
        if (dist > 420 || ce[13] < yLake + 0.3) { reflSkips++; return; }
        const step = qname === 'medium' ? 3 : 2;
        if (frameNo % step !== 0) { reflSkips++; return; }
        runPlanarPass(rcam);
    }

    function planarNow(cam) {
        if (!cam) return false;
        cam.updateMatrixWorld(true);
        syncCam(cam);
        if (!on || !lakeMesh) return false;
        uReflAmt.value = 1;
        return runPlanarPass(cam);
    }

    function stats() {
        const addedSolids = (stage.__extraSolids || []).length - baseExtraSolidsLen;
        return {
            course,
            on,
            rainOn: uRainOn.value > 0.5,
            rainCount: rainMesh ? (rainMesh.geometry.drawRange.count / 6) : 0,
            rainBaseCount,
            pond: !!lakeMesh,
            pondPos: lakeMesh ? { x: Math.round(pondCX), y: +yLake.toFixed(2), z: Math.round(pondCZ) } : null,
            pondBlocked,
            pondSpread: +pondSpread.toFixed(2),
            scenicCam,
            reflectionQuality: qualitySeen,
            planarAllowed: qualitySeen !== 'mobile' && qualitySeen !== 'low',
            reflAmt: uReflAmt.value,
            reflRenders,
            reflSkips,
            lastReflErr,
            lastCamDiag,
            guardrailPosts, guardrailRails,
            boulderCount, mistCount, rayCount, sunDiscCount,
            tunnel: tunnelInfo,
            solidsAddedByGfx20: addedSolids,
            wrapped: !!stage.__extraWrap,
            extraSolidsCount: (stage.__extraSolids || []).length,
            rootChildren: rootGroup.children.length,
            rootVisible: rootGroup.visible,
        };
    }

    return { update, setEnabled, isEnabled: () => on, setRain, planarNow, setExternalCam: (c) => { externalCam = c || null; }, stats };
}
