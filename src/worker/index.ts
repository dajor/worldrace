// @ts-nocheck
import versionData from '../data/version.json';
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from '@simplewebauthn/server';

interface Env {
  WR_DATA: any;
  ASSETS: any;
}

const enc = new TextEncoder();
const dec = new TextDecoder();

function b64urlFromBytes(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function bytesFromB64url(s: string): Uint8Array {
  const pad = s.length % 4 === 0 ? '' : '='.repeat(4 - (s.length % 4));
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function b64FromBytes(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function bytesFromB64(s: string): Uint8Array {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function randBytes(n: number): Uint8Array {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return b;
}

function json(data: any, status = 200, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('Origin');
  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

let cachedSecret: Promise<CryptoKey> | null = null;
function getHmacKey(env: Env): Promise<CryptoKey> {
  if (!cachedSecret) {
    cachedSecret = (async () => {
      let secretStr = await env.WR_DATA.get('meta:hmac_secret');
      if (!secretStr) {
        secretStr = b64FromBytes(randBytes(32));
        await env.WR_DATA.put('meta:hmac_secret', secretStr);
      }
      return crypto.subtle.importKey('raw', bytesFromB64(secretStr), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
    })().catch((e) => {
      cachedSecret = null;
      throw e;
    });
  }
  return cachedSecret;
}

async function signToken(payloadObj: any, env: Env): Promise<string> {
  const body = b64urlFromBytes(enc.encode(JSON.stringify(payloadObj)));
  const key = await getHmacKey(env);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(body));
  return `${body}.${b64urlFromBytes(new Uint8Array(sig))}`;
}

async function verifyToken(token: string, env: Env): Promise<any | null> {
  try {
    const [body, sig] = token.split('.');
    if (!body || !sig) return null;
    const key = await getHmacKey(env);
    const ok = await crypto.subtle.verify('HMAC', key, bytesFromB64url(sig) as BufferSource, enc.encode(body) as BufferSource);
    if (!ok) return null;
    const data = JSON.parse(dec.decode(bytesFromB64url(body)));
    if (!data || typeof data.uid !== 'string' || typeof data.exp !== 'number' || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

async function issueSession(user: any, env: Env): Promise<string> {
  return signToken(
    {
      uid: user.id,
      name: user.displayName || user.username,
      guest: !!user.isGuest,
      exp: Date.now() + 60 * 24 * 3600 * 1000,
    },
    env,
  );
}

async function currentUser(request: Request, env: Env): Promise<any | null> {
  const auth = request.headers.get('Authorization') || '';
  if (!auth.startsWith('Bearer ')) return null;
  return verifyToken(auth.slice(7).trim(), env);
}

function publicUser(u: any) {
  return { id: u.id, username: u.username, displayName: u.displayName, isGuest: !!u.isGuest, hasPassword: !!u.hash, createdAt: u.createdAt };
}

async function hashPassword(password: string, saltB64?: string) {
  const salt = saltB64 ? bytesFromB64(saltB64) : randBytes(16);
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salt as BufferSource, iterations: 100000, hash: 'SHA-256' }, baseKey, 256);
  return { salt: b64FromBytes(salt), hash: b64FromBytes(new Uint8Array(bits)) };
}

function cleanUsername(v: any): string {
  return typeof v === 'string' ? v.trim().toLowerCase() : '';
}

function cleanDisplayName(v: any, fallback: string): string {
  if (typeof v !== 'string') return fallback;
  const s = v.replace(/[<>\x00-\x1f\x7f]/g, '').trim().slice(0, 24);
  return s || fallback;
}

function validUsername(u: string): boolean {
  return u.length >= 3 && u.length <= 24 && /^[a-z0-9_äöüß.\-]+$/i.test(u);
}

async function rateLimit(request: Request, env: Env): Promise<boolean> {
  try {
    const ip = request.headers.get('CF-Connecting-IP') || 'local';
    const bucket = Math.floor(Date.now() / 60000);
    const key = `rl:${ip}:${bucket}`;
    const n = Number((await env.WR_DATA.get(key)) || '0') + 1;
    await env.WR_DATA.put(key, String(n), { expirationTtl: 180 });
    return n <= 60;
  } catch {
    return true;
  }
}

function rpInfo(request: Request, url: URL) {
  const originHeader = request.headers.get('Origin') || url.origin;
  let origin = url.origin, host = url.hostname;
  try {
    const o = new URL(originHeader);
    origin = o.origin;
    host = o.hostname;
  } catch {}
  return { origin, rpID: host };
}

const KV_READ_OPTS = { cacheTtl: 30 };

async function kvJson(key: string, env: Env) {
  return env.WR_DATA.get(key, { type: 'json', ...KV_READ_OPTS });
}

async function bumpGlobalUsers(env: Env) {
  const g = (await kvJson('stats:global', env)) || { totalRuns: 0, totalUsers: 0, totalKm: 0, totalSeconds: 0, byCourse: {} };
  g.totalUsers = (g.totalUsers || 0) + 1;
  await env.WR_DATA.put('stats:global', JSON.stringify(g));
}

async function createUserRecord(user: any, env: Env) {
  const jsonStr = JSON.stringify(user);
  const writes = [env.WR_DATA.put(`user:id:${user.id}`, jsonStr)];
  if (!user.isGuest && user.username) writes.push(env.WR_DATA.put(`user:name:${user.username}`, jsonStr));
  await Promise.all(writes);
  await bumpGlobalUsers(env);
}

async function getUserByName(usernameLower: string, env: Env) {
  return (await kvJson(`user:name:${usernameLower}`, env)) as any;
}

async function getUserById(id: string, env: Env) {
  return (await kvJson(`user:id:${id}`, env)) as any;
}

async function recordPasskey(userId: string, cred: { id: string; publicKey: Uint8Array; counter: number; transports?: string[] }, rpId: string, env: Env) {
  const entry = {
    id: cred.id,
    userId,
    publicKey: b64FromBytes(cred.publicKey),
    counter: cred.counter || 0,
    transports: cred.transports || [],
    rpId,
    createdAt: Date.now(),
  };
  await env.WR_DATA.put(`pk:${cred.id}`, JSON.stringify(entry));
  const list = ((await env.WR_DATA.get(`pks:${userId}`, 'json')) as string[]) || [];
  if (!list.includes(cred.id)) list.push(cred.id);
  await env.WR_DATA.put(`pks:${userId}`, JSON.stringify(list));
}

async function userPasskeys(userId: string, rpId: string, env: Env) {
  const list = ((await kvJson(`pks:${userId}`, env)) as string[]) || [];
  const out = [];
  for (const id of list.slice(0, 20)) {
    const rec = (await env.WR_DATA.get(`pk:${id}`, 'json')) as any;
    if (rec && rec.rpId === rpId) out.push(rec);
  }
  return out;
}

function emptyUserStats() {
  return { runs: 0, hasDriven: false, totalKm: 0, totalSeconds: 0, bestTopSpeedKmh: 0, pb: {}, byCourse: {}, recent: [] };
}

const COMMUNITY_KEY = 'stats:community';
const COMMUNITY_RECONCILE_MS = 24 * 3600 * 1000;

function emptyCommunity() {
  return { initialized: false, userKinds: {} as Record<string, string>, driverIds: {} as Record<string, number>, reconciledAt: 0, updatedAt: 0 };
}

function publicCommunity(c: any, global?: any) {
  const kinds = (c && c.userKinds) || {};
  const drivers = (c && c.driverIds) || {};
  let registeredUsers = 0, guestUsers = 0, registeredDrivers = 0;
  for (const uid of Object.keys(kinds)) {
    if (kinds[uid] === 'guest') guestUsers++;
    else registeredUsers++;
  }
  for (const uid of Object.keys(drivers)) {
    if (kinds[uid] !== 'guest') registeredDrivers++;
  }
  return {
    registeredUsers,
    guestUsers,
    totalProfiles: registeredUsers + guestUsers,
    driversCount: Object.keys(drivers).length,
    registeredDrivers,
    totalRuns: Number((global && global.totalRuns) || 0),
    updatedAt: (c && c.updatedAt) || 0,
    reconciledAt: (c && c.reconciledAt) || 0,
  };
}

async function kvListAll(env: Env, prefix: string): Promise<string[]> {
  const names: string[] = [];
  let cursor: string | undefined;
  for (let i = 0; i < 50; i++) {
    const page: any = await env.WR_DATA.list(cursor ? { prefix, limit: 1000, cursor } : { prefix, limit: 1000 });
    for (const k of page.keys || []) names.push(k.name);
    if (page.list_complete || !page.cursor || !(page.keys || []).length) break;
    cursor = page.cursor;
  }
  return names;
}

async function mapBatched<T>(items: string[], size: number, fn: (item: string) => Promise<T>): Promise<T[]> {
  const out: T[] = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(...(await Promise.all(items.slice(i, i + size).map(fn))));
  }
  return out;
}

async function reconcileCommunity(env: Env): Promise<any> {
  const prev = ((await env.WR_DATA.get(COMMUNITY_KEY, 'json').catch(() => null)) as any) || emptyCommunity();
  const prevKinds = prev.userKinds || {};
  const prevDrivers = prev.driverIds || {};
  const [userKeys, lbKeys] = await Promise.all([kvListAll(env, 'user:id:'), kvListAll(env, 'lb:')]);
  const uids = userKeys.map((k) => k.slice('user:id:'.length));
  const users = await mapBatched(userKeys.slice(0, 20000), 25, (k) => env.WR_DATA.get(k, 'json').catch(() => null));
  const ustats = await mapBatched(uids.slice(0, 20000), 25, (id) => env.WR_DATA.get(`stats:user:${id}`, 'json').catch(() => null));
  const lbs = await mapBatched(lbKeys.slice(0, 500), 25, (k) => env.WR_DATA.get(k, 'json').catch(() => null));

  const userKinds: Record<string, string> = { ...prevKinds };
  for (let i = 0; i < uids.length; i++) {
    const u = users[i] as any;
    if (u && u.id) userKinds[u.id] = u.isGuest ? 'guest' : 'reg';
  }
  const driverIds: Record<string, number> = { ...prevDrivers };
  for (let i = 0; i < uids.length; i++) {
    const st = ustats[i] as any;
    const id = (users[i] as any)?.id || uids[i];
    if (st && ((st.runs || 0) > 0 || st.hasDriven)) driverIds[id] = 1;
  }
  for (const lb of lbs as any[]) {
    for (const e of (lb && lb.entries) || []) {
      if (e && e.userId) driverIds[e.userId] = 1;
    }
  }
  const next = { initialized: true, userKinds, driverIds, reconciledAt: Date.now(), updatedAt: Date.now() };
  await env.WR_DATA.put(COMMUNITY_KEY, JSON.stringify(next));
  return next;
}

async function getCommunity(env: Env, global?: any, refreshIfMissing = true) {
  let c = (await kvJson(COMMUNITY_KEY, env).catch(() => null)) as any;
  if ((!c || !c.initialized) && refreshIfMissing) c = await reconcileCommunity(env);
  return publicCommunity(c || emptyCommunity(), global);
}

async function markCommunity(env: Env, opts: { uid?: string; kind?: 'reg' | 'guest'; drove?: boolean }) {
  let c = (await env.WR_DATA.get(COMMUNITY_KEY, 'json').catch(() => null)) as any;
  if (!c || !c.initialized) c = await reconcileCommunity(env);
  const userKinds = { ...(c.userKinds || {}) };
  const driverIds = { ...(c.driverIds || {}) };
  let changed = false;
  if (opts.uid && opts.kind && userKinds[opts.uid] !== opts.kind) {
    if (opts.kind === 'reg' || !userKinds[opts.uid] || userKinds[opts.uid] === 'guest') {
      userKinds[opts.uid] = opts.kind;
      changed = true;
    }
  }
  if (opts.uid && opts.drove && !driverIds[opts.uid]) {
    driverIds[opts.uid] = 1;
    changed = true;
  }
  if (changed) {
    await env.WR_DATA.put(COMMUNITY_KEY, JSON.stringify({ ...c, initialized: true, userKinds, driverIds, updatedAt: Date.now() }));
  }
}

const BOARD_COURSES = ['forest', 'snow', 'bavaria', 'srilanka', 'kaarnajoki', 'sarvaz'];

function boardKeyFor(course: string, reverse: boolean, mode: string) {
  return mode === 'kids' ? `lb:${course}:kids` : `lb:${course}:${reverse ? 'rev' : 'fwd'}`;
}

function publicBoardEntry(e: any, i: number) {
  return {
    id: e.id,
    rank: i + 1,
    userId: e.userId,
    name: e.name,
    guest: !!e.guest,
    course: e.course,
    reverse: !!e.reverse,
    mode: e.mode === 'kids' ? 'kids' : 'classic',
    condition: e.condition,
    car: e.car,
    timeSec: e.timeSec,
    topSpeedKmh: e.topSpeedKmh,
  };
}

async function submitRun(body: any, userSession: any, env: Env) {
  const cleanId = (v: any, max = 32) => (typeof v === 'string' && new RegExp(`^[a-z0-9_-]{1,${max}}$`, 'i').test(v) ? v.toLowerCase() : null);
  const course = cleanId(body.course);
  const mode = body.mode === 'kids' ? 'kids' : 'classic';
  const condition = cleanId(body.condition || 'clear', 24) || 'clear';
  const car = cleanId(body.car || 'car', 32) || 'car';
  const tyre = typeof body.tyre === 'string' ? body.tyre.slice(0, 20) : '';
  const reverse = mode === 'kids' ? false : !!body.reverse;
  const timeSec = Number(body.timeSec);
  const penaltySec = Number.isFinite(Number(body.penaltySec)) ? Math.max(0, Math.min(600, Number(body.penaltySec))) : 0;
  const topSpeedKmh = Math.max(0, Math.min(500, Number(body.topSpeedKmh) || 0));
  const avgSpeedKmh = Math.max(0, Math.min(500, Number(body.avgSpeedKmh) || 0));
  const lengthKm = Math.max(0.05, Math.min(200, Number(body.lengthKm) || 6));
  if (!course || !Number.isFinite(timeSec) || timeSec < 15 || timeSec > 3600) {
    return { error: 'Ungültige Laufzeit oder Strecke.', status: 400 };
  }

  const dirKey = mode === 'kids' ? 'kids' : (reverse ? 'rev' : 'fwd');
  const lbKey = boardKeyFor(course, reverse, mode);
  const lb = (await kvJson(lbKey, env)) || { entries: [] };
  const entries: any[] = Array.isArray(lb.entries) ? lb.entries : [];
  const freshUser = await getUserById(userSession.uid, env).catch(() => null);
  const driverName = cleanDisplayName((freshUser && freshUser.displayName) || userSession.name, 'Fahrer');
  const isGuest = freshUser ? !!freshUser.isGuest : !!userSession.guest;
  const existingIdx = entries.findIndex((e) => e.userId === userSession.uid);
  const prevBest = existingIdx >= 0 ? entries[existingIdx].timeSec : Infinity;

  const entry = {
    id: b64urlFromBytes(randBytes(8)),
    userId: userSession.uid,
    name: driverName,
    guest: isGuest,
    course,
    reverse,
    mode,
    condition,
    car,
    tyre,
    timeSec: Math.round(timeSec * 1000) / 1000,
    penaltySec: Math.round(penaltySec * 100) / 100,
    topSpeedKmh: Math.round(topSpeedKmh * 10) / 10,
    avgSpeedKmh: Math.round(avgSpeedKmh * 10) / 10,
    createdAt: Date.now(),
  };

  const nextEntries = entries.slice();
  const improved = timeSec < prevBest;
  if (improved) {
    if (existingIdx >= 0) nextEntries.splice(existingIdx, 1);
    nextEntries.push(entry);
  } else if (existingIdx >= 0) {
    // Keep best time, refresh name/car metadata on repeat runs
    nextEntries[existingIdx] = {
      ...nextEntries[existingIdx],
      name: entry.name,
      guest: entry.guest,
      car: entry.car,
      mode: entry.mode,
    };
  }
  nextEntries.sort((a, b) => a.timeSec - b.timeSec);
  const capped = nextEntries.slice(0, 300);

  const statsKey = `stats:user:${userSession.uid}`;
  const us = (await env.WR_DATA.get(statsKey, 'json').catch(() => null)) || emptyUserStats();
  const newlyDriven = !us.hasDriven;
  if (newlyDriven) {
    us.hasDriven = true;
    us.firstDriveAt = us.firstDriveAt || Date.now();
  }
  const prevPb = us.pb[`${course}:${dirKey}`];
  const isPersonalBest = improved && timeSec < (prevPb || Infinity);

  us.runs = (us.runs || 0) + 1;
  us.totalKm = Math.round(((us.totalKm || 0) + lengthKm) * 100) / 100;
  us.totalSeconds = Math.round((us.totalSeconds || 0) + timeSec);
  us.bestTopSpeedKmh = Math.max(us.bestTopSpeedKmh || 0, entry.topSpeedKmh);
  us.byCourse = us.byCourse || {};
  us.byCourse[course] = (us.byCourse[course] || 0) + 1;
  if (timeSec < (prevPb || Infinity)) us.pb[`${course}:${dirKey}`] = entry.timeSec;
  us.recent = [entry, ...((us.recent || []).filter((r) => r.id !== entry.id))].slice(0, 12);

  const g = (await kvJson('stats:global', env)) || { totalRuns: 0, totalUsers: 0, totalKm: 0, totalSeconds: 0, byCourse: {} };
  g.totalRuns = (g.totalRuns || 0) + 1;
  g.totalKm = Math.round(((g.totalKm || 0) + lengthKm) * 10) / 10;
  g.totalSeconds = Math.round((g.totalSeconds || 0) + timeSec);
  g.byCourse = g.byCourse || {};
  g.byCourse[course] = (g.byCourse[course] || 0) + 1;
  g.updatedAt = Date.now();

  const rank = capped.findIndex((e) => e.userId === userSession.uid) + 1;
  await Promise.all([
    env.WR_DATA.put(lbKey, JSON.stringify({ entries: capped, updatedAt: Date.now() })),
    env.WR_DATA.put(statsKey, JSON.stringify(us)),
    env.WR_DATA.put('stats:global', JSON.stringify(g)),
    newlyDriven ? markCommunity(env, { uid: userSession.uid, kind: isGuest ? 'guest' : 'reg', drove: true }) : Promise.resolve(),
  ]);

  return {
    data: {
      ok: true,
      entry,
      rank: rank || null,
      isPersonalBest,
      isCourseRecord: rank === 1 && improved,
      totalEntries: capped.length,
      topTen: capped.slice(0, 10).map((e, i) => publicBoardEntry(e, i)),
      topTenCutoffSec: capped.length >= 10 ? capped[9].timeSec : null,
      boardMode: mode,
    },
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    const ch = corsHeaders(request);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: ch });

    const send = (data: any, status = 200) => json(data, status, ch);

    try {
      const path = url.pathname.replace(/\/+$/, '');
      const method = request.method;

      if (path === '/api/health' && method === 'GET') {
        return send({ ok: true, storage: 'kv', time: Date.now() });
      }

      if (path === '/api/version' && method === 'GET') {
        return send({ version: versionData.version });
      }

      if (method === 'GET' && path === '/api/leaderboard') {
        const course = (url.searchParams.get('course') || 'bavaria').toLowerCase();
        const dirParam = url.searchParams.get('reverse');
        const dirKey = dirParam === '1' || dirParam === 'true' ? 'rev' : dirParam === '0' || dirParam === 'false' ? 'fwd' : null;
        const condition = url.searchParams.get('condition') || 'all';
        const modeParam = url.searchParams.get('mode');
        const modeFilter = modeParam === 'kids' || modeParam === 'classic' || modeParam === 'all' ? modeParam : 'classic';
        let entries: any[] = [];
        const matchesCond = (e: any) => condition === 'all' || e.condition === condition;
        const mergeBest = (lists: any[]) => {
          const map = new Map<string, any>();
          for (const list of lists) {
            for (const e of list || []) {
              if (!matchesCond(e)) continue;
              if (!map.has(e.userId) || e.timeSec < map.get(e.userId).timeSec) map.set(e.userId, e);
            }
          }
          return [...map.values()];
        };
        if (modeFilter === 'kids') {
          const lb = await kvJson(`lb:${course}:kids`, env);
          entries = mergeBest([(lb as any)?.entries || []]);
        } else if (modeFilter === 'all') {
          const [fwd, rev, kids] = await Promise.all([
            kvJson(`lb:${course}:fwd`, env),
            kvJson(`lb:${course}:rev`, env),
            kvJson(`lb:${course}:kids`, env),
          ]);
          entries = mergeBest([(fwd as any)?.entries || [], (rev as any)?.entries || [], (kids as any)?.entries || []]);
        } else if (dirKey) {
          const lb = await kvJson(`lb:${course}:${dirKey}`, env);
          entries = mergeBest([(lb as any)?.entries || []]);
        } else {
          const [fwd, rev] = await Promise.all([
            kvJson(`lb:${course}:fwd`, env),
            kvJson(`lb:${course}:rev`, env),
          ]);
          entries = mergeBest([(fwd as any)?.entries || [], (rev as any)?.entries || []]);
        }
        entries = entries.sort((a, b) => a.timeSec - b.timeSec);
        const global = await kvJson('stats:global', env);
        const community = await getCommunity(env, global);
        return send({ entries: entries.slice(0, 100).map((e, i) => ({ ...e, rank: i + 1 })), totalEntries: entries.length, global, community, mode: modeFilter });
      }

      if (method === 'GET' && path === '/api/stats') {
        const global = (await kvJson('stats:global', env)) || { totalRuns: 0, totalUsers: 0, totalKm: 0, totalSeconds: 0, byCourse: {} };
        const community = await getCommunity(env, global);
        return send({ global, community });
      }

      if (method === 'GET' && path === '/api/community') {
        const global = (await kvJson('stats:global', env)) || { totalRuns: 0 };
        const community = await getCommunity(env, global);
        return send({ community });
      }

      if (path.startsWith('/api/auth/') && !(await rateLimit(request, env))) {
        return send({ error: 'Zu viele Anfragen. Bitte kurz warten.' }, 429);
      }

      if (method === 'POST' && path === '/api/auth/password/register') {
        const body = await request.json();
        const username = cleanUsername(body.username);
        const password = typeof body.password === 'string' ? body.password : '';
        if (!validUsername(username)) return send({ error: 'Benutzername muss 3–24 Zeichen lang sein (Buchstaben, Zahlen, _, -, .).' }, 400);
        if (password.length < 6) return send({ error: 'Passwort muss mindestens 6 Zeichen lang sein.' }, 400);
        if (await getUserByName(username, env)) return send({ error: 'Dieser Benutzername ist bereits vergeben.' }, 409);
        const { salt, hash } = await hashPassword(password);
        const user = {
          id: crypto.randomUUID(),
          username,
          displayName: cleanDisplayName(body.displayName || body.username, username),
          salt,
          hash,
          isGuest: false,
          createdAt: Date.now(),
        };
        await createUserRecord(user, env);
        await markCommunity(env, { uid: user.id, kind: 'reg' });
        return send({ token: await issueSession(user, env), user: publicUser(user) });
      }

      if (method === 'POST' && path === '/api/auth/password/login') {
        const body = await request.json();
        const username = cleanUsername(body.username);
        const password = typeof body.password === 'string' ? body.password : '';
        const user = await getUserByName(username, env);
        if (!user || !user.hash || !user.salt) return send({ error: 'Benutzername oder Passwort falsch (oder Konto nutzt Passkey).' }, 401);
        const candidate = await hashPassword(password, user.salt);
        if (candidate.hash !== user.hash) return send({ error: 'Benutzername oder Passwort falsch.' }, 401);
        return send({ token: await issueSession(user, env), user: publicUser(user) });
      }

      if (method === 'POST' && path === '/api/auth/guest') {
        const body = await request.json().catch(() => ({}));
        const suffix = b64urlFromBytes(randBytes(3)).toLowerCase().replace(/[^a-z0-9]/g, 'x').slice(0, 5);
        const id = crypto.randomUUID();
        const user = {
          id,
          username: `gast_${suffix}`,
          displayName: cleanDisplayName(body.nickname, `Gast ${suffix.toUpperCase()}`),
          isGuest: true,
          createdAt: Date.now(),
        };
        await env.WR_DATA.put(`user:id:${user.id}`, JSON.stringify(user));
        await bumpGlobalUsers(env);
        await markCommunity(env, { uid: user.id, kind: 'guest' });
        return send({ token: await issueSession(user, env), user: publicUser(user) });
      }

      if (method === 'POST' && path === '/api/auth/passkey/register/options') {
        const body = await request.json().catch(() => ({}));
        const attach = body.attach === true;
        const sess = attach ? await currentUser(request, env) : null;
        if (attach && !sess) return send({ error: 'Bitte zuerst einloggen, um diesem Konto einen Passkey hinzuzufügen.' }, 401);
        const { origin, rpID } = rpInfo(request, url);
        let username = cleanUsername(body.username);
        let displayName = '';
        let uid = '';
        let userID: Uint8Array;
        let excludeCredentials: any[] = [];
        if (attach) {
          const u = await getUserById(sess.uid, env);
          if (!u) return send({ error: 'Konto nicht gefunden.' }, 401);
          username = u.username;
          displayName = u.displayName || u.username;
          uid = u.id;
          userID = enc.encode(u.id).slice(0, 64);
          const existing = await userPasskeys(u.id, rpID, env);
          excludeCredentials = existing.map((c: any) => ({ id: c.id, transports: c.transports || [] }));
        } else {
          if (!validUsername(username)) return send({ error: 'Benutzername muss 3–24 Zeichen lang sein (Buchstaben, Zahlen, _, -, .).' }, 400);
          if (await getUserByName(username, env)) return send({ error: 'Dieser Benutzername ist bereits vergeben.' }, 409);
          uid = crypto.randomUUID();
          displayName = cleanDisplayName(body.displayName || body.username, username);
          userID = crypto.getRandomValues(new Uint8Array(32));
        }
        const options = await generateRegistrationOptions({
          rpName: 'World Race',
          rpID,
          userName: username,
          userID,
          userDisplayName: displayName,
          attestationType: 'none',
          authenticatorSelection: { residentKey: 'preferred', userVerification: 'preferred' },
          supportedAlgorithmIDs: [-7, -257],
          excludeCredentials,
        });
        const key = b64urlFromBytes(randBytes(16));
        await env.WR_DATA.put(
          `chal:${key}`,
          JSON.stringify({ kind: 'register', attach, challenge: options.challenge, username, uid, displayName, origin, rpID, createdAt: Date.now() }),
          { expirationTtl: 300 },
        );
        return send({ key, options });
      }

      if (method === 'POST' && path === '/api/auth/passkey/register/verify') {
        const body = await request.json();
        const chal = body.key ? ((await env.WR_DATA.get(`chal:${body.key}`, 'json')) as any) : null;
        if (!chal || chal.kind !== 'register' || Date.now() - chal.createdAt > 300000) return send({ error: 'Anmeldung abgelaufen. Bitte erneut versuchen.' }, 400);
        const verification = await verifyRegistrationResponse({
          response: body.response,
          expectedChallenge: chal.challenge,
          expectedOrigin: chal.origin,
          expectedRPID: chal.rpID,
          requireUserVerification: false,
        });
        if (!verification.verified || !verification.registrationInfo) return send({ error: 'Passkey wurde nicht bestätigt.' }, 400);
        const cred = verification.registrationInfo.credential;
        if (chal.attach) {
          const existingUser = await getUserById(chal.uid, env);
          if (!existingUser) return send({ error: 'Konto nicht gefunden.' }, 400);
          existingUser.isGuest = false;
          await env.WR_DATA.put(`user:id:${existingUser.id}`, JSON.stringify(existingUser));
          if (existingUser.username) await env.WR_DATA.put(`user:name:${existingUser.username}`, JSON.stringify(existingUser));
          await recordPasskey(existingUser.id, cred, chal.rpID, env);
          await markCommunity(env, { uid: existingUser.id, kind: 'reg' });
          const { rpID: curRp } = rpInfo(request, url);
          const allPks = await userPasskeys(existingUser.id, curRp, env);
          return send({ token: await issueSession(existingUser, env), user: { ...publicUser(existingUser), passkeyCount: allPks.length } });
        }
        if (await getUserByName(chal.username, env)) return send({ error: 'Dieser Benutzername ist inzwischen vergeben.' }, 409);
        const user = {
          id: chal.uid,
          username: chal.username,
          displayName: chal.displayName,
          isGuest: false,
          createdAt: Date.now(),
        };
        await createUserRecord(user, env);
        await recordPasskey(user.id, cred, chal.rpID, env);
        await markCommunity(env, { uid: user.id, kind: 'reg' });
        const { rpID: newRp } = rpInfo(request, url);
        const newPks = await userPasskeys(user.id, newRp, env);
        return send({ token: await issueSession(user, env), user: { ...publicUser(user), passkeyCount: newPks.length } });
      }

      if (method === 'POST' && path === '/api/auth/passkey/login/options') {
        const body = await request.json().catch(() => ({}));
        const { origin, rpID } = rpInfo(request, url);
        const username = cleanUsername(body.username);
        let user = null;
        let allowCredentials: any[] = [];
        if (username) {
          user = await getUserByName(username, env);
          if (user) {
            const creds = await userPasskeys(user.id, rpID, env);
            allowCredentials = creds.map((c) => ({ id: c.id, transports: c.transports }));
          }
        }
        const options = await generateAuthenticationOptions({
          rpID,
          allowCredentials,
          userVerification: 'preferred',
        });
        const key = b64urlFromBytes(randBytes(16));
        await env.WR_DATA.put(
          `chal:${key}`,
          JSON.stringify({ kind: 'login', challenge: options.challenge, uid: user ? user.id : null, origin, rpID, createdAt: Date.now() }),
          { expirationTtl: 300 },
        );
        return send({ key, options });
      }

      if (method === 'POST' && path === '/api/auth/passkey/login/verify') {
        const body = await request.json();
        const chal = body.key ? ((await env.WR_DATA.get(`chal:${body.key}`, 'json')) as any) : null;
        if (!chal || chal.kind !== 'login' || Date.now() - chal.createdAt > 300000) return send({ error: 'Login abgelaufen. Bitte erneut versuchen.' }, 400);
        const response = body.response;
        const pk = response && response.id ? ((await env.WR_DATA.get(`pk:${response.id}`, 'json')) as any) : null;
        if (!pk || pk.rpId !== chal.rpID) return send({ error: 'Passkey für diese Domain nicht gefunden. Nutze die Domain, auf der du ihn erstellt hast, oder Passwort.' }, 401);
        if (chal.uid && chal.uid !== pk.userId) return send({ error: 'Passkey gehört zu einem anderen Konto.' }, 401);
        const credential = {
          id: pk.id,
          publicKey: bytesFromB64(pk.publicKey),
          counter: pk.counter || 0,
          transports: pk.transports || [],
        };
        const verification = await verifyAuthenticationResponse({
          response,
          expectedChallenge: chal.challenge,
          expectedOrigin: chal.origin,
          expectedRPID: chal.rpID,
          credential,
          requireUserVerification: false,
        });
        if (!verification.verified) return send({ error: 'Passkey-Anmeldung fehlgeschlagen.' }, 401);
        pk.counter = verification.authenticationInfo.newCounter || pk.counter || 0;
        await env.WR_DATA.put(`pk:${pk.id}`, JSON.stringify(pk));
        const user = pk.userId ? await getUserById(pk.userId, env) : null;
        if (!user) return send({ error: 'Konto nicht gefunden.' }, 401);
        return send({ token: await issueSession(user, env), user: publicUser(user) });
      }

      const sess = await currentUser(request, env);
      if (!sess) return send({ error: 'Bitte zuerst einloggen (oder als Gast fortfahren).' }, 401);

      if (method === 'GET' && path === '/api/me') {
        const user = await getUserById(sess.uid, env);
        if (!user) return send({ error: 'Konto nicht gefunden.' }, 401);
        const { rpID: meRp } = rpInfo(request, url);
        const pks = await userPasskeys(user.id, meRp, env);
        return send({ user: { ...publicUser(user), passkeyCount: pks.length }, token: await issueSession(user, env) });
      }

      if (method === 'PATCH' && path === '/api/me') {
        const body = await request.json();
        const user = await getUserById(sess.uid, env);
        if (!user) return send({ error: 'Konto nicht gefunden.' }, 401);
        user.displayName = cleanDisplayName(body.displayName, user.displayName);
        await env.WR_DATA.put(`user:id:${user.id}`, JSON.stringify(user));
        if (!user.isGuest && user.username) await env.WR_DATA.put(`user:name:${user.username}`, JSON.stringify(user));

        const ctxCourse = typeof body.context?.course === 'string' ? body.context.course.toLowerCase() : '';
        const courses = Array.from(new Set(BOARD_COURSES.concat(BOARD_COURSES.includes(ctxCourse) ? [] : (ctxCourse ? [ctxCourse] : []))));
        const lbKeys = courses.flatMap((c) => [`lb:${c}:fwd`, `lb:${c}:rev`, `lb:${c}:kids`]);
        const lists = await Promise.all(lbKeys.map((k) => kvJson(k, env)));
        const puts: Promise<any>[] = [];
        let ctxBoardList: any[] | null = null;
        let ctxReverse = true;
        let ctxMode = 'classic';
        for (let i = 0; i < lbKeys.length; i++) {
          const list = (lists[i] as any)?.entries;
          if (!Array.isArray(list) || !list.some((e: any) => e.userId === user.id)) continue;
          for (const e of list) if (e.userId === user.id) e.name = user.displayName;
          const updated = list.filter((e: any, idx: number, arr: any[]) => arr.findIndex((x: any) => x.userId === e.userId) === idx).sort((a: any, b: any) => a.timeSec - b.timeSec).slice(0, 300);
          puts.push(env.WR_DATA.put(lbKeys[i], JSON.stringify({ entries: updated, updatedAt: Date.now() })));
          if (ctxCourse && lbKeys[i].startsWith(`lb:${ctxCourse}:`)) {
            const wantMode = body.context?.mode === 'kids' ? 'kids' : 'classic';
            const wantRev = body.context?.reverse === '1' || body.context?.reverse === true || body.context?.reverse === 'true' ? 'rev' : 'fwd';
            const wantKey = boardKeyFor(ctxCourse, wantRev !== 'fwd' && wantRev !== false, wantMode);
            if (lbKeys[i] === wantKey) {
              ctxBoardList = updated;
              ctxReverse = wantRev === 'rev';
              ctxMode = wantMode;
            }
          }
        }
        if (puts.length) await Promise.all(puts);
        let contextBoard = null;
        if (ctxCourse) {
          const wantMode = ctxMode;
          const wantRev = ctxReverse;
          const k = boardKeyFor(ctxCourse, wantRev, wantMode);
          if (!ctxBoardList) {
            const lb = (await kvJson(k, env)) as any;
            ctxBoardList = Array.isArray(lb?.entries) ? lb.entries : [];
          }
          const sorted = ctxBoardList.slice().sort((a: any, b: any) => a.timeSec - b.timeSec);
          const myIdx = sorted.findIndex((e: any) => e.userId === user.id);
          contextBoard = {
            entries: sorted.slice(0, 100).map((e: any, i: number) => publicBoardEntry(e, i)),
            topTen: sorted.slice(0, 10).map((e: any, i: number) => publicBoardEntry(e, i)),
            rank: myIdx >= 0 ? myIdx + 1 : null,
            totalEntries: sorted.length,
            topTenCutoffSec: sorted.length >= 10 ? sorted[9].timeSec : null,
          };
        }
        return send({ user: publicUser(user), token: await issueSession(user, env), contextBoard });
      }

      if (method === 'POST' && path === '/api/auth/logout') {
        return send({ ok: true });
      }

      if (method === 'GET' && path === '/api/me/stats') {
        const stats = (await kvJson(`stats:user:${sess.uid}`, env)) || emptyUserStats();
        return send({ stats });
      }

      if (method === 'POST' && path === '/api/drive') {
        const body = await request.json().catch(() => ({}));
        const statsKey = `stats:user:${sess.uid}`;
        const us = ((await env.WR_DATA.get(statsKey, 'json').catch(() => null)) as any) || emptyUserStats();
        const isNewDriver = !us.hasDriven;
        if (isNewDriver) {
          us.hasDriven = true;
          us.firstDriveAt = Date.now();
          const c = typeof body.course === 'string' ? body.course.toLowerCase().slice(0, 32) : '';
          if (c && /^[a-z0-9_-]+$/.test(c)) us.firstCourse = c;
          await env.WR_DATA.put(statsKey, JSON.stringify(us));
        }
        await markCommunity(env, { uid: sess.uid, kind: sess.guest ? 'guest' : 'reg', drove: true });
        return send({ ok: true, isNewDriver });
      }

      if (method === 'POST' && path === '/api/runs') {
        const body = await request.json();
        const res = await submitRun(body, sess, env);
        if (res.error) return send({ error: res.error }, res.status || 400);
        return send(res.data);
      }

      if (method === 'GET' && path === '/api/saves') {
        const saves = (await env.WR_DATA.get(`saves:${sess.uid}`, 'json')) || [];
        return send({ saves });
      }

      if (method === 'POST' && path === '/api/saves') {
        const body = await request.json();
        const course = typeof body.course === 'string' && /^[a-z0-9_-]{1,32}$/i.test(body.course) ? body.course.toLowerCase() : null;
        const sPos = Number(body.sPos);
        if (!course || !Number.isFinite(sPos) || sPos < 0 || sPos > 100000) return send({ error: 'Ungültiger Spielstand.' }, 400);
        const condition = typeof body.condition === 'string' ? body.condition.slice(0, 24) : 'clear';
        const car = typeof body.car === 'string' && /^[a-z0-9_-]{1,32}$/i.test(body.car) ? body.car : 'vesper';
        const save = {
          id: b64urlFromBytes(randBytes(8)),
          course,
          reverse: !!body.reverse,
          condition,
          car,
          sPos: Math.round(sPos * 10) / 10,
          clock: Number.isFinite(Number(body.clock)) ? Math.round(Number(body.clock) * 100) / 100 : 0,
          label: cleanDisplayName(body.label, `${course} @ ${Math.round(sPos)} m`),
          createdAt: Date.now(),
        };
        const saves = (((await env.WR_DATA.get(`saves:${sess.uid}`, 'json')) as any[]) || []).filter((s) => s.id !== save.id);
        saves.unshift(save);
        const capped = saves.slice(0, 20);
        await env.WR_DATA.put(`saves:${sess.uid}`, JSON.stringify(capped));
        return send({ save, saves: capped });
      }

      if (method === 'POST' && path === '/api/saves/delete') {
        const body = await request.json();
        const saves = (((await env.WR_DATA.get(`saves:${sess.uid}`, 'json')) as any[]) || []).filter((s) => s.id !== body.id);
        await env.WR_DATA.put(`saves:${sess.uid}`, JSON.stringify(saves));
        return send({ saves });
      }

      return send({ error: 'Endpoint nicht gefunden.' }, 404);
    } catch (err: any) {
      console.error('API error:', err && err.message, err && err.stack);
      return send({ error: err && err.message ? err.message : 'Serverfehler.' }, 500);
    }
  },
};

