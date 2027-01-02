// @ts-nocheck
export function installKidsGraphics(rally: any): any {
  const STORE_KEY = 'wr.kidsGfx';
  let enabled = true;
  try { enabled = localStorage.getItem(STORE_KEY) !== 'off'; } catch {}

  let applied = false;
  let appliedSceneUuid = null;
  let appliedWorldRef: any = null;
  let appliedStageRef: any = null;
  let appliedStageId: any = null;
  let rootGroup: any = null;
  let patchedMats: Array<{ m: any; obc: any; ck: any; rough: any }> = [];
  let colorSaves: Array<{ m: any; col: any }> = [];
  let styleApplied = false;
  let addedObjects: any[] = [];
  let disposableGeos: any[] = [];
  let disposableMats: any[] = [];
  let disposableTex: any[] = [];
  let GroupCtor: any = null;
  let savedPost: any = null;
  let savedFilter: string | null = null;

  // Props runtime state
  let itemData: Array<{ x: number; y: number; z: number; cd: number; ph: number }> = [];
  let coinData: Array<{ x: number; y: number; z: number; cd: number; ph: number }> = [];
  let itemMeshes: any[] = [];
  let coinMeshes: any[] = [];
  let rafId = 0;
  let lastT = 0;
  let boostT = 0;
  let coinCount = 0;
  let turboCount = 0;
  let audioCtx: any = null;
  let boostBadge: HTMLElement | null = null;

  // Bold Mario-Kart-like cel shading: 4 anti-aliased log-luminance bands, saturated hues, cool shadow tint, crisp rim
  const TOY_CHUNK = `
  {
    float lum = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
    float l = log2(1.0 + max(lum, 0.0));
    float fw = max(fwidth(l) * 0.65, 0.012);
    float b1 = smoothstep(0.42 - fw, 0.42 + fw, l);
    float b2 = smoothstep(1.25 - fw, 1.25 + fw, l);
    float b3 = smoothstep(2.35 - fw, 2.35 + fw, l);
    float targetLum = mix(0.30, 0.78, b1);
    targetLum = mix(targetLum, 1.85, b2);
    targetLum = mix(targetLum, 3.8, b3);
    float scale = clamp(targetLum / max(lum, 0.025), 0.42, 3.0);
    vec3 cel = max(outgoingLight, vec3(0.0)) * scale;
    float cg = dot(cel, vec3(0.2126, 0.7152, 0.0722));
    cel = max(mix(vec3(cg), cel, 1.22), vec3(0.0));
    cel = mix(cel * vec3(0.88, 0.94, 1.16) + vec3(0.02, 0.03, 0.065), cel, b1);
    vec3 vDir = normalize(vViewPosition);
    float rim = 1.0 - max(dot(normalize(normal), vDir), 0.0);
    cel += max(diffuseColor.rgb, vec3(0.04)) * smoothstep(0.70, 0.93, rim) * 0.48;
    outgoingLight = cel;
  }
  `;

  function patchMaterial(m: any) {
    const origOBC = m.onBeforeCompile;
    const origCK = m.customProgramCacheKey;
    const origRough = m.roughness;
    m.onBeforeCompile = function (shader: any, renderer: any) {
      if (typeof origOBC === 'function') origOBC.call(this, shader, renderer);
      if (shader.fragmentShader && shader.fragmentShader.includes('#include <opaque_fragment>')) {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `${TOY_CHUNK}\n#include <opaque_fragment>`
        );
      }
    };
    m.customProgramCacheKey = function () {
      const base = typeof origCK === 'function' ? origCK.call(this) : '';
      return 'wrKidsCel2|' + String(base);
    };
    if (typeof m.roughness === 'number') m.roughness = Math.min(m.roughness, 0.26);
    m.needsUpdate = true;
    patchedMats.push({ m, obc: origOBC, ck: origCK, rough: origRough });
  }

  function playChime(kind: 'coin' | 'turbo') {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const notes = kind === 'coin' ? [987, 1318] : [523, 659, 784, 1046];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = kind === 'coin' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        g.gain.setValueAtTime(0.001, now + i * 0.07);
        g.gain.exponentialRampToValueAtTime(kind === 'coin' ? 0.09 : 0.12, now + i * 0.07 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.22);
        osc.connect(g).connect(audioCtx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.24);
      });
    } catch {}
  }

  // Build a geometry from box specs (cx,cy,cz,sx,sy,sz,colorHex) merged with vertex colors using engine constructors
  function cleanGeo(BufferGeo: any, BufAttr: any, pos: number[], norm: number[], extraName?: string, extraArr?: number[], extraSize = 3) {
    const geo = new BufferGeo();
    geo.setIndex(null);
    for (const k of Object.keys(geo.attributes || {})) geo.deleteAttribute(k);
    geo.setAttribute('position', new BufAttr(new Float32Array(pos), 3));
    geo.setAttribute('normal', new BufAttr(new Float32Array(norm), 3));
    if (extraName && extraArr) geo.setAttribute(extraName, new BufAttr(new Float32Array(extraArr), extraSize));
    geo.computeBoundingSphere();
    disposableGeos.push(geo);
    return geo;
  }

  function buildLowSphereGeo(BufferGeo: any, BufAttr: any, wSeg = 10, hSeg = 7) {
    // Build indexed-style triangle soup directly (no index buffer) for unit sphere
    const grid = [];
    for (let y = 0; y <= hSeg; y++) {
      const row = [], v = y / hSeg;
      for (let x = 0; x <= wSeg; x++) {
        const u = x / wSeg, phi = u * Math.PI * 2, theta = v * Math.PI;
        row.push([-Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta)]);
      }
      grid.push(row);
    }
    const pos: number[] = [];
    for (let y = 0; y < hSeg; y++) {
      for (let x = 0; x < wSeg; x++) {
        const a = grid[y][x], b = grid[y][x + 1], c = grid[y + 1][x], d = grid[y + 1][x + 1];
        if (y !== 0) pos.push(a[0], a[1], a[2], c[0], c[1], c[2], b[0], b[1], b[2]);
        if (y !== hSeg - 1) pos.push(b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2]);
      }
    }
    return { pos, norm: pos.slice() };
  }

  function buildCoinGeometry(BufferGeo: any, BufAttr: any, radius = 1.05, halfTh = 0.18, segs = 24) {
    const pos: number[] = [], norm: number[] = [], col: number[] = [];
    const cRim = [0.85, 0.38, 0.04], cSide = [0.95, 0.52, 0.05], cFace = [1.0, 0.78, 0.16], cInner = [1.0, 0.92, 0.45];
    const innerR = radius * 0.62;
    const pushTri = (pts, n, rgb) => {
      for (const p of pts) { pos.push(p[0], p[1], p[2]); norm.push(n[0], n[1], n[2]); col.push(rgb[0], rgb[1], rgb[2]); }
    };
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2, a1 = ((i + 1) / segs) * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      const p00 = [c0 * radius, s0 * radius, -halfTh], p10 = [c1 * radius, s1 * radius, -halfTh];
      const p11 = [c1 * radius, s1 * radius, halfTh], p01 = [c0 * radius, s0 * radius, halfTh];
      pushTri([p00, p10, p11, p00, p11, p01], [c0, s0, 0], cSide);
      for (const side of [1, -1]) {
        const z = side * halfTh, n = [0, 0, side];
        const ord = (arr) => side > 0 ? arr : arr.slice().reverse();
        pushTri(ord([[0, 0, z], [c0 * innerR, s0 * innerR, z], [c1 * innerR, s1 * innerR, z]]), n, cInner);
        const r0 = [c0 * innerR, s0 * innerR, z], r1 = [c1 * innerR, s1 * innerR, z];
        const o0 = [c0 * radius, s0 * radius, z], o1 = [c1 * radius, s1 * radius, z];
        pushTri(ord([r0, o0, o1, r0, o1, r1]), n, (i % 2 === 0 ? cFace : cRim));
      }
    }
    return cleanGeo(BufferGeo, BufAttr, pos, norm, 'color', col, 3);
  }

  function makeItemTexture(TextureCtor: any) {
    const cv = document.createElement('canvas');
    cv.width = 256; cv.height = 256;
    const g = cv.getContext('2d');
    const cols = ['#e8362c', '#ff8c1a', '#f5d020', '#27ae50', '#1f78e0', '#a742e8'];
    for (let i = 0; i < 6; i++) {
      g.fillStyle = cols[i];
      g.fillRect(i * 43, 0, 44, 256);
      g.fillRect(0, i * 43, 256, 10);
    }
    g.strokeStyle = '#ffffff';
    g.lineWidth = 18;
    g.strokeRect(9, 9, 238, 238);
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.font = '900 190px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.strokeStyle = '#ff9f00';
    g.lineWidth = 10;
    g.strokeText('?', 128, 136);
    g.fillText('?', 128, 136);
    const t = new TextureCtor(cv);
    t.needsUpdate = true;
    disposableTex.push(t);
    return t;
  }

  function ensureBadges() {
    if (!boostBadge) {
      boostBadge = document.createElement('div');
      boostBadge.id = 'wrKidsBoostBadge';
      boostBadge.style.cssText = 'position:fixed;z-index:33;left:50%;top:20%;transform:translateX(-50%);display:none;padding:10px 24px;border-radius:999px;font:900 28px system-ui,sans-serif;color:#14181a;background:linear-gradient(90deg,#ff4d4d,#ffd21f,#3ad15a,#38b6ff,#c45cff);box-shadow:0 6px 24px rgba(0,0,0,.3);border:3px solid #fff;pointer-events:none;font-family:system-ui,sans-serif';
      boostBadge.textContent = '★ TURBO! ★';
      document.body.appendChild(boostBadge);
    }
  }

  function apply(scene: any) {
    cleanup(false);
    appliedSceneUuid = scene.uuid;
    const worldNow = rally.theatre && rally.theatre.world;
    appliedWorldRef = worldNow;
    appliedStageRef = worldNow && worldNow.stage;
    appliedStageId = (rally.flow && rally.flow.stage && rally.flow.stage.id) || (worldNow && worldNow.stage && worldNow.stage.id) || null;
    rootGroup = null;
    applied = false;

    const stdMats = new Set();
    let BufferGeo = null, BufAttr = null, BasicCtor = null, StdCtor = null, TexCtor = null, InstCtor = null, SphereGeo = null, MeshCtor = null;

    scene.traverse((o: any) => {
      if (o.isGroup && !MeshCtor) {
        // find Mesh constructor separately via scene mesh
      }
      if (o.isGroup && !GroupCtor) GroupCtor = o.constructor;
      if (o.isMesh) {
        if (!MeshCtor) MeshCtor = o.constructor;
        if (!BufferGeo && o.geometry && !o.isInstancedMesh && !o.geometry.isInstancedBufferGeometry && o.geometry.type === 'BufferGeometry') BufferGeo = o.geometry.constructor;
        if (!BufAttr && o.geometry && o.geometry.attributes && o.geometry.attributes.position) BufAttr = o.geometry.attributes.position.constructor;
        if (!InstCtor && o.isInstancedMesh) InstCtor = o.constructor;
        if (!SphereGeo && o.geometry && o.geometry.type === 'SphereGeometry') SphereGeo = o.geometry;
        const ml = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ml) {
          if (!m) continue;
          if (!BasicCtor && m.isMeshBasicMaterial) BasicCtor = m.constructor;
          if (!StdCtor && m.isMeshStandardMaterial) StdCtor = m.constructor;
          if (!TexCtor && m.map) TexCtor = m.map.constructor;
          if (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) {
            if (m.transparent && m.opacity < 0.95) continue;
            stdMats.add(m);
          }
        }
      }
    });
    if (!SphereGeo && scene) {
      // fallback: find sphere geometry anywhere in geometries via first mesh? use unit sphere from BufferGeo only if none
    }

    rootGroup = GroupCtor ? new GroupCtor() : null;
    if (rootGroup) {
      scene.add(rootGroup);
      addedObjects.push(rootGroup);
    }

    ensureBadges();
    coinCount = 0; turboCount = 0; boostT = 0;
    updateCoinHud();
    if (enabled) applyStyle(scene);

    const st = rally.flow && rally.flow.stage;
    if (!st || !BufferGeo || !BufAttr || !MeshCtor || !StdCtor || !BasicCtor || !TexCtor) return;

    // 1) Rainbow start & finish arches with checkered band
    const buildArch = (sPos: number) => {
      const i = Math.max(0, Math.min(st.n - 1, Math.round(sPos)));
      const cx = st.x[i], cz = st.z[i], tx = st.tx[i], tz = st.tz[i], cy = st.y ? st.y[i] : 0;
      const tl = Math.hypot(tx, tz) || 1, ux = tx / tl, uz = tz / tl, nx = -uz, nz = ux;
      // local point helper: forward offset fs, lateral offset ls, vertical h
      const pt = (ls: number, h: number, fs: number) => [cx + nx * ls + ux * fs, cy + h, cz + nz * ls + uz * fs];
      const yaw = Math.atan2(ux, uz);
      const cs = Math.cos(yaw), sn = Math.sin(yaw);
      const rotB = (lx: number, h: number, lz: number, sx: number, sy: number, sz: number, col: number) => {
        // rotate local offset (lx lateral, lz forward) by track orientation into world, build axis-aligned approximation via centered box along local axes
        const wx = cx + nx * lx + ux * lz, wz = cz + nz * lx + uz * lz;
        boxes.push({ world: [wx, cy + h, wz], local: [lx, h, lz], sx, sy, sz, col });
      };
      const boxes: any[] = [];
      const halfW = 7.2;
      // Striped pillars (red/white or rainbow segments)
      const stripeCols = [0xe83b2e, 0xffffff, 0x1f78e0, 0xffffff, 0x28a04b, 0xffffff, 0xf5d020];
      for (const side of [-1, 1]) {
        for (let k = 0; k < 7; k++) rotB(side * halfW, 0.55 + k * 1.05, 0, 0.95, 1.05, 0.95, stripeCols[k]);
      }
      // Rainbow arch crossbars
      const rainbow = [0xe8362c, 0xff8c1a, 0xf5d020, 0x27ae50, 0x1f78e0];
      for (let k = 0; k < 5; k++) rotB(0, 7.8 + k * 0.32, 0, halfW * 2 + 1.3, 0.32, 1.1, rainbow[k]);
      // Checkered banner strip below crossbars
      const nSquares = 28;
      for (let k = 0; k < nSquares; k++) {
        const lx = -halfW + (k + 0.5) * ((halfW * 2) / nSquares);
        const col = k % 2 === 0 ? 0x14181c : 0xffffff;
        rotB(lx, 7.15, 0, (halfW * 2) / nSquares + 0.01, 0.55, 1.0, col);
      }
      // Build merged geometry oriented along track tangent (transform each box's vertices by yaw)
      const allBoxes = [];
      for (const b of boxes) {
        const c = Math.cos(yaw), s = Math.sin(yaw);
        // build oriented box vertices via local coordinates and rotation matrix around Y
        const sx = b.sx, sy = b.sy, sz = b.sz, cxB = b.world[0], cyB = b.world[1], czB = b.world[2];
        allBoxes.push({ cxB, cyB, czB, sx, sy, sz, yaw, col: b.col });
      }
      // Merge with full rotation transform
      const pos: number[] = [], norm: number[] = [], colA: number[] = [];
      const faces = [
        { n: [1, 0, 0], c: [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]] },
        { n: [-1, 0, 0], c: [[-1, -1, 1], [-1, 1, 1], [-1, 1, -1], [-1, -1, -1]] },
        { n: [0, 1, 0], c: [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]] },
        { n: [0, -1, 0], c: [[-1, -1, 1], [-1, -1, -1], [1, -1, -1], [1, -1, 1]] },
        { n: [0, 0, 1], c: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
        { n: [0, 0, -1], c: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] },
      ];
      for (const b of allBoxes) {
        const r = ((b.col >> 16) & 255) / 255, g = ((b.col >> 8) & 255) / 255, bl = (b.col & 255) / 255;
        const rot = (x, y, z) => {
          const rx = x * Math.cos(b.yaw) + z * Math.sin(b.yaw), rz = -x * Math.sin(b.yaw) + z * Math.cos(b.yaw);
          return [b.cxB + rx, b.cyB + y, b.czB + rz];
        };
        for (const f of faces) {
          const v = f.c.map(([x, y, z]) => rot(x * b.sx / 2, y * b.sy / 2, z * b.sz / 2));
          const nW = [f.n[0] * Math.cos(b.yaw) + f.n[2] * Math.sin(b.yaw), f.n[1], -f.n[0] * Math.sin(b.yaw) + f.n[2] * Math.cos(b.yaw)];
          for (const idx of [0, 1, 2, 0, 2, 3]) {
            pos.push(v[idx][0], v[idx][1], v[idx][2]);
            norm.push(nW[0], nW[1], nW[2]);
            colA.push(r, g, bl);
          }
        }
      }
      const geo = cleanGeo(BufferGeo, BufAttr, pos, norm, 'color', colA, 3);
      const mat = new BasicCtor({ vertexColors: true });
      disposableMats.push(mat);
      const mesh = new MeshCtor(geo, mat);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      (rootGroup || scene).add(mesh);
      addedObjects.push(mesh);
    };
    if (st.startS !== undefined) buildArch(st.startS + 34);
    if (st.finishS !== undefined) buildArch(st.finishS - 12);

    // 2) Puffy cartoon clouds merged into ONE clean non-indexed geometry (1 draw call)
    {
      const tmpl = buildLowSphereGeo(BufferGeo, BufAttr, 10, 7);
      const tp = tmpl.pos;
      const cPos: number[] = [], cNorm: number[] = [];
      let seed = 12345;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      const totalLen = Math.max(1000, st.finishS || 4000);
      for (let d = -80; d < totalLen + 300; d += 165) {
        const i = clampIdx(Math.round(d), 0, st.n - 1);
        const off = (rnd() - 0.5) * 240, baseX = st.x[i] - st.tz[i] * off, baseZ = st.z[i] + st.tx[i] * off, baseY = (st.y ? st.y[i] : 0) + 52 + rnd() * 22;
        for (let k = 0; k < 5; k++) {
          const ox = (k - 2) * 6.0 + (rnd() - 0.5) * 2, oy = (k % 2 === 0 ? 2.0 : 0) + rnd() * 1.5, oz = (rnd() - 0.5) * 6;
          const r = 8.0 + rnd() * 3.5 - Math.abs(k - 2) * 1.2;
          const px = baseX + ox, py = baseY + oy, pz = baseZ + oz;
          for (let vi = 0; vi < tp.length; vi += 3) {
            const nx = tp[vi], ny = tp[vi + 1], nz = tp[vi + 2];
            cPos.push(nx * r + px, ny * r * 0.8 + py, nz * r + pz);
            cNorm.push(nx, ny / 0.8, nz);
          }
        }
      }
      const cGeo = cleanGeo(BufferGeo, BufAttr, cPos, cNorm);
      const cloudMat = new BasicCtor({ color: 0xf8fcff, fog: false });
      disposableMats.push(cloudMat);
      const cloudMesh = new MeshCtor(cGeo, cloudMat);
      cloudMesh.castShadow = false;
      cloudMesh.receiveShadow = false;
      cloudMesh.raycast = () => {};
      (rootGroup || scene).add(cloudMesh);
      addedObjects.push(cloudMesh);
    }

    // 3) Item boxes and golden coins as normal Meshes (shared geometry+material, distance culled)
    const tex = makeItemTexture(TexCtor);
    const bg = makeUVBoxGeometry(BufferGeo, BufAttr, 1.15);
    const itemMat = new BasicCtor({ map: tex, transparent: true, opacity: 0.95 });
    disposableMats.push(itemMat);

    itemData = [];
    itemMeshes = [];
    const start = (st.startS || 0) + 85, end = Math.min(st.n - 30, (st.finishS || 3000) - 80);
    for (let sPos = start; sPos < end; sPos += 300) {
      for (const lane of [-3.0, -1.0, 1.0, 3.0]) {
        const i = clampIdx(Math.round(sPos), 0, st.n - 1);
        const wx = st.x[i] - st.tz[i] * lane, wz = st.z[i] + st.tx[i] * lane, wy = (st.y ? st.y[i] : 0) + 1.45;
        const m = new MeshCtor(bg, itemMat);
        m.position.set(wx, wy, wz);
        m.castShadow = false;
        m.receiveShadow = false;
        m.raycast = () => {};
        (rootGroup || scene).add(m);
        addedObjects.push(m);
        itemMeshes.push(m);
        itemData.push({ x: wx, y: wy, z: wz, lane, sPos, cd: 0, ph: sPos * 0.13 + lane, mesh: m });
      }
    }

    coinData = [];
    coinMeshes = [];
    for (let sPos = (st.startS || 0) + 90; sPos < end; sPos += 65) {
      const laneBase = ((Math.round(sPos / 65) % 3) - 1) * 2.1;
      for (let k = 0; k < 6; k++) {
        const cs = sPos + k * 4.8, i = clampIdx(Math.round(cs), 0, st.n - 1), lane = laneBase + Math.sin(k * 0.55) * 0.55;
        const wx = st.x[i] - st.tz[i] * lane, wy = (st.y ? st.y[i] : 0) + 1.25, wz = st.z[i] + st.tx[i] * lane;
        coinData.push({ x: wx, y: wy, z: wz, lane, sPos: cs, cd: 0, ph: k * 1.15 + sPos * 0.05, mesh: null });
      }
    }
    const coinGeo = buildCoinGeometry(BufferGeo, BufAttr, 1.05, 0.18, 24);
    const coinMat = new StdCtor({ color: 0xffffff, vertexColors: true, roughness: 0.22, metalness: 0.3, emissive: 0xffb400, emissiveIntensity: 0.3 });
    disposableMats.push(coinMat);
    for (let i = 0; i < coinData.length; i++) {
      const c = coinData[i];
      const m = new MeshCtor(coinGeo, coinMat);
      m.position.set(c.x, c.y, c.z);
      m.castShadow = false;
      m.receiveShadow = false;
      m.raycast = () => {};
      (rootGroup || scene).add(m);
      addedObjects.push(m);
      coinMeshes.push(m);
      c.mesh = m;
    }

    applied = true;
    lastT = performance.now();
    const loop = (t: number) => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, Math.max(0, (t - lastT) / 1000));
      lastT = t;
      if (applied) stepProps(dt, t / 1000);
    };
    rafId = requestAnimationFrame(loop);
  }

  function clampIdx(v: number, a: number, b: number) { return v < a ? a : v > b ? b : v; }

  function makeUVBoxGeometry(BufferGeo: any, BufAttr: any, size: number) {
    const h = size / 2;
    const pos: number[] = [], norm: number[] = [], uv: number[] = [];
    const faces = [
      { n: [0, 0, 1], q: [[-h, -h, h], [h, -h, h], [h, h, h], [-h, h, h]] },
      { n: [0, 0, -1], q: [[h, -h, -h], [-h, -h, -h], [-h, h, -h], [h, h, -h]] },
      { n: [1, 0, 0], q: [[h, -h, h], [h, -h, -h], [h, h, -h], [h, h, h]] },
      { n: [-1, 0, 0], q: [[-h, -h, -h], [-h, -h, h], [-h, h, h], [-h, h, -h]] },
      { n: [0, 1, 0], q: [[-h, h, h], [h, h, h], [h, h, -h], [-h, h, -h]] },
      { n: [0, -1, 0], q: [[-h, -h, -h], [h, -h, -h], [h, -h, h], [-h, -h, h]] },
    ];
    const uvs = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const f of faces) {
      for (const idx of [0, 1, 2, 0, 2, 3]) {
        pos.push(f.q[idx][0], f.q[idx][1], f.q[idx][2]);
        norm.push(f.n[0], f.n[1], f.n[2]);
        uv.push(uvs[idx][0], uvs[idx][1]);
      }
    }
    return cleanGeo(BufferGeo, BufAttr, pos, norm, 'uv', uv, 2);
  }

  function updateCoinHud() {
    const el = document.getElementById('wrKidsCoins');
    if (el) el.textContent = `Münzen: ${coinCount}`;
  }

  function stepProps(dt: number, t: number) {
    if (!applied) return;
    const car = rally.g && rally.g.actor && rally.g.actor.v && rally.g.actor.v.pos;
    const inDrive = rally.ui && rally.ui.screen === 'hud' && !boostBadgeBlocked();

    if (boostT > 0) {
      boostT = Math.max(0, boostT - dt);
      if (boostBadge) boostBadge.style.display = inDrive ? 'block' : 'none';
    } else if (boostBadge) {
      boostBadge.style.display = 'none';
    }

    for (let i = 0; i < itemData.length; i++) {
      const b = itemData[i], m = itemMeshes[i];
      if (!m) continue;
      if (b.cd > 0) b.cd = Math.max(0, b.cd - dt);
      let near = true;
      if (car) { const dx = car[0] - b.x, dz = car[2] - b.z; near = (dx * dx + dz * dz) < 200 * 200; }
      const vis = b.cd <= 0 && near;
      if (m.visible !== vis) m.visible = vis;
      if (vis) {
        m.position.y = b.y + Math.sin(t * 2.2 + b.ph) * 0.18;
        m.rotation.set(Math.sin(t * 1.3 + b.ph) * 0.12, t * 1.6 + b.ph, 0);
      }
      if (vis && inDrive && car) {
        const dx = car[0] - b.x, dz = car[2] - b.z, dy = car[1] + 0.8 - b.y;
        if (dx * dx + dz * dz < 8.5 && Math.abs(dy) < 2.8) {
          b.cd = 8;
          boostT = 2.8;
          turboCount++;
          m.visible = false;
          playChime('turbo');
        }
      }
    }

    for (let i = 0; i < coinData.length; i++) {
      const c = coinData[i], m = coinMeshes[i];
      if (!m) continue;
      if (c.cd > 0) c.cd = Math.max(0, c.cd - dt);
      let near = true;
      if (car) { const dx = car[0] - c.x, dz = car[2] - c.z; near = (dx * dx + dz * dz) < 180 * 180; }
      const vis = c.cd <= 0 && near;
      if (m.visible !== vis) m.visible = vis;
      if (vis) m.rotation.set(0, t * 2.8 + c.ph, 0);
      if (vis && inDrive && car) {
        const dx = car[0] - c.x, dz = car[2] - c.z, dy = car[1] + 0.8 - c.y;
        if (dx * dx + dz * dz < 7.0 && Math.abs(dy) < 2.6) {
          c.cd = 12;
          coinCount++;
          updateCoinHud();
          m.visible = false;
          playChime('coin');
        }
      }
    }
  }

  function boostBadgeBlocked() {
    return document.getElementById('wrKidsMenu') && document.getElementById('wrKidsMenu').classList.contains('on');
  }

  function applyStyle(scene: any) {
    if (styleApplied || !enabled) return;
    scene = scene || (rally.theatre && rally.theatre.world && rally.theatre.world.scene);
    if (!scene) return;
    const stdMats = new Set();
    const skipMats = new Set();
    for (const grp of [rally.theatre && rally.theatre.car && rally.theatre.car.group, rally.theatre && rally.theatre.ghost && rally.theatre.ghost.group]) {
      if (!grp || typeof grp.traverse !== 'function') continue;
      grp.traverse((o: any) => {
        if (!o.isMesh) return;
        const ml = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ml) if (m) skipMats.add(m);
      });
    }
    scene.traverse((o: any) => {
      if (!o.isMesh) return;
      const ml = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of ml) {
        if (!m || skipMats.has(m)) continue;
        if ((m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) && !m.transparent) stdMats.add(m);
      }
    });
    for (const m of stdMats) {
      patchMaterial(m);
      if (m.color && m.color.clone) {
        colorSaves.push({ m, col: m.color.clone() });
        try {
          const hsl = {};
          m.color.getHSL(hsl);
          m.color.setHSL(hsl.h, Math.min(1, hsl.s * 1.18 + 0.03), Math.min(0.9, hsl.l * 1.04 + 0.02));
        } catch {}
      }
    }
    const post = rally.g && rally.g.post;
    if (post && post.settings) {
      savedPost = {};
      const setP = (k, v) => { if (k in post.settings) { savedPost[k] = post.settings[k]; post.settings[k] = v; } };
      setP('motionBlur', 0); setP('dof', false); setP('grain', 0); setP('ao', 0);
      setP('vignette', 0); setP('sharpen', 1.2); setP('lens', 0); setP('flare', 0);
      setP('bloom', 0.35);
    }
    const view = document.getElementById('view');
    if (view) {
      savedFilter = view.style.filter || '';
      view.style.filter = 'saturate(1.16) contrast(1.11) brightness(1.02)';
    }
    styleApplied = true;
    try { rally.paint && rally.paint(); } catch {}
  }

  function clearStyle() {
    if (!styleApplied && !patchedMats.length) return;
    for (const p of patchedMats) {
      try {
        p.m.onBeforeCompile = p.obc;
        p.m.customProgramCacheKey = p.ck;
        p.m.roughness = p.rough;
        p.m.needsUpdate = true;
      } catch {}
    }
    patchedMats = [];
    for (const cs of colorSaves) {
      try { cs.m.color.copy(cs.col); } catch {}
    }
    colorSaves = [];
    if (savedPost && rally.g && rally.g.post && rally.g.post.settings) {
      for (const k of Object.keys(savedPost)) rally.g.post.settings[k] = savedPost[k];
    }
    savedPost = null;
    const view = document.getElementById('view');
    if (view && savedFilter !== null) {
      view.style.filter = savedFilter;
      savedFilter = null;
    }
    styleApplied = false;
    try { rally.paint && rally.paint(); } catch {}
  }

  function cleanup(repaint = true) {
    clearStyle();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    for (let i = addedObjects.length - 1; i >= 0; i--) {
      try { addedObjects[i].removeFromParent(); } catch {}
    }
    addedObjects = [];
    rootGroup = null;
    itemMeshes = [];
    coinMeshes = [];
    itemData = [];
    coinData = [];
    boostT = 0;
    if (boostBadge) boostBadge.style.display = 'none';

    for (const m of disposableMats) {
      try { m.dispose(); } catch {}
    }
    disposableMats = [];
    for (const g of disposableGeos) {
      try { g.dispose(); } catch {}
    }
    disposableGeos = [];
    for (const t of disposableTex) {
      try { t.dispose(); } catch {}
    }
    disposableTex = [];

    if (applied && repaint) {
      try { rally.paint && rally.paint(); } catch {}
    }
    applied = false;
    appliedSceneUuid = null;
    appliedWorldRef = null;
    appliedStageRef = null;
    appliedStageId = null;
  }

  function kidsActive() {
    const k = (window as any).__wrKids;
    return !!(k && k.isActive());
  }

  setInterval(() => {
    try {
      if (!kidsActive()) {
        if (applied || styleApplied) cleanup(true);
        return;
      }
      const scene = rally.theatre && rally.theatre.world && rally.theatre.world.scene;
      const currentUuid = scene ? scene.uuid : null;
      if (!scene || !currentUuid) return;
      const wNow = rally.theatre && rally.theatre.world;
      const stNow = wNow && wNow.stage;
      const sidNow = (rally.flow && rally.flow.stage && rally.flow.stage.id) || (stNow && stNow.id) || null;
      if (!applied || appliedSceneUuid !== currentUuid || appliedWorldRef !== wNow || appliedStageRef !== stNow || appliedStageId !== sidNow) apply(scene);
      else if (enabled && !styleApplied) applyStyle(scene);
      else if (!enabled && styleApplied) clearStyle();
    } catch (e) {
      console.warn('Kids graphics update skipped:', e && e.message);
    }
  }, 350);

  const api = {
    isEnabled: () => enabled,
    isApplied: () => applied,
    isStyleApplied: () => styleApplied,
    getBoost: () => boostT,
    getStats: () => ({ coins: coinCount, turbos: turboCount, coinsTotal: coinData.length, boostT: +boostT.toFixed(2) }),
    debugObjects: () => addedObjects,
    getAppliedStageId: () => appliedStageId,
    debugTargets: () => {
      const p = rally.g && rally.g.actor && rally.g.actor.v && rally.g.actor.v.pos;
      let nearCoins = 0;
      if (p) for (const c of coinData) { if (c.cd > 0) continue; const dx = c.x - p[0], dz = c.z - p[2]; if (dx * dx + dz * dz < 120 * 120) nearCoins++; }
      return { item: itemData.find(b => b.cd === 0) || null, coin: coinData.find(c => c.cd === 0) || null, nearCoins, propsCount: rootGroup ? 1 : addedObjects.length };
    },
    enable() {
      enabled = true;
      try { localStorage.setItem(STORE_KEY, 'on'); } catch {}
      if (kidsActive()) {
        const scene = rally.theatre && rally.theatre.world && rally.theatre.world.scene;
        if (!applied && scene) apply(scene);
        else applyStyle(scene);
      }
    },
    disable() {
      enabled = false;
      try { localStorage.setItem(STORE_KEY, 'off'); } catch {}
      clearStyle();
    },
    reapply() {
      if (kidsActive()) {
        const scene = rally.theatre && rally.theatre.world && rally.theatre.world.scene;
        if (!applied && scene) apply(scene);
        else if (enabled) applyStyle(scene);
        else clearStyle();
      } else if (applied || styleApplied) {
        cleanup(true);
      }
    },
  };
  (window as any).__wrKidsGfx = api;
  return api;
}
