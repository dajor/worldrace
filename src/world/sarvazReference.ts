// @ts-nocheck
// Col de Sarvaz – Graphics 2.0 reference extras (visual-only, non-fresh only).
// Uses engine constructors only. Never touches terrain collision or stage.solids.
export function createSarvazExtras(opts) {
    const { C, PB, stdMat, parentGroup, disposables, regMat, regGeo, stage, atOffset, frameAt, terr, scene: optScene } = opts;
    const PI = Math.PI, TAU = PI * 2;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const lerp = (a, b, t) => a + (b - a) * t;
    const dsM = (stage.length || 7000) / (stage.n || 4500);
    const startS = stage.startS || 60, finishS = stage.finishS || (stage.n - 200);
    const uOn = C.Ge.uSarvazSnow || (C.Ge.uSarvazSnow = { value: 1 });

    const refGroup = new C.qs();
    refGroup.name = 'sarvazRefGraphics2';
    parentGroup.add(refGroup);

    // ---------- 1. Deep wind-carved snowbanks along verges + lake shore ----------
    const unitSphere = regGeo(new C.Sc(1, 12, 8));
    const pbBanks = new PB(), rng = C.va(424242);
    const whiteTop = [0.96, 0.98, 1.0], blueBase = [0.74, 0.84, 0.96];
    const bankColor = (lx, ly) => {
        const k = clamp((ly + 0.7) / 1.4, 0, 1);
        return [lerp(blueBase[0], whiteTop[0], k), lerp(blueBase[1], whiteTop[1], k), lerp(blueBase[2], whiteTop[2], k)];
    };
    for (let d = startS + 20; d < finishS - 20; d += 14) {
        const f = frameAt(d), hw = stage.hw[clamp(Math.round(d), 0, stage.n - 1)] || 5;
        const yaw = Math.atan2(f.tx, f.tz) + PI / 2;
        for (const side of [-1, 1]) {
            if (rng() < 0.3) continue;
            const p = atOffset(d, side * (hw + 4.3 + rng() * 0.9)), gy = terr(p.x, p.z);
            const ry = 0.5 + rng() * 0.35;
            pbBanks.addGeo(unitSphere, pbBanks.mat(p.x, gy - 0.3, p.z, 8.8, ry, 2.1 + rng() * 0.5, yaw), 0xffffff, bankColor);
        }
    }

    // ---------- 2. Summit viewpoint platform ("Aussichtspunkt Col de Sarvaz") ----------
    let vpPos = null;
    {
        const spanA = Math.round(lerp(startS, finishS, 0.2)), spanB = Math.round(lerp(startS, finishS, 0.8));
        let sumI = spanA;
        for (let i = spanA; i < spanB; i++) if (stage.y[i] > stage.y[sumI]) sumI = i;
        const f = frameAt(sumI), p = atOffset(sumI, -(stage.hw[sumI] + 23));
        const yaw = Math.atan2(-p.x + f.cx, -p.z + f.cz);
        const c = Math.cos(yaw), s = Math.sin(yaw), local = (lx, lz) => [p.x + lx * c + lz * s, p.z - lx * s + lz * c];
        let minG = Infinity;
        for (const [lx, lz] of [[-6, -3.5], [6, -3.5], [-6, 3.5], [6, 3.5], [0, 0]]) {
            const [gx, gz] = local(lx, lz);
            minG = Math.min(minG, terr(gx, gz));
        }
        const deckY = Math.max(minG + 0.6, terr(p.x, p.z) + 0.5);
        const boxL = (lx, ly, lz, sx, sy, sz, col) => {
            const [wx, wz] = local(lx, lz);
            pbBanks.box(wx, deckY + ly, wz, sx, sy, sz, col, yaw);
        };
        boxL(0, -0.15, 0, 12.2, 0.32, 7.2, 0x7a5533);
        boxL(0, 0.04, 0, 12.3, 0.08, 7.3, 0xeef5fc);
        for (const lx of [-5.6, -2.8, 0, 2.8, 5.6])
            for (const lz of [-3.2, 3.2]) {
                const [wx, wz] = local(lx, lz), g = terr(wx, wz);
                pbBanks.tube([[wx, g - 0.6, wz], [wx, deckY, wz]], [0.16, 0.16], 6, 0x5c3e23, false);
            }
        for (const side of [-1, 1]) {
            boxL(side * 5.9, 0.62, 0, 0.16, 1.25, 7.0, 0x6e4b2c);
            boxL(side * 5.9, 1.26, 0, 0.22, 0.12, 7.2, 0x9a7046);
        }
        boxL(0, 0.62, -3.45, 11.8, 1.25, 0.16, 0x6e4b2c);
        boxL(0, 1.26, -3.45, 12.2, 0.12, 0.24, 0x9a7046);
        for (const lx of [-2.8, 2.8]) boxL(lx, 0.35, 2.1, 3.6, 0.12, 0.6, 0x8b633b), boxL(lx, 0.15, 2.1, 3.4, 0.3, 0.15, 0x5c3e23);
        // Alpine pass sign with white mountain emblem
        boxL(0, 2.4, -3.35, 0.18, 3.0, 0.18, 0x5c3e23);
        boxL(0, 3.4, -3.25, 4.2, 1.35, 0.16, 0x1f5fa8);
        const [sx, sz] = local(-1.0, -3.15), [sx2, sz2] = local(1.0, -3.15);
        pbBanks.tri([sx, deckY + 2.95, sz], [sx + 0.55, deckY + 3.65, sz], [sx + 1.1, deckY + 2.95, sz], 0xf5f9ff);
        pbBanks.tri([sx2, deckY + 2.95, sz2], [sx2 - 0.6, deckY + 3.85, sz2], [sx2 + 0.6, deckY + 3.45, sz2], 0xf5f9ff);
        // Two red-white flags at wind angle
        for (const lx of [-5.3, 5.3]) {
            const [fx, fz] = local(lx, -3.0);
            pbBanks.tube([[fx, deckY, fz], [fx, deckY + 6.4, fz]], [0.07, 0.055], 6, 0xe8ecf0, true);
            for (let b = 0; b < 3; b++)
                pbBanks.quad([fx, deckY + 6.3 - b * 0.4, fz], [fx + 0.45, deckY + 6.2 - b * 0.4, fz + 0.5], [fx + 0.45, deckY + 5.8 - b * 0.4, fz + 0.5], [fx, deckY + 5.9 - b * 0.4, fz], b % 2 ? 0xf5f5f0 : 0xd82622);
        }
        vpPos = { x: p.x, y: deckY, z: p.z, yaw, sumI };
    }

    // ---------- 3. Scenic mountain tarn ("Lac de Sarvaz") with planar reflection ----------
    // Exact tree positions from stage.trees.data (stride 5: x,y,z,scale,yaw)
    const treePos = [];
    {
        const trObj = stage.trees || {}, tData = trObj.data;
        if (tData && tData.length) {
            const nT = trObj.n || Math.floor(tData.length / 5);
            for (let i = 0; i < nT; i++) {
                const tx = tData[i * 5], tz = tData[i * 5 + 2];
                if (Number.isFinite(tx) && Number.isFinite(tz)) treePos.push(tx, tz);
            }
        }
    }
    const nTree = treePos.length / 2;
    const rLX = 28, rLZ = 19;
    const shapeW = (a) => 1 + 0.085 * Math.sin(3 * a + 1.3) + 0.045 * Math.cos(5 * a - 0.7);
    const radialNorm = (lx, lz) => {
        const a = Math.atan2(lz / rLZ, lx / rLX);
        return Math.hypot(lx / rLX, lz / rLZ) / shapeW(a);
    };

    let bestLake = null;
    for (let k = 0; k < 380; k++) {
        const frac = 0.05 + ((k * 53) % 380) / 380 * 0.90, side = k % 2 ? -1 : 1, distOff = 48 + (k % 5) * 11;
        const si = Math.round(lerp(startS, finishS, frac)), hw = stage.hw[clamp(si, 0, stage.n - 1)] || 5, p = atOffset(si, side * (hw + distOff));
        const f = frameAt(si), ux = f.tx, uz = f.tz, vx = -uz, vz = ux;
        let maxIn = -Infinity, minIn = Infinity;
        for (let gxOff = -rLX - 2; gxOff <= rLX + 2; gxOff += 3)
            for (let gzOff = -rLZ - 2; gzOff <= rLZ + 2; gzOff += 3) {
                if (radialNorm(gxOff, gzOff) > 1.0) continue;
                const h = terr(p.x + ux * gxOff + vx * gzOff, p.z + uz * gxOff + vz * gzOff);
                if (h > maxIn) maxIn = h;
                if (h < minIn) minIn = h;
            }
        // Exact trunk-inside-water check (all trees within bounding radius 36m)
        let blocked = 0;
        for (let t = 0; t < nTree; t++) {
            const dx = treePos[t * 2] - p.x, dz = treePos[t * 2 + 1] - p.z;
            if (dx * dx + dz * dz > 36 * 36) continue;
            const lx = dx * ux + dz * uz, lz = dx * vx + dz * vz;
            if (radialNorm(lx, lz) <= 1.0) blocked++;
        }
        const spread = maxIn - minIn;
        const score = blocked * 2000 + spread * 5 + distOff * 0.06;
        if (!bestLake || score < bestLake.score) bestLake = { x: p.x, z: p.z, ux, uz, vx, vz, maxIn, minIn, blocked, spread, score };
    }

    const pbShore = new PB();
    let yLake = 0, lakeCX = 0, lakeCZ = 0;
    let exactBlockedTrees = -1, scenicCam = null;
    const lakeGroup = new C.qs();
    refGroup.add(lakeGroup);
    let lakeMesh = null, lakeMat = null, rt = null, texMat = new C.Pe(), mirCam = null, lakeCenterV = new C._t();
    const uReflAmt = { value: 1 };

    if (bestLake) {
        lakeCX = bestLake.x; lakeCZ = bestLake.z;
        yLake = bestLake.maxIn + 0.65;
        const { ux, uz, vx, vz } = bestLake;
        exactBlockedTrees = bestLake.blocked;
        const nSeg = 112;
        const localXY = (i, rScale) => {
            const a = (i % nSeg) / nSeg * TAU, w = shapeW(a) * rScale;
            return [Math.cos(a) * rLX * w, Math.sin(a) * rLZ * w];
        };
        const worldPt = (lx, y, lz) => [lakeCX + ux * lx + vx * lz, y, lakeCZ + uz * lx + vz * lz];
        const pushUpTri = (a, b, c, col) => {
            const ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
            if (ny >= 0) pbShore.tri(a, b, c, col); else pbShore.tri(a, c, b, col);
        };
        // Shore profile from underwater lip -> waterline -> snow bank -> terrain -> buried deep skirt
        const rings = [
            { r: 0.955, y: (x, z) => yLake - 0.55, col: [0.22, 0.36, 0.44] },
            { r: 1.005, y: (x, z) => yLake + 0.008, col: [0.86, 0.91, 0.96] },
            { r: 1.05, y: (x, z) => Math.max(yLake + 0.14, terr(x, z) + 0.03), col: [0.88, 0.92, 0.97] },
            { r: 1.13, y: (x, z) => Math.max(yLake + 0.24, terr(x, z) + 0.06), col: [0.89, 0.93, 0.98] },
            { r: 1.24, y: (x, z) => Math.max(yLake + 0.05, terr(x, z) + 0.04), col: [0.89, 0.93, 0.98] },
            { r: 1.40, y: (x, z) => terr(x, z) - 3.2, col: [0.89, 0.93, 0.98] },
        ];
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

        // Water surface disc: explicit upward normal (0,1,0) + upward winding + DoubleSide + radial attr
        const lp = [], lr = [], ln = [];
        for (let i = 0; i < nSeg; i++) {
            const [lx1, lz1] = localXY(i, 1.0), [lx2, lz2] = localXY(i + 1, 1.0);
            const p0 = [lakeCX, yLake, lakeCZ], p1 = worldPt(lx1, yLake, lz1), p2 = worldPt(lx2, yLake, lz2);
            const tri = [[p0, 0], [p1, 1], [p2, 1]];
            // check winding ny
            const ny = (p1[2] - p0[2]) * (p2[0] - p0[0]) - (p1[0] - p0[0]) * (p2[2] - p0[2]);
            const ordered = ny >= 0 ? tri : [tri[0], tri[2], tri[1]];
            for (const [pt, rr] of ordered) {
                lp.push(pt[0], yLake, pt[2]);
                lr.push(rr);
                ln.push(0, 1, 0);
            }
        }
        const lg = new C.Ci();
        lg.setAttribute('position', new C.qe(new Float32Array(lp), 3));
        lg.setAttribute('normal', new C.qe(new Float32Array(ln), 3));
        lg.setAttribute('aLakeR', new C.qe(new Float32Array(lr), 1));
        regGeo(lg);

        rt = new C.is(512, 512, { depthBuffer: true, stencilBuffer: false });
        rt.texture.generateMipmaps = false;
        disposables.push(rt);
        mirCam = null;

        const uTexMat = { value: texMat }, tReflect = { value: rt.texture };
        lakeMat = stdMat({ color: 0xffffff, roughness: 0.08, metalness: 0.05, side: C.Mi }, 'sarvazTarnReflect', (sh) => {
            sh.uniforms.tReflect = tReflect;
            sh.uniforms.uTexMat = uTexMat;
            sh.uniforms.uReflAmt = uReflAmt;
            sh.uniforms.uSarvazOn = uOn;
            sh.uniforms.uTime = C.Ge.uTime;
            sh.vertexShader = sh.vertexShader
                .replace('#include <common>', `#include <common>
attribute float aLakeR;
uniform mat4 uTexMat;
varying vec4 vRefUv;
varying vec3 vLakeW;
varying float vLakeR;`)
                .replace('#include <begin_vertex>', `#include <begin_vertex>
{
    vec4 lw = modelMatrix * vec4(transformed, 1.0);
    vLakeW = lw.xyz;
    vRefUv = uTexMat * lw;
    vLakeR = aLakeR;
}`);
            sh.fragmentShader = sh.fragmentShader
                .replace('#include <common>', `#include <common>
uniform sampler2D tReflect;
uniform float uReflAmt, uSarvazOn;
varying vec4 vRefUv;
varying vec3 vLakeW;
varying float vLakeR;`)
                .replace('#include <opaque_fragment>', `{
    vec3 Vv = normalize(cameraPosition - vLakeW);
    float cosA = clamp(abs(Vv.y), 0.0, 1.0);
    float fres = pow(1.0 - cosA, 2.4);
    vec2 wave = vec2(
        sin(vLakeW.x * 0.42 + uTime * 0.9) + cos(vLakeW.z * 0.37 - uTime * 0.7) * 0.6,
        cos(vLakeW.x * 0.33 - uTime * 0.8) + sin(vLakeW.z * 0.51 + uTime * 1.1) * 0.5
    ) * 0.0022;
    vec2 ruv = clamp(vRefUv.xy / max(vRefUv.w, 1e-4) + wave, 0.003, 0.997);
    vec3 refl = texture2D(tReflect, ruv).rgb;
    vec3 deepC = vec3(0.016, 0.068, 0.105);
    vec3 shallowC = vec3(0.055, 0.21, 0.27);
    vec3 waterC = mix(deepC, shallowC, smoothstep(0.62, 1.0, vLakeR));
    vec3 skyF = mix(vec3(0.22, 0.38, 0.58), vec3(0.62, 0.76, 0.9), clamp(fres, 0.0, 1.0));
    vec3 planC = mix(waterC, refl * vec3(0.90, 0.97, 1.04), clamp(0.42 + 0.48 * fres, 0.0, 0.90));
    vec3 baseC = mix(waterC, skyF, clamp(0.35 + 0.45 * fres, 0.0, 0.85));
    vec3 col = mix(baseC, planC, clamp(uReflAmt, 0.0, 1.0));
    // subtle specular sun sheen from standard PBR lighting, plus faint shore foam/snow reflection line
    col += outgoingLight * 0.07;
    outgoingLight = mix(outgoingLight, col, uSarvazOn);
}
#include <opaque_fragment>`);
        });
        disposables.push(lakeMat);
        lakeMesh = new C.Xe(lg, lakeMat);
        lakeMesh.receiveShadow = false;
        lakeMesh.castShadow = false;
        lakeGroup.add(lakeMesh);
        lakeCenterV.set(lakeCX, yLake, lakeCZ);

        // Scenic camera recommendation: low lakeside perspective looking toward highest mountain backdrop
        let bestCam = null;
        for (let k = 0; k < 48; k++) {
            const a = (k / 48) * TAU, dx = Math.cos(a), dz = Math.sin(a);
            const cx = lakeCX + dx * 40, cz = lakeCZ + dz * 40;
            const cy = Math.max(yLake + 8.2, terr(cx, cz) + 2.0);
            // check view corridor clear of terrain bumps between cam and lake center
            let corridorBlock = 0;
            for (let t = 0.12; t < 0.95; t += 0.08) {
                const gx = lerp(cx, lakeCX, t), gz = lerp(cz, lakeCZ, t), gy = lerp(cy, yLake, t);
                if (terr(gx, gz) > gy + 0.35) corridorBlock++;
            }
            // mountain slope behind lake (negative look direction from cam -> through lake)
            let maxSlope = 0;
            for (const D of [220, 420, 700, 1100]) {
                const mx = lakeCX - dx * D, mz = lakeCZ - dz * D;
                maxSlope = Math.max(maxSlope, (terr(mx, mz) - yLake) / D);
            }
            // forest ring nearby for framing
            let ringTrees = 0;
            for (let t = 0; t < nTree; t++) {
                const tx = treePos[t * 2] - lakeCX, tz = treePos[t * 2 + 1] - lakeCZ, d2 = tx * tx + tz * tz;
                if (d2 > 30 * 30 && d2 < 85 * 85) ringTrees++;
            }
            const score = corridorBlock * 800 - maxSlope * 900 - Math.min(ringTrees, 350) * 0.12 + Math.abs(cy - (yLake + 8.2)) * 1.5;
            if (!bestCam || score < bestCam.score) bestCam = { score, pos: [cx, cy, cz], target: [lakeCX, yLake + 2.4, lakeCZ] };
        }
        scenicCam = bestCam ? { pos: bestCam.pos.map((v) => +v.toFixed(2)), target: bestCam.target.map((v) => +v.toFixed(2)) } : null;
    }

    // Snowbank & platform mesh
    const bankMat = regMat(stdMat({ vertexColors: true, roughness: 0.86 }, 'sarvazSnowbanks'));
    const banksGeo = regGeo(pbBanks.build());
    const banksMesh = new C.Xe(banksGeo, bankMat);
    banksMesh.castShadow = true; banksMesh.receiveShadow = true;
    refGroup.add(banksMesh);
    const shoreMat = regMat(stdMat({ vertexColors: true, roughness: 0.8, side: C.Mi }, 'sarvazLakeShore'));
    const shoreGeo = regGeo(pbShore.build());
    const shoreMesh = new C.Xe(shoreGeo, shoreMat);
    shoreMesh.receiveShadow = true;
    lakeGroup.add(shoreMesh);

    // ---------- 4. Blowing snow gusts (Schneetreiben) drifting across the piste ----------
    const gPos = [], gUv = [], gSeed = [];
    for (let k = 0; k < 26; k++) {
        const d = lerp(startS + 120, finishS - 120, k / 26), off = (rng() - 0.5) * 9, p = atOffset(d, off), f = frameAt(d);
        const yaw = Math.atan2(f.tx, f.tz), halfW = 11 + rng() * 5, h = 2.6 + rng() * 1.6, gy = terr(p.x, p.z) + 0.25;
        const rx = Math.cos(yaw) * halfW, rz = -Math.sin(yaw) * halfW;
        const tl = [p.x - rx, gy + h, p.z - rz], tr = [p.x + rx, gy + h, p.z + rz], br = [p.x + rx, gy, p.z + rz], bl = [p.x - rx, gy, p.z - rz];
        const quad = [bl, tl, tr, bl, tr, br], uvs = [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]];
        for (let q = 0; q < 6; q++) { gPos.push(quad[q][0], quad[q][1], quad[q][2]); gUv.push(uvs[q][0], uvs[q][1]); gSeed.push(k * 0.37); }
    }
    const gGeo = new C.Ci();
    gGeo.setAttribute('position', new C.qe(new Float32Array(gPos), 3));
    gGeo.setAttribute('aGUv', new C.qe(new Float32Array(gUv), 2));
    gGeo.setAttribute('aSeed', new C.qe(new Float32Array(gSeed), 1));
    gGeo.computeBoundingSphere();
    regGeo(gGeo);
    const gustMat = regMat(stdMat({ color: 0xf2f8ff, transparent: true, opacity: 1, depthWrite: false, roughness: 1, side: C.Mi }, 'sarvazSnowGusts', (sh) => {
        sh.uniforms.uTime = C.Ge.uTime;
        sh.uniforms.uSarvazOn = uOn;
        sh.vertexShader = sh.vertexShader
            .replace('#include <common>', `#include <common>\nuniform float uTime; attribute vec2 aGUv; attribute float aSeed; varying vec2 vGUv; varying float vSeed;`)
            .replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed.x += sin(uTime * 0.9 + aSeed * 7.0) * 1.8;\n{ vGUv = aGUv; vSeed = aSeed; }`);
        sh.fragmentShader = sh.fragmentShader
            .replace('#include <common>', `#include <common>\nuniform float uSarvazOn; varying vec2 vGUv; varying float vSeed;`)
            .replace('#include <color_fragment>', `#include <color_fragment>\n{ float r = length(vGUv - vec2(0.5, 0.45)) * 2.0; float band = 0.55 + 0.45 * sin(vGUv.x * 12.0 - uTime * 4.2 + vSeed * 6.28); diffuseColor.a *= smoothstep(1.0, 0.05, r) * band * 0.24 * uSarvazOn; }`);
    }));
    const gustMesh = new C.Xe(gGeo, gustMat);
    gustMesh.renderOrder = 5;
    gustMesh.castShadow = false; gustMesh.receiveShadow = false;
    refGroup.add(gustMesh);

    // ---------- Planar reflection update & master toggle ----------
    let on = true, frameNo = 0, reflRenders = 0, reflSkips = 0, envBase = null, qualitySeen = '';
    const viewP = new C._t(), viewT = new C._t(), upV = new C._t();

    function setEnabled(v) {
        on = !!v;
        uOn.value = on ? 1 : 0;
        refGroup.visible = on;
        const sc = sceneOf(refGroup);
        if (sc && envBase != null) sc.environmentIntensity = on ? envBase * 1.18 : envBase;
    }

    function update(dt, cam) {
        frameNo++;
        const sc = sceneOf(refGroup);
        if (sc && envBase == null && sc.environmentIntensity !== undefined) envBase = sc.environmentIntensity;
        if (sc && envBase != null) sc.environmentIntensity = on ? envBase * 1.18 : envBase;
        if (!lakeMesh || !cam || !on) return;

        const rallyG = (typeof window !== 'undefined' && window.rally && window.rally.g) || {};
        const qname = (rallyG.quality && rallyG.quality.name) || 'high';
        qualitySeen = qname;
        const allowPlanar = qname !== 'mobile' && qname !== 'low';
        const ce = cam.matrixWorld.elements;
        const camPosX = ce[12], camPosY = ce[13], camPosZ = ce[14];
        const dist = Math.hypot(camPosX - lakeCX, camPosY - yLake, camPosZ - lakeCZ);
        if (!allowPlanar) {
            uReflAmt.value = 0;
            reflSkips++;
            return;
        }
        uReflAmt.value = 1;
        if (dist > 440 || camPosY < yLake + 0.3) { reflSkips++; return; }
        const step = qname === 'medium' ? 3 : 2;
        if (frameNo % step !== 0) { reflSkips++; return; }

        const renderer = rallyG.renderer, rootScene = sceneOf(refGroup);
        if (!renderer || !rootScene) { reflSkips++; return; }

        if (!mirCam) mirCam = cam.clone();
        viewP.set(camPosX, 2 * yLake - camPosY, camPosZ);
        const fxw = -ce[8], fyw = -ce[9], fzw = -ce[10];
        viewT.set(camPosX + fxw * 20, 2 * yLake - (camPosY + fyw * 20), camPosZ + fzw * 20);
        upV.set(ce[4], -ce[5], ce[6]);
        mirCam.position.copy(viewP);
        mirCam.up.copy(upV);
        mirCam.lookAt(viewT);
        mirCam.far = cam.far || 1000;
        mirCam.near = cam.near || 0.2;
        mirCam.updateMatrixWorld();
        mirCam.projectionMatrix.copy(cam.projectionMatrix);
        mirCam.projectionMatrixInverse.copy(cam.projectionMatrixInverse);

        texMat.set(
            0.5, 0.0, 0.0, 0.5,
            0.0, 0.5, 0.0, 0.5,
            0.0, 0.0, 0.5, 0.5,
            0.0, 0.0, 0.0, 1.0
        );
        texMat.multiply(mirCam.projectionMatrix);
        texMat.multiply(mirCam.matrixWorldInverse);

        // Oblique near-plane clip at lake surface (Lengyel method, Three Reflector formula)
        const me = mirCam.matrixWorldInverse.elements, pe = mirCam.projectionMatrix.elements;
        const nXv = me[4], nYv = me[5], nZv = me[6];
        const pXv = me[0] * lakeCX + me[4] * yLake + me[8] * lakeCZ + me[12];
        const pYv = me[1] * lakeCX + me[5] * yLake + me[9] * lakeCZ + me[13];
        const pZv = me[2] * lakeCX + me[6] * yLake + me[10] * lakeCZ + me[14];
        let cX = nXv, cY = nYv, cZ = nZv, cW = -(nXv * pXv + nYv * pYv + nZv * pZv);
        // Keep the half-space above water: a world point 10 m above the lake must have positive plane value
        const aXv = me[0] * lakeCX + me[4] * (yLake + 10) + me[8] * lakeCZ + me[12];
        const aYv = me[1] * lakeCX + me[5] * (yLake + 10) + me[9] * lakeCZ + me[13];
        const aZv = me[2] * lakeCX + me[6] * (yLake + 10) + me[10] * lakeCZ + me[14];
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
        } catch (e) {
            console.warn('Sarvaz reflection pass skipped:', e && e.message);
        } finally {
            renderer.setRenderTarget(prevTarget || null);
            if (renderer.shadowMap) renderer.shadowMap.autoUpdate = prevShadowAuto;
            lakeMesh.visible = true;
        }
    }

    function sceneOf(o) {
        let p = o;
        while (p && p.parent) p = p.parent;
        return p && p.isScene ? p : null;
    }

    function stats() {
        return {
            on,
            lake: !!lakeMesh,
            lakeBlockedSamples: exactBlockedTrees,
            lakePos: lakeMesh ? { x: Math.round(lakeCX), y: +yLake.toFixed(2), z: Math.round(lakeCZ) } : null,
            scenicCam,
            viewpointPos: vpPos ? { x: Math.round(vpPos.x), y: +vpPos.y.toFixed(1), z: Math.round(vpPos.z) } : null,
            reflectionQuality: qualitySeen,
            planarAllowed: qualitySeen !== 'mobile' && qualitySeen !== 'low',
            reflRenders,
            reflSkips,
            rtSize: rt ? rt.width : 0,
        };
    }

    return { update, setEnabled, isEnabled: () => on, stats };
}
