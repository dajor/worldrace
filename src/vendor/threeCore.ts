// @ts-nocheck
export function init(__ctx: any): void {
var ag = 0, Ip = 1, lg = 2;
__ctx.Ic = 1;
var cg = 2, lr = 3;
__ctx.ps = 0;
__ctx.nn = 1;
__ctx.Mi = 2;
__ctx.Xs = 0;
var Xo = 1, Lp = 2, zp = 3, Fp = 4;
__ctx.cr = 5;
__ctx.nr = 100;
var hg = 101, fg = 102, ug = 103, dg = 104;
__ctx.il = 200;
__ctx.Ts = 201;
__ctx.uf = 202;
var pg = 203, Zh = 204;
__ctx.vo = 205;
var mg = 206, gg = 207;
__ctx.df = 208;
var vg = 209, xg = 210, yg = 211, bg = 212, wg = 213, Mg = 214, pf = 0, mf = 1, gf = 2, jo = 3, vf = 4, xf = 5, yf = 6, bf = 7, Pp = 0, Sg = 1, _g = 2;
__ctx.ms = 0;
var Eg = 1, Tg = 2, Ag = 3, Rg = 4, kg = 5, Cg = 6, Ig = 7, bp = "attached", Lg = "detached", Dp = 300, sa = 301, ra = 302, wf = 303, Mf = 304, Lc = 306;
__ctx.gn = 1e3;
__ctx.es = 1001;
__ctx.Va = 1002;
__ctx.sn = 1003;
__ctx.Sf = 1004;
__ctx.oa = 1005;
__ctx.fi = 1006;
__ctx.nl = 1007;
__ctx.Pi = 1008;
__ctx.Sn = 1009;
var Np = 1010, Op = 1011, sl = 1012, _f = 1013;
__ctx.hr = 1014;
__ctx._n = 1015;
__ctx.Bn = 1016;
var Ef = 1017, Tf = 1018, rl = 1020, Up = 35902, Bp = 35899, Hp = 1021, Vp = 1022;
__ctx.Ni = 1023;
var Wa = 1026, ol = 1027;
__ctx.Mo = 1028;
var Af = 1029;
__ctx.zc = 1030;
var Rf = 1031;
var kf = 1033, Fc = 33776, Pc = 33777, Dc = 33778, Nc = 33779, Cf = 35840, If = 35841, Lf = 35842, zf = 35843, Ff = 36196, Pf = 37492, Df = 37496, Nf = 37808, Of = 37809, Uf = 37810, Bf = 37811, Hf = 37812, Vf = 37813, Wf = 37814, qf = 37815, Gf = 37816, Xf = 37817, jf = 37818, Yf = 37819, Kf = 37820, Zf = 37821, Jf = 36492, Qf = 36494, $f = 36495, tu = 36283, eu = 36284, iu = 36285, nu = 36286;
__ctx.Yo = 2300;
__ctx.Ko = 2301;
var Kh = 2302, wp = 2400, Mp = 2401, Sp = 2402, zg = 2500;
__ctx.Wp = 0;
__ctx.Oc = 1;
__ctx.al = 2;
var Fg = 3200;
__ctx.ll = 3201;
var qp = 0, Pg = 1;
__ctx.gs = "";
__ctx.Ri = "srgb";
__ctx.Cn = "srgb-linear";
var cc = "linear", ki = "srgb";
var Go = 7680;
var _p = 519, Dg = 512, Ng = 513, Og = 514, Gp = 515, Ug = 516, Bg = 517, Hg = 518, Vg = 519, Jh = 35044;
__ctx.Si = 35048;
__ctx.Uc = "300 es";
var Vs = 2e3, hc = 2001;
var Br = class {
    addEventListener(t, e) {
        this._listeners === void 0 && (this._listeners = {});
        let i = this._listeners;
        (i[t] === void 0 && (i[t] = []),
            i[t].indexOf(e) === -1 && i[t].push(e));
    }
    hasEventListener(t, e) {
        let i = this._listeners;
        return i === void 0 ? !1 : i[t] !== void 0 && i[t].indexOf(e) !== -1;
    }
    removeEventListener(t, e) {
        let i = this._listeners;
        if (i === void 0)
            return;
        let n = i[t];
        if (n !== void 0) {
            let r = n.indexOf(e);
            r !== -1 && n.splice(r, 1);
        }
    }
    dispatchEvent(t) {
        let e = this._listeners;
        if (e === void 0)
            return;
        let i = e[t.type];
        if (i !== void 0) {
            t.target = this;
            let n = i.slice(0);
            for (let r = 0, o = n.length; r < o; r++)
                n[r].call(this, t);
            t.target = null;
        }
    }
}, Nn = [
    "00",
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "0a",
    "0b",
    "0c",
    "0d",
    "0e",
    "0f",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "1a",
    "1b",
    "1c",
    "1d",
    "1e",
    "1f",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "2a",
    "2b",
    "2c",
    "2d",
    "2e",
    "2f",
    "30",
    "31",
    "32",
    "33",
    "34",
    "35",
    "36",
    "37",
    "38",
    "39",
    "3a",
    "3b",
    "3c",
    "3d",
    "3e",
    "3f",
    "40",
    "41",
    "42",
    "43",
    "44",
    "45",
    "46",
    "47",
    "48",
    "49",
    "4a",
    "4b",
    "4c",
    "4d",
    "4e",
    "4f",
    "50",
    "51",
    "52",
    "53",
    "54",
    "55",
    "56",
    "57",
    "58",
    "59",
    "5a",
    "5b",
    "5c",
    "5d",
    "5e",
    "5f",
    "60",
    "61",
    "62",
    "63",
    "64",
    "65",
    "66",
    "67",
    "68",
    "69",
    "6a",
    "6b",
    "6c",
    "6d",
    "6e",
    "6f",
    "70",
    "71",
    "72",
    "73",
    "74",
    "75",
    "76",
    "77",
    "78",
    "79",
    "7a",
    "7b",
    "7c",
    "7d",
    "7e",
    "7f",
    "80",
    "81",
    "82",
    "83",
    "84",
    "85",
    "86",
    "87",
    "88",
    "89",
    "8a",
    "8b",
    "8c",
    "8d",
    "8e",
    "8f",
    "90",
    "91",
    "92",
    "93",
    "94",
    "95",
    "96",
    "97",
    "98",
    "99",
    "9a",
    "9b",
    "9c",
    "9d",
    "9e",
    "9f",
    "a0",
    "a1",
    "a2",
    "a3",
    "a4",
    "a5",
    "a6",
    "a7",
    "a8",
    "a9",
    "aa",
    "ab",
    "ac",
    "ad",
    "ae",
    "af",
    "b0",
    "b1",
    "b2",
    "b3",
    "b4",
    "b5",
    "b6",
    "b7",
    "b8",
    "b9",
    "ba",
    "bb",
    "bc",
    "bd",
    "be",
    "bf",
    "c0",
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9",
    "ca",
    "cb",
    "cc",
    "cd",
    "ce",
    "cf",
    "d0",
    "d1",
    "d2",
    "d3",
    "d4",
    "d5",
    "d6",
    "d7",
    "d8",
    "d9",
    "da",
    "db",
    "dc",
    "dd",
    "de",
    "df",
    "e0",
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "ea",
    "eb",
    "ec",
    "ed",
    "ee",
    "ef",
    "f0",
    "f1",
    "f2",
    "f3",
    "f4",
    "f5",
    "f6",
    "f7",
    "f8",
    "f9",
    "fa",
    "fb",
    "fc",
    "fd",
    "fe",
    "ff",
], E1 = 1234567, ac = Math.PI / 180, Zo = 180 / Math.PI;
function Ws() {
    let s = (Math.random() * 4294967295) | 0, t = (Math.random() * 4294967295) | 0, e = (Math.random() * 4294967295) | 0, i = (Math.random() * 4294967295) | 0;
    return (Nn[s & 255] +
        Nn[(s >> 8) & 255] +
        Nn[(s >> 16) & 255] +
        Nn[(s >> 24) & 255] +
        "-" +
        Nn[t & 255] +
        Nn[(t >> 8) & 255] +
        "-" +
        Nn[((t >> 16) & 15) | 64] +
        Nn[(t >> 24) & 255] +
        "-" +
        Nn[(e & 63) | 128] +
        Nn[(e >> 8) & 255] +
        "-" +
        Nn[(e >> 16) & 255] +
        Nn[(e >> 24) & 255] +
        Nn[i & 255] +
        Nn[(i >> 8) & 255] +
        Nn[(i >> 16) & 255] +
        Nn[(i >> 24) & 255]).toLowerCase();
}
function oi(s, t, e) {
    return Math.max(t, Math.min(e, s));
}
function Xp(s, t) {
    return ((s % t) + t) % t;
}
function Cb(s, t, e, i, n) {
    return i + ((s - t) * (n - i)) / (e - t);
}
function Ib(s, t, e) {
    return s !== t ? (e - s) / (t - s) : 0;
}
function lc(s, t, e) {
    return (1 - e) * s + e * t;
}
function Lb(s, t, e, i) {
    return lc(s, t, 1 - Math.exp(-e * i));
}
function zb(s, t = 1) {
    return t - Math.abs(Xp(s, t * 2) - t);
}
function Fb(s, t, e) {
    return s <= t
        ? 0
        : s >= e
            ? 1
            : ((s = (s - t) / (e - t)), s * s * (3 - 2 * s));
}
function Pb(s, t, e) {
    return s <= t
        ? 0
        : s >= e
            ? 1
            : ((s = (s - t) / (e - t)), s * s * s * (s * (s * 6 - 15) + 10));
}
function Db(s, t) {
    return s + Math.floor(Math.random() * (t - s + 1));
}
function Nb(s, t) {
    return s + Math.random() * (t - s);
}
function Ob(s) {
    return s * (0.5 - Math.random());
}
function Ub(s) {
    s !== void 0 && (E1 = s);
    let t = (E1 += 1831565813);
    return ((t = Math.imul(t ^ (t >>> 15), t | 1)),
        (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
        ((t ^ (t >>> 14)) >>> 0) / 4294967296);
}
function Bb(s) {
    return s * ac;
}
function Hb(s) {
    return s * Zo;
}
function Vb(s) {
    return (s & (s - 1)) === 0 && s !== 0;
}
function Wb(s) {
    return Math.pow(2, Math.ceil(Math.log(s) / Math.LN2));
}
function qb(s) {
    return Math.pow(2, Math.floor(Math.log(s) / Math.LN2));
}
function Gb(s, t, e, i, n) {
    let r = Math.cos, o = Math.sin, a = r(e / 2), l = o(e / 2), h = r((t + i) / 2), c = o((t + i) / 2), f = r((t - i) / 2), u = o((t - i) / 2), p = r((i - t) / 2), g = o((i - t) / 2);
    switch (n) {
        case "XYX":
            s.set(a * c, l * f, l * u, a * h);
            break;
        case "YZY":
            s.set(l * u, a * c, l * f, a * h);
            break;
        case "ZXZ":
            s.set(l * f, l * u, a * c, a * h);
            break;
        case "XZX":
            s.set(a * c, l * g, l * p, a * h);
            break;
        case "YXY":
            s.set(l * p, a * c, l * g, a * h);
            break;
        case "ZYZ":
            s.set(l * g, l * p, a * c, a * h);
            break;
        default:
            console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " +
                n);
    }
}
function Hs(s, t) {
    switch (t.constructor) {
        case Float32Array:
            return s;
        case Uint32Array:
            return s / 4294967295;
        case Uint16Array:
            return s / 65535;
        case Uint8Array:
            return s / 255;
        case Int32Array:
            return Math.max(s / 2147483647, -1);
        case Int16Array:
            return Math.max(s / 32767, -1);
        case Int8Array:
            return Math.max(s / 127, -1);
        default:
            throw new Error("Invalid component type.");
    }
}
function Ai(s, t) {
    switch (t.constructor) {
        case Float32Array:
            return s;
        case Uint32Array:
            return Math.round(s * 4294967295);
        case Uint16Array:
            return Math.round(s * 65535);
        case Uint8Array:
            return Math.round(s * 255);
        case Int32Array:
            return Math.round(s * 2147483647);
        case Int16Array:
            return Math.round(s * 32767);
        case Int8Array:
            return Math.round(s * 127);
        default:
            throw new Error("Invalid component type.");
    }
}
__ctx.Bc = {
    DEG2RAD: ac,
    RAD2DEG: Zo,
    generateUUID: Ws,
    clamp: oi,
    euclideanModulo: Xp,
    mapLinear: Cb,
    inverseLerp: Ib,
    lerp: lc,
    damp: Lb,
    pingpong: zb,
    smoothstep: Fb,
    smootherstep: Pb,
    randInt: Db,
    randFloat: Nb,
    randFloatSpread: Ob,
    seededRandom: Ub,
    degToRad: Bb,
    radToDeg: Hb,
    isPowerOfTwo: Vb,
    ceilPowerOfTwo: Wb,
    floorPowerOfTwo: qb,
    setQuaternionFromProperEuler: Gb,
    normalize: Ai,
    denormalize: Hs,
};
__ctx.je = class s {
    constructor(t = 0, e = 0) {
        ((s.prototype.isVector2 = !0), (this.x = t), (this.y = e));
    }
    get width() {
        return this.x;
    }
    set width(t) {
        this.x = t;
    }
    get height() {
        return this.y;
    }
    set height(t) {
        this.y = t;
    }
    set(t, e) {
        return ((this.x = t), (this.y = e), this);
    }
    setScalar(t) {
        return ((this.x = t), (this.y = t), this);
    }
    setX(t) {
        return ((this.x = t), this);
    }
    setY(t) {
        return ((this.y = t), this);
    }
    setComponent(t, e) {
        switch (t) {
            case 0:
                this.x = e;
                break;
            case 1:
                this.y = e;
                break;
            default:
                throw new Error("index is out of range: " + t);
        }
        return this;
    }
    getComponent(t) {
        switch (t) {
            case 0:
                return this.x;
            case 1:
                return this.y;
            default:
                throw new Error("index is out of range: " + t);
        }
    }
    clone() {
        return new this.constructor(this.x, this.y);
    }
    copy(t) {
        return ((this.x = t.x), (this.y = t.y), this);
    }
    add(t) {
        return ((this.x += t.x), (this.y += t.y), this);
    }
    addScalar(t) {
        return ((this.x += t), (this.y += t), this);
    }
    addVectors(t, e) {
        return ((this.x = t.x + e.x), (this.y = t.y + e.y), this);
    }
    addScaledVector(t, e) {
        return ((this.x += t.x * e), (this.y += t.y * e), this);
    }
    sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), this);
    }
    subScalar(t) {
        return ((this.x -= t), (this.y -= t), this);
    }
    subVectors(t, e) {
        return ((this.x = t.x - e.x), (this.y = t.y - e.y), this);
    }
    multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), this);
    }
    multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), this);
    }
    divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), this);
    }
    divideScalar(t) {
        return this.multiplyScalar(1 / t);
    }
    applyMatrix3(t) {
        let e = this.x, i = this.y, n = t.elements;
        return ((this.x = n[0] * e + n[3] * i + n[6]),
            (this.y = n[1] * e + n[4] * i + n[7]),
            this);
    }
    min(t) {
        return ((this.x = Math.min(this.x, t.x)),
            (this.y = Math.min(this.y, t.y)),
            this);
    }
    max(t) {
        return ((this.x = Math.max(this.x, t.x)),
            (this.y = Math.max(this.y, t.y)),
            this);
    }
    clamp(t, e) {
        return ((this.x = oi(this.x, t.x, e.x)),
            (this.y = oi(this.y, t.y, e.y)),
            this);
    }
    clampScalar(t, e) {
        return ((this.x = oi(this.x, t, e)), (this.y = oi(this.y, t, e)), this);
    }
    clampLength(t, e) {
        let i = this.length();
        return this.divideScalar(i || 1).multiplyScalar(oi(i, t, e));
    }
    floor() {
        return ((this.x = Math.floor(this.x)),
            (this.y = Math.floor(this.y)),
            this);
    }
    ceil() {
        return ((this.x = Math.ceil(this.x)),
            (this.y = Math.ceil(this.y)),
            this);
    }
    round() {
        return ((this.x = Math.round(this.x)),
            (this.y = Math.round(this.y)),
            this);
    }
    roundToZero() {
        return ((this.x = Math.trunc(this.x)),
            (this.y = Math.trunc(this.y)),
            this);
    }
    negate() {
        return ((this.x = -this.x), (this.y = -this.y), this);
    }
    dot(t) {
        return this.x * t.x + this.y * t.y;
    }
    cross(t) {
        return this.x * t.y - this.y * t.x;
    }
    lengthSq() {
        return this.x * this.x + this.y * this.y;
    }
    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
        return this.divideScalar(this.length() || 1);
    }
    angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(t) {
        let e = Math.sqrt(this.lengthSq() * t.lengthSq());
        if (e === 0)
            return Math.PI / 2;
        let i = this.dot(t) / e;
        return Math.acos(oi(i, -1, 1));
    }
    distanceTo(t) {
        return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
        let e = this.x - t.x, i = this.y - t.y;
        return e * e + i * i;
    }
    manhattanDistanceTo(t) {
        return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
    }
    setLength(t) {
        return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
        return ((this.x += (t.x - this.x) * e),
            (this.y += (t.y - this.y) * e),
            this);
    }
    lerpVectors(t, e, i) {
        return ((this.x = t.x + (e.x - t.x) * i),
            (this.y = t.y + (e.y - t.y) * i),
            this);
    }
    equals(t) {
        return t.x === this.x && t.y === this.y;
    }
    fromArray(t, e = 0) {
        return ((this.x = t[e]), (this.y = t[e + 1]), this);
    }
    toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), t);
    }
    fromBufferAttribute(t, e) {
        return ((this.x = t.getX(e)), (this.y = t.getY(e)), this);
    }
    rotateAround(t, e) {
        let i = Math.cos(e), n = Math.sin(e), r = this.x - t.x, o = this.y - t.y;
        return ((this.x = r * i - o * n + t.x),
            (this.y = r * n + o * i + t.y),
            this);
    }
    random() {
        return ((this.x = Math.random()), (this.y = Math.random()), this);
    }
    *[Symbol.iterator]() {
        (yield this.x, yield this.y);
    }
};
__ctx.vi = class {
    constructor(t = 0, e = 0, i = 0, n = 1) {
        ((this.isQuaternion = !0),
            (this._x = t),
            (this._y = e),
            (this._z = i),
            (this._w = n));
    }
    static slerpFlat(t, e, i, n, r, o, a) {
        let l = i[n + 0], h = i[n + 1], c = i[n + 2], f = i[n + 3], u = r[o + 0], p = r[o + 1], g = r[o + 2], m = r[o + 3];
        if (a === 0) {
            ((t[e + 0] = l), (t[e + 1] = h), (t[e + 2] = c), (t[e + 3] = f));
            return;
        }
        if (a === 1) {
            ((t[e + 0] = u), (t[e + 1] = p), (t[e + 2] = g), (t[e + 3] = m));
            return;
        }
        if (f !== m || l !== u || h !== p || c !== g) {
            let d = 1 - a, v = l * u + h * p + c * g + f * m, x = v >= 0 ? 1 : -1, b = 1 - v * v;
            if (b > Number.EPSILON) {
                let w = Math.sqrt(b), S = Math.atan2(w, v * x);
                ((d = Math.sin(d * S) / w), (a = Math.sin(a * S) / w));
            }
            let y = a * x;
            if (((l = l * d + u * y),
                (h = h * d + p * y),
                (c = c * d + g * y),
                (f = f * d + m * y),
                d === 1 - a)) {
                let w = 1 / Math.sqrt(l * l + h * h + c * c + f * f);
                ((l *= w), (h *= w), (c *= w), (f *= w));
            }
        }
        ((t[e] = l), (t[e + 1] = h), (t[e + 2] = c), (t[e + 3] = f));
    }
    static multiplyQuaternionsFlat(t, e, i, n, r, o) {
        let a = i[n], l = i[n + 1], h = i[n + 2], c = i[n + 3], f = r[o], u = r[o + 1], p = r[o + 2], g = r[o + 3];
        return ((t[e] = a * g + c * f + l * p - h * u),
            (t[e + 1] = l * g + c * u + h * f - a * p),
            (t[e + 2] = h * g + c * p + a * u - l * f),
            (t[e + 3] = c * g - a * f - l * u - h * p),
            t);
    }
    get x() {
        return this._x;
    }
    set x(t) {
        ((this._x = t), this._onChangeCallback());
    }
    get y() {
        return this._y;
    }
    set y(t) {
        ((this._y = t), this._onChangeCallback());
    }
    get z() {
        return this._z;
    }
    set z(t) {
        ((this._z = t), this._onChangeCallback());
    }
    get w() {
        return this._w;
    }
    set w(t) {
        ((this._w = t), this._onChangeCallback());
    }
    set(t, e, i, n) {
        return ((this._x = t),
            (this._y = e),
            (this._z = i),
            (this._w = n),
            this._onChangeCallback(),
            this);
    }
    clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(t) {
        return ((this._x = t.x),
            (this._y = t.y),
            (this._z = t.z),
            (this._w = t.w),
            this._onChangeCallback(),
            this);
    }
    setFromEuler(t, e = !0) {
        let i = t._x, n = t._y, r = t._z, o = t._order, a = Math.cos, l = Math.sin, h = a(i / 2), c = a(n / 2), f = a(r / 2), u = l(i / 2), p = l(n / 2), g = l(r / 2);
        switch (o) {
            case "XYZ":
                ((this._x = u * c * f + h * p * g),
                    (this._y = h * p * f - u * c * g),
                    (this._z = h * c * g + u * p * f),
                    (this._w = h * c * f - u * p * g));
                break;
            case "YXZ":
                ((this._x = u * c * f + h * p * g),
                    (this._y = h * p * f - u * c * g),
                    (this._z = h * c * g - u * p * f),
                    (this._w = h * c * f + u * p * g));
                break;
            case "ZXY":
                ((this._x = u * c * f - h * p * g),
                    (this._y = h * p * f + u * c * g),
                    (this._z = h * c * g + u * p * f),
                    (this._w = h * c * f - u * p * g));
                break;
            case "ZYX":
                ((this._x = u * c * f - h * p * g),
                    (this._y = h * p * f + u * c * g),
                    (this._z = h * c * g - u * p * f),
                    (this._w = h * c * f + u * p * g));
                break;
            case "YZX":
                ((this._x = u * c * f + h * p * g),
                    (this._y = h * p * f + u * c * g),
                    (this._z = h * c * g - u * p * f),
                    (this._w = h * c * f - u * p * g));
                break;
            case "XZY":
                ((this._x = u * c * f - h * p * g),
                    (this._y = h * p * f - u * c * g),
                    (this._z = h * c * g + u * p * f),
                    (this._w = h * c * f + u * p * g));
                break;
            default:
                console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
                    o);
        }
        return (e === !0 && this._onChangeCallback(), this);
    }
    setFromAxisAngle(t, e) {
        let i = e / 2, n = Math.sin(i);
        return ((this._x = t.x * n),
            (this._y = t.y * n),
            (this._z = t.z * n),
            (this._w = Math.cos(i)),
            this._onChangeCallback(),
            this);
    }
    setFromRotationMatrix(t) {
        let e = t.elements, i = e[0], n = e[4], r = e[8], o = e[1], a = e[5], l = e[9], h = e[2], c = e[6], f = e[10], u = i + a + f;
        if (u > 0) {
            let p = 0.5 / Math.sqrt(u + 1);
            ((this._w = 0.25 / p),
                (this._x = (c - l) * p),
                (this._y = (r - h) * p),
                (this._z = (o - n) * p));
        }
        else if (i > a && i > f) {
            let p = 2 * Math.sqrt(1 + i - a - f);
            ((this._w = (c - l) / p),
                (this._x = 0.25 * p),
                (this._y = (n + o) / p),
                (this._z = (r + h) / p));
        }
        else if (a > f) {
            let p = 2 * Math.sqrt(1 + a - i - f);
            ((this._w = (r - h) / p),
                (this._x = (n + o) / p),
                (this._y = 0.25 * p),
                (this._z = (l + c) / p));
        }
        else {
            let p = 2 * Math.sqrt(1 + f - i - a);
            ((this._w = (o - n) / p),
                (this._x = (r + h) / p),
                (this._y = (l + c) / p),
                (this._z = 0.25 * p));
        }
        return (this._onChangeCallback(), this);
    }
    setFromUnitVectors(t, e) {
        let i = t.dot(e) + 1;
        return (i < 1e-8
            ? ((i = 0),
                Math.abs(t.x) > Math.abs(t.z)
                    ? ((this._x = -t.y),
                        (this._y = t.x),
                        (this._z = 0),
                        (this._w = i))
                    : ((this._x = 0),
                        (this._y = -t.z),
                        (this._z = t.y),
                        (this._w = i)))
            : ((this._x = t.y * e.z - t.z * e.y),
                (this._y = t.z * e.x - t.x * e.z),
                (this._z = t.x * e.y - t.y * e.x),
                (this._w = i)),
            this.normalize());
    }
    angleTo(t) {
        return 2 * Math.acos(Math.abs(oi(this.dot(t), -1, 1)));
    }
    rotateTowards(t, e) {
        let i = this.angleTo(t);
        if (i === 0)
            return this;
        let n = Math.min(1, e / i);
        return (this.slerp(t, n), this);
    }
    identity() {
        return this.set(0, 0, 0, 1);
    }
    invert() {
        return this.conjugate();
    }
    conjugate() {
        return ((this._x *= -1),
            (this._y *= -1),
            (this._z *= -1),
            this._onChangeCallback(),
            this);
    }
    dot(t) {
        return (this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w);
    }
    lengthSq() {
        return (this._x * this._x +
            this._y * this._y +
            this._z * this._z +
            this._w * this._w);
    }
    length() {
        return Math.sqrt(this._x * this._x +
            this._y * this._y +
            this._z * this._z +
            this._w * this._w);
    }
    normalize() {
        let t = this.length();
        return (t === 0
            ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
            : ((t = 1 / t),
                (this._x = this._x * t),
                (this._y = this._y * t),
                (this._z = this._z * t),
                (this._w = this._w * t)),
            this._onChangeCallback(),
            this);
    }
    multiply(t) {
        return this.multiplyQuaternions(this, t);
    }
    premultiply(t) {
        return this.multiplyQuaternions(t, this);
    }
    multiplyQuaternions(t, e) {
        let i = t._x, n = t._y, r = t._z, o = t._w, a = e._x, l = e._y, h = e._z, c = e._w;
        return ((this._x = i * c + o * a + n * h - r * l),
            (this._y = n * c + o * l + r * a - i * h),
            (this._z = r * c + o * h + i * l - n * a),
            (this._w = o * c - i * a - n * l - r * h),
            this._onChangeCallback(),
            this);
    }
    slerp(t, e) {
        if (e === 0)
            return this;
        if (e === 1)
            return this.copy(t);
        let i = this._x, n = this._y, r = this._z, o = this._w, a = o * t._w + i * t._x + n * t._y + r * t._z;
        if ((a < 0
            ? ((this._w = -t._w),
                (this._x = -t._x),
                (this._y = -t._y),
                (this._z = -t._z),
                (a = -a))
            : this.copy(t),
            a >= 1))
            return ((this._w = o),
                (this._x = i),
                (this._y = n),
                (this._z = r),
                this);
        let l = 1 - a * a;
        if (l <= Number.EPSILON) {
            let p = 1 - e;
            return ((this._w = p * o + e * this._w),
                (this._x = p * i + e * this._x),
                (this._y = p * n + e * this._y),
                (this._z = p * r + e * this._z),
                this.normalize(),
                this);
        }
        let h = Math.sqrt(l), c = Math.atan2(h, a), f = Math.sin((1 - e) * c) / h, u = Math.sin(e * c) / h;
        return ((this._w = o * f + this._w * u),
            (this._x = i * f + this._x * u),
            (this._y = n * f + this._y * u),
            (this._z = r * f + this._z * u),
            this._onChangeCallback(),
            this);
    }
    slerpQuaternions(t, e, i) {
        return this.copy(t).slerp(e, i);
    }
    random() {
        let t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), i = Math.random(), n = Math.sqrt(1 - i), r = Math.sqrt(i);
        return this.set(n * Math.sin(t), n * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
    }
    equals(t) {
        return (t._x === this._x &&
            t._y === this._y &&
            t._z === this._z &&
            t._w === this._w);
    }
    fromArray(t, e = 0) {
        return ((this._x = t[e]),
            (this._y = t[e + 1]),
            (this._z = t[e + 2]),
            (this._w = t[e + 3]),
            this._onChangeCallback(),
            this);
    }
    toArray(t = [], e = 0) {
        return ((t[e] = this._x),
            (t[e + 1] = this._y),
            (t[e + 2] = this._z),
            (t[e + 3] = this._w),
            t);
    }
    fromBufferAttribute(t, e) {
        return ((this._x = t.getX(e)),
            (this._y = t.getY(e)),
            (this._z = t.getZ(e)),
            (this._w = t.getW(e)),
            this._onChangeCallback(),
            this);
    }
    toJSON() {
        return this.toArray();
    }
    _onChange(t) {
        return ((this._onChangeCallback = t), this);
    }
    _onChangeCallback() { }
    *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._w);
    }
};
__ctx._t = class s {
    constructor(t = 0, e = 0, i = 0) {
        ((s.prototype.isVector3 = !0),
            (this.x = t),
            (this.y = e),
            (this.z = i));
    }
    set(t, e, i) {
        return (i === void 0 && (i = this.z),
            (this.x = t),
            (this.y = e),
            (this.z = i),
            this);
    }
    setScalar(t) {
        return ((this.x = t), (this.y = t), (this.z = t), this);
    }
    setX(t) {
        return ((this.x = t), this);
    }
    setY(t) {
        return ((this.y = t), this);
    }
    setZ(t) {
        return ((this.z = t), this);
    }
    setComponent(t, e) {
        switch (t) {
            case 0:
                this.x = e;
                break;
            case 1:
                this.y = e;
                break;
            case 2:
                this.z = e;
                break;
            default:
                throw new Error("index is out of range: " + t);
        }
        return this;
    }
    getComponent(t) {
        switch (t) {
            case 0:
                return this.x;
            case 1:
                return this.y;
            case 2:
                return this.z;
            default:
                throw new Error("index is out of range: " + t);
        }
    }
    clone() {
        return new this.constructor(this.x, this.y, this.z);
    }
    copy(t) {
        return ((this.x = t.x), (this.y = t.y), (this.z = t.z), this);
    }
    add(t) {
        return ((this.x += t.x), (this.y += t.y), (this.z += t.z), this);
    }
    addScalar(t) {
        return ((this.x += t), (this.y += t), (this.z += t), this);
    }
    addVectors(t, e) {
        return ((this.x = t.x + e.x),
            (this.y = t.y + e.y),
            (this.z = t.z + e.z),
            this);
    }
    addScaledVector(t, e) {
        return ((this.x += t.x * e),
            (this.y += t.y * e),
            (this.z += t.z * e),
            this);
    }
    sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), this);
    }
    subScalar(t) {
        return ((this.x -= t), (this.y -= t), (this.z -= t), this);
    }
    subVectors(t, e) {
        return ((this.x = t.x - e.x),
            (this.y = t.y - e.y),
            (this.z = t.z - e.z),
            this);
    }
    multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), this);
    }
    multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), (this.z *= t), this);
    }
    multiplyVectors(t, e) {
        return ((this.x = t.x * e.x),
            (this.y = t.y * e.y),
            (this.z = t.z * e.z),
            this);
    }
    applyEuler(t) {
        return this.applyQuaternion(T1.setFromEuler(t));
    }
    applyAxisAngle(t, e) {
        return this.applyQuaternion(T1.setFromAxisAngle(t, e));
    }
    applyMatrix3(t) {
        let e = this.x, i = this.y, n = this.z, r = t.elements;
        return ((this.x = r[0] * e + r[3] * i + r[6] * n),
            (this.y = r[1] * e + r[4] * i + r[7] * n),
            (this.z = r[2] * e + r[5] * i + r[8] * n),
            this);
    }
    applyNormalMatrix(t) {
        return this.applyMatrix3(t).normalize();
    }
    applyMatrix4(t) {
        let e = this.x, i = this.y, n = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * i + r[11] * n + r[15]);
        return ((this.x = (r[0] * e + r[4] * i + r[8] * n + r[12]) * o),
            (this.y = (r[1] * e + r[5] * i + r[9] * n + r[13]) * o),
            (this.z = (r[2] * e + r[6] * i + r[10] * n + r[14]) * o),
            this);
    }
    applyQuaternion(t) {
        let e = this.x, i = this.y, n = this.z, r = t.x, o = t.y, a = t.z, l = t.w, h = 2 * (o * n - a * i), c = 2 * (a * e - r * n), f = 2 * (r * i - o * e);
        return ((this.x = e + l * h + o * f - a * c),
            (this.y = i + l * c + a * h - r * f),
            (this.z = n + l * f + r * c - o * h),
            this);
    }
    project(t) {
        return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
    }
    unproject(t) {
        return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
    }
    transformDirection(t) {
        let e = this.x, i = this.y, n = this.z, r = t.elements;
        return ((this.x = r[0] * e + r[4] * i + r[8] * n),
            (this.y = r[1] * e + r[5] * i + r[9] * n),
            (this.z = r[2] * e + r[6] * i + r[10] * n),
            this.normalize());
    }
    divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), this);
    }
    divideScalar(t) {
        return this.multiplyScalar(1 / t);
    }
    min(t) {
        return ((this.x = Math.min(this.x, t.x)),
            (this.y = Math.min(this.y, t.y)),
            (this.z = Math.min(this.z, t.z)),
            this);
    }
    max(t) {
        return ((this.x = Math.max(this.x, t.x)),
            (this.y = Math.max(this.y, t.y)),
            (this.z = Math.max(this.z, t.z)),
            this);
    }
    clamp(t, e) {
        return ((this.x = oi(this.x, t.x, e.x)),
            (this.y = oi(this.y, t.y, e.y)),
            (this.z = oi(this.z, t.z, e.z)),
            this);
    }
    clampScalar(t, e) {
        return ((this.x = oi(this.x, t, e)),
            (this.y = oi(this.y, t, e)),
            (this.z = oi(this.z, t, e)),
            this);
    }
    clampLength(t, e) {
        let i = this.length();
        return this.divideScalar(i || 1).multiplyScalar(oi(i, t, e));
    }
    floor() {
        return ((this.x = Math.floor(this.x)),
            (this.y = Math.floor(this.y)),
            (this.z = Math.floor(this.z)),
            this);
    }
    ceil() {
        return ((this.x = Math.ceil(this.x)),
            (this.y = Math.ceil(this.y)),
            (this.z = Math.ceil(this.z)),
            this);
    }
    round() {
        return ((this.x = Math.round(this.x)),
            (this.y = Math.round(this.y)),
            (this.z = Math.round(this.z)),
            this);
    }
    roundToZero() {
        return ((this.x = Math.trunc(this.x)),
            (this.y = Math.trunc(this.y)),
            (this.z = Math.trunc(this.z)),
            this);
    }
    negate() {
        return ((this.x = -this.x),
            (this.y = -this.y),
            (this.z = -this.z),
            this);
    }
    dot(t) {
        return this.x * t.x + this.y * t.y + this.z * t.z;
    }
    lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
        return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
        return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
        return ((this.x += (t.x - this.x) * e),
            (this.y += (t.y - this.y) * e),
            (this.z += (t.z - this.z) * e),
            this);
    }
    lerpVectors(t, e, i) {
        return ((this.x = t.x + (e.x - t.x) * i),
            (this.y = t.y + (e.y - t.y) * i),
            (this.z = t.z + (e.z - t.z) * i),
            this);
    }
    cross(t) {
        return this.crossVectors(this, t);
    }
    crossVectors(t, e) {
        let i = t.x, n = t.y, r = t.z, o = e.x, a = e.y, l = e.z;
        return ((this.x = n * l - r * a),
            (this.y = r * o - i * l),
            (this.z = i * a - n * o),
            this);
    }
    projectOnVector(t) {
        let e = t.lengthSq();
        if (e === 0)
            return this.set(0, 0, 0);
        let i = t.dot(this) / e;
        return this.copy(t).multiplyScalar(i);
    }
    projectOnPlane(t) {
        return (jd.copy(this).projectOnVector(t), this.sub(jd));
    }
    reflect(t) {
        return this.sub(jd.copy(t).multiplyScalar(2 * this.dot(t)));
    }
    angleTo(t) {
        let e = Math.sqrt(this.lengthSq() * t.lengthSq());
        if (e === 0)
            return Math.PI / 2;
        let i = this.dot(t) / e;
        return Math.acos(oi(i, -1, 1));
    }
    distanceTo(t) {
        return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
        let e = this.x - t.x, i = this.y - t.y, n = this.z - t.z;
        return e * e + i * i + n * n;
    }
    manhattanDistanceTo(t) {
        return (Math.abs(this.x - t.x) +
            Math.abs(this.y - t.y) +
            Math.abs(this.z - t.z));
    }
    setFromSpherical(t) {
        return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
    }
    setFromSphericalCoords(t, e, i) {
        let n = Math.sin(e) * t;
        return ((this.x = n * Math.sin(i)),
            (this.y = Math.cos(e) * t),
            (this.z = n * Math.cos(i)),
            this);
    }
    setFromCylindrical(t) {
        return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
    }
    setFromCylindricalCoords(t, e, i) {
        return ((this.x = t * Math.sin(e)),
            (this.y = i),
            (this.z = t * Math.cos(e)),
            this);
    }
    setFromMatrixPosition(t) {
        let e = t.elements;
        return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this);
    }
    setFromMatrixScale(t) {
        let e = this.setFromMatrixColumn(t, 0).length(), i = this.setFromMatrixColumn(t, 1).length(), n = this.setFromMatrixColumn(t, 2).length();
        return ((this.x = e), (this.y = i), (this.z = n), this);
    }
    setFromMatrixColumn(t, e) {
        return this.fromArray(t.elements, e * 4);
    }
    setFromMatrix3Column(t, e) {
        return this.fromArray(t.elements, e * 3);
    }
    setFromEuler(t) {
        return ((this.x = t._x), (this.y = t._y), (this.z = t._z), this);
    }
    setFromColor(t) {
        return ((this.x = t.r), (this.y = t.g), (this.z = t.b), this);
    }
    equals(t) {
        return t.x === this.x && t.y === this.y && t.z === this.z;
    }
    fromArray(t, e = 0) {
        return ((this.x = t[e]),
            (this.y = t[e + 1]),
            (this.z = t[e + 2]),
            this);
    }
    toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), t);
    }
    fromBufferAttribute(t, e) {
        return ((this.x = t.getX(e)),
            (this.y = t.getY(e)),
            (this.z = t.getZ(e)),
            this);
    }
    random() {
        return ((this.x = Math.random()),
            (this.y = Math.random()),
            (this.z = Math.random()),
            this);
    }
    randomDirection() {
        let t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, i = Math.sqrt(1 - e * e);
        return ((this.x = i * Math.cos(t)),
            (this.y = e),
            (this.z = i * Math.sin(t)),
            this);
    }
    *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z);
    }
};
var jd = new __ctx._t(), T1 = new __ctx.vi();
__ctx.Ze = class s {
    constructor(t, e, i, n, r, o, a, l, h) {
        ((s.prototype.isMatrix3 = !0),
            (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
            t !== void 0 && this.set(t, e, i, n, r, o, a, l, h));
    }
    set(t, e, i, n, r, o, a, l, h) {
        let c = this.elements;
        return ((c[0] = t),
            (c[1] = n),
            (c[2] = a),
            (c[3] = e),
            (c[4] = r),
            (c[5] = l),
            (c[6] = i),
            (c[7] = o),
            (c[8] = h),
            this);
    }
    identity() {
        return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
    }
    copy(t) {
        let e = this.elements, i = t.elements;
        return ((e[0] = i[0]),
            (e[1] = i[1]),
            (e[2] = i[2]),
            (e[3] = i[3]),
            (e[4] = i[4]),
            (e[5] = i[5]),
            (e[6] = i[6]),
            (e[7] = i[7]),
            (e[8] = i[8]),
            this);
    }
    extractBasis(t, e, i) {
        return (t.setFromMatrix3Column(this, 0),
            e.setFromMatrix3Column(this, 1),
            i.setFromMatrix3Column(this, 2),
            this);
    }
    setFromMatrix4(t) {
        let e = t.elements;
        return (this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]),
            this);
    }
    multiply(t) {
        return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
        return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
        let i = t.elements, n = e.elements, r = this.elements, o = i[0], a = i[3], l = i[6], h = i[1], c = i[4], f = i[7], u = i[2], p = i[5], g = i[8], m = n[0], d = n[3], v = n[6], x = n[1], b = n[4], y = n[7], w = n[2], S = n[5], M = n[8];
        return ((r[0] = o * m + a * x + l * w),
            (r[3] = o * d + a * b + l * S),
            (r[6] = o * v + a * y + l * M),
            (r[1] = h * m + c * x + f * w),
            (r[4] = h * d + c * b + f * S),
            (r[7] = h * v + c * y + f * M),
            (r[2] = u * m + p * x + g * w),
            (r[5] = u * d + p * b + g * S),
            (r[8] = u * v + p * y + g * M),
            this);
    }
    multiplyScalar(t) {
        let e = this.elements;
        return ((e[0] *= t),
            (e[3] *= t),
            (e[6] *= t),
            (e[1] *= t),
            (e[4] *= t),
            (e[7] *= t),
            (e[2] *= t),
            (e[5] *= t),
            (e[8] *= t),
            this);
    }
    determinant() {
        let t = this.elements, e = t[0], i = t[1], n = t[2], r = t[3], o = t[4], a = t[5], l = t[6], h = t[7], c = t[8];
        return (e * o * c - e * a * h - i * r * c + i * a * l + n * r * h - n * o * l);
    }
    invert() {
        let t = this.elements, e = t[0], i = t[1], n = t[2], r = t[3], o = t[4], a = t[5], l = t[6], h = t[7], c = t[8], f = c * o - a * h, u = a * l - c * r, p = h * r - o * l, g = e * f + i * u + n * p;
        if (g === 0)
            return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        let m = 1 / g;
        return ((t[0] = f * m),
            (t[1] = (n * h - c * i) * m),
            (t[2] = (a * i - n * o) * m),
            (t[3] = u * m),
            (t[4] = (c * e - n * l) * m),
            (t[5] = (n * r - a * e) * m),
            (t[6] = p * m),
            (t[7] = (i * l - h * e) * m),
            (t[8] = (o * e - i * r) * m),
            this);
    }
    transpose() {
        let t, e = this.elements;
        return ((t = e[1]),
            (e[1] = e[3]),
            (e[3] = t),
            (t = e[2]),
            (e[2] = e[6]),
            (e[6] = t),
            (t = e[5]),
            (e[5] = e[7]),
            (e[7] = t),
            this);
    }
    getNormalMatrix(t) {
        return this.setFromMatrix4(t).invert().transpose();
    }
    transposeIntoArray(t) {
        let e = this.elements;
        return ((t[0] = e[0]),
            (t[1] = e[3]),
            (t[2] = e[6]),
            (t[3] = e[1]),
            (t[4] = e[4]),
            (t[5] = e[7]),
            (t[6] = e[2]),
            (t[7] = e[5]),
            (t[8] = e[8]),
            this);
    }
    setUvTransform(t, e, i, n, r, o, a) {
        let l = Math.cos(r), h = Math.sin(r);
        return (this.set(i * l, i * h, -i * (l * o + h * a) + o + t, -n * h, n * l, -n * (-h * o + l * a) + a + e, 0, 0, 1),
            this);
    }
    scale(t, e) {
        return (this.premultiply(Yd.makeScale(t, e)), this);
    }
    rotate(t) {
        return (this.premultiply(Yd.makeRotation(-t)), this);
    }
    translate(t, e) {
        return (this.premultiply(Yd.makeTranslation(t, e)), this);
    }
    makeTranslation(t, e) {
        return (t.isVector2
            ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1)
            : this.set(1, 0, t, 0, 1, e, 0, 0, 1),
            this);
    }
    makeRotation(t) {
        let e = Math.cos(t), i = Math.sin(t);
        return (this.set(e, -i, 0, i, e, 0, 0, 0, 1), this);
    }
    makeScale(t, e) {
        return (this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this);
    }
    equals(t) {
        let e = this.elements, i = t.elements;
        for (let n = 0; n < 9; n++)
            if (e[n] !== i[n])
                return !1;
        return !0;
    }
    fromArray(t, e = 0) {
        for (let i = 0; i < 9; i++)
            this.elements[i] = t[i + e];
        return this;
    }
    toArray(t = [], e = 0) {
        let i = this.elements;
        return ((t[e] = i[0]),
            (t[e + 1] = i[1]),
            (t[e + 2] = i[2]),
            (t[e + 3] = i[3]),
            (t[e + 4] = i[4]),
            (t[e + 5] = i[5]),
            (t[e + 6] = i[6]),
            (t[e + 7] = i[7]),
            (t[e + 8] = i[8]),
            t);
    }
    clone() {
        return new this.constructor().fromArray(this.elements);
    }
};
var Yd = new __ctx.Ze();
function jp(s) {
    for (let t = s.length - 1; t >= 0; --t)
        if (s[t] >= 65535)
            return !0;
    return !1;
}
function qa(s) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function Wg() {
    let s = qa("canvas");
    return ((s.style.display = "block"), s);
}
var A1 = {};
function Ga(s) {
    s in A1 || ((A1[s] = !0), console.warn(s));
}
function qg(s, t, e) {
    return new Promise(function (i, n) {
        function r() {
            switch (s.clientWaitSync(t, s.SYNC_FLUSH_COMMANDS_BIT, 0)) {
                case s.WAIT_FAILED:
                    n();
                    break;
                case s.TIMEOUT_EXPIRED:
                    setTimeout(r, e);
                    break;
                default:
                    i();
            }
        }
        setTimeout(r, e);
    });
}
var R1 = new __ctx.Ze().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), k1 = new __ctx.Ze().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Xb() {
    let s = {
        enabled: !0,
        workingColorSpace: __ctx.Cn,
        spaces: {},
        convert: function (n, r, o) {
            return (this.enabled === !1 ||
                r === o ||
                !r ||
                !o ||
                (this.spaces[r].transfer === ki &&
                    ((n.r = Ur(n.r)), (n.g = Ur(n.g)), (n.b = Ur(n.b))),
                    this.spaces[r].primaries !== this.spaces[o].primaries &&
                        (n.applyMatrix3(this.spaces[r].toXYZ),
                            n.applyMatrix3(this.spaces[o].fromXYZ)),
                    this.spaces[o].transfer === ki &&
                        ((n.r = Ha(n.r)), (n.g = Ha(n.g)), (n.b = Ha(n.b)))),
                n);
        },
        workingToColorSpace: function (n, r) {
            return this.convert(n, this.workingColorSpace, r);
        },
        colorSpaceToWorking: function (n, r) {
            return this.convert(n, r, this.workingColorSpace);
        },
        getPrimaries: function (n) {
            return this.spaces[n].primaries;
        },
        getTransfer: function (n) {
            return n === __ctx.gs ? cc : this.spaces[n].transfer;
        },
        getToneMappingMode: function (n) {
            return (this.spaces[n].outputColorSpaceConfig.toneMappingMode || "standard");
        },
        getLuminanceCoefficients: function (n, r = this.workingColorSpace) {
            return n.fromArray(this.spaces[r].luminanceCoefficients);
        },
        define: function (n) {
            Object.assign(this.spaces, n);
        },
        _getMatrix: function (n, r, o) {
            return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
        },
        _getDrawingBufferColorSpace: function (n) {
            return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace;
        },
        _getUnpackColorSpace: function (n = this.workingColorSpace) {
            return this.spaces[n].workingColorSpaceConfig.unpackColorSpace;
        },
        fromWorkingColorSpace: function (n, r) {
            return (Ga("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),
                s.workingToColorSpace(n, r));
        },
        toWorkingColorSpace: function (n, r) {
            return (Ga("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),
                s.colorSpaceToWorking(n, r));
        },
    }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], i = [0.3127, 0.329];
    return (s.define({
        [__ctx.Cn]: {
            primaries: t,
            whitePoint: i,
            transfer: cc,
            toXYZ: R1,
            fromXYZ: k1,
            luminanceCoefficients: e,
            workingColorSpaceConfig: { unpackColorSpace: __ctx.Ri },
            outputColorSpaceConfig: { drawingBufferColorSpace: __ctx.Ri },
        },
        [__ctx.Ri]: {
            primaries: t,
            whitePoint: i,
            transfer: ki,
            toXYZ: R1,
            fromXYZ: k1,
            luminanceCoefficients: e,
            outputColorSpaceConfig: { drawingBufferColorSpace: __ctx.Ri },
        },
    }),
        s);
}
__ctx.hi = Xb();
function Ur(s) {
    return s < 0.04045
        ? s * 0.0773993808
        : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function Ha(s) {
    return s < 0.0031308 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
var Aa, Qh = class {
    static getDataURL(t, e = "image/png") {
        if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
            return t.src;
        let i;
        if (t instanceof HTMLCanvasElement)
            i = t;
        else {
            (Aa === void 0 && (Aa = qa("canvas")),
                (Aa.width = t.width),
                (Aa.height = t.height));
            let n = Aa.getContext("2d");
            (t instanceof ImageData
                ? n.putImageData(t, 0, 0)
                : n.drawImage(t, 0, 0, t.width, t.height),
                (i = Aa));
        }
        return i.toDataURL(e);
    }
    static sRGBToLinear(t) {
        if ((typeof HTMLImageElement < "u" && t instanceof HTMLImageElement) ||
            (typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement) ||
            (typeof ImageBitmap < "u" && t instanceof ImageBitmap)) {
            let e = qa("canvas");
            ((e.width = t.width), (e.height = t.height));
            let i = e.getContext("2d");
            i.drawImage(t, 0, 0, t.width, t.height);
            let n = i.getImageData(0, 0, t.width, t.height), r = n.data;
            for (let o = 0; o < r.length; o++)
                r[o] = Ur(r[o] / 255) * 255;
            return (i.putImageData(n, 0, 0), e);
        }
        else if (t.data) {
            let e = t.data.slice(0);
            for (let i = 0; i < e.length; i++)
                e instanceof Uint8Array || e instanceof Uint8ClampedArray
                    ? (e[i] = Math.floor(Ur(e[i] / 255) * 255))
                    : (e[i] = Ur(e[i]));
            return { data: e, width: t.width, height: t.height };
        }
        else
            return (console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),
                t);
    }
}, jb = 0, Xa = class {
    constructor(t = null) {
        ((this.isSource = !0),
            Object.defineProperty(this, "id", { value: jb++ }),
            (this.uuid = Ws()),
            (this.data = t),
            (this.dataReady = !0),
            (this.version = 0));
    }
    getSize(t) {
        let e = this.data;
        return (typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement
            ? t.set(e.videoWidth, e.videoHeight, 0)
            : e instanceof VideoFrame
                ? t.set(e.displayHeight, e.displayWidth, 0)
                : e !== null
                    ? t.set(e.width, e.height, e.depth || 0)
                    : t.set(0, 0, 0),
            t);
    }
    set needsUpdate(t) {
        t === !0 && this.version++;
    }
    toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        if (!e && t.images[this.uuid] !== void 0)
            return t.images[this.uuid];
        let i = { uuid: this.uuid, url: "" }, n = this.data;
        if (n !== null) {
            let r;
            if (Array.isArray(n)) {
                r = [];
                for (let o = 0, a = n.length; o < a; o++)
                    n[o].isDataTexture ? r.push(Kd(n[o].image)) : r.push(Kd(n[o]));
            }
            else
                r = Kd(n);
            i.url = r;
        }
        return (e || (t.images[this.uuid] = i), i);
    }
};
function Kd(s) {
    return (typeof HTMLImageElement < "u" && s instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && s instanceof ImageBitmap)
        ? Qh.getDataURL(s)
        : s.data
            ? {
                data: Array.from(s.data),
                width: s.width,
                height: s.height,
                type: s.data.constructor.name,
            }
            : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
var Yb = 0, Zd = new __ctx._t();
__ctx.en = class s extends Br {
    constructor(t = s.DEFAULT_IMAGE, e = s.DEFAULT_MAPPING, i = __ctx.es, n = __ctx.es, r = __ctx.fi, o = __ctx.Pi, a = __ctx.Ni, l = __ctx.Sn, h = s.DEFAULT_ANISOTROPY, c = __ctx.gs) {
        (super(),
            (this.isTexture = !0),
            Object.defineProperty(this, "id", { value: Yb++ }),
            (this.uuid = Ws()),
            (this.name = ""),
            (this.source = new Xa(t)),
            (this.mipmaps = []),
            (this.mapping = e),
            (this.channel = 0),
            (this.wrapS = i),
            (this.wrapT = n),
            (this.magFilter = r),
            (this.minFilter = o),
            (this.anisotropy = h),
            (this.format = a),
            (this.internalFormat = null),
            (this.type = l),
            (this.offset = new __ctx.je(0, 0)),
            (this.repeat = new __ctx.je(1, 1)),
            (this.center = new __ctx.je(0, 0)),
            (this.rotation = 0),
            (this.matrixAutoUpdate = !0),
            (this.matrix = new __ctx.Ze()),
            (this.generateMipmaps = !0),
            (this.premultiplyAlpha = !1),
            (this.flipY = !0),
            (this.unpackAlignment = 4),
            (this.colorSpace = c),
            (this.userData = {}),
            (this.updateRanges = []),
            (this.version = 0),
            (this.onUpdate = null),
            (this.renderTarget = null),
            (this.isRenderTargetTexture = !1),
            (this.isArrayTexture = !!(t && t.depth && t.depth > 1)),
            (this.pmremVersion = 0));
    }
    get width() {
        return this.source.getSize(Zd).x;
    }
    get height() {
        return this.source.getSize(Zd).y;
    }
    get depth() {
        return this.source.getSize(Zd).z;
    }
    get image() {
        return this.source.data;
    }
    set image(t = null) {
        this.source.data = t;
    }
    updateMatrix() {
        this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
        this.updateRanges.length = 0;
    }
    clone() {
        return new this.constructor().copy(this);
    }
    copy(t) {
        return ((this.name = t.name),
            (this.source = t.source),
            (this.mipmaps = t.mipmaps.slice(0)),
            (this.mapping = t.mapping),
            (this.channel = t.channel),
            (this.wrapS = t.wrapS),
            (this.wrapT = t.wrapT),
            (this.magFilter = t.magFilter),
            (this.minFilter = t.minFilter),
            (this.anisotropy = t.anisotropy),
            (this.format = t.format),
            (this.internalFormat = t.internalFormat),
            (this.type = t.type),
            this.offset.copy(t.offset),
            this.repeat.copy(t.repeat),
            this.center.copy(t.center),
            (this.rotation = t.rotation),
            (this.matrixAutoUpdate = t.matrixAutoUpdate),
            this.matrix.copy(t.matrix),
            (this.generateMipmaps = t.generateMipmaps),
            (this.premultiplyAlpha = t.premultiplyAlpha),
            (this.flipY = t.flipY),
            (this.unpackAlignment = t.unpackAlignment),
            (this.colorSpace = t.colorSpace),
            (this.renderTarget = t.renderTarget),
            (this.isRenderTargetTexture = t.isRenderTargetTexture),
            (this.isArrayTexture = t.isArrayTexture),
            (this.userData = JSON.parse(JSON.stringify(t.userData))),
            (this.needsUpdate = !0),
            this);
    }
    setValues(t) {
        for (let e in t) {
            let i = t[e];
            if (i === void 0) {
                console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);
                continue;
            }
            let n = this[e];
            if (n === void 0) {
                console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);
                continue;
            }
            (n && i && n.isVector2 && i.isVector2) ||
                (n && i && n.isVector3 && i.isVector3) ||
                (n && i && n.isMatrix3 && i.isMatrix3)
                ? n.copy(i)
                : (this[e] = i);
        }
    }
    toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        if (!e && t.textures[this.uuid] !== void 0)
            return t.textures[this.uuid];
        let i = {
            metadata: {
                version: 4.7,
                type: "Texture",
                generator: "Texture.toJSON",
            },
            uuid: this.uuid,
            name: this.name,
            image: this.source.toJSON(t).uuid,
            mapping: this.mapping,
            channel: this.channel,
            repeat: [this.repeat.x, this.repeat.y],
            offset: [this.offset.x, this.offset.y],
            center: [this.center.x, this.center.y],
            rotation: this.rotation,
            wrap: [this.wrapS, this.wrapT],
            format: this.format,
            internalFormat: this.internalFormat,
            type: this.type,
            colorSpace: this.colorSpace,
            minFilter: this.minFilter,
            magFilter: this.magFilter,
            anisotropy: this.anisotropy,
            flipY: this.flipY,
            generateMipmaps: this.generateMipmaps,
            premultiplyAlpha: this.premultiplyAlpha,
            unpackAlignment: this.unpackAlignment,
        };
        return (Object.keys(this.userData).length > 0 && (i.userData = this.userData),
            e || (t.textures[this.uuid] = i),
            i);
    }
    dispose() {
        this.dispatchEvent({ type: "dispose" });
    }
    transformUv(t) {
        if (this.mapping !== Dp)
            return t;
        if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
            switch (this.wrapS) {
                case __ctx.gn:
                    t.x = t.x - Math.floor(t.x);
                    break;
                case __ctx.es:
                    t.x = t.x < 0 ? 0 : 1;
                    break;
                case __ctx.Va:
                    Math.abs(Math.floor(t.x) % 2) === 1
                        ? (t.x = Math.ceil(t.x) - t.x)
                        : (t.x = t.x - Math.floor(t.x));
                    break;
            }
        if (t.y < 0 || t.y > 1)
            switch (this.wrapT) {
                case __ctx.gn:
                    t.y = t.y - Math.floor(t.y);
                    break;
                case __ctx.es:
                    t.y = t.y < 0 ? 0 : 1;
                    break;
                case __ctx.Va:
                    Math.abs(Math.floor(t.y) % 2) === 1
                        ? (t.y = Math.ceil(t.y) - t.y)
                        : (t.y = t.y - Math.floor(t.y));
                    break;
            }
        return (this.flipY && (t.y = 1 - t.y), t);
    }
    set needsUpdate(t) {
        t === !0 && (this.version++, (this.source.needsUpdate = !0));
    }
    set needsPMREMUpdate(t) {
        t === !0 && this.pmremVersion++;
    }
};
__ctx.en.DEFAULT_IMAGE = null;
__ctx.en.DEFAULT_MAPPING = Dp;
__ctx.en.DEFAULT_ANISOTROPY = 1;
__ctx.We = class s {
    constructor(t = 0, e = 0, i = 0, n = 1) {
        ((s.prototype.isVector4 = !0),
            (this.x = t),
            (this.y = e),
            (this.z = i),
            (this.w = n));
    }
    get width() {
        return this.z;
    }
    set width(t) {
        this.z = t;
    }
    get height() {
        return this.w;
    }
    set height(t) {
        this.w = t;
    }
    set(t, e, i, n) {
        return ((this.x = t), (this.y = e), (this.z = i), (this.w = n), this);
    }
    setScalar(t) {
        return ((this.x = t), (this.y = t), (this.z = t), (this.w = t), this);
    }
    setX(t) {
        return ((this.x = t), this);
    }
    setY(t) {
        return ((this.y = t), this);
    }
    setZ(t) {
        return ((this.z = t), this);
    }
    setW(t) {
        return ((this.w = t), this);
    }
    setComponent(t, e) {
        switch (t) {
            case 0:
                this.x = e;
                break;
            case 1:
                this.y = e;
                break;
            case 2:
                this.z = e;
                break;
            case 3:
                this.w = e;
                break;
            default:
                throw new Error("index is out of range: " + t);
        }
        return this;
    }
    getComponent(t) {
        switch (t) {
            case 0:
                return this.x;
            case 1:
                return this.y;
            case 2:
                return this.z;
            case 3:
                return this.w;
            default:
                throw new Error("index is out of range: " + t);
        }
    }
    clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(t) {
        return ((this.x = t.x),
            (this.y = t.y),
            (this.z = t.z),
            (this.w = t.w !== void 0 ? t.w : 1),
            this);
    }
    add(t) {
        return ((this.x += t.x),
            (this.y += t.y),
            (this.z += t.z),
            (this.w += t.w),
            this);
    }
    addScalar(t) {
        return ((this.x += t),
            (this.y += t),
            (this.z += t),
            (this.w += t),
            this);
    }
    addVectors(t, e) {
        return ((this.x = t.x + e.x),
            (this.y = t.y + e.y),
            (this.z = t.z + e.z),
            (this.w = t.w + e.w),
            this);
    }
    addScaledVector(t, e) {
        return ((this.x += t.x * e),
            (this.y += t.y * e),
            (this.z += t.z * e),
            (this.w += t.w * e),
            this);
    }
    sub(t) {
        return ((this.x -= t.x),
            (this.y -= t.y),
            (this.z -= t.z),
            (this.w -= t.w),
            this);
    }
    subScalar(t) {
        return ((this.x -= t),
            (this.y -= t),
            (this.z -= t),
            (this.w -= t),
            this);
    }
    subVectors(t, e) {
        return ((this.x = t.x - e.x),
            (this.y = t.y - e.y),
            (this.z = t.z - e.z),
            (this.w = t.w - e.w),
            this);
    }
    multiply(t) {
        return ((this.x *= t.x),
            (this.y *= t.y),
            (this.z *= t.z),
            (this.w *= t.w),
            this);
    }
    multiplyScalar(t) {
        return ((this.x *= t),
            (this.y *= t),
            (this.z *= t),
            (this.w *= t),
            this);
    }
    applyMatrix4(t) {
        let e = this.x, i = this.y, n = this.z, r = this.w, o = t.elements;
        return ((this.x = o[0] * e + o[4] * i + o[8] * n + o[12] * r),
            (this.y = o[1] * e + o[5] * i + o[9] * n + o[13] * r),
            (this.z = o[2] * e + o[6] * i + o[10] * n + o[14] * r),
            (this.w = o[3] * e + o[7] * i + o[11] * n + o[15] * r),
            this);
    }
    divide(t) {
        return ((this.x /= t.x),
            (this.y /= t.y),
            (this.z /= t.z),
            (this.w /= t.w),
            this);
    }
    divideScalar(t) {
        return this.multiplyScalar(1 / t);
    }
    setAxisAngleFromQuaternion(t) {
        this.w = 2 * Math.acos(t.w);
        let e = Math.sqrt(1 - t.w * t.w);
        return (e < 1e-4
            ? ((this.x = 1), (this.y = 0), (this.z = 0))
            : ((this.x = t.x / e), (this.y = t.y / e), (this.z = t.z / e)),
            this);
    }
    setAxisAngleFromRotationMatrix(t) {
        let e, i, n, r, l = t.elements, h = l[0], c = l[4], f = l[8], u = l[1], p = l[5], g = l[9], m = l[2], d = l[6], v = l[10];
        if (Math.abs(c - u) < 0.01 &&
            Math.abs(f - m) < 0.01 &&
            Math.abs(g - d) < 0.01) {
            if (Math.abs(c + u) < 0.1 &&
                Math.abs(f + m) < 0.1 &&
                Math.abs(g + d) < 0.1 &&
                Math.abs(h + p + v - 3) < 0.1)
                return (this.set(1, 0, 0, 0), this);
            e = Math.PI;
            let b = (h + 1) / 2, y = (p + 1) / 2, w = (v + 1) / 2, S = (c + u) / 4, M = (f + m) / 4, _ = (g + d) / 4;
            return (b > y && b > w
                ? b < 0.01
                    ? ((i = 0), (n = 0.707106781), (r = 0.707106781))
                    : ((i = Math.sqrt(b)), (n = S / i), (r = M / i))
                : y > w
                    ? y < 0.01
                        ? ((i = 0.707106781), (n = 0), (r = 0.707106781))
                        : ((n = Math.sqrt(y)), (i = S / n), (r = _ / n))
                    : w < 0.01
                        ? ((i = 0.707106781), (n = 0.707106781), (r = 0))
                        : ((r = Math.sqrt(w)), (i = M / r), (n = _ / r)),
                this.set(i, n, r, e),
                this);
        }
        let x = Math.sqrt((d - g) * (d - g) + (f - m) * (f - m) + (u - c) * (u - c));
        return (Math.abs(x) < 0.001 && (x = 1),
            (this.x = (d - g) / x),
            (this.y = (f - m) / x),
            (this.z = (u - c) / x),
            (this.w = Math.acos((h + p + v - 1) / 2)),
            this);
    }
    setFromMatrixPosition(t) {
        let e = t.elements;
        return ((this.x = e[12]),
            (this.y = e[13]),
            (this.z = e[14]),
            (this.w = e[15]),
            this);
    }
    min(t) {
        return ((this.x = Math.min(this.x, t.x)),
            (this.y = Math.min(this.y, t.y)),
            (this.z = Math.min(this.z, t.z)),
            (this.w = Math.min(this.w, t.w)),
            this);
    }
    max(t) {
        return ((this.x = Math.max(this.x, t.x)),
            (this.y = Math.max(this.y, t.y)),
            (this.z = Math.max(this.z, t.z)),
            (this.w = Math.max(this.w, t.w)),
            this);
    }
    clamp(t, e) {
        return ((this.x = oi(this.x, t.x, e.x)),
            (this.y = oi(this.y, t.y, e.y)),
            (this.z = oi(this.z, t.z, e.z)),
            (this.w = oi(this.w, t.w, e.w)),
            this);
    }
    clampScalar(t, e) {
        return ((this.x = oi(this.x, t, e)),
            (this.y = oi(this.y, t, e)),
            (this.z = oi(this.z, t, e)),
            (this.w = oi(this.w, t, e)),
            this);
    }
    clampLength(t, e) {
        let i = this.length();
        return this.divideScalar(i || 1).multiplyScalar(oi(i, t, e));
    }
    floor() {
        return ((this.x = Math.floor(this.x)),
            (this.y = Math.floor(this.y)),
            (this.z = Math.floor(this.z)),
            (this.w = Math.floor(this.w)),
            this);
    }
    ceil() {
        return ((this.x = Math.ceil(this.x)),
            (this.y = Math.ceil(this.y)),
            (this.z = Math.ceil(this.z)),
            (this.w = Math.ceil(this.w)),
            this);
    }
    round() {
        return ((this.x = Math.round(this.x)),
            (this.y = Math.round(this.y)),
            (this.z = Math.round(this.z)),
            (this.w = Math.round(this.w)),
            this);
    }
    roundToZero() {
        return ((this.x = Math.trunc(this.x)),
            (this.y = Math.trunc(this.y)),
            (this.z = Math.trunc(this.z)),
            (this.w = Math.trunc(this.w)),
            this);
    }
    negate() {
        return ((this.x = -this.x),
            (this.y = -this.y),
            (this.z = -this.z),
            (this.w = -this.w),
            this);
    }
    dot(t) {
        return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
    }
    lengthSq() {
        return (this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
        return (Math.abs(this.x) +
            Math.abs(this.y) +
            Math.abs(this.z) +
            Math.abs(this.w));
    }
    normalize() {
        return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
        return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
        return ((this.x += (t.x - this.x) * e),
            (this.y += (t.y - this.y) * e),
            (this.z += (t.z - this.z) * e),
            (this.w += (t.w - this.w) * e),
            this);
    }
    lerpVectors(t, e, i) {
        return ((this.x = t.x + (e.x - t.x) * i),
            (this.y = t.y + (e.y - t.y) * i),
            (this.z = t.z + (e.z - t.z) * i),
            (this.w = t.w + (e.w - t.w) * i),
            this);
    }
    equals(t) {
        return (t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w);
    }
    fromArray(t, e = 0) {
        return ((this.x = t[e]),
            (this.y = t[e + 1]),
            (this.z = t[e + 2]),
            (this.w = t[e + 3]),
            this);
    }
    toArray(t = [], e = 0) {
        return ((t[e] = this.x),
            (t[e + 1] = this.y),
            (t[e + 2] = this.z),
            (t[e + 3] = this.w),
            t);
    }
    fromBufferAttribute(t, e) {
        return ((this.x = t.getX(e)),
            (this.y = t.getY(e)),
            (this.z = t.getZ(e)),
            (this.w = t.getW(e)),
            this);
    }
    random() {
        return ((this.x = Math.random()),
            (this.y = Math.random()),
            (this.z = Math.random()),
            (this.w = Math.random()),
            this);
    }
    *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z, yield this.w);
    }
};
var $h = class extends Br {
    constructor(t = 1, e = 1, i = {}) {
        (super(),
            (i = Object.assign({
                generateMipmaps: !1,
                internalFormat: null,
                minFilter: __ctx.fi,
                depthBuffer: !0,
                stencilBuffer: !1,
                resolveDepthBuffer: !0,
                resolveStencilBuffer: !0,
                depthTexture: null,
                samples: 0,
                count: 1,
                depth: 1,
                multiview: !1,
            }, i)),
            (this.isRenderTarget = !0),
            (this.width = t),
            (this.height = e),
            (this.depth = i.depth),
            (this.scissor = new __ctx.We(0, 0, t, e)),
            (this.scissorTest = !1),
            (this.viewport = new __ctx.We(0, 0, t, e)));
        let n = { width: t, height: e, depth: i.depth }, r = new __ctx.en(n);
        this.textures = [];
        let o = i.count;
        for (let a = 0; a < o; a++)
            ((this.textures[a] = r.clone()),
                (this.textures[a].isRenderTargetTexture = !0),
                (this.textures[a].renderTarget = this));
        (this._setTextureOptions(i),
            (this.depthBuffer = i.depthBuffer),
            (this.stencilBuffer = i.stencilBuffer),
            (this.resolveDepthBuffer = i.resolveDepthBuffer),
            (this.resolveStencilBuffer = i.resolveStencilBuffer),
            (this._depthTexture = null),
            (this.depthTexture = i.depthTexture),
            (this.samples = i.samples),
            (this.multiview = i.multiview));
    }
    _setTextureOptions(t = {}) {
        let e = {
            minFilter: __ctx.fi,
            generateMipmaps: !1,
            flipY: !1,
            internalFormat: null,
        };
        (t.mapping !== void 0 && (e.mapping = t.mapping),
            t.wrapS !== void 0 && (e.wrapS = t.wrapS),
            t.wrapT !== void 0 && (e.wrapT = t.wrapT),
            t.wrapR !== void 0 && (e.wrapR = t.wrapR),
            t.magFilter !== void 0 && (e.magFilter = t.magFilter),
            t.minFilter !== void 0 && (e.minFilter = t.minFilter),
            t.format !== void 0 && (e.format = t.format),
            t.type !== void 0 && (e.type = t.type),
            t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy),
            t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace),
            t.flipY !== void 0 && (e.flipY = t.flipY),
            t.generateMipmaps !== void 0 &&
                (e.generateMipmaps = t.generateMipmaps),
            t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat));
        for (let i = 0; i < this.textures.length; i++)
            this.textures[i].setValues(e);
    }
    get texture() {
        return this.textures[0];
    }
    set texture(t) {
        this.textures[0] = t;
    }
    set depthTexture(t) {
        (this._depthTexture !== null &&
            (this._depthTexture.renderTarget = null),
            t !== null && (t.renderTarget = this),
            (this._depthTexture = t));
    }
    get depthTexture() {
        return this._depthTexture;
    }
    setSize(t, e, i = 1) {
        if (this.width !== t || this.height !== e || this.depth !== i) {
            ((this.width = t), (this.height = e), (this.depth = i));
            for (let n = 0, r = this.textures.length; n < r; n++)
                ((this.textures[n].image.width = t),
                    (this.textures[n].image.height = e),
                    (this.textures[n].image.depth = i),
                    (this.textures[n].isArrayTexture =
                        this.textures[n].image.depth > 1));
            this.dispose();
        }
        (this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e));
    }
    clone() {
        return new this.constructor().copy(this);
    }
    copy(t) {
        ((this.width = t.width),
            (this.height = t.height),
            (this.depth = t.depth),
            this.scissor.copy(t.scissor),
            (this.scissorTest = t.scissorTest),
            this.viewport.copy(t.viewport),
            (this.textures.length = 0));
        for (let e = 0, i = t.textures.length; e < i; e++) {
            ((this.textures[e] = t.textures[e].clone()),
                (this.textures[e].isRenderTargetTexture = !0),
                (this.textures[e].renderTarget = this));
            let n = Object.assign({}, t.textures[e].image);
            this.textures[e].source = new Xa(n);
        }
        return ((this.depthBuffer = t.depthBuffer),
            (this.stencilBuffer = t.stencilBuffer),
            (this.resolveDepthBuffer = t.resolveDepthBuffer),
            (this.resolveStencilBuffer = t.resolveStencilBuffer),
            t.depthTexture !== null &&
                (this.depthTexture = t.depthTexture.clone()),
            (this.samples = t.samples),
            this);
    }
    dispose() {
        this.dispatchEvent({ type: "dispose" });
    }
};
__ctx.is = class extends $h {
    constructor(t = 1, e = 1, i = {}) {
        (super(t, e, i), (this.isWebGLRenderTarget = !0));
    }
};
__ctx.Jo = class extends __ctx.en {
    constructor(t = null, e = 1, i = 1, n = 1) {
        (super(null),
            (this.isDataArrayTexture = !0),
            (this.image = { data: t, width: e, height: i, depth: n }),
            (this.magFilter = __ctx.sn),
            (this.minFilter = __ctx.sn),
            (this.wrapR = __ctx.es),
            (this.generateMipmaps = !1),
            (this.flipY = !1),
            (this.unpackAlignment = 1),
            (this.layerUpdates = new Set()));
    }
    addLayerUpdate(t) {
        this.layerUpdates.add(t);
    }
    clearLayerUpdates() {
        this.layerUpdates.clear();
    }
};
__ctx.ja = class extends __ctx.en {
    constructor(t = null, e = 1, i = 1, n = 1) {
        (super(null),
            (this.isData3DTexture = !0),
            (this.image = { data: t, width: e, height: i, depth: n }),
            (this.magFilter = __ctx.sn),
            (this.minFilter = __ctx.sn),
            (this.wrapR = __ctx.es),
            (this.generateMipmaps = !1),
            (this.flipY = !1),
            (this.unpackAlignment = 1));
    }
};
__ctx.wn = class {
    constructor(t = new __ctx._t(1 / 0, 1 / 0, 1 / 0), e = new __ctx._t(-1 / 0, -1 / 0, -1 / 0)) {
        ((this.isBox3 = !0), (this.min = t), (this.max = e));
    }
    set(t, e) {
        return (this.min.copy(t), this.max.copy(e), this);
    }
    setFromArray(t) {
        this.makeEmpty();
        for (let e = 0, i = t.length; e < i; e += 3)
            this.expandByPoint(Os.fromArray(t, e));
        return this;
    }
    setFromBufferAttribute(t) {
        this.makeEmpty();
        for (let e = 0, i = t.count; e < i; e++)
            this.expandByPoint(Os.fromBufferAttribute(t, e));
        return this;
    }
    setFromPoints(t) {
        this.makeEmpty();
        for (let e = 0, i = t.length; e < i; e++)
            this.expandByPoint(t[e]);
        return this;
    }
    setFromCenterAndSize(t, e) {
        let i = Os.copy(e).multiplyScalar(0.5);
        return (this.min.copy(t).sub(i), this.max.copy(t).add(i), this);
    }
    setFromObject(t, e = !1) {
        return (this.makeEmpty(), this.expandByObject(t, e));
    }
    clone() {
        return new this.constructor().copy(this);
    }
    copy(t) {
        return (this.min.copy(t.min), this.max.copy(t.max), this);
    }
    makeEmpty() {
        return ((this.min.x = this.min.y = this.min.z = 1 / 0),
            (this.max.x = this.max.y = this.max.z = -1 / 0),
            this);
    }
    isEmpty() {
        return (this.max.x < this.min.x ||
            this.max.y < this.min.y ||
            this.max.z < this.min.z);
    }
    getCenter(t) {
        return this.isEmpty()
            ? t.set(0, 0, 0)
            : t.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(t) {
        return this.isEmpty()
            ? t.set(0, 0, 0)
            : t.subVectors(this.max, this.min);
    }
    expandByPoint(t) {
        return (this.min.min(t), this.max.max(t), this);
    }
    expandByVector(t) {
        return (this.min.sub(t), this.max.add(t), this);
    }
    expandByScalar(t) {
        return (this.min.addScalar(-t), this.max.addScalar(t), this);
    }
    expandByObject(t, e = !1) {
        t.updateWorldMatrix(!1, !1);
        let i = t.geometry;
        if (i !== void 0) {
            let r = i.getAttribute("position");
            if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
                for (let o = 0, a = r.count; o < a; o++)
                    (t.isMesh === !0
                        ? t.getVertexPosition(o, Os)
                        : Os.fromBufferAttribute(r, o),
                        Os.applyMatrix4(t.matrixWorld),
                        this.expandByPoint(Os));
            else
                (t.boundingBox !== void 0
                    ? (t.boundingBox === null && t.computeBoundingBox(),
                        Eh.copy(t.boundingBox))
                    : (i.boundingBox === null && i.computeBoundingBox(),
                        Eh.copy(i.boundingBox)),
                    Eh.applyMatrix4(t.matrixWorld),
                    this.union(Eh));
        }
        let n = t.children;
        for (let r = 0, o = n.length; r < o; r++)
            this.expandByObject(n[r], e);
        return this;
    }
    containsPoint(t) {
        return (t.x >= this.min.x &&
            t.x <= this.max.x &&
            t.y >= this.min.y &&
            t.y <= this.max.y &&
            t.z >= this.min.z &&
            t.z <= this.max.z);
    }
    containsBox(t) {
        return (this.min.x <= t.min.x &&
            t.max.x <= this.max.x &&
            this.min.y <= t.min.y &&
            t.max.y <= this.max.y &&
            this.min.z <= t.min.z &&
            t.max.z <= this.max.z);
    }
    getParameter(t, e) {
        return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(t) {
        return (t.max.x >= this.min.x &&
            t.min.x <= this.max.x &&
            t.max.y >= this.min.y &&
            t.min.y <= this.max.y &&
            t.max.z >= this.min.z &&
            t.min.z <= this.max.z);
    }
    intersectsSphere(t) {
        return (this.clampPoint(t.center, Os),
            Os.distanceToSquared(t.center) <= t.radius * t.radius);
    }
    intersectsPlane(t) {
        let e, i;
        return (t.normal.x > 0
            ? ((e = t.normal.x * this.min.x), (i = t.normal.x * this.max.x))
            : ((e = t.normal.x * this.max.x), (i = t.normal.x * this.min.x)),
            t.normal.y > 0
                ? ((e += t.normal.y * this.min.y), (i += t.normal.y * this.max.y))
                : ((e += t.normal.y * this.max.y), (i += t.normal.y * this.min.y)),
            t.normal.z > 0
                ? ((e += t.normal.z * this.min.z), (i += t.normal.z * this.max.z))
                : ((e += t.normal.z * this.max.z), (i += t.normal.z * this.min.z)),
            e <= -t.constant && i >= -t.constant);
    }
    intersectsTriangle(t) {
        if (this.isEmpty())
            return !1;
        (this.getCenter($l),
            Th.subVectors(this.max, $l),
            Ra.subVectors(t.a, $l),
            ka.subVectors(t.b, $l),
            Ca.subVectors(t.c, $l),
            co.subVectors(ka, Ra),
            ho.subVectors(Ca, ka),
            Ho.subVectors(Ra, Ca));
        let e = [
            0,
            -co.z,
            co.y,
            0,
            -ho.z,
            ho.y,
            0,
            -Ho.z,
            Ho.y,
            co.z,
            0,
            -co.x,
            ho.z,
            0,
            -ho.x,
            Ho.z,
            0,
            -Ho.x,
            -co.y,
            co.x,
            0,
            -ho.y,
            ho.x,
            0,
            -Ho.y,
            Ho.x,
            0,
        ];
        return !Jd(e, Ra, ka, Ca, Th) ||
            ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !Jd(e, Ra, ka, Ca, Th))
            ? !1
            : (Ah.crossVectors(co, ho),
                (e = [Ah.x, Ah.y, Ah.z]),
                Jd(e, Ra, ka, Ca, Th));
    }
    clampPoint(t, e) {
        return e.copy(t).clamp(this.min, this.max);
    }
    distanceToPoint(t) {
        return this.clampPoint(t, Os).distanceTo(t);
    }
    getBoundingSphere(t) {
        return (this.isEmpty()
            ? t.makeEmpty()
            : (this.getCenter(t.center),
                (t.radius = this.getSize(Os).length() * 0.5)),
            t);
    }
    intersect(t) {
        return (this.min.max(t.min),
            this.max.min(t.max),
            this.isEmpty() && this.makeEmpty(),
            this);
    }
    union(t) {
        return (this.min.min(t.min), this.max.max(t.max), this);
    }
    applyMatrix4(t) {
        return this.isEmpty()
            ? this
            : (Lr[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t),
                Lr[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
                Lr[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t),
                Lr[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t),
                Lr[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t),
                Lr[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t),
                Lr[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
                Lr[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t),
                this.setFromPoints(Lr),
                this);
    }
    translate(t) {
        return (this.min.add(t), this.max.add(t), this);
    }
    equals(t) {
        return t.min.equals(this.min) && t.max.equals(this.max);
    }
    toJSON() {
        return { min: this.min.toArray(), max: this.max.toArray() };
    }
    fromJSON(t) {
        return (this.min.fromArray(t.min), this.max.fromArray(t.max), this);
    }
};
var Lr = [
    new __ctx._t(),
    new __ctx._t(),
    new __ctx._t(),
    new __ctx._t(),
    new __ctx._t(),
    new __ctx._t(),
    new __ctx._t(),
    new __ctx._t(),
], Os = new __ctx._t(), Eh = new __ctx.wn(), Ra = new __ctx._t(), ka = new __ctx._t(), Ca = new __ctx._t(), co = new __ctx._t(), ho = new __ctx._t(), Ho = new __ctx._t(), $l = new __ctx._t(), Th = new __ctx._t(), Ah = new __ctx._t(), Vo = new __ctx._t();
function Jd(s, t, e, i, n) {
    for (let r = 0, o = s.length - 3; r <= o; r += 3) {
        Vo.fromArray(s, r);
        let a = n.x * Math.abs(Vo.x) + n.y * Math.abs(Vo.y) + n.z * Math.abs(Vo.z), l = t.dot(Vo), h = e.dot(Vo), c = i.dot(Vo);
        if (Math.max(-Math.max(l, h, c), Math.min(l, h, c)) > a)
            return !1;
    }
    return !0;
}
var Kb = new __ctx.wn(), tc = new __ctx._t(), Qd = new __ctx._t();
__ctx.Un = class {
    constructor(t = new __ctx._t(), e = -1) {
        ((this.isSphere = !0), (this.center = t), (this.radius = e));
    }
    set(t, e) {
        return (this.center.copy(t), (this.radius = e), this);
    }
    setFromPoints(t, e) {
        let i = this.center;
        e !== void 0 ? i.copy(e) : Kb.setFromPoints(t).getCenter(i);
        let n = 0;
        for (let r = 0, o = t.length; r < o; r++)
            n = Math.max(n, i.distanceToSquared(t[r]));
        return ((this.radius = Math.sqrt(n)), this);
    }
    copy(t) {
        return (this.center.copy(t.center), (this.radius = t.radius), this);
    }
    isEmpty() {
        return this.radius < 0;
    }
    makeEmpty() {
        return (this.center.set(0, 0, 0), (this.radius = -1), this);
    }
    containsPoint(t) {
        return t.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(t) {
        return t.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(t) {
        let e = this.radius + t.radius;
        return t.center.distanceToSquared(this.center) <= e * e;
    }
    intersectsBox(t) {
        return t.intersectsSphere(this);
    }
    intersectsPlane(t) {
        return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(t, e) {
        let i = this.center.distanceToSquared(t);
        return (e.copy(t),
            i > this.radius * this.radius &&
                (e.sub(this.center).normalize(),
                    e.multiplyScalar(this.radius).add(this.center)),
            e);
    }
    getBoundingBox(t) {
        return this.isEmpty()
            ? (t.makeEmpty(), t)
            : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
    }
    applyMatrix4(t) {
        return (this.center.applyMatrix4(t),
            (this.radius = this.radius * t.getMaxScaleOnAxis()),
            this);
    }
    translate(t) {
        return (this.center.add(t), this);
    }
    expandByPoint(t) {
        if (this.isEmpty())
            return (this.center.copy(t), (this.radius = 0), this);
        tc.subVectors(t, this.center);
        let e = tc.lengthSq();
        if (e > this.radius * this.radius) {
            let i = Math.sqrt(e), n = (i - this.radius) * 0.5;
            (this.center.addScaledVector(tc, n / i), (this.radius += n));
        }
        return this;
    }
    union(t) {
        return t.isEmpty()
            ? this
            : this.isEmpty()
                ? (this.copy(t), this)
                : (this.center.equals(t.center) === !0
                    ? (this.radius = Math.max(this.radius, t.radius))
                    : (Qd.subVectors(t.center, this.center).setLength(t.radius),
                        this.expandByPoint(tc.copy(t.center).add(Qd)),
                        this.expandByPoint(tc.copy(t.center).sub(Qd))),
                    this);
    }
    equals(t) {
        return t.center.equals(this.center) && t.radius === this.radius;
    }
    clone() {
        return new this.constructor().copy(this);
    }
    toJSON() {
        return { radius: this.radius, center: this.center.toArray() };
    }
    fromJSON(t) {
        return ((this.radius = t.radius),
            this.center.fromArray(t.center),
            this);
    }
};
var zr = new __ctx._t(), $d = new __ctx._t(), Rh = new __ctx._t(), fo = new __ctx._t(), tp = new __ctx._t(), kh = new __ctx._t(), ep = new __ctx._t(), Qo = class {
    constructor(t = new __ctx._t(), e = new __ctx._t(0, 0, -1)) {
        ((this.origin = t), (this.direction = e));
    }
    set(t, e) {
        return (this.origin.copy(t), this.direction.copy(e), this);
    }
    copy(t) {
        return (this.origin.copy(t.origin),
            this.direction.copy(t.direction),
            this);
    }
    at(t, e) {
        return e.copy(this.origin).addScaledVector(this.direction, t);
    }
    lookAt(t) {
        return (this.direction.copy(t).sub(this.origin).normalize(), this);
    }
    recast(t) {
        return (this.origin.copy(this.at(t, zr)), this);
    }
    closestPointToPoint(t, e) {
        e.subVectors(t, this.origin);
        let i = e.dot(this.direction);
        return i < 0
            ? e.copy(this.origin)
            : e.copy(this.origin).addScaledVector(this.direction, i);
    }
    distanceToPoint(t) {
        return Math.sqrt(this.distanceSqToPoint(t));
    }
    distanceSqToPoint(t) {
        let e = zr.subVectors(t, this.origin).dot(this.direction);
        return e < 0
            ? this.origin.distanceToSquared(t)
            : (zr.copy(this.origin).addScaledVector(this.direction, e),
                zr.distanceToSquared(t));
    }
    distanceSqToSegment(t, e, i, n) {
        ($d.copy(t).add(e).multiplyScalar(0.5),
            Rh.copy(e).sub(t).normalize(),
            fo.copy(this.origin).sub($d));
        let r = t.distanceTo(e) * 0.5, o = -this.direction.dot(Rh), a = fo.dot(this.direction), l = -fo.dot(Rh), h = fo.lengthSq(), c = Math.abs(1 - o * o), f, u, p, g;
        if (c > 0)
            if (((f = o * l - a), (u = o * a - l), (g = r * c), f >= 0))
                if (u >= -g)
                    if (u <= g) {
                        let m = 1 / c;
                        ((f *= m),
                            (u *= m),
                            (p = f * (f + o * u + 2 * a) + u * (o * f + u + 2 * l) + h));
                    }
                    else
                        ((u = r),
                            (f = Math.max(0, -(o * u + a))),
                            (p = -f * f + u * (u + 2 * l) + h));
                else
                    ((u = -r),
                        (f = Math.max(0, -(o * u + a))),
                        (p = -f * f + u * (u + 2 * l) + h));
            else
                u <= -g
                    ? ((f = Math.max(0, -(-o * r + a))),
                        (u = f > 0 ? -r : Math.min(Math.max(-r, -l), r)),
                        (p = -f * f + u * (u + 2 * l) + h))
                    : u <= g
                        ? ((f = 0),
                            (u = Math.min(Math.max(-r, -l), r)),
                            (p = u * (u + 2 * l) + h))
                        : ((f = Math.max(0, -(o * r + a))),
                            (u = f > 0 ? r : Math.min(Math.max(-r, -l), r)),
                            (p = -f * f + u * (u + 2 * l) + h));
        else
            ((u = o > 0 ? -r : r),
                (f = Math.max(0, -(o * u + a))),
                (p = -f * f + u * (u + 2 * l) + h));
        return (i && i.copy(this.origin).addScaledVector(this.direction, f),
            n && n.copy($d).addScaledVector(Rh, u),
            p);
    }
    intersectSphere(t, e) {
        zr.subVectors(t.center, this.origin);
        let i = zr.dot(this.direction), n = zr.dot(zr) - i * i, r = t.radius * t.radius;
        if (n > r)
            return null;
        let o = Math.sqrt(r - n), a = i - o, l = i + o;
        return l < 0 ? null : a < 0 ? this.at(l, e) : this.at(a, e);
    }
    intersectsSphere(t) {
        return t.radius < 0
            ? !1
            : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
    }
    distanceToPlane(t) {
        let e = t.normal.dot(this.direction);
        if (e === 0)
            return t.distanceToPoint(this.origin) === 0 ? 0 : null;
        let i = -(this.origin.dot(t.normal) + t.constant) / e;
        return i >= 0 ? i : null;
    }
    intersectPlane(t, e) {
        let i = this.distanceToPlane(t);
        return i === null ? null : this.at(i, e);
    }
    intersectsPlane(t) {
        let e = t.distanceToPoint(this.origin);
        return e === 0 || t.normal.dot(this.direction) * e < 0;
    }
    intersectBox(t, e) {
        let i, n, r, o, a, l, h = 1 / this.direction.x, c = 1 / this.direction.y, f = 1 / this.direction.z, u = this.origin;
        return (h >= 0
            ? ((i = (t.min.x - u.x) * h), (n = (t.max.x - u.x) * h))
            : ((i = (t.max.x - u.x) * h), (n = (t.min.x - u.x) * h)),
            c >= 0
                ? ((r = (t.min.y - u.y) * c), (o = (t.max.y - u.y) * c))
                : ((r = (t.max.y - u.y) * c), (o = (t.min.y - u.y) * c)),
            i > o ||
                r > n ||
                ((r > i || isNaN(i)) && (i = r),
                    (o < n || isNaN(n)) && (n = o),
                    f >= 0
                        ? ((a = (t.min.z - u.z) * f), (l = (t.max.z - u.z) * f))
                        : ((a = (t.max.z - u.z) * f), (l = (t.min.z - u.z) * f)),
                    i > l || a > n) ||
                ((a > i || i !== i) && (i = a), (l < n || n !== n) && (n = l), n < 0)
                ? null
                : this.at(i >= 0 ? i : n, e));
    }
    intersectsBox(t) {
        return this.intersectBox(t, zr) !== null;
    }
    intersectTriangle(t, e, i, n, r) {
        (tp.subVectors(e, t), kh.subVectors(i, t), ep.crossVectors(tp, kh));
        let o = this.direction.dot(ep), a;
        if (o > 0) {
            if (n)
                return null;
            a = 1;
        }
        else if (o < 0)
            ((a = -1), (o = -o));
        else
            return null;
        fo.subVectors(this.origin, t);
        let l = a * this.direction.dot(kh.crossVectors(fo, kh));
        if (l < 0)
            return null;
        let h = a * this.direction.dot(tp.cross(fo));
        if (h < 0 || l + h > o)
            return null;
        let c = -a * fo.dot(ep);
        return c < 0 ? null : this.at(c / o, r);
    }
    applyMatrix4(t) {
        return (this.origin.applyMatrix4(t),
            this.direction.transformDirection(t),
            this);
    }
    equals(t) {
        return (t.origin.equals(this.origin) && t.direction.equals(this.direction));
    }
    clone() {
        return new this.constructor().copy(this);
    }
};
__ctx.Pe = class s {
    constructor(t, e, i, n, r, o, a, l, h, c, f, u, p, g, m, d) {
        ((s.prototype.isMatrix4 = !0),
            (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
            t !== void 0 &&
                this.set(t, e, i, n, r, o, a, l, h, c, f, u, p, g, m, d));
    }
    set(t, e, i, n, r, o, a, l, h, c, f, u, p, g, m, d) {
        let v = this.elements;
        return ((v[0] = t),
            (v[4] = e),
            (v[8] = i),
            (v[12] = n),
            (v[1] = r),
            (v[5] = o),
            (v[9] = a),
            (v[13] = l),
            (v[2] = h),
            (v[6] = c),
            (v[10] = f),
            (v[14] = u),
            (v[3] = p),
            (v[7] = g),
            (v[11] = m),
            (v[15] = d),
            this);
    }
    identity() {
        return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    clone() {
        return new s().fromArray(this.elements);
    }
    copy(t) {
        let e = this.elements, i = t.elements;
        return ((e[0] = i[0]),
            (e[1] = i[1]),
            (e[2] = i[2]),
            (e[3] = i[3]),
            (e[4] = i[4]),
            (e[5] = i[5]),
            (e[6] = i[6]),
            (e[7] = i[7]),
            (e[8] = i[8]),
            (e[9] = i[9]),
            (e[10] = i[10]),
            (e[11] = i[11]),
            (e[12] = i[12]),
            (e[13] = i[13]),
            (e[14] = i[14]),
            (e[15] = i[15]),
            this);
    }
    copyPosition(t) {
        let e = this.elements, i = t.elements;
        return ((e[12] = i[12]), (e[13] = i[13]), (e[14] = i[14]), this);
    }
    setFromMatrix3(t) {
        let e = t.elements;
        return (this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1),
            this);
    }
    extractBasis(t, e, i) {
        return (t.setFromMatrixColumn(this, 0),
            e.setFromMatrixColumn(this, 1),
            i.setFromMatrixColumn(this, 2),
            this);
    }
    makeBasis(t, e, i) {
        return (this.set(t.x, e.x, i.x, 0, t.y, e.y, i.y, 0, t.z, e.z, i.z, 0, 0, 0, 0, 1),
            this);
    }
    extractRotation(t) {
        let e = this.elements, i = t.elements, n = 1 / Ia.setFromMatrixColumn(t, 0).length(), r = 1 / Ia.setFromMatrixColumn(t, 1).length(), o = 1 / Ia.setFromMatrixColumn(t, 2).length();
        return ((e[0] = i[0] * n),
            (e[1] = i[1] * n),
            (e[2] = i[2] * n),
            (e[3] = 0),
            (e[4] = i[4] * r),
            (e[5] = i[5] * r),
            (e[6] = i[6] * r),
            (e[7] = 0),
            (e[8] = i[8] * o),
            (e[9] = i[9] * o),
            (e[10] = i[10] * o),
            (e[11] = 0),
            (e[12] = 0),
            (e[13] = 0),
            (e[14] = 0),
            (e[15] = 1),
            this);
    }
    makeRotationFromEuler(t) {
        let e = this.elements, i = t.x, n = t.y, r = t.z, o = Math.cos(i), a = Math.sin(i), l = Math.cos(n), h = Math.sin(n), c = Math.cos(r), f = Math.sin(r);
        if (t.order === "XYZ") {
            let u = o * c, p = o * f, g = a * c, m = a * f;
            ((e[0] = l * c),
                (e[4] = -l * f),
                (e[8] = h),
                (e[1] = p + g * h),
                (e[5] = u - m * h),
                (e[9] = -a * l),
                (e[2] = m - u * h),
                (e[6] = g + p * h),
                (e[10] = o * l));
        }
        else if (t.order === "YXZ") {
            let u = l * c, p = l * f, g = h * c, m = h * f;
            ((e[0] = u + m * a),
                (e[4] = g * a - p),
                (e[8] = o * h),
                (e[1] = o * f),
                (e[5] = o * c),
                (e[9] = -a),
                (e[2] = p * a - g),
                (e[6] = m + u * a),
                (e[10] = o * l));
        }
        else if (t.order === "ZXY") {
            let u = l * c, p = l * f, g = h * c, m = h * f;
            ((e[0] = u - m * a),
                (e[4] = -o * f),
                (e[8] = g + p * a),
                (e[1] = p + g * a),
                (e[5] = o * c),
                (e[9] = m - u * a),
                (e[2] = -o * h),
                (e[6] = a),
                (e[10] = o * l));
        }
        else if (t.order === "ZYX") {
            let u = o * c, p = o * f, g = a * c, m = a * f;
            ((e[0] = l * c),
                (e[4] = g * h - p),
                (e[8] = u * h + m),
                (e[1] = l * f),
                (e[5] = m * h + u),
                (e[9] = p * h - g),
                (e[2] = -h),
                (e[6] = a * l),
                (e[10] = o * l));
        }
        else if (t.order === "YZX") {
            let u = o * l, p = o * h, g = a * l, m = a * h;
            ((e[0] = l * c),
                (e[4] = m - u * f),
                (e[8] = g * f + p),
                (e[1] = f),
                (e[5] = o * c),
                (e[9] = -a * c),
                (e[2] = -h * c),
                (e[6] = p * f + g),
                (e[10] = u - m * f));
        }
        else if (t.order === "XZY") {
            let u = o * l, p = o * h, g = a * l, m = a * h;
            ((e[0] = l * c),
                (e[4] = -f),
                (e[8] = h * c),
                (e[1] = u * f + m),
                (e[5] = o * c),
                (e[9] = p * f - g),
                (e[2] = g * f - p),
                (e[6] = a * c),
                (e[10] = m * f + u));
        }
        return ((e[3] = 0),
            (e[7] = 0),
            (e[11] = 0),
            (e[12] = 0),
            (e[13] = 0),
            (e[14] = 0),
            (e[15] = 1),
            this);
    }
    makeRotationFromQuaternion(t) {
        return this.compose(Zb, t, Jb);
    }
    lookAt(t, e, i) {
        let n = this.elements;
        return (us.subVectors(t, e),
            us.lengthSq() === 0 && (us.z = 1),
            us.normalize(),
            uo.crossVectors(i, us),
            uo.lengthSq() === 0 &&
                (Math.abs(i.z) === 1 ? (us.x += 1e-4) : (us.z += 1e-4),
                    us.normalize(),
                    uo.crossVectors(i, us)),
            uo.normalize(),
            Ch.crossVectors(us, uo),
            (n[0] = uo.x),
            (n[4] = Ch.x),
            (n[8] = us.x),
            (n[1] = uo.y),
            (n[5] = Ch.y),
            (n[9] = us.y),
            (n[2] = uo.z),
            (n[6] = Ch.z),
            (n[10] = us.z),
            this);
    }
    multiply(t) {
        return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
        return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
        let i = t.elements, n = e.elements, r = this.elements, o = i[0], a = i[4], l = i[8], h = i[12], c = i[1], f = i[5], u = i[9], p = i[13], g = i[2], m = i[6], d = i[10], v = i[14], x = i[3], b = i[7], y = i[11], w = i[15], S = n[0], M = n[4], _ = n[8], T = n[12], E = n[1], k = n[5], z = n[9], D = n[13], R = n[2], I = n[6], C = n[10], A = n[14], L = n[3], O = n[7], N = n[11], H = n[15];
        return ((r[0] = o * S + a * E + l * R + h * L),
            (r[4] = o * M + a * k + l * I + h * O),
            (r[8] = o * _ + a * z + l * C + h * N),
            (r[12] = o * T + a * D + l * A + h * H),
            (r[1] = c * S + f * E + u * R + p * L),
            (r[5] = c * M + f * k + u * I + p * O),
            (r[9] = c * _ + f * z + u * C + p * N),
            (r[13] = c * T + f * D + u * A + p * H),
            (r[2] = g * S + m * E + d * R + v * L),
            (r[6] = g * M + m * k + d * I + v * O),
            (r[10] = g * _ + m * z + d * C + v * N),
            (r[14] = g * T + m * D + d * A + v * H),
            (r[3] = x * S + b * E + y * R + w * L),
            (r[7] = x * M + b * k + y * I + w * O),
            (r[11] = x * _ + b * z + y * C + w * N),
            (r[15] = x * T + b * D + y * A + w * H),
            this);
    }
    multiplyScalar(t) {
        let e = this.elements;
        return ((e[0] *= t),
            (e[4] *= t),
            (e[8] *= t),
            (e[12] *= t),
            (e[1] *= t),
            (e[5] *= t),
            (e[9] *= t),
            (e[13] *= t),
            (e[2] *= t),
            (e[6] *= t),
            (e[10] *= t),
            (e[14] *= t),
            (e[3] *= t),
            (e[7] *= t),
            (e[11] *= t),
            (e[15] *= t),
            this);
    }
    determinant() {
        let t = this.elements, e = t[0], i = t[4], n = t[8], r = t[12], o = t[1], a = t[5], l = t[9], h = t[13], c = t[2], f = t[6], u = t[10], p = t[14], g = t[3], m = t[7], d = t[11], v = t[15];
        return (g *
            (+r * l * f -
                n * h * f -
                r * a * u +
                i * h * u +
                n * a * p -
                i * l * p) +
            m *
                (+e * l * p -
                    e * h * u +
                    r * o * u -
                    n * o * p +
                    n * h * c -
                    r * l * c) +
            d *
                (+e * h * f -
                    e * a * p -
                    r * o * f +
                    i * o * p +
                    r * a * c -
                    i * h * c) +
            v *
                (-n * a * c -
                    e * l * f +
                    e * a * u +
                    n * o * f -
                    i * o * u +
                    i * l * c));
    }
    transpose() {
        let t = this.elements, e;
        return ((e = t[1]),
            (t[1] = t[4]),
            (t[4] = e),
            (e = t[2]),
            (t[2] = t[8]),
            (t[8] = e),
            (e = t[6]),
            (t[6] = t[9]),
            (t[9] = e),
            (e = t[3]),
            (t[3] = t[12]),
            (t[12] = e),
            (e = t[7]),
            (t[7] = t[13]),
            (t[13] = e),
            (e = t[11]),
            (t[11] = t[14]),
            (t[14] = e),
            this);
    }
    setPosition(t, e, i) {
        let n = this.elements;
        return (t.isVector3
            ? ((n[12] = t.x), (n[13] = t.y), (n[14] = t.z))
            : ((n[12] = t), (n[13] = e), (n[14] = i)),
            this);
    }
    invert() {
        let t = this.elements, e = t[0], i = t[1], n = t[2], r = t[3], o = t[4], a = t[5], l = t[6], h = t[7], c = t[8], f = t[9], u = t[10], p = t[11], g = t[12], m = t[13], d = t[14], v = t[15], x = f * d * h -
            m * u * h +
            m * l * p -
            a * d * p -
            f * l * v +
            a * u * v, b = g * u * h -
            c * d * h -
            g * l * p +
            o * d * p +
            c * l * v -
            o * u * v, y = c * m * h -
            g * f * h +
            g * a * p -
            o * m * p -
            c * a * v +
            o * f * v, w = g * f * l -
            c * m * l -
            g * a * u +
            o * m * u +
            c * a * d -
            o * f * d, S = e * x + i * b + n * y + r * w;
        if (S === 0)
            return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let M = 1 / S;
        return ((t[0] = x * M),
            (t[1] =
                (m * u * r -
                    f * d * r -
                    m * n * p +
                    i * d * p +
                    f * n * v -
                    i * u * v) *
                    M),
            (t[2] =
                (a * d * r -
                    m * l * r +
                    m * n * h -
                    i * d * h -
                    a * n * v +
                    i * l * v) *
                    M),
            (t[3] =
                (f * l * r -
                    a * u * r -
                    f * n * h +
                    i * u * h +
                    a * n * p -
                    i * l * p) *
                    M),
            (t[4] = b * M),
            (t[5] =
                (c * d * r -
                    g * u * r +
                    g * n * p -
                    e * d * p -
                    c * n * v +
                    e * u * v) *
                    M),
            (t[6] =
                (g * l * r -
                    o * d * r -
                    g * n * h +
                    e * d * h +
                    o * n * v -
                    e * l * v) *
                    M),
            (t[7] =
                (o * u * r -
                    c * l * r +
                    c * n * h -
                    e * u * h -
                    o * n * p +
                    e * l * p) *
                    M),
            (t[8] = y * M),
            (t[9] =
                (g * f * r -
                    c * m * r -
                    g * i * p +
                    e * m * p +
                    c * i * v -
                    e * f * v) *
                    M),
            (t[10] =
                (o * m * r -
                    g * a * r +
                    g * i * h -
                    e * m * h -
                    o * i * v +
                    e * a * v) *
                    M),
            (t[11] =
                (c * a * r -
                    o * f * r -
                    c * i * h +
                    e * f * h +
                    o * i * p -
                    e * a * p) *
                    M),
            (t[12] = w * M),
            (t[13] =
                (c * m * n -
                    g * f * n +
                    g * i * u -
                    e * m * u -
                    c * i * d +
                    e * f * d) *
                    M),
            (t[14] =
                (g * a * n -
                    o * m * n -
                    g * i * l +
                    e * m * l +
                    o * i * d -
                    e * a * d) *
                    M),
            (t[15] =
                (o * f * n -
                    c * a * n +
                    c * i * l -
                    e * f * l -
                    o * i * u +
                    e * a * u) *
                    M),
            this);
    }
    scale(t) {
        let e = this.elements, i = t.x, n = t.y, r = t.z;
        return ((e[0] *= i),
            (e[4] *= n),
            (e[8] *= r),
            (e[1] *= i),
            (e[5] *= n),
            (e[9] *= r),
            (e[2] *= i),
            (e[6] *= n),
            (e[10] *= r),
            (e[3] *= i),
            (e[7] *= n),
            (e[11] *= r),
            this);
    }
    getMaxScaleOnAxis() {
        let t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], i = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], n = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
        return Math.sqrt(Math.max(e, i, n));
    }
    makeTranslation(t, e, i) {
        return (t.isVector3
            ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1)
            : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, i, 0, 0, 0, 1),
            this);
    }
    makeRotationX(t) {
        let e = Math.cos(t), i = Math.sin(t);
        return (this.set(1, 0, 0, 0, 0, e, -i, 0, 0, i, e, 0, 0, 0, 0, 1),
            this);
    }
    makeRotationY(t) {
        let e = Math.cos(t), i = Math.sin(t);
        return (this.set(e, 0, i, 0, 0, 1, 0, 0, -i, 0, e, 0, 0, 0, 0, 1),
            this);
    }
    makeRotationZ(t) {
        let e = Math.cos(t), i = Math.sin(t);
        return (this.set(e, -i, 0, 0, i, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1),
            this);
    }
    makeRotationAxis(t, e) {
        let i = Math.cos(e), n = Math.sin(e), r = 1 - i, o = t.x, a = t.y, l = t.z, h = r * o, c = r * a;
        return (this.set(h * o + i, h * a - n * l, h * l + n * a, 0, h * a + n * l, c * a + i, c * l - n * o, 0, h * l - n * a, c * l + n * o, r * l * l + i, 0, 0, 0, 0, 1),
            this);
    }
    makeScale(t, e, i) {
        return (this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this);
    }
    makeShear(t, e, i, n, r, o) {
        return (this.set(1, i, r, 0, t, 1, o, 0, e, n, 1, 0, 0, 0, 0, 1), this);
    }
    compose(t, e, i) {
        let n = this.elements, r = e._x, o = e._y, a = e._z, l = e._w, h = r + r, c = o + o, f = a + a, u = r * h, p = r * c, g = r * f, m = o * c, d = o * f, v = a * f, x = l * h, b = l * c, y = l * f, w = i.x, S = i.y, M = i.z;
        return ((n[0] = (1 - (m + v)) * w),
            (n[1] = (p + y) * w),
            (n[2] = (g - b) * w),
            (n[3] = 0),
            (n[4] = (p - y) * S),
            (n[5] = (1 - (u + v)) * S),
            (n[6] = (d + x) * S),
            (n[7] = 0),
            (n[8] = (g + b) * M),
            (n[9] = (d - x) * M),
            (n[10] = (1 - (u + m)) * M),
            (n[11] = 0),
            (n[12] = t.x),
            (n[13] = t.y),
            (n[14] = t.z),
            (n[15] = 1),
            this);
    }
    decompose(t, e, i) {
        let n = this.elements, r = Ia.set(n[0], n[1], n[2]).length(), o = Ia.set(n[4], n[5], n[6]).length(), a = Ia.set(n[8], n[9], n[10]).length();
        (this.determinant() < 0 && (r = -r),
            (t.x = n[12]),
            (t.y = n[13]),
            (t.z = n[14]),
            Us.copy(this));
        let h = 1 / r, c = 1 / o, f = 1 / a;
        return ((Us.elements[0] *= h),
            (Us.elements[1] *= h),
            (Us.elements[2] *= h),
            (Us.elements[4] *= c),
            (Us.elements[5] *= c),
            (Us.elements[6] *= c),
            (Us.elements[8] *= f),
            (Us.elements[9] *= f),
            (Us.elements[10] *= f),
            e.setFromRotationMatrix(Us),
            (i.x = r),
            (i.y = o),
            (i.z = a),
            this);
    }
    makePerspective(t, e, i, n, r, o, a = Vs, l = !1) {
        let h = this.elements, c = (2 * r) / (e - t), f = (2 * r) / (i - n), u = (e + t) / (e - t), p = (i + n) / (i - n), g, m;
        if (l)
            ((g = r / (o - r)), (m = (o * r) / (o - r)));
        else if (a === Vs)
            ((g = -(o + r) / (o - r)), (m = (-2 * o * r) / (o - r)));
        else if (a === hc)
            ((g = -o / (o - r)), (m = (-o * r) / (o - r)));
        else
            throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
        return ((h[0] = c),
            (h[4] = 0),
            (h[8] = u),
            (h[12] = 0),
            (h[1] = 0),
            (h[5] = f),
            (h[9] = p),
            (h[13] = 0),
            (h[2] = 0),
            (h[6] = 0),
            (h[10] = g),
            (h[14] = m),
            (h[3] = 0),
            (h[7] = 0),
            (h[11] = -1),
            (h[15] = 0),
            this);
    }
    makeOrthographic(t, e, i, n, r, o, a = Vs, l = !1) {
        let h = this.elements, c = 2 / (e - t), f = 2 / (i - n), u = -(e + t) / (e - t), p = -(i + n) / (i - n), g, m;
        if (l)
            ((g = 1 / (o - r)), (m = o / (o - r)));
        else if (a === Vs)
            ((g = -2 / (o - r)), (m = -(o + r) / (o - r)));
        else if (a === hc)
            ((g = -1 / (o - r)), (m = -r / (o - r)));
        else
            throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
        return ((h[0] = c),
            (h[4] = 0),
            (h[8] = 0),
            (h[12] = u),
            (h[1] = 0),
            (h[5] = f),
            (h[9] = 0),
            (h[13] = p),
            (h[2] = 0),
            (h[6] = 0),
            (h[10] = g),
            (h[14] = m),
            (h[3] = 0),
            (h[7] = 0),
            (h[11] = 0),
            (h[15] = 1),
            this);
    }
    equals(t) {
        let e = this.elements, i = t.elements;
        for (let n = 0; n < 16; n++)
            if (e[n] !== i[n])
                return !1;
        return !0;
    }
    fromArray(t, e = 0) {
        for (let i = 0; i < 16; i++)
            this.elements[i] = t[i + e];
        return this;
    }
    toArray(t = [], e = 0) {
        let i = this.elements;
        return ((t[e] = i[0]),
            (t[e + 1] = i[1]),
            (t[e + 2] = i[2]),
            (t[e + 3] = i[3]),
            (t[e + 4] = i[4]),
            (t[e + 5] = i[5]),
            (t[e + 6] = i[6]),
            (t[e + 7] = i[7]),
            (t[e + 8] = i[8]),
            (t[e + 9] = i[9]),
            (t[e + 10] = i[10]),
            (t[e + 11] = i[11]),
            (t[e + 12] = i[12]),
            (t[e + 13] = i[13]),
            (t[e + 14] = i[14]),
            (t[e + 15] = i[15]),
            t);
    }
};
var Ia = new __ctx._t(), Us = new __ctx.Pe(), Zb = new __ctx._t(0, 0, 0), Jb = new __ctx._t(1, 1, 1), uo = new __ctx._t(), Ch = new __ctx._t(), us = new __ctx._t(), C1 = new __ctx.Pe(), I1 = new __ctx.vi();
__ctx.In = class s {
    constructor(t = 0, e = 0, i = 0, n = s.DEFAULT_ORDER) {
        ((this.isEuler = !0),
            (this._x = t),
            (this._y = e),
            (this._z = i),
            (this._order = n));
    }
    get x() {
        return this._x;
    }
    set x(t) {
        ((this._x = t), this._onChangeCallback());
    }
    get y() {
        return this._y;
    }
    set y(t) {
        ((this._y = t), this._onChangeCallback());
    }
    get z() {
        return this._z;
    }
    set z(t) {
        ((this._z = t), this._onChangeCallback());
    }
    get order() {
        return this._order;
    }
    set order(t) {
        ((this._order = t), this._onChangeCallback());
    }
    set(t, e, i, n = this._order) {
        return ((this._x = t),
            (this._y = e),
            (this._z = i),
            (this._order = n),
            this._onChangeCallback(),
            this);
    }
    clone() {
        return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(t) {
        return ((this._x = t._x),
            (this._y = t._y),
            (this._z = t._z),
            (this._order = t._order),
            this._onChangeCallback(),
            this);
    }
    setFromRotationMatrix(t, e = this._order, i = !0) {
        let n = t.elements, r = n[0], o = n[4], a = n[8], l = n[1], h = n[5], c = n[9], f = n[2], u = n[6], p = n[10];
        switch (e) {
            case "XYZ":
                ((this._y = Math.asin(oi(a, -1, 1))),
                    Math.abs(a) < 0.9999999
                        ? ((this._x = Math.atan2(-c, p)), (this._z = Math.atan2(-o, r)))
                        : ((this._x = Math.atan2(u, h)), (this._z = 0)));
                break;
            case "YXZ":
                ((this._x = Math.asin(-oi(c, -1, 1))),
                    Math.abs(c) < 0.9999999
                        ? ((this._y = Math.atan2(a, p)), (this._z = Math.atan2(l, h)))
                        : ((this._y = Math.atan2(-f, r)), (this._z = 0)));
                break;
            case "ZXY":
                ((this._x = Math.asin(oi(u, -1, 1))),
                    Math.abs(u) < 0.9999999
                        ? ((this._y = Math.atan2(-f, p)), (this._z = Math.atan2(-o, h)))
                        : ((this._y = 0), (this._z = Math.atan2(l, r))));
                break;
            case "ZYX":
                ((this._y = Math.asin(-oi(f, -1, 1))),
                    Math.abs(f) < 0.9999999
                        ? ((this._x = Math.atan2(u, p)), (this._z = Math.atan2(l, r)))
                        : ((this._x = 0), (this._z = Math.atan2(-o, h))));
                break;
            case "YZX":
                ((this._z = Math.asin(oi(l, -1, 1))),
                    Math.abs(l) < 0.9999999
                        ? ((this._x = Math.atan2(-c, h)), (this._y = Math.atan2(-f, r)))
                        : ((this._x = 0), (this._y = Math.atan2(a, p))));
                break;
            case "XZY":
                ((this._z = Math.asin(-oi(o, -1, 1))),
                    Math.abs(o) < 0.9999999
                        ? ((this._x = Math.atan2(u, h)), (this._y = Math.atan2(a, r)))
                        : ((this._x = Math.atan2(-c, p)), (this._y = 0)));
                break;
            default:
                console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " +
                    e);
        }
        return ((this._order = e), i === !0 && this._onChangeCallback(), this);
    }
    setFromQuaternion(t, e, i) {
        return (C1.makeRotationFromQuaternion(t),
            this.setFromRotationMatrix(C1, e, i));
    }
    setFromVector3(t, e = this._order) {
        return this.set(t.x, t.y, t.z, e);
    }
    reorder(t) {
        return (I1.setFromEuler(this), this.setFromQuaternion(I1, t));
    }
    equals(t) {
        return (t._x === this._x &&
            t._y === this._y &&
            t._z === this._z &&
            t._order === this._order);
    }
    fromArray(t) {
        return ((this._x = t[0]),
            (this._y = t[1]),
            (this._z = t[2]),
            t[3] !== void 0 && (this._order = t[3]),
            this._onChangeCallback(),
            this);
    }
    toArray(t = [], e = 0) {
        return ((t[e] = this._x),
            (t[e + 1] = this._y),
            (t[e + 2] = this._z),
            (t[e + 3] = this._order),
            t);
    }
    _onChange(t) {
        return ((this._onChangeCallback = t), this);
    }
    _onChangeCallback() { }
    *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._order);
    }
};
__ctx.In.DEFAULT_ORDER = "XYZ";
var fc = class {
    constructor() {
        this.mask = 1;
    }
    set(t) {
        this.mask = ((1 << t) | 0) >>> 0;
    }
    enable(t) {
        this.mask |= (1 << t) | 0;
    }
    enableAll() {
        this.mask = -1;
    }
    toggle(t) {
        this.mask ^= (1 << t) | 0;
    }
    disable(t) {
        this.mask &= ~((1 << t) | 0);
    }
    disableAll() {
        this.mask = 0;
    }
    test(t) {
        return (this.mask & t.mask) !== 0;
    }
    isEnabled(t) {
        return (this.mask & ((1 << t) | 0)) !== 0;
    }
}, Qb = 0, L1 = new __ctx._t(), La = new __ctx.vi(), Fr = new __ctx.Pe(), Ih = new __ctx._t(), ec = new __ctx._t(), $b = new __ctx._t(), tw = new __ctx.vi(), z1 = new __ctx._t(1, 0, 0), F1 = new __ctx._t(0, 1, 0), P1 = new __ctx._t(0, 0, 1), D1 = { type: "added" }, ew = { type: "removed" }, za = { type: "childadded", child: null }, ip = { type: "childremoved", child: null };
__ctx.Vi = class s extends Br {
    constructor() {
        (super(),
            (this.isObject3D = !0),
            Object.defineProperty(this, "id", { value: Qb++ }),
            (this.uuid = Ws()),
            (this.name = ""),
            (this.type = "Object3D"),
            (this.parent = null),
            (this.children = []),
            (this.up = s.DEFAULT_UP.clone()));
        let t = new __ctx._t(), e = new __ctx.In(), i = new __ctx.vi(), n = new __ctx._t(1, 1, 1);
        function r() {
            i.setFromEuler(e, !1);
        }
        function o() {
            e.setFromQuaternion(i, void 0, !1);
        }
        (e._onChange(r),
            i._onChange(o),
            Object.defineProperties(this, {
                position: { configurable: !0, enumerable: !0, value: t },
                rotation: { configurable: !0, enumerable: !0, value: e },
                quaternion: { configurable: !0, enumerable: !0, value: i },
                scale: { configurable: !0, enumerable: !0, value: n },
                modelViewMatrix: { value: new __ctx.Pe() },
                normalMatrix: { value: new __ctx.Ze() },
            }),
            (this.matrix = new __ctx.Pe()),
            (this.matrixWorld = new __ctx.Pe()),
            (this.matrixAutoUpdate = s.DEFAULT_MATRIX_AUTO_UPDATE),
            (this.matrixWorldAutoUpdate = s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
            (this.matrixWorldNeedsUpdate = !1),
            (this.layers = new fc()),
            (this.visible = !0),
            (this.castShadow = !1),
            (this.receiveShadow = !1),
            (this.frustumCulled = !0),
            (this.renderOrder = 0),
            (this.animations = []),
            (this.customDepthMaterial = void 0),
            (this.customDistanceMaterial = void 0),
            (this.userData = {}));
    }
    onBeforeShadow() { }
    onAfterShadow() { }
    onBeforeRender() { }
    onAfterRender() { }
    applyMatrix4(t) {
        (this.matrixAutoUpdate && this.updateMatrix(),
            this.matrix.premultiply(t),
            this.matrix.decompose(this.position, this.quaternion, this.scale));
    }
    applyQuaternion(t) {
        return (this.quaternion.premultiply(t), this);
    }
    setRotationFromAxisAngle(t, e) {
        this.quaternion.setFromAxisAngle(t, e);
    }
    setRotationFromEuler(t) {
        this.quaternion.setFromEuler(t, !0);
    }
    setRotationFromMatrix(t) {
        this.quaternion.setFromRotationMatrix(t);
    }
    setRotationFromQuaternion(t) {
        this.quaternion.copy(t);
    }
    rotateOnAxis(t, e) {
        return (La.setFromAxisAngle(t, e), this.quaternion.multiply(La), this);
    }
    rotateOnWorldAxis(t, e) {
        return (La.setFromAxisAngle(t, e),
            this.quaternion.premultiply(La),
            this);
    }
    rotateX(t) {
        return this.rotateOnAxis(z1, t);
    }
    rotateY(t) {
        return this.rotateOnAxis(F1, t);
    }
    rotateZ(t) {
        return this.rotateOnAxis(P1, t);
    }
    translateOnAxis(t, e) {
        return (L1.copy(t).applyQuaternion(this.quaternion),
            this.position.add(L1.multiplyScalar(e)),
            this);
    }
    translateX(t) {
        return this.translateOnAxis(z1, t);
    }
    translateY(t) {
        return this.translateOnAxis(F1, t);
    }
    translateZ(t) {
        return this.translateOnAxis(P1, t);
    }
    localToWorld(t) {
        return (this.updateWorldMatrix(!0, !1),
            t.applyMatrix4(this.matrixWorld));
    }
    worldToLocal(t) {
        return (this.updateWorldMatrix(!0, !1),
            t.applyMatrix4(Fr.copy(this.matrixWorld).invert()));
    }
    lookAt(t, e, i) {
        t.isVector3 ? Ih.copy(t) : Ih.set(t, e, i);
        let n = this.parent;
        (this.updateWorldMatrix(!0, !1),
            ec.setFromMatrixPosition(this.matrixWorld),
            this.isCamera || this.isLight
                ? Fr.lookAt(ec, Ih, this.up)
                : Fr.lookAt(Ih, ec, this.up),
            this.quaternion.setFromRotationMatrix(Fr),
            n &&
                (Fr.extractRotation(n.matrixWorld),
                    La.setFromRotationMatrix(Fr),
                    this.quaternion.premultiply(La.invert())));
    }
    add(t) {
        if (arguments.length > 1) {
            for (let e = 0; e < arguments.length; e++)
                this.add(arguments[e]);
            return this;
        }
        return t === this
            ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t),
                this)
            : (t && t.isObject3D
                ? (t.removeFromParent(),
                    (t.parent = this),
                    this.children.push(t),
                    t.dispatchEvent(D1),
                    (za.child = t),
                    this.dispatchEvent(za),
                    (za.child = null))
                : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t),
                this);
    }
    remove(t) {
        if (arguments.length > 1) {
            for (let i = 0; i < arguments.length; i++)
                this.remove(arguments[i]);
            return this;
        }
        let e = this.children.indexOf(t);
        return (e !== -1 &&
            ((t.parent = null),
                this.children.splice(e, 1),
                t.dispatchEvent(ew),
                (ip.child = t),
                this.dispatchEvent(ip),
                (ip.child = null)),
            this);
    }
    removeFromParent() {
        let t = this.parent;
        return (t !== null && t.remove(this), this);
    }
    clear() {
        return this.remove(...this.children);
    }
    attach(t) {
        return (this.updateWorldMatrix(!0, !1),
            Fr.copy(this.matrixWorld).invert(),
            t.parent !== null &&
                (t.parent.updateWorldMatrix(!0, !1),
                    Fr.multiply(t.parent.matrixWorld)),
            t.applyMatrix4(Fr),
            t.removeFromParent(),
            (t.parent = this),
            this.children.push(t),
            t.updateWorldMatrix(!1, !0),
            t.dispatchEvent(D1),
            (za.child = t),
            this.dispatchEvent(za),
            (za.child = null),
            this);
    }
    getObjectById(t) {
        return this.getObjectByProperty("id", t);
    }
    getObjectByName(t) {
        return this.getObjectByProperty("name", t);
    }
    getObjectByProperty(t, e) {
        if (this[t] === e)
            return this;
        for (let i = 0, n = this.children.length; i < n; i++) {
            let o = this.children[i].getObjectByProperty(t, e);
            if (o !== void 0)
                return o;
        }
    }
    getObjectsByProperty(t, e, i = []) {
        this[t] === e && i.push(this);
        let n = this.children;
        for (let r = 0, o = n.length; r < o; r++)
            n[r].getObjectsByProperty(t, e, i);
        return i;
    }
    getWorldPosition(t) {
        return (this.updateWorldMatrix(!0, !1),
            t.setFromMatrixPosition(this.matrixWorld));
    }
    getWorldQuaternion(t) {
        return (this.updateWorldMatrix(!0, !1),
            this.matrixWorld.decompose(ec, t, $b),
            t);
    }
    getWorldScale(t) {
        return (this.updateWorldMatrix(!0, !1),
            this.matrixWorld.decompose(ec, tw, t),
            t);
    }
    getWorldDirection(t) {
        this.updateWorldMatrix(!0, !1);
        let e = this.matrixWorld.elements;
        return t.set(e[8], e[9], e[10]).normalize();
    }
    raycast() { }
    traverse(t) {
        t(this);
        let e = this.children;
        for (let i = 0, n = e.length; i < n; i++)
            e[i].traverse(t);
    }
    traverseVisible(t) {
        if (this.visible === !1)
            return;
        t(this);
        let e = this.children;
        for (let i = 0, n = e.length; i < n; i++)
            e[i].traverseVisible(t);
    }
    traverseAncestors(t) {
        let e = this.parent;
        e !== null && (t(e), e.traverseAncestors(t));
    }
    updateMatrix() {
        (this.matrix.compose(this.position, this.quaternion, this.scale),
            (this.matrixWorldNeedsUpdate = !0));
    }
    updateMatrixWorld(t) {
        (this.matrixAutoUpdate && this.updateMatrix(),
            (this.matrixWorldNeedsUpdate || t) &&
                (this.matrixWorldAutoUpdate === !0 &&
                    (this.parent === null
                        ? this.matrixWorld.copy(this.matrix)
                        : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
                    (this.matrixWorldNeedsUpdate = !1),
                    (t = !0)));
        let e = this.children;
        for (let i = 0, n = e.length; i < n; i++)
            e[i].updateMatrixWorld(t);
    }
    updateWorldMatrix(t, e) {
        let i = this.parent;
        if ((t === !0 && i !== null && i.updateWorldMatrix(!0, !1),
            this.matrixAutoUpdate && this.updateMatrix(),
            this.matrixWorldAutoUpdate === !0 &&
                (this.parent === null
                    ? this.matrixWorld.copy(this.matrix)
                    : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
            e === !0)) {
            let n = this.children;
            for (let r = 0, o = n.length; r < o; r++)
                n[r].updateWorldMatrix(!1, !0);
        }
    }
    toJSON(t) {
        let e = t === void 0 || typeof t == "string", i = {};
        e &&
            ((t = {
                geometries: {},
                materials: {},
                textures: {},
                images: {},
                shapes: {},
                skeletons: {},
                animations: {},
                nodes: {},
            }),
                (i.metadata = {
                    version: 4.7,
                    type: "Object",
                    generator: "Object3D.toJSON",
                }));
        let n = {};
        ((n.uuid = this.uuid),
            (n.type = this.type),
            this.name !== "" && (n.name = this.name),
            this.castShadow === !0 && (n.castShadow = !0),
            this.receiveShadow === !0 && (n.receiveShadow = !0),
            this.visible === !1 && (n.visible = !1),
            this.frustumCulled === !1 && (n.frustumCulled = !1),
            this.renderOrder !== 0 && (n.renderOrder = this.renderOrder),
            Object.keys(this.userData).length > 0 && (n.userData = this.userData),
            (n.layers = this.layers.mask),
            (n.matrix = this.matrix.toArray()),
            (n.up = this.up.toArray()),
            this.matrixAutoUpdate === !1 && (n.matrixAutoUpdate = !1),
            this.isInstancedMesh &&
                ((n.type = "InstancedMesh"),
                    (n.count = this.count),
                    (n.instanceMatrix = this.instanceMatrix.toJSON()),
                    this.instanceColor !== null &&
                        (n.instanceColor = this.instanceColor.toJSON())),
            this.isBatchedMesh &&
                ((n.type = "BatchedMesh"),
                    (n.perObjectFrustumCulled = this.perObjectFrustumCulled),
                    (n.sortObjects = this.sortObjects),
                    (n.drawRanges = this._drawRanges),
                    (n.reservedRanges = this._reservedRanges),
                    (n.geometryInfo = this._geometryInfo.map((a) => ({
                        ...a,
                        boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
                        boundingSphere: a.boundingSphere
                            ? a.boundingSphere.toJSON()
                            : void 0,
                    }))),
                    (n.instanceInfo = this._instanceInfo.map((a) => ({ ...a }))),
                    (n.availableInstanceIds = this._availableInstanceIds.slice()),
                    (n.availableGeometryIds = this._availableGeometryIds.slice()),
                    (n.nextIndexStart = this._nextIndexStart),
                    (n.nextVertexStart = this._nextVertexStart),
                    (n.geometryCount = this._geometryCount),
                    (n.maxInstanceCount = this._maxInstanceCount),
                    (n.maxVertexCount = this._maxVertexCount),
                    (n.maxIndexCount = this._maxIndexCount),
                    (n.geometryInitialized = this._geometryInitialized),
                    (n.matricesTexture = this._matricesTexture.toJSON(t)),
                    (n.indirectTexture = this._indirectTexture.toJSON(t)),
                    this._colorsTexture !== null &&
                        (n.colorsTexture = this._colorsTexture.toJSON(t)),
                    this.boundingSphere !== null &&
                        (n.boundingSphere = this.boundingSphere.toJSON()),
                    this.boundingBox !== null &&
                        (n.boundingBox = this.boundingBox.toJSON())));
        function r(a, l) {
            return (a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid);
        }
        if (this.isScene)
            (this.background &&
                (this.background.isColor
                    ? (n.background = this.background.toJSON())
                    : this.background.isTexture &&
                        (n.background = this.background.toJSON(t).uuid)),
                this.environment &&
                    this.environment.isTexture &&
                    this.environment.isRenderTargetTexture !== !0 &&
                    (n.environment = this.environment.toJSON(t).uuid));
        else if (this.isMesh || this.isLine || this.isPoints) {
            n.geometry = r(t.geometries, this.geometry);
            let a = this.geometry.parameters;
            if (a !== void 0 && a.shapes !== void 0) {
                let l = a.shapes;
                if (Array.isArray(l))
                    for (let h = 0, c = l.length; h < c; h++) {
                        let f = l[h];
                        r(t.shapes, f);
                    }
                else
                    r(t.shapes, l);
            }
        }
        if ((this.isSkinnedMesh &&
            ((n.bindMode = this.bindMode),
                (n.bindMatrix = this.bindMatrix.toArray()),
                this.skeleton !== void 0 &&
                    (r(t.skeletons, this.skeleton),
                        (n.skeleton = this.skeleton.uuid))),
            this.material !== void 0))
            if (Array.isArray(this.material)) {
                let a = [];
                for (let l = 0, h = this.material.length; l < h; l++)
                    a.push(r(t.materials, this.material[l]));
                n.material = a;
            }
            else
                n.material = r(t.materials, this.material);
        if (this.children.length > 0) {
            n.children = [];
            for (let a = 0; a < this.children.length; a++)
                n.children.push(this.children[a].toJSON(t).object);
        }
        if (this.animations.length > 0) {
            n.animations = [];
            for (let a = 0; a < this.animations.length; a++) {
                let l = this.animations[a];
                n.animations.push(r(t.animations, l));
            }
        }
        if (e) {
            let a = o(t.geometries), l = o(t.materials), h = o(t.textures), c = o(t.images), f = o(t.shapes), u = o(t.skeletons), p = o(t.animations), g = o(t.nodes);
            (a.length > 0 && (i.geometries = a),
                l.length > 0 && (i.materials = l),
                h.length > 0 && (i.textures = h),
                c.length > 0 && (i.images = c),
                f.length > 0 && (i.shapes = f),
                u.length > 0 && (i.skeletons = u),
                p.length > 0 && (i.animations = p),
                g.length > 0 && (i.nodes = g));
        }
        return ((i.object = n), i);
        function o(a) {
            let l = [];
            for (let h in a) {
                let c = a[h];
                (delete c.metadata, l.push(c));
            }
            return l;
        }
    }
    clone(t) {
        return new this.constructor().copy(this, t);
    }
    copy(t, e = !0) {
        if (((this.name = t.name),
            this.up.copy(t.up),
            this.position.copy(t.position),
            (this.rotation.order = t.rotation.order),
            this.quaternion.copy(t.quaternion),
            this.scale.copy(t.scale),
            this.matrix.copy(t.matrix),
            this.matrixWorld.copy(t.matrixWorld),
            (this.matrixAutoUpdate = t.matrixAutoUpdate),
            (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
            (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
            (this.layers.mask = t.layers.mask),
            (this.visible = t.visible),
            (this.castShadow = t.castShadow),
            (this.receiveShadow = t.receiveShadow),
            (this.frustumCulled = t.frustumCulled),
            (this.renderOrder = t.renderOrder),
            (this.animations = t.animations.slice()),
            (this.userData = JSON.parse(JSON.stringify(t.userData))),
            e === !0))
            for (let i = 0; i < t.children.length; i++) {
                let n = t.children[i];
                this.add(n.clone());
            }
        return this;
    }
};
__ctx.Vi.DEFAULT_UP = new __ctx._t(0, 1, 0);
__ctx.Vi.DEFAULT_MATRIX_AUTO_UPDATE = !0;
__ctx.Vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var Bs = new __ctx._t(), Pr = new __ctx._t(), np = new __ctx._t(), Dr = new __ctx._t(), Fa = new __ctx._t(), Pa = new __ctx._t(), N1 = new __ctx._t(), sp = new __ctx._t(), rp = new __ctx._t(), op = new __ctx._t(), ap = new __ctx.We(), lp = new __ctx.We(), cp = new __ctx.We(), go = class s {
    constructor(t = new __ctx._t(), e = new __ctx._t(), i = new __ctx._t()) {
        ((this.a = t), (this.b = e), (this.c = i));
    }
    static getNormal(t, e, i, n) {
        (n.subVectors(i, e), Bs.subVectors(t, e), n.cross(Bs));
        let r = n.lengthSq();
        return r > 0 ? n.multiplyScalar(1 / Math.sqrt(r)) : n.set(0, 0, 0);
    }
    static getBarycoord(t, e, i, n, r) {
        (Bs.subVectors(n, e), Pr.subVectors(i, e), np.subVectors(t, e));
        let o = Bs.dot(Bs), a = Bs.dot(Pr), l = Bs.dot(np), h = Pr.dot(Pr), c = Pr.dot(np), f = o * h - a * a;
        if (f === 0)
            return (r.set(0, 0, 0), null);
        let u = 1 / f, p = (h * l - a * c) * u, g = (o * c - a * l) * u;
        return r.set(1 - p - g, g, p);
    }
    static containsPoint(t, e, i, n) {
        return this.getBarycoord(t, e, i, n, Dr) === null
            ? !1
            : Dr.x >= 0 && Dr.y >= 0 && Dr.x + Dr.y <= 1;
    }
    static getInterpolation(t, e, i, n, r, o, a, l) {
        return this.getBarycoord(t, e, i, n, Dr) === null
            ? ((l.x = 0),
                (l.y = 0),
                "z" in l && (l.z = 0),
                "w" in l && (l.w = 0),
                null)
            : (l.setScalar(0),
                l.addScaledVector(r, Dr.x),
                l.addScaledVector(o, Dr.y),
                l.addScaledVector(a, Dr.z),
                l);
    }
    static getInterpolatedAttribute(t, e, i, n, r, o) {
        return (ap.setScalar(0),
            lp.setScalar(0),
            cp.setScalar(0),
            ap.fromBufferAttribute(t, e),
            lp.fromBufferAttribute(t, i),
            cp.fromBufferAttribute(t, n),
            o.setScalar(0),
            o.addScaledVector(ap, r.x),
            o.addScaledVector(lp, r.y),
            o.addScaledVector(cp, r.z),
            o);
    }
    static isFrontFacing(t, e, i, n) {
        return (Bs.subVectors(i, e),
            Pr.subVectors(t, e),
            Bs.cross(Pr).dot(n) < 0);
    }
    set(t, e, i) {
        return (this.a.copy(t), this.b.copy(e), this.c.copy(i), this);
    }
    setFromPointsAndIndices(t, e, i, n) {
        return (this.a.copy(t[e]), this.b.copy(t[i]), this.c.copy(t[n]), this);
    }
    setFromAttributeAndIndices(t, e, i, n) {
        return (this.a.fromBufferAttribute(t, e),
            this.b.fromBufferAttribute(t, i),
            this.c.fromBufferAttribute(t, n),
            this);
    }
    clone() {
        return new this.constructor().copy(this);
    }
    copy(t) {
        return (this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this);
    }
    getArea() {
        return (Bs.subVectors(this.c, this.b),
            Pr.subVectors(this.a, this.b),
            Bs.cross(Pr).length() * 0.5);
    }
    getMidpoint(t) {
        return t
            .addVectors(this.a, this.b)
            .add(this.c)
            .multiplyScalar(1 / 3);
    }
    getNormal(t) {
        return s.getNormal(this.a, this.b, this.c, t);
    }
    getPlane(t) {
        return t.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(t, e) {
        return s.getBarycoord(t, this.a, this.b, this.c, e);
    }
    getInterpolation(t, e, i, n, r) {
        return s.getInterpolation(t, this.a, this.b, this.c, e, i, n, r);
    }
    containsPoint(t) {
        return s.containsPoint(t, this.a, this.b, this.c);
    }
    isFrontFacing(t) {
        return s.isFrontFacing(this.a, this.b, this.c, t);
    }
    intersectsBox(t) {
        return t.intersectsTriangle(this);
    }
    closestPointToPoint(t, e) {
        let i = this.a, n = this.b, r = this.c, o, a;
        (Fa.subVectors(n, i), Pa.subVectors(r, i), sp.subVectors(t, i));
        let l = Fa.dot(sp), h = Pa.dot(sp);
        if (l <= 0 && h <= 0)
            return e.copy(i);
        rp.subVectors(t, n);
        let c = Fa.dot(rp), f = Pa.dot(rp);
        if (c >= 0 && f <= c)
            return e.copy(n);
        let u = l * f - c * h;
        if (u <= 0 && l >= 0 && c <= 0)
            return ((o = l / (l - c)), e.copy(i).addScaledVector(Fa, o));
        op.subVectors(t, r);
        let p = Fa.dot(op), g = Pa.dot(op);
        if (g >= 0 && p <= g)
            return e.copy(r);
        let m = p * h - l * g;
        if (m <= 0 && h >= 0 && g <= 0)
            return ((a = h / (h - g)), e.copy(i).addScaledVector(Pa, a));
        let d = c * g - p * f;
        if (d <= 0 && f - c >= 0 && p - g >= 0)
            return (N1.subVectors(r, n),
                (a = (f - c) / (f - c + (p - g))),
                e.copy(n).addScaledVector(N1, a));
        let v = 1 / (d + m + u);
        return ((o = m * v),
            (a = u * v),
            e.copy(i).addScaledVector(Fa, o).addScaledVector(Pa, a));
    }
    equals(t) {
        return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
    }
}, Gg = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
}, po = { h: 0, s: 0, l: 0 }, Lh = { h: 0, s: 0, l: 0 };
function hp(s, t, e) {
    return (e < 0 && (e += 1),
        e > 1 && (e -= 1),
        e < 1 / 6
            ? s + (t - s) * 6 * e
            : e < 1 / 2
                ? t
                : e < 2 / 3
                    ? s + (t - s) * 6 * (2 / 3 - e)
                    : s);
}
__ctx.Ae = class {
    constructor(t, e, i) {
        return ((this.isColor = !0),
            (this.r = 1),
            (this.g = 1),
            (this.b = 1),
            this.set(t, e, i));
    }
    set(t, e, i) {
        if (e === void 0 && i === void 0) {
            let n = t;
            n && n.isColor
                ? this.copy(n)
                : typeof n == "number"
                    ? this.setHex(n)
                    : typeof n == "string" && this.setStyle(n);
        }
        else
            this.setRGB(t, e, i);
        return this;
    }
    setScalar(t) {
        return ((this.r = t), (this.g = t), (this.b = t), this);
    }
    setHex(t, e = __ctx.Ri) {
        return ((t = Math.floor(t)),
            (this.r = ((t >> 16) & 255) / 255),
            (this.g = ((t >> 8) & 255) / 255),
            (this.b = (t & 255) / 255),
            __ctx.hi.colorSpaceToWorking(this, e),
            this);
    }
    setRGB(t, e, i, n = __ctx.hi.workingColorSpace) {
        return ((this.r = t),
            (this.g = e),
            (this.b = i),
            __ctx.hi.colorSpaceToWorking(this, n),
            this);
    }
    setHSL(t, e, i, n = __ctx.hi.workingColorSpace) {
        if (((t = Xp(t, 1)), (e = oi(e, 0, 1)), (i = oi(i, 0, 1)), e === 0))
            this.r = this.g = this.b = i;
        else {
            let r = i <= 0.5 ? i * (1 + e) : i + e - i * e, o = 2 * i - r;
            ((this.r = hp(o, r, t + 1 / 3)),
                (this.g = hp(o, r, t)),
                (this.b = hp(o, r, t - 1 / 3)));
        }
        return (__ctx.hi.colorSpaceToWorking(this, n), this);
    }
    setStyle(t, e = __ctx.Ri) {
        function i(r) {
            r !== void 0 &&
                parseFloat(r) < 1 &&
                console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
        }
        let n;
        if ((n = /^(\w+)\(([^\)]*)\)/.exec(t))) {
            let r, o = n[1], a = n[2];
            switch (o) {
                case "rgb":
                case "rgba":
                    if ((r =
                        /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)))
                        return (i(r[4]),
                            this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e));
                    if ((r =
                        /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)))
                        return (i(r[4]),
                            this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e));
                    break;
                case "hsl":
                case "hsla":
                    if ((r =
                        /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)))
                        return (i(r[4]),
                            this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e));
                    break;
                default:
                    console.warn("THREE.Color: Unknown color model " + t);
            }
        }
        else if ((n = /^\#([A-Fa-f\d]+)$/.exec(t))) {
            let r = n[1], o = r.length;
            if (o === 3)
                return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
            if (o === 6)
                return this.setHex(parseInt(r, 16), e);
            console.warn("THREE.Color: Invalid hex color " + t);
        }
        else if (t && t.length > 0)
            return this.setColorName(t, e);
        return this;
    }
    setColorName(t, e = __ctx.Ri) {
        let i = Gg[t.toLowerCase()];
        return (i !== void 0
            ? this.setHex(i, e)
            : console.warn("THREE.Color: Unknown color " + t),
            this);
    }
    clone() {
        return new this.constructor(this.r, this.g, this.b);
    }
    copy(t) {
        return ((this.r = t.r), (this.g = t.g), (this.b = t.b), this);
    }
    copySRGBToLinear(t) {
        return ((this.r = Ur(t.r)),
            (this.g = Ur(t.g)),
            (this.b = Ur(t.b)),
            this);
    }
    copyLinearToSRGB(t) {
        return ((this.r = Ha(t.r)),
            (this.g = Ha(t.g)),
            (this.b = Ha(t.b)),
            this);
    }
    convertSRGBToLinear() {
        return (this.copySRGBToLinear(this), this);
    }
    convertLinearToSRGB() {
        return (this.copyLinearToSRGB(this), this);
    }
    getHex(t = __ctx.Ri) {
        return (__ctx.hi.workingToColorSpace(On.copy(this), t),
            Math.round(oi(On.r * 255, 0, 255)) * 65536 +
                Math.round(oi(On.g * 255, 0, 255)) * 256 +
                Math.round(oi(On.b * 255, 0, 255)));
    }
    getHexString(t = __ctx.Ri) {
        return ("000000" + this.getHex(t).toString(16)).slice(-6);
    }
    getHSL(t, e = __ctx.hi.workingColorSpace) {
        __ctx.hi.workingToColorSpace(On.copy(this), e);
        let i = On.r, n = On.g, r = On.b, o = Math.max(i, n, r), a = Math.min(i, n, r), l, h, c = (a + o) / 2;
        if (a === o)
            ((l = 0), (h = 0));
        else {
            let f = o - a;
            switch (((h = c <= 0.5 ? f / (o + a) : f / (2 - o - a)), o)) {
                case i:
                    l = (n - r) / f + (n < r ? 6 : 0);
                    break;
                case n:
                    l = (r - i) / f + 2;
                    break;
                case r:
                    l = (i - n) / f + 4;
                    break;
            }
            l /= 6;
        }
        return ((t.h = l), (t.s = h), (t.l = c), t);
    }
    getRGB(t, e = __ctx.hi.workingColorSpace) {
        return (__ctx.hi.workingToColorSpace(On.copy(this), e),
            (t.r = On.r),
            (t.g = On.g),
            (t.b = On.b),
            t);
    }
    getStyle(t = __ctx.Ri) {
        __ctx.hi.workingToColorSpace(On.copy(this), t);
        let e = On.r, i = On.g, n = On.b;
        return t !== __ctx.Ri
            ? `color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`
            : `rgb(${Math.round(e * 255)},${Math.round(i * 255)},${Math.round(n * 255)})`;
    }
    offsetHSL(t, e, i) {
        return (this.getHSL(po), this.setHSL(po.h + t, po.s + e, po.l + i));
    }
    add(t) {
        return ((this.r += t.r), (this.g += t.g), (this.b += t.b), this);
    }
    addColors(t, e) {
        return ((this.r = t.r + e.r),
            (this.g = t.g + e.g),
            (this.b = t.b + e.b),
            this);
    }
    addScalar(t) {
        return ((this.r += t), (this.g += t), (this.b += t), this);
    }
    sub(t) {
        return ((this.r = Math.max(0, this.r - t.r)),
            (this.g = Math.max(0, this.g - t.g)),
            (this.b = Math.max(0, this.b - t.b)),
            this);
    }
    multiply(t) {
        return ((this.r *= t.r), (this.g *= t.g), (this.b *= t.b), this);
    }
    multiplyScalar(t) {
        return ((this.r *= t), (this.g *= t), (this.b *= t), this);
    }
    lerp(t, e) {
        return ((this.r += (t.r - this.r) * e),
            (this.g += (t.g - this.g) * e),
            (this.b += (t.b - this.b) * e),
            this);
    }
    lerpColors(t, e, i) {
        return ((this.r = t.r + (e.r - t.r) * i),
            (this.g = t.g + (e.g - t.g) * i),
            (this.b = t.b + (e.b - t.b) * i),
            this);
    }
    lerpHSL(t, e) {
        (this.getHSL(po), t.getHSL(Lh));
        let i = lc(po.h, Lh.h, e), n = lc(po.s, Lh.s, e), r = lc(po.l, Lh.l, e);
        return (this.setHSL(i, n, r), this);
    }
    setFromVector3(t) {
        return ((this.r = t.x), (this.g = t.y), (this.b = t.z), this);
    }
    applyMatrix3(t) {
        let e = this.r, i = this.g, n = this.b, r = t.elements;
        return ((this.r = r[0] * e + r[3] * i + r[6] * n),
            (this.g = r[1] * e + r[4] * i + r[7] * n),
            (this.b = r[2] * e + r[5] * i + r[8] * n),
            this);
    }
    equals(t) {
        return t.r === this.r && t.g === this.g && t.b === this.b;
    }
    fromArray(t, e = 0) {
        return ((this.r = t[e]),
            (this.g = t[e + 1]),
            (this.b = t[e + 2]),
            this);
    }
    toArray(t = [], e = 0) {
        return ((t[e] = this.r), (t[e + 1] = this.g), (t[e + 2] = this.b), t);
    }
    fromBufferAttribute(t, e) {
        return ((this.r = t.getX(e)),
            (this.g = t.getY(e)),
            (this.b = t.getZ(e)),
            this);
    }
    toJSON() {
        return this.getHex();
    }
    *[Symbol.iterator]() {
        (yield this.r, yield this.g, yield this.b);
    }
};
var On = new __ctx.Ae();
__ctx.Ae.NAMES = Gg;
var iw = 0;
__ctx.ns = class extends Br {
    constructor() {
        (super(),
            (this.isMaterial = !0),
            Object.defineProperty(this, "id", { value: iw++ }),
            (this.uuid = Ws()),
            (this.name = ""),
            (this.type = "Material"),
            (this.blending = Xo),
            (this.side = __ctx.ps),
            (this.vertexColors = !1),
            (this.opacity = 1),
            (this.transparent = !1),
            (this.alphaHash = !1),
            (this.blendSrc = Zh),
            (this.blendDst = __ctx.vo),
            (this.blendEquation = __ctx.nr),
            (this.blendSrcAlpha = null),
            (this.blendDstAlpha = null),
            (this.blendEquationAlpha = null),
            (this.blendColor = new __ctx.Ae(0, 0, 0)),
            (this.blendAlpha = 0),
            (this.depthFunc = jo),
            (this.depthTest = !0),
            (this.depthWrite = !0),
            (this.stencilWriteMask = 255),
            (this.stencilFunc = _p),
            (this.stencilRef = 0),
            (this.stencilFuncMask = 255),
            (this.stencilFail = Go),
            (this.stencilZFail = Go),
            (this.stencilZPass = Go),
            (this.stencilWrite = !1),
            (this.clippingPlanes = null),
            (this.clipIntersection = !1),
            (this.clipShadows = !1),
            (this.shadowSide = null),
            (this.colorWrite = !0),
            (this.precision = null),
            (this.polygonOffset = !1),
            (this.polygonOffsetFactor = 0),
            (this.polygonOffsetUnits = 0),
            (this.dithering = !1),
            (this.alphaToCoverage = !1),
            (this.premultipliedAlpha = !1),
            (this.forceSinglePass = !1),
            (this.allowOverride = !0),
            (this.visible = !0),
            (this.toneMapped = !0),
            (this.userData = {}),
            (this.version = 0),
            (this._alphaTest = 0));
    }
    get alphaTest() {
        return this._alphaTest;
    }
    set alphaTest(t) {
        (this._alphaTest > 0 != t > 0 && this.version++, (this._alphaTest = t));
    }
    onBeforeRender() { }
    onBeforeCompile() { }
    customProgramCacheKey() {
        return this.onBeforeCompile.toString();
    }
    setValues(t) {
        if (t !== void 0)
            for (let e in t) {
                let i = t[e];
                if (i === void 0) {
                    console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
                    continue;
                }
                let n = this[e];
                if (n === void 0) {
                    console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
                    continue;
                }
                n && n.isColor
                    ? n.set(i)
                    : n && n.isVector3 && i && i.isVector3
                        ? n.copy(i)
                        : (this[e] = i);
            }
    }
    toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        e && (t = { textures: {}, images: {} });
        let i = {
            metadata: {
                version: 4.7,
                type: "Material",
                generator: "Material.toJSON",
            },
        };
        ((i.uuid = this.uuid),
            (i.type = this.type),
            this.name !== "" && (i.name = this.name),
            this.color && this.color.isColor && (i.color = this.color.getHex()),
            this.roughness !== void 0 && (i.roughness = this.roughness),
            this.metalness !== void 0 && (i.metalness = this.metalness),
            this.sheen !== void 0 && (i.sheen = this.sheen),
            this.sheenColor &&
                this.sheenColor.isColor &&
                (i.sheenColor = this.sheenColor.getHex()),
            this.sheenRoughness !== void 0 &&
                (i.sheenRoughness = this.sheenRoughness),
            this.emissive &&
                this.emissive.isColor &&
                (i.emissive = this.emissive.getHex()),
            this.emissiveIntensity !== void 0 &&
                this.emissiveIntensity !== 1 &&
                (i.emissiveIntensity = this.emissiveIntensity),
            this.specular &&
                this.specular.isColor &&
                (i.specular = this.specular.getHex()),
            this.specularIntensity !== void 0 &&
                (i.specularIntensity = this.specularIntensity),
            this.specularColor &&
                this.specularColor.isColor &&
                (i.specularColor = this.specularColor.getHex()),
            this.shininess !== void 0 && (i.shininess = this.shininess),
            this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat),
            this.clearcoatRoughness !== void 0 &&
                (i.clearcoatRoughness = this.clearcoatRoughness),
            this.clearcoatMap &&
                this.clearcoatMap.isTexture &&
                (i.clearcoatMap = this.clearcoatMap.toJSON(t).uuid),
            this.clearcoatRoughnessMap &&
                this.clearcoatRoughnessMap.isTexture &&
                (i.clearcoatRoughnessMap =
                    this.clearcoatRoughnessMap.toJSON(t).uuid),
            this.clearcoatNormalMap &&
                this.clearcoatNormalMap.isTexture &&
                ((i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid),
                    (i.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
            this.sheenColorMap &&
                this.sheenColorMap.isTexture &&
                (i.sheenColorMap = this.sheenColorMap.toJSON(t).uuid),
            this.sheenRoughnessMap &&
                this.sheenRoughnessMap.isTexture &&
                (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid),
            this.dispersion !== void 0 && (i.dispersion = this.dispersion),
            this.iridescence !== void 0 && (i.iridescence = this.iridescence),
            this.iridescenceIOR !== void 0 &&
                (i.iridescenceIOR = this.iridescenceIOR),
            this.iridescenceThicknessRange !== void 0 &&
                (i.iridescenceThicknessRange = this.iridescenceThicknessRange),
            this.iridescenceMap &&
                this.iridescenceMap.isTexture &&
                (i.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
            this.iridescenceThicknessMap &&
                this.iridescenceThicknessMap.isTexture &&
                (i.iridescenceThicknessMap =
                    this.iridescenceThicknessMap.toJSON(t).uuid),
            this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy),
            this.anisotropyRotation !== void 0 &&
                (i.anisotropyRotation = this.anisotropyRotation),
            this.anisotropyMap &&
                this.anisotropyMap.isTexture &&
                (i.anisotropyMap = this.anisotropyMap.toJSON(t).uuid),
            this.map && this.map.isTexture && (i.map = this.map.toJSON(t).uuid),
            this.matcap &&
                this.matcap.isTexture &&
                (i.matcap = this.matcap.toJSON(t).uuid),
            this.alphaMap &&
                this.alphaMap.isTexture &&
                (i.alphaMap = this.alphaMap.toJSON(t).uuid),
            this.lightMap &&
                this.lightMap.isTexture &&
                ((i.lightMap = this.lightMap.toJSON(t).uuid),
                    (i.lightMapIntensity = this.lightMapIntensity)),
            this.aoMap &&
                this.aoMap.isTexture &&
                ((i.aoMap = this.aoMap.toJSON(t).uuid),
                    (i.aoMapIntensity = this.aoMapIntensity)),
            this.bumpMap &&
                this.bumpMap.isTexture &&
                ((i.bumpMap = this.bumpMap.toJSON(t).uuid),
                    (i.bumpScale = this.bumpScale)),
            this.normalMap &&
                this.normalMap.isTexture &&
                ((i.normalMap = this.normalMap.toJSON(t).uuid),
                    (i.normalMapType = this.normalMapType),
                    (i.normalScale = this.normalScale.toArray())),
            this.displacementMap &&
                this.displacementMap.isTexture &&
                ((i.displacementMap = this.displacementMap.toJSON(t).uuid),
                    (i.displacementScale = this.displacementScale),
                    (i.displacementBias = this.displacementBias)),
            this.roughnessMap &&
                this.roughnessMap.isTexture &&
                (i.roughnessMap = this.roughnessMap.toJSON(t).uuid),
            this.metalnessMap &&
                this.metalnessMap.isTexture &&
                (i.metalnessMap = this.metalnessMap.toJSON(t).uuid),
            this.emissiveMap &&
                this.emissiveMap.isTexture &&
                (i.emissiveMap = this.emissiveMap.toJSON(t).uuid),
            this.specularMap &&
                this.specularMap.isTexture &&
                (i.specularMap = this.specularMap.toJSON(t).uuid),
            this.specularIntensityMap &&
                this.specularIntensityMap.isTexture &&
                (i.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
            this.specularColorMap &&
                this.specularColorMap.isTexture &&
                (i.specularColorMap = this.specularColorMap.toJSON(t).uuid),
            this.envMap &&
                this.envMap.isTexture &&
                ((i.envMap = this.envMap.toJSON(t).uuid),
                    this.combine !== void 0 && (i.combine = this.combine)),
            this.envMapRotation !== void 0 &&
                (i.envMapRotation = this.envMapRotation.toArray()),
            this.envMapIntensity !== void 0 &&
                (i.envMapIntensity = this.envMapIntensity),
            this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity),
            this.refractionRatio !== void 0 &&
                (i.refractionRatio = this.refractionRatio),
            this.gradientMap &&
                this.gradientMap.isTexture &&
                (i.gradientMap = this.gradientMap.toJSON(t).uuid),
            this.transmission !== void 0 && (i.transmission = this.transmission),
            this.transmissionMap &&
                this.transmissionMap.isTexture &&
                (i.transmissionMap = this.transmissionMap.toJSON(t).uuid),
            this.thickness !== void 0 && (i.thickness = this.thickness),
            this.thicknessMap &&
                this.thicknessMap.isTexture &&
                (i.thicknessMap = this.thicknessMap.toJSON(t).uuid),
            this.attenuationDistance !== void 0 &&
                this.attenuationDistance !== 1 / 0 &&
                (i.attenuationDistance = this.attenuationDistance),
            this.attenuationColor !== void 0 &&
                (i.attenuationColor = this.attenuationColor.getHex()),
            this.size !== void 0 && (i.size = this.size),
            this.shadowSide !== null && (i.shadowSide = this.shadowSide),
            this.sizeAttenuation !== void 0 &&
                (i.sizeAttenuation = this.sizeAttenuation),
            this.blending !== Xo && (i.blending = this.blending),
            this.side !== __ctx.ps && (i.side = this.side),
            this.vertexColors === !0 && (i.vertexColors = !0),
            this.opacity < 1 && (i.opacity = this.opacity),
            this.transparent === !0 && (i.transparent = !0),
            this.blendSrc !== Zh && (i.blendSrc = this.blendSrc),
            this.blendDst !== __ctx.vo && (i.blendDst = this.blendDst),
            this.blendEquation !== __ctx.nr && (i.blendEquation = this.blendEquation),
            this.blendSrcAlpha !== null && (i.blendSrcAlpha = this.blendSrcAlpha),
            this.blendDstAlpha !== null && (i.blendDstAlpha = this.blendDstAlpha),
            this.blendEquationAlpha !== null &&
                (i.blendEquationAlpha = this.blendEquationAlpha),
            this.blendColor &&
                this.blendColor.isColor &&
                (i.blendColor = this.blendColor.getHex()),
            this.blendAlpha !== 0 && (i.blendAlpha = this.blendAlpha),
            this.depthFunc !== jo && (i.depthFunc = this.depthFunc),
            this.depthTest === !1 && (i.depthTest = this.depthTest),
            this.depthWrite === !1 && (i.depthWrite = this.depthWrite),
            this.colorWrite === !1 && (i.colorWrite = this.colorWrite),
            this.stencilWriteMask !== 255 &&
                (i.stencilWriteMask = this.stencilWriteMask),
            this.stencilFunc !== _p && (i.stencilFunc = this.stencilFunc),
            this.stencilRef !== 0 && (i.stencilRef = this.stencilRef),
            this.stencilFuncMask !== 255 &&
                (i.stencilFuncMask = this.stencilFuncMask),
            this.stencilFail !== Go && (i.stencilFail = this.stencilFail),
            this.stencilZFail !== Go && (i.stencilZFail = this.stencilZFail),
            this.stencilZPass !== Go && (i.stencilZPass = this.stencilZPass),
            this.stencilWrite === !0 && (i.stencilWrite = this.stencilWrite),
            this.rotation !== void 0 &&
                this.rotation !== 0 &&
                (i.rotation = this.rotation),
            this.polygonOffset === !0 && (i.polygonOffset = !0),
            this.polygonOffsetFactor !== 0 &&
                (i.polygonOffsetFactor = this.polygonOffsetFactor),
            this.polygonOffsetUnits !== 0 &&
                (i.polygonOffsetUnits = this.polygonOffsetUnits),
            this.linewidth !== void 0 &&
                this.linewidth !== 1 &&
                (i.linewidth = this.linewidth),
            this.dashSize !== void 0 && (i.dashSize = this.dashSize),
            this.gapSize !== void 0 && (i.gapSize = this.gapSize),
            this.scale !== void 0 && (i.scale = this.scale),
            this.dithering === !0 && (i.dithering = !0),
            this.alphaTest > 0 && (i.alphaTest = this.alphaTest),
            this.alphaHash === !0 && (i.alphaHash = !0),
            this.alphaToCoverage === !0 && (i.alphaToCoverage = !0),
            this.premultipliedAlpha === !0 && (i.premultipliedAlpha = !0),
            this.forceSinglePass === !0 && (i.forceSinglePass = !0),
            this.wireframe === !0 && (i.wireframe = !0),
            this.wireframeLinewidth > 1 &&
                (i.wireframeLinewidth = this.wireframeLinewidth),
            this.wireframeLinecap !== "round" &&
                (i.wireframeLinecap = this.wireframeLinecap),
            this.wireframeLinejoin !== "round" &&
                (i.wireframeLinejoin = this.wireframeLinejoin),
            this.flatShading === !0 && (i.flatShading = !0),
            this.visible === !1 && (i.visible = !1),
            this.toneMapped === !1 && (i.toneMapped = !1),
            this.fog === !1 && (i.fog = !1),
            Object.keys(this.userData).length > 0 &&
                (i.userData = this.userData));
        function n(r) {
            let o = [];
            for (let a in r) {
                let l = r[a];
                (delete l.metadata, o.push(l));
            }
            return o;
        }
        if (e) {
            let r = n(t.textures), o = n(t.images);
            (r.length > 0 && (i.textures = r), o.length > 0 && (i.images = o));
        }
        return i;
    }
    clone() {
        return new this.constructor().copy(this);
    }
    copy(t) {
        ((this.name = t.name),
            (this.blending = t.blending),
            (this.side = t.side),
            (this.vertexColors = t.vertexColors),
            (this.opacity = t.opacity),
            (this.transparent = t.transparent),
            (this.blendSrc = t.blendSrc),
            (this.blendDst = t.blendDst),
            (this.blendEquation = t.blendEquation),
            (this.blendSrcAlpha = t.blendSrcAlpha),
            (this.blendDstAlpha = t.blendDstAlpha),
            (this.blendEquationAlpha = t.blendEquationAlpha),
            this.blendColor.copy(t.blendColor),
            (this.blendAlpha = t.blendAlpha),
            (this.depthFunc = t.depthFunc),
            (this.depthTest = t.depthTest),
            (this.depthWrite = t.depthWrite),
            (this.stencilWriteMask = t.stencilWriteMask),
            (this.stencilFunc = t.stencilFunc),
            (this.stencilRef = t.stencilRef),
            (this.stencilFuncMask = t.stencilFuncMask),
            (this.stencilFail = t.stencilFail),
            (this.stencilZFail = t.stencilZFail),
            (this.stencilZPass = t.stencilZPass),
            (this.stencilWrite = t.stencilWrite));
        let e = t.clippingPlanes, i = null;
        if (e !== null) {
            let n = e.length;
            i = new Array(n);
            for (let r = 0; r !== n; ++r)
                i[r] = e[r].clone();
        }
        return ((this.clippingPlanes = i),
            (this.clipIntersection = t.clipIntersection),
            (this.clipShadows = t.clipShadows),
            (this.shadowSide = t.shadowSide),
            (this.colorWrite = t.colorWrite),
            (this.precision = t.precision),
            (this.polygonOffset = t.polygonOffset),
            (this.polygonOffsetFactor = t.polygonOffsetFactor),
            (this.polygonOffsetUnits = t.polygonOffsetUnits),
            (this.dithering = t.dithering),
            (this.alphaTest = t.alphaTest),
            (this.alphaHash = t.alphaHash),
            (this.alphaToCoverage = t.alphaToCoverage),
            (this.premultipliedAlpha = t.premultipliedAlpha),
            (this.forceSinglePass = t.forceSinglePass),
            (this.visible = t.visible),
            (this.toneMapped = t.toneMapped),
            (this.userData = JSON.parse(JSON.stringify(t.userData))),
            this);
    }
    dispose() {
        this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(t) {
        t === !0 && this.version++;
    }
};
__ctx.Kn = class extends __ctx.ns {
    constructor(t) {
        (super(),
            (this.isMeshBasicMaterial = !0),
            (this.type = "MeshBasicMaterial"),
            (this.color = new __ctx.Ae(16777215)),
            (this.map = null),
            (this.lightMap = null),
            (this.lightMapIntensity = 1),
            (this.aoMap = null),
            (this.aoMapIntensity = 1),
            (this.specularMap = null),
            (this.alphaMap = null),
            (this.envMap = null),
            (this.envMapRotation = new __ctx.In()),
            (this.combine = Pp),
            (this.reflectivity = 1),
            (this.refractionRatio = 0.98),
            (this.wireframe = !1),
            (this.wireframeLinewidth = 1),
            (this.wireframeLinecap = "round"),
            (this.wireframeLinejoin = "round"),
            (this.fog = !0),
            this.setValues(t));
    }
    copy(t) {
        return (super.copy(t),
            this.color.copy(t.color),
            (this.map = t.map),
            (this.lightMap = t.lightMap),
            (this.lightMapIntensity = t.lightMapIntensity),
            (this.aoMap = t.aoMap),
            (this.aoMapIntensity = t.aoMapIntensity),
            (this.specularMap = t.specularMap),
            (this.alphaMap = t.alphaMap),
            (this.envMap = t.envMap),
            this.envMapRotation.copy(t.envMapRotation),
            (this.combine = t.combine),
            (this.reflectivity = t.reflectivity),
            (this.refractionRatio = t.refractionRatio),
            (this.wireframe = t.wireframe),
            (this.wireframeLinewidth = t.wireframeLinewidth),
            (this.wireframeLinecap = t.wireframeLinecap),
            (this.wireframeLinejoin = t.wireframeLinejoin),
            (this.fog = t.fog),
            this);
    }
};
var Or = nw();
function nw() {
    let s = new ArrayBuffer(4), t = new Float32Array(s), e = new Uint32Array(s), i = new Uint32Array(512), n = new Uint32Array(512);
    for (let l = 0; l < 256; ++l) {
        let h = l - 127;
        h < -27
            ? ((i[l] = 0), (i[l | 256] = 32768), (n[l] = 24), (n[l | 256] = 24))
            : h < -14
                ? ((i[l] = 1024 >> (-h - 14)),
                    (i[l | 256] = (1024 >> (-h - 14)) | 32768),
                    (n[l] = -h - 1),
                    (n[l | 256] = -h - 1))
                : h <= 15
                    ? ((i[l] = (h + 15) << 10),
                        (i[l | 256] = ((h + 15) << 10) | 32768),
                        (n[l] = 13),
                        (n[l | 256] = 13))
                    : h < 128
                        ? ((i[l] = 31744),
                            (i[l | 256] = 64512),
                            (n[l] = 24),
                            (n[l | 256] = 24))
                        : ((i[l] = 31744),
                            (i[l | 256] = 64512),
                            (n[l] = 13),
                            (n[l | 256] = 13));
    }
    let r = new Uint32Array(2048), o = new Uint32Array(64), a = new Uint32Array(64);
    for (let l = 1; l < 1024; ++l) {
        let h = l << 13, c = 0;
        for (; (h & 8388608) === 0;)
            ((h <<= 1), (c -= 8388608));
        ((h &= -8388609), (c += 947912704), (r[l] = h | c));
    }
    for (let l = 1024; l < 2048; ++l)
        r[l] = 939524096 + ((l - 1024) << 13);
    for (let l = 1; l < 31; ++l)
        o[l] = l << 23;
    ((o[31] = 1199570944), (o[32] = 2147483648));
    for (let l = 33; l < 63; ++l)
        o[l] = 2147483648 + ((l - 32) << 23);
    o[63] = 3347054592;
    for (let l = 1; l < 64; ++l)
        l !== 32 && (a[l] = 1024);
    return {
        floatView: t,
        uint32View: e,
        baseTable: i,
        shiftTable: n,
        mantissaTable: r,
        exponentTable: o,
        offsetTable: a,
    };
}
function sw(s) {
    (Math.abs(s) > 65504 &&
        console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),
        (s = oi(s, -65504, 65504)),
        (Or.floatView[0] = s));
    let t = Or.uint32View[0], e = (t >> 23) & 511;
    return Or.baseTable[e] + ((t & 8388607) >> Or.shiftTable[e]);
}
function rw(s) {
    let t = s >> 10;
    return ((Or.uint32View[0] =
        Or.mantissaTable[Or.offsetTable[t] + (s & 1023)] + Or.exponentTable[t]),
        Or.floatView[0]);
}
__ctx.Hr = class {
    static toHalfFloat(t) {
        return sw(t);
    }
    static fromHalfFloat(t) {
        return rw(t);
    }
};
var cn = new __ctx._t(), zh = new __ctx.je(), ow = 0;
__ctx.qe = class {
    constructor(t, e, i = !1) {
        if (Array.isArray(t))
            throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
        ((this.isBufferAttribute = !0),
            Object.defineProperty(this, "id", { value: ow++ }),
            (this.name = ""),
            (this.array = t),
            (this.itemSize = e),
            (this.count = t !== void 0 ? t.length / e : 0),
            (this.normalized = i),
            (this.usage = Jh),
            (this.updateRanges = []),
            (this.gpuType = __ctx._n),
            (this.version = 0));
    }
    onUploadCallback() { }
    set needsUpdate(t) {
        t === !0 && this.version++;
    }
    setUsage(t) {
        return ((this.usage = t), this);
    }
    addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
        this.updateRanges.length = 0;
    }
    copy(t) {
        return ((this.name = t.name),
            (this.array = new t.array.constructor(t.array)),
            (this.itemSize = t.itemSize),
            (this.count = t.count),
            (this.normalized = t.normalized),
            (this.usage = t.usage),
            (this.gpuType = t.gpuType),
            this);
    }
    copyAt(t, e, i) {
        ((t *= this.itemSize), (i *= e.itemSize));
        for (let n = 0, r = this.itemSize; n < r; n++)
            this.array[t + n] = e.array[i + n];
        return this;
    }
    copyArray(t) {
        return (this.array.set(t), this);
    }
    applyMatrix3(t) {
        if (this.itemSize === 2)
            for (let e = 0, i = this.count; e < i; e++)
                (zh.fromBufferAttribute(this, e),
                    zh.applyMatrix3(t),
                    this.setXY(e, zh.x, zh.y));
        else if (this.itemSize === 3)
            for (let e = 0, i = this.count; e < i; e++)
                (cn.fromBufferAttribute(this, e),
                    cn.applyMatrix3(t),
                    this.setXYZ(e, cn.x, cn.y, cn.z));
        return this;
    }
    applyMatrix4(t) {
        for (let e = 0, i = this.count; e < i; e++)
            (cn.fromBufferAttribute(this, e),
                cn.applyMatrix4(t),
                this.setXYZ(e, cn.x, cn.y, cn.z));
        return this;
    }
    applyNormalMatrix(t) {
        for (let e = 0, i = this.count; e < i; e++)
            (cn.fromBufferAttribute(this, e),
                cn.applyNormalMatrix(t),
                this.setXYZ(e, cn.x, cn.y, cn.z));
        return this;
    }
    transformDirection(t) {
        for (let e = 0, i = this.count; e < i; e++)
            (cn.fromBufferAttribute(this, e),
                cn.transformDirection(t),
                this.setXYZ(e, cn.x, cn.y, cn.z));
        return this;
    }
    set(t, e = 0) {
        return (this.array.set(t, e), this);
    }
    getComponent(t, e) {
        let i = this.array[t * this.itemSize + e];
        return (this.normalized && (i = Hs(i, this.array)), i);
    }
    setComponent(t, e, i) {
        return (this.normalized && (i = Ai(i, this.array)),
            (this.array[t * this.itemSize + e] = i),
            this);
    }
    getX(t) {
        let e = this.array[t * this.itemSize];
        return (this.normalized && (e = Hs(e, this.array)), e);
    }
    setX(t, e) {
        return (this.normalized && (e = Ai(e, this.array)),
            (this.array[t * this.itemSize] = e),
            this);
    }
    getY(t) {
        let e = this.array[t * this.itemSize + 1];
        return (this.normalized && (e = Hs(e, this.array)), e);
    }
    setY(t, e) {
        return (this.normalized && (e = Ai(e, this.array)),
            (this.array[t * this.itemSize + 1] = e),
            this);
    }
    getZ(t) {
        let e = this.array[t * this.itemSize + 2];
        return (this.normalized && (e = Hs(e, this.array)), e);
    }
    setZ(t, e) {
        return (this.normalized && (e = Ai(e, this.array)),
            (this.array[t * this.itemSize + 2] = e),
            this);
    }
    getW(t) {
        let e = this.array[t * this.itemSize + 3];
        return (this.normalized && (e = Hs(e, this.array)), e);
    }
    setW(t, e) {
        return (this.normalized && (e = Ai(e, this.array)),
            (this.array[t * this.itemSize + 3] = e),
            this);
    }
    setXY(t, e, i) {
        return ((t *= this.itemSize),
            this.normalized && ((e = Ai(e, this.array)), (i = Ai(i, this.array))),
            (this.array[t + 0] = e),
            (this.array[t + 1] = i),
            this);
    }
    setXYZ(t, e, i, n) {
        return ((t *= this.itemSize),
            this.normalized &&
                ((e = Ai(e, this.array)),
                    (i = Ai(i, this.array)),
                    (n = Ai(n, this.array))),
            (this.array[t + 0] = e),
            (this.array[t + 1] = i),
            (this.array[t + 2] = n),
            this);
    }
    setXYZW(t, e, i, n, r) {
        return ((t *= this.itemSize),
            this.normalized &&
                ((e = Ai(e, this.array)),
                    (i = Ai(i, this.array)),
                    (n = Ai(n, this.array)),
                    (r = Ai(r, this.array))),
            (this.array[t + 0] = e),
            (this.array[t + 1] = i),
            (this.array[t + 2] = n),
            (this.array[t + 3] = r),
            this);
    }
    onUpload(t) {
        return ((this.onUploadCallback = t), this);
    }
    clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
        let t = {
            itemSize: this.itemSize,
            type: this.array.constructor.name,
            array: Array.from(this.array),
            normalized: this.normalized,
        };
        return (this.name !== "" && (t.name = this.name),
            this.usage !== Jh && (t.usage = this.usage),
            t);
    }
};
var uc = class extends __ctx.qe {
    constructor(t, e, i) {
        super(new Uint16Array(t), e, i);
    }
};
var dc = class extends __ctx.qe {
    constructor(t, e, i) {
        super(new Uint32Array(t), e, i);
    }
};
var mn = class extends __ctx.qe {
    constructor(t, e, i) {
        super(new Float32Array(t), e, i);
    }
}, aw = 0, Es = new __ctx.Pe(), fp = new __ctx.Vi(), Da = new __ctx._t(), ds = new __ctx.wn(), ic = new __ctx.wn(), bn = new __ctx._t();
__ctx.Ci = class s extends Br {
    constructor() {
        (super(),
            (this.isBufferGeometry = !0),
            Object.defineProperty(this, "id", { value: aw++ }),
            (this.uuid = Ws()),
            (this.name = ""),
            (this.type = "BufferGeometry"),
            (this.index = null),
            (this.indirect = null),
            (this.attributes = {}),
            (this.morphAttributes = {}),
            (this.morphTargetsRelative = !1),
            (this.groups = []),
            (this.boundingBox = null),
            (this.boundingSphere = null),
            (this.drawRange = { start: 0, count: 1 / 0 }),
            (this.userData = {}));
    }
    getIndex() {
        return this.index;
    }
    setIndex(t) {
        return (Array.isArray(t)
            ? (this.index = new (jp(t) ? dc : uc)(t, 1))
            : (this.index = t),
            this);
    }
    setIndirect(t) {
        return ((this.indirect = t), this);
    }
    getIndirect() {
        return this.indirect;
    }
    getAttribute(t) {
        return this.attributes[t];
    }
    setAttribute(t, e) {
        return ((this.attributes[t] = e), this);
    }
    deleteAttribute(t) {
        return (delete this.attributes[t], this);
    }
    hasAttribute(t) {
        return this.attributes[t] !== void 0;
    }
    addGroup(t, e, i = 0) {
        this.groups.push({ start: t, count: e, materialIndex: i });
    }
    clearGroups() {
        this.groups = [];
    }
    setDrawRange(t, e) {
        ((this.drawRange.start = t), (this.drawRange.count = e));
    }
    applyMatrix4(t) {
        let e = this.attributes.position;
        e !== void 0 && (e.applyMatrix4(t), (e.needsUpdate = !0));
        let i = this.attributes.normal;
        if (i !== void 0) {
            let r = new __ctx.Ze().getNormalMatrix(t);
            (i.applyNormalMatrix(r), (i.needsUpdate = !0));
        }
        let n = this.attributes.tangent;
        return (n !== void 0 && (n.transformDirection(t), (n.needsUpdate = !0)),
            this.boundingBox !== null && this.computeBoundingBox(),
            this.boundingSphere !== null && this.computeBoundingSphere(),
            this);
    }
    applyQuaternion(t) {
        return (Es.makeRotationFromQuaternion(t), this.applyMatrix4(Es), this);
    }
    rotateX(t) {
        return (Es.makeRotationX(t), this.applyMatrix4(Es), this);
    }
    rotateY(t) {
        return (Es.makeRotationY(t), this.applyMatrix4(Es), this);
    }
    rotateZ(t) {
        return (Es.makeRotationZ(t), this.applyMatrix4(Es), this);
    }
    translate(t, e, i) {
        return (Es.makeTranslation(t, e, i), this.applyMatrix4(Es), this);
    }
    scale(t, e, i) {
        return (Es.makeScale(t, e, i), this.applyMatrix4(Es), this);
    }
    lookAt(t) {
        return (fp.lookAt(t),
            fp.updateMatrix(),
            this.applyMatrix4(fp.matrix),
            this);
    }
    center() {
        return (this.computeBoundingBox(),
            this.boundingBox.getCenter(Da).negate(),
            this.translate(Da.x, Da.y, Da.z),
            this);
    }
    setFromPoints(t) {
        let e = this.getAttribute("position");
        if (e === void 0) {
            let i = [];
            for (let n = 0, r = t.length; n < r; n++) {
                let o = t[n];
                i.push(o.x, o.y, o.z || 0);
            }
            this.setAttribute("position", new mn(i, 3));
        }
        else {
            let i = Math.min(t.length, e.count);
            for (let n = 0; n < i; n++) {
                let r = t[n];
                e.setXYZ(n, r.x, r.y, r.z || 0);
            }
            (t.length > e.count &&
                console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
                (e.needsUpdate = !0));
        }
        return this;
    }
    computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new __ctx.wn());
        let t = this.attributes.position, e = this.morphAttributes.position;
        if (t && t.isGLBufferAttribute) {
            (console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this),
                this.boundingBox.set(new __ctx._t(-1 / 0, -1 / 0, -1 / 0), new __ctx._t(1 / 0, 1 / 0, 1 / 0)));
            return;
        }
        if (t !== void 0) {
            if ((this.boundingBox.setFromBufferAttribute(t), e))
                for (let i = 0, n = e.length; i < n; i++) {
                    let r = e[i];
                    (ds.setFromBufferAttribute(r),
                        this.morphTargetsRelative
                            ? (bn.addVectors(this.boundingBox.min, ds.min),
                                this.boundingBox.expandByPoint(bn),
                                bn.addVectors(this.boundingBox.max, ds.max),
                                this.boundingBox.expandByPoint(bn))
                            : (this.boundingBox.expandByPoint(ds.min),
                                this.boundingBox.expandByPoint(ds.max)));
                }
        }
        else
            this.boundingBox.makeEmpty();
        (isNaN(this.boundingBox.min.x) ||
            isNaN(this.boundingBox.min.y) ||
            isNaN(this.boundingBox.min.z)) &&
            console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new __ctx.Un());
        let t = this.attributes.position, e = this.morphAttributes.position;
        if (t && t.isGLBufferAttribute) {
            (console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this),
                this.boundingSphere.set(new __ctx._t(), 1 / 0));
            return;
        }
        if (t) {
            let i = this.boundingSphere.center;
            if ((ds.setFromBufferAttribute(t), e))
                for (let r = 0, o = e.length; r < o; r++) {
                    let a = e[r];
                    (ic.setFromBufferAttribute(a),
                        this.morphTargetsRelative
                            ? (bn.addVectors(ds.min, ic.min),
                                ds.expandByPoint(bn),
                                bn.addVectors(ds.max, ic.max),
                                ds.expandByPoint(bn))
                            : (ds.expandByPoint(ic.min), ds.expandByPoint(ic.max)));
                }
            ds.getCenter(i);
            let n = 0;
            for (let r = 0, o = t.count; r < o; r++)
                (bn.fromBufferAttribute(t, r),
                    (n = Math.max(n, i.distanceToSquared(bn))));
            if (e)
                for (let r = 0, o = e.length; r < o; r++) {
                    let a = e[r], l = this.morphTargetsRelative;
                    for (let h = 0, c = a.count; h < c; h++)
                        (bn.fromBufferAttribute(a, h),
                            l && (Da.fromBufferAttribute(t, h), bn.add(Da)),
                            (n = Math.max(n, i.distanceToSquared(bn))));
                }
            ((this.boundingSphere.radius = Math.sqrt(n)),
                isNaN(this.boundingSphere.radius) &&
                    console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this));
        }
    }
    computeTangents() {
        let t = this.index, e = this.attributes;
        if (t === null ||
            e.position === void 0 ||
            e.normal === void 0 ||
            e.uv === void 0) {
            console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
            return;
        }
        let i = e.position, n = e.normal, r = e.uv;
        this.hasAttribute("tangent") === !1 &&
            this.setAttribute("tangent", new __ctx.qe(new Float32Array(4 * i.count), 4));
        let o = this.getAttribute("tangent"), a = [], l = [];
        for (let _ = 0; _ < i.count; _++)
            ((a[_] = new __ctx._t()), (l[_] = new __ctx._t()));
        let h = new __ctx._t(), c = new __ctx._t(), f = new __ctx._t(), u = new __ctx.je(), p = new __ctx.je(), g = new __ctx.je(), m = new __ctx._t(), d = new __ctx._t();
        function v(_, T, E) {
            (h.fromBufferAttribute(i, _),
                c.fromBufferAttribute(i, T),
                f.fromBufferAttribute(i, E),
                u.fromBufferAttribute(r, _),
                p.fromBufferAttribute(r, T),
                g.fromBufferAttribute(r, E),
                c.sub(h),
                f.sub(h),
                p.sub(u),
                g.sub(u));
            let k = 1 / (p.x * g.y - g.x * p.y);
            isFinite(k) &&
                (m
                    .copy(c)
                    .multiplyScalar(g.y)
                    .addScaledVector(f, -p.y)
                    .multiplyScalar(k),
                    d
                        .copy(f)
                        .multiplyScalar(p.x)
                        .addScaledVector(c, -g.x)
                        .multiplyScalar(k),
                    a[_].add(m),
                    a[T].add(m),
                    a[E].add(m),
                    l[_].add(d),
                    l[T].add(d),
                    l[E].add(d));
        }
        let x = this.groups;
        x.length === 0 && (x = [{ start: 0, count: t.count }]);
        for (let _ = 0, T = x.length; _ < T; ++_) {
            let E = x[_], k = E.start, z = E.count;
            for (let D = k, R = k + z; D < R; D += 3)
                v(t.getX(D + 0), t.getX(D + 1), t.getX(D + 2));
        }
        let b = new __ctx._t(), y = new __ctx._t(), w = new __ctx._t(), S = new __ctx._t();
        function M(_) {
            (w.fromBufferAttribute(n, _), S.copy(w));
            let T = a[_];
            (b.copy(T),
                b.sub(w.multiplyScalar(w.dot(T))).normalize(),
                y.crossVectors(S, T));
            let k = y.dot(l[_]) < 0 ? -1 : 1;
            o.setXYZW(_, b.x, b.y, b.z, k);
        }
        for (let _ = 0, T = x.length; _ < T; ++_) {
            let E = x[_], k = E.start, z = E.count;
            for (let D = k, R = k + z; D < R; D += 3)
                (M(t.getX(D + 0)), M(t.getX(D + 1)), M(t.getX(D + 2)));
        }
    }
    computeVertexNormals() {
        let t = this.index, e = this.getAttribute("position");
        if (e !== void 0) {
            let i = this.getAttribute("normal");
            if (i === void 0)
                ((i = new __ctx.qe(new Float32Array(e.count * 3), 3)),
                    this.setAttribute("normal", i));
            else
                for (let u = 0, p = i.count; u < p; u++)
                    i.setXYZ(u, 0, 0, 0);
            let n = new __ctx._t(), r = new __ctx._t(), o = new __ctx._t(), a = new __ctx._t(), l = new __ctx._t(), h = new __ctx._t(), c = new __ctx._t(), f = new __ctx._t();
            if (t)
                for (let u = 0, p = t.count; u < p; u += 3) {
                    let g = t.getX(u + 0), m = t.getX(u + 1), d = t.getX(u + 2);
                    (n.fromBufferAttribute(e, g),
                        r.fromBufferAttribute(e, m),
                        o.fromBufferAttribute(e, d),
                        c.subVectors(o, r),
                        f.subVectors(n, r),
                        c.cross(f),
                        a.fromBufferAttribute(i, g),
                        l.fromBufferAttribute(i, m),
                        h.fromBufferAttribute(i, d),
                        a.add(c),
                        l.add(c),
                        h.add(c),
                        i.setXYZ(g, a.x, a.y, a.z),
                        i.setXYZ(m, l.x, l.y, l.z),
                        i.setXYZ(d, h.x, h.y, h.z));
                }
            else
                for (let u = 0, p = e.count; u < p; u += 3)
                    (n.fromBufferAttribute(e, u + 0),
                        r.fromBufferAttribute(e, u + 1),
                        o.fromBufferAttribute(e, u + 2),
                        c.subVectors(o, r),
                        f.subVectors(n, r),
                        c.cross(f),
                        i.setXYZ(u + 0, c.x, c.y, c.z),
                        i.setXYZ(u + 1, c.x, c.y, c.z),
                        i.setXYZ(u + 2, c.x, c.y, c.z));
            (this.normalizeNormals(), (i.needsUpdate = !0));
        }
    }
    normalizeNormals() {
        let t = this.attributes.normal;
        for (let e = 0, i = t.count; e < i; e++)
            (bn.fromBufferAttribute(t, e),
                bn.normalize(),
                t.setXYZ(e, bn.x, bn.y, bn.z));
    }
    toNonIndexed() {
        function t(a, l) {
            let h = a.array, c = a.itemSize, f = a.normalized, u = new h.constructor(l.length * c), p = 0, g = 0;
            for (let m = 0, d = l.length; m < d; m++) {
                a.isInterleavedBufferAttribute
                    ? (p = l[m] * a.data.stride + a.offset)
                    : (p = l[m] * c);
                for (let v = 0; v < c; v++)
                    u[g++] = h[p++];
            }
            return new __ctx.qe(u, c, f);
        }
        if (this.index === null)
            return (console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),
                this);
        let e = new s(), i = this.index.array, n = this.attributes;
        for (let a in n) {
            let l = n[a], h = t(l, i);
            e.setAttribute(a, h);
        }
        let r = this.morphAttributes;
        for (let a in r) {
            let l = [], h = r[a];
            for (let c = 0, f = h.length; c < f; c++) {
                let u = h[c], p = t(u, i);
                l.push(p);
            }
            e.morphAttributes[a] = l;
        }
        e.morphTargetsRelative = this.morphTargetsRelative;
        let o = this.groups;
        for (let a = 0, l = o.length; a < l; a++) {
            let h = o[a];
            e.addGroup(h.start, h.count, h.materialIndex);
        }
        return e;
    }
    toJSON() {
        let t = {
            metadata: {
                version: 4.7,
                type: "BufferGeometry",
                generator: "BufferGeometry.toJSON",
            },
        };
        if (((t.uuid = this.uuid),
            (t.type = this.type),
            this.name !== "" && (t.name = this.name),
            Object.keys(this.userData).length > 0 && (t.userData = this.userData),
            this.parameters !== void 0)) {
            let l = this.parameters;
            for (let h in l)
                l[h] !== void 0 && (t[h] = l[h]);
            return t;
        }
        t.data = { attributes: {} };
        let e = this.index;
        e !== null &&
            (t.data.index = {
                type: e.array.constructor.name,
                array: Array.prototype.slice.call(e.array),
            });
        let i = this.attributes;
        for (let l in i) {
            let h = i[l];
            t.data.attributes[l] = h.toJSON(t.data);
        }
        let n = {}, r = !1;
        for (let l in this.morphAttributes) {
            let h = this.morphAttributes[l], c = [];
            for (let f = 0, u = h.length; f < u; f++) {
                let p = h[f];
                c.push(p.toJSON(t.data));
            }
            c.length > 0 && ((n[l] = c), (r = !0));
        }
        r &&
            ((t.data.morphAttributes = n),
                (t.data.morphTargetsRelative = this.morphTargetsRelative));
        let o = this.groups;
        o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
        let a = this.boundingSphere;
        return (a !== null && (t.data.boundingSphere = a.toJSON()), t);
    }
    clone() {
        return new this.constructor().copy(this);
    }
    copy(t) {
        ((this.index = null),
            (this.attributes = {}),
            (this.morphAttributes = {}),
            (this.groups = []),
            (this.boundingBox = null),
            (this.boundingSphere = null));
        let e = {};
        this.name = t.name;
        let i = t.index;
        i !== null && this.setIndex(i.clone());
        let n = t.attributes;
        for (let h in n) {
            let c = n[h];
            this.setAttribute(h, c.clone(e));
        }
        let r = t.morphAttributes;
        for (let h in r) {
            let c = [], f = r[h];
            for (let u = 0, p = f.length; u < p; u++)
                c.push(f[u].clone(e));
            this.morphAttributes[h] = c;
        }
        this.morphTargetsRelative = t.morphTargetsRelative;
        let o = t.groups;
        for (let h = 0, c = o.length; h < c; h++) {
            let f = o[h];
            this.addGroup(f.start, f.count, f.materialIndex);
        }
        let a = t.boundingBox;
        a !== null && (this.boundingBox = a.clone());
        let l = t.boundingSphere;
        return (l !== null && (this.boundingSphere = l.clone()),
            (this.drawRange.start = t.drawRange.start),
            (this.drawRange.count = t.drawRange.count),
            (this.userData = t.userData),
            this);
    }
    dispose() {
        this.dispatchEvent({ type: "dispose" });
    }
};
var O1 = new __ctx.Pe(), Wo = new Qo(), Fh = new __ctx.Un(), U1 = new __ctx._t(), Ph = new __ctx._t(), Dh = new __ctx._t(), Nh = new __ctx._t(), up = new __ctx._t(), Oh = new __ctx._t(), B1 = new __ctx._t(), Uh = new __ctx._t();
__ctx.Xe = class extends __ctx.Vi {
    constructor(t = new __ctx.Ci(), e = new __ctx.Kn()) {
        (super(),
            (this.isMesh = !0),
            (this.type = "Mesh"),
            (this.geometry = t),
            (this.material = e),
            (this.morphTargetDictionary = void 0),
            (this.morphTargetInfluences = void 0),
            (this.count = 1),
            this.updateMorphTargets());
    }
    copy(t, e) {
        return (super.copy(t, e),
            t.morphTargetInfluences !== void 0 &&
                (this.morphTargetInfluences = t.morphTargetInfluences.slice()),
            t.morphTargetDictionary !== void 0 &&
                (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)),
            (this.material = Array.isArray(t.material)
                ? t.material.slice()
                : t.material),
            (this.geometry = t.geometry),
            this);
    }
    updateMorphTargets() {
        let e = this.geometry.morphAttributes, i = Object.keys(e);
        if (i.length > 0) {
            let n = e[i[0]];
            if (n !== void 0) {
                ((this.morphTargetInfluences = []),
                    (this.morphTargetDictionary = {}));
                for (let r = 0, o = n.length; r < o; r++) {
                    let a = n[r].name || String(r);
                    (this.morphTargetInfluences.push(0),
                        (this.morphTargetDictionary[a] = r));
                }
            }
        }
    }
    getVertexPosition(t, e) {
        let i = this.geometry, n = i.attributes.position, r = i.morphAttributes.position, o = i.morphTargetsRelative;
        e.fromBufferAttribute(n, t);
        let a = this.morphTargetInfluences;
        if (r && a) {
            Oh.set(0, 0, 0);
            for (let l = 0, h = r.length; l < h; l++) {
                let c = a[l], f = r[l];
                c !== 0 &&
                    (up.fromBufferAttribute(f, t),
                        o ? Oh.addScaledVector(up, c) : Oh.addScaledVector(up.sub(e), c));
            }
            e.add(Oh);
        }
        return e;
    }
    raycast(t, e) {
        let i = this.geometry, n = this.material, r = this.matrixWorld;
        n !== void 0 &&
            (i.boundingSphere === null && i.computeBoundingSphere(),
                Fh.copy(i.boundingSphere),
                Fh.applyMatrix4(r),
                Wo.copy(t.ray).recast(t.near),
                !(Fh.containsPoint(Wo.origin) === !1 &&
                    (Wo.intersectSphere(Fh, U1) === null ||
                        Wo.origin.distanceToSquared(U1) > (t.far - t.near) ** 2)) &&
                    (O1.copy(r).invert(),
                        Wo.copy(t.ray).applyMatrix4(O1),
                        !(i.boundingBox !== null && Wo.intersectsBox(i.boundingBox) === !1) && this._computeIntersections(t, e, Wo)));
    }
    _computeIntersections(t, e, i) {
        let n, r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, h = r.attributes.uv, c = r.attributes.uv1, f = r.attributes.normal, u = r.groups, p = r.drawRange;
        if (a !== null)
            if (Array.isArray(o))
                for (let g = 0, m = u.length; g < m; g++) {
                    let d = u[g], v = o[d.materialIndex], x = Math.max(d.start, p.start), b = Math.min(a.count, Math.min(d.start + d.count, p.start + p.count));
                    for (let y = x, w = b; y < w; y += 3) {
                        let S = a.getX(y), M = a.getX(y + 1), _ = a.getX(y + 2);
                        ((n = Bh(this, v, t, i, h, c, f, S, M, _)),
                            n &&
                                ((n.faceIndex = Math.floor(y / 3)),
                                    (n.face.materialIndex = d.materialIndex),
                                    e.push(n)));
                    }
                }
            else {
                let g = Math.max(0, p.start), m = Math.min(a.count, p.start + p.count);
                for (let d = g, v = m; d < v; d += 3) {
                    let x = a.getX(d), b = a.getX(d + 1), y = a.getX(d + 2);
                    ((n = Bh(this, o, t, i, h, c, f, x, b, y)),
                        n && ((n.faceIndex = Math.floor(d / 3)), e.push(n)));
                }
            }
        else if (l !== void 0)
            if (Array.isArray(o))
                for (let g = 0, m = u.length; g < m; g++) {
                    let d = u[g], v = o[d.materialIndex], x = Math.max(d.start, p.start), b = Math.min(l.count, Math.min(d.start + d.count, p.start + p.count));
                    for (let y = x, w = b; y < w; y += 3) {
                        let S = y, M = y + 1, _ = y + 2;
                        ((n = Bh(this, v, t, i, h, c, f, S, M, _)),
                            n &&
                                ((n.faceIndex = Math.floor(y / 3)),
                                    (n.face.materialIndex = d.materialIndex),
                                    e.push(n)));
                    }
                }
            else {
                let g = Math.max(0, p.start), m = Math.min(l.count, p.start + p.count);
                for (let d = g, v = m; d < v; d += 3) {
                    let x = d, b = d + 1, y = d + 2;
                    ((n = Bh(this, o, t, i, h, c, f, x, b, y)),
                        n && ((n.faceIndex = Math.floor(d / 3)), e.push(n)));
                }
            }
    }
};
function lw(s, t, e, i, n, r, o, a) {
    let l;
    if ((t.side === __ctx.nn
        ? (l = i.intersectTriangle(o, r, n, !0, a))
        : (l = i.intersectTriangle(n, r, o, t.side === __ctx.ps, a)),
        l === null))
        return null;
    (Uh.copy(a), Uh.applyMatrix4(s.matrixWorld));
    let h = e.ray.origin.distanceTo(Uh);
    return h < e.near || h > e.far
        ? null
        : { distance: h, point: Uh.clone(), object: s };
}
function Bh(s, t, e, i, n, r, o, a, l, h) {
    (s.getVertexPosition(a, Ph),
        s.getVertexPosition(l, Dh),
        s.getVertexPosition(h, Nh));
    let c = lw(s, t, e, i, Ph, Dh, Nh, B1);
    if (c) {
        let f = new __ctx._t();
        (go.getBarycoord(B1, Ph, Dh, Nh, f),
            n && (c.uv = go.getInterpolatedAttribute(n, a, l, h, f, new __ctx.je())),
            r && (c.uv1 = go.getInterpolatedAttribute(r, a, l, h, f, new __ctx.je())),
            o &&
                ((c.normal = go.getInterpolatedAttribute(o, a, l, h, f, new __ctx._t())),
                    c.normal.dot(i.direction) > 0 && c.normal.multiplyScalar(-1)));
        let u = { a, b: l, c: h, normal: new __ctx._t(), materialIndex: 0 };
        (go.getNormal(Ph, Dh, Nh, u.normal), (c.face = u), (c.barycoord = f));
    }
    return c;
}
__ctx.Vr = class s extends __ctx.Ci {
    constructor(t = 1, e = 1, i = 1, n = 1, r = 1, o = 1) {
        (super(),
            (this.type = "BoxGeometry"),
            (this.parameters = {
                width: t,
                height: e,
                depth: i,
                widthSegments: n,
                heightSegments: r,
                depthSegments: o,
            }));
        let a = this;
        ((n = Math.floor(n)), (r = Math.floor(r)), (o = Math.floor(o)));
        let l = [], h = [], c = [], f = [], u = 0, p = 0;
        (g("z", "y", "x", -1, -1, i, e, t, o, r, 0),
            g("z", "y", "x", 1, -1, i, e, -t, o, r, 1),
            g("x", "z", "y", 1, 1, t, i, e, n, o, 2),
            g("x", "z", "y", 1, -1, t, i, -e, n, o, 3),
            g("x", "y", "z", 1, -1, t, e, i, n, r, 4),
            g("x", "y", "z", -1, -1, t, e, -i, n, r, 5),
            this.setIndex(l),
            this.setAttribute("position", new mn(h, 3)),
            this.setAttribute("normal", new mn(c, 3)),
            this.setAttribute("uv", new mn(f, 2)));
        function g(m, d, v, x, b, y, w, S, M, _, T) {
            let E = y / M, k = w / _, z = y / 2, D = w / 2, R = S / 2, I = M + 1, C = _ + 1, A = 0, L = 0, O = new __ctx._t();
            for (let N = 0; N < C; N++) {
                let H = N * k - D;
                for (let q = 0; q < I; q++) {
                    let K = q * E - z;
                    ((O[m] = K * x),
                        (O[d] = H * b),
                        (O[v] = R),
                        h.push(O.x, O.y, O.z),
                        (O[m] = 0),
                        (O[d] = 0),
                        (O[v] = S > 0 ? 1 : -1),
                        c.push(O.x, O.y, O.z),
                        f.push(q / M),
                        f.push(1 - N / _),
                        (A += 1));
                }
            }
            for (let N = 0; N < _; N++)
                for (let H = 0; H < M; H++) {
                    let q = u + H + I * N, K = u + H + I * (N + 1), W = u + (H + 1) + I * (N + 1), Y = u + (H + 1) + I * N;
                    (l.push(q, K, Y), l.push(K, W, Y), (L += 6));
                }
            (a.addGroup(p, L, T), (p += L), (u += A));
        }
    }
    copy(t) {
        return (super.copy(t),
            (this.parameters = Object.assign({}, t.parameters)),
            this);
    }
    static fromJSON(t) {
        return new s(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
    }
};
function aa(s) {
    let t = {};
    for (let e in s) {
        t[e] = {};
        for (let i in s[e]) {
            let n = s[e][i];
            n &&
                (n.isColor ||
                    n.isMatrix3 ||
                    n.isMatrix4 ||
                    n.isVector2 ||
                    n.isVector3 ||
                    n.isVector4 ||
                    n.isTexture ||
                    n.isQuaternion)
                ? n.isRenderTargetTexture
                    ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
                        (t[e][i] = null))
                    : (t[e][i] = n.clone())
                : Array.isArray(n)
                    ? (t[e][i] = n.slice())
                    : (t[e][i] = n);
        }
    }
    return t;
}
function Hn(s) {
    let t = {};
    for (let e = 0; e < s.length; e++) {
        let i = aa(s[e]);
        for (let n in i)
            t[n] = i[n];
    }
    return t;
}
function cw(s) {
    let t = [];
    for (let e = 0; e < s.length; e++)
        t.push(s[e].clone());
    return t;
}
function Yp(s) {
    let t = s.getRenderTarget();
    return t === null
        ? s.outputColorSpace
        : t.isXRRenderTarget === !0
            ? t.texture.colorSpace
            : __ctx.hi.workingColorSpace;
}
__ctx.su = { clone: aa, merge: Hn };
var hw = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, fw = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
__ctx.Xi = class extends __ctx.ns {
    constructor(t) {
        (super(),
            (this.isShaderMaterial = !0),
            (this.type = "ShaderMaterial"),
            (this.defines = {}),
            (this.uniforms = {}),
            (this.uniformsGroups = []),
            (this.vertexShader = hw),
            (this.fragmentShader = fw),
            (this.linewidth = 1),
            (this.wireframe = !1),
            (this.wireframeLinewidth = 1),
            (this.fog = !1),
            (this.lights = !1),
            (this.clipping = !1),
            (this.forceSinglePass = !0),
            (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
            (this.defaultAttributeValues = {
                color: [1, 1, 1],
                uv: [0, 0],
                uv1: [0, 0],
            }),
            (this.index0AttributeName = void 0),
            (this.uniformsNeedUpdate = !1),
            (this.glslVersion = null),
            t !== void 0 && this.setValues(t));
    }
    copy(t) {
        return (super.copy(t),
            (this.fragmentShader = t.fragmentShader),
            (this.vertexShader = t.vertexShader),
            (this.uniforms = aa(t.uniforms)),
            (this.uniformsGroups = cw(t.uniformsGroups)),
            (this.defines = Object.assign({}, t.defines)),
            (this.wireframe = t.wireframe),
            (this.wireframeLinewidth = t.wireframeLinewidth),
            (this.fog = t.fog),
            (this.lights = t.lights),
            (this.clipping = t.clipping),
            (this.extensions = Object.assign({}, t.extensions)),
            (this.glslVersion = t.glslVersion),
            this);
    }
    toJSON(t) {
        let e = super.toJSON(t);
        ((e.glslVersion = this.glslVersion), (e.uniforms = {}));
        for (let n in this.uniforms) {
            let o = this.uniforms[n].value;
            o && o.isTexture
                ? (e.uniforms[n] = { type: "t", value: o.toJSON(t).uuid })
                : o && o.isColor
                    ? (e.uniforms[n] = { type: "c", value: o.getHex() })
                    : o && o.isVector2
                        ? (e.uniforms[n] = { type: "v2", value: o.toArray() })
                        : o && o.isVector3
                            ? (e.uniforms[n] = { type: "v3", value: o.toArray() })
                            : o && o.isVector4
                                ? (e.uniforms[n] = { type: "v4", value: o.toArray() })
                                : o && o.isMatrix3
                                    ? (e.uniforms[n] = { type: "m3", value: o.toArray() })
                                    : o && o.isMatrix4
                                        ? (e.uniforms[n] = { type: "m4", value: o.toArray() })
                                        : (e.uniforms[n] = { value: o });
        }
        (Object.keys(this.defines).length > 0 && (e.defines = this.defines),
            (e.vertexShader = this.vertexShader),
            (e.fragmentShader = this.fragmentShader),
            (e.lights = this.lights),
            (e.clipping = this.clipping));
        let i = {};
        for (let n in this.extensions)
            this.extensions[n] === !0 && (i[n] = !0);
        return (Object.keys(i).length > 0 && (e.extensions = i), e);
    }
};
var pc = class extends __ctx.Vi {
    constructor() {
        (super(),
            (this.isCamera = !0),
            (this.type = "Camera"),
            (this.matrixWorldInverse = new __ctx.Pe()),
            (this.projectionMatrix = new __ctx.Pe()),
            (this.projectionMatrixInverse = new __ctx.Pe()),
            (this.coordinateSystem = Vs),
            (this._reversedDepth = !1));
    }
    get reversedDepth() {
        return this._reversedDepth;
    }
    copy(t, e) {
        return (super.copy(t, e),
            this.matrixWorldInverse.copy(t.matrixWorldInverse),
            this.projectionMatrix.copy(t.projectionMatrix),
            this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
            (this.coordinateSystem = t.coordinateSystem),
            this);
    }
    getWorldDirection(t) {
        return super.getWorldDirection(t).negate();
    }
    updateMatrixWorld(t) {
        (super.updateMatrixWorld(t),
            this.matrixWorldInverse.copy(this.matrixWorld).invert());
    }
    updateWorldMatrix(t, e) {
        (super.updateWorldMatrix(t, e),
            this.matrixWorldInverse.copy(this.matrixWorld).invert());
    }
    clone() {
        return new this.constructor().copy(this);
    }
}, mo = new __ctx._t(), H1 = new __ctx.je(), V1 = new __ctx.je();
__ctx.hn = class extends pc {
    constructor(t = 50, e = 1, i = 0.1, n = 2e3) {
        (super(),
            (this.isPerspectiveCamera = !0),
            (this.type = "PerspectiveCamera"),
            (this.fov = t),
            (this.zoom = 1),
            (this.near = i),
            (this.far = n),
            (this.focus = 10),
            (this.aspect = e),
            (this.view = null),
            (this.filmGauge = 35),
            (this.filmOffset = 0),
            this.updateProjectionMatrix());
    }
    copy(t, e) {
        return (super.copy(t, e),
            (this.fov = t.fov),
            (this.zoom = t.zoom),
            (this.near = t.near),
            (this.far = t.far),
            (this.focus = t.focus),
            (this.aspect = t.aspect),
            (this.view = t.view === null ? null : Object.assign({}, t.view)),
            (this.filmGauge = t.filmGauge),
            (this.filmOffset = t.filmOffset),
            this);
    }
    setFocalLength(t) {
        let e = (0.5 * this.getFilmHeight()) / t;
        ((this.fov = Zo * 2 * Math.atan(e)), this.updateProjectionMatrix());
    }
    getFocalLength() {
        let t = Math.tan(ac * 0.5 * this.fov);
        return (0.5 * this.getFilmHeight()) / t;
    }
    getEffectiveFOV() {
        return Zo * 2 * Math.atan(Math.tan(ac * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(t, e, i) {
        (mo.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
            e.set(mo.x, mo.y).multiplyScalar(-t / mo.z),
            mo.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
            i.set(mo.x, mo.y).multiplyScalar(-t / mo.z));
    }
    getViewSize(t, e) {
        return (this.getViewBounds(t, H1, V1), e.subVectors(V1, H1));
    }
    setViewOffset(t, e, i, n, r, o) {
        ((this.aspect = t / e),
            this.view === null &&
                (this.view = {
                    enabled: !0,
                    fullWidth: 1,
                    fullHeight: 1,
                    offsetX: 0,
                    offsetY: 0,
                    width: 1,
                    height: 1,
                }),
            (this.view.enabled = !0),
            (this.view.fullWidth = t),
            (this.view.fullHeight = e),
            (this.view.offsetX = i),
            (this.view.offsetY = n),
            (this.view.width = r),
            (this.view.height = o),
            this.updateProjectionMatrix());
    }
    clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1),
            this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
        let t = this.near, e = (t * Math.tan(ac * 0.5 * this.fov)) / this.zoom, i = 2 * e, n = this.aspect * i, r = -0.5 * n, o = this.view;
        if (this.view !== null && this.view.enabled) {
            let l = o.fullWidth, h = o.fullHeight;
            ((r += (o.offsetX * n) / l),
                (e -= (o.offsetY * i) / h),
                (n *= o.width / l),
                (i *= o.height / h));
        }
        let a = this.filmOffset;
        (a !== 0 && (r += (t * a) / this.getFilmWidth()),
            this.projectionMatrix.makePerspective(r, r + n, e, e - i, t, this.far, this.coordinateSystem, this.reversedDepth),
            this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(t) {
        let e = super.toJSON(t);
        return ((e.object.fov = this.fov),
            (e.object.zoom = this.zoom),
            (e.object.near = this.near),
            (e.object.far = this.far),
            (e.object.focus = this.focus),
            (e.object.aspect = this.aspect),
            this.view !== null && (e.object.view = Object.assign({}, this.view)),
            (e.object.filmGauge = this.filmGauge),
            (e.object.filmOffset = this.filmOffset),
            e);
    }
};
var Na = -90, Oa = 1;
__ctx.Ya = class extends __ctx.Vi {
    constructor(t, e, i) {
        (super(),
            (this.type = "CubeCamera"),
            (this.renderTarget = i),
            (this.coordinateSystem = null),
            (this.activeMipmapLevel = 0));
        let n = new __ctx.hn(Na, Oa, t, e);
        ((n.layers = this.layers), this.add(n));
        let r = new __ctx.hn(Na, Oa, t, e);
        ((r.layers = this.layers), this.add(r));
        let o = new __ctx.hn(Na, Oa, t, e);
        ((o.layers = this.layers), this.add(o));
        let a = new __ctx.hn(Na, Oa, t, e);
        ((a.layers = this.layers), this.add(a));
        let l = new __ctx.hn(Na, Oa, t, e);
        ((l.layers = this.layers), this.add(l));
        let h = new __ctx.hn(Na, Oa, t, e);
        ((h.layers = this.layers), this.add(h));
    }
    updateCoordinateSystem() {
        let t = this.coordinateSystem, e = this.children.concat(), [i, n, r, o, a, l] = e;
        for (let h of e)
            this.remove(h);
        if (t === Vs)
            (i.up.set(0, 1, 0),
                i.lookAt(1, 0, 0),
                n.up.set(0, 1, 0),
                n.lookAt(-1, 0, 0),
                r.up.set(0, 0, -1),
                r.lookAt(0, 1, 0),
                o.up.set(0, 0, 1),
                o.lookAt(0, -1, 0),
                a.up.set(0, 1, 0),
                a.lookAt(0, 0, 1),
                l.up.set(0, 1, 0),
                l.lookAt(0, 0, -1));
        else if (t === hc)
            (i.up.set(0, -1, 0),
                i.lookAt(-1, 0, 0),
                n.up.set(0, -1, 0),
                n.lookAt(1, 0, 0),
                r.up.set(0, 0, 1),
                r.lookAt(0, 1, 0),
                o.up.set(0, 0, -1),
                o.lookAt(0, -1, 0),
                a.up.set(0, -1, 0),
                a.lookAt(0, 0, 1),
                l.up.set(0, -1, 0),
                l.lookAt(0, 0, -1));
        else
            throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " +
                t);
        for (let h of e)
            (this.add(h), h.updateMatrixWorld());
    }
    update(t, e) {
        this.parent === null && this.updateMatrixWorld();
        let { renderTarget: i, activeMipmapLevel: n } = this;
        this.coordinateSystem !== t.coordinateSystem &&
            ((this.coordinateSystem = t.coordinateSystem),
                this.updateCoordinateSystem());
        let [r, o, a, l, h, c] = this.children, f = t.getRenderTarget(), u = t.getActiveCubeFace(), p = t.getActiveMipmapLevel(), g = t.xr.enabled;
        t.xr.enabled = !1;
        let m = i.texture.generateMipmaps;
        ((i.texture.generateMipmaps = !1),
            t.setRenderTarget(i, 0, n),
            t.render(e, r),
            t.setRenderTarget(i, 1, n),
            t.render(e, o),
            t.setRenderTarget(i, 2, n),
            t.render(e, a),
            t.setRenderTarget(i, 3, n),
            t.render(e, l),
            t.setRenderTarget(i, 4, n),
            t.render(e, h),
            (i.texture.generateMipmaps = m),
            t.setRenderTarget(i, 5, n),
            t.render(e, c),
            t.setRenderTarget(f, u, p),
            (t.xr.enabled = g),
            (i.texture.needsPMREMUpdate = !0));
    }
};
__ctx.$o = class extends __ctx.en {
    constructor(t = [], e = sa, i, n, r, o, a, l, h, c) {
        (super(t, e, i, n, r, o, a, l, h, c),
            (this.isCubeTexture = !0),
            (this.flipY = !1));
    }
    get images() {
        return this.image;
    }
    set images(t) {
        this.image = t;
    }
};
__ctx.Ka = class extends __ctx.is {
    constructor(t = 1, e = {}) {
        (super(t, t, e), (this.isWebGLCubeRenderTarget = !0));
        let i = { width: t, height: t, depth: 1 }, n = [i, i, i, i, i, i];
        ((this.texture = new __ctx.$o(n)),
            this._setTextureOptions(e),
            (this.texture.isRenderTargetTexture = !0));
    }
    fromEquirectangularTexture(t, e) {
        ((this.texture.type = e.type),
            (this.texture.colorSpace = e.colorSpace),
            (this.texture.generateMipmaps = e.generateMipmaps),
            (this.texture.minFilter = e.minFilter),
            (this.texture.magFilter = e.magFilter));
        let i = {
            uniforms: { tEquirect: { value: null } },
            vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
            fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
        }, n = new __ctx.Vr(5, 5, 5), r = new __ctx.Xi({
            name: "CubemapFromEquirect",
            uniforms: aa(i.uniforms),
            vertexShader: i.vertexShader,
            fragmentShader: i.fragmentShader,
            side: __ctx.nn,
            blending: __ctx.Xs,
        });
        r.uniforms.tEquirect.value = e;
        let o = new __ctx.Xe(n, r), a = e.minFilter;
        return (e.minFilter === __ctx.Pi && (e.minFilter = __ctx.fi),
            new __ctx.Ya(1, 10, this).update(t, o),
            (e.minFilter = a),
            o.geometry.dispose(),
            o.material.dispose(),
            this);
    }
    clear(t, e = !0, i = !0, n = !0) {
        let r = t.getRenderTarget();
        for (let o = 0; o < 6; o++)
            (t.setRenderTarget(this, o), t.clear(e, i, n));
        t.setRenderTarget(r);
    }
};
__ctx.tn = class extends __ctx.Vi {
    constructor() {
        (super(), (this.isGroup = !0), (this.type = "Group"));
    }
};
var uw = { type: "move" }, Za = class {
    constructor() {
        ((this._targetRay = null), (this._grip = null), (this._hand = null));
    }
    getHandSpace() {
        return (this._hand === null &&
            ((this._hand = new __ctx.tn()),
                (this._hand.matrixAutoUpdate = !1),
                (this._hand.visible = !1),
                (this._hand.joints = {}),
                (this._hand.inputState = { pinching: !1 })),
            this._hand);
    }
    getTargetRaySpace() {
        return (this._targetRay === null &&
            ((this._targetRay = new __ctx.tn()),
                (this._targetRay.matrixAutoUpdate = !1),
                (this._targetRay.visible = !1),
                (this._targetRay.hasLinearVelocity = !1),
                (this._targetRay.linearVelocity = new __ctx._t()),
                (this._targetRay.hasAngularVelocity = !1),
                (this._targetRay.angularVelocity = new __ctx._t())),
            this._targetRay);
    }
    getGripSpace() {
        return (this._grip === null &&
            ((this._grip = new __ctx.tn()),
                (this._grip.matrixAutoUpdate = !1),
                (this._grip.visible = !1),
                (this._grip.hasLinearVelocity = !1),
                (this._grip.linearVelocity = new __ctx._t()),
                (this._grip.hasAngularVelocity = !1),
                (this._grip.angularVelocity = new __ctx._t())),
            this._grip);
    }
    dispatchEvent(t) {
        return (this._targetRay !== null && this._targetRay.dispatchEvent(t),
            this._grip !== null && this._grip.dispatchEvent(t),
            this._hand !== null && this._hand.dispatchEvent(t),
            this);
    }
    connect(t) {
        if (t && t.hand) {
            let e = this._hand;
            if (e)
                for (let i of t.hand.values())
                    this._getHandJoint(e, i);
        }
        return (this.dispatchEvent({ type: "connected", data: t }), this);
    }
    disconnect(t) {
        return (this.dispatchEvent({ type: "disconnected", data: t }),
            this._targetRay !== null && (this._targetRay.visible = !1),
            this._grip !== null && (this._grip.visible = !1),
            this._hand !== null && (this._hand.visible = !1),
            this);
    }
    update(t, e, i) {
        let n = null, r = null, o = null, a = this._targetRay, l = this._grip, h = this._hand;
        if (t && e.session.visibilityState !== "visible-blurred") {
            if (h && t.hand) {
                o = !0;
                for (let m of t.hand.values()) {
                    let d = e.getJointPose(m, i), v = this._getHandJoint(h, m);
                    (d !== null &&
                        (v.matrix.fromArray(d.transform.matrix),
                            v.matrix.decompose(v.position, v.rotation, v.scale),
                            (v.matrixWorldNeedsUpdate = !0),
                            (v.jointRadius = d.radius)),
                        (v.visible = d !== null));
                }
                let c = h.joints["index-finger-tip"], f = h.joints["thumb-tip"], u = c.position.distanceTo(f.position), p = 0.02, g = 0.005;
                h.inputState.pinching && u > p + g
                    ? ((h.inputState.pinching = !1),
                        this.dispatchEvent({
                            type: "pinchend",
                            handedness: t.handedness,
                            target: this,
                        }))
                    : !h.inputState.pinching &&
                        u <= p - g &&
                        ((h.inputState.pinching = !0),
                            this.dispatchEvent({
                                type: "pinchstart",
                                handedness: t.handedness,
                                target: this,
                            }));
            }
            else
                l !== null &&
                    t.gripSpace &&
                    ((r = e.getPose(t.gripSpace, i)),
                        r !== null &&
                            (l.matrix.fromArray(r.transform.matrix),
                                l.matrix.decompose(l.position, l.rotation, l.scale),
                                (l.matrixWorldNeedsUpdate = !0),
                                r.linearVelocity
                                    ? ((l.hasLinearVelocity = !0),
                                        l.linearVelocity.copy(r.linearVelocity))
                                    : (l.hasLinearVelocity = !1),
                                r.angularVelocity
                                    ? ((l.hasAngularVelocity = !0),
                                        l.angularVelocity.copy(r.angularVelocity))
                                    : (l.hasAngularVelocity = !1)));
            a !== null &&
                ((n = e.getPose(t.targetRaySpace, i)),
                    n === null && r !== null && (n = r),
                    n !== null &&
                        (a.matrix.fromArray(n.transform.matrix),
                            a.matrix.decompose(a.position, a.rotation, a.scale),
                            (a.matrixWorldNeedsUpdate = !0),
                            n.linearVelocity
                                ? ((a.hasLinearVelocity = !0),
                                    a.linearVelocity.copy(n.linearVelocity))
                                : (a.hasLinearVelocity = !1),
                            n.angularVelocity
                                ? ((a.hasAngularVelocity = !0),
                                    a.angularVelocity.copy(n.angularVelocity))
                                : (a.hasAngularVelocity = !1),
                            this.dispatchEvent(uw)));
        }
        return (a !== null && (a.visible = n !== null),
            l !== null && (l.visible = r !== null),
            h !== null && (h.visible = o !== null),
            this);
    }
    _getHandJoint(t, e) {
        if (t.joints[e.jointName] === void 0) {
            let i = new __ctx.tn();
            ((i.matrixAutoUpdate = !1),
                (i.visible = !1),
                (t.joints[e.jointName] = i),
                t.add(i));
        }
        return t.joints[e.jointName];
    }
};
__ctx.mc = class s {
    constructor(t, e = 25e-5) {
        ((this.isFogExp2 = !0),
            (this.name = ""),
            (this.color = new __ctx.Ae(t)),
            (this.density = e));
    }
    clone() {
        return new s(this.color, this.density);
    }
    toJSON() {
        return {
            type: "FogExp2",
            name: this.name,
            color: this.color.getHex(),
            density: this.density,
        };
    }
};
__ctx.qs = class extends __ctx.Vi {
    constructor() {
        (super(),
            (this.isScene = !0),
            (this.type = "Scene"),
            (this.background = null),
            (this.environment = null),
            (this.fog = null),
            (this.backgroundBlurriness = 0),
            (this.backgroundIntensity = 1),
            (this.backgroundRotation = new __ctx.In()),
            (this.environmentIntensity = 1),
            (this.environmentRotation = new __ctx.In()),
            (this.overrideMaterial = null),
            typeof __THREE_DEVTOOLS__ < "u" &&
                __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    copy(t, e) {
        return (super.copy(t, e),
            t.background !== null && (this.background = t.background.clone()),
            t.environment !== null && (this.environment = t.environment.clone()),
            t.fog !== null && (this.fog = t.fog.clone()),
            (this.backgroundBlurriness = t.backgroundBlurriness),
            (this.backgroundIntensity = t.backgroundIntensity),
            this.backgroundRotation.copy(t.backgroundRotation),
            (this.environmentIntensity = t.environmentIntensity),
            this.environmentRotation.copy(t.environmentRotation),
            t.overrideMaterial !== null &&
                (this.overrideMaterial = t.overrideMaterial.clone()),
            (this.matrixAutoUpdate = t.matrixAutoUpdate),
            this);
    }
    toJSON(t) {
        let e = super.toJSON(t);
        return (this.fog !== null && (e.object.fog = this.fog.toJSON()),
            this.backgroundBlurriness > 0 &&
                (e.object.backgroundBlurriness = this.backgroundBlurriness),
            this.backgroundIntensity !== 1 &&
                (e.object.backgroundIntensity = this.backgroundIntensity),
            (e.object.backgroundRotation = this.backgroundRotation.toArray()),
            this.environmentIntensity !== 1 &&
                (e.object.environmentIntensity = this.environmentIntensity),
            (e.object.environmentRotation = this.environmentRotation.toArray()),
            e);
    }
};
__ctx.xo = class {
    constructor(t, e) {
        ((this.isInterleavedBuffer = !0),
            (this.array = t),
            (this.stride = e),
            (this.count = t !== void 0 ? t.length / e : 0),
            (this.usage = Jh),
            (this.updateRanges = []),
            (this.version = 0),
            (this.uuid = Ws()));
    }
    onUploadCallback() { }
    set needsUpdate(t) {
        t === !0 && this.version++;
    }
    setUsage(t) {
        return ((this.usage = t), this);
    }
    addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
        this.updateRanges.length = 0;
    }
    copy(t) {
        return ((this.array = new t.array.constructor(t.array)),
            (this.count = t.count),
            (this.stride = t.stride),
            (this.usage = t.usage),
            this);
    }
    copyAt(t, e, i) {
        ((t *= this.stride), (i *= e.stride));
        for (let n = 0, r = this.stride; n < r; n++)
            this.array[t + n] = e.array[i + n];
        return this;
    }
    set(t, e = 0) {
        return (this.array.set(t, e), this);
    }
    clone(t) {
        (t.arrayBuffers === void 0 && (t.arrayBuffers = {}),
            this.array.buffer._uuid === void 0 &&
                (this.array.buffer._uuid = Ws()),
            t.arrayBuffers[this.array.buffer._uuid] === void 0 &&
                (t.arrayBuffers[this.array.buffer._uuid] =
                    this.array.slice(0).buffer));
        let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), i = new this.constructor(e, this.stride);
        return (i.setUsage(this.usage), i);
    }
    onUpload(t) {
        return ((this.onUploadCallback = t), this);
    }
    toJSON(t) {
        return (t.arrayBuffers === void 0 && (t.arrayBuffers = {}),
            this.array.buffer._uuid === void 0 &&
                (this.array.buffer._uuid = Ws()),
            t.arrayBuffers[this.array.buffer._uuid] === void 0 &&
                (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))),
            {
                uuid: this.uuid,
                buffer: this.array.buffer._uuid,
                type: this.array.constructor.name,
                stride: this.stride,
            });
    }
};
var Yn = new __ctx._t();
__ctx.Wr = class s {
    constructor(t, e, i, n = !1) {
        ((this.isInterleavedBufferAttribute = !0),
            (this.name = ""),
            (this.data = t),
            (this.itemSize = e),
            (this.offset = i),
            (this.normalized = n));
    }
    get count() {
        return this.data.count;
    }
    get array() {
        return this.data.array;
    }
    set needsUpdate(t) {
        this.data.needsUpdate = t;
    }
    applyMatrix4(t) {
        for (let e = 0, i = this.data.count; e < i; e++)
            (Yn.fromBufferAttribute(this, e),
                Yn.applyMatrix4(t),
                this.setXYZ(e, Yn.x, Yn.y, Yn.z));
        return this;
    }
    applyNormalMatrix(t) {
        for (let e = 0, i = this.count; e < i; e++)
            (Yn.fromBufferAttribute(this, e),
                Yn.applyNormalMatrix(t),
                this.setXYZ(e, Yn.x, Yn.y, Yn.z));
        return this;
    }
    transformDirection(t) {
        for (let e = 0, i = this.count; e < i; e++)
            (Yn.fromBufferAttribute(this, e),
                Yn.transformDirection(t),
                this.setXYZ(e, Yn.x, Yn.y, Yn.z));
        return this;
    }
    getComponent(t, e) {
        let i = this.array[t * this.data.stride + this.offset + e];
        return (this.normalized && (i = Hs(i, this.array)), i);
    }
    setComponent(t, e, i) {
        return (this.normalized && (i = Ai(i, this.array)),
            (this.data.array[t * this.data.stride + this.offset + e] = i),
            this);
    }
    setX(t, e) {
        return (this.normalized && (e = Ai(e, this.array)),
            (this.data.array[t * this.data.stride + this.offset] = e),
            this);
    }
    setY(t, e) {
        return (this.normalized && (e = Ai(e, this.array)),
            (this.data.array[t * this.data.stride + this.offset + 1] = e),
            this);
    }
    setZ(t, e) {
        return (this.normalized && (e = Ai(e, this.array)),
            (this.data.array[t * this.data.stride + this.offset + 2] = e),
            this);
    }
    setW(t, e) {
        return (this.normalized && (e = Ai(e, this.array)),
            (this.data.array[t * this.data.stride + this.offset + 3] = e),
            this);
    }
    getX(t) {
        let e = this.data.array[t * this.data.stride + this.offset];
        return (this.normalized && (e = Hs(e, this.array)), e);
    }
    getY(t) {
        let e = this.data.array[t * this.data.stride + this.offset + 1];
        return (this.normalized && (e = Hs(e, this.array)), e);
    }
    getZ(t) {
        let e = this.data.array[t * this.data.stride + this.offset + 2];
        return (this.normalized && (e = Hs(e, this.array)), e);
    }
    getW(t) {
        let e = this.data.array[t * this.data.stride + this.offset + 3];
        return (this.normalized && (e = Hs(e, this.array)), e);
    }
    setXY(t, e, i) {
        return ((t = t * this.data.stride + this.offset),
            this.normalized && ((e = Ai(e, this.array)), (i = Ai(i, this.array))),
            (this.data.array[t + 0] = e),
            (this.data.array[t + 1] = i),
            this);
    }
    setXYZ(t, e, i, n) {
        return ((t = t * this.data.stride + this.offset),
            this.normalized &&
                ((e = Ai(e, this.array)),
                    (i = Ai(i, this.array)),
                    (n = Ai(n, this.array))),
            (this.data.array[t + 0] = e),
            (this.data.array[t + 1] = i),
            (this.data.array[t + 2] = n),
            this);
    }
    setXYZW(t, e, i, n, r) {
        return ((t = t * this.data.stride + this.offset),
            this.normalized &&
                ((e = Ai(e, this.array)),
                    (i = Ai(i, this.array)),
                    (n = Ai(n, this.array)),
                    (r = Ai(r, this.array))),
            (this.data.array[t + 0] = e),
            (this.data.array[t + 1] = i),
            (this.data.array[t + 2] = n),
            (this.data.array[t + 3] = r),
            this);
    }
    clone(t) {
        if (t === void 0) {
            console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
            let e = [];
            for (let i = 0; i < this.count; i++) {
                let n = i * this.data.stride + this.offset;
                for (let r = 0; r < this.itemSize; r++)
                    e.push(this.data.array[n + r]);
            }
            return new __ctx.qe(new this.array.constructor(e), this.itemSize, this.normalized);
        }
        else
            return (t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
                t.interleavedBuffers[this.data.uuid] === void 0 &&
                    (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)),
                new s(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized));
    }
    toJSON(t) {
        if (t === void 0) {
            console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
            let e = [];
            for (let i = 0; i < this.count; i++) {
                let n = i * this.data.stride + this.offset;
                for (let r = 0; r < this.itemSize; r++)
                    e.push(this.data.array[n + r]);
            }
            return {
                itemSize: this.itemSize,
                type: this.array.constructor.name,
                array: e,
                normalized: this.normalized,
            };
        }
        else
            return (t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
                t.interleavedBuffers[this.data.uuid] === void 0 &&
                    (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)),
                {
                    isInterleavedBufferAttribute: !0,
                    itemSize: this.itemSize,
                    data: this.data.uuid,
                    offset: this.offset,
                    normalized: this.normalized,
                });
    }
};
var W1 = new __ctx._t(), q1 = new __ctx.We(), G1 = new __ctx.We(), dw = new __ctx._t(), X1 = new __ctx.Pe(), Hh = new __ctx._t(), dp = new __ctx.Un(), j1 = new __ctx.Pe(), pp = new Qo();
__ctx.gc = class extends __ctx.Xe {
    constructor(t, e) {
        (super(t, e),
            (this.isSkinnedMesh = !0),
            (this.type = "SkinnedMesh"),
            (this.bindMode = bp),
            (this.bindMatrix = new __ctx.Pe()),
            (this.bindMatrixInverse = new __ctx.Pe()),
            (this.boundingBox = null),
            (this.boundingSphere = null));
    }
    computeBoundingBox() {
        let t = this.geometry;
        (this.boundingBox === null && (this.boundingBox = new __ctx.wn()),
            this.boundingBox.makeEmpty());
        let e = t.getAttribute("position");
        for (let i = 0; i < e.count; i++)
            (this.getVertexPosition(i, Hh), this.boundingBox.expandByPoint(Hh));
    }
    computeBoundingSphere() {
        let t = this.geometry;
        (this.boundingSphere === null && (this.boundingSphere = new __ctx.Un()),
            this.boundingSphere.makeEmpty());
        let e = t.getAttribute("position");
        for (let i = 0; i < e.count; i++)
            (this.getVertexPosition(i, Hh),
                this.boundingSphere.expandByPoint(Hh));
    }
    copy(t, e) {
        return (super.copy(t, e),
            (this.bindMode = t.bindMode),
            this.bindMatrix.copy(t.bindMatrix),
            this.bindMatrixInverse.copy(t.bindMatrixInverse),
            (this.skeleton = t.skeleton),
            t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
            t.boundingSphere !== null &&
                (this.boundingSphere = t.boundingSphere.clone()),
            this);
    }
    raycast(t, e) {
        let i = this.material, n = this.matrixWorld;
        i !== void 0 &&
            (this.boundingSphere === null && this.computeBoundingSphere(),
                dp.copy(this.boundingSphere),
                dp.applyMatrix4(n),
                t.ray.intersectsSphere(dp) !== !1 &&
                    (j1.copy(n).invert(),
                        pp.copy(t.ray).applyMatrix4(j1),
                        !(this.boundingBox !== null &&
                            pp.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, pp)));
    }
    getVertexPosition(t, e) {
        return (super.getVertexPosition(t, e),
            this.applyBoneTransform(t, e),
            e);
    }
    bind(t, e) {
        ((this.skeleton = t),
            e === void 0 &&
                (this.updateMatrixWorld(!0),
                    this.skeleton.calculateInverses(),
                    (e = this.matrixWorld)),
            this.bindMatrix.copy(e),
            this.bindMatrixInverse.copy(e).invert());
    }
    pose() {
        this.skeleton.pose();
    }
    normalizeSkinWeights() {
        let t = new __ctx.We(), e = this.geometry.attributes.skinWeight;
        for (let i = 0, n = e.count; i < n; i++) {
            t.fromBufferAttribute(e, i);
            let r = 1 / t.manhattanLength();
            (r !== 1 / 0 ? t.multiplyScalar(r) : t.set(1, 0, 0, 0),
                e.setXYZW(i, t.x, t.y, t.z, t.w));
        }
    }
    updateMatrixWorld(t) {
        (super.updateMatrixWorld(t),
            this.bindMode === bp
                ? this.bindMatrixInverse.copy(this.matrixWorld).invert()
                : this.bindMode === Lg
                    ? this.bindMatrixInverse.copy(this.bindMatrix).invert()
                    : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode));
    }
    applyBoneTransform(t, e) {
        let i = this.skeleton, n = this.geometry;
        (q1.fromBufferAttribute(n.attributes.skinIndex, t),
            G1.fromBufferAttribute(n.attributes.skinWeight, t),
            W1.copy(e).applyMatrix4(this.bindMatrix),
            e.set(0, 0, 0));
        for (let r = 0; r < 4; r++) {
            let o = G1.getComponent(r);
            if (o !== 0) {
                let a = q1.getComponent(r);
                (X1.multiplyMatrices(i.bones[a].matrixWorld, i.boneInverses[a]),
                    e.addScaledVector(dw.copy(W1).applyMatrix4(X1), o));
            }
        }
        return e.applyMatrix4(this.bindMatrixInverse);
    }
};
__ctx.Ja = class extends __ctx.Vi {
    constructor() {
        (super(), (this.isBone = !0), (this.type = "Bone"));
    }
};
__ctx.Wi = class extends __ctx.en {
    constructor(t = null, e = 1, i = 1, n, r, o, a, l, h = __ctx.sn, c = __ctx.sn, f, u) {
        (super(null, o, a, l, h, c, n, r, f, u),
            (this.isDataTexture = !0),
            (this.image = { data: t, width: e, height: i }),
            (this.generateMipmaps = !1),
            (this.flipY = !1),
            (this.unpackAlignment = 1));
    }
};
var Y1 = new __ctx.Pe(), pw = new __ctx.Pe();
__ctx.vc = class s {
    constructor(t = [], e = []) {
        ((this.uuid = Ws()),
            (this.bones = t.slice(0)),
            (this.boneInverses = e),
            (this.boneMatrices = null),
            (this.boneTexture = null),
            this.init());
    }
    init() {
        let t = this.bones, e = this.boneInverses;
        if (((this.boneMatrices = new Float32Array(t.length * 16)),
            e.length === 0))
            this.calculateInverses();
        else if (t.length !== e.length) {
            (console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),
                (this.boneInverses = []));
            for (let i = 0, n = this.bones.length; i < n; i++)
                this.boneInverses.push(new __ctx.Pe());
        }
    }
    calculateInverses() {
        this.boneInverses.length = 0;
        for (let t = 0, e = this.bones.length; t < e; t++) {
            let i = new __ctx.Pe();
            (this.bones[t] && i.copy(this.bones[t].matrixWorld).invert(),
                this.boneInverses.push(i));
        }
    }
    pose() {
        for (let t = 0, e = this.bones.length; t < e; t++) {
            let i = this.bones[t];
            i && i.matrixWorld.copy(this.boneInverses[t]).invert();
        }
        for (let t = 0, e = this.bones.length; t < e; t++) {
            let i = this.bones[t];
            i &&
                (i.parent && i.parent.isBone
                    ? (i.matrix.copy(i.parent.matrixWorld).invert(),
                        i.matrix.multiply(i.matrixWorld))
                    : i.matrix.copy(i.matrixWorld),
                    i.matrix.decompose(i.position, i.quaternion, i.scale));
        }
    }
    update() {
        let t = this.bones, e = this.boneInverses, i = this.boneMatrices, n = this.boneTexture;
        for (let r = 0, o = t.length; r < o; r++) {
            let a = t[r] ? t[r].matrixWorld : pw;
            (Y1.multiplyMatrices(a, e[r]), Y1.toArray(i, r * 16));
        }
        n !== null && (n.needsUpdate = !0);
    }
    clone() {
        return new s(this.bones, this.boneInverses);
    }
    computeBoneTexture() {
        let t = Math.sqrt(this.bones.length * 4);
        ((t = Math.ceil(t / 4) * 4), (t = Math.max(t, 4)));
        let e = new Float32Array(t * t * 4);
        e.set(this.boneMatrices);
        let i = new __ctx.Wi(e, t, t, __ctx.Ni, __ctx._n);
        return ((i.needsUpdate = !0),
            (this.boneMatrices = e),
            (this.boneTexture = i),
            this);
    }
    getBoneByName(t) {
        for (let e = 0, i = this.bones.length; e < i; e++) {
            let n = this.bones[e];
            if (n.name === t)
                return n;
        }
    }
    dispose() {
        this.boneTexture !== null &&
            (this.boneTexture.dispose(), (this.boneTexture = null));
    }
    fromJSON(t, e) {
        this.uuid = t.uuid;
        for (let i = 0, n = t.bones.length; i < n; i++) {
            let r = t.bones[i], o = e[r];
            (o === void 0 &&
                (console.warn("THREE.Skeleton: No bone found with UUID:", r),
                    (o = new __ctx.Ja())),
                this.bones.push(o),
                this.boneInverses.push(new __ctx.Pe().fromArray(t.boneInverses[i])));
        }
        return (this.init(), this);
    }
    toJSON() {
        let t = {
            metadata: {
                version: 4.7,
                type: "Skeleton",
                generator: "Skeleton.toJSON",
            },
            bones: [],
            boneInverses: [],
        };
        t.uuid = this.uuid;
        let e = this.bones, i = this.boneInverses;
        for (let n = 0, r = e.length; n < r; n++) {
            let o = e[n];
            t.bones.push(o.uuid);
            let a = i[n];
            t.boneInverses.push(a.toArray());
        }
        return t;
    }
};
__ctx.ui = class extends __ctx.qe {
    constructor(t, e, i, n = 1) {
        (super(t, e, i),
            (this.isInstancedBufferAttribute = !0),
            (this.meshPerAttribute = n));
    }
    copy(t) {
        return (super.copy(t),
            (this.meshPerAttribute = t.meshPerAttribute),
            this);
    }
    toJSON() {
        let t = super.toJSON();
        return ((t.meshPerAttribute = this.meshPerAttribute),
            (t.isInstancedBufferAttribute = !0),
            t);
    }
};
var Ua = new __ctx.Pe(), K1 = new __ctx.Pe(), Vh = [], Z1 = new __ctx.wn(), mw = new __ctx.Pe(), nc = new __ctx.Xe(), sc = new __ctx.Un();
__ctx.Zn = class extends __ctx.Xe {
    constructor(t, e, i) {
        (super(t, e),
            (this.isInstancedMesh = !0),
            (this.instanceMatrix = new __ctx.ui(new Float32Array(i * 16), 16)),
            (this.instanceColor = null),
            (this.morphTexture = null),
            (this.count = i),
            (this.boundingBox = null),
            (this.boundingSphere = null));
        for (let n = 0; n < i; n++)
            this.setMatrixAt(n, mw);
    }
    computeBoundingBox() {
        let t = this.geometry, e = this.count;
        (this.boundingBox === null && (this.boundingBox = new __ctx.wn()),
            t.boundingBox === null && t.computeBoundingBox(),
            this.boundingBox.makeEmpty());
        for (let i = 0; i < e; i++)
            (this.getMatrixAt(i, Ua),
                Z1.copy(t.boundingBox).applyMatrix4(Ua),
                this.boundingBox.union(Z1));
    }
    computeBoundingSphere() {
        let t = this.geometry, e = this.count;
        (this.boundingSphere === null && (this.boundingSphere = new __ctx.Un()),
            t.boundingSphere === null && t.computeBoundingSphere(),
            this.boundingSphere.makeEmpty());
        for (let i = 0; i < e; i++)
            (this.getMatrixAt(i, Ua),
                sc.copy(t.boundingSphere).applyMatrix4(Ua),
                this.boundingSphere.union(sc));
    }
    copy(t, e) {
        return (super.copy(t, e),
            this.instanceMatrix.copy(t.instanceMatrix),
            t.morphTexture !== null &&
                (this.morphTexture = t.morphTexture.clone()),
            t.instanceColor !== null &&
                (this.instanceColor = t.instanceColor.clone()),
            (this.count = t.count),
            t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
            t.boundingSphere !== null &&
                (this.boundingSphere = t.boundingSphere.clone()),
            this);
    }
    getColorAt(t, e) {
        e.fromArray(this.instanceColor.array, t * 3);
    }
    getMatrixAt(t, e) {
        e.fromArray(this.instanceMatrix.array, t * 16);
    }
    getMorphAt(t, e) {
        let i = e.morphTargetInfluences, n = this.morphTexture.source.data.data, r = i.length + 1, o = t * r + 1;
        for (let a = 0; a < i.length; a++)
            i[a] = n[o + a];
    }
    raycast(t, e) {
        let i = this.matrixWorld, n = this.count;
        if (((nc.geometry = this.geometry),
            (nc.material = this.material),
            nc.material !== void 0 &&
                (this.boundingSphere === null && this.computeBoundingSphere(),
                    sc.copy(this.boundingSphere),
                    sc.applyMatrix4(i),
                    t.ray.intersectsSphere(sc) !== !1)))
            for (let r = 0; r < n; r++) {
                (this.getMatrixAt(r, Ua),
                    K1.multiplyMatrices(i, Ua),
                    (nc.matrixWorld = K1),
                    nc.raycast(t, Vh));
                for (let o = 0, a = Vh.length; o < a; o++) {
                    let l = Vh[o];
                    ((l.instanceId = r), (l.object = this), e.push(l));
                }
                Vh.length = 0;
            }
    }
    setColorAt(t, e) {
        (this.instanceColor === null &&
            (this.instanceColor = new __ctx.ui(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)),
            e.toArray(this.instanceColor.array, t * 3));
    }
    setMatrixAt(t, e) {
        e.toArray(this.instanceMatrix.array, t * 16);
    }
    setMorphAt(t, e) {
        let i = e.morphTargetInfluences, n = i.length + 1;
        this.morphTexture === null &&
            (this.morphTexture = new __ctx.Wi(new Float32Array(n * this.count), n, this.count, __ctx.Mo, __ctx._n));
        let r = this.morphTexture.source.data.data, o = 0;
        for (let h = 0; h < i.length; h++)
            o += i[h];
        let a = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = n * t;
        ((r[l] = a), r.set(i, l + 1));
    }
    updateMorphTargets() { }
    dispose() {
        (this.dispatchEvent({ type: "dispose" }),
            this.morphTexture !== null &&
                (this.morphTexture.dispose(), (this.morphTexture = null)));
    }
};
var mp = new __ctx._t(), gw = new __ctx._t(), vw = new __ctx.Ze(), er = class {
    constructor(t = new __ctx._t(1, 0, 0), e = 0) {
        ((this.isPlane = !0), (this.normal = t), (this.constant = e));
    }
    set(t, e) {
        return (this.normal.copy(t), (this.constant = e), this);
    }
    setComponents(t, e, i, n) {
        return (this.normal.set(t, e, i), (this.constant = n), this);
    }
    setFromNormalAndCoplanarPoint(t, e) {
        return (this.normal.copy(t),
            (this.constant = -e.dot(this.normal)),
            this);
    }
    setFromCoplanarPoints(t, e, i) {
        let n = mp.subVectors(i, e).cross(gw.subVectors(t, e)).normalize();
        return (this.setFromNormalAndCoplanarPoint(n, t), this);
    }
    copy(t) {
        return (this.normal.copy(t.normal), (this.constant = t.constant), this);
    }
    normalize() {
        let t = 1 / this.normal.length();
        return (this.normal.multiplyScalar(t), (this.constant *= t), this);
    }
    negate() {
        return ((this.constant *= -1), this.normal.negate(), this);
    }
    distanceToPoint(t) {
        return this.normal.dot(t) + this.constant;
    }
    distanceToSphere(t) {
        return this.distanceToPoint(t.center) - t.radius;
    }
    projectPoint(t, e) {
        return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
    }
    intersectLine(t, e) {
        let i = t.delta(mp), n = this.normal.dot(i);
        if (n === 0)
            return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
        let r = -(t.start.dot(this.normal) + this.constant) / n;
        return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(i, r);
    }
    intersectsLine(t) {
        let e = this.distanceToPoint(t.start), i = this.distanceToPoint(t.end);
        return (e < 0 && i > 0) || (i < 0 && e > 0);
    }
    intersectsBox(t) {
        return t.intersectsPlane(this);
    }
    intersectsSphere(t) {
        return t.intersectsPlane(this);
    }
    coplanarPoint(t) {
        return t.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(t, e) {
        let i = e || vw.getNormalMatrix(t), n = this.coplanarPoint(mp).applyMatrix4(t), r = this.normal.applyMatrix3(i).normalize();
        return ((this.constant = -n.dot(r)), this);
    }
    translate(t) {
        return ((this.constant -= t.dot(this.normal)), this);
    }
    equals(t) {
        return t.normal.equals(this.normal) && t.constant === this.constant;
    }
    clone() {
        return new this.constructor().copy(this);
    }
}, qo = new __ctx.Un(), xw = new __ctx.je(0.5, 0.5), Wh = new __ctx._t();
__ctx.yo = class {
    constructor(t = new er(), e = new er(), i = new er(), n = new er(), r = new er(), o = new er()) {
        this.planes = [t, e, i, n, r, o];
    }
    set(t, e, i, n, r, o) {
        let a = this.planes;
        return (a[0].copy(t),
            a[1].copy(e),
            a[2].copy(i),
            a[3].copy(n),
            a[4].copy(r),
            a[5].copy(o),
            this);
    }
    copy(t) {
        let e = this.planes;
        for (let i = 0; i < 6; i++)
            e[i].copy(t.planes[i]);
        return this;
    }
    setFromProjectionMatrix(t, e = Vs, i = !1) {
        let n = this.planes, r = t.elements, o = r[0], a = r[1], l = r[2], h = r[3], c = r[4], f = r[5], u = r[6], p = r[7], g = r[8], m = r[9], d = r[10], v = r[11], x = r[12], b = r[13], y = r[14], w = r[15];
        if ((n[0].setComponents(h - o, p - c, v - g, w - x).normalize(),
            n[1].setComponents(h + o, p + c, v + g, w + x).normalize(),
            n[2].setComponents(h + a, p + f, v + m, w + b).normalize(),
            n[3].setComponents(h - a, p - f, v - m, w - b).normalize(),
            i))
            (n[4].setComponents(l, u, d, y).normalize(),
                n[5].setComponents(h - l, p - u, v - d, w - y).normalize());
        else if ((n[4].setComponents(h - l, p - u, v - d, w - y).normalize(), e === Vs))
            n[5].setComponents(h + l, p + u, v + d, w + y).normalize();
        else if (e === hc)
            n[5].setComponents(l, u, d, y).normalize();
        else
            throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " +
                e);
        return this;
    }
    intersectsObject(t) {
        if (t.boundingSphere !== void 0)
            (t.boundingSphere === null && t.computeBoundingSphere(),
                qo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld));
        else {
            let e = t.geometry;
            (e.boundingSphere === null && e.computeBoundingSphere(),
                qo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld));
        }
        return this.intersectsSphere(qo);
    }
    intersectsSprite(t) {
        qo.center.set(0, 0, 0);
        let e = xw.distanceTo(t.center);
        return ((qo.radius = 0.7071067811865476 + e),
            qo.applyMatrix4(t.matrixWorld),
            this.intersectsSphere(qo));
    }
    intersectsSphere(t) {
        let e = this.planes, i = t.center, n = -t.radius;
        for (let r = 0; r < 6; r++)
            if (e[r].distanceToPoint(i) < n)
                return !1;
        return !0;
    }
    intersectsBox(t) {
        let e = this.planes;
        for (let i = 0; i < 6; i++) {
            let n = e[i];
            if (((Wh.x = n.normal.x > 0 ? t.max.x : t.min.x),
                (Wh.y = n.normal.y > 0 ? t.max.y : t.min.y),
                (Wh.z = n.normal.z > 0 ? t.max.z : t.min.z),
                n.distanceToPoint(Wh) < 0))
                return !1;
        }
        return !0;
    }
    containsPoint(t) {
        let e = this.planes;
        for (let i = 0; i < 6; i++)
            if (e[i].distanceToPoint(t) < 0)
                return !1;
        return !0;
    }
    clone() {
        return new this.constructor().copy(this);
    }
};
__ctx.Qa = class extends __ctx.ns {
    constructor(t) {
        (super(),
            (this.isLineBasicMaterial = !0),
            (this.type = "LineBasicMaterial"),
            (this.color = new __ctx.Ae(16777215)),
            (this.map = null),
            (this.linewidth = 1),
            (this.linecap = "round"),
            (this.linejoin = "round"),
            (this.fog = !0),
            this.setValues(t));
    }
    copy(t) {
        return (super.copy(t),
            this.color.copy(t.color),
            (this.map = t.map),
            (this.linewidth = t.linewidth),
            (this.linecap = t.linecap),
            (this.linejoin = t.linejoin),
            (this.fog = t.fog),
            this);
    }
};
var tf = new __ctx._t(), ef = new __ctx._t(), J1 = new __ctx.Pe(), rc = new Qo(), qh = new __ctx.Un(), gp = new __ctx._t(), Q1 = new __ctx._t();
__ctx.ta = class extends __ctx.Vi {
    constructor(t = new __ctx.Ci(), e = new __ctx.Qa()) {
        (super(),
            (this.isLine = !0),
            (this.type = "Line"),
            (this.geometry = t),
            (this.material = e),
            (this.morphTargetDictionary = void 0),
            (this.morphTargetInfluences = void 0),
            this.updateMorphTargets());
    }
    copy(t, e) {
        return (super.copy(t, e),
            (this.material = Array.isArray(t.material)
                ? t.material.slice()
                : t.material),
            (this.geometry = t.geometry),
            this);
    }
    computeLineDistances() {
        let t = this.geometry;
        if (t.index === null) {
            let e = t.attributes.position, i = [0];
            for (let n = 1, r = e.count; n < r; n++)
                (tf.fromBufferAttribute(e, n - 1),
                    ef.fromBufferAttribute(e, n),
                    (i[n] = i[n - 1]),
                    (i[n] += tf.distanceTo(ef)));
            t.setAttribute("lineDistance", new mn(i, 1));
        }
        else
            console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
        return this;
    }
    raycast(t, e) {
        let i = this.geometry, n = this.matrixWorld, r = t.params.Line.threshold, o = i.drawRange;
        if ((i.boundingSphere === null && i.computeBoundingSphere(),
            qh.copy(i.boundingSphere),
            qh.applyMatrix4(n),
            (qh.radius += r),
            t.ray.intersectsSphere(qh) === !1))
            return;
        (J1.copy(n).invert(), rc.copy(t.ray).applyMatrix4(J1));
        let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, h = this.isLineSegments ? 2 : 1, c = i.index, u = i.attributes.position;
        if (c !== null) {
            let p = Math.max(0, o.start), g = Math.min(c.count, o.start + o.count);
            for (let m = p, d = g - 1; m < d; m += h) {
                let v = c.getX(m), x = c.getX(m + 1), b = Gh(this, t, rc, l, v, x, m);
                b && e.push(b);
            }
            if (this.isLineLoop) {
                let m = c.getX(g - 1), d = c.getX(p), v = Gh(this, t, rc, l, m, d, g - 1);
                v && e.push(v);
            }
        }
        else {
            let p = Math.max(0, o.start), g = Math.min(u.count, o.start + o.count);
            for (let m = p, d = g - 1; m < d; m += h) {
                let v = Gh(this, t, rc, l, m, m + 1, m);
                v && e.push(v);
            }
            if (this.isLineLoop) {
                let m = Gh(this, t, rc, l, g - 1, p, g - 1);
                m && e.push(m);
            }
        }
    }
    updateMorphTargets() {
        let e = this.geometry.morphAttributes, i = Object.keys(e);
        if (i.length > 0) {
            let n = e[i[0]];
            if (n !== void 0) {
                ((this.morphTargetInfluences = []),
                    (this.morphTargetDictionary = {}));
                for (let r = 0, o = n.length; r < o; r++) {
                    let a = n[r].name || String(r);
                    (this.morphTargetInfluences.push(0),
                        (this.morphTargetDictionary[a] = r));
                }
            }
        }
    }
};
function Gh(s, t, e, i, n, r, o) {
    let a = s.geometry.attributes.position;
    if ((tf.fromBufferAttribute(a, n),
        ef.fromBufferAttribute(a, r),
        e.distanceSqToSegment(tf, ef, gp, Q1) > i))
        return;
    gp.applyMatrix4(s.matrixWorld);
    let h = t.ray.origin.distanceTo(gp);
    if (!(h < t.near || h > t.far))
        return {
            distance: h,
            point: Q1.clone().applyMatrix4(s.matrixWorld),
            index: o,
            face: null,
            faceIndex: null,
            barycoord: null,
            object: s,
        };
}
var $1 = new __ctx._t(), tg = new __ctx._t();
__ctx.xc = class extends __ctx.ta {
    constructor(t, e) {
        (super(t, e), (this.isLineSegments = !0), (this.type = "LineSegments"));
    }
    computeLineDistances() {
        let t = this.geometry;
        if (t.index === null) {
            let e = t.attributes.position, i = [];
            for (let n = 0, r = e.count; n < r; n += 2)
                ($1.fromBufferAttribute(e, n),
                    tg.fromBufferAttribute(e, n + 1),
                    (i[n] = n === 0 ? 0 : i[n - 1]),
                    (i[n + 1] = i[n] + $1.distanceTo(tg)));
            t.setAttribute("lineDistance", new mn(i, 1));
        }
        else
            console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
        return this;
    }
};
__ctx.yc = class extends __ctx.ta {
    constructor(t, e) {
        (super(t, e), (this.isLineLoop = !0), (this.type = "LineLoop"));
    }
};
__ctx.$a = class extends __ctx.ns {
    constructor(t) {
        (super(),
            (this.isPointsMaterial = !0),
            (this.type = "PointsMaterial"),
            (this.color = new __ctx.Ae(16777215)),
            (this.map = null),
            (this.alphaMap = null),
            (this.size = 1),
            (this.sizeAttenuation = !0),
            (this.fog = !0),
            this.setValues(t));
    }
    copy(t) {
        return (super.copy(t),
            this.color.copy(t.color),
            (this.map = t.map),
            (this.alphaMap = t.alphaMap),
            (this.size = t.size),
            (this.sizeAttenuation = t.sizeAttenuation),
            (this.fog = t.fog),
            this);
    }
};
var eg = new __ctx.Pe(), Ep = new Qo(), Xh = new __ctx.Un(), jh = new __ctx._t();
__ctx.bc = class extends __ctx.Vi {
    constructor(t = new __ctx.Ci(), e = new __ctx.$a()) {
        (super(),
            (this.isPoints = !0),
            (this.type = "Points"),
            (this.geometry = t),
            (this.material = e),
            (this.morphTargetDictionary = void 0),
            (this.morphTargetInfluences = void 0),
            this.updateMorphTargets());
    }
    copy(t, e) {
        return (super.copy(t, e),
            (this.material = Array.isArray(t.material)
                ? t.material.slice()
                : t.material),
            (this.geometry = t.geometry),
            this);
    }
    raycast(t, e) {
        let i = this.geometry, n = this.matrixWorld, r = t.params.Points.threshold, o = i.drawRange;
        if ((i.boundingSphere === null && i.computeBoundingSphere(),
            Xh.copy(i.boundingSphere),
            Xh.applyMatrix4(n),
            (Xh.radius += r),
            t.ray.intersectsSphere(Xh) === !1))
            return;
        (eg.copy(n).invert(), Ep.copy(t.ray).applyMatrix4(eg));
        let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, h = i.index, f = i.attributes.position;
        if (h !== null) {
            let u = Math.max(0, o.start), p = Math.min(h.count, o.start + o.count);
            for (let g = u, m = p; g < m; g++) {
                let d = h.getX(g);
                (jh.fromBufferAttribute(f, d), ig(jh, d, l, n, t, e, this));
            }
        }
        else {
            let u = Math.max(0, o.start), p = Math.min(f.count, o.start + o.count);
            for (let g = u, m = p; g < m; g++)
                (jh.fromBufferAttribute(f, g), ig(jh, g, l, n, t, e, this));
        }
    }
    updateMorphTargets() {
        let e = this.geometry.morphAttributes, i = Object.keys(e);
        if (i.length > 0) {
            let n = e[i[0]];
            if (n !== void 0) {
                ((this.morphTargetInfluences = []),
                    (this.morphTargetDictionary = {}));
                for (let r = 0, o = n.length; r < o; r++) {
                    let a = n[r].name || String(r);
                    (this.morphTargetInfluences.push(0),
                        (this.morphTargetDictionary[a] = r));
                }
            }
        }
    }
};
function ig(s, t, e, i, n, r, o) {
    let a = Ep.distanceSqToPoint(s);
    if (a < e) {
        let l = new __ctx._t();
        (Ep.closestPointToPoint(s, l), l.applyMatrix4(i));
        let h = n.ray.origin.distanceTo(l);
        if (h < n.near || h > n.far)
            return;
        r.push({
            distance: h,
            distanceToRay: Math.sqrt(a),
            point: l,
            index: t,
            face: null,
            faceIndex: null,
            barycoord: null,
            object: o,
        });
    }
}
__ctx.ea = class extends __ctx.en {
    constructor(t, e, i, n, r, o, a, l, h) {
        (super(t, e, i, n, r, o, a, l, h),
            (this.isCanvasTexture = !0),
            (this.needsUpdate = !0));
    }
};
__ctx.ia = class extends __ctx.en {
    constructor(t, e, i = __ctx.hr, n, r, o, a = __ctx.sn, l = __ctx.sn, h, c = Wa, f = 1) {
        if (c !== Wa && c !== ol)
            throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
        let u = { width: t, height: e, depth: f };
        (super(u, n, r, o, a, l, c, i, h),
            (this.isDepthTexture = !0),
            (this.flipY = !1),
            (this.generateMipmaps = !1),
            (this.compareFunction = null));
    }
    copy(t) {
        return (super.copy(t),
            (this.source = new Xa(Object.assign({}, t.image))),
            (this.compareFunction = t.compareFunction),
            this);
    }
    toJSON(t) {
        let e = super.toJSON(t);
        return (this.compareFunction !== null &&
            (e.compareFunction = this.compareFunction),
            e);
    }
};
var wc = class extends __ctx.en {
    constructor(t = null) {
        (super(), (this.sourceTexture = t), (this.isExternalTexture = !0));
    }
    copy(t) {
        return (super.copy(t), (this.sourceTexture = t.sourceTexture), this);
    }
};
var nf = class s extends __ctx.Ci {
    constructor(t = [], e = [], i = 1, n = 0) {
        (super(),
            (this.type = "PolyhedronGeometry"),
            (this.parameters = { vertices: t, indices: e, radius: i, detail: n }));
        let r = [], o = [];
        (a(n),
            h(i),
            c(),
            this.setAttribute("position", new mn(r, 3)),
            this.setAttribute("normal", new mn(r.slice(), 3)),
            this.setAttribute("uv", new mn(o, 2)),
            n === 0 ? this.computeVertexNormals() : this.normalizeNormals());
        function a(x) {
            let b = new __ctx._t(), y = new __ctx._t(), w = new __ctx._t();
            for (let S = 0; S < e.length; S += 3)
                (p(e[S + 0], b), p(e[S + 1], y), p(e[S + 2], w), l(b, y, w, x));
        }
        function l(x, b, y, w) {
            let S = w + 1, M = [];
            for (let _ = 0; _ <= S; _++) {
                M[_] = [];
                let T = x.clone().lerp(y, _ / S), E = b.clone().lerp(y, _ / S), k = S - _;
                for (let z = 0; z <= k; z++)
                    z === 0 && _ === S
                        ? (M[_][z] = T)
                        : (M[_][z] = T.clone().lerp(E, z / k));
            }
            for (let _ = 0; _ < S; _++)
                for (let T = 0; T < 2 * (S - _) - 1; T++) {
                    let E = Math.floor(T / 2);
                    T % 2 === 0
                        ? (u(M[_][E + 1]), u(M[_ + 1][E]), u(M[_][E]))
                        : (u(M[_][E + 1]), u(M[_ + 1][E + 1]), u(M[_ + 1][E]));
                }
        }
        function h(x) {
            let b = new __ctx._t();
            for (let y = 0; y < r.length; y += 3)
                ((b.x = r[y + 0]),
                    (b.y = r[y + 1]),
                    (b.z = r[y + 2]),
                    b.normalize().multiplyScalar(x),
                    (r[y + 0] = b.x),
                    (r[y + 1] = b.y),
                    (r[y + 2] = b.z));
        }
        function c() {
            let x = new __ctx._t();
            for (let b = 0; b < r.length; b += 3) {
                ((x.x = r[b + 0]), (x.y = r[b + 1]), (x.z = r[b + 2]));
                let y = d(x) / 2 / Math.PI + 0.5, w = v(x) / Math.PI + 0.5;
                o.push(y, 1 - w);
            }
            (g(), f());
        }
        function f() {
            for (let x = 0; x < o.length; x += 6) {
                let b = o[x + 0], y = o[x + 2], w = o[x + 4], S = Math.max(b, y, w), M = Math.min(b, y, w);
                S > 0.9 &&
                    M < 0.1 &&
                    (b < 0.2 && (o[x + 0] += 1),
                        y < 0.2 && (o[x + 2] += 1),
                        w < 0.2 && (o[x + 4] += 1));
            }
        }
        function u(x) {
            r.push(x.x, x.y, x.z);
        }
        function p(x, b) {
            let y = x * 3;
            ((b.x = t[y + 0]), (b.y = t[y + 1]), (b.z = t[y + 2]));
        }
        function g() {
            let x = new __ctx._t(), b = new __ctx._t(), y = new __ctx._t(), w = new __ctx._t(), S = new __ctx.je(), M = new __ctx.je(), _ = new __ctx.je();
            for (let T = 0, E = 0; T < r.length; T += 9, E += 6) {
                (x.set(r[T + 0], r[T + 1], r[T + 2]),
                    b.set(r[T + 3], r[T + 4], r[T + 5]),
                    y.set(r[T + 6], r[T + 7], r[T + 8]),
                    S.set(o[E + 0], o[E + 1]),
                    M.set(o[E + 2], o[E + 3]),
                    _.set(o[E + 4], o[E + 5]),
                    w.copy(x).add(b).add(y).divideScalar(3));
                let k = d(w);
                (m(S, E + 0, x, k), m(M, E + 2, b, k), m(_, E + 4, y, k));
            }
        }
        function m(x, b, y, w) {
            (w < 0 && x.x === 1 && (o[b] = x.x - 1),
                y.x === 0 && y.z === 0 && (o[b] = w / 2 / Math.PI + 0.5));
        }
        function d(x) {
            return Math.atan2(x.z, -x.x);
        }
        function v(x) {
            return Math.atan2(-x.y, Math.sqrt(x.x * x.x + x.z * x.z));
        }
    }
    copy(t) {
        return (super.copy(t),
            (this.parameters = Object.assign({}, t.parameters)),
            this);
    }
    static fromJSON(t) {
        return new s(t.vertices, t.indices, t.radius, t.details);
    }
};
__ctx.Mc = class s extends nf {
    constructor(t = 1, e = 0) {
        let i = (1 + Math.sqrt(5)) / 2, n = [
            -1,
            i,
            0,
            1,
            i,
            0,
            -1,
            -i,
            0,
            1,
            -i,
            0,
            0,
            -1,
            i,
            0,
            1,
            i,
            0,
            -1,
            -i,
            0,
            1,
            -i,
            i,
            0,
            -1,
            i,
            0,
            1,
            -i,
            0,
            -1,
            -i,
            0,
            1,
        ], r = [
            0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4,
            11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3,
            8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
        ];
        (super(n, r, t, e),
            (this.type = "IcosahedronGeometry"),
            (this.parameters = { radius: t, detail: e }));
    }
    static fromJSON(t) {
        return new s(t.radius, t.detail);
    }
};
__ctx.Gs = class s extends __ctx.Ci {
    constructor(t = 1, e = 1, i = 1, n = 1) {
        (super(),
            (this.type = "PlaneGeometry"),
            (this.parameters = {
                width: t,
                height: e,
                widthSegments: i,
                heightSegments: n,
            }));
        let r = t / 2, o = e / 2, a = Math.floor(i), l = Math.floor(n), h = a + 1, c = l + 1, f = t / a, u = e / l, p = [], g = [], m = [], d = [];
        for (let v = 0; v < c; v++) {
            let x = v * u - o;
            for (let b = 0; b < h; b++) {
                let y = b * f - r;
                (g.push(y, -x, 0), m.push(0, 0, 1), d.push(b / a), d.push(1 - v / l));
            }
        }
        for (let v = 0; v < l; v++)
            for (let x = 0; x < a; x++) {
                let b = x + h * v, y = x + h * (v + 1), w = x + 1 + h * (v + 1), S = x + 1 + h * v;
                (p.push(b, y, S), p.push(y, w, S));
            }
        (this.setIndex(p),
            this.setAttribute("position", new mn(g, 3)),
            this.setAttribute("normal", new mn(m, 3)),
            this.setAttribute("uv", new mn(d, 2)));
    }
    copy(t) {
        return (super.copy(t),
            (this.parameters = Object.assign({}, t.parameters)),
            this);
    }
    static fromJSON(t) {
        return new s(t.width, t.height, t.widthSegments, t.heightSegments);
    }
};
__ctx.Sc = class s extends __ctx.Ci {
    constructor(t = 1, e = 32, i = 16, n = 0, r = Math.PI * 2, o = 0, a = Math.PI) {
        (super(),
            (this.type = "SphereGeometry"),
            (this.parameters = {
                radius: t,
                widthSegments: e,
                heightSegments: i,
                phiStart: n,
                phiLength: r,
                thetaStart: o,
                thetaLength: a,
            }),
            (e = Math.max(3, Math.floor(e))),
            (i = Math.max(2, Math.floor(i))));
        let l = Math.min(o + a, Math.PI), h = 0, c = [], f = new __ctx._t(), u = new __ctx._t(), p = [], g = [], m = [], d = [];
        for (let v = 0; v <= i; v++) {
            let x = [], b = v / i, y = 0;
            v === 0 && o === 0
                ? (y = 0.5 / e)
                : v === i && l === Math.PI && (y = -0.5 / e);
            for (let w = 0; w <= e; w++) {
                let S = w / e;
                ((f.x = -t * Math.cos(n + S * r) * Math.sin(o + b * a)),
                    (f.y = t * Math.cos(o + b * a)),
                    (f.z = t * Math.sin(n + S * r) * Math.sin(o + b * a)),
                    g.push(f.x, f.y, f.z),
                    u.copy(f).normalize(),
                    m.push(u.x, u.y, u.z),
                    d.push(S + y, 1 - b),
                    x.push(h++));
            }
            c.push(x);
        }
        for (let v = 0; v < i; v++)
            for (let x = 0; x < e; x++) {
                let b = c[v][x + 1], y = c[v][x], w = c[v + 1][x], S = c[v + 1][x + 1];
                ((v !== 0 || o > 0) && p.push(b, y, S),
                    (v !== i - 1 || l < Math.PI) && p.push(y, w, S));
            }
        (this.setIndex(p),
            this.setAttribute("position", new mn(g, 3)),
            this.setAttribute("normal", new mn(m, 3)),
            this.setAttribute("uv", new mn(d, 2)));
    }
    copy(t) {
        return (super.copy(t),
            (this.parameters = Object.assign({}, t.parameters)),
            this);
    }
    static fromJSON(t) {
        return new s(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
    }
};
__ctx._c = class extends __ctx.Xi {
    constructor(t) {
        (super(t),
            (this.isRawShaderMaterial = !0),
            (this.type = "RawShaderMaterial"));
    }
};
__ctx.rn = class extends __ctx.ns {
    constructor(t) {
        (super(),
            (this.isMeshStandardMaterial = !0),
            (this.type = "MeshStandardMaterial"),
            (this.defines = { STANDARD: "" }),
            (this.color = new __ctx.Ae(16777215)),
            (this.roughness = 1),
            (this.metalness = 0),
            (this.map = null),
            (this.lightMap = null),
            (this.lightMapIntensity = 1),
            (this.aoMap = null),
            (this.aoMapIntensity = 1),
            (this.emissive = new __ctx.Ae(0)),
            (this.emissiveIntensity = 1),
            (this.emissiveMap = null),
            (this.bumpMap = null),
            (this.bumpScale = 1),
            (this.normalMap = null),
            (this.normalMapType = qp),
            (this.normalScale = new __ctx.je(1, 1)),
            (this.displacementMap = null),
            (this.displacementScale = 1),
            (this.displacementBias = 0),
            (this.roughnessMap = null),
            (this.metalnessMap = null),
            (this.alphaMap = null),
            (this.envMap = null),
            (this.envMapRotation = new __ctx.In()),
            (this.envMapIntensity = 1),
            (this.wireframe = !1),
            (this.wireframeLinewidth = 1),
            (this.wireframeLinecap = "round"),
            (this.wireframeLinejoin = "round"),
            (this.flatShading = !1),
            (this.fog = !0),
            this.setValues(t));
    }
    copy(t) {
        return (super.copy(t),
            (this.defines = { STANDARD: "" }),
            this.color.copy(t.color),
            (this.roughness = t.roughness),
            (this.metalness = t.metalness),
            (this.map = t.map),
            (this.lightMap = t.lightMap),
            (this.lightMapIntensity = t.lightMapIntensity),
            (this.aoMap = t.aoMap),
            (this.aoMapIntensity = t.aoMapIntensity),
            this.emissive.copy(t.emissive),
            (this.emissiveMap = t.emissiveMap),
            (this.emissiveIntensity = t.emissiveIntensity),
            (this.bumpMap = t.bumpMap),
            (this.bumpScale = t.bumpScale),
            (this.normalMap = t.normalMap),
            (this.normalMapType = t.normalMapType),
            this.normalScale.copy(t.normalScale),
            (this.displacementMap = t.displacementMap),
            (this.displacementScale = t.displacementScale),
            (this.displacementBias = t.displacementBias),
            (this.roughnessMap = t.roughnessMap),
            (this.metalnessMap = t.metalnessMap),
            (this.alphaMap = t.alphaMap),
            (this.envMap = t.envMap),
            this.envMapRotation.copy(t.envMapRotation),
            (this.envMapIntensity = t.envMapIntensity),
            (this.wireframe = t.wireframe),
            (this.wireframeLinewidth = t.wireframeLinewidth),
            (this.wireframeLinecap = t.wireframeLinecap),
            (this.wireframeLinejoin = t.wireframeLinejoin),
            (this.flatShading = t.flatShading),
            (this.fog = t.fog),
            this);
    }
};
__ctx.Mn = class extends __ctx.rn {
    constructor(t) {
        (super(),
            (this.isMeshPhysicalMaterial = !0),
            (this.defines = { STANDARD: "", PHYSICAL: "" }),
            (this.type = "MeshPhysicalMaterial"),
            (this.anisotropyRotation = 0),
            (this.anisotropyMap = null),
            (this.clearcoatMap = null),
            (this.clearcoatRoughness = 0),
            (this.clearcoatRoughnessMap = null),
            (this.clearcoatNormalScale = new __ctx.je(1, 1)),
            (this.clearcoatNormalMap = null),
            (this.ior = 1.5),
            Object.defineProperty(this, "reflectivity", {
                get: function () {
                    return oi((2.5 * (this.ior - 1)) / (this.ior + 1), 0, 1);
                },
                set: function (e) {
                    this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
                },
            }),
            (this.iridescenceMap = null),
            (this.iridescenceIOR = 1.3),
            (this.iridescenceThicknessRange = [100, 400]),
            (this.iridescenceThicknessMap = null),
            (this.sheenColor = new __ctx.Ae(0)),
            (this.sheenColorMap = null),
            (this.sheenRoughness = 1),
            (this.sheenRoughnessMap = null),
            (this.transmissionMap = null),
            (this.thickness = 0),
            (this.thicknessMap = null),
            (this.attenuationDistance = 1 / 0),
            (this.attenuationColor = new __ctx.Ae(1, 1, 1)),
            (this.specularIntensity = 1),
            (this.specularIntensityMap = null),
            (this.specularColor = new __ctx.Ae(1, 1, 1)),
            (this.specularColorMap = null),
            (this._anisotropy = 0),
            (this._clearcoat = 0),
            (this._dispersion = 0),
            (this._iridescence = 0),
            (this._sheen = 0),
            (this._transmission = 0),
            this.setValues(t));
    }
    get anisotropy() {
        return this._anisotropy;
    }
    set anisotropy(t) {
        (this._anisotropy > 0 != t > 0 && this.version++,
            (this._anisotropy = t));
    }
    get clearcoat() {
        return this._clearcoat;
    }
    set clearcoat(t) {
        (this._clearcoat > 0 != t > 0 && this.version++, (this._clearcoat = t));
    }
    get iridescence() {
        return this._iridescence;
    }
    set iridescence(t) {
        (this._iridescence > 0 != t > 0 && this.version++,
            (this._iridescence = t));
    }
    get dispersion() {
        return this._dispersion;
    }
    set dispersion(t) {
        (this._dispersion > 0 != t > 0 && this.version++,
            (this._dispersion = t));
    }
    get sheen() {
        return this._sheen;
    }
    set sheen(t) {
        (this._sheen > 0 != t > 0 && this.version++, (this._sheen = t));
    }
    get transmission() {
        return this._transmission;
    }
    set transmission(t) {
        (this._transmission > 0 != t > 0 && this.version++,
            (this._transmission = t));
    }
    copy(t) {
        return (super.copy(t),
            (this.defines = { STANDARD: "", PHYSICAL: "" }),
            (this.anisotropy = t.anisotropy),
            (this.anisotropyRotation = t.anisotropyRotation),
            (this.anisotropyMap = t.anisotropyMap),
            (this.clearcoat = t.clearcoat),
            (this.clearcoatMap = t.clearcoatMap),
            (this.clearcoatRoughness = t.clearcoatRoughness),
            (this.clearcoatRoughnessMap = t.clearcoatRoughnessMap),
            (this.clearcoatNormalMap = t.clearcoatNormalMap),
            this.clearcoatNormalScale.copy(t.clearcoatNormalScale),
            (this.dispersion = t.dispersion),
            (this.ior = t.ior),
            (this.iridescence = t.iridescence),
            (this.iridescenceMap = t.iridescenceMap),
            (this.iridescenceIOR = t.iridescenceIOR),
            (this.iridescenceThicknessRange = [...t.iridescenceThicknessRange]),
            (this.iridescenceThicknessMap = t.iridescenceThicknessMap),
            (this.sheen = t.sheen),
            this.sheenColor.copy(t.sheenColor),
            (this.sheenColorMap = t.sheenColorMap),
            (this.sheenRoughness = t.sheenRoughness),
            (this.sheenRoughnessMap = t.sheenRoughnessMap),
            (this.transmission = t.transmission),
            (this.transmissionMap = t.transmissionMap),
            (this.thickness = t.thickness),
            (this.thicknessMap = t.thicknessMap),
            (this.attenuationDistance = t.attenuationDistance),
            this.attenuationColor.copy(t.attenuationColor),
            (this.specularIntensity = t.specularIntensity),
            (this.specularIntensityMap = t.specularIntensityMap),
            this.specularColor.copy(t.specularColor),
            (this.specularColorMap = t.specularColorMap),
            this);
    }
};
__ctx.bo = class extends __ctx.ns {
    constructor(t) {
        (super(),
            (this.isMeshDepthMaterial = !0),
            (this.type = "MeshDepthMaterial"),
            (this.depthPacking = Fg),
            (this.map = null),
            (this.alphaMap = null),
            (this.displacementMap = null),
            (this.displacementScale = 1),
            (this.displacementBias = 0),
            (this.wireframe = !1),
            (this.wireframeLinewidth = 1),
            this.setValues(t));
    }
    copy(t) {
        return (super.copy(t),
            (this.depthPacking = t.depthPacking),
            (this.map = t.map),
            (this.alphaMap = t.alphaMap),
            (this.displacementMap = t.displacementMap),
            (this.displacementScale = t.displacementScale),
            (this.displacementBias = t.displacementBias),
            (this.wireframe = t.wireframe),
            (this.wireframeLinewidth = t.wireframeLinewidth),
            this);
    }
};
var sf = class extends __ctx.ns {
    constructor(t) {
        (super(),
            (this.isMeshDistanceMaterial = !0),
            (this.type = "MeshDistanceMaterial"),
            (this.map = null),
            (this.alphaMap = null),
            (this.displacementMap = null),
            (this.displacementScale = 1),
            (this.displacementBias = 0),
            this.setValues(t));
    }
    copy(t) {
        return (super.copy(t),
            (this.map = t.map),
            (this.alphaMap = t.alphaMap),
            (this.displacementMap = t.displacementMap),
            (this.displacementScale = t.displacementScale),
            (this.displacementBias = t.displacementBias),
            this);
    }
};
function Yh(s, t) {
    return !s || s.constructor === t
        ? s
        : typeof t.BYTES_PER_ELEMENT == "number"
            ? new t(s)
            : Array.prototype.slice.call(s);
}
function yw(s) {
    return ArrayBuffer.isView(s) && !(s instanceof DataView);
}
function bw(s) {
    function t(n, r) {
        return s[n] - s[r];
    }
    let e = s.length, i = new Array(e);
    for (let n = 0; n !== e; ++n)
        i[n] = n;
    return (i.sort(t), i);
}
function ng(s, t, e) {
    let i = s.length, n = new s.constructor(i);
    for (let r = 0, o = 0; o !== i; ++r) {
        let a = e[r] * t;
        for (let l = 0; l !== t; ++l)
            n[o++] = s[a + l];
    }
    return n;
}
function Xg(s, t, e, i) {
    let n = 1, r = s[0];
    for (; r !== void 0 && r[i] === void 0;)
        r = s[n++];
    if (r === void 0)
        return;
    let o = r[i];
    if (o !== void 0)
        if (Array.isArray(o))
            do
                ((o = r[i]),
                    o !== void 0 && (t.push(r.time), e.push(...o)),
                    (r = s[n++]));
            while (r !== void 0);
        else if (o.toArray !== void 0)
            do
                ((o = r[i]),
                    o !== void 0 && (t.push(r.time), o.toArray(e, e.length)),
                    (r = s[n++]));
            while (r !== void 0);
        else
            do
                ((o = r[i]),
                    o !== void 0 && (t.push(r.time), e.push(o)),
                    (r = s[n++]));
            while (r !== void 0);
}
__ctx.qr = class {
    constructor(t, e, i, n) {
        ((this.parameterPositions = t),
            (this._cachedIndex = 0),
            (this.resultBuffer = n !== void 0 ? n : new e.constructor(i)),
            (this.sampleValues = e),
            (this.valueSize = i),
            (this.settings = null),
            (this.DefaultSettings_ = {}));
    }
    evaluate(t) {
        let e = this.parameterPositions, i = this._cachedIndex, n = e[i], r = e[i - 1];
        i: {
            t: {
                let o;
                e: {
                    n: if (!(t < n)) {
                        for (let a = i + 2;;) {
                            if (n === void 0) {
                                if (t < r)
                                    break n;
                                return ((i = e.length),
                                    (this._cachedIndex = i),
                                    this.copySampleValue_(i - 1));
                            }
                            if (i === a)
                                break;
                            if (((r = n), (n = e[++i]), t < n))
                                break t;
                        }
                        o = e.length;
                        break e;
                    }
                    if (!(t >= r)) {
                        let a = e[1];
                        t < a && ((i = 2), (r = a));
                        for (let l = i - 2;;) {
                            if (r === void 0)
                                return ((this._cachedIndex = 0), this.copySampleValue_(0));
                            if (i === l)
                                break;
                            if (((n = r), (r = e[--i - 1]), t >= r))
                                break t;
                        }
                        ((o = i), (i = 0));
                        break e;
                    }
                    break i;
                }
                for (; i < o;) {
                    let a = (i + o) >>> 1;
                    t < e[a] ? (o = a) : (i = a + 1);
                }
                if (((n = e[i]), (r = e[i - 1]), r === void 0))
                    return ((this._cachedIndex = 0), this.copySampleValue_(0));
                if (n === void 0)
                    return ((i = e.length),
                        (this._cachedIndex = i),
                        this.copySampleValue_(i - 1));
            }
            ((this._cachedIndex = i), this.intervalChanged_(i, r, n));
        }
        return this.interpolate_(i, r, t, n);
    }
    getSettings_() {
        return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(t) {
        let e = this.resultBuffer, i = this.sampleValues, n = this.valueSize, r = t * n;
        for (let o = 0; o !== n; ++o)
            e[o] = i[r + o];
        return e;
    }
    interpolate_() {
        throw new Error("call to abstract method");
    }
    intervalChanged_() { }
};
var rf = class extends __ctx.qr {
    constructor(t, e, i, n) {
        (super(t, e, i, n),
            (this._weightPrev = -0),
            (this._offsetPrev = -0),
            (this._weightNext = -0),
            (this._offsetNext = -0),
            (this.DefaultSettings_ = { endingStart: wp, endingEnd: wp }));
    }
    intervalChanged_(t, e, i) {
        let n = this.parameterPositions, r = t - 2, o = t + 1, a = n[r], l = n[o];
        if (a === void 0)
            switch (this.getSettings_().endingStart) {
                case Mp:
                    ((r = t), (a = 2 * e - i));
                    break;
                case Sp:
                    ((r = n.length - 2), (a = e + n[r] - n[r + 1]));
                    break;
                default:
                    ((r = t), (a = i));
            }
        if (l === void 0)
            switch (this.getSettings_().endingEnd) {
                case Mp:
                    ((o = t), (l = 2 * i - e));
                    break;
                case Sp:
                    ((o = 1), (l = i + n[1] - n[0]));
                    break;
                default:
                    ((o = t - 1), (l = e));
            }
        let h = (i - e) * 0.5, c = this.valueSize;
        ((this._weightPrev = h / (e - a)),
            (this._weightNext = h / (l - i)),
            (this._offsetPrev = r * c),
            (this._offsetNext = o * c));
    }
    interpolate_(t, e, i, n) {
        let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = t * a, h = l - a, c = this._offsetPrev, f = this._offsetNext, u = this._weightPrev, p = this._weightNext, g = (i - e) / (n - e), m = g * g, d = m * g, v = -u * d + 2 * u * m - u * g, x = (1 + u) * d + (-1.5 - 2 * u) * m + (-0.5 + u) * g + 1, b = (-1 - p) * d + (1.5 + p) * m + 0.5 * g, y = p * d - p * m;
        for (let w = 0; w !== a; ++w)
            r[w] = v * o[c + w] + x * o[h + w] + b * o[l + w] + y * o[f + w];
        return r;
    }
}, of = class extends __ctx.qr {
    constructor(t, e, i, n) {
        super(t, e, i, n);
    }
    interpolate_(t, e, i, n) {
        let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = t * a, h = l - a, c = (i - e) / (n - e), f = 1 - c;
        for (let u = 0; u !== a; ++u)
            r[u] = o[h + u] * f + o[l + u] * c;
        return r;
    }
}, af = class extends __ctx.qr {
    constructor(t, e, i, n) {
        super(t, e, i, n);
    }
    interpolate_(t) {
        return this.copySampleValue_(t - 1);
    }
}, ss = class {
    constructor(t, e, i, n) {
        if (t === void 0)
            throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (e === void 0 || e.length === 0)
            throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
        ((this.name = t),
            (this.times = Yh(e, this.TimeBufferType)),
            (this.values = Yh(i, this.ValueBufferType)),
            this.setInterpolation(n || this.DefaultInterpolation));
    }
    static toJSON(t) {
        let e = t.constructor, i;
        if (e.toJSON !== this.toJSON)
            i = e.toJSON(t);
        else {
            i = {
                name: t.name,
                times: Yh(t.times, Array),
                values: Yh(t.values, Array),
            };
            let n = t.getInterpolation();
            n !== t.DefaultInterpolation && (i.interpolation = n);
        }
        return ((i.type = t.ValueTypeName), i);
    }
    InterpolantFactoryMethodDiscrete(t) {
        return new af(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodLinear(t) {
        return new of(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodSmooth(t) {
        return new rf(this.times, this.values, this.getValueSize(), t);
    }
    setInterpolation(t) {
        let e;
        switch (t) {
            case __ctx.Yo:
                e = this.InterpolantFactoryMethodDiscrete;
                break;
            case __ctx.Ko:
                e = this.InterpolantFactoryMethodLinear;
                break;
            case Kh:
                e = this.InterpolantFactoryMethodSmooth;
                break;
        }
        if (e === void 0) {
            let i = "unsupported interpolation for " +
                this.ValueTypeName +
                " keyframe track named " +
                this.name;
            if (this.createInterpolant === void 0)
                if (t !== this.DefaultInterpolation)
                    this.setInterpolation(this.DefaultInterpolation);
                else
                    throw new Error(i);
            return (console.warn("THREE.KeyframeTrack:", i), this);
        }
        return ((this.createInterpolant = e), this);
    }
    getInterpolation() {
        switch (this.createInterpolant) {
            case this.InterpolantFactoryMethodDiscrete:
                return __ctx.Yo;
            case this.InterpolantFactoryMethodLinear:
                return __ctx.Ko;
            case this.InterpolantFactoryMethodSmooth:
                return Kh;
        }
    }
    getValueSize() {
        return this.values.length / this.times.length;
    }
    shift(t) {
        if (t !== 0) {
            let e = this.times;
            for (let i = 0, n = e.length; i !== n; ++i)
                e[i] += t;
        }
        return this;
    }
    scale(t) {
        if (t !== 1) {
            let e = this.times;
            for (let i = 0, n = e.length; i !== n; ++i)
                e[i] *= t;
        }
        return this;
    }
    trim(t, e) {
        let i = this.times, n = i.length, r = 0, o = n - 1;
        for (; r !== n && i[r] < t;)
            ++r;
        for (; o !== -1 && i[o] > e;)
            --o;
        if ((++o, r !== 0 || o !== n)) {
            r >= o && ((o = Math.max(o, 1)), (r = o - 1));
            let a = this.getValueSize();
            ((this.times = i.slice(r, o)),
                (this.values = this.values.slice(r * a, o * a)));
        }
        return this;
    }
    validate() {
        let t = !0, e = this.getValueSize();
        e - Math.floor(e) !== 0 &&
            (console.error("THREE.KeyframeTrack: Invalid value size in track.", this),
                (t = !1));
        let i = this.times, n = this.values, r = i.length;
        r === 0 &&
            (console.error("THREE.KeyframeTrack: Track is empty.", this),
                (t = !1));
        let o = null;
        for (let a = 0; a !== r; a++) {
            let l = i[a];
            if (typeof l == "number" && isNaN(l)) {
                (console.error("THREE.KeyframeTrack: Time is not a valid number.", this, a, l),
                    (t = !1));
                break;
            }
            if (o !== null && o > l) {
                (console.error("THREE.KeyframeTrack: Out of order keys.", this, a, l, o),
                    (t = !1));
                break;
            }
            o = l;
        }
        if (n !== void 0 && yw(n))
            for (let a = 0, l = n.length; a !== l; ++a) {
                let h = n[a];
                if (isNaN(h)) {
                    (console.error("THREE.KeyframeTrack: Value is not a valid number.", this, a, h),
                        (t = !1));
                    break;
                }
            }
        return t;
    }
    optimize() {
        let t = this.times.slice(), e = this.values.slice(), i = this.getValueSize(), n = this.getInterpolation() === Kh, r = t.length - 1, o = 1;
        for (let a = 1; a < r; ++a) {
            let l = !1, h = t[a], c = t[a + 1];
            if (h !== c && (a !== 1 || h !== t[0]))
                if (n)
                    l = !0;
                else {
                    let f = a * i, u = f - i, p = f + i;
                    for (let g = 0; g !== i; ++g) {
                        let m = e[f + g];
                        if (m !== e[u + g] || m !== e[p + g]) {
                            l = !0;
                            break;
                        }
                    }
                }
            if (l) {
                if (a !== o) {
                    t[o] = t[a];
                    let f = a * i, u = o * i;
                    for (let p = 0; p !== i; ++p)
                        e[u + p] = e[f + p];
                }
                ++o;
            }
        }
        if (r > 0) {
            t[o] = t[r];
            for (let a = r * i, l = o * i, h = 0; h !== i; ++h)
                e[l + h] = e[a + h];
            ++o;
        }
        return (o !== t.length
            ? ((this.times = t.slice(0, o)), (this.values = e.slice(0, o * i)))
            : ((this.times = t), (this.values = e)),
            this);
    }
    clone() {
        let t = this.times.slice(), e = this.values.slice(), i = this.constructor, n = new i(this.name, t, e);
        return ((n.createInterpolant = this.createInterpolant), n);
    }
};
ss.prototype.ValueTypeName = "";
ss.prototype.TimeBufferType = Float32Array;
ss.prototype.ValueBufferType = Float32Array;
ss.prototype.DefaultInterpolation = __ctx.Ko;
var Gr = class extends ss {
    constructor(t, e, i) {
        super(t, e, i);
    }
};
Gr.prototype.ValueTypeName = "bool";
Gr.prototype.ValueBufferType = Array;
Gr.prototype.DefaultInterpolation = __ctx.Yo;
Gr.prototype.InterpolantFactoryMethodLinear = void 0;
Gr.prototype.InterpolantFactoryMethodSmooth = void 0;
var Ec = class extends ss {
    constructor(t, e, i, n) {
        super(t, e, i, n);
    }
};
Ec.prototype.ValueTypeName = "color";
__ctx.sr = class extends ss {
    constructor(t, e, i, n) {
        super(t, e, i, n);
    }
};
__ctx.sr.prototype.ValueTypeName = "number";
var lf = class extends __ctx.qr {
    constructor(t, e, i, n) {
        super(t, e, i, n);
    }
    interpolate_(t, e, i, n) {
        let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = (i - e) / (n - e), h = t * a;
        for (let c = h + a; h !== c; h += 4)
            __ctx.vi.slerpFlat(r, 0, o, h - a, o, h, l);
        return r;
    }
};
__ctx.rr = class extends ss {
    constructor(t, e, i, n) {
        super(t, e, i, n);
    }
    InterpolantFactoryMethodLinear(t) {
        return new lf(this.times, this.values, this.getValueSize(), t);
    }
};
__ctx.rr.prototype.ValueTypeName = "quaternion";
__ctx.rr.prototype.InterpolantFactoryMethodSmooth = void 0;
var Xr = class extends ss {
    constructor(t, e, i) {
        super(t, e, i);
    }
};
Xr.prototype.ValueTypeName = "string";
Xr.prototype.ValueBufferType = Array;
Xr.prototype.DefaultInterpolation = __ctx.Yo;
Xr.prototype.InterpolantFactoryMethodLinear = void 0;
Xr.prototype.InterpolantFactoryMethodSmooth = void 0;
__ctx.or = class extends ss {
    constructor(t, e, i, n) {
        super(t, e, i, n);
    }
};
__ctx.or.prototype.ValueTypeName = "vector";
__ctx.Tc = class {
    constructor(t = "", e = -1, i = [], n = zg) {
        ((this.name = t),
            (this.tracks = i),
            (this.duration = e),
            (this.blendMode = n),
            (this.uuid = Ws()),
            (this.userData = {}),
            this.duration < 0 && this.resetDuration());
    }
    static parse(t) {
        let e = [], i = t.tracks, n = 1 / (t.fps || 1);
        for (let o = 0, a = i.length; o !== a; ++o)
            e.push(Mw(i[o]).scale(n));
        let r = new this(t.name, t.duration, e, t.blendMode);
        return ((r.uuid = t.uuid),
            (r.userData = JSON.parse(t.userData || "{}")),
            r);
    }
    static toJSON(t) {
        let e = [], i = t.tracks, n = {
            name: t.name,
            duration: t.duration,
            tracks: e,
            uuid: t.uuid,
            blendMode: t.blendMode,
            userData: JSON.stringify(t.userData),
        };
        for (let r = 0, o = i.length; r !== o; ++r)
            e.push(ss.toJSON(i[r]));
        return n;
    }
    static CreateFromMorphTargetSequence(t, e, i, n) {
        let r = e.length, o = [];
        for (let a = 0; a < r; a++) {
            let l = [], h = [];
            (l.push((a + r - 1) % r, a, (a + 1) % r), h.push(0, 1, 0));
            let c = bw(l);
            ((l = ng(l, 1, c)),
                (h = ng(h, 1, c)),
                !n && l[0] === 0 && (l.push(r), h.push(h[0])),
                o.push(new __ctx.sr(".morphTargetInfluences[" + e[a].name + "]", l, h).scale(1 / i)));
        }
        return new this(t, -1, o);
    }
    static findByName(t, e) {
        let i = t;
        if (!Array.isArray(t)) {
            let n = t;
            i = (n.geometry && n.geometry.animations) || n.animations;
        }
        for (let n = 0; n < i.length; n++)
            if (i[n].name === e)
                return i[n];
        return null;
    }
    static CreateClipsFromMorphTargetSequences(t, e, i) {
        let n = {}, r = /^([\w-]*?)([\d]+)$/;
        for (let a = 0, l = t.length; a < l; a++) {
            let h = t[a], c = h.name.match(r);
            if (c && c.length > 1) {
                let f = c[1], u = n[f];
                (u || (n[f] = u = []), u.push(h));
            }
        }
        let o = [];
        for (let a in n)
            o.push(this.CreateFromMorphTargetSequence(a, n[a], e, i));
        return o;
    }
    static parseAnimation(t, e) {
        if ((console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),
            !t))
            return (console.error("THREE.AnimationClip: No animation in JSONLoader data."),
                null);
        let i = function (f, u, p, g, m) {
            if (p.length !== 0) {
                let d = [], v = [];
                (Xg(p, d, v, g), d.length !== 0 && m.push(new f(u, d, v)));
            }
        }, n = [], r = t.name || "default", o = t.fps || 30, a = t.blendMode, l = t.length || -1, h = t.hierarchy || [];
        for (let f = 0; f < h.length; f++) {
            let u = h[f].keys;
            if (!(!u || u.length === 0))
                if (u[0].morphTargets) {
                    let p = {}, g;
                    for (g = 0; g < u.length; g++)
                        if (u[g].morphTargets)
                            for (let m = 0; m < u[g].morphTargets.length; m++)
                                p[u[g].morphTargets[m]] = -1;
                    for (let m in p) {
                        let d = [], v = [];
                        for (let x = 0; x !== u[g].morphTargets.length; ++x) {
                            let b = u[g];
                            (d.push(b.time), v.push(b.morphTarget === m ? 1 : 0));
                        }
                        n.push(new __ctx.sr(".morphTargetInfluence[" + m + "]", d, v));
                    }
                    l = p.length * o;
                }
                else {
                    let p = ".bones[" + e[f].name + "]";
                    (i(__ctx.or, p + ".position", u, "pos", n),
                        i(__ctx.rr, p + ".quaternion", u, "rot", n),
                        i(__ctx.or, p + ".scale", u, "scl", n));
                }
        }
        return n.length === 0 ? null : new this(r, l, n, a);
    }
    resetDuration() {
        let t = this.tracks, e = 0;
        for (let i = 0, n = t.length; i !== n; ++i) {
            let r = this.tracks[i];
            e = Math.max(e, r.times[r.times.length - 1]);
        }
        return ((this.duration = e), this);
    }
    trim() {
        for (let t = 0; t < this.tracks.length; t++)
            this.tracks[t].trim(0, this.duration);
        return this;
    }
    validate() {
        let t = !0;
        for (let e = 0; e < this.tracks.length; e++)
            t = t && this.tracks[e].validate();
        return t;
    }
    optimize() {
        for (let t = 0; t < this.tracks.length; t++)
            this.tracks[t].optimize();
        return this;
    }
    clone() {
        let t = [];
        for (let i = 0; i < this.tracks.length; i++)
            t.push(this.tracks[i].clone());
        let e = new this.constructor(this.name, this.duration, t, this.blendMode);
        return ((e.userData = JSON.parse(JSON.stringify(this.userData))), e);
    }
    toJSON() {
        return this.constructor.toJSON(this);
    }
};
function ww(s) {
    switch (s.toLowerCase()) {
        case "scalar":
        case "double":
        case "float":
        case "number":
        case "integer":
            return __ctx.sr;
        case "vector":
        case "vector2":
        case "vector3":
        case "vector4":
            return __ctx.or;
        case "color":
            return Ec;
        case "quaternion":
            return __ctx.rr;
        case "bool":
        case "boolean":
            return Gr;
        case "string":
            return Xr;
    }
    throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + s);
}
function Mw(s) {
    if (s.type === void 0)
        throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
    let t = ww(s.type);
    if (s.times === void 0) {
        let e = [], i = [];
        (Xg(s.keys, e, i, "value"), (s.times = e), (s.values = i));
    }
    return t.parse !== void 0
        ? t.parse(s)
        : new t(s.name, s.times, s.values, s.interpolation);
}
var ir = {
    enabled: !1,
    files: {},
    add: function (s, t) {
        this.enabled !== !1 && (this.files[s] = t);
    },
    get: function (s) {
        if (this.enabled !== !1)
            return this.files[s];
    },
    remove: function (s) {
        delete this.files[s];
    },
    clear: function () {
        this.files = {};
    },
}, cf = class {
    constructor(t, e, i) {
        let n = this, r = !1, o = 0, a = 0, l, h = [];
        ((this.onStart = void 0),
            (this.onLoad = t),
            (this.onProgress = e),
            (this.onError = i),
            (this.abortController = new AbortController()),
            (this.itemStart = function (c) {
                (a++,
                    r === !1 && n.onStart !== void 0 && n.onStart(c, o, a),
                    (r = !0));
            }),
            (this.itemEnd = function (c) {
                (o++,
                    n.onProgress !== void 0 && n.onProgress(c, o, a),
                    o === a && ((r = !1), n.onLoad !== void 0 && n.onLoad()));
            }),
            (this.itemError = function (c) {
                n.onError !== void 0 && n.onError(c);
            }),
            (this.resolveURL = function (c) {
                return l ? l(c) : c;
            }),
            (this.setURLModifier = function (c) {
                return ((l = c), this);
            }),
            (this.addHandler = function (c, f) {
                return (h.push(c, f), this);
            }),
            (this.removeHandler = function (c) {
                let f = h.indexOf(c);
                return (f !== -1 && h.splice(f, 2), this);
            }),
            (this.getHandler = function (c) {
                for (let f = 0, u = h.length; f < u; f += 2) {
                    let p = h[f], g = h[f + 1];
                    if ((p.global && (p.lastIndex = 0), p.test(c)))
                        return g;
                }
                return null;
            }),
            (this.abort = function () {
                return (this.abortController.abort(),
                    (this.abortController = new AbortController()),
                    this);
            }));
    }
}, jg = new cf();
__ctx.ar = class {
    constructor(t) {
        ((this.manager = t !== void 0 ? t : jg),
            (this.crossOrigin = "anonymous"),
            (this.withCredentials = !1),
            (this.path = ""),
            (this.resourcePath = ""),
            (this.requestHeader = {}));
    }
    load() { }
    loadAsync(t, e) {
        let i = this;
        return new Promise(function (n, r) {
            i.load(t, n, e, r);
        });
    }
    parse() { }
    setCrossOrigin(t) {
        return ((this.crossOrigin = t), this);
    }
    setWithCredentials(t) {
        return ((this.withCredentials = t), this);
    }
    setPath(t) {
        return ((this.path = t), this);
    }
    setResourcePath(t) {
        return ((this.resourcePath = t), this);
    }
    setRequestHeader(t) {
        return ((this.requestHeader = t), this);
    }
    abort() {
        return this;
    }
};
__ctx.ar.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Nr = {}, Tp = class extends Error {
    constructor(t, e) {
        (super(t), (this.response = e));
    }
};
__ctx.tl = class extends __ctx.ar {
    constructor(t) {
        (super(t),
            (this.mimeType = ""),
            (this.responseType = ""),
            (this._abortController = new AbortController()));
    }
    load(t, e, i, n) {
        (t === void 0 && (t = ""),
            this.path !== void 0 && (t = this.path + t),
            (t = this.manager.resolveURL(t)));
        let r = ir.get(`file:${t}`);
        if (r !== void 0)
            return (this.manager.itemStart(t),
                setTimeout(() => {
                    (e && e(r), this.manager.itemEnd(t));
                }, 0),
                r);
        if (Nr[t] !== void 0) {
            Nr[t].push({ onLoad: e, onProgress: i, onError: n });
            return;
        }
        ((Nr[t] = []), Nr[t].push({ onLoad: e, onProgress: i, onError: n }));
        let o = new Request(t, {
            headers: new Headers(this.requestHeader),
            credentials: this.withCredentials ? "include" : "same-origin",
            signal: typeof AbortSignal.any == "function"
                ? AbortSignal.any([
                    this._abortController.signal,
                    this.manager.abortController.signal,
                ])
                : this._abortController.signal,
        }), a = this.mimeType, l = this.responseType;
        (fetch(o)
            .then((h) => {
            if (h.status === 200 || h.status === 0) {
                if ((h.status === 0 &&
                    console.warn("THREE.FileLoader: HTTP Status 0 received."),
                    typeof ReadableStream > "u" ||
                        h.body === void 0 ||
                        h.body.getReader === void 0))
                    return h;
                let c = Nr[t], f = h.body.getReader(), u = h.headers.get("X-File-Size") ||
                    h.headers.get("Content-Length"), p = u ? parseInt(u) : 0, g = p !== 0, m = 0, d = new ReadableStream({
                    start(v) {
                        x();
                        function x() {
                            f.read().then(({ done: b, value: y }) => {
                                if (b)
                                    v.close();
                                else {
                                    m += y.byteLength;
                                    let w = new ProgressEvent("progress", {
                                        lengthComputable: g,
                                        loaded: m,
                                        total: p,
                                    });
                                    for (let S = 0, M = c.length; S < M; S++) {
                                        let _ = c[S];
                                        _.onProgress && _.onProgress(w);
                                    }
                                    (v.enqueue(y), x());
                                }
                            }, (b) => {
                                v.error(b);
                            });
                        }
                    },
                });
                return new Response(d);
            }
            else
                throw new Tp(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`, h);
        })
            .then((h) => {
            switch (l) {
                case "arraybuffer":
                    return h.arrayBuffer();
                case "blob":
                    return h.blob();
                case "document":
                    return h
                        .text()
                        .then((c) => new DOMParser().parseFromString(c, a));
                case "json":
                    return h.json();
                default:
                    if (a === "")
                        return h.text();
                    {
                        let f = /charset="?([^;"\s]*)"?/i.exec(a), u = f && f[1] ? f[1].toLowerCase() : void 0, p = new TextDecoder(u);
                        return h.arrayBuffer().then((g) => p.decode(g));
                    }
            }
        })
            .then((h) => {
            ir.add(`file:${t}`, h);
            let c = Nr[t];
            delete Nr[t];
            for (let f = 0, u = c.length; f < u; f++) {
                let p = c[f];
                p.onLoad && p.onLoad(h);
            }
        })
            .catch((h) => {
            let c = Nr[t];
            if (c === void 0)
                throw (this.manager.itemError(t), h);
            delete Nr[t];
            for (let f = 0, u = c.length; f < u; f++) {
                let p = c[f];
                p.onError && p.onError(h);
            }
            this.manager.itemError(t);
        })
            .finally(() => {
            this.manager.itemEnd(t);
        }),
            this.manager.itemStart(t));
    }
    setResponseType(t) {
        return ((this.responseType = t), this);
    }
    setMimeType(t) {
        return ((this.mimeType = t), this);
    }
    abort() {
        return (this._abortController.abort(),
            (this._abortController = new AbortController()),
            this);
    }
};
var Ba = new WeakMap(), hf = class extends __ctx.ar {
    constructor(t) {
        super(t);
    }
    load(t, e, i, n) {
        (this.path !== void 0 && (t = this.path + t),
            (t = this.manager.resolveURL(t)));
        let r = this, o = ir.get(`image:${t}`);
        if (o !== void 0) {
            if (o.complete === !0)
                (r.manager.itemStart(t),
                    setTimeout(function () {
                        (e && e(o), r.manager.itemEnd(t));
                    }, 0));
            else {
                let f = Ba.get(o);
                (f === void 0 && ((f = []), Ba.set(o, f)),
                    f.push({ onLoad: e, onError: n }));
            }
            return o;
        }
        let a = qa("img");
        function l() {
            (c(), e && e(this));
            let f = Ba.get(this) || [];
            for (let u = 0; u < f.length; u++) {
                let p = f[u];
                p.onLoad && p.onLoad(this);
            }
            (Ba.delete(this), r.manager.itemEnd(t));
        }
        function h(f) {
            (c(), n && n(f), ir.remove(`image:${t}`));
            let u = Ba.get(this) || [];
            for (let p = 0; p < u.length; p++) {
                let g = u[p];
                g.onError && g.onError(f);
            }
            (Ba.delete(this), r.manager.itemError(t), r.manager.itemEnd(t));
        }
        function c() {
            (a.removeEventListener("load", l, !1),
                a.removeEventListener("error", h, !1));
        }
        return (a.addEventListener("load", l, !1),
            a.addEventListener("error", h, !1),
            t.slice(0, 5) !== "data:" &&
                this.crossOrigin !== void 0 &&
                (a.crossOrigin = this.crossOrigin),
            ir.add(`image:${t}`, a),
            r.manager.itemStart(t),
            (a.src = t),
            a);
    }
};
__ctx.Ac = class extends __ctx.ar {
    constructor(t) {
        super(t);
    }
    load(t, e, i, n) {
        let r = new __ctx.en(), o = new hf(this.manager);
        return (o.setCrossOrigin(this.crossOrigin),
            o.setPath(this.path),
            o.load(t, function (a) {
                ((r.image = a), (r.needsUpdate = !0), e !== void 0 && e(r));
            }, i, n),
            r);
    }
};
var el = class extends __ctx.Vi {
    constructor(t, e = 1) {
        (super(),
            (this.isLight = !0),
            (this.type = "Light"),
            (this.color = new __ctx.Ae(t)),
            (this.intensity = e));
    }
    dispose() { }
    copy(t, e) {
        return (super.copy(t, e),
            this.color.copy(t.color),
            (this.intensity = t.intensity),
            this);
    }
    toJSON(t) {
        let e = super.toJSON(t);
        return ((e.object.color = this.color.getHex()),
            (e.object.intensity = this.intensity),
            this.groundColor !== void 0 &&
                (e.object.groundColor = this.groundColor.getHex()),
            this.distance !== void 0 && (e.object.distance = this.distance),
            this.angle !== void 0 && (e.object.angle = this.angle),
            this.decay !== void 0 && (e.object.decay = this.decay),
            this.penumbra !== void 0 && (e.object.penumbra = this.penumbra),
            this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()),
            this.target !== void 0 && (e.object.target = this.target.uuid),
            e);
    }
};
var vp = new __ctx.Pe(), sg = new __ctx._t(), rg = new __ctx._t(), Rc = class {
    constructor(t) {
        ((this.camera = t),
            (this.intensity = 1),
            (this.bias = 0),
            (this.normalBias = 0),
            (this.radius = 1),
            (this.blurSamples = 8),
            (this.mapSize = new __ctx.je(512, 512)),
            (this.mapType = __ctx.Sn),
            (this.map = null),
            (this.mapPass = null),
            (this.matrix = new __ctx.Pe()),
            (this.autoUpdate = !0),
            (this.needsUpdate = !1),
            (this._frustum = new __ctx.yo()),
            (this._frameExtents = new __ctx.je(1, 1)),
            (this._viewportCount = 1),
            (this._viewports = [new __ctx.We(0, 0, 1, 1)]));
    }
    getViewportCount() {
        return this._viewportCount;
    }
    getFrustum() {
        return this._frustum;
    }
    updateMatrices(t) {
        let e = this.camera, i = this.matrix;
        (sg.setFromMatrixPosition(t.matrixWorld),
            e.position.copy(sg),
            rg.setFromMatrixPosition(t.target.matrixWorld),
            e.lookAt(rg),
            e.updateMatrixWorld(),
            vp.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
            this._frustum.setFromProjectionMatrix(vp, e.coordinateSystem, e.reversedDepth),
            e.reversedDepth
                ? i.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1)
                : i.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
            i.multiply(vp));
    }
    getViewport(t) {
        return this._viewports[t];
    }
    getFrameExtents() {
        return this._frameExtents;
    }
    dispose() {
        (this.map && this.map.dispose(),
            this.mapPass && this.mapPass.dispose());
    }
    copy(t) {
        return ((this.camera = t.camera.clone()),
            (this.intensity = t.intensity),
            (this.bias = t.bias),
            (this.radius = t.radius),
            (this.autoUpdate = t.autoUpdate),
            (this.needsUpdate = t.needsUpdate),
            (this.normalBias = t.normalBias),
            (this.blurSamples = t.blurSamples),
            this.mapSize.copy(t.mapSize),
            this);
    }
    clone() {
        return new this.constructor().copy(this);
    }
    toJSON() {
        let t = {};
        return (this.intensity !== 1 && (t.intensity = this.intensity),
            this.bias !== 0 && (t.bias = this.bias),
            this.normalBias !== 0 && (t.normalBias = this.normalBias),
            this.radius !== 1 && (t.radius = this.radius),
            (this.mapSize.x !== 512 || this.mapSize.y !== 512) &&
                (t.mapSize = this.mapSize.toArray()),
            (t.camera = this.camera.toJSON(!1).object),
            delete t.camera.matrix,
            t);
    }
}, Ap = class extends Rc {
    constructor() {
        (super(new __ctx.hn(50, 1, 0.5, 500)),
            (this.isSpotLightShadow = !0),
            (this.focus = 1),
            (this.aspect = 1));
    }
    updateMatrices(t) {
        let e = this.camera, i = Zo * 2 * t.angle * this.focus, n = (this.mapSize.width / this.mapSize.height) * this.aspect, r = t.distance || e.far;
        ((i !== e.fov || n !== e.aspect || r !== e.far) &&
            ((e.fov = i),
                (e.aspect = n),
                (e.far = r),
                e.updateProjectionMatrix()),
            super.updateMatrices(t));
    }
    copy(t) {
        return (super.copy(t), (this.focus = t.focus), this);
    }
};
__ctx.wo = class extends el {
    constructor(t, e, i = 0, n = Math.PI / 3, r = 0, o = 2) {
        (super(t, e),
            (this.isSpotLight = !0),
            (this.type = "SpotLight"),
            this.position.copy(__ctx.Vi.DEFAULT_UP),
            this.updateMatrix(),
            (this.target = new __ctx.Vi()),
            (this.distance = i),
            (this.angle = n),
            (this.penumbra = r),
            (this.decay = o),
            (this.map = null),
            (this.shadow = new Ap()));
    }
    get power() {
        return this.intensity * Math.PI;
    }
    set power(t) {
        this.intensity = t / Math.PI;
    }
    dispose() {
        this.shadow.dispose();
    }
    copy(t, e) {
        return (super.copy(t, e),
            (this.distance = t.distance),
            (this.angle = t.angle),
            (this.penumbra = t.penumbra),
            (this.decay = t.decay),
            (this.target = t.target.clone()),
            (this.shadow = t.shadow.clone()),
            this);
    }
};
var og = new __ctx.Pe(), oc = new __ctx._t(), xp = new __ctx._t(), Rp = class extends Rc {
    constructor() {
        (super(new __ctx.hn(90, 1, 0.5, 500)),
            (this.isPointLightShadow = !0),
            (this._frameExtents = new __ctx.je(4, 2)),
            (this._viewportCount = 6),
            (this._viewports = [
                new __ctx.We(2, 1, 1, 1),
                new __ctx.We(0, 1, 1, 1),
                new __ctx.We(3, 1, 1, 1),
                new __ctx.We(1, 1, 1, 1),
                new __ctx.We(3, 0, 1, 1),
                new __ctx.We(1, 0, 1, 1),
            ]),
            (this._cubeDirections = [
                new __ctx._t(1, 0, 0),
                new __ctx._t(-1, 0, 0),
                new __ctx._t(0, 0, 1),
                new __ctx._t(0, 0, -1),
                new __ctx._t(0, 1, 0),
                new __ctx._t(0, -1, 0),
            ]),
            (this._cubeUps = [
                new __ctx._t(0, 1, 0),
                new __ctx._t(0, 1, 0),
                new __ctx._t(0, 1, 0),
                new __ctx._t(0, 1, 0),
                new __ctx._t(0, 0, 1),
                new __ctx._t(0, 0, -1),
            ]));
    }
    updateMatrices(t, e = 0) {
        let i = this.camera, n = this.matrix, r = t.distance || i.far;
        (r !== i.far && ((i.far = r), i.updateProjectionMatrix()),
            oc.setFromMatrixPosition(t.matrixWorld),
            i.position.copy(oc),
            xp.copy(i.position),
            xp.add(this._cubeDirections[e]),
            i.up.copy(this._cubeUps[e]),
            i.lookAt(xp),
            i.updateMatrixWorld(),
            n.makeTranslation(-oc.x, -oc.y, -oc.z),
            og.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse),
            this._frustum.setFromProjectionMatrix(og, i.coordinateSystem, i.reversedDepth));
    }
};
__ctx.kc = class extends el {
    constructor(t, e, i = 0, n = 2) {
        (super(t, e),
            (this.isPointLight = !0),
            (this.type = "PointLight"),
            (this.distance = i),
            (this.decay = n),
            (this.shadow = new Rp()));
    }
    get power() {
        return this.intensity * 4 * Math.PI;
    }
    set power(t) {
        this.intensity = t / (4 * Math.PI);
    }
    dispose() {
        this.shadow.dispose();
    }
    copy(t, e) {
        return (super.copy(t, e),
            (this.distance = t.distance),
            (this.decay = t.decay),
            (this.shadow = t.shadow.clone()),
            this);
    }
};
__ctx.jr = class extends pc {
    constructor(t = -1, e = 1, i = 1, n = -1, r = 0.1, o = 2e3) {
        (super(),
            (this.isOrthographicCamera = !0),
            (this.type = "OrthographicCamera"),
            (this.zoom = 1),
            (this.view = null),
            (this.left = t),
            (this.right = e),
            (this.top = i),
            (this.bottom = n),
            (this.near = r),
            (this.far = o),
            this.updateProjectionMatrix());
    }
    copy(t, e) {
        return (super.copy(t, e),
            (this.left = t.left),
            (this.right = t.right),
            (this.top = t.top),
            (this.bottom = t.bottom),
            (this.near = t.near),
            (this.far = t.far),
            (this.zoom = t.zoom),
            (this.view = t.view === null ? null : Object.assign({}, t.view)),
            this);
    }
    setViewOffset(t, e, i, n, r, o) {
        (this.view === null &&
            (this.view = {
                enabled: !0,
                fullWidth: 1,
                fullHeight: 1,
                offsetX: 0,
                offsetY: 0,
                width: 1,
                height: 1,
            }),
            (this.view.enabled = !0),
            (this.view.fullWidth = t),
            (this.view.fullHeight = e),
            (this.view.offsetX = i),
            (this.view.offsetY = n),
            (this.view.width = r),
            (this.view.height = o),
            this.updateProjectionMatrix());
    }
    clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1),
            this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
        let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, n = (this.top + this.bottom) / 2, r = i - t, o = i + t, a = n + e, l = n - e;
        if (this.view !== null && this.view.enabled) {
            let h = (this.right - this.left) / this.view.fullWidth / this.zoom, c = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
            ((r += h * this.view.offsetX),
                (o = r + h * this.view.width),
                (a -= c * this.view.offsetY),
                (l = a - c * this.view.height));
        }
        (this.projectionMatrix.makeOrthographic(r, o, a, l, this.near, this.far, this.coordinateSystem, this.reversedDepth),
            this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(t) {
        let e = super.toJSON(t);
        return ((e.object.zoom = this.zoom),
            (e.object.left = this.left),
            (e.object.right = this.right),
            (e.object.top = this.top),
            (e.object.bottom = this.bottom),
            (e.object.near = this.near),
            (e.object.far = this.far),
            this.view !== null && (e.object.view = Object.assign({}, this.view)),
            e);
    }
};
var kp = class extends Rc {
    constructor() {
        (super(new __ctx.jr(-5, 5, 5, -5, 0.5, 500)),
            (this.isDirectionalLightShadow = !0));
    }
};
__ctx.na = class extends el {
    constructor(t, e) {
        (super(t, e),
            (this.isDirectionalLight = !0),
            (this.type = "DirectionalLight"),
            this.position.copy(__ctx.Vi.DEFAULT_UP),
            this.updateMatrix(),
            (this.target = new __ctx.Vi()),
            (this.shadow = new kp()));
    }
    dispose() {
        this.shadow.dispose();
    }
    copy(t) {
        return (super.copy(t),
            (this.target = t.target.clone()),
            (this.shadow = t.shadow.clone()),
            this);
    }
};
__ctx.Yr = class {
    static extractUrlBase(t) {
        let e = t.lastIndexOf("/");
        return e === -1 ? "./" : t.slice(0, e + 1);
    }
    static resolveURL(t, e) {
        return typeof t != "string" || t === ""
            ? ""
            : (/^https?:\/\//i.test(e) &&
                /^\//.test(t) &&
                (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")),
                /^(https?:)?\/\//i.test(t) ||
                    /^data:.*,.*$/i.test(t) ||
                    /^blob:.*$/i.test(t)
                    ? t
                    : e + t);
    }
};
__ctx.Yi = class extends __ctx.Ci {
    constructor() {
        (super(),
            (this.isInstancedBufferGeometry = !0),
            (this.type = "InstancedBufferGeometry"),
            (this.instanceCount = 1 / 0));
    }
    copy(t) {
        return (super.copy(t), (this.instanceCount = t.instanceCount), this);
    }
    toJSON() {
        let t = super.toJSON();
        return ((t.instanceCount = this.instanceCount),
            (t.isInstancedBufferGeometry = !0),
            t);
    }
};
var yp = new WeakMap();
__ctx.Cc = class extends __ctx.ar {
    constructor(t) {
        (super(t),
            (this.isImageBitmapLoader = !0),
            typeof createImageBitmap > "u" &&
                console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),
            typeof fetch > "u" &&
                console.warn("THREE.ImageBitmapLoader: fetch() not supported."),
            (this.options = { premultiplyAlpha: "none" }),
            (this._abortController = new AbortController()));
    }
    setOptions(t) {
        return ((this.options = t), this);
    }
    load(t, e, i, n) {
        (t === void 0 && (t = ""),
            this.path !== void 0 && (t = this.path + t),
            (t = this.manager.resolveURL(t)));
        let r = this, o = ir.get(`image-bitmap:${t}`);
        if (o !== void 0) {
            if ((r.manager.itemStart(t), o.then)) {
                o.then((h) => {
                    if (yp.has(o) === !0)
                        (n && n(yp.get(o)),
                            r.manager.itemError(t),
                            r.manager.itemEnd(t));
                    else
                        return (e && e(h), r.manager.itemEnd(t), h);
                });
                return;
            }
            return (setTimeout(function () {
                (e && e(o), r.manager.itemEnd(t));
            }, 0),
                o);
        }
        let a = {};
        ((a.credentials =
            this.crossOrigin === "anonymous" ? "same-origin" : "include"),
            (a.headers = this.requestHeader),
            (a.signal =
                typeof AbortSignal.any == "function"
                    ? AbortSignal.any([
                        this._abortController.signal,
                        this.manager.abortController.signal,
                    ])
                    : this._abortController.signal));
        let l = fetch(t, a)
            .then(function (h) {
            return h.blob();
        })
            .then(function (h) {
            return createImageBitmap(h, Object.assign(r.options, { colorSpaceConversion: "none" }));
        })
            .then(function (h) {
            return (ir.add(`image-bitmap:${t}`, h),
                e && e(h),
                r.manager.itemEnd(t),
                h);
        })
            .catch(function (h) {
            (n && n(h),
                yp.set(l, h),
                ir.remove(`image-bitmap:${t}`),
                r.manager.itemError(t),
                r.manager.itemEnd(t));
        });
        (ir.add(`image-bitmap:${t}`, l), r.manager.itemStart(t));
    }
    abort() {
        return (this._abortController.abort(),
            (this._abortController = new AbortController()),
            this);
    }
};
var ff = class extends __ctx.hn {
    constructor(t = []) {
        (super(),
            (this.isArrayCamera = !0),
            (this.isMultiViewCamera = !1),
            (this.cameras = t));
    }
};
var Kp = "\\[\\]\\.:\\/", Sw = new RegExp("[" + Kp + "]", "g"), Zp = "[^" + Kp + "]", _w = "[^" + Kp.replace("\\.", "") + "]", Ew = /((?:WC+[\/:])*)/.source.replace("WC", Zp), Tw = /(WCOD+)?/.source.replace("WCOD", _w), Aw = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Zp), Rw = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Zp), kw = new RegExp("^" + Ew + Tw + Aw + Rw + "$"), Cw = ["material", "materials", "bones", "map"], Cp = class {
    constructor(t, e, i) {
        let n = i || __ctx.Fi.parseTrackName(e);
        ((this._targetGroup = t), (this._bindings = t.subscribe_(e, n)));
    }
    getValue(t, e) {
        this.bind();
        let i = this._targetGroup.nCachedObjects_, n = this._bindings[i];
        n !== void 0 && n.getValue(t, e);
    }
    setValue(t, e) {
        let i = this._bindings;
        for (let n = this._targetGroup.nCachedObjects_, r = i.length; n !== r; ++n)
            i[n].setValue(t, e);
    }
    bind() {
        let t = this._bindings;
        for (let e = this._targetGroup.nCachedObjects_, i = t.length; e !== i; ++e)
            t[e].bind();
    }
    unbind() {
        let t = this._bindings;
        for (let e = this._targetGroup.nCachedObjects_, i = t.length; e !== i; ++e)
            t[e].unbind();
    }
};
__ctx.Fi = class s {
    constructor(t, e, i) {
        ((this.path = e),
            (this.parsedPath = i || s.parseTrackName(e)),
            (this.node = s.findNode(t, this.parsedPath.nodeName)),
            (this.rootNode = t),
            (this.getValue = this._getValue_unbound),
            (this.setValue = this._setValue_unbound));
    }
    static create(t, e, i) {
        return t && t.isAnimationObjectGroup
            ? new s.Composite(t, e, i)
            : new s(t, e, i);
    }
    static sanitizeNodeName(t) {
        return t.replace(/\s/g, "_").replace(Sw, "");
    }
    static parseTrackName(t) {
        let e = kw.exec(t);
        if (e === null)
            throw new Error("PropertyBinding: Cannot parse trackName: " + t);
        let i = {
            nodeName: e[2],
            objectName: e[3],
            objectIndex: e[4],
            propertyName: e[5],
            propertyIndex: e[6],
        }, n = i.nodeName && i.nodeName.lastIndexOf(".");
        if (n !== void 0 && n !== -1) {
            let r = i.nodeName.substring(n + 1);
            Cw.indexOf(r) !== -1 &&
                ((i.nodeName = i.nodeName.substring(0, n)), (i.objectName = r));
        }
        if (i.propertyName === null || i.propertyName.length === 0)
            throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
        return i;
    }
    static findNode(t, e) {
        if (e === void 0 ||
            e === "" ||
            e === "." ||
            e === -1 ||
            e === t.name ||
            e === t.uuid)
            return t;
        if (t.skeleton) {
            let i = t.skeleton.getBoneByName(e);
            if (i !== void 0)
                return i;
        }
        if (t.children) {
            let i = function (r) {
                for (let o = 0; o < r.length; o++) {
                    let a = r[o];
                    if (a.name === e || a.uuid === e)
                        return a;
                    let l = i(a.children);
                    if (l)
                        return l;
                }
                return null;
            }, n = i(t.children);
            if (n)
                return n;
        }
        return null;
    }
    _getValue_unavailable() { }
    _setValue_unavailable() { }
    _getValue_direct(t, e) {
        t[e] = this.targetObject[this.propertyName];
    }
    _getValue_array(t, e) {
        let i = this.resolvedProperty;
        for (let n = 0, r = i.length; n !== r; ++n)
            t[e++] = i[n];
    }
    _getValue_arrayElement(t, e) {
        t[e] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(t, e) {
        this.resolvedProperty.toArray(t, e);
    }
    _setValue_direct(t, e) {
        this.targetObject[this.propertyName] = t[e];
    }
    _setValue_direct_setNeedsUpdate(t, e) {
        ((this.targetObject[this.propertyName] = t[e]),
            (this.targetObject.needsUpdate = !0));
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
        ((this.targetObject[this.propertyName] = t[e]),
            (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_array(t, e) {
        let i = this.resolvedProperty;
        for (let n = 0, r = i.length; n !== r; ++n)
            i[n] = t[e++];
    }
    _setValue_array_setNeedsUpdate(t, e) {
        let i = this.resolvedProperty;
        for (let n = 0, r = i.length; n !== r; ++n)
            i[n] = t[e++];
        this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
        let i = this.resolvedProperty;
        for (let n = 0, r = i.length; n !== r; ++n)
            i[n] = t[e++];
        this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(t, e) {
        this.resolvedProperty[this.propertyIndex] = t[e];
    }
    _setValue_arrayElement_setNeedsUpdate(t, e) {
        ((this.resolvedProperty[this.propertyIndex] = t[e]),
            (this.targetObject.needsUpdate = !0));
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
        ((this.resolvedProperty[this.propertyIndex] = t[e]),
            (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_fromArray(t, e) {
        this.resolvedProperty.fromArray(t, e);
    }
    _setValue_fromArray_setNeedsUpdate(t, e) {
        (this.resolvedProperty.fromArray(t, e),
            (this.targetObject.needsUpdate = !0));
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
        (this.resolvedProperty.fromArray(t, e),
            (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _getValue_unbound(t, e) {
        (this.bind(), this.getValue(t, e));
    }
    _setValue_unbound(t, e) {
        (this.bind(), this.setValue(t, e));
    }
    bind() {
        let t = this.node, e = this.parsedPath, i = e.objectName, n = e.propertyName, r = e.propertyIndex;
        if ((t || ((t = s.findNode(this.rootNode, e.nodeName)), (this.node = t)),
            (this.getValue = this._getValue_unavailable),
            (this.setValue = this._setValue_unavailable),
            !t)) {
            console.warn("THREE.PropertyBinding: No target node found for track: " +
                this.path +
                ".");
            return;
        }
        if (i) {
            let h = e.objectIndex;
            switch (i) {
                case "materials":
                    if (!t.material) {
                        console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                        return;
                    }
                    if (!t.material.materials) {
                        console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
                        return;
                    }
                    t = t.material.materials;
                    break;
                case "bones":
                    if (!t.skeleton) {
                        console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
                        return;
                    }
                    t = t.skeleton.bones;
                    for (let c = 0; c < t.length; c++)
                        if (t[c].name === h) {
                            h = c;
                            break;
                        }
                    break;
                case "map":
                    if ("map" in t) {
                        t = t.map;
                        break;
                    }
                    if (!t.material) {
                        console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                        return;
                    }
                    if (!t.material.map) {
                        console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
                        return;
                    }
                    t = t.material.map;
                    break;
                default:
                    if (t[i] === void 0) {
                        console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
                        return;
                    }
                    t = t[i];
            }
            if (h !== void 0) {
                if (t[h] === void 0) {
                    console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
                    return;
                }
                t = t[h];
            }
        }
        let o = t[n];
        if (o === void 0) {
            let h = e.nodeName;
            console.error("THREE.PropertyBinding: Trying to update property for track: " +
                h +
                "." +
                n +
                " but it wasn't found.", t);
            return;
        }
        let a = this.Versioning.None;
        ((this.targetObject = t),
            t.isMaterial === !0
                ? (a = this.Versioning.NeedsUpdate)
                : t.isObject3D === !0 &&
                    (a = this.Versioning.MatrixWorldNeedsUpdate));
        let l = this.BindingType.Direct;
        if (r !== void 0) {
            if (n === "morphTargetInfluences") {
                if (!t.geometry) {
                    console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
                    return;
                }
                if (!t.geometry.morphAttributes) {
                    console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
                    return;
                }
                t.morphTargetDictionary[r] !== void 0 &&
                    (r = t.morphTargetDictionary[r]);
            }
            ((l = this.BindingType.ArrayElement),
                (this.resolvedProperty = o),
                (this.propertyIndex = r));
        }
        else
            o.fromArray !== void 0 && o.toArray !== void 0
                ? ((l = this.BindingType.HasFromToArray),
                    (this.resolvedProperty = o))
                : Array.isArray(o)
                    ? ((l = this.BindingType.EntireArray),
                        (this.resolvedProperty = o))
                    : (this.propertyName = n);
        ((this.getValue = this.GetterByBindingType[l]),
            (this.setValue = this.SetterByBindingTypeAndVersioning[l][a]));
    }
    unbind() {
        ((this.node = null),
            (this.getValue = this._getValue_unbound),
            (this.setValue = this._setValue_unbound));
    }
};
__ctx.Fi.Composite = Cp;
__ctx.Fi.prototype.BindingType = {
    Direct: 0,
    EntireArray: 1,
    ArrayElement: 2,
    HasFromToArray: 3,
};
__ctx.Fi.prototype.Versioning = {
    None: 0,
    NeedsUpdate: 1,
    MatrixWorldNeedsUpdate: 2,
};
__ctx.Fi.prototype.GetterByBindingType = [
    __ctx.Fi.prototype._getValue_direct,
    __ctx.Fi.prototype._getValue_array,
    __ctx.Fi.prototype._getValue_arrayElement,
    __ctx.Fi.prototype._getValue_toArray,
];
__ctx.Fi.prototype.SetterByBindingTypeAndVersioning = [
    [
        __ctx.Fi.prototype._setValue_direct,
        __ctx.Fi.prototype._setValue_direct_setNeedsUpdate,
        __ctx.Fi.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
    ],
    [
        __ctx.Fi.prototype._setValue_array,
        __ctx.Fi.prototype._setValue_array_setNeedsUpdate,
        __ctx.Fi.prototype._setValue_array_setMatrixWorldNeedsUpdate,
    ],
    [
        __ctx.Fi.prototype._setValue_arrayElement,
        __ctx.Fi.prototype._setValue_arrayElement_setNeedsUpdate,
        __ctx.Fi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
    ],
    [
        __ctx.Fi.prototype._setValue_fromArray,
        __ctx.Fi.prototype._setValue_fromArray_setNeedsUpdate,
        __ctx.Fi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
    ],
];
var y4 = new Float32Array(1);
function Jp(s, t, e, i) {
    let n = Iw(i);
    switch (e) {
        case Hp:
            return s * t;
        case __ctx.Mo:
            return ((s * t) / n.components) * n.byteLength;
        case Af:
            return ((s * t) / n.components) * n.byteLength;
        case __ctx.zc:
            return ((s * t * 2) / n.components) * n.byteLength;
        case Rf:
            return ((s * t * 2) / n.components) * n.byteLength;
        case Vp:
            return ((s * t * 3) / n.components) * n.byteLength;
        case __ctx.Ni:
            return ((s * t * 4) / n.components) * n.byteLength;
        case kf:
            return ((s * t * 4) / n.components) * n.byteLength;
        case Fc:
        case Pc:
            return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 8;
        case Dc:
        case Nc:
            return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
        case If:
        case zf:
            return (Math.max(s, 16) * Math.max(t, 8)) / 4;
        case Cf:
        case Lf:
            return (Math.max(s, 8) * Math.max(t, 8)) / 2;
        case Ff:
        case Pf:
            return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 8;
        case Df:
            return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
        case Nf:
            return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
        case Of:
            return Math.floor((s + 4) / 5) * Math.floor((t + 3) / 4) * 16;
        case Uf:
            return Math.floor((s + 4) / 5) * Math.floor((t + 4) / 5) * 16;
        case Bf:
            return Math.floor((s + 5) / 6) * Math.floor((t + 4) / 5) * 16;
        case Hf:
            return Math.floor((s + 5) / 6) * Math.floor((t + 5) / 6) * 16;
        case Vf:
            return Math.floor((s + 7) / 8) * Math.floor((t + 4) / 5) * 16;
        case Wf:
            return Math.floor((s + 7) / 8) * Math.floor((t + 5) / 6) * 16;
        case qf:
            return Math.floor((s + 7) / 8) * Math.floor((t + 7) / 8) * 16;
        case Gf:
            return Math.floor((s + 9) / 10) * Math.floor((t + 4) / 5) * 16;
        case Xf:
            return Math.floor((s + 9) / 10) * Math.floor((t + 5) / 6) * 16;
        case jf:
            return Math.floor((s + 9) / 10) * Math.floor((t + 7) / 8) * 16;
        case Yf:
            return Math.floor((s + 9) / 10) * Math.floor((t + 9) / 10) * 16;
        case Kf:
            return Math.floor((s + 11) / 12) * Math.floor((t + 9) / 10) * 16;
        case Zf:
            return Math.floor((s + 11) / 12) * Math.floor((t + 11) / 12) * 16;
        case Jf:
        case Qf:
        case $f:
            return Math.ceil(s / 4) * Math.ceil(t / 4) * 16;
        case tu:
        case eu:
            return Math.ceil(s / 4) * Math.ceil(t / 4) * 8;
        case iu:
        case nu:
            return Math.ceil(s / 4) * Math.ceil(t / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function Iw(s) {
    switch (s) {
        case __ctx.Sn:
        case Np:
            return { byteLength: 1, components: 1 };
        case sl:
        case Op:
        case __ctx.Bn:
            return { byteLength: 2, components: 1 };
        case Ef:
        case Tf:
            return { byteLength: 2, components: 4 };
        case __ctx.hr:
        case _f:
        case __ctx._n:
            return { byteLength: 4, components: 1 };
        case Up:
        case Bp:
            return { byteLength: 4, components: 3 };
    }
    throw new Error(`Unknown texture type ${s}.`);
}
typeof __THREE_DEVTOOLS__ < "u" &&
    __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
typeof window < "u" &&
    (window.__THREE__
        ? console.warn("WARNING: Multiple instances of Three.js being imported.")
        : (window.__THREE__ = "180"));
function vv() {
    let s = null, t = !1, e = null, i = null;
    function n(r, o) {
        (e(r, o), (i = s.requestAnimationFrame(n)));
    }
    return {
        start: function () {
            t !== !0 && e !== null && ((i = s.requestAnimationFrame(n)), (t = !0));
        },
        stop: function () {
            (s.cancelAnimationFrame(i), (t = !1));
        },
        setAnimationLoop: function (r) {
            e = r;
        },
        setContext: function (r) {
            s = r;
        },
    };
}
function zw(s) {
    let t = new WeakMap();
    function e(a, l) {
        let h = a.array, c = a.usage, f = h.byteLength, u = s.createBuffer();
        (s.bindBuffer(l, u), s.bufferData(l, h, c), a.onUploadCallback());
        let p;
        if (h instanceof Float32Array)
            p = s.FLOAT;
        else if (typeof Float16Array < "u" && h instanceof Float16Array)
            p = s.HALF_FLOAT;
        else if (h instanceof Uint16Array)
            a.isFloat16BufferAttribute
                ? (p = s.HALF_FLOAT)
                : (p = s.UNSIGNED_SHORT);
        else if (h instanceof Int16Array)
            p = s.SHORT;
        else if (h instanceof Uint32Array)
            p = s.UNSIGNED_INT;
        else if (h instanceof Int32Array)
            p = s.INT;
        else if (h instanceof Int8Array)
            p = s.BYTE;
        else if (h instanceof Uint8Array)
            p = s.UNSIGNED_BYTE;
        else if (h instanceof Uint8ClampedArray)
            p = s.UNSIGNED_BYTE;
        else
            throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + h);
        return {
            buffer: u,
            type: p,
            bytesPerElement: h.BYTES_PER_ELEMENT,
            version: a.version,
            size: f,
        };
    }
    function i(a, l, h) {
        let c = l.array, f = l.updateRanges;
        if ((s.bindBuffer(h, a), f.length === 0))
            s.bufferSubData(h, 0, c);
        else {
            f.sort((p, g) => p.start - g.start);
            let u = 0;
            for (let p = 1; p < f.length; p++) {
                let g = f[u], m = f[p];
                m.start <= g.start + g.count + 1
                    ? (g.count = Math.max(g.count, m.start + m.count - g.start))
                    : (++u, (f[u] = m));
            }
            f.length = u + 1;
            for (let p = 0, g = f.length; p < g; p++) {
                let m = f[p];
                s.bufferSubData(h, m.start * c.BYTES_PER_ELEMENT, c, m.start, m.count);
            }
            l.clearUpdateRanges();
        }
        l.onUploadCallback();
    }
    function n(a) {
        return (a.isInterleavedBufferAttribute && (a = a.data), t.get(a));
    }
    function r(a) {
        a.isInterleavedBufferAttribute && (a = a.data);
        let l = t.get(a);
        l && (s.deleteBuffer(l.buffer), t.delete(a));
    }
    function o(a, l) {
        if ((a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute)) {
            let c = t.get(a);
            (!c || c.version < a.version) &&
                t.set(a, {
                    buffer: a.buffer,
                    type: a.type,
                    bytesPerElement: a.elementSize,
                    version: a.version,
                });
            return;
        }
        let h = t.get(a);
        if (h === void 0)
            t.set(a, e(a, l));
        else if (h.version < a.version) {
            if (h.size !== a.array.byteLength)
                throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
            (i(h.buffer, a, l), (h.version = a.version));
        }
    }
    return { get: n, remove: r, update: o };
}
var Fw = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Pw = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Dw = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Nw = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Ow = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Uw = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Bw = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Hw = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Vw = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Ww = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, qw = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Gw = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Xw = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, jw = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Yw = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Kw = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Zw = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Jw = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Qw = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, $w = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, tM = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, eM = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, iM = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, nM = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, sM = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, rM = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, oM = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, aM = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, lM = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, cM = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, hM = "gl_FragColor = linearToOutputTexel( gl_FragColor );", fM = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, uM = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, dM = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, pM = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, mM = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, gM = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, vM = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, xM = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, yM = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, bM = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, wM = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, MM = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, SM = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, _M = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, EM = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, TM = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, AM = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, RM = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, kM = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, CM = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, IM = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, LM = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, zM = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, FM = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, PM = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, DM = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, NM = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, OM = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, UM = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, BM = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, HM = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, VM = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, WM = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, qM = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, GM = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, XM = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, jM = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, YM = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, KM = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, ZM = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, JM = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, QM = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, $M = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, t3 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, e3 = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, i3 = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, n3 = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, s3 = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, r3 = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, o3 = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, a3 = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, l3 = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, c3 = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, h3 = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, f3 = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, u3 = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, d3 = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, p3 = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, m3 = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, g3 = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, v3 = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, x3 = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, y3 = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, b3 = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, w3 = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, M3 = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, S3 = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, _3 = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, E3 = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, T3 = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, A3 = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, R3 = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, k3 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, C3 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, I3 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, L3 = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, z3 = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, F3 = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, P3 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, D3 = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, N3 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, O3 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, U3 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, B3 = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, H3 = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, V3 = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, W3 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, q3 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, G3 = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, X3 = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, j3 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Y3 = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, K3 = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Z3 = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, J3 = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Q3 = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, $3 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, t5 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, e5 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, i5 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, n5 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, s5 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, r5 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, o5 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, a5 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, l5 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, c5 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, h5 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, f5 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, u5 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`;
__ctx.Ke = {
    alphahash_fragment: Fw,
    alphahash_pars_fragment: Pw,
    alphamap_fragment: Dw,
    alphamap_pars_fragment: Nw,
    alphatest_fragment: Ow,
    alphatest_pars_fragment: Uw,
    aomap_fragment: Bw,
    aomap_pars_fragment: Hw,
    batching_pars_vertex: Vw,
    batching_vertex: Ww,
    begin_vertex: qw,
    beginnormal_vertex: Gw,
    bsdfs: Xw,
    iridescence_fragment: jw,
    bumpmap_pars_fragment: Yw,
    clipping_planes_fragment: Kw,
    clipping_planes_pars_fragment: Zw,
    clipping_planes_pars_vertex: Jw,
    clipping_planes_vertex: Qw,
    color_fragment: $w,
    color_pars_fragment: tM,
    color_pars_vertex: eM,
    color_vertex: iM,
    common: nM,
    cube_uv_reflection_fragment: sM,
    defaultnormal_vertex: rM,
    displacementmap_pars_vertex: oM,
    displacementmap_vertex: aM,
    emissivemap_fragment: lM,
    emissivemap_pars_fragment: cM,
    colorspace_fragment: hM,
    colorspace_pars_fragment: fM,
    envmap_fragment: uM,
    envmap_common_pars_fragment: dM,
    envmap_pars_fragment: pM,
    envmap_pars_vertex: mM,
    envmap_physical_pars_fragment: TM,
    envmap_vertex: gM,
    fog_vertex: vM,
    fog_pars_vertex: xM,
    fog_fragment: yM,
    fog_pars_fragment: bM,
    gradientmap_pars_fragment: wM,
    lightmap_pars_fragment: MM,
    lights_lambert_fragment: SM,
    lights_lambert_pars_fragment: _M,
    lights_pars_begin: EM,
    lights_toon_fragment: AM,
    lights_toon_pars_fragment: RM,
    lights_phong_fragment: kM,
    lights_phong_pars_fragment: CM,
    lights_physical_fragment: IM,
    lights_physical_pars_fragment: LM,
    lights_fragment_begin: zM,
    lights_fragment_maps: FM,
    lights_fragment_end: PM,
    logdepthbuf_fragment: DM,
    logdepthbuf_pars_fragment: NM,
    logdepthbuf_pars_vertex: OM,
    logdepthbuf_vertex: UM,
    map_fragment: BM,
    map_pars_fragment: HM,
    map_particle_fragment: VM,
    map_particle_pars_fragment: WM,
    metalnessmap_fragment: qM,
    metalnessmap_pars_fragment: GM,
    morphinstance_vertex: XM,
    morphcolor_vertex: jM,
    morphnormal_vertex: YM,
    morphtarget_pars_vertex: KM,
    morphtarget_vertex: ZM,
    normal_fragment_begin: JM,
    normal_fragment_maps: QM,
    normal_pars_fragment: $M,
    normal_pars_vertex: t3,
    normal_vertex: e3,
    normalmap_pars_fragment: i3,
    clearcoat_normal_fragment_begin: n3,
    clearcoat_normal_fragment_maps: s3,
    clearcoat_pars_fragment: r3,
    iridescence_pars_fragment: o3,
    opaque_fragment: a3,
    packing: l3,
    premultiplied_alpha_fragment: c3,
    project_vertex: h3,
    dithering_fragment: f3,
    dithering_pars_fragment: u3,
    roughnessmap_fragment: d3,
    roughnessmap_pars_fragment: p3,
    shadowmap_pars_fragment: m3,
    shadowmap_pars_vertex: g3,
    shadowmap_vertex: v3,
    shadowmask_pars_fragment: x3,
    skinbase_vertex: y3,
    skinning_pars_vertex: b3,
    skinning_vertex: w3,
    skinnormal_vertex: M3,
    specularmap_fragment: S3,
    specularmap_pars_fragment: _3,
    tonemapping_fragment: E3,
    tonemapping_pars_fragment: T3,
    transmission_fragment: A3,
    transmission_pars_fragment: R3,
    uv_pars_fragment: k3,
    uv_pars_vertex: C3,
    uv_vertex: I3,
    worldpos_vertex: L3,
    background_vert: z3,
    background_frag: F3,
    backgroundCube_vert: P3,
    backgroundCube_frag: D3,
    cube_vert: N3,
    cube_frag: O3,
    depth_vert: U3,
    depth_frag: B3,
    distanceRGBA_vert: H3,
    distanceRGBA_frag: V3,
    equirect_vert: W3,
    equirect_frag: q3,
    linedashed_vert: G3,
    linedashed_frag: X3,
    meshbasic_vert: j3,
    meshbasic_frag: Y3,
    meshlambert_vert: K3,
    meshlambert_frag: Z3,
    meshmatcap_vert: J3,
    meshmatcap_frag: Q3,
    meshnormal_vert: $3,
    meshnormal_frag: t5,
    meshphong_vert: e5,
    meshphong_frag: i5,
    meshphysical_vert: n5,
    meshphysical_frag: s5,
    meshtoon_vert: r5,
    meshtoon_frag: o5,
    points_vert: a5,
    points_frag: l5,
    shadow_vert: c5,
    shadow_frag: h5,
    sprite_vert: f5,
    sprite_frag: u5,
};
__ctx.ze = {
    common: {
        diffuse: { value: new __ctx.Ae(16777215) },
        opacity: { value: 1 },
        map: { value: null },
        mapTransform: { value: new __ctx.Ze() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new __ctx.Ze() },
        alphaTest: { value: 0 },
    },
    specularmap: {
        specularMap: { value: null },
        specularMapTransform: { value: new __ctx.Ze() },
    },
    envmap: {
        envMap: { value: null },
        envMapRotation: { value: new __ctx.Ze() },
        flipEnvMap: { value: -1 },
        reflectivity: { value: 1 },
        ior: { value: 1.5 },
        refractionRatio: { value: 0.98 },
    },
    aomap: {
        aoMap: { value: null },
        aoMapIntensity: { value: 1 },
        aoMapTransform: { value: new __ctx.Ze() },
    },
    lightmap: {
        lightMap: { value: null },
        lightMapIntensity: { value: 1 },
        lightMapTransform: { value: new __ctx.Ze() },
    },
    bumpmap: {
        bumpMap: { value: null },
        bumpMapTransform: { value: new __ctx.Ze() },
        bumpScale: { value: 1 },
    },
    normalmap: {
        normalMap: { value: null },
        normalMapTransform: { value: new __ctx.Ze() },
        normalScale: { value: new __ctx.je(1, 1) },
    },
    displacementmap: {
        displacementMap: { value: null },
        displacementMapTransform: { value: new __ctx.Ze() },
        displacementScale: { value: 1 },
        displacementBias: { value: 0 },
    },
    emissivemap: {
        emissiveMap: { value: null },
        emissiveMapTransform: { value: new __ctx.Ze() },
    },
    metalnessmap: {
        metalnessMap: { value: null },
        metalnessMapTransform: { value: new __ctx.Ze() },
    },
    roughnessmap: {
        roughnessMap: { value: null },
        roughnessMapTransform: { value: new __ctx.Ze() },
    },
    gradientmap: { gradientMap: { value: null } },
    fog: {
        fogDensity: { value: 25e-5 },
        fogNear: { value: 1 },
        fogFar: { value: 2e3 },
        fogColor: { value: new __ctx.Ae(16777215) },
    },
    lights: {
        ambientLightColor: { value: [] },
        lightProbe: { value: [] },
        directionalLights: {
            value: [],
            properties: { direction: {}, color: {} },
        },
        directionalLightShadows: {
            value: [],
            properties: {
                shadowIntensity: 1,
                shadowBias: {},
                shadowNormalBias: {},
                shadowRadius: {},
                shadowMapSize: {},
            },
        },
        directionalShadowMap: { value: [] },
        directionalShadowMatrix: { value: [] },
        spotLights: {
            value: [],
            properties: {
                color: {},
                position: {},
                direction: {},
                distance: {},
                coneCos: {},
                penumbraCos: {},
                decay: {},
            },
        },
        spotLightShadows: {
            value: [],
            properties: {
                shadowIntensity: 1,
                shadowBias: {},
                shadowNormalBias: {},
                shadowRadius: {},
                shadowMapSize: {},
            },
        },
        spotLightMap: { value: [] },
        spotShadowMap: { value: [] },
        spotLightMatrix: { value: [] },
        pointLights: {
            value: [],
            properties: { color: {}, position: {}, decay: {}, distance: {} },
        },
        pointLightShadows: {
            value: [],
            properties: {
                shadowIntensity: 1,
                shadowBias: {},
                shadowNormalBias: {},
                shadowRadius: {},
                shadowMapSize: {},
                shadowCameraNear: {},
                shadowCameraFar: {},
            },
        },
        pointShadowMap: { value: [] },
        pointShadowMatrix: { value: [] },
        hemisphereLights: {
            value: [],
            properties: { direction: {}, skyColor: {}, groundColor: {} },
        },
        rectAreaLights: {
            value: [],
            properties: { color: {}, position: {}, width: {}, height: {} },
        },
        ltc_1: { value: null },
        ltc_2: { value: null },
    },
    points: {
        diffuse: { value: new __ctx.Ae(16777215) },
        opacity: { value: 1 },
        size: { value: 1 },
        scale: { value: 1 },
        map: { value: null },
        alphaMap: { value: null },
        alphaMapTransform: { value: new __ctx.Ze() },
        alphaTest: { value: 0 },
        uvTransform: { value: new __ctx.Ze() },
    },
    sprite: {
        diffuse: { value: new __ctx.Ae(16777215) },
        opacity: { value: 1 },
        center: { value: new __ctx.je(0.5, 0.5) },
        rotation: { value: 0 },
        map: { value: null },
        mapTransform: { value: new __ctx.Ze() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new __ctx.Ze() },
        alphaTest: { value: 0 },
    },
};
var fr = {
    basic: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.specularmap,
            __ctx.ze.envmap,
            __ctx.ze.aomap,
            __ctx.ze.lightmap,
            __ctx.ze.fog,
        ]),
        vertexShader: __ctx.Ke.meshbasic_vert,
        fragmentShader: __ctx.Ke.meshbasic_frag,
    },
    lambert: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.specularmap,
            __ctx.ze.envmap,
            __ctx.ze.aomap,
            __ctx.ze.lightmap,
            __ctx.ze.emissivemap,
            __ctx.ze.bumpmap,
            __ctx.ze.normalmap,
            __ctx.ze.displacementmap,
            __ctx.ze.fog,
            __ctx.ze.lights,
            { emissive: { value: new __ctx.Ae(0) } },
        ]),
        vertexShader: __ctx.Ke.meshlambert_vert,
        fragmentShader: __ctx.Ke.meshlambert_frag,
    },
    phong: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.specularmap,
            __ctx.ze.envmap,
            __ctx.ze.aomap,
            __ctx.ze.lightmap,
            __ctx.ze.emissivemap,
            __ctx.ze.bumpmap,
            __ctx.ze.normalmap,
            __ctx.ze.displacementmap,
            __ctx.ze.fog,
            __ctx.ze.lights,
            {
                emissive: { value: new __ctx.Ae(0) },
                specular: { value: new __ctx.Ae(1118481) },
                shininess: { value: 30 },
            },
        ]),
        vertexShader: __ctx.Ke.meshphong_vert,
        fragmentShader: __ctx.Ke.meshphong_frag,
    },
    standard: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.envmap,
            __ctx.ze.aomap,
            __ctx.ze.lightmap,
            __ctx.ze.emissivemap,
            __ctx.ze.bumpmap,
            __ctx.ze.normalmap,
            __ctx.ze.displacementmap,
            __ctx.ze.roughnessmap,
            __ctx.ze.metalnessmap,
            __ctx.ze.fog,
            __ctx.ze.lights,
            {
                emissive: { value: new __ctx.Ae(0) },
                roughness: { value: 1 },
                metalness: { value: 0 },
                envMapIntensity: { value: 1 },
            },
        ]),
        vertexShader: __ctx.Ke.meshphysical_vert,
        fragmentShader: __ctx.Ke.meshphysical_frag,
    },
    toon: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.aomap,
            __ctx.ze.lightmap,
            __ctx.ze.emissivemap,
            __ctx.ze.bumpmap,
            __ctx.ze.normalmap,
            __ctx.ze.displacementmap,
            __ctx.ze.gradientmap,
            __ctx.ze.fog,
            __ctx.ze.lights,
            { emissive: { value: new __ctx.Ae(0) } },
        ]),
        vertexShader: __ctx.Ke.meshtoon_vert,
        fragmentShader: __ctx.Ke.meshtoon_frag,
    },
    matcap: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.bumpmap,
            __ctx.ze.normalmap,
            __ctx.ze.displacementmap,
            __ctx.ze.fog,
            { matcap: { value: null } },
        ]),
        vertexShader: __ctx.Ke.meshmatcap_vert,
        fragmentShader: __ctx.Ke.meshmatcap_frag,
    },
    points: {
        uniforms: Hn([__ctx.ze.points, __ctx.ze.fog]),
        vertexShader: __ctx.Ke.points_vert,
        fragmentShader: __ctx.Ke.points_frag,
    },
    dashed: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.fog,
            {
                scale: { value: 1 },
                dashSize: { value: 1 },
                totalSize: { value: 2 },
            },
        ]),
        vertexShader: __ctx.Ke.linedashed_vert,
        fragmentShader: __ctx.Ke.linedashed_frag,
    },
    depth: {
        uniforms: Hn([__ctx.ze.common, __ctx.ze.displacementmap]),
        vertexShader: __ctx.Ke.depth_vert,
        fragmentShader: __ctx.Ke.depth_frag,
    },
    normal: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.bumpmap,
            __ctx.ze.normalmap,
            __ctx.ze.displacementmap,
            { opacity: { value: 1 } },
        ]),
        vertexShader: __ctx.Ke.meshnormal_vert,
        fragmentShader: __ctx.Ke.meshnormal_frag,
    },
    sprite: {
        uniforms: Hn([__ctx.ze.sprite, __ctx.ze.fog]),
        vertexShader: __ctx.Ke.sprite_vert,
        fragmentShader: __ctx.Ke.sprite_frag,
    },
    background: {
        uniforms: {
            uvTransform: { value: new __ctx.Ze() },
            t2D: { value: null },
            backgroundIntensity: { value: 1 },
        },
        vertexShader: __ctx.Ke.background_vert,
        fragmentShader: __ctx.Ke.background_frag,
    },
    backgroundCube: {
        uniforms: {
            envMap: { value: null },
            flipEnvMap: { value: -1 },
            backgroundBlurriness: { value: 0 },
            backgroundIntensity: { value: 1 },
            backgroundRotation: { value: new __ctx.Ze() },
        },
        vertexShader: __ctx.Ke.backgroundCube_vert,
        fragmentShader: __ctx.Ke.backgroundCube_frag,
    },
    cube: {
        uniforms: {
            tCube: { value: null },
            tFlip: { value: -1 },
            opacity: { value: 1 },
        },
        vertexShader: __ctx.Ke.cube_vert,
        fragmentShader: __ctx.Ke.cube_frag,
    },
    equirect: {
        uniforms: { tEquirect: { value: null } },
        vertexShader: __ctx.Ke.equirect_vert,
        fragmentShader: __ctx.Ke.equirect_frag,
    },
    distanceRGBA: {
        uniforms: Hn([
            __ctx.ze.common,
            __ctx.ze.displacementmap,
            {
                referencePosition: { value: new __ctx._t() },
                nearDistance: { value: 1 },
                farDistance: { value: 1e3 },
            },
        ]),
        vertexShader: __ctx.Ke.distanceRGBA_vert,
        fragmentShader: __ctx.Ke.distanceRGBA_frag,
    },
    shadow: {
        uniforms: Hn([
            __ctx.ze.lights,
            __ctx.ze.fog,
            { color: { value: new __ctx.Ae(0) }, opacity: { value: 1 } },
        ]),
        vertexShader: __ctx.Ke.shadow_vert,
        fragmentShader: __ctx.Ke.shadow_frag,
    },
};
fr.physical = {
    uniforms: Hn([
        fr.standard.uniforms,
        {
            clearcoat: { value: 0 },
            clearcoatMap: { value: null },
            clearcoatMapTransform: { value: new __ctx.Ze() },
            clearcoatNormalMap: { value: null },
            clearcoatNormalMapTransform: { value: new __ctx.Ze() },
            clearcoatNormalScale: { value: new __ctx.je(1, 1) },
            clearcoatRoughness: { value: 0 },
            clearcoatRoughnessMap: { value: null },
            clearcoatRoughnessMapTransform: { value: new __ctx.Ze() },
            dispersion: { value: 0 },
            iridescence: { value: 0 },
            iridescenceMap: { value: null },
            iridescenceMapTransform: { value: new __ctx.Ze() },
            iridescenceIOR: { value: 1.3 },
            iridescenceThicknessMinimum: { value: 100 },
            iridescenceThicknessMaximum: { value: 400 },
            iridescenceThicknessMap: { value: null },
            iridescenceThicknessMapTransform: { value: new __ctx.Ze() },
            sheen: { value: 0 },
            sheenColor: { value: new __ctx.Ae(0) },
            sheenColorMap: { value: null },
            sheenColorMapTransform: { value: new __ctx.Ze() },
            sheenRoughness: { value: 1 },
            sheenRoughnessMap: { value: null },
            sheenRoughnessMapTransform: { value: new __ctx.Ze() },
            transmission: { value: 0 },
            transmissionMap: { value: null },
            transmissionMapTransform: { value: new __ctx.Ze() },
            transmissionSamplerSize: { value: new __ctx.je() },
            transmissionSamplerMap: { value: null },
            thickness: { value: 0 },
            thicknessMap: { value: null },
            thicknessMapTransform: { value: new __ctx.Ze() },
            attenuationDistance: { value: 0 },
            attenuationColor: { value: new __ctx.Ae(0) },
            specularColor: { value: new __ctx.Ae(1, 1, 1) },
            specularColorMap: { value: null },
            specularColorMapTransform: { value: new __ctx.Ze() },
            specularIntensity: { value: 1 },
            specularIntensityMap: { value: null },
            specularIntensityMapTransform: { value: new __ctx.Ze() },
            anisotropyVector: { value: new __ctx.je() },
            anisotropyMap: { value: null },
            anisotropyMapTransform: { value: new __ctx.Ze() },
        },
    ]),
    vertexShader: __ctx.Ke.meshphysical_vert,
    fragmentShader: __ctx.Ke.meshphysical_frag,
};
var ru = { r: 0, b: 0, g: 0 }, la = new __ctx.In(), d5 = new __ctx.Pe();
function p5(s, t, e, i, n, r, o) {
    let a = new __ctx.Ae(0), l = r === !0 ? 0 : 1, h, c, f = null, u = 0, p = null;
    function g(b) {
        let y = b.isScene === !0 ? b.background : null;
        return (y && y.isTexture && (y = (b.backgroundBlurriness > 0 ? e : t).get(y)),
            y);
    }
    function m(b) {
        let y = !1, w = g(b);
        w === null ? v(a, l) : w && w.isColor && (v(w, 1), (y = !0));
        let S = s.xr.getEnvironmentBlendMode();
        (S === "additive"
            ? i.buffers.color.setClear(0, 0, 0, 1, o)
            : S === "alpha-blend" && i.buffers.color.setClear(0, 0, 0, 0, o),
            (s.autoClear || y) &&
                (i.buffers.depth.setTest(!0),
                    i.buffers.depth.setMask(!0),
                    i.buffers.color.setMask(!0),
                    s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil)));
    }
    function d(b, y) {
        let w = g(y);
        w && (w.isCubeTexture || w.mapping === Lc)
            ? (c === void 0 &&
                ((c = new __ctx.Xe(new __ctx.Vr(1, 1, 1), new __ctx.Xi({
                    name: "BackgroundCubeMaterial",
                    uniforms: aa(fr.backgroundCube.uniforms),
                    vertexShader: fr.backgroundCube.vertexShader,
                    fragmentShader: fr.backgroundCube.fragmentShader,
                    side: __ctx.nn,
                    depthTest: !1,
                    depthWrite: !1,
                    fog: !1,
                    allowOverride: !1,
                }))),
                    c.geometry.deleteAttribute("normal"),
                    c.geometry.deleteAttribute("uv"),
                    (c.onBeforeRender = function (S, M, _) {
                        this.matrixWorld.copyPosition(_.matrixWorld);
                    }),
                    Object.defineProperty(c.material, "envMap", {
                        get: function () {
                            return this.uniforms.envMap.value;
                        },
                    }),
                    n.update(c)),
                la.copy(y.backgroundRotation),
                (la.x *= -1),
                (la.y *= -1),
                (la.z *= -1),
                w.isCubeTexture &&
                    w.isRenderTargetTexture === !1 &&
                    ((la.y *= -1), (la.z *= -1)),
                (c.material.uniforms.envMap.value = w),
                (c.material.uniforms.flipEnvMap.value =
                    w.isCubeTexture && w.isRenderTargetTexture === !1 ? -1 : 1),
                (c.material.uniforms.backgroundBlurriness.value =
                    y.backgroundBlurriness),
                (c.material.uniforms.backgroundIntensity.value =
                    y.backgroundIntensity),
                c.material.uniforms.backgroundRotation.value.setFromMatrix4(d5.makeRotationFromEuler(la)),
                (c.material.toneMapped = __ctx.hi.getTransfer(w.colorSpace) !== ki),
                (f !== w || u !== w.version || p !== s.toneMapping) &&
                    ((c.material.needsUpdate = !0),
                        (f = w),
                        (u = w.version),
                        (p = s.toneMapping)),
                c.layers.enableAll(),
                b.unshift(c, c.geometry, c.material, 0, 0, null))
            : w &&
                w.isTexture &&
                (h === void 0 &&
                    ((h = new __ctx.Xe(new __ctx.Gs(2, 2), new __ctx.Xi({
                        name: "BackgroundMaterial",
                        uniforms: aa(fr.background.uniforms),
                        vertexShader: fr.background.vertexShader,
                        fragmentShader: fr.background.fragmentShader,
                        side: __ctx.ps,
                        depthTest: !1,
                        depthWrite: !1,
                        fog: !1,
                        allowOverride: !1,
                    }))),
                        h.geometry.deleteAttribute("normal"),
                        Object.defineProperty(h.material, "map", {
                            get: function () {
                                return this.uniforms.t2D.value;
                            },
                        }),
                        n.update(h)),
                    (h.material.uniforms.t2D.value = w),
                    (h.material.uniforms.backgroundIntensity.value =
                        y.backgroundIntensity),
                    (h.material.toneMapped = __ctx.hi.getTransfer(w.colorSpace) !== ki),
                    w.matrixAutoUpdate === !0 && w.updateMatrix(),
                    h.material.uniforms.uvTransform.value.copy(w.matrix),
                    (f !== w || u !== w.version || p !== s.toneMapping) &&
                        ((h.material.needsUpdate = !0),
                            (f = w),
                            (u = w.version),
                            (p = s.toneMapping)),
                    h.layers.enableAll(),
                    b.unshift(h, h.geometry, h.material, 0, 0, null));
    }
    function v(b, y) {
        (b.getRGB(ru, Yp(s)), i.buffers.color.setClear(ru.r, ru.g, ru.b, y, o));
    }
    function x() {
        (c !== void 0 &&
            (c.geometry.dispose(), c.material.dispose(), (c = void 0)),
            h !== void 0 &&
                (h.geometry.dispose(), h.material.dispose(), (h = void 0)));
    }
    return {
        getClearColor: function () {
            return a;
        },
        setClearColor: function (b, y = 1) {
            (a.set(b), (l = y), v(a, l));
        },
        getClearAlpha: function () {
            return l;
        },
        setClearAlpha: function (b) {
            ((l = b), v(a, l));
        },
        render: m,
        addToRenderList: d,
        dispose: x,
    };
}
function m5(s, t) {
    let e = s.getParameter(s.MAX_VERTEX_ATTRIBS), i = {}, n = u(null), r = n, o = !1;
    function a(E, k, z, D, R) {
        let I = !1, C = f(D, z, k);
        (r !== C && ((r = C), h(r.object)),
            (I = p(E, D, z, R)),
            I && g(E, D, z, R),
            R !== null && t.update(R, s.ELEMENT_ARRAY_BUFFER),
            (I || o) &&
                ((o = !1),
                    y(E, k, z, D),
                    R !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, t.get(R).buffer)));
    }
    function l() {
        return s.createVertexArray();
    }
    function h(E) {
        return s.bindVertexArray(E);
    }
    function c(E) {
        return s.deleteVertexArray(E);
    }
    function f(E, k, z) {
        let D = z.wireframe === !0, R = i[E.id];
        R === void 0 && ((R = {}), (i[E.id] = R));
        let I = R[k.id];
        I === void 0 && ((I = {}), (R[k.id] = I));
        let C = I[D];
        return (C === void 0 && ((C = u(l())), (I[D] = C)), C);
    }
    function u(E) {
        let k = [], z = [], D = [];
        for (let R = 0; R < e; R++)
            ((k[R] = 0), (z[R] = 0), (D[R] = 0));
        return {
            geometry: null,
            program: null,
            wireframe: !1,
            newAttributes: k,
            enabledAttributes: z,
            attributeDivisors: D,
            object: E,
            attributes: {},
            index: null,
        };
    }
    function p(E, k, z, D) {
        let R = r.attributes, I = k.attributes, C = 0, A = z.getAttributes();
        for (let L in A)
            if (A[L].location >= 0) {
                let N = R[L], H = I[L];
                if ((H === void 0 &&
                    (L === "instanceMatrix" &&
                        E.instanceMatrix &&
                        (H = E.instanceMatrix),
                        L === "instanceColor" &&
                            E.instanceColor &&
                            (H = E.instanceColor)),
                    N === void 0 || N.attribute !== H || (H && N.data !== H.data)))
                    return !0;
                C++;
            }
        return r.attributesNum !== C || r.index !== D;
    }
    function g(E, k, z, D) {
        let R = {}, I = k.attributes, C = 0, A = z.getAttributes();
        for (let L in A)
            if (A[L].location >= 0) {
                let N = I[L];
                N === void 0 &&
                    (L === "instanceMatrix" &&
                        E.instanceMatrix &&
                        (N = E.instanceMatrix),
                        L === "instanceColor" && E.instanceColor && (N = E.instanceColor));
                let H = {};
                ((H.attribute = N),
                    N && N.data && (H.data = N.data),
                    (R[L] = H),
                    C++);
            }
        ((r.attributes = R), (r.attributesNum = C), (r.index = D));
    }
    function m() {
        let E = r.newAttributes;
        for (let k = 0, z = E.length; k < z; k++)
            E[k] = 0;
    }
    function d(E) {
        v(E, 0);
    }
    function v(E, k) {
        let z = r.newAttributes, D = r.enabledAttributes, R = r.attributeDivisors;
        ((z[E] = 1),
            D[E] === 0 && (s.enableVertexAttribArray(E), (D[E] = 1)),
            R[E] !== k && (s.vertexAttribDivisor(E, k), (R[E] = k)));
    }
    function x() {
        let E = r.newAttributes, k = r.enabledAttributes;
        for (let z = 0, D = k.length; z < D; z++)
            k[z] !== E[z] && (s.disableVertexAttribArray(z), (k[z] = 0));
    }
    function b(E, k, z, D, R, I, C) {
        C === !0
            ? s.vertexAttribIPointer(E, k, z, R, I)
            : s.vertexAttribPointer(E, k, z, D, R, I);
    }
    function y(E, k, z, D) {
        m();
        let R = D.attributes, I = z.getAttributes(), C = k.defaultAttributeValues;
        for (let A in I) {
            let L = I[A];
            if (L.location >= 0) {
                let O = R[A];
                if ((O === void 0 &&
                    (A === "instanceMatrix" &&
                        E.instanceMatrix &&
                        (O = E.instanceMatrix),
                        A === "instanceColor" &&
                            E.instanceColor &&
                            (O = E.instanceColor)),
                    O !== void 0)) {
                    let N = O.normalized, H = O.itemSize, q = t.get(O);
                    if (q === void 0)
                        continue;
                    let K = q.buffer, W = q.type, Y = q.bytesPerElement, j = W === s.INT || W === s.UNSIGNED_INT || O.gpuType === _f;
                    if (O.isInterleavedBufferAttribute) {
                        let Z = O.data, $ = Z.stride, Q = O.offset;
                        if (Z.isInstancedInterleavedBuffer) {
                            for (let J = 0; J < L.locationSize; J++)
                                v(L.location + J, Z.meshPerAttribute);
                            E.isInstancedMesh !== !0 &&
                                D._maxInstanceCount === void 0 &&
                                (D._maxInstanceCount = Z.meshPerAttribute * Z.count);
                        }
                        else
                            for (let J = 0; J < L.locationSize; J++)
                                d(L.location + J);
                        s.bindBuffer(s.ARRAY_BUFFER, K);
                        for (let J = 0; J < L.locationSize; J++)
                            b(L.location + J, H / L.locationSize, W, N, $ * Y, (Q + (H / L.locationSize) * J) * Y, j);
                    }
                    else {
                        if (O.isInstancedBufferAttribute) {
                            for (let Z = 0; Z < L.locationSize; Z++)
                                v(L.location + Z, O.meshPerAttribute);
                            E.isInstancedMesh !== !0 &&
                                D._maxInstanceCount === void 0 &&
                                (D._maxInstanceCount = O.meshPerAttribute * O.count);
                        }
                        else
                            for (let Z = 0; Z < L.locationSize; Z++)
                                d(L.location + Z);
                        s.bindBuffer(s.ARRAY_BUFFER, K);
                        for (let Z = 0; Z < L.locationSize; Z++)
                            b(L.location + Z, H / L.locationSize, W, N, H * Y, (H / L.locationSize) * Z * Y, j);
                    }
                }
                else if (C !== void 0) {
                    let N = C[A];
                    if (N !== void 0)
                        switch (N.length) {
                            case 2:
                                s.vertexAttrib2fv(L.location, N);
                                break;
                            case 3:
                                s.vertexAttrib3fv(L.location, N);
                                break;
                            case 4:
                                s.vertexAttrib4fv(L.location, N);
                                break;
                            default:
                                s.vertexAttrib1fv(L.location, N);
                        }
                }
            }
        }
        x();
    }
    function w() {
        _();
        for (let E in i) {
            let k = i[E];
            for (let z in k) {
                let D = k[z];
                for (let R in D)
                    (c(D[R].object), delete D[R]);
                delete k[z];
            }
            delete i[E];
        }
    }
    function S(E) {
        if (i[E.id] === void 0)
            return;
        let k = i[E.id];
        for (let z in k) {
            let D = k[z];
            for (let R in D)
                (c(D[R].object), delete D[R]);
            delete k[z];
        }
        delete i[E.id];
    }
    function M(E) {
        for (let k in i) {
            let z = i[k];
            if (z[E.id] === void 0)
                continue;
            let D = z[E.id];
            for (let R in D)
                (c(D[R].object), delete D[R]);
            delete z[E.id];
        }
    }
    function _() {
        (T(), (o = !0), r !== n && ((r = n), h(r.object)));
    }
    function T() {
        ((n.geometry = null), (n.program = null), (n.wireframe = !1));
    }
    return {
        setup: a,
        reset: _,
        resetDefaultState: T,
        dispose: w,
        releaseStatesOfGeometry: S,
        releaseStatesOfProgram: M,
        initAttributes: m,
        enableAttribute: d,
        disableUnusedAttributes: x,
    };
}
function g5(s, t, e) {
    let i;
    function n(h) {
        i = h;
    }
    function r(h, c) {
        (s.drawArrays(i, h, c), e.update(c, i, 1));
    }
    function o(h, c, f) {
        f !== 0 && (s.drawArraysInstanced(i, h, c, f), e.update(c, i, f));
    }
    function a(h, c, f) {
        if (f === 0)
            return;
        t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, h, 0, c, 0, f);
        let p = 0;
        for (let g = 0; g < f; g++)
            p += c[g];
        e.update(p, i, 1);
    }
    function l(h, c, f, u) {
        if (f === 0)
            return;
        let p = t.get("WEBGL_multi_draw");
        if (p === null)
            for (let g = 0; g < h.length; g++)
                o(h[g], c[g], u[g]);
        else {
            p.multiDrawArraysInstancedWEBGL(i, h, 0, c, 0, u, 0, f);
            let g = 0;
            for (let m = 0; m < f; m++)
                g += c[m] * u[m];
            e.update(g, i, 1);
        }
    }
    ((this.setMode = n),
        (this.render = r),
        (this.renderInstances = o),
        (this.renderMultiDraw = a),
        (this.renderMultiDrawInstances = l));
}
function v5(s, t, e, i) {
    let n;
    function r() {
        if (n !== void 0)
            return n;
        if (t.has("EXT_texture_filter_anisotropic") === !0) {
            let M = t.get("EXT_texture_filter_anisotropic");
            n = s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
        }
        else
            n = 0;
        return n;
    }
    function o(M) {
        return !(M !== __ctx.Ni &&
            i.convert(M) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT));
    }
    function a(M) {
        let _ = M === __ctx.Bn &&
            (t.has("EXT_color_buffer_half_float") ||
                t.has("EXT_color_buffer_float"));
        return !(M !== __ctx.Sn &&
            i.convert(M) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE) &&
            M !== __ctx._n &&
            !_);
    }
    function l(M) {
        if (M === "highp") {
            if (s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.HIGH_FLOAT).precision >
                0 &&
                s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.HIGH_FLOAT)
                    .precision > 0)
                return "highp";
            M = "mediump";
        }
        return M === "mediump" &&
            s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.MEDIUM_FLOAT).precision >
                0 &&
            s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.MEDIUM_FLOAT)
                .precision > 0
            ? "mediump"
            : "lowp";
    }
    let h = e.precision !== void 0 ? e.precision : "highp", c = l(h);
    c !== h &&
        (console.warn("THREE.WebGLRenderer:", h, "not supported, using", c, "instead."),
            (h = c));
    let f = e.logarithmicDepthBuffer === !0, u = e.reversedDepthBuffer === !0 && t.has("EXT_clip_control"), p = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), g = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), m = s.getParameter(s.MAX_TEXTURE_SIZE), d = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), v = s.getParameter(s.MAX_VERTEX_ATTRIBS), x = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), b = s.getParameter(s.MAX_VARYING_VECTORS), y = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), w = g > 0, S = s.getParameter(s.MAX_SAMPLES);
    return {
        isWebGL2: !0,
        getMaxAnisotropy: r,
        getMaxPrecision: l,
        textureFormatReadable: o,
        textureTypeReadable: a,
        precision: h,
        logarithmicDepthBuffer: f,
        reversedDepthBuffer: u,
        maxTextures: p,
        maxVertexTextures: g,
        maxTextureSize: m,
        maxCubemapSize: d,
        maxAttributes: v,
        maxVertexUniforms: x,
        maxVaryings: b,
        maxFragmentUniforms: y,
        vertexTextures: w,
        maxSamples: S,
    };
}
function x5(s) {
    let t = this, e = null, i = 0, n = !1, r = !1, o = new er(), a = new __ctx.Ze(), l = { value: null, needsUpdate: !1 };
    ((this.uniform = l),
        (this.numPlanes = 0),
        (this.numIntersection = 0),
        (this.init = function (f, u) {
            let p = f.length !== 0 || u || i !== 0 || n;
            return ((n = u), (i = f.length), p);
        }),
        (this.beginShadows = function () {
            ((r = !0), c(null));
        }),
        (this.endShadows = function () {
            r = !1;
        }),
        (this.setGlobalState = function (f, u) {
            e = c(f, u, 0);
        }),
        (this.setState = function (f, u, p) {
            let g = f.clippingPlanes, m = f.clipIntersection, d = f.clipShadows, v = s.get(f);
            if (!n || g === null || g.length === 0 || (r && !d))
                r ? c(null) : h();
            else {
                let x = r ? 0 : i, b = x * 4, y = v.clippingState || null;
                ((l.value = y), (y = c(g, u, b, p)));
                for (let w = 0; w !== b; ++w)
                    y[w] = e[w];
                ((v.clippingState = y),
                    (this.numIntersection = m ? this.numPlanes : 0),
                    (this.numPlanes += x));
            }
        }));
    function h() {
        (l.value !== e && ((l.value = e), (l.needsUpdate = i > 0)),
            (t.numPlanes = i),
            (t.numIntersection = 0));
    }
    function c(f, u, p, g) {
        let m = f !== null ? f.length : 0, d = null;
        if (m !== 0) {
            if (((d = l.value), g !== !0 || d === null)) {
                let v = p + m * 4, x = u.matrixWorldInverse;
                (a.getNormalMatrix(x),
                    (d === null || d.length < v) && (d = new Float32Array(v)));
                for (let b = 0, y = p; b !== m; ++b, y += 4)
                    (o.copy(f[b]).applyMatrix4(x, a),
                        o.normal.toArray(d, y),
                        (d[y + 3] = o.constant));
            }
            ((l.value = d), (l.needsUpdate = !0));
        }
        return ((t.numPlanes = m), (t.numIntersection = 0), d);
    }
}
function y5(s) {
    let t = new WeakMap();
    function e(o, a) {
        return (a === wf ? (o.mapping = sa) : a === Mf && (o.mapping = ra), o);
    }
    function i(o) {
        if (o && o.isTexture) {
            let a = o.mapping;
            if (a === wf || a === Mf)
                if (t.has(o)) {
                    let l = t.get(o).texture;
                    return e(l, o.mapping);
                }
                else {
                    let l = o.image;
                    if (l && l.height > 0) {
                        let h = new __ctx.Ka(l.height);
                        return (h.fromEquirectangularTexture(s, o),
                            t.set(o, h),
                            o.addEventListener("dispose", n),
                            e(h.texture, o.mapping));
                    }
                    else
                        return null;
                }
        }
        return o;
    }
    function n(o) {
        let a = o.target;
        a.removeEventListener("dispose", n);
        let l = t.get(a);
        l !== void 0 && (t.delete(a), l.dispose());
    }
    function r() {
        t = new WeakMap();
    }
    return { get: i, dispose: r };
}
var hl = 4, Yg = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], fa = 20, Qp = new __ctx.jr(), Kg = new __ctx.Ae(), $p = null, t0 = 0, e0 = 0, i0 = !1, ha = (1 + Math.sqrt(5)) / 2, cl = 1 / ha, Zg = [
    new __ctx._t(-ha, cl, 0),
    new __ctx._t(ha, cl, 0),
    new __ctx._t(-cl, 0, ha),
    new __ctx._t(cl, 0, ha),
    new __ctx._t(0, ha, -cl),
    new __ctx._t(0, ha, cl),
    new __ctx._t(-1, 1, -1),
    new __ctx._t(1, 1, -1),
    new __ctx._t(-1, 1, 1),
    new __ctx._t(1, 1, 1),
], b5 = new __ctx._t();
__ctx.ul = class {
    constructor(t) {
        ((this._renderer = t),
            (this._pingPongRenderTarget = null),
            (this._lodMax = 0),
            (this._cubeSize = 0),
            (this._lodPlanes = []),
            (this._sizeLods = []),
            (this._sigmas = []),
            (this._blurMaterial = null),
            (this._cubemapMaterial = null),
            (this._equirectMaterial = null),
            this._compileMaterial(this._blurMaterial));
    }
    fromScene(t, e = 0, i = 0.1, n = 100, r = {}) {
        let { size: o = 256, position: a = b5 } = r;
        (($p = this._renderer.getRenderTarget()),
            (t0 = this._renderer.getActiveCubeFace()),
            (e0 = this._renderer.getActiveMipmapLevel()),
            (i0 = this._renderer.xr.enabled),
            (this._renderer.xr.enabled = !1),
            this._setSize(o));
        let l = this._allocateTargets();
        return ((l.depthBuffer = !0),
            this._sceneToCubeUV(t, i, n, l, a),
            e > 0 && this._blur(l, 0, 0, e),
            this._applyPMREM(l),
            this._cleanup(l),
            l);
    }
    fromEquirectangular(t, e = null) {
        return this._fromTexture(t, e);
    }
    fromCubemap(t, e = null) {
        return this._fromTexture(t, e);
    }
    compileCubemapShader() {
        this._cubemapMaterial === null &&
            ((this._cubemapMaterial = $g()),
                this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
        this._equirectMaterial === null &&
            ((this._equirectMaterial = Qg()),
                this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
        (this._dispose(),
            this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
            this._equirectMaterial !== null && this._equirectMaterial.dispose());
    }
    _setSize(t) {
        ((this._lodMax = Math.floor(Math.log2(t))),
            (this._cubeSize = Math.pow(2, this._lodMax)));
    }
    _dispose() {
        (this._blurMaterial !== null && this._blurMaterial.dispose(),
            this._pingPongRenderTarget !== null &&
                this._pingPongRenderTarget.dispose());
        for (let t = 0; t < this._lodPlanes.length; t++)
            this._lodPlanes[t].dispose();
    }
    _cleanup(t) {
        (this._renderer.setRenderTarget($p, t0, e0),
            (this._renderer.xr.enabled = i0),
            (t.scissorTest = !1),
            ou(t, 0, 0, t.width, t.height));
    }
    _fromTexture(t, e) {
        (t.mapping === sa || t.mapping === ra
            ? this._setSize(t.image.length === 0
                ? 16
                : t.image[0].width || t.image[0].image.width)
            : this._setSize(t.image.width / 4),
            ($p = this._renderer.getRenderTarget()),
            (t0 = this._renderer.getActiveCubeFace()),
            (e0 = this._renderer.getActiveMipmapLevel()),
            (i0 = this._renderer.xr.enabled),
            (this._renderer.xr.enabled = !1));
        let i = e || this._allocateTargets();
        return (this._textureToCubeUV(t, i),
            this._applyPMREM(i),
            this._cleanup(i),
            i);
    }
    _allocateTargets() {
        let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, i = {
            magFilter: __ctx.fi,
            minFilter: __ctx.fi,
            generateMipmaps: !1,
            type: __ctx.Bn,
            format: __ctx.Ni,
            colorSpace: __ctx.Cn,
            depthBuffer: !1,
        }, n = Jg(t, e, i);
        if (this._pingPongRenderTarget === null ||
            this._pingPongRenderTarget.width !== t ||
            this._pingPongRenderTarget.height !== e) {
            (this._pingPongRenderTarget !== null && this._dispose(),
                (this._pingPongRenderTarget = Jg(t, e, i)));
            let { _lodMax: r } = this;
            (({
                sizeLods: this._sizeLods,
                lodPlanes: this._lodPlanes,
                sigmas: this._sigmas,
            } = w5(r)),
                (this._blurMaterial = M5(r, t, e)));
        }
        return n;
    }
    _compileMaterial(t) {
        let e = new __ctx.Xe(this._lodPlanes[0], t);
        this._renderer.compile(e, Qp);
    }
    _sceneToCubeUV(t, e, i, n, r) {
        let l = new __ctx.hn(90, 1, e, i), h = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], f = this._renderer, u = f.autoClear, p = f.toneMapping;
        (f.getClearColor(Kg),
            (f.toneMapping = __ctx.ms),
            (f.autoClear = !1),
            f.state.buffers.depth.getReversed() &&
                (f.setRenderTarget(n), f.clearDepth(), f.setRenderTarget(null)));
        let m = new __ctx.Kn({
            name: "PMREM.Background",
            side: __ctx.nn,
            depthWrite: !1,
            depthTest: !1,
        }), d = new __ctx.Xe(new __ctx.Vr(), m), v = !1, x = t.background;
        x
            ? x.isColor && (m.color.copy(x), (t.background = null), (v = !0))
            : (m.color.copy(Kg), (v = !0));
        for (let b = 0; b < 6; b++) {
            let y = b % 3;
            y === 0
                ? (l.up.set(0, h[b], 0),
                    l.position.set(r.x, r.y, r.z),
                    l.lookAt(r.x + c[b], r.y, r.z))
                : y === 1
                    ? (l.up.set(0, 0, h[b]),
                        l.position.set(r.x, r.y, r.z),
                        l.lookAt(r.x, r.y + c[b], r.z))
                    : (l.up.set(0, h[b], 0),
                        l.position.set(r.x, r.y, r.z),
                        l.lookAt(r.x, r.y, r.z + c[b]));
            let w = this._cubeSize;
            (ou(n, y * w, b > 2 ? w : 0, w, w),
                f.setRenderTarget(n),
                v && f.render(d, l),
                f.render(t, l));
        }
        (d.geometry.dispose(),
            d.material.dispose(),
            (f.toneMapping = p),
            (f.autoClear = u),
            (t.background = x));
    }
    _textureToCubeUV(t, e) {
        let i = this._renderer, n = t.mapping === sa || t.mapping === ra;
        n
            ? (this._cubemapMaterial === null && (this._cubemapMaterial = $g()),
                (this._cubemapMaterial.uniforms.flipEnvMap.value =
                    t.isRenderTargetTexture === !1 ? -1 : 1))
            : this._equirectMaterial === null && (this._equirectMaterial = Qg());
        let r = n ? this._cubemapMaterial : this._equirectMaterial, o = new __ctx.Xe(this._lodPlanes[0], r), a = r.uniforms;
        a.envMap.value = t;
        let l = this._cubeSize;
        (ou(e, 0, 0, 3 * l, 2 * l), i.setRenderTarget(e), i.render(o, Qp));
    }
    _applyPMREM(t) {
        let e = this._renderer, i = e.autoClear;
        e.autoClear = !1;
        let n = this._lodPlanes.length;
        for (let r = 1; r < n; r++) {
            let o = Math.sqrt(this._sigmas[r] * this._sigmas[r] -
                this._sigmas[r - 1] * this._sigmas[r - 1]), a = Zg[(n - r - 1) % Zg.length];
            this._blur(t, r - 1, r, o, a);
        }
        e.autoClear = i;
    }
    _blur(t, e, i, n, r) {
        let o = this._pingPongRenderTarget;
        (this._halfBlur(t, o, e, i, n, "latitudinal", r),
            this._halfBlur(o, t, i, i, n, "longitudinal", r));
    }
    _halfBlur(t, e, i, n, r, o, a) {
        let l = this._renderer, h = this._blurMaterial;
        o !== "latitudinal" &&
            o !== "longitudinal" &&
            console.error("blur direction must be either latitudinal or longitudinal!");
        let c = 3, f = new __ctx.Xe(this._lodPlanes[n], h), u = h.uniforms, p = this._sizeLods[i] - 1, g = isFinite(r) ? Math.PI / (2 * p) : (2 * Math.PI) / (2 * fa - 1), m = r / g, d = isFinite(r) ? 1 + Math.floor(c * m) : fa;
        d > fa &&
            console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${fa}`);
        let v = [], x = 0;
        for (let M = 0; M < fa; ++M) {
            let _ = M / m, T = Math.exp((-_ * _) / 2);
            (v.push(T), M === 0 ? (x += T) : M < d && (x += 2 * T));
        }
        for (let M = 0; M < v.length; M++)
            v[M] = v[M] / x;
        ((u.envMap.value = t.texture),
            (u.samples.value = d),
            (u.weights.value = v),
            (u.latitudinal.value = o === "latitudinal"),
            a && (u.poleAxis.value = a));
        let { _lodMax: b } = this;
        ((u.dTheta.value = g), (u.mipInt.value = b - i));
        let y = this._sizeLods[n], w = 3 * y * (n > b - hl ? n - b + hl : 0), S = 4 * (this._cubeSize - y);
        (ou(e, w, S, 3 * y, 2 * y), l.setRenderTarget(e), l.render(f, Qp));
    }
};
function w5(s) {
    let t = [], e = [], i = [], n = s, r = s - hl + 1 + Yg.length;
    for (let o = 0; o < r; o++) {
        let a = Math.pow(2, n);
        e.push(a);
        let l = 1 / a;
        (o > s - hl ? (l = Yg[o - s + hl - 1]) : o === 0 && (l = 0), i.push(l));
        let h = 1 / (a - 2), c = -h, f = 1 + h, u = [c, c, f, c, f, f, c, c, f, f, c, f], p = 6, g = 6, m = 3, d = 2, v = 1, x = new Float32Array(m * g * p), b = new Float32Array(d * g * p), y = new Float32Array(v * g * p);
        for (let S = 0; S < p; S++) {
            let M = ((S % 3) * 2) / 3 - 1, _ = S > 2 ? 0 : -1, T = [
                M,
                _,
                0,
                M + 2 / 3,
                _,
                0,
                M + 2 / 3,
                _ + 1,
                0,
                M,
                _,
                0,
                M + 2 / 3,
                _ + 1,
                0,
                M,
                _ + 1,
                0,
            ];
            (x.set(T, m * g * S), b.set(u, d * g * S));
            let E = [S, S, S, S, S, S];
            y.set(E, v * g * S);
        }
        let w = new __ctx.Ci();
        (w.setAttribute("position", new __ctx.qe(x, m)),
            w.setAttribute("uv", new __ctx.qe(b, d)),
            w.setAttribute("faceIndex", new __ctx.qe(y, v)),
            t.push(w),
            n > hl && n--);
    }
    return { lodPlanes: t, sizeLods: e, sigmas: i };
}
function Jg(s, t, e) {
    let i = new __ctx.is(s, t, e);
    return ((i.texture.mapping = Lc),
        (i.texture.name = "PMREM.cubeUv"),
        (i.scissorTest = !0),
        i);
}
function ou(s, t, e, i, n) {
    (s.viewport.set(t, e, i, n), s.scissor.set(t, e, i, n));
}
function M5(s, t, e) {
    let i = new Float32Array(fa), n = new __ctx._t(0, 1, 0);
    return new __ctx.Xi({
        name: "SphericalGaussianBlur",
        defines: {
            n: fa,
            CUBEUV_TEXEL_WIDTH: 1 / t,
            CUBEUV_TEXEL_HEIGHT: 1 / e,
            CUBEUV_MAX_MIP: `${s}.0`,
        },
        uniforms: {
            envMap: { value: null },
            samples: { value: 1 },
            weights: { value: i },
            latitudinal: { value: !1 },
            dTheta: { value: 0 },
            mipInt: { value: 0 },
            poleAxis: { value: n },
        },
        vertexShader: u0(),
        fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
        blending: __ctx.Xs,
        depthTest: !1,
        depthWrite: !1,
    });
}
function Qg() {
    return new __ctx.Xi({
        name: "EquirectangularToCubeUV",
        uniforms: { envMap: { value: null } },
        vertexShader: u0(),
        fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
        blending: __ctx.Xs,
        depthTest: !1,
        depthWrite: !1,
    });
}
function $g() {
    return new __ctx.Xi({
        name: "CubemapToCubeUV",
        uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
        vertexShader: u0(),
        fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
        blending: __ctx.Xs,
        depthTest: !1,
        depthWrite: !1,
    });
}
function u0() {
    return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function S5(s) {
    let t = new WeakMap(), e = null;
    function i(a) {
        if (a && a.isTexture) {
            let l = a.mapping, h = l === wf || l === Mf, c = l === sa || l === ra;
            if (h || c) {
                let f = t.get(a), u = f !== void 0 ? f.texture.pmremVersion : 0;
                if (a.isRenderTargetTexture && a.pmremVersion !== u)
                    return (e === null && (e = new __ctx.ul(s)),
                        (f = h ? e.fromEquirectangular(a, f) : e.fromCubemap(a, f)),
                        (f.texture.pmremVersion = a.pmremVersion),
                        t.set(a, f),
                        f.texture);
                if (f !== void 0)
                    return f.texture;
                {
                    let p = a.image;
                    return (h && p && p.height > 0) || (c && p && n(p))
                        ? (e === null && (e = new __ctx.ul(s)),
                            (f = h ? e.fromEquirectangular(a) : e.fromCubemap(a)),
                            (f.texture.pmremVersion = a.pmremVersion),
                            t.set(a, f),
                            a.addEventListener("dispose", r),
                            f.texture)
                        : null;
                }
            }
        }
        return a;
    }
    function n(a) {
        let l = 0, h = 6;
        for (let c = 0; c < h; c++)
            a[c] !== void 0 && l++;
        return l === h;
    }
    function r(a) {
        let l = a.target;
        l.removeEventListener("dispose", r);
        let h = t.get(l);
        h !== void 0 && (t.delete(l), h.dispose());
    }
    function o() {
        ((t = new WeakMap()), e !== null && (e.dispose(), (e = null)));
    }
    return { get: i, dispose: o };
}
function _5(s) {
    let t = {};
    function e(i) {
        if (t[i] !== void 0)
            return t[i];
        let n;
        switch (i) {
            case "WEBGL_depth_texture":
                n =
                    s.getExtension("WEBGL_depth_texture") ||
                        s.getExtension("MOZ_WEBGL_depth_texture") ||
                        s.getExtension("WEBKIT_WEBGL_depth_texture");
                break;
            case "EXT_texture_filter_anisotropic":
                n =
                    s.getExtension("EXT_texture_filter_anisotropic") ||
                        s.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
                        s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
                break;
            case "WEBGL_compressed_texture_s3tc":
                n =
                    s.getExtension("WEBGL_compressed_texture_s3tc") ||
                        s.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
                        s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
                break;
            case "WEBGL_compressed_texture_pvrtc":
                n =
                    s.getExtension("WEBGL_compressed_texture_pvrtc") ||
                        s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
                break;
            default:
                n = s.getExtension(i);
        }
        return ((t[i] = n), n);
    }
    return {
        has: function (i) {
            return e(i) !== null;
        },
        init: function () {
            (e("EXT_color_buffer_float"),
                e("WEBGL_clip_cull_distance"),
                e("OES_texture_float_linear"),
                e("EXT_color_buffer_half_float"),
                e("WEBGL_multisampled_render_to_texture"),
                e("WEBGL_render_shared_exponent"));
        },
        get: function (i) {
            let n = e(i);
            return (n === null &&
                Ga("THREE.WebGLRenderer: " + i + " extension not supported."),
                n);
        },
    };
}
function E5(s, t, e, i) {
    let n = {}, r = new WeakMap();
    function o(f) {
        let u = f.target;
        u.index !== null && t.remove(u.index);
        for (let g in u.attributes)
            t.remove(u.attributes[g]);
        (u.removeEventListener("dispose", o), delete n[u.id]);
        let p = r.get(u);
        (p && (t.remove(p), r.delete(u)),
            i.releaseStatesOfGeometry(u),
            u.isInstancedBufferGeometry === !0 && delete u._maxInstanceCount,
            e.memory.geometries--);
    }
    function a(f, u) {
        return (n[u.id] === !0 ||
            (u.addEventListener("dispose", o),
                (n[u.id] = !0),
                e.memory.geometries++),
            u);
    }
    function l(f) {
        let u = f.attributes;
        for (let p in u)
            t.update(u[p], s.ARRAY_BUFFER);
    }
    function h(f) {
        let u = [], p = f.index, g = f.attributes.position, m = 0;
        if (p !== null) {
            let x = p.array;
            m = p.version;
            for (let b = 0, y = x.length; b < y; b += 3) {
                let w = x[b + 0], S = x[b + 1], M = x[b + 2];
                u.push(w, S, S, M, M, w);
            }
        }
        else if (g !== void 0) {
            let x = g.array;
            m = g.version;
            for (let b = 0, y = x.length / 3 - 1; b < y; b += 3) {
                let w = b + 0, S = b + 1, M = b + 2;
                u.push(w, S, S, M, M, w);
            }
        }
        else
            return;
        let d = new (jp(u) ? dc : uc)(u, 1);
        d.version = m;
        let v = r.get(f);
        (v && t.remove(v), r.set(f, d));
    }
    function c(f) {
        let u = r.get(f);
        if (u) {
            let p = f.index;
            p !== null && u.version < p.version && h(f);
        }
        else
            h(f);
        return r.get(f);
    }
    return { get: a, update: l, getWireframeAttribute: c };
}
function T5(s, t, e) {
    let i;
    function n(u) {
        i = u;
    }
    let r, o;
    function a(u) {
        ((r = u.type), (o = u.bytesPerElement));
    }
    function l(u, p) {
        (s.drawElements(i, p, r, u * o), e.update(p, i, 1));
    }
    function h(u, p, g) {
        g !== 0 &&
            (s.drawElementsInstanced(i, p, r, u * o, g), e.update(p, i, g));
    }
    function c(u, p, g) {
        if (g === 0)
            return;
        t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, p, 0, r, u, 0, g);
        let d = 0;
        for (let v = 0; v < g; v++)
            d += p[v];
        e.update(d, i, 1);
    }
    function f(u, p, g, m) {
        if (g === 0)
            return;
        let d = t.get("WEBGL_multi_draw");
        if (d === null)
            for (let v = 0; v < u.length; v++)
                h(u[v] / o, p[v], m[v]);
        else {
            d.multiDrawElementsInstancedWEBGL(i, p, 0, r, u, 0, m, 0, g);
            let v = 0;
            for (let x = 0; x < g; x++)
                v += p[x] * m[x];
            e.update(v, i, 1);
        }
    }
    ((this.setMode = n),
        (this.setIndex = a),
        (this.render = l),
        (this.renderInstances = h),
        (this.renderMultiDraw = c),
        (this.renderMultiDrawInstances = f));
}
function A5(s) {
    let t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    function i(r, o, a) {
        switch ((e.calls++, o)) {
            case s.TRIANGLES:
                e.triangles += a * (r / 3);
                break;
            case s.LINES:
                e.lines += a * (r / 2);
                break;
            case s.LINE_STRIP:
                e.lines += a * (r - 1);
                break;
            case s.LINE_LOOP:
                e.lines += a * r;
                break;
            case s.POINTS:
                e.points += a * r;
                break;
            default:
                console.error("THREE.WebGLInfo: Unknown draw mode:", o);
                break;
        }
    }
    function n() {
        ((e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0));
    }
    return {
        memory: t,
        render: e,
        programs: null,
        autoReset: !0,
        reset: n,
        update: i,
    };
}
function R5(s, t, e) {
    let i = new WeakMap(), n = new __ctx.We();
    function r(o, a, l) {
        let h = o.morphTargetInfluences, c = a.morphAttributes.position ||
            a.morphAttributes.normal ||
            a.morphAttributes.color, f = c !== void 0 ? c.length : 0, u = i.get(a);
        if (u === void 0 || u.count !== f) {
            let T = function () {
                (M.dispose(), i.delete(a), a.removeEventListener("dispose", T));
            };
            u !== void 0 && u.texture.dispose();
            let p = a.morphAttributes.position !== void 0, g = a.morphAttributes.normal !== void 0, m = a.morphAttributes.color !== void 0, d = a.morphAttributes.position || [], v = a.morphAttributes.normal || [], x = a.morphAttributes.color || [], b = 0;
            (p === !0 && (b = 1), g === !0 && (b = 2), m === !0 && (b = 3));
            let y = a.attributes.position.count * b, w = 1;
            y > t.maxTextureSize &&
                ((w = Math.ceil(y / t.maxTextureSize)), (y = t.maxTextureSize));
            let S = new Float32Array(y * w * 4 * f), M = new __ctx.Jo(S, y, w, f);
            ((M.type = __ctx._n), (M.needsUpdate = !0));
            let _ = b * 4;
            for (let E = 0; E < f; E++) {
                let k = d[E], z = v[E], D = x[E], R = y * w * 4 * E;
                for (let I = 0; I < k.count; I++) {
                    let C = I * _;
                    (p === !0 &&
                        (n.fromBufferAttribute(k, I),
                            (S[R + C + 0] = n.x),
                            (S[R + C + 1] = n.y),
                            (S[R + C + 2] = n.z),
                            (S[R + C + 3] = 0)),
                        g === !0 &&
                            (n.fromBufferAttribute(z, I),
                                (S[R + C + 4] = n.x),
                                (S[R + C + 5] = n.y),
                                (S[R + C + 6] = n.z),
                                (S[R + C + 7] = 0)),
                        m === !0 &&
                            (n.fromBufferAttribute(D, I),
                                (S[R + C + 8] = n.x),
                                (S[R + C + 9] = n.y),
                                (S[R + C + 10] = n.z),
                                (S[R + C + 11] = D.itemSize === 4 ? n.w : 1)));
                }
            }
            ((u = { count: f, texture: M, size: new __ctx.je(y, w) }),
                i.set(a, u),
                a.addEventListener("dispose", T));
        }
        if (o.isInstancedMesh === !0 && o.morphTexture !== null)
            l.getUniforms().setValue(s, "morphTexture", o.morphTexture, e);
        else {
            let p = 0;
            for (let m = 0; m < h.length; m++)
                p += h[m];
            let g = a.morphTargetsRelative ? 1 : 1 - p;
            (l.getUniforms().setValue(s, "morphTargetBaseInfluence", g),
                l.getUniforms().setValue(s, "morphTargetInfluences", h));
        }
        (l.getUniforms().setValue(s, "morphTargetsTexture", u.texture, e),
            l.getUniforms().setValue(s, "morphTargetsTextureSize", u.size));
    }
    return { update: r };
}
function k5(s, t, e, i) {
    let n = new WeakMap();
    function r(l) {
        let h = i.render.frame, c = l.geometry, f = t.get(l, c);
        if ((n.get(f) !== h && (t.update(f), n.set(f, h)),
            l.isInstancedMesh &&
                (l.hasEventListener("dispose", a) === !1 &&
                    l.addEventListener("dispose", a),
                    n.get(l) !== h &&
                        (e.update(l.instanceMatrix, s.ARRAY_BUFFER),
                            l.instanceColor !== null &&
                                e.update(l.instanceColor, s.ARRAY_BUFFER),
                            n.set(l, h))),
            l.isSkinnedMesh)) {
            let u = l.skeleton;
            n.get(u) !== h && (u.update(), n.set(u, h));
        }
        return f;
    }
    function o() {
        n = new WeakMap();
    }
    function a(l) {
        let h = l.target;
        (h.removeEventListener("dispose", a),
            e.remove(h.instanceMatrix),
            h.instanceColor !== null && e.remove(h.instanceColor));
    }
    return { update: r, dispose: o };
}
var xv = new __ctx.en(), tv = new __ctx.ia(1, 1), yv = new __ctx.Jo(), bv = new __ctx.ja(), wv = new __ctx.$o(), ev = [], iv = [], nv = new Float32Array(16), sv = new Float32Array(9), rv = new Float32Array(4);
function dl(s, t, e) {
    let i = s[0];
    if (i <= 0 || i > 0)
        return s;
    let n = t * e, r = ev[n];
    if ((r === void 0 && ((r = new Float32Array(n)), (ev[n] = r)), t !== 0)) {
        i.toArray(r, 0);
        for (let o = 1, a = 0; o !== t; ++o)
            ((a += e), s[o].toArray(r, a));
    }
    return r;
}
function vn(s, t) {
    if (s.length !== t.length)
        return !1;
    for (let e = 0, i = s.length; e < i; e++)
        if (s[e] !== t[e])
            return !1;
    return !0;
}
function xn(s, t) {
    for (let e = 0, i = t.length; e < i; e++)
        s[e] = t[e];
}
function cu(s, t) {
    let e = iv[t];
    e === void 0 && ((e = new Int32Array(t)), (iv[t] = e));
    for (let i = 0; i !== t; ++i)
        e[i] = s.allocateTextureUnit();
    return e;
}
function C5(s, t) {
    let e = this.cache;
    e[0] !== t && (s.uniform1f(this.addr, t), (e[0] = t));
}
function I5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y) &&
            (s.uniform2f(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
        if (vn(e, t))
            return;
        (s.uniform2fv(this.addr, t), xn(e, t));
    }
}
function L5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
            (s.uniform3f(this.addr, t.x, t.y, t.z),
                (e[0] = t.x),
                (e[1] = t.y),
                (e[2] = t.z));
    else if (t.r !== void 0)
        (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) &&
            (s.uniform3f(this.addr, t.r, t.g, t.b),
                (e[0] = t.r),
                (e[1] = t.g),
                (e[2] = t.b));
    else {
        if (vn(e, t))
            return;
        (s.uniform3fv(this.addr, t), xn(e, t));
    }
}
function z5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
            (s.uniform4f(this.addr, t.x, t.y, t.z, t.w),
                (e[0] = t.x),
                (e[1] = t.y),
                (e[2] = t.z),
                (e[3] = t.w));
    else {
        if (vn(e, t))
            return;
        (s.uniform4fv(this.addr, t), xn(e, t));
    }
}
function F5(s, t) {
    let e = this.cache, i = t.elements;
    if (i === void 0) {
        if (vn(e, t))
            return;
        (s.uniformMatrix2fv(this.addr, !1, t), xn(e, t));
    }
    else {
        if (vn(e, i))
            return;
        (rv.set(i), s.uniformMatrix2fv(this.addr, !1, rv), xn(e, i));
    }
}
function P5(s, t) {
    let e = this.cache, i = t.elements;
    if (i === void 0) {
        if (vn(e, t))
            return;
        (s.uniformMatrix3fv(this.addr, !1, t), xn(e, t));
    }
    else {
        if (vn(e, i))
            return;
        (sv.set(i), s.uniformMatrix3fv(this.addr, !1, sv), xn(e, i));
    }
}
function D5(s, t) {
    let e = this.cache, i = t.elements;
    if (i === void 0) {
        if (vn(e, t))
            return;
        (s.uniformMatrix4fv(this.addr, !1, t), xn(e, t));
    }
    else {
        if (vn(e, i))
            return;
        (nv.set(i), s.uniformMatrix4fv(this.addr, !1, nv), xn(e, i));
    }
}
function N5(s, t) {
    let e = this.cache;
    e[0] !== t && (s.uniform1i(this.addr, t), (e[0] = t));
}
function O5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y) &&
            (s.uniform2i(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
        if (vn(e, t))
            return;
        (s.uniform2iv(this.addr, t), xn(e, t));
    }
}
function U5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
            (s.uniform3i(this.addr, t.x, t.y, t.z),
                (e[0] = t.x),
                (e[1] = t.y),
                (e[2] = t.z));
    else {
        if (vn(e, t))
            return;
        (s.uniform3iv(this.addr, t), xn(e, t));
    }
}
function B5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
            (s.uniform4i(this.addr, t.x, t.y, t.z, t.w),
                (e[0] = t.x),
                (e[1] = t.y),
                (e[2] = t.z),
                (e[3] = t.w));
    else {
        if (vn(e, t))
            return;
        (s.uniform4iv(this.addr, t), xn(e, t));
    }
}
function H5(s, t) {
    let e = this.cache;
    e[0] !== t && (s.uniform1ui(this.addr, t), (e[0] = t));
}
function V5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y) &&
            (s.uniform2ui(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
        if (vn(e, t))
            return;
        (s.uniform2uiv(this.addr, t), xn(e, t));
    }
}
function W5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
            (s.uniform3ui(this.addr, t.x, t.y, t.z),
                (e[0] = t.x),
                (e[1] = t.y),
                (e[2] = t.z));
    else {
        if (vn(e, t))
            return;
        (s.uniform3uiv(this.addr, t), xn(e, t));
    }
}
function q5(s, t) {
    let e = this.cache;
    if (t.x !== void 0)
        (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
            (s.uniform4ui(this.addr, t.x, t.y, t.z, t.w),
                (e[0] = t.x),
                (e[1] = t.y),
                (e[2] = t.z),
                (e[3] = t.w));
    else {
        if (vn(e, t))
            return;
        (s.uniform4uiv(this.addr, t), xn(e, t));
    }
}
function G5(s, t, e) {
    let i = this.cache, n = e.allocateTextureUnit();
    i[0] !== n && (s.uniform1i(this.addr, n), (i[0] = n));
    let r;
    (this.type === s.SAMPLER_2D_SHADOW
        ? ((tv.compareFunction = Gp), (r = tv))
        : (r = xv),
        e.setTexture2D(t || r, n));
}
function X5(s, t, e) {
    let i = this.cache, n = e.allocateTextureUnit();
    (i[0] !== n && (s.uniform1i(this.addr, n), (i[0] = n)),
        e.setTexture3D(t || bv, n));
}
function j5(s, t, e) {
    let i = this.cache, n = e.allocateTextureUnit();
    (i[0] !== n && (s.uniform1i(this.addr, n), (i[0] = n)),
        e.setTextureCube(t || wv, n));
}
function Y5(s, t, e) {
    let i = this.cache, n = e.allocateTextureUnit();
    (i[0] !== n && (s.uniform1i(this.addr, n), (i[0] = n)),
        e.setTexture2DArray(t || yv, n));
}
function K5(s) {
    switch (s) {
        case 5126:
            return C5;
        case 35664:
            return I5;
        case 35665:
            return L5;
        case 35666:
            return z5;
        case 35674:
            return F5;
        case 35675:
            return P5;
        case 35676:
            return D5;
        case 5124:
        case 35670:
            return N5;
        case 35667:
        case 35671:
            return O5;
        case 35668:
        case 35672:
            return U5;
        case 35669:
        case 35673:
            return B5;
        case 5125:
            return H5;
        case 36294:
            return V5;
        case 36295:
            return W5;
        case 36296:
            return q5;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
            return G5;
        case 35679:
        case 36299:
        case 36307:
            return X5;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
            return j5;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
            return Y5;
    }
}
function Z5(s, t) {
    s.uniform1fv(this.addr, t);
}
function J5(s, t) {
    let e = dl(t, this.size, 2);
    s.uniform2fv(this.addr, e);
}
function Q5(s, t) {
    let e = dl(t, this.size, 3);
    s.uniform3fv(this.addr, e);
}
function $5(s, t) {
    let e = dl(t, this.size, 4);
    s.uniform4fv(this.addr, e);
}
function tS(s, t) {
    let e = dl(t, this.size, 4);
    s.uniformMatrix2fv(this.addr, !1, e);
}
function eS(s, t) {
    let e = dl(t, this.size, 9);
    s.uniformMatrix3fv(this.addr, !1, e);
}
function iS(s, t) {
    let e = dl(t, this.size, 16);
    s.uniformMatrix4fv(this.addr, !1, e);
}
function nS(s, t) {
    s.uniform1iv(this.addr, t);
}
function sS(s, t) {
    s.uniform2iv(this.addr, t);
}
function rS(s, t) {
    s.uniform3iv(this.addr, t);
}
function oS(s, t) {
    s.uniform4iv(this.addr, t);
}
function aS(s, t) {
    s.uniform1uiv(this.addr, t);
}
function lS(s, t) {
    s.uniform2uiv(this.addr, t);
}
function cS(s, t) {
    s.uniform3uiv(this.addr, t);
}
function hS(s, t) {
    s.uniform4uiv(this.addr, t);
}
function fS(s, t, e) {
    let i = this.cache, n = t.length, r = cu(e, n);
    vn(i, r) || (s.uniform1iv(this.addr, r), xn(i, r));
    for (let o = 0; o !== n; ++o)
        e.setTexture2D(t[o] || xv, r[o]);
}
function uS(s, t, e) {
    let i = this.cache, n = t.length, r = cu(e, n);
    vn(i, r) || (s.uniform1iv(this.addr, r), xn(i, r));
    for (let o = 0; o !== n; ++o)
        e.setTexture3D(t[o] || bv, r[o]);
}
function dS(s, t, e) {
    let i = this.cache, n = t.length, r = cu(e, n);
    vn(i, r) || (s.uniform1iv(this.addr, r), xn(i, r));
    for (let o = 0; o !== n; ++o)
        e.setTextureCube(t[o] || wv, r[o]);
}
function pS(s, t, e) {
    let i = this.cache, n = t.length, r = cu(e, n);
    vn(i, r) || (s.uniform1iv(this.addr, r), xn(i, r));
    for (let o = 0; o !== n; ++o)
        e.setTexture2DArray(t[o] || yv, r[o]);
}
function mS(s) {
    switch (s) {
        case 5126:
            return Z5;
        case 35664:
            return J5;
        case 35665:
            return Q5;
        case 35666:
            return $5;
        case 35674:
            return tS;
        case 35675:
            return eS;
        case 35676:
            return iS;
        case 5124:
        case 35670:
            return nS;
        case 35667:
        case 35671:
            return sS;
        case 35668:
        case 35672:
            return rS;
        case 35669:
        case 35673:
            return oS;
        case 5125:
            return aS;
        case 36294:
            return lS;
        case 36295:
            return cS;
        case 36296:
            return hS;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
            return fS;
        case 35679:
        case 36299:
        case 36307:
            return uS;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
            return dS;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
            return pS;
    }
}
var s0 = class {
    constructor(t, e, i) {
        ((this.id = t),
            (this.addr = i),
            (this.cache = []),
            (this.type = e.type),
            (this.setValue = K5(e.type)));
    }
}, r0 = class {
    constructor(t, e, i) {
        ((this.id = t),
            (this.addr = i),
            (this.cache = []),
            (this.type = e.type),
            (this.size = e.size),
            (this.setValue = mS(e.type)));
    }
}, o0 = class {
    constructor(t) {
        ((this.id = t), (this.seq = []), (this.map = {}));
    }
    setValue(t, e, i) {
        let n = this.seq;
        for (let r = 0, o = n.length; r !== o; ++r) {
            let a = n[r];
            a.setValue(t, e[a.id], i);
        }
    }
}, n0 = /(\w+)(\])?(\[|\.)?/g;
function ov(s, t) {
    (s.seq.push(t), (s.map[t.id] = t));
}
function gS(s, t, e) {
    let i = s.name, n = i.length;
    for (n0.lastIndex = 0;;) {
        let r = n0.exec(i), o = n0.lastIndex, a = r[1], l = r[2] === "]", h = r[3];
        if ((l && (a = a | 0), h === void 0 || (h === "[" && o + 2 === n))) {
            ov(e, h === void 0 ? new s0(a, s, t) : new r0(a, s, t));
            break;
        }
        else {
            let f = e.map[a];
            (f === void 0 && ((f = new o0(a)), ov(e, f)), (e = f));
        }
    }
}
var fl = class {
    constructor(t, e) {
        ((this.seq = []), (this.map = {}));
        let i = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
        for (let n = 0; n < i; ++n) {
            let r = t.getActiveUniform(e, n), o = t.getUniformLocation(e, r.name);
            gS(r, o, this);
        }
    }
    setValue(t, e, i, n) {
        let r = this.map[e];
        r !== void 0 && r.setValue(t, i, n);
    }
    setOptional(t, e, i) {
        let n = e[i];
        n !== void 0 && this.setValue(t, i, n);
    }
    static upload(t, e, i, n) {
        for (let r = 0, o = e.length; r !== o; ++r) {
            let a = e[r], l = i[a.id];
            l.needsUpdate !== !1 && a.setValue(t, l.value, n);
        }
    }
    static seqWithValue(t, e) {
        let i = [];
        for (let n = 0, r = t.length; n !== r; ++n) {
            let o = t[n];
            o.id in e && i.push(o);
        }
        return i;
    }
};
function av(s, t, e) {
    let i = s.createShader(t);
    return (s.shaderSource(i, e), s.compileShader(i), i);
}
var vS = 37297, xS = 0;
function yS(s, t) {
    let e = s.split(`
`), i = [], n = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
    for (let o = n; o < r; o++) {
        let a = o + 1;
        i.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
    }
    return i.join(`
`);
}
var lv = new __ctx.Ze();
function bS(s) {
    __ctx.hi._getMatrix(lv, __ctx.hi.workingColorSpace, s);
    let t = `mat3( ${lv.elements.map((e) => e.toFixed(4))} )`;
    switch (__ctx.hi.getTransfer(s)) {
        case cc:
            return [t, "LinearTransferOETF"];
        case ki:
            return [t, "sRGBTransferOETF"];
        default:
            return (console.warn("THREE.WebGLProgram: Unsupported color space: ", s),
                [t, "LinearTransferOETF"]);
    }
}
function cv(s, t, e) {
    let i = s.getShaderParameter(t, s.COMPILE_STATUS), r = (s.getShaderInfoLog(t) || "").trim();
    if (i && r === "")
        return "";
    let o = /ERROR: 0:(\d+)/.exec(r);
    if (o) {
        let a = parseInt(o[1]);
        return (e.toUpperCase() +
            `

` +
            r +
            `

` +
            yS(s.getShaderSource(t), a));
    }
    else
        return r;
}
function wS(s, t) {
    let e = bS(t);
    return [
        `vec4 ${s}( vec4 value ) {`,
        `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
        "}",
    ].join(`
`);
}
function MS(s, t) {
    let e;
    switch (t) {
        case Eg:
            e = "Linear";
            break;
        case Tg:
            e = "Reinhard";
            break;
        case Ag:
            e = "Cineon";
            break;
        case Rg:
            e = "ACESFilmic";
            break;
        case Cg:
            e = "AgX";
            break;
        case Ig:
            e = "Neutral";
            break;
        case kg:
            e = "Custom";
            break;
        default:
            (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t),
                (e = "Linear"));
    }
    return ("vec3 " + s + "( vec3 color ) { return " + e + "ToneMapping( color ); }");
}
var au = new __ctx._t();
function SS() {
    __ctx.hi.getLuminanceCoefficients(au);
    let s = au.x.toFixed(4), t = au.y.toFixed(4), e = au.z.toFixed(4);
    return [
        "float luminance( const in vec3 rgb ) {",
        `	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,
        "	return dot( weights, rgb );",
        "}",
    ].join(`
`);
}
function _S(s) {
    return [
        s.extensionClipCullDistance
            ? "#extension GL_ANGLE_clip_cull_distance : require"
            : "",
        s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
    ].filter(Hc).join(`
`);
}
function ES(s) {
    let t = [];
    for (let e in s) {
        let i = s[e];
        i !== !1 && t.push("#define " + e + " " + i);
    }
    return t.join(`
`);
}
function TS(s, t) {
    let e = {}, i = s.getProgramParameter(t, s.ACTIVE_ATTRIBUTES);
    for (let n = 0; n < i; n++) {
        let r = s.getActiveAttrib(t, n), o = r.name, a = 1;
        (r.type === s.FLOAT_MAT2 && (a = 2),
            r.type === s.FLOAT_MAT3 && (a = 3),
            r.type === s.FLOAT_MAT4 && (a = 4),
            (e[o] = {
                type: r.type,
                location: s.getAttribLocation(t, o),
                locationSize: a,
            }));
    }
    return e;
}
function Hc(s) {
    return s !== "";
}
function hv(s, t) {
    let e = t.numSpotLightShadows +
        t.numSpotLightMaps -
        t.numSpotLightShadowsWithMaps;
    return s
        .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
        .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
        .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
        .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
        .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
        .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
        .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
        .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
        .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps)
        .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
        .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function fv(s, t) {
    return s
        .replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes)
        .replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var AS = /^[ \t]*#include +<([\w\d./]+)>/gm;
function a0(s) {
    return s.replace(AS, kS);
}
var RS = new Map();
function kS(s, t) {
    let e = __ctx.Ke[t];
    if (e === void 0) {
        let i = RS.get(t);
        if (i !== void 0)
            ((e = __ctx.Ke[i]),
                console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, i));
        else
            throw new Error("Can not resolve #include <" + t + ">");
    }
    return a0(e);
}
var CS = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function uv(s) {
    return s.replace(CS, IS);
}
function IS(s, t, e, i) {
    let n = "";
    for (let r = parseInt(t); r < parseInt(e); r++)
        n += i
            .replace(/\[\s*i\s*\]/g, "[ " + r + " ]")
            .replace(/UNROLLED_LOOP_INDEX/g, r);
    return n;
}
function dv(s) {
    let t = `precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;
    return (s.precision === "highp"
        ? (t += `
#define HIGH_PRECISION`)
        : s.precision === "mediump"
            ? (t += `
#define MEDIUM_PRECISION`)
            : s.precision === "lowp" &&
                (t += `
#define LOW_PRECISION`),
        t);
}
function LS(s) {
    let t = "SHADOWMAP_TYPE_BASIC";
    return (s.shadowMapType === __ctx.Ic
        ? (t = "SHADOWMAP_TYPE_PCF")
        : s.shadowMapType === cg
            ? (t = "SHADOWMAP_TYPE_PCF_SOFT")
            : s.shadowMapType === lr && (t = "SHADOWMAP_TYPE_VSM"),
        t);
}
function zS(s) {
    let t = "ENVMAP_TYPE_CUBE";
    if (s.envMap)
        switch (s.envMapMode) {
            case sa:
            case ra:
                t = "ENVMAP_TYPE_CUBE";
                break;
            case Lc:
                t = "ENVMAP_TYPE_CUBE_UV";
                break;
        }
    return t;
}
function FS(s) {
    let t = "ENVMAP_MODE_REFLECTION";
    return (s.envMap && s.envMapMode === ra && (t = "ENVMAP_MODE_REFRACTION"),
        t);
}
function PS(s) {
    let t = "ENVMAP_BLENDING_NONE";
    if (s.envMap)
        switch (s.combine) {
            case Pp:
                t = "ENVMAP_BLENDING_MULTIPLY";
                break;
            case Sg:
                t = "ENVMAP_BLENDING_MIX";
                break;
            case _g:
                t = "ENVMAP_BLENDING_ADD";
                break;
        }
    return t;
}
function DS(s) {
    let t = s.envMapCubeUVHeight;
    if (t === null)
        return null;
    let e = Math.log2(t) - 2, i = 1 / t;
    return {
        texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)),
        texelHeight: i,
        maxMip: e,
    };
}
function NS(s, t, e, i) {
    let n = s.getContext(), r = e.defines, o = e.vertexShader, a = e.fragmentShader, l = LS(e), h = zS(e), c = FS(e), f = PS(e), u = DS(e), p = _S(e), g = ES(r), m = n.createProgram(), d, v, x = e.glslVersion
        ? "#version " +
            e.glslVersion +
            `
`
        : "";
    (e.isRawShaderMaterial
        ? ((d = [
            "#define SHADER_TYPE " + e.shaderType,
            "#define SHADER_NAME " + e.shaderName,
            g,
        ].filter(Hc).join(`
`)),
            d.length > 0 &&
                (d += `
`),
            (v = [
                "#define SHADER_TYPE " + e.shaderType,
                "#define SHADER_NAME " + e.shaderName,
                g,
            ].filter(Hc).join(`
`)),
            v.length > 0 &&
                (v += `
`))
        : ((d = [
            dv(e),
            "#define SHADER_TYPE " + e.shaderType,
            "#define SHADER_NAME " + e.shaderName,
            g,
            e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
            e.batching ? "#define USE_BATCHING" : "",
            e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
            e.instancing ? "#define USE_INSTANCING" : "",
            e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
            e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
            e.useFog && e.fog ? "#define USE_FOG" : "",
            e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
            e.map ? "#define USE_MAP" : "",
            e.envMap ? "#define USE_ENVMAP" : "",
            e.envMap ? "#define " + c : "",
            e.lightMap ? "#define USE_LIGHTMAP" : "",
            e.aoMap ? "#define USE_AOMAP" : "",
            e.bumpMap ? "#define USE_BUMPMAP" : "",
            e.normalMap ? "#define USE_NORMALMAP" : "",
            e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
            e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
            e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
            e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
            e.anisotropy ? "#define USE_ANISOTROPY" : "",
            e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
            e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
            e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
            e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
            e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
            e.iridescenceThicknessMap
                ? "#define USE_IRIDESCENCE_THICKNESSMAP"
                : "",
            e.specularMap ? "#define USE_SPECULARMAP" : "",
            e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
            e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
            e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
            e.metalnessMap ? "#define USE_METALNESSMAP" : "",
            e.alphaMap ? "#define USE_ALPHAMAP" : "",
            e.alphaHash ? "#define USE_ALPHAHASH" : "",
            e.transmission ? "#define USE_TRANSMISSION" : "",
            e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
            e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
            e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
            e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
            e.mapUv ? "#define MAP_UV " + e.mapUv : "",
            e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
            e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
            e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
            e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
            e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
            e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
            e.displacementMapUv
                ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv
                : "",
            e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
            e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
            e.anisotropyMapUv
                ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv
                : "",
            e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
            e.clearcoatNormalMapUv
                ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv
                : "",
            e.clearcoatRoughnessMapUv
                ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv
                : "",
            e.iridescenceMapUv
                ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv
                : "",
            e.iridescenceThicknessMapUv
                ? "#define IRIDESCENCE_THICKNESSMAP_UV " +
                    e.iridescenceThicknessMapUv
                : "",
            e.sheenColorMapUv
                ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv
                : "",
            e.sheenRoughnessMapUv
                ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv
                : "",
            e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
            e.specularColorMapUv
                ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv
                : "",
            e.specularIntensityMapUv
                ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv
                : "",
            e.transmissionMapUv
                ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv
                : "",
            e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
            e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
            e.vertexColors ? "#define USE_COLOR" : "",
            e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
            e.vertexUv1s ? "#define USE_UV1" : "",
            e.vertexUv2s ? "#define USE_UV2" : "",
            e.vertexUv3s ? "#define USE_UV3" : "",
            e.pointsUvs ? "#define USE_POINTS_UV" : "",
            e.flatShading ? "#define FLAT_SHADED" : "",
            e.skinning ? "#define USE_SKINNING" : "",
            e.morphTargets ? "#define USE_MORPHTARGETS" : "",
            e.morphNormals && e.flatShading === !1
                ? "#define USE_MORPHNORMALS"
                : "",
            e.morphColors ? "#define USE_MORPHCOLORS" : "",
            e.morphTargetsCount > 0
                ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride
                : "",
            e.morphTargetsCount > 0
                ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount
                : "",
            e.doubleSided ? "#define DOUBLE_SIDED" : "",
            e.flipSided ? "#define FLIP_SIDED" : "",
            e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
            e.shadowMapEnabled ? "#define " + l : "",
            e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
            e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
            e.logarithmicDepthBuffer
                ? "#define USE_LOGARITHMIC_DEPTH_BUFFER"
                : "",
            e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
            "uniform mat4 modelMatrix;",
            "uniform mat4 modelViewMatrix;",
            "uniform mat4 projectionMatrix;",
            "uniform mat4 viewMatrix;",
            "uniform mat3 normalMatrix;",
            "uniform vec3 cameraPosition;",
            "uniform bool isOrthographic;",
            "#ifdef USE_INSTANCING",
            "	attribute mat4 instanceMatrix;",
            "#endif",
            "#ifdef USE_INSTANCING_COLOR",
            "	attribute vec3 instanceColor;",
            "#endif",
            "#ifdef USE_INSTANCING_MORPH",
            "	uniform sampler2D morphTexture;",
            "#endif",
            "attribute vec3 position;",
            "attribute vec3 normal;",
            "attribute vec2 uv;",
            "#ifdef USE_UV1",
            "	attribute vec2 uv1;",
            "#endif",
            "#ifdef USE_UV2",
            "	attribute vec2 uv2;",
            "#endif",
            "#ifdef USE_UV3",
            "	attribute vec2 uv3;",
            "#endif",
            "#ifdef USE_TANGENT",
            "	attribute vec4 tangent;",
            "#endif",
            "#if defined( USE_COLOR_ALPHA )",
            "	attribute vec4 color;",
            "#elif defined( USE_COLOR )",
            "	attribute vec3 color;",
            "#endif",
            "#ifdef USE_SKINNING",
            "	attribute vec4 skinIndex;",
            "	attribute vec4 skinWeight;",
            "#endif",
            `
`,
        ].filter(Hc).join(`
`)),
            (v = [
                dv(e),
                "#define SHADER_TYPE " + e.shaderType,
                "#define SHADER_NAME " + e.shaderName,
                g,
                e.useFog && e.fog ? "#define USE_FOG" : "",
                e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
                e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
                e.map ? "#define USE_MAP" : "",
                e.matcap ? "#define USE_MATCAP" : "",
                e.envMap ? "#define USE_ENVMAP" : "",
                e.envMap ? "#define " + h : "",
                e.envMap ? "#define " + c : "",
                e.envMap ? "#define " + f : "",
                u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "",
                u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "",
                u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "",
                e.lightMap ? "#define USE_LIGHTMAP" : "",
                e.aoMap ? "#define USE_AOMAP" : "",
                e.bumpMap ? "#define USE_BUMPMAP" : "",
                e.normalMap ? "#define USE_NORMALMAP" : "",
                e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
                e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
                e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
                e.anisotropy ? "#define USE_ANISOTROPY" : "",
                e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
                e.clearcoat ? "#define USE_CLEARCOAT" : "",
                e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
                e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
                e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
                e.dispersion ? "#define USE_DISPERSION" : "",
                e.iridescence ? "#define USE_IRIDESCENCE" : "",
                e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
                e.iridescenceThicknessMap
                    ? "#define USE_IRIDESCENCE_THICKNESSMAP"
                    : "",
                e.specularMap ? "#define USE_SPECULARMAP" : "",
                e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
                e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
                e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
                e.metalnessMap ? "#define USE_METALNESSMAP" : "",
                e.alphaMap ? "#define USE_ALPHAMAP" : "",
                e.alphaTest ? "#define USE_ALPHATEST" : "",
                e.alphaHash ? "#define USE_ALPHAHASH" : "",
                e.sheen ? "#define USE_SHEEN" : "",
                e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
                e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
                e.transmission ? "#define USE_TRANSMISSION" : "",
                e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
                e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
                e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
                e.vertexColors || e.instancingColor || e.batchingColor
                    ? "#define USE_COLOR"
                    : "",
                e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
                e.vertexUv1s ? "#define USE_UV1" : "",
                e.vertexUv2s ? "#define USE_UV2" : "",
                e.vertexUv3s ? "#define USE_UV3" : "",
                e.pointsUvs ? "#define USE_POINTS_UV" : "",
                e.gradientMap ? "#define USE_GRADIENTMAP" : "",
                e.flatShading ? "#define FLAT_SHADED" : "",
                e.doubleSided ? "#define DOUBLE_SIDED" : "",
                e.flipSided ? "#define FLIP_SIDED" : "",
                e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
                e.shadowMapEnabled ? "#define " + l : "",
                e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
                e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
                e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
                e.decodeVideoTextureEmissive
                    ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE"
                    : "",
                e.logarithmicDepthBuffer
                    ? "#define USE_LOGARITHMIC_DEPTH_BUFFER"
                    : "",
                e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
                "uniform mat4 viewMatrix;",
                "uniform vec3 cameraPosition;",
                "uniform bool isOrthographic;",
                e.toneMapping !== __ctx.ms ? "#define TONE_MAPPING" : "",
                e.toneMapping !== __ctx.ms ? __ctx.Ke.tonemapping_pars_fragment : "",
                e.toneMapping !== __ctx.ms ? MS("toneMapping", e.toneMapping) : "",
                e.dithering ? "#define DITHERING" : "",
                e.opaque ? "#define OPAQUE" : "",
                __ctx.Ke.colorspace_pars_fragment,
                wS("linearToOutputTexel", e.outputColorSpace),
                SS(),
                e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
                `
`,
            ].filter(Hc).join(`
`))),
        (o = a0(o)),
        (o = hv(o, e)),
        (o = fv(o, e)),
        (a = a0(a)),
        (a = hv(a, e)),
        (a = fv(a, e)),
        (o = uv(o)),
        (a = uv(a)),
        e.isRawShaderMaterial !== !0 &&
            ((x = `#version 300 es
`),
                (d =
                    [
                        p,
                        "#define attribute in",
                        "#define varying out",
                        "#define texture2D texture",
                    ].join(`
`) +
                        `
` +
                        d),
                (v =
                    [
                        "#define varying in",
                        e.glslVersion === __ctx.Uc
                            ? ""
                            : "layout(location = 0) out highp vec4 pc_fragColor;",
                        e.glslVersion === __ctx.Uc ? "" : "#define gl_FragColor pc_fragColor",
                        "#define gl_FragDepthEXT gl_FragDepth",
                        "#define texture2D texture",
                        "#define textureCube texture",
                        "#define texture2DProj textureProj",
                        "#define texture2DLodEXT textureLod",
                        "#define texture2DProjLodEXT textureProjLod",
                        "#define textureCubeLodEXT textureLod",
                        "#define texture2DGradEXT textureGrad",
                        "#define texture2DProjGradEXT textureProjGrad",
                        "#define textureCubeGradEXT textureGrad",
                    ].join(`
`) +
                        `
` +
                        v)));
    let b = x + d + o, y = x + v + a, w = av(n, n.VERTEX_SHADER, b), S = av(n, n.FRAGMENT_SHADER, y);
    (n.attachShader(m, w),
        n.attachShader(m, S),
        e.index0AttributeName !== void 0
            ? n.bindAttribLocation(m, 0, e.index0AttributeName)
            : e.morphTargets === !0 && n.bindAttribLocation(m, 0, "position"),
        n.linkProgram(m));
    function M(k) {
        if (s.debug.checkShaderErrors) {
            let z = n.getProgramInfoLog(m) || "", D = n.getShaderInfoLog(w) || "", R = n.getShaderInfoLog(S) || "", I = z.trim(), C = D.trim(), A = R.trim(), L = !0, O = !0;
            if (n.getProgramParameter(m, n.LINK_STATUS) === !1)
                if (((L = !1), typeof s.debug.onShaderError == "function"))
                    s.debug.onShaderError(n, m, w, S);
                else {
                    let N = cv(n, w, "vertex"), H = cv(n, S, "fragment");
                    console.error("THREE.WebGLProgram: Shader Error " +
                        n.getError() +
                        " - VALIDATE_STATUS " +
                        n.getProgramParameter(m, n.VALIDATE_STATUS) +
                        `

Material Name: ` +
                        k.name +
                        `
Material Type: ` +
                        k.type +
                        `

Program Info Log: ` +
                        I +
                        `
` +
                        N +
                        `
` +
                        H);
                }
            else
                I !== ""
                    ? console.warn("THREE.WebGLProgram: Program Info Log:", I)
                    : (C === "" || A === "") && (O = !1);
            O &&
                (k.diagnostics = {
                    runnable: L,
                    programLog: I,
                    vertexShader: { log: C, prefix: d },
                    fragmentShader: { log: A, prefix: v },
                });
        }
        (n.deleteShader(w),
            n.deleteShader(S),
            (_ = new fl(n, m)),
            (T = TS(n, m)));
    }
    let _;
    this.getUniforms = function () {
        return (_ === void 0 && M(this), _);
    };
    let T;
    this.getAttributes = function () {
        return (T === void 0 && M(this), T);
    };
    let E = e.rendererExtensionParallelShaderCompile === !1;
    return ((this.isReady = function () {
        return (E === !1 && (E = n.getProgramParameter(m, vS)), E);
    }),
        (this.destroy = function () {
            (i.releaseStatesOfProgram(this),
                n.deleteProgram(m),
                (this.program = void 0));
        }),
        (this.type = e.shaderType),
        (this.name = e.shaderName),
        (this.id = xS++),
        (this.cacheKey = t),
        (this.usedTimes = 1),
        (this.program = m),
        (this.vertexShader = w),
        (this.fragmentShader = S),
        this);
}
var OS = 0, l0 = class {
    constructor() {
        ((this.shaderCache = new Map()), (this.materialCache = new Map()));
    }
    update(t) {
        let e = t.vertexShader, i = t.fragmentShader, n = this._getShaderStage(e), r = this._getShaderStage(i), o = this._getShaderCacheForMaterial(t);
        return (o.has(n) === !1 && (o.add(n), n.usedTimes++),
            o.has(r) === !1 && (o.add(r), r.usedTimes++),
            this);
    }
    remove(t) {
        let e = this.materialCache.get(t);
        for (let i of e)
            (i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code));
        return (this.materialCache.delete(t), this);
    }
    getVertexShaderID(t) {
        return this._getShaderStage(t.vertexShader).id;
    }
    getFragmentShaderID(t) {
        return this._getShaderStage(t.fragmentShader).id;
    }
    dispose() {
        (this.shaderCache.clear(), this.materialCache.clear());
    }
    _getShaderCacheForMaterial(t) {
        let e = this.materialCache, i = e.get(t);
        return (i === void 0 && ((i = new Set()), e.set(t, i)), i);
    }
    _getShaderStage(t) {
        let e = this.shaderCache, i = e.get(t);
        return (i === void 0 && ((i = new c0(t)), e.set(t, i)), i);
    }
}, c0 = class {
    constructor(t) {
        ((this.id = OS++), (this.code = t), (this.usedTimes = 0));
    }
};
function US(s, t, e, i, n, r, o) {
    let a = new fc(), l = new l0(), h = new Set(), c = [], f = n.logarithmicDepthBuffer, u = n.vertexTextures, p = n.precision, g = {
        MeshDepthMaterial: "depth",
        MeshDistanceMaterial: "distanceRGBA",
        MeshNormalMaterial: "normal",
        MeshBasicMaterial: "basic",
        MeshLambertMaterial: "lambert",
        MeshPhongMaterial: "phong",
        MeshToonMaterial: "toon",
        MeshStandardMaterial: "physical",
        MeshPhysicalMaterial: "physical",
        MeshMatcapMaterial: "matcap",
        LineBasicMaterial: "basic",
        LineDashedMaterial: "dashed",
        PointsMaterial: "points",
        ShadowMaterial: "shadow",
        SpriteMaterial: "sprite",
    };
    function m(T) {
        return (h.add(T), T === 0 ? "uv" : `uv${T}`);
    }
    function d(T, E, k, z, D) {
        let R = z.fog, I = D.geometry, C = T.isMeshStandardMaterial ? z.environment : null, A = (T.isMeshStandardMaterial ? e : t).get(T.envMap || C), L = A && A.mapping === Lc ? A.image.height : null, O = g[T.type];
        T.precision !== null &&
            ((p = n.getMaxPrecision(T.precision)),
                p !== T.precision &&
                    console.warn("THREE.WebGLProgram.getParameters:", T.precision, "not supported, using", p, "instead."));
        let N = I.morphAttributes.position ||
            I.morphAttributes.normal ||
            I.morphAttributes.color, H = N !== void 0 ? N.length : 0, q = 0;
        (I.morphAttributes.position !== void 0 && (q = 1),
            I.morphAttributes.normal !== void 0 && (q = 2),
            I.morphAttributes.color !== void 0 && (q = 3));
        let K, W, Y, j;
        if (O) {
            let ne = fr[O];
            ((K = ne.vertexShader), (W = ne.fragmentShader));
        }
        else
            ((K = T.vertexShader),
                (W = T.fragmentShader),
                l.update(T),
                (Y = l.getVertexShaderID(T)),
                (j = l.getFragmentShaderID(T)));
        let Z = s.getRenderTarget(), $ = s.state.buffers.depth.getReversed(), Q = D.isInstancedMesh === !0, J = D.isBatchedMesh === !0, lt = !!T.map, et = !!T.matcap, B = !!A, xt = !!T.aoMap, yt = !!T.lightMap, it = !!T.bumpMap, at = !!T.normalMap, dt = !!T.displacementMap, ft = !!T.emissiveMap, Vt = !!T.metalnessMap, It = !!T.roughnessMap, G = T.anisotropy > 0, P = T.clearcoat > 0, F = T.dispersion > 0, X = T.iridescence > 0, tt = T.sheen > 0, ot = T.transmission > 0, wt = G && !!T.anisotropyMap, Bt = P && !!T.clearcoatMap, kt = P && !!T.clearcoatNormalMap, Nt = P && !!T.clearcoatRoughnessMap, mt = X && !!T.iridescenceMap, Mt = X && !!T.iridescenceThicknessMap, gt = tt && !!T.sheenColorMap, Yt = tt && !!T.sheenRoughnessMap, Xt = !!T.specularMap, Ht = !!T.specularColorMap, At = !!T.specularIntensityMap, ht = ot && !!T.transmissionMap, Ut = ot && !!T.thicknessMap, Gt = !!T.gradientMap, Rt = !!T.alphaMap, U = T.alphaTest > 0, Ot = !!T.alphaHash, ie = !!T.extensions, Dt = __ctx.ms;
        T.toneMapped &&
            (Z === null || Z.isXRRenderTarget === !0) &&
            (Dt = s.toneMapping);
        let oe = {
            shaderID: O,
            shaderType: T.type,
            shaderName: T.name,
            vertexShader: K,
            fragmentShader: W,
            defines: T.defines,
            customVertexShaderID: Y,
            customFragmentShaderID: j,
            isRawShaderMaterial: T.isRawShaderMaterial === !0,
            glslVersion: T.glslVersion,
            precision: p,
            batching: J,
            batchingColor: J && D._colorsTexture !== null,
            instancing: Q,
            instancingColor: Q && D.instanceColor !== null,
            instancingMorph: Q && D.morphTexture !== null,
            supportsVertexTextures: u,
            outputColorSpace: Z === null
                ? s.outputColorSpace
                : Z.isXRRenderTarget === !0
                    ? Z.texture.colorSpace
                    : __ctx.Cn,
            alphaToCoverage: !!T.alphaToCoverage,
            map: lt,
            matcap: et,
            envMap: B,
            envMapMode: B && A.mapping,
            envMapCubeUVHeight: L,
            aoMap: xt,
            lightMap: yt,
            bumpMap: it,
            normalMap: at,
            displacementMap: u && dt,
            emissiveMap: ft,
            normalMapObjectSpace: at && T.normalMapType === Pg,
            normalMapTangentSpace: at && T.normalMapType === qp,
            metalnessMap: Vt,
            roughnessMap: It,
            anisotropy: G,
            anisotropyMap: wt,
            clearcoat: P,
            clearcoatMap: Bt,
            clearcoatNormalMap: kt,
            clearcoatRoughnessMap: Nt,
            dispersion: F,
            iridescence: X,
            iridescenceMap: mt,
            iridescenceThicknessMap: Mt,
            sheen: tt,
            sheenColorMap: gt,
            sheenRoughnessMap: Yt,
            specularMap: Xt,
            specularColorMap: Ht,
            specularIntensityMap: At,
            transmission: ot,
            transmissionMap: ht,
            thicknessMap: Ut,
            gradientMap: Gt,
            opaque: T.transparent === !1 && T.blending === Xo && T.alphaToCoverage === !1,
            alphaMap: Rt,
            alphaTest: U,
            alphaHash: Ot,
            combine: T.combine,
            mapUv: lt && m(T.map.channel),
            aoMapUv: xt && m(T.aoMap.channel),
            lightMapUv: yt && m(T.lightMap.channel),
            bumpMapUv: it && m(T.bumpMap.channel),
            normalMapUv: at && m(T.normalMap.channel),
            displacementMapUv: dt && m(T.displacementMap.channel),
            emissiveMapUv: ft && m(T.emissiveMap.channel),
            metalnessMapUv: Vt && m(T.metalnessMap.channel),
            roughnessMapUv: It && m(T.roughnessMap.channel),
            anisotropyMapUv: wt && m(T.anisotropyMap.channel),
            clearcoatMapUv: Bt && m(T.clearcoatMap.channel),
            clearcoatNormalMapUv: kt && m(T.clearcoatNormalMap.channel),
            clearcoatRoughnessMapUv: Nt && m(T.clearcoatRoughnessMap.channel),
            iridescenceMapUv: mt && m(T.iridescenceMap.channel),
            iridescenceThicknessMapUv: Mt && m(T.iridescenceThicknessMap.channel),
            sheenColorMapUv: gt && m(T.sheenColorMap.channel),
            sheenRoughnessMapUv: Yt && m(T.sheenRoughnessMap.channel),
            specularMapUv: Xt && m(T.specularMap.channel),
            specularColorMapUv: Ht && m(T.specularColorMap.channel),
            specularIntensityMapUv: At && m(T.specularIntensityMap.channel),
            transmissionMapUv: ht && m(T.transmissionMap.channel),
            thicknessMapUv: Ut && m(T.thicknessMap.channel),
            alphaMapUv: Rt && m(T.alphaMap.channel),
            vertexTangents: !!I.attributes.tangent && (at || G),
            vertexColors: T.vertexColors,
            vertexAlphas: T.vertexColors === !0 &&
                !!I.attributes.color &&
                I.attributes.color.itemSize === 4,
            pointsUvs: D.isPoints === !0 && !!I.attributes.uv && (lt || Rt),
            fog: !!R,
            useFog: T.fog === !0,
            fogExp2: !!R && R.isFogExp2,
            flatShading: T.flatShading === !0 && T.wireframe === !1,
            sizeAttenuation: T.sizeAttenuation === !0,
            logarithmicDepthBuffer: f,
            reversedDepthBuffer: $,
            skinning: D.isSkinnedMesh === !0,
            morphTargets: I.morphAttributes.position !== void 0,
            morphNormals: I.morphAttributes.normal !== void 0,
            morphColors: I.morphAttributes.color !== void 0,
            morphTargetsCount: H,
            morphTextureStride: q,
            numDirLights: E.directional.length,
            numPointLights: E.point.length,
            numSpotLights: E.spot.length,
            numSpotLightMaps: E.spotLightMap.length,
            numRectAreaLights: E.rectArea.length,
            numHemiLights: E.hemi.length,
            numDirLightShadows: E.directionalShadowMap.length,
            numPointLightShadows: E.pointShadowMap.length,
            numSpotLightShadows: E.spotShadowMap.length,
            numSpotLightShadowsWithMaps: E.numSpotLightShadowsWithMaps,
            numLightProbes: E.numLightProbes,
            numClippingPlanes: o.numPlanes,
            numClipIntersection: o.numIntersection,
            dithering: T.dithering,
            shadowMapEnabled: s.shadowMap.enabled && k.length > 0,
            shadowMapType: s.shadowMap.type,
            toneMapping: Dt,
            decodeVideoTexture: lt &&
                T.map.isVideoTexture === !0 &&
                __ctx.hi.getTransfer(T.map.colorSpace) === ki,
            decodeVideoTextureEmissive: ft &&
                T.emissiveMap.isVideoTexture === !0 &&
                __ctx.hi.getTransfer(T.emissiveMap.colorSpace) === ki,
            premultipliedAlpha: T.premultipliedAlpha,
            doubleSided: T.side === __ctx.Mi,
            flipSided: T.side === __ctx.nn,
            useDepthPacking: T.depthPacking >= 0,
            depthPacking: T.depthPacking || 0,
            index0AttributeName: T.index0AttributeName,
            extensionClipCullDistance: ie &&
                T.extensions.clipCullDistance === !0 &&
                i.has("WEBGL_clip_cull_distance"),
            extensionMultiDraw: ((ie && T.extensions.multiDraw === !0) || J) &&
                i.has("WEBGL_multi_draw"),
            rendererExtensionParallelShaderCompile: i.has("KHR_parallel_shader_compile"),
            customProgramCacheKey: T.customProgramCacheKey(),
        };
        return ((oe.vertexUv1s = h.has(1)),
            (oe.vertexUv2s = h.has(2)),
            (oe.vertexUv3s = h.has(3)),
            h.clear(),
            oe);
    }
    function v(T) {
        let E = [];
        if ((T.shaderID
            ? E.push(T.shaderID)
            : (E.push(T.customVertexShaderID), E.push(T.customFragmentShaderID)),
            T.defines !== void 0))
            for (let k in T.defines)
                (E.push(k), E.push(T.defines[k]));
        return (T.isRawShaderMaterial === !1 &&
            (x(E, T), b(E, T), E.push(s.outputColorSpace)),
            E.push(T.customProgramCacheKey),
            E.join());
    }
    function x(T, E) {
        (T.push(E.precision),
            T.push(E.outputColorSpace),
            T.push(E.envMapMode),
            T.push(E.envMapCubeUVHeight),
            T.push(E.mapUv),
            T.push(E.alphaMapUv),
            T.push(E.lightMapUv),
            T.push(E.aoMapUv),
            T.push(E.bumpMapUv),
            T.push(E.normalMapUv),
            T.push(E.displacementMapUv),
            T.push(E.emissiveMapUv),
            T.push(E.metalnessMapUv),
            T.push(E.roughnessMapUv),
            T.push(E.anisotropyMapUv),
            T.push(E.clearcoatMapUv),
            T.push(E.clearcoatNormalMapUv),
            T.push(E.clearcoatRoughnessMapUv),
            T.push(E.iridescenceMapUv),
            T.push(E.iridescenceThicknessMapUv),
            T.push(E.sheenColorMapUv),
            T.push(E.sheenRoughnessMapUv),
            T.push(E.specularMapUv),
            T.push(E.specularColorMapUv),
            T.push(E.specularIntensityMapUv),
            T.push(E.transmissionMapUv),
            T.push(E.thicknessMapUv),
            T.push(E.combine),
            T.push(E.fogExp2),
            T.push(E.sizeAttenuation),
            T.push(E.morphTargetsCount),
            T.push(E.morphAttributeCount),
            T.push(E.numDirLights),
            T.push(E.numPointLights),
            T.push(E.numSpotLights),
            T.push(E.numSpotLightMaps),
            T.push(E.numHemiLights),
            T.push(E.numRectAreaLights),
            T.push(E.numDirLightShadows),
            T.push(E.numPointLightShadows),
            T.push(E.numSpotLightShadows),
            T.push(E.numSpotLightShadowsWithMaps),
            T.push(E.numLightProbes),
            T.push(E.shadowMapType),
            T.push(E.toneMapping),
            T.push(E.numClippingPlanes),
            T.push(E.numClipIntersection),
            T.push(E.depthPacking));
    }
    function b(T, E) {
        (a.disableAll(),
            E.supportsVertexTextures && a.enable(0),
            E.instancing && a.enable(1),
            E.instancingColor && a.enable(2),
            E.instancingMorph && a.enable(3),
            E.matcap && a.enable(4),
            E.envMap && a.enable(5),
            E.normalMapObjectSpace && a.enable(6),
            E.normalMapTangentSpace && a.enable(7),
            E.clearcoat && a.enable(8),
            E.iridescence && a.enable(9),
            E.alphaTest && a.enable(10),
            E.vertexColors && a.enable(11),
            E.vertexAlphas && a.enable(12),
            E.vertexUv1s && a.enable(13),
            E.vertexUv2s && a.enable(14),
            E.vertexUv3s && a.enable(15),
            E.vertexTangents && a.enable(16),
            E.anisotropy && a.enable(17),
            E.alphaHash && a.enable(18),
            E.batching && a.enable(19),
            E.dispersion && a.enable(20),
            E.batchingColor && a.enable(21),
            E.gradientMap && a.enable(22),
            T.push(a.mask),
            a.disableAll(),
            E.fog && a.enable(0),
            E.useFog && a.enable(1),
            E.flatShading && a.enable(2),
            E.logarithmicDepthBuffer && a.enable(3),
            E.reversedDepthBuffer && a.enable(4),
            E.skinning && a.enable(5),
            E.morphTargets && a.enable(6),
            E.morphNormals && a.enable(7),
            E.morphColors && a.enable(8),
            E.premultipliedAlpha && a.enable(9),
            E.shadowMapEnabled && a.enable(10),
            E.doubleSided && a.enable(11),
            E.flipSided && a.enable(12),
            E.useDepthPacking && a.enable(13),
            E.dithering && a.enable(14),
            E.transmission && a.enable(15),
            E.sheen && a.enable(16),
            E.opaque && a.enable(17),
            E.pointsUvs && a.enable(18),
            E.decodeVideoTexture && a.enable(19),
            E.decodeVideoTextureEmissive && a.enable(20),
            E.alphaToCoverage && a.enable(21),
            T.push(a.mask));
    }
    function y(T) {
        let E = g[T.type], k;
        if (E) {
            let z = fr[E];
            k = __ctx.su.clone(z.uniforms);
        }
        else
            k = T.uniforms;
        return k;
    }
    function w(T, E) {
        let k;
        for (let z = 0, D = c.length; z < D; z++) {
            let R = c[z];
            if (R.cacheKey === E) {
                ((k = R), ++k.usedTimes);
                break;
            }
        }
        return (k === void 0 && ((k = new NS(s, E, T, r)), c.push(k)), k);
    }
    function S(T) {
        if (--T.usedTimes === 0) {
            let E = c.indexOf(T);
            ((c[E] = c[c.length - 1]), c.pop(), T.destroy());
        }
    }
    function M(T) {
        l.remove(T);
    }
    function _() {
        l.dispose();
    }
    return {
        getParameters: d,
        getProgramCacheKey: v,
        getUniforms: y,
        acquireProgram: w,
        releaseProgram: S,
        releaseShaderCache: M,
        programs: c,
        dispose: _,
    };
}
function BS() {
    let s = new WeakMap();
    function t(o) {
        return s.has(o);
    }
    function e(o) {
        let a = s.get(o);
        return (a === void 0 && ((a = {}), s.set(o, a)), a);
    }
    function i(o) {
        s.delete(o);
    }
    function n(o, a, l) {
        s.get(o)[a] = l;
    }
    function r() {
        s = new WeakMap();
    }
    return { has: t, get: e, remove: i, update: n, dispose: r };
}
function HS(s, t) {
    return s.groupOrder !== t.groupOrder
        ? s.groupOrder - t.groupOrder
        : s.renderOrder !== t.renderOrder
            ? s.renderOrder - t.renderOrder
            : s.material.id !== t.material.id
                ? s.material.id - t.material.id
                : s.z !== t.z
                    ? s.z - t.z
                    : s.id - t.id;
}
function pv(s, t) {
    return s.groupOrder !== t.groupOrder
        ? s.groupOrder - t.groupOrder
        : s.renderOrder !== t.renderOrder
            ? s.renderOrder - t.renderOrder
            : s.z !== t.z
                ? t.z - s.z
                : s.id - t.id;
}
function mv() {
    let s = [], t = 0, e = [], i = [], n = [];
    function r() {
        ((t = 0), (e.length = 0), (i.length = 0), (n.length = 0));
    }
    function o(f, u, p, g, m, d) {
        let v = s[t];
        return (v === void 0
            ? ((v = {
                id: f.id,
                object: f,
                geometry: u,
                material: p,
                groupOrder: g,
                renderOrder: f.renderOrder,
                z: m,
                group: d,
            }),
                (s[t] = v))
            : ((v.id = f.id),
                (v.object = f),
                (v.geometry = u),
                (v.material = p),
                (v.groupOrder = g),
                (v.renderOrder = f.renderOrder),
                (v.z = m),
                (v.group = d)),
            t++,
            v);
    }
    function a(f, u, p, g, m, d) {
        let v = o(f, u, p, g, m, d);
        p.transmission > 0
            ? i.push(v)
            : p.transparent === !0
                ? n.push(v)
                : e.push(v);
    }
    function l(f, u, p, g, m, d) {
        let v = o(f, u, p, g, m, d);
        p.transmission > 0
            ? i.unshift(v)
            : p.transparent === !0
                ? n.unshift(v)
                : e.unshift(v);
    }
    function h(f, u) {
        (e.length > 1 && e.sort(f || HS),
            i.length > 1 && i.sort(u || pv),
            n.length > 1 && n.sort(u || pv));
    }
    function c() {
        for (let f = t, u = s.length; f < u; f++) {
            let p = s[f];
            if (p.id === null)
                break;
            ((p.id = null),
                (p.object = null),
                (p.geometry = null),
                (p.material = null),
                (p.group = null));
        }
    }
    return {
        opaque: e,
        transmissive: i,
        transparent: n,
        init: r,
        push: a,
        unshift: l,
        finish: c,
        sort: h,
    };
}
function VS() {
    let s = new WeakMap();
    function t(i, n) {
        let r = s.get(i), o;
        return (r === void 0
            ? ((o = new mv()), s.set(i, [o]))
            : n >= r.length
                ? ((o = new mv()), r.push(o))
                : (o = r[n]),
            o);
    }
    function e() {
        s = new WeakMap();
    }
    return { get: t, dispose: e };
}
function WS() {
    let s = {};
    return {
        get: function (t) {
            if (s[t.id] !== void 0)
                return s[t.id];
            let e;
            switch (t.type) {
                case "DirectionalLight":
                    e = { direction: new __ctx._t(), color: new __ctx.Ae() };
                    break;
                case "SpotLight":
                    e = {
                        position: new __ctx._t(),
                        direction: new __ctx._t(),
                        color: new __ctx.Ae(),
                        distance: 0,
                        coneCos: 0,
                        penumbraCos: 0,
                        decay: 0,
                    };
                    break;
                case "PointLight":
                    e = { position: new __ctx._t(), color: new __ctx.Ae(), distance: 0, decay: 0 };
                    break;
                case "HemisphereLight":
                    e = {
                        direction: new __ctx._t(),
                        skyColor: new __ctx.Ae(),
                        groundColor: new __ctx.Ae(),
                    };
                    break;
                case "RectAreaLight":
                    e = {
                        color: new __ctx.Ae(),
                        position: new __ctx._t(),
                        halfWidth: new __ctx._t(),
                        halfHeight: new __ctx._t(),
                    };
                    break;
            }
            return ((s[t.id] = e), e);
        },
    };
}
function qS() {
    let s = {};
    return {
        get: function (t) {
            if (s[t.id] !== void 0)
                return s[t.id];
            let e;
            switch (t.type) {
                case "DirectionalLight":
                    e = {
                        shadowIntensity: 1,
                        shadowBias: 0,
                        shadowNormalBias: 0,
                        shadowRadius: 1,
                        shadowMapSize: new __ctx.je(),
                    };
                    break;
                case "SpotLight":
                    e = {
                        shadowIntensity: 1,
                        shadowBias: 0,
                        shadowNormalBias: 0,
                        shadowRadius: 1,
                        shadowMapSize: new __ctx.je(),
                    };
                    break;
                case "PointLight":
                    e = {
                        shadowIntensity: 1,
                        shadowBias: 0,
                        shadowNormalBias: 0,
                        shadowRadius: 1,
                        shadowMapSize: new __ctx.je(),
                        shadowCameraNear: 1,
                        shadowCameraFar: 1e3,
                    };
                    break;
            }
            return ((s[t.id] = e), e);
        },
    };
}
var GS = 0;
function XS(s, t) {
    return ((t.castShadow ? 2 : 0) -
        (s.castShadow ? 2 : 0) +
        (t.map ? 1 : 0) -
        (s.map ? 1 : 0));
}
function jS(s) {
    let t = new WS(), e = qS(), i = {
        version: 0,
        hash: {
            directionalLength: -1,
            pointLength: -1,
            spotLength: -1,
            rectAreaLength: -1,
            hemiLength: -1,
            numDirectionalShadows: -1,
            numPointShadows: -1,
            numSpotShadows: -1,
            numSpotMaps: -1,
            numLightProbes: -1,
        },
        ambient: [0, 0, 0],
        probe: [],
        directional: [],
        directionalShadow: [],
        directionalShadowMap: [],
        directionalShadowMatrix: [],
        spot: [],
        spotLightMap: [],
        spotShadow: [],
        spotShadowMap: [],
        spotLightMatrix: [],
        rectArea: [],
        rectAreaLTC1: null,
        rectAreaLTC2: null,
        point: [],
        pointShadow: [],
        pointShadowMap: [],
        pointShadowMatrix: [],
        hemi: [],
        numSpotLightShadowsWithMaps: 0,
        numLightProbes: 0,
    };
    for (let h = 0; h < 9; h++)
        i.probe.push(new __ctx._t());
    let n = new __ctx._t(), r = new __ctx.Pe(), o = new __ctx.Pe();
    function a(h) {
        let c = 0, f = 0, u = 0;
        for (let T = 0; T < 9; T++)
            i.probe[T].set(0, 0, 0);
        let p = 0, g = 0, m = 0, d = 0, v = 0, x = 0, b = 0, y = 0, w = 0, S = 0, M = 0;
        h.sort(XS);
        for (let T = 0, E = h.length; T < E; T++) {
            let k = h[T], z = k.color, D = k.intensity, R = k.distance, I = k.shadow && k.shadow.map ? k.shadow.map.texture : null;
            if (k.isAmbientLight)
                ((c += z.r * D), (f += z.g * D), (u += z.b * D));
            else if (k.isLightProbe) {
                for (let C = 0; C < 9; C++)
                    i.probe[C].addScaledVector(k.sh.coefficients[C], D);
                M++;
            }
            else if (k.isDirectionalLight) {
                let C = t.get(k);
                if ((C.color.copy(k.color).multiplyScalar(k.intensity), k.castShadow)) {
                    let A = k.shadow, L = e.get(k);
                    ((L.shadowIntensity = A.intensity),
                        (L.shadowBias = A.bias),
                        (L.shadowNormalBias = A.normalBias),
                        (L.shadowRadius = A.radius),
                        (L.shadowMapSize = A.mapSize),
                        (i.directionalShadow[p] = L),
                        (i.directionalShadowMap[p] = I),
                        (i.directionalShadowMatrix[p] = k.shadow.matrix),
                        x++);
                }
                ((i.directional[p] = C), p++);
            }
            else if (k.isSpotLight) {
                let C = t.get(k);
                (C.position.setFromMatrixPosition(k.matrixWorld),
                    C.color.copy(z).multiplyScalar(D),
                    (C.distance = R),
                    (C.coneCos = Math.cos(k.angle)),
                    (C.penumbraCos = Math.cos(k.angle * (1 - k.penumbra))),
                    (C.decay = k.decay),
                    (i.spot[m] = C));
                let A = k.shadow;
                if ((k.map &&
                    ((i.spotLightMap[w] = k.map),
                        w++,
                        A.updateMatrices(k),
                        k.castShadow && S++),
                    (i.spotLightMatrix[m] = A.matrix),
                    k.castShadow)) {
                    let L = e.get(k);
                    ((L.shadowIntensity = A.intensity),
                        (L.shadowBias = A.bias),
                        (L.shadowNormalBias = A.normalBias),
                        (L.shadowRadius = A.radius),
                        (L.shadowMapSize = A.mapSize),
                        (i.spotShadow[m] = L),
                        (i.spotShadowMap[m] = I),
                        y++);
                }
                m++;
            }
            else if (k.isRectAreaLight) {
                let C = t.get(k);
                (C.color.copy(z).multiplyScalar(D),
                    C.halfWidth.set(k.width * 0.5, 0, 0),
                    C.halfHeight.set(0, k.height * 0.5, 0),
                    (i.rectArea[d] = C),
                    d++);
            }
            else if (k.isPointLight) {
                let C = t.get(k);
                if ((C.color.copy(k.color).multiplyScalar(k.intensity),
                    (C.distance = k.distance),
                    (C.decay = k.decay),
                    k.castShadow)) {
                    let A = k.shadow, L = e.get(k);
                    ((L.shadowIntensity = A.intensity),
                        (L.shadowBias = A.bias),
                        (L.shadowNormalBias = A.normalBias),
                        (L.shadowRadius = A.radius),
                        (L.shadowMapSize = A.mapSize),
                        (L.shadowCameraNear = A.camera.near),
                        (L.shadowCameraFar = A.camera.far),
                        (i.pointShadow[g] = L),
                        (i.pointShadowMap[g] = I),
                        (i.pointShadowMatrix[g] = k.shadow.matrix),
                        b++);
                }
                ((i.point[g] = C), g++);
            }
            else if (k.isHemisphereLight) {
                let C = t.get(k);
                (C.skyColor.copy(k.color).multiplyScalar(D),
                    C.groundColor.copy(k.groundColor).multiplyScalar(D),
                    (i.hemi[v] = C),
                    v++);
            }
        }
        (d > 0 &&
            (s.has("OES_texture_float_linear") === !0
                ? ((i.rectAreaLTC1 = __ctx.ze.LTC_FLOAT_1),
                    (i.rectAreaLTC2 = __ctx.ze.LTC_FLOAT_2))
                : ((i.rectAreaLTC1 = __ctx.ze.LTC_HALF_1),
                    (i.rectAreaLTC2 = __ctx.ze.LTC_HALF_2))),
            (i.ambient[0] = c),
            (i.ambient[1] = f),
            (i.ambient[2] = u));
        let _ = i.hash;
        (_.directionalLength !== p ||
            _.pointLength !== g ||
            _.spotLength !== m ||
            _.rectAreaLength !== d ||
            _.hemiLength !== v ||
            _.numDirectionalShadows !== x ||
            _.numPointShadows !== b ||
            _.numSpotShadows !== y ||
            _.numSpotMaps !== w ||
            _.numLightProbes !== M) &&
            ((i.directional.length = p),
                (i.spot.length = m),
                (i.rectArea.length = d),
                (i.point.length = g),
                (i.hemi.length = v),
                (i.directionalShadow.length = x),
                (i.directionalShadowMap.length = x),
                (i.pointShadow.length = b),
                (i.pointShadowMap.length = b),
                (i.spotShadow.length = y),
                (i.spotShadowMap.length = y),
                (i.directionalShadowMatrix.length = x),
                (i.pointShadowMatrix.length = b),
                (i.spotLightMatrix.length = y + w - S),
                (i.spotLightMap.length = w),
                (i.numSpotLightShadowsWithMaps = S),
                (i.numLightProbes = M),
                (_.directionalLength = p),
                (_.pointLength = g),
                (_.spotLength = m),
                (_.rectAreaLength = d),
                (_.hemiLength = v),
                (_.numDirectionalShadows = x),
                (_.numPointShadows = b),
                (_.numSpotShadows = y),
                (_.numSpotMaps = w),
                (_.numLightProbes = M),
                (i.version = GS++));
    }
    function l(h, c) {
        let f = 0, u = 0, p = 0, g = 0, m = 0, d = c.matrixWorldInverse;
        for (let v = 0, x = h.length; v < x; v++) {
            let b = h[v];
            if (b.isDirectionalLight) {
                let y = i.directional[f];
                (y.direction.setFromMatrixPosition(b.matrixWorld),
                    n.setFromMatrixPosition(b.target.matrixWorld),
                    y.direction.sub(n),
                    y.direction.transformDirection(d),
                    f++);
            }
            else if (b.isSpotLight) {
                let y = i.spot[p];
                (y.position.setFromMatrixPosition(b.matrixWorld),
                    y.position.applyMatrix4(d),
                    y.direction.setFromMatrixPosition(b.matrixWorld),
                    n.setFromMatrixPosition(b.target.matrixWorld),
                    y.direction.sub(n),
                    y.direction.transformDirection(d),
                    p++);
            }
            else if (b.isRectAreaLight) {
                let y = i.rectArea[g];
                (y.position.setFromMatrixPosition(b.matrixWorld),
                    y.position.applyMatrix4(d),
                    o.identity(),
                    r.copy(b.matrixWorld),
                    r.premultiply(d),
                    o.extractRotation(r),
                    y.halfWidth.set(b.width * 0.5, 0, 0),
                    y.halfHeight.set(0, b.height * 0.5, 0),
                    y.halfWidth.applyMatrix4(o),
                    y.halfHeight.applyMatrix4(o),
                    g++);
            }
            else if (b.isPointLight) {
                let y = i.point[u];
                (y.position.setFromMatrixPosition(b.matrixWorld),
                    y.position.applyMatrix4(d),
                    u++);
            }
            else if (b.isHemisphereLight) {
                let y = i.hemi[m];
                (y.direction.setFromMatrixPosition(b.matrixWorld),
                    y.direction.transformDirection(d),
                    m++);
            }
        }
    }
    return { setup: a, setupView: l, state: i };
}
function gv(s) {
    let t = new jS(s), e = [], i = [];
    function n(c) {
        ((h.camera = c), (e.length = 0), (i.length = 0));
    }
    function r(c) {
        e.push(c);
    }
    function o(c) {
        i.push(c);
    }
    function a() {
        t.setup(e);
    }
    function l(c) {
        t.setupView(e, c);
    }
    let h = {
        lightsArray: e,
        shadowsArray: i,
        camera: null,
        lights: t,
        transmissionRenderTarget: {},
    };
    return {
        init: n,
        state: h,
        setupLights: a,
        setupLightsView: l,
        pushLight: r,
        pushShadow: o,
    };
}
function YS(s) {
    let t = new WeakMap();
    function e(n, r = 0) {
        let o = t.get(n), a;
        return (o === void 0
            ? ((a = new gv(s)), t.set(n, [a]))
            : r >= o.length
                ? ((a = new gv(s)), o.push(a))
                : (a = o[r]),
            a);
    }
    function i() {
        t = new WeakMap();
    }
    return { get: e, dispose: i };
}
var KS = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, ZS = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function JS(s, t, e) {
    let i = new __ctx.yo(), n = new __ctx.je(), r = new __ctx.je(), o = new __ctx.We(), a = new __ctx.bo({ depthPacking: __ctx.ll }), l = new sf(), h = {}, c = e.maxTextureSize, f = { [__ctx.ps]: __ctx.nn, [__ctx.nn]: __ctx.ps, [__ctx.Mi]: __ctx.Mi }, u = new __ctx.Xi({
        defines: { VSM_SAMPLES: 8 },
        uniforms: {
            shadow_pass: { value: null },
            resolution: { value: new __ctx.je() },
            radius: { value: 4 },
        },
        vertexShader: KS,
        fragmentShader: ZS,
    }), p = u.clone();
    p.defines.HORIZONTAL_PASS = 1;
    let g = new __ctx.Ci();
    g.setAttribute("position", new __ctx.qe(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
    let m = new __ctx.Xe(g, u), d = this;
    ((this.enabled = !1),
        (this.autoUpdate = !0),
        (this.needsUpdate = !1),
        (this.type = __ctx.Ic));
    let v = this.type;
    this.render = function (S, M, _) {
        if (d.enabled === !1 ||
            (d.autoUpdate === !1 && d.needsUpdate === !1) ||
            S.length === 0)
            return;
        let T = s.getRenderTarget(), E = s.getActiveCubeFace(), k = s.getActiveMipmapLevel(), z = s.state;
        (z.setBlending(__ctx.Xs),
            z.buffers.depth.getReversed() === !0
                ? z.buffers.color.setClear(0, 0, 0, 0)
                : z.buffers.color.setClear(1, 1, 1, 1),
            z.buffers.depth.setTest(!0),
            z.setScissorTest(!1));
        let D = v !== lr && this.type === lr, R = v === lr && this.type !== lr;
        for (let I = 0, C = S.length; I < C; I++) {
            let A = S[I], L = A.shadow;
            if (L === void 0) {
                console.warn("THREE.WebGLShadowMap:", A, "has no shadow.");
                continue;
            }
            if (L.autoUpdate === !1 && L.needsUpdate === !1)
                continue;
            n.copy(L.mapSize);
            let O = L.getFrameExtents();
            if ((n.multiply(O),
                r.copy(L.mapSize),
                (n.x > c || n.y > c) &&
                    (n.x > c &&
                        ((r.x = Math.floor(c / O.x)),
                            (n.x = r.x * O.x),
                            (L.mapSize.x = r.x)),
                        n.y > c &&
                            ((r.y = Math.floor(c / O.y)),
                                (n.y = r.y * O.y),
                                (L.mapSize.y = r.y))),
                L.map === null || D === !0 || R === !0)) {
                let H = this.type !== lr ? { minFilter: __ctx.sn, magFilter: __ctx.sn } : {};
                (L.map !== null && L.map.dispose(),
                    (L.map = new __ctx.is(n.x, n.y, H)),
                    (L.map.texture.name = A.name + ".shadowMap"),
                    L.camera.updateProjectionMatrix());
            }
            (s.setRenderTarget(L.map), s.clear());
            let N = L.getViewportCount();
            for (let H = 0; H < N; H++) {
                let q = L.getViewport(H);
                (o.set(r.x * q.x, r.y * q.y, r.x * q.z, r.y * q.w),
                    z.viewport(o),
                    L.updateMatrices(A, H),
                    (i = L.getFrustum()),
                    y(M, _, L.camera, A, this.type));
            }
            (L.isPointLightShadow !== !0 && this.type === lr && x(L, _),
                (L.needsUpdate = !1));
        }
        ((v = this.type), (d.needsUpdate = !1), s.setRenderTarget(T, E, k));
    };
    function x(S, M) {
        let _ = t.update(m);
        (u.defines.VSM_SAMPLES !== S.blurSamples &&
            ((u.defines.VSM_SAMPLES = S.blurSamples),
                (p.defines.VSM_SAMPLES = S.blurSamples),
                (u.needsUpdate = !0),
                (p.needsUpdate = !0)),
            S.mapPass === null && (S.mapPass = new __ctx.is(n.x, n.y)),
            (u.uniforms.shadow_pass.value = S.map.texture),
            (u.uniforms.resolution.value = S.mapSize),
            (u.uniforms.radius.value = S.radius),
            s.setRenderTarget(S.mapPass),
            s.clear(),
            s.renderBufferDirect(M, null, _, u, m, null),
            (p.uniforms.shadow_pass.value = S.mapPass.texture),
            (p.uniforms.resolution.value = S.mapSize),
            (p.uniforms.radius.value = S.radius),
            s.setRenderTarget(S.map),
            s.clear(),
            s.renderBufferDirect(M, null, _, p, m, null));
    }
    function b(S, M, _, T) {
        let E = null, k = _.isPointLight === !0
            ? S.customDistanceMaterial
            : S.customDepthMaterial;
        if (k !== void 0)
            E = k;
        else if (((E = _.isPointLight === !0 ? l : a),
            (s.localClippingEnabled &&
                M.clipShadows === !0 &&
                Array.isArray(M.clippingPlanes) &&
                M.clippingPlanes.length !== 0) ||
                (M.displacementMap && M.displacementScale !== 0) ||
                (M.alphaMap && M.alphaTest > 0) ||
                (M.map && M.alphaTest > 0) ||
                M.alphaToCoverage === !0)) {
            let z = E.uuid, D = M.uuid, R = h[z];
            R === void 0 && ((R = {}), (h[z] = R));
            let I = R[D];
            (I === void 0 &&
                ((I = E.clone()), (R[D] = I), M.addEventListener("dispose", w)),
                (E = I));
        }
        if (((E.visible = M.visible),
            (E.wireframe = M.wireframe),
            T === lr
                ? (E.side = M.shadowSide !== null ? M.shadowSide : M.side)
                : (E.side = M.shadowSide !== null ? M.shadowSide : f[M.side]),
            (E.alphaMap = M.alphaMap),
            (E.alphaTest = M.alphaToCoverage === !0 ? 0.5 : M.alphaTest),
            (E.map = M.map),
            (E.clipShadows = M.clipShadows),
            (E.clippingPlanes = M.clippingPlanes),
            (E.clipIntersection = M.clipIntersection),
            (E.displacementMap = M.displacementMap),
            (E.displacementScale = M.displacementScale),
            (E.displacementBias = M.displacementBias),
            (E.wireframeLinewidth = M.wireframeLinewidth),
            (E.linewidth = M.linewidth),
            _.isPointLight === !0 && E.isMeshDistanceMaterial === !0)) {
            let z = s.properties.get(E);
            z.light = _;
        }
        return E;
    }
    function y(S, M, _, T, E) {
        if (S.visible === !1)
            return;
        if (S.layers.test(M.layers) &&
            (S.isMesh || S.isLine || S.isPoints) &&
            (S.castShadow || (S.receiveShadow && E === lr)) &&
            (!S.frustumCulled || i.intersectsObject(S))) {
            S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse, S.matrixWorld);
            let D = t.update(S), R = S.material;
            if (Array.isArray(R)) {
                let I = D.groups;
                for (let C = 0, A = I.length; C < A; C++) {
                    let L = I[C], O = R[L.materialIndex];
                    if (O && O.visible) {
                        let N = b(S, O, T, E);
                        (S.onBeforeShadow(s, S, M, _, D, N, L),
                            s.renderBufferDirect(_, null, D, N, S, L),
                            S.onAfterShadow(s, S, M, _, D, N, L));
                    }
                }
            }
            else if (R.visible) {
                let I = b(S, R, T, E);
                (S.onBeforeShadow(s, S, M, _, D, I, null),
                    s.renderBufferDirect(_, null, D, I, S, null),
                    S.onAfterShadow(s, S, M, _, D, I, null));
            }
        }
        let z = S.children;
        for (let D = 0, R = z.length; D < R; D++)
            y(z[D], M, _, T, E);
    }
    function w(S) {
        S.target.removeEventListener("dispose", w);
        for (let _ in h) {
            let T = h[_], E = S.target.uuid;
            E in T && (T[E].dispose(), delete T[E]);
        }
    }
}
var QS = {
    [pf]: mf,
    [gf]: yf,
    [vf]: bf,
    [jo]: xf,
    [mf]: pf,
    [yf]: gf,
    [bf]: vf,
    [xf]: jo,
};
function $S(s, t) {
    function e() {
        let ht = !1, Ut = new __ctx.We(), Gt = null, Rt = new __ctx.We(0, 0, 0, 0);
        return {
            setMask: function (U) {
                Gt !== U && !ht && (s.colorMask(U, U, U, U), (Gt = U));
            },
            setLocked: function (U) {
                ht = U;
            },
            setClear: function (U, Ot, ie, Dt, oe) {
                (oe === !0 && ((U *= Dt), (Ot *= Dt), (ie *= Dt)),
                    Ut.set(U, Ot, ie, Dt),
                    Rt.equals(Ut) === !1 && (s.clearColor(U, Ot, ie, Dt), Rt.copy(Ut)));
            },
            reset: function () {
                ((ht = !1), (Gt = null), Rt.set(-1, 0, 0, 0));
            },
        };
    }
    function i() {
        let ht = !1, Ut = !1, Gt = null, Rt = null, U = null;
        return {
            setReversed: function (Ot) {
                if (Ut !== Ot) {
                    let ie = t.get("EXT_clip_control");
                    (Ot
                        ? ie.clipControlEXT(ie.LOWER_LEFT_EXT, ie.ZERO_TO_ONE_EXT)
                        : ie.clipControlEXT(ie.LOWER_LEFT_EXT, ie.NEGATIVE_ONE_TO_ONE_EXT),
                        (Ut = Ot));
                    let Dt = U;
                    ((U = null), this.setClear(Dt));
                }
            },
            getReversed: function () {
                return Ut;
            },
            setTest: function (Ot) {
                Ot ? Z(s.DEPTH_TEST) : $(s.DEPTH_TEST);
            },
            setMask: function (Ot) {
                Gt !== Ot && !ht && (s.depthMask(Ot), (Gt = Ot));
            },
            setFunc: function (Ot) {
                if ((Ut && (Ot = QS[Ot]), Rt !== Ot)) {
                    switch (Ot) {
                        case pf:
                            s.depthFunc(s.NEVER);
                            break;
                        case mf:
                            s.depthFunc(s.ALWAYS);
                            break;
                        case gf:
                            s.depthFunc(s.LESS);
                            break;
                        case jo:
                            s.depthFunc(s.LEQUAL);
                            break;
                        case vf:
                            s.depthFunc(s.EQUAL);
                            break;
                        case xf:
                            s.depthFunc(s.GEQUAL);
                            break;
                        case yf:
                            s.depthFunc(s.GREATER);
                            break;
                        case bf:
                            s.depthFunc(s.NOTEQUAL);
                            break;
                        default:
                            s.depthFunc(s.LEQUAL);
                    }
                    Rt = Ot;
                }
            },
            setLocked: function (Ot) {
                ht = Ot;
            },
            setClear: function (Ot) {
                U !== Ot && (Ut && (Ot = 1 - Ot), s.clearDepth(Ot), (U = Ot));
            },
            reset: function () {
                ((ht = !1), (Gt = null), (Rt = null), (U = null), (Ut = !1));
            },
        };
    }
    function n() {
        let ht = !1, Ut = null, Gt = null, Rt = null, U = null, Ot = null, ie = null, Dt = null, oe = null;
        return {
            setTest: function (ne) {
                ht || (ne ? Z(s.STENCIL_TEST) : $(s.STENCIL_TEST));
            },
            setMask: function (ne) {
                Ut !== ne && !ht && (s.stencilMask(ne), (Ut = ne));
            },
            setFunc: function (ne, _e, xe) {
                (Gt !== ne || Rt !== _e || U !== xe) &&
                    (s.stencilFunc(ne, _e, xe), (Gt = ne), (Rt = _e), (U = xe));
            },
            setOp: function (ne, _e, xe) {
                (Ot !== ne || ie !== _e || Dt !== xe) &&
                    (s.stencilOp(ne, _e, xe), (Ot = ne), (ie = _e), (Dt = xe));
            },
            setLocked: function (ne) {
                ht = ne;
            },
            setClear: function (ne) {
                oe !== ne && (s.clearStencil(ne), (oe = ne));
            },
            reset: function () {
                ((ht = !1),
                    (Ut = null),
                    (Gt = null),
                    (Rt = null),
                    (U = null),
                    (Ot = null),
                    (ie = null),
                    (Dt = null),
                    (oe = null));
            },
        };
    }
    let r = new e(), o = new i(), a = new n(), l = new WeakMap(), h = new WeakMap(), c = {}, f = {}, u = new WeakMap(), p = [], g = null, m = !1, d = null, v = null, x = null, b = null, y = null, w = null, S = null, M = new __ctx.Ae(0, 0, 0), _ = 0, T = !1, E = null, k = null, z = null, D = null, R = null, I = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS), C = !1, A = 0, L = s.getParameter(s.VERSION);
    L.indexOf("WebGL") !== -1
        ? ((A = parseFloat(/^WebGL (\d)/.exec(L)[1])), (C = A >= 1))
        : L.indexOf("OpenGL ES") !== -1 &&
            ((A = parseFloat(/^OpenGL ES (\d)/.exec(L)[1])), (C = A >= 2));
    let O = null, N = {}, H = s.getParameter(s.SCISSOR_BOX), q = s.getParameter(s.VIEWPORT), K = new __ctx.We().fromArray(H), W = new __ctx.We().fromArray(q);
    function Y(ht, Ut, Gt, Rt) {
        let U = new Uint8Array(4), Ot = s.createTexture();
        (s.bindTexture(ht, Ot),
            s.texParameteri(ht, s.TEXTURE_MIN_FILTER, s.NEAREST),
            s.texParameteri(ht, s.TEXTURE_MAG_FILTER, s.NEAREST));
        for (let ie = 0; ie < Gt; ie++)
            ht === s.TEXTURE_3D || ht === s.TEXTURE_2D_ARRAY
                ? s.texImage3D(Ut, 0, s.RGBA, 1, 1, Rt, 0, s.RGBA, s.UNSIGNED_BYTE, U)
                : s.texImage2D(Ut + ie, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, U);
        return Ot;
    }
    let j = {};
    ((j[s.TEXTURE_2D] = Y(s.TEXTURE_2D, s.TEXTURE_2D, 1)),
        (j[s.TEXTURE_CUBE_MAP] = Y(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
        (j[s.TEXTURE_2D_ARRAY] = Y(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1)),
        (j[s.TEXTURE_3D] = Y(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1)),
        r.setClear(0, 0, 0, 1),
        o.setClear(1),
        a.setClear(0),
        Z(s.DEPTH_TEST),
        o.setFunc(jo),
        it(!1),
        at(Ip),
        Z(s.CULL_FACE),
        xt(__ctx.Xs));
    function Z(ht) {
        c[ht] !== !0 && (s.enable(ht), (c[ht] = !0));
    }
    function $(ht) {
        c[ht] !== !1 && (s.disable(ht), (c[ht] = !1));
    }
    function Q(ht, Ut) {
        return f[ht] !== Ut
            ? (s.bindFramebuffer(ht, Ut),
                (f[ht] = Ut),
                ht === s.DRAW_FRAMEBUFFER && (f[s.FRAMEBUFFER] = Ut),
                ht === s.FRAMEBUFFER && (f[s.DRAW_FRAMEBUFFER] = Ut),
                !0)
            : !1;
    }
    function J(ht, Ut) {
        let Gt = p, Rt = !1;
        if (ht) {
            ((Gt = u.get(Ut)), Gt === void 0 && ((Gt = []), u.set(Ut, Gt)));
            let U = ht.textures;
            if (Gt.length !== U.length || Gt[0] !== s.COLOR_ATTACHMENT0) {
                for (let Ot = 0, ie = U.length; Ot < ie; Ot++)
                    Gt[Ot] = s.COLOR_ATTACHMENT0 + Ot;
                ((Gt.length = U.length), (Rt = !0));
            }
        }
        else
            Gt[0] !== s.BACK && ((Gt[0] = s.BACK), (Rt = !0));
        Rt && s.drawBuffers(Gt);
    }
    function lt(ht) {
        return g !== ht ? (s.useProgram(ht), (g = ht), !0) : !1;
    }
    let et = {
        [__ctx.nr]: s.FUNC_ADD,
        [hg]: s.FUNC_SUBTRACT,
        [fg]: s.FUNC_REVERSE_SUBTRACT,
    };
    ((et[ug] = s.MIN), (et[dg] = s.MAX));
    let B = {
        [__ctx.il]: s.ZERO,
        [__ctx.Ts]: s.ONE,
        [__ctx.uf]: s.SRC_COLOR,
        [Zh]: s.SRC_ALPHA,
        [xg]: s.SRC_ALPHA_SATURATE,
        [__ctx.df]: s.DST_COLOR,
        [mg]: s.DST_ALPHA,
        [pg]: s.ONE_MINUS_SRC_COLOR,
        [__ctx.vo]: s.ONE_MINUS_SRC_ALPHA,
        [vg]: s.ONE_MINUS_DST_COLOR,
        [gg]: s.ONE_MINUS_DST_ALPHA,
        [yg]: s.CONSTANT_COLOR,
        [bg]: s.ONE_MINUS_CONSTANT_COLOR,
        [wg]: s.CONSTANT_ALPHA,
        [Mg]: s.ONE_MINUS_CONSTANT_ALPHA,
    };
    function xt(ht, Ut, Gt, Rt, U, Ot, ie, Dt, oe, ne) {
        if (ht === __ctx.Xs) {
            m === !0 && ($(s.BLEND), (m = !1));
            return;
        }
        if ((m === !1 && (Z(s.BLEND), (m = !0)), ht !== __ctx.cr)) {
            if (ht !== d || ne !== T) {
                if (((v !== __ctx.nr || y !== __ctx.nr) &&
                    (s.blendEquation(s.FUNC_ADD), (v = __ctx.nr), (y = __ctx.nr)),
                    ne))
                    switch (ht) {
                        case Xo:
                            s.blendFuncSeparate(s.ONE, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
                            break;
                        case Lp:
                            s.blendFunc(s.ONE, s.ONE);
                            break;
                        case zp:
                            s.blendFuncSeparate(s.ZERO, s.ONE_MINUS_SRC_COLOR, s.ZERO, s.ONE);
                            break;
                        case Fp:
                            s.blendFuncSeparate(s.DST_COLOR, s.ONE_MINUS_SRC_ALPHA, s.ZERO, s.ONE);
                            break;
                        default:
                            console.error("THREE.WebGLState: Invalid blending: ", ht);
                            break;
                    }
                else
                    switch (ht) {
                        case Xo:
                            s.blendFuncSeparate(s.SRC_ALPHA, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
                            break;
                        case Lp:
                            s.blendFuncSeparate(s.SRC_ALPHA, s.ONE, s.ONE, s.ONE);
                            break;
                        case zp:
                            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
                            break;
                        case Fp:
                            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
                            break;
                        default:
                            console.error("THREE.WebGLState: Invalid blending: ", ht);
                            break;
                    }
                ((x = null),
                    (b = null),
                    (w = null),
                    (S = null),
                    M.set(0, 0, 0),
                    (_ = 0),
                    (d = ht),
                    (T = ne));
            }
            return;
        }
        ((U = U || Ut),
            (Ot = Ot || Gt),
            (ie = ie || Rt),
            (Ut !== v || U !== y) &&
                (s.blendEquationSeparate(et[Ut], et[U]), (v = Ut), (y = U)),
            (Gt !== x || Rt !== b || Ot !== w || ie !== S) &&
                (s.blendFuncSeparate(B[Gt], B[Rt], B[Ot], B[ie]),
                    (x = Gt),
                    (b = Rt),
                    (w = Ot),
                    (S = ie)),
            (Dt.equals(M) === !1 || oe !== _) &&
                (s.blendColor(Dt.r, Dt.g, Dt.b, oe), M.copy(Dt), (_ = oe)),
            (d = ht),
            (T = !1));
    }
    function yt(ht, Ut) {
        ht.side === __ctx.Mi ? $(s.CULL_FACE) : Z(s.CULL_FACE);
        let Gt = ht.side === __ctx.nn;
        (Ut && (Gt = !Gt),
            it(Gt),
            ht.blending === Xo && ht.transparent === !1
                ? xt(__ctx.Xs)
                : xt(ht.blending, ht.blendEquation, ht.blendSrc, ht.blendDst, ht.blendEquationAlpha, ht.blendSrcAlpha, ht.blendDstAlpha, ht.blendColor, ht.blendAlpha, ht.premultipliedAlpha),
            o.setFunc(ht.depthFunc),
            o.setTest(ht.depthTest),
            o.setMask(ht.depthWrite),
            r.setMask(ht.colorWrite));
        let Rt = ht.stencilWrite;
        (a.setTest(Rt),
            Rt &&
                (a.setMask(ht.stencilWriteMask),
                    a.setFunc(ht.stencilFunc, ht.stencilRef, ht.stencilFuncMask),
                    a.setOp(ht.stencilFail, ht.stencilZFail, ht.stencilZPass)),
            ft(ht.polygonOffset, ht.polygonOffsetFactor, ht.polygonOffsetUnits),
            ht.alphaToCoverage === !0
                ? Z(s.SAMPLE_ALPHA_TO_COVERAGE)
                : $(s.SAMPLE_ALPHA_TO_COVERAGE));
    }
    function it(ht) {
        E !== ht && (ht ? s.frontFace(s.CW) : s.frontFace(s.CCW), (E = ht));
    }
    function at(ht) {
        (ht !== ag
            ? (Z(s.CULL_FACE),
                ht !== k &&
                    (ht === Ip
                        ? s.cullFace(s.BACK)
                        : ht === lg
                            ? s.cullFace(s.FRONT)
                            : s.cullFace(s.FRONT_AND_BACK)))
            : $(s.CULL_FACE),
            (k = ht));
    }
    function dt(ht) {
        ht !== z && (C && s.lineWidth(ht), (z = ht));
    }
    function ft(ht, Ut, Gt) {
        ht
            ? (Z(s.POLYGON_OFFSET_FILL),
                (D !== Ut || R !== Gt) &&
                    (s.polygonOffset(Ut, Gt), (D = Ut), (R = Gt)))
            : $(s.POLYGON_OFFSET_FILL);
    }
    function Vt(ht) {
        ht ? Z(s.SCISSOR_TEST) : $(s.SCISSOR_TEST);
    }
    function It(ht) {
        (ht === void 0 && (ht = s.TEXTURE0 + I - 1),
            O !== ht && (s.activeTexture(ht), (O = ht)));
    }
    function G(ht, Ut, Gt) {
        Gt === void 0 && (O === null ? (Gt = s.TEXTURE0 + I - 1) : (Gt = O));
        let Rt = N[Gt];
        (Rt === void 0 &&
            ((Rt = { type: void 0, texture: void 0 }), (N[Gt] = Rt)),
            (Rt.type !== ht || Rt.texture !== Ut) &&
                (O !== Gt && (s.activeTexture(Gt), (O = Gt)),
                    s.bindTexture(ht, Ut || j[ht]),
                    (Rt.type = ht),
                    (Rt.texture = Ut)));
    }
    function P() {
        let ht = N[O];
        ht !== void 0 &&
            ht.type !== void 0 &&
            (s.bindTexture(ht.type, null),
                (ht.type = void 0),
                (ht.texture = void 0));
    }
    function F() {
        try {
            s.compressedTexImage2D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function X() {
        try {
            s.compressedTexImage3D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function tt() {
        try {
            s.texSubImage2D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function ot() {
        try {
            s.texSubImage3D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function wt() {
        try {
            s.compressedTexSubImage2D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function Bt() {
        try {
            s.compressedTexSubImage3D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function kt() {
        try {
            s.texStorage2D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function Nt() {
        try {
            s.texStorage3D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function mt() {
        try {
            s.texImage2D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function Mt() {
        try {
            s.texImage3D(...arguments);
        }
        catch (ht) {
            console.error("THREE.WebGLState:", ht);
        }
    }
    function gt(ht) {
        K.equals(ht) === !1 && (s.scissor(ht.x, ht.y, ht.z, ht.w), K.copy(ht));
    }
    function Yt(ht) {
        W.equals(ht) === !1 && (s.viewport(ht.x, ht.y, ht.z, ht.w), W.copy(ht));
    }
    function Xt(ht, Ut) {
        let Gt = h.get(Ut);
        Gt === void 0 && ((Gt = new WeakMap()), h.set(Ut, Gt));
        let Rt = Gt.get(ht);
        Rt === void 0 &&
            ((Rt = s.getUniformBlockIndex(Ut, ht.name)), Gt.set(ht, Rt));
    }
    function Ht(ht, Ut) {
        let Rt = h.get(Ut).get(ht);
        l.get(Ut) !== Rt &&
            (s.uniformBlockBinding(Ut, Rt, ht.__bindingPointIndex), l.set(Ut, Rt));
    }
    function At() {
        (s.disable(s.BLEND),
            s.disable(s.CULL_FACE),
            s.disable(s.DEPTH_TEST),
            s.disable(s.POLYGON_OFFSET_FILL),
            s.disable(s.SCISSOR_TEST),
            s.disable(s.STENCIL_TEST),
            s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),
            s.blendEquation(s.FUNC_ADD),
            s.blendFunc(s.ONE, s.ZERO),
            s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO),
            s.blendColor(0, 0, 0, 0),
            s.colorMask(!0, !0, !0, !0),
            s.clearColor(0, 0, 0, 0),
            s.depthMask(!0),
            s.depthFunc(s.LESS),
            o.setReversed(!1),
            s.clearDepth(1),
            s.stencilMask(4294967295),
            s.stencilFunc(s.ALWAYS, 0, 4294967295),
            s.stencilOp(s.KEEP, s.KEEP, s.KEEP),
            s.clearStencil(0),
            s.cullFace(s.BACK),
            s.frontFace(s.CCW),
            s.polygonOffset(0, 0),
            s.activeTexture(s.TEXTURE0),
            s.bindFramebuffer(s.FRAMEBUFFER, null),
            s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null),
            s.bindFramebuffer(s.READ_FRAMEBUFFER, null),
            s.useProgram(null),
            s.lineWidth(1),
            s.scissor(0, 0, s.canvas.width, s.canvas.height),
            s.viewport(0, 0, s.canvas.width, s.canvas.height),
            (c = {}),
            (O = null),
            (N = {}),
            (f = {}),
            (u = new WeakMap()),
            (p = []),
            (g = null),
            (m = !1),
            (d = null),
            (v = null),
            (x = null),
            (b = null),
            (y = null),
            (w = null),
            (S = null),
            (M = new __ctx.Ae(0, 0, 0)),
            (_ = 0),
            (T = !1),
            (E = null),
            (k = null),
            (z = null),
            (D = null),
            (R = null),
            K.set(0, 0, s.canvas.width, s.canvas.height),
            W.set(0, 0, s.canvas.width, s.canvas.height),
            r.reset(),
            o.reset(),
            a.reset());
    }
    return {
        buffers: { color: r, depth: o, stencil: a },
        enable: Z,
        disable: $,
        bindFramebuffer: Q,
        drawBuffers: J,
        useProgram: lt,
        setBlending: xt,
        setMaterial: yt,
        setFlipSided: it,
        setCullFace: at,
        setLineWidth: dt,
        setPolygonOffset: ft,
        setScissorTest: Vt,
        activeTexture: It,
        bindTexture: G,
        unbindTexture: P,
        compressedTexImage2D: F,
        compressedTexImage3D: X,
        texImage2D: mt,
        texImage3D: Mt,
        updateUBOMapping: Xt,
        uniformBlockBinding: Ht,
        texStorage2D: kt,
        texStorage3D: Nt,
        texSubImage2D: tt,
        texSubImage3D: ot,
        compressedTexSubImage2D: wt,
        compressedTexSubImage3D: Bt,
        scissor: gt,
        viewport: Yt,
        reset: At,
    };
}
function t_(s, t, e, i, n, r, o) {
    let a = t.has("WEBGL_multisampled_render_to_texture")
        ? t.get("WEBGL_multisampled_render_to_texture")
        : null, l = typeof navigator > "u"
        ? !1
        : /OculusBrowser/g.test(navigator.userAgent), h = new __ctx.je(), c = new WeakMap(), f, u = new WeakMap(), p = !1;
    try {
        p =
            typeof OffscreenCanvas < "u" &&
                new OffscreenCanvas(1, 1).getContext("2d") !== null;
    }
    catch { }
    function g(P, F) {
        return p ? new OffscreenCanvas(P, F) : qa("canvas");
    }
    function m(P, F, X) {
        let tt = 1, ot = G(P);
        if (((ot.width > X || ot.height > X) &&
            (tt = X / Math.max(ot.width, ot.height)),
            tt < 1))
            if ((typeof HTMLImageElement < "u" && P instanceof HTMLImageElement) ||
                (typeof HTMLCanvasElement < "u" && P instanceof HTMLCanvasElement) ||
                (typeof ImageBitmap < "u" && P instanceof ImageBitmap) ||
                (typeof VideoFrame < "u" && P instanceof VideoFrame)) {
                let wt = Math.floor(tt * ot.width), Bt = Math.floor(tt * ot.height);
                f === void 0 && (f = g(wt, Bt));
                let kt = F ? g(wt, Bt) : f;
                return ((kt.width = wt),
                    (kt.height = Bt),
                    kt.getContext("2d").drawImage(P, 0, 0, wt, Bt),
                    console.warn("THREE.WebGLRenderer: Texture has been resized from (" +
                        ot.width +
                        "x" +
                        ot.height +
                        ") to (" +
                        wt +
                        "x" +
                        Bt +
                        ")."),
                    kt);
            }
            else
                return ("data" in P &&
                    console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" +
                        ot.width +
                        "x" +
                        ot.height +
                        ")."),
                    P);
        return P;
    }
    function d(P) {
        return P.generateMipmaps;
    }
    function v(P) {
        s.generateMipmap(P);
    }
    function x(P) {
        return P.isWebGLCubeRenderTarget
            ? s.TEXTURE_CUBE_MAP
            : P.isWebGL3DRenderTarget
                ? s.TEXTURE_3D
                : P.isWebGLArrayRenderTarget || P.isCompressedArrayTexture
                    ? s.TEXTURE_2D_ARRAY
                    : s.TEXTURE_2D;
    }
    function b(P, F, X, tt, ot = !1) {
        if (P !== null) {
            if (s[P] !== void 0)
                return s[P];
            console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
                P +
                "'");
        }
        let wt = F;
        if ((F === s.RED &&
            (X === s.FLOAT && (wt = s.R32F),
                X === s.HALF_FLOAT && (wt = s.R16F),
                X === s.UNSIGNED_BYTE && (wt = s.R8)),
            F === s.RED_INTEGER &&
                (X === s.UNSIGNED_BYTE && (wt = s.R8UI),
                    X === s.UNSIGNED_SHORT && (wt = s.R16UI),
                    X === s.UNSIGNED_INT && (wt = s.R32UI),
                    X === s.BYTE && (wt = s.R8I),
                    X === s.SHORT && (wt = s.R16I),
                    X === s.INT && (wt = s.R32I)),
            F === s.RG &&
                (X === s.FLOAT && (wt = s.RG32F),
                    X === s.HALF_FLOAT && (wt = s.RG16F),
                    X === s.UNSIGNED_BYTE && (wt = s.RG8)),
            F === s.RG_INTEGER &&
                (X === s.UNSIGNED_BYTE && (wt = s.RG8UI),
                    X === s.UNSIGNED_SHORT && (wt = s.RG16UI),
                    X === s.UNSIGNED_INT && (wt = s.RG32UI),
                    X === s.BYTE && (wt = s.RG8I),
                    X === s.SHORT && (wt = s.RG16I),
                    X === s.INT && (wt = s.RG32I)),
            F === s.RGB_INTEGER &&
                (X === s.UNSIGNED_BYTE && (wt = s.RGB8UI),
                    X === s.UNSIGNED_SHORT && (wt = s.RGB16UI),
                    X === s.UNSIGNED_INT && (wt = s.RGB32UI),
                    X === s.BYTE && (wt = s.RGB8I),
                    X === s.SHORT && (wt = s.RGB16I),
                    X === s.INT && (wt = s.RGB32I)),
            F === s.RGBA_INTEGER &&
                (X === s.UNSIGNED_BYTE && (wt = s.RGBA8UI),
                    X === s.UNSIGNED_SHORT && (wt = s.RGBA16UI),
                    X === s.UNSIGNED_INT && (wt = s.RGBA32UI),
                    X === s.BYTE && (wt = s.RGBA8I),
                    X === s.SHORT && (wt = s.RGBA16I),
                    X === s.INT && (wt = s.RGBA32I)),
            F === s.RGB &&
                (X === s.UNSIGNED_INT_5_9_9_9_REV && (wt = s.RGB9_E5),
                    X === s.UNSIGNED_INT_10F_11F_11F_REV && (wt = s.R11F_G11F_B10F)),
            F === s.RGBA)) {
            let Bt = ot ? cc : __ctx.hi.getTransfer(tt);
            (X === s.FLOAT && (wt = s.RGBA32F),
                X === s.HALF_FLOAT && (wt = s.RGBA16F),
                X === s.UNSIGNED_BYTE && (wt = Bt === ki ? s.SRGB8_ALPHA8 : s.RGBA8),
                X === s.UNSIGNED_SHORT_4_4_4_4 && (wt = s.RGBA4),
                X === s.UNSIGNED_SHORT_5_5_5_1 && (wt = s.RGB5_A1));
        }
        return ((wt === s.R16F ||
            wt === s.R32F ||
            wt === s.RG16F ||
            wt === s.RG32F ||
            wt === s.RGBA16F ||
            wt === s.RGBA32F) &&
            t.get("EXT_color_buffer_float"),
            wt);
    }
    function y(P, F) {
        let X;
        return (P
            ? F === null || F === __ctx.hr || F === rl
                ? (X = s.DEPTH24_STENCIL8)
                : F === __ctx._n
                    ? (X = s.DEPTH32F_STENCIL8)
                    : F === sl &&
                        ((X = s.DEPTH24_STENCIL8),
                            console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment."))
            : F === null || F === __ctx.hr || F === rl
                ? (X = s.DEPTH_COMPONENT24)
                : F === __ctx._n
                    ? (X = s.DEPTH_COMPONENT32F)
                    : F === sl && (X = s.DEPTH_COMPONENT16),
            X);
    }
    function w(P, F) {
        return d(P) === !0 ||
            (P.isFramebufferTexture && P.minFilter !== __ctx.sn && P.minFilter !== __ctx.fi)
            ? Math.log2(Math.max(F.width, F.height)) + 1
            : P.mipmaps !== void 0 && P.mipmaps.length > 0
                ? P.mipmaps.length
                : P.isCompressedTexture && Array.isArray(P.image)
                    ? F.mipmaps.length
                    : 1;
    }
    function S(P) {
        let F = P.target;
        (F.removeEventListener("dispose", S),
            _(F),
            F.isVideoTexture && c.delete(F));
    }
    function M(P) {
        let F = P.target;
        (F.removeEventListener("dispose", M), E(F));
    }
    function _(P) {
        let F = i.get(P);
        if (F.__webglInit === void 0)
            return;
        let X = P.source, tt = u.get(X);
        if (tt) {
            let ot = tt[F.__cacheKey];
            (ot.usedTimes--,
                ot.usedTimes === 0 && T(P),
                Object.keys(tt).length === 0 && u.delete(X));
        }
        i.remove(P);
    }
    function T(P) {
        let F = i.get(P);
        s.deleteTexture(F.__webglTexture);
        let X = P.source, tt = u.get(X);
        (delete tt[F.__cacheKey], o.memory.textures--);
    }
    function E(P) {
        let F = i.get(P);
        if ((P.depthTexture && (P.depthTexture.dispose(), i.remove(P.depthTexture)),
            P.isWebGLCubeRenderTarget))
            for (let tt = 0; tt < 6; tt++) {
                if (Array.isArray(F.__webglFramebuffer[tt]))
                    for (let ot = 0; ot < F.__webglFramebuffer[tt].length; ot++)
                        s.deleteFramebuffer(F.__webglFramebuffer[tt][ot]);
                else
                    s.deleteFramebuffer(F.__webglFramebuffer[tt]);
                F.__webglDepthbuffer &&
                    s.deleteRenderbuffer(F.__webglDepthbuffer[tt]);
            }
        else {
            if (Array.isArray(F.__webglFramebuffer))
                for (let tt = 0; tt < F.__webglFramebuffer.length; tt++)
                    s.deleteFramebuffer(F.__webglFramebuffer[tt]);
            else
                s.deleteFramebuffer(F.__webglFramebuffer);
            if ((F.__webglDepthbuffer && s.deleteRenderbuffer(F.__webglDepthbuffer),
                F.__webglMultisampledFramebuffer &&
                    s.deleteFramebuffer(F.__webglMultisampledFramebuffer),
                F.__webglColorRenderbuffer))
                for (let tt = 0; tt < F.__webglColorRenderbuffer.length; tt++)
                    F.__webglColorRenderbuffer[tt] &&
                        s.deleteRenderbuffer(F.__webglColorRenderbuffer[tt]);
            F.__webglDepthRenderbuffer &&
                s.deleteRenderbuffer(F.__webglDepthRenderbuffer);
        }
        let X = P.textures;
        for (let tt = 0, ot = X.length; tt < ot; tt++) {
            let wt = i.get(X[tt]);
            (wt.__webglTexture &&
                (s.deleteTexture(wt.__webglTexture), o.memory.textures--),
                i.remove(X[tt]));
        }
        i.remove(P);
    }
    let k = 0;
    function z() {
        k = 0;
    }
    function D() {
        let P = k;
        return (P >= n.maxTextures &&
            console.warn("THREE.WebGLTextures: Trying to use " +
                P +
                " texture units while this GPU supports only " +
                n.maxTextures),
            (k += 1),
            P);
    }
    function R(P) {
        let F = [];
        return (F.push(P.wrapS),
            F.push(P.wrapT),
            F.push(P.wrapR || 0),
            F.push(P.magFilter),
            F.push(P.minFilter),
            F.push(P.anisotropy),
            F.push(P.internalFormat),
            F.push(P.format),
            F.push(P.type),
            F.push(P.generateMipmaps),
            F.push(P.premultiplyAlpha),
            F.push(P.flipY),
            F.push(P.unpackAlignment),
            F.push(P.colorSpace),
            F.join());
    }
    function I(P, F) {
        let X = i.get(P);
        if ((P.isVideoTexture && Vt(P),
            P.isRenderTargetTexture === !1 &&
                P.isExternalTexture !== !0 &&
                P.version > 0 &&
                X.__version !== P.version)) {
            let tt = P.image;
            if (tt === null)
                console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
            else if (tt.complete === !1)
                console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
            else {
                j(X, P, F);
                return;
            }
        }
        else
            P.isExternalTexture &&
                (X.__webglTexture = P.sourceTexture ? P.sourceTexture : null);
        e.bindTexture(s.TEXTURE_2D, X.__webglTexture, s.TEXTURE0 + F);
    }
    function C(P, F) {
        let X = i.get(P);
        if (P.isRenderTargetTexture === !1 &&
            P.version > 0 &&
            X.__version !== P.version) {
            j(X, P, F);
            return;
        }
        e.bindTexture(s.TEXTURE_2D_ARRAY, X.__webglTexture, s.TEXTURE0 + F);
    }
    function A(P, F) {
        let X = i.get(P);
        if (P.isRenderTargetTexture === !1 &&
            P.version > 0 &&
            X.__version !== P.version) {
            j(X, P, F);
            return;
        }
        e.bindTexture(s.TEXTURE_3D, X.__webglTexture, s.TEXTURE0 + F);
    }
    function L(P, F) {
        let X = i.get(P);
        if (P.version > 0 && X.__version !== P.version) {
            Z(X, P, F);
            return;
        }
        e.bindTexture(s.TEXTURE_CUBE_MAP, X.__webglTexture, s.TEXTURE0 + F);
    }
    let O = { [__ctx.gn]: s.REPEAT, [__ctx.es]: s.CLAMP_TO_EDGE, [__ctx.Va]: s.MIRRORED_REPEAT }, N = {
        [__ctx.sn]: s.NEAREST,
        [__ctx.Sf]: s.NEAREST_MIPMAP_NEAREST,
        [__ctx.oa]: s.NEAREST_MIPMAP_LINEAR,
        [__ctx.fi]: s.LINEAR,
        [__ctx.nl]: s.LINEAR_MIPMAP_NEAREST,
        [__ctx.Pi]: s.LINEAR_MIPMAP_LINEAR,
    }, H = {
        [Dg]: s.NEVER,
        [Vg]: s.ALWAYS,
        [Ng]: s.LESS,
        [Gp]: s.LEQUAL,
        [Og]: s.EQUAL,
        [Hg]: s.GEQUAL,
        [Ug]: s.GREATER,
        [Bg]: s.NOTEQUAL,
    };
    function q(P, F) {
        if ((F.type === __ctx._n &&
            t.has("OES_texture_float_linear") === !1 &&
            (F.magFilter === __ctx.fi ||
                F.magFilter === __ctx.nl ||
                F.magFilter === __ctx.oa ||
                F.magFilter === __ctx.Pi ||
                F.minFilter === __ctx.fi ||
                F.minFilter === __ctx.nl ||
                F.minFilter === __ctx.oa ||
                F.minFilter === __ctx.Pi) &&
            console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
            s.texParameteri(P, s.TEXTURE_WRAP_S, O[F.wrapS]),
            s.texParameteri(P, s.TEXTURE_WRAP_T, O[F.wrapT]),
            (P === s.TEXTURE_3D || P === s.TEXTURE_2D_ARRAY) &&
                s.texParameteri(P, s.TEXTURE_WRAP_R, O[F.wrapR]),
            s.texParameteri(P, s.TEXTURE_MAG_FILTER, N[F.magFilter]),
            s.texParameteri(P, s.TEXTURE_MIN_FILTER, N[F.minFilter]),
            F.compareFunction &&
                (s.texParameteri(P, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE),
                    s.texParameteri(P, s.TEXTURE_COMPARE_FUNC, H[F.compareFunction])),
            t.has("EXT_texture_filter_anisotropic") === !0)) {
            if (F.magFilter === __ctx.sn ||
                (F.minFilter !== __ctx.oa && F.minFilter !== __ctx.Pi) ||
                (F.type === __ctx._n && t.has("OES_texture_float_linear") === !1))
                return;
            if (F.anisotropy > 1 || i.get(F).__currentAnisotropy) {
                let X = t.get("EXT_texture_filter_anisotropic");
                (s.texParameterf(P, X.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(F.anisotropy, n.getMaxAnisotropy())),
                    (i.get(F).__currentAnisotropy = F.anisotropy));
            }
        }
    }
    function K(P, F) {
        let X = !1;
        P.__webglInit === void 0 &&
            ((P.__webglInit = !0), F.addEventListener("dispose", S));
        let tt = F.source, ot = u.get(tt);
        ot === void 0 && ((ot = {}), u.set(tt, ot));
        let wt = R(F);
        if (wt !== P.__cacheKey) {
            (ot[wt] === void 0 &&
                ((ot[wt] = { texture: s.createTexture(), usedTimes: 0 }),
                    o.memory.textures++,
                    (X = !0)),
                ot[wt].usedTimes++);
            let Bt = ot[P.__cacheKey];
            (Bt !== void 0 &&
                (ot[P.__cacheKey].usedTimes--, Bt.usedTimes === 0 && T(F)),
                (P.__cacheKey = wt),
                (P.__webglTexture = ot[wt].texture));
        }
        return X;
    }
    function W(P, F, X) {
        return Math.floor(Math.floor(P / X) / F);
    }
    function Y(P, F, X, tt) {
        let wt = P.updateRanges;
        if (wt.length === 0)
            e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, F.width, F.height, X, tt, F.data);
        else {
            wt.sort((Mt, gt) => Mt.start - gt.start);
            let Bt = 0;
            for (let Mt = 1; Mt < wt.length; Mt++) {
                let gt = wt[Bt], Yt = wt[Mt], Xt = gt.start + gt.count, Ht = W(Yt.start, F.width, 4), At = W(gt.start, F.width, 4);
                Yt.start <= Xt + 1 &&
                    Ht === At &&
                    W(Yt.start + Yt.count - 1, F.width, 4) === Ht
                    ? (gt.count = Math.max(gt.count, Yt.start + Yt.count - gt.start))
                    : (++Bt, (wt[Bt] = Yt));
            }
            wt.length = Bt + 1;
            let kt = s.getParameter(s.UNPACK_ROW_LENGTH), Nt = s.getParameter(s.UNPACK_SKIP_PIXELS), mt = s.getParameter(s.UNPACK_SKIP_ROWS);
            s.pixelStorei(s.UNPACK_ROW_LENGTH, F.width);
            for (let Mt = 0, gt = wt.length; Mt < gt; Mt++) {
                let Yt = wt[Mt], Xt = Math.floor(Yt.start / 4), Ht = Math.ceil(Yt.count / 4), At = Xt % F.width, ht = Math.floor(Xt / F.width), Ut = Ht, Gt = 1;
                (s.pixelStorei(s.UNPACK_SKIP_PIXELS, At),
                    s.pixelStorei(s.UNPACK_SKIP_ROWS, ht),
                    e.texSubImage2D(s.TEXTURE_2D, 0, At, ht, Ut, Gt, X, tt, F.data));
            }
            (P.clearUpdateRanges(),
                s.pixelStorei(s.UNPACK_ROW_LENGTH, kt),
                s.pixelStorei(s.UNPACK_SKIP_PIXELS, Nt),
                s.pixelStorei(s.UNPACK_SKIP_ROWS, mt));
        }
    }
    function j(P, F, X) {
        let tt = s.TEXTURE_2D;
        ((F.isDataArrayTexture || F.isCompressedArrayTexture) &&
            (tt = s.TEXTURE_2D_ARRAY),
            F.isData3DTexture && (tt = s.TEXTURE_3D));
        let ot = K(P, F), wt = F.source;
        e.bindTexture(tt, P.__webglTexture, s.TEXTURE0 + X);
        let Bt = i.get(wt);
        if (wt.version !== Bt.__version || ot === !0) {
            e.activeTexture(s.TEXTURE0 + X);
            let kt = __ctx.hi.getPrimaries(__ctx.hi.workingColorSpace), Nt = F.colorSpace === __ctx.gs ? null : __ctx.hi.getPrimaries(F.colorSpace), mt = F.colorSpace === __ctx.gs || kt === Nt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
            (s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, F.flipY),
                s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, F.premultiplyAlpha),
                s.pixelStorei(s.UNPACK_ALIGNMENT, F.unpackAlignment),
                s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, mt));
            let Mt = m(F.image, !1, n.maxTextureSize);
            Mt = It(F, Mt);
            let gt = r.convert(F.format, F.colorSpace), Yt = r.convert(F.type), Xt = b(F.internalFormat, gt, Yt, F.colorSpace, F.isVideoTexture);
            q(tt, F);
            let Ht, At = F.mipmaps, ht = F.isVideoTexture !== !0, Ut = Bt.__version === void 0 || ot === !0, Gt = wt.dataReady, Rt = w(F, Mt);
            if (F.isDepthTexture)
                ((Xt = y(F.format === ol, F.type)),
                    Ut &&
                        (ht
                            ? e.texStorage2D(s.TEXTURE_2D, 1, Xt, Mt.width, Mt.height)
                            : e.texImage2D(s.TEXTURE_2D, 0, Xt, Mt.width, Mt.height, 0, gt, Yt, null)));
            else if (F.isDataTexture)
                if (At.length > 0) {
                    ht &&
                        Ut &&
                        e.texStorage2D(s.TEXTURE_2D, Rt, Xt, At[0].width, At[0].height);
                    for (let U = 0, Ot = At.length; U < Ot; U++)
                        ((Ht = At[U]),
                            ht
                                ? Gt &&
                                    e.texSubImage2D(s.TEXTURE_2D, U, 0, 0, Ht.width, Ht.height, gt, Yt, Ht.data)
                                : e.texImage2D(s.TEXTURE_2D, U, Xt, Ht.width, Ht.height, 0, gt, Yt, Ht.data));
                    F.generateMipmaps = !1;
                }
                else
                    ht
                        ? (Ut &&
                            e.texStorage2D(s.TEXTURE_2D, Rt, Xt, Mt.width, Mt.height),
                            Gt && Y(F, Mt, gt, Yt))
                        : e.texImage2D(s.TEXTURE_2D, 0, Xt, Mt.width, Mt.height, 0, gt, Yt, Mt.data);
            else if (F.isCompressedTexture)
                if (F.isCompressedArrayTexture) {
                    ht &&
                        Ut &&
                        e.texStorage3D(s.TEXTURE_2D_ARRAY, Rt, Xt, At[0].width, At[0].height, Mt.depth);
                    for (let U = 0, Ot = At.length; U < Ot; U++)
                        if (((Ht = At[U]), F.format !== __ctx.Ni))
                            if (gt !== null)
                                if (ht) {
                                    if (Gt)
                                        if (F.layerUpdates.size > 0) {
                                            let ie = Jp(Ht.width, Ht.height, F.format, F.type);
                                            for (let Dt of F.layerUpdates) {
                                                let oe = Ht.data.subarray((Dt * ie) / Ht.data.BYTES_PER_ELEMENT, ((Dt + 1) * ie) / Ht.data.BYTES_PER_ELEMENT);
                                                e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, U, 0, 0, Dt, Ht.width, Ht.height, 1, gt, oe);
                                            }
                                            F.clearLayerUpdates();
                                        }
                                        else
                                            e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, U, 0, 0, 0, Ht.width, Ht.height, Mt.depth, gt, Ht.data);
                                }
                                else
                                    e.compressedTexImage3D(s.TEXTURE_2D_ARRAY, U, Xt, Ht.width, Ht.height, Mt.depth, 0, Ht.data, 0, 0);
                            else
                                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
                        else
                            ht
                                ? Gt &&
                                    e.texSubImage3D(s.TEXTURE_2D_ARRAY, U, 0, 0, 0, Ht.width, Ht.height, Mt.depth, gt, Yt, Ht.data)
                                : e.texImage3D(s.TEXTURE_2D_ARRAY, U, Xt, Ht.width, Ht.height, Mt.depth, 0, gt, Yt, Ht.data);
                }
                else {
                    ht &&
                        Ut &&
                        e.texStorage2D(s.TEXTURE_2D, Rt, Xt, At[0].width, At[0].height);
                    for (let U = 0, Ot = At.length; U < Ot; U++)
                        ((Ht = At[U]),
                            F.format !== __ctx.Ni
                                ? gt !== null
                                    ? ht
                                        ? Gt &&
                                            e.compressedTexSubImage2D(s.TEXTURE_2D, U, 0, 0, Ht.width, Ht.height, gt, Ht.data)
                                        : e.compressedTexImage2D(s.TEXTURE_2D, U, Xt, Ht.width, Ht.height, 0, Ht.data)
                                    : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()")
                                : ht
                                    ? Gt &&
                                        e.texSubImage2D(s.TEXTURE_2D, U, 0, 0, Ht.width, Ht.height, gt, Yt, Ht.data)
                                    : e.texImage2D(s.TEXTURE_2D, U, Xt, Ht.width, Ht.height, 0, gt, Yt, Ht.data));
                }
            else if (F.isDataArrayTexture)
                if (ht) {
                    if ((Ut &&
                        e.texStorage3D(s.TEXTURE_2D_ARRAY, Rt, Xt, Mt.width, Mt.height, Mt.depth),
                        Gt))
                        if (F.layerUpdates.size > 0) {
                            let U = Jp(Mt.width, Mt.height, F.format, F.type);
                            for (let Ot of F.layerUpdates) {
                                let ie = Mt.data.subarray((Ot * U) / Mt.data.BYTES_PER_ELEMENT, ((Ot + 1) * U) / Mt.data.BYTES_PER_ELEMENT);
                                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, Ot, Mt.width, Mt.height, 1, gt, Yt, ie);
                            }
                            F.clearLayerUpdates();
                        }
                        else
                            e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, Mt.width, Mt.height, Mt.depth, gt, Yt, Mt.data);
                }
                else
                    e.texImage3D(s.TEXTURE_2D_ARRAY, 0, Xt, Mt.width, Mt.height, Mt.depth, 0, gt, Yt, Mt.data);
            else if (F.isData3DTexture)
                ht
                    ? (Ut &&
                        e.texStorage3D(s.TEXTURE_3D, Rt, Xt, Mt.width, Mt.height, Mt.depth),
                        Gt &&
                            e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, Mt.width, Mt.height, Mt.depth, gt, Yt, Mt.data))
                    : e.texImage3D(s.TEXTURE_3D, 0, Xt, Mt.width, Mt.height, Mt.depth, 0, gt, Yt, Mt.data);
            else if (F.isFramebufferTexture) {
                if (Ut)
                    if (ht)
                        e.texStorage2D(s.TEXTURE_2D, Rt, Xt, Mt.width, Mt.height);
                    else {
                        let U = Mt.width, Ot = Mt.height;
                        for (let ie = 0; ie < Rt; ie++)
                            (e.texImage2D(s.TEXTURE_2D, ie, Xt, U, Ot, 0, gt, Yt, null),
                                (U >>= 1),
                                (Ot >>= 1));
                    }
            }
            else if (At.length > 0) {
                if (ht && Ut) {
                    let U = G(At[0]);
                    e.texStorage2D(s.TEXTURE_2D, Rt, Xt, U.width, U.height);
                }
                for (let U = 0, Ot = At.length; U < Ot; U++)
                    ((Ht = At[U]),
                        ht
                            ? Gt && e.texSubImage2D(s.TEXTURE_2D, U, 0, 0, gt, Yt, Ht)
                            : e.texImage2D(s.TEXTURE_2D, U, Xt, gt, Yt, Ht));
                F.generateMipmaps = !1;
            }
            else if (ht) {
                if (Ut) {
                    let U = G(Mt);
                    e.texStorage2D(s.TEXTURE_2D, Rt, Xt, U.width, U.height);
                }
                Gt && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, gt, Yt, Mt);
            }
            else
                e.texImage2D(s.TEXTURE_2D, 0, Xt, gt, Yt, Mt);
            (d(F) && v(tt),
                (Bt.__version = wt.version),
                F.onUpdate && F.onUpdate(F));
        }
        P.__version = F.version;
    }
    function Z(P, F, X) {
        if (F.image.length !== 6)
            return;
        let tt = K(P, F), ot = F.source;
        e.bindTexture(s.TEXTURE_CUBE_MAP, P.__webglTexture, s.TEXTURE0 + X);
        let wt = i.get(ot);
        if (ot.version !== wt.__version || tt === !0) {
            e.activeTexture(s.TEXTURE0 + X);
            let Bt = __ctx.hi.getPrimaries(__ctx.hi.workingColorSpace), kt = F.colorSpace === __ctx.gs ? null : __ctx.hi.getPrimaries(F.colorSpace), Nt = F.colorSpace === __ctx.gs || Bt === kt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
            (s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, F.flipY),
                s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, F.premultiplyAlpha),
                s.pixelStorei(s.UNPACK_ALIGNMENT, F.unpackAlignment),
                s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, Nt));
            let mt = F.isCompressedTexture || F.image[0].isCompressedTexture, Mt = F.image[0] && F.image[0].isDataTexture, gt = [];
            for (let Ot = 0; Ot < 6; Ot++)
                (!mt && !Mt
                    ? (gt[Ot] = m(F.image[Ot], !0, n.maxCubemapSize))
                    : (gt[Ot] = Mt ? F.image[Ot].image : F.image[Ot]),
                    (gt[Ot] = It(F, gt[Ot])));
            let Yt = gt[0], Xt = r.convert(F.format, F.colorSpace), Ht = r.convert(F.type), At = b(F.internalFormat, Xt, Ht, F.colorSpace), ht = F.isVideoTexture !== !0, Ut = wt.__version === void 0 || tt === !0, Gt = ot.dataReady, Rt = w(F, Yt);
            q(s.TEXTURE_CUBE_MAP, F);
            let U;
            if (mt) {
                ht &&
                    Ut &&
                    e.texStorage2D(s.TEXTURE_CUBE_MAP, Rt, At, Yt.width, Yt.height);
                for (let Ot = 0; Ot < 6; Ot++) {
                    U = gt[Ot].mipmaps;
                    for (let ie = 0; ie < U.length; ie++) {
                        let Dt = U[ie];
                        F.format !== __ctx.Ni
                            ? Xt !== null
                                ? ht
                                    ? Gt &&
                                        e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, ie, 0, 0, Dt.width, Dt.height, Xt, Dt.data)
                                    : e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, ie, At, Dt.width, Dt.height, 0, Dt.data)
                                : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()")
                            : ht
                                ? Gt &&
                                    e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, ie, 0, 0, Dt.width, Dt.height, Xt, Ht, Dt.data)
                                : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, ie, At, Dt.width, Dt.height, 0, Xt, Ht, Dt.data);
                    }
                }
            }
            else {
                if (((U = F.mipmaps), ht && Ut)) {
                    U.length > 0 && Rt++;
                    let Ot = G(gt[0]);
                    e.texStorage2D(s.TEXTURE_CUBE_MAP, Rt, At, Ot.width, Ot.height);
                }
                for (let Ot = 0; Ot < 6; Ot++)
                    if (Mt) {
                        ht
                            ? Gt &&
                                e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, 0, 0, 0, gt[Ot].width, gt[Ot].height, Xt, Ht, gt[Ot].data)
                            : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, 0, At, gt[Ot].width, gt[Ot].height, 0, Xt, Ht, gt[Ot].data);
                        for (let ie = 0; ie < U.length; ie++) {
                            let oe = U[ie].image[Ot].image;
                            ht
                                ? Gt &&
                                    e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, ie + 1, 0, 0, oe.width, oe.height, Xt, Ht, oe.data)
                                : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, ie + 1, At, oe.width, oe.height, 0, Xt, Ht, oe.data);
                        }
                    }
                    else {
                        ht
                            ? Gt &&
                                e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, 0, 0, 0, Xt, Ht, gt[Ot])
                            : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, 0, At, Xt, Ht, gt[Ot]);
                        for (let ie = 0; ie < U.length; ie++) {
                            let Dt = U[ie];
                            ht
                                ? Gt &&
                                    e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, ie + 1, 0, 0, Xt, Ht, Dt.image[Ot])
                                : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + Ot, ie + 1, At, Xt, Ht, Dt.image[Ot]);
                        }
                    }
            }
            (d(F) && v(s.TEXTURE_CUBE_MAP),
                (wt.__version = ot.version),
                F.onUpdate && F.onUpdate(F));
        }
        P.__version = F.version;
    }
    function $(P, F, X, tt, ot, wt) {
        let Bt = r.convert(X.format, X.colorSpace), kt = r.convert(X.type), Nt = b(X.internalFormat, Bt, kt, X.colorSpace), mt = i.get(F), Mt = i.get(X);
        if (((Mt.__renderTarget = F), !mt.__hasExternalTextures)) {
            let gt = Math.max(1, F.width >> wt), Yt = Math.max(1, F.height >> wt);
            ot === s.TEXTURE_3D || ot === s.TEXTURE_2D_ARRAY
                ? e.texImage3D(ot, wt, Nt, gt, Yt, F.depth, 0, Bt, kt, null)
                : e.texImage2D(ot, wt, Nt, gt, Yt, 0, Bt, kt, null);
        }
        (e.bindFramebuffer(s.FRAMEBUFFER, P),
            ft(F)
                ? a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, tt, ot, Mt.__webglTexture, 0, dt(F))
                : (ot === s.TEXTURE_2D ||
                    (ot >= s.TEXTURE_CUBE_MAP_POSITIVE_X &&
                        ot <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
                    s.framebufferTexture2D(s.FRAMEBUFFER, tt, ot, Mt.__webglTexture, wt),
            e.bindFramebuffer(s.FRAMEBUFFER, null));
    }
    function Q(P, F, X) {
        if ((s.bindRenderbuffer(s.RENDERBUFFER, P), F.depthBuffer)) {
            let tt = F.depthTexture, ot = tt && tt.isDepthTexture ? tt.type : null, wt = y(F.stencilBuffer, ot), Bt = F.stencilBuffer
                ? s.DEPTH_STENCIL_ATTACHMENT
                : s.DEPTH_ATTACHMENT, kt = dt(F);
            (ft(F)
                ? a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, kt, wt, F.width, F.height)
                : X
                    ? s.renderbufferStorageMultisample(s.RENDERBUFFER, kt, wt, F.width, F.height)
                    : s.renderbufferStorage(s.RENDERBUFFER, wt, F.width, F.height),
                s.framebufferRenderbuffer(s.FRAMEBUFFER, Bt, s.RENDERBUFFER, P));
        }
        else {
            let tt = F.textures;
            for (let ot = 0; ot < tt.length; ot++) {
                let wt = tt[ot], Bt = r.convert(wt.format, wt.colorSpace), kt = r.convert(wt.type), Nt = b(wt.internalFormat, Bt, kt, wt.colorSpace), mt = dt(F);
                X && ft(F) === !1
                    ? s.renderbufferStorageMultisample(s.RENDERBUFFER, mt, Nt, F.width, F.height)
                    : ft(F)
                        ? a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, mt, Nt, F.width, F.height)
                        : s.renderbufferStorage(s.RENDERBUFFER, Nt, F.width, F.height);
            }
        }
        s.bindRenderbuffer(s.RENDERBUFFER, null);
    }
    function J(P, F) {
        if (F && F.isWebGLCubeRenderTarget)
            throw new Error("Depth Texture with cube render targets is not supported");
        if ((e.bindFramebuffer(s.FRAMEBUFFER, P),
            !(F.depthTexture && F.depthTexture.isDepthTexture)))
            throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
        let tt = i.get(F.depthTexture);
        ((tt.__renderTarget = F),
            (!tt.__webglTexture ||
                F.depthTexture.image.width !== F.width ||
                F.depthTexture.image.height !== F.height) &&
                ((F.depthTexture.image.width = F.width),
                    (F.depthTexture.image.height = F.height),
                    (F.depthTexture.needsUpdate = !0)),
            I(F.depthTexture, 0));
        let ot = tt.__webglTexture, wt = dt(F);
        if (F.depthTexture.format === Wa)
            ft(F)
                ? a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, ot, 0, wt)
                : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, ot, 0);
        else if (F.depthTexture.format === ol)
            ft(F)
                ? a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, ot, 0, wt)
                : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, ot, 0);
        else
            throw new Error("Unknown depthTexture format");
    }
    function lt(P) {
        let F = i.get(P), X = P.isWebGLCubeRenderTarget === !0;
        if (F.__boundDepthTexture !== P.depthTexture) {
            let tt = P.depthTexture;
            if ((F.__depthDisposeCallback && F.__depthDisposeCallback(), tt)) {
                let ot = () => {
                    (delete F.__boundDepthTexture,
                        delete F.__depthDisposeCallback,
                        tt.removeEventListener("dispose", ot));
                };
                (tt.addEventListener("dispose", ot), (F.__depthDisposeCallback = ot));
            }
            F.__boundDepthTexture = tt;
        }
        if (P.depthTexture && !F.__autoAllocateDepthBuffer) {
            if (X)
                throw new Error("target.depthTexture not supported in Cube render targets");
            let tt = P.texture.mipmaps;
            tt && tt.length > 0
                ? J(F.__webglFramebuffer[0], P)
                : J(F.__webglFramebuffer, P);
        }
        else if (X) {
            F.__webglDepthbuffer = [];
            for (let tt = 0; tt < 6; tt++)
                if ((e.bindFramebuffer(s.FRAMEBUFFER, F.__webglFramebuffer[tt]),
                    F.__webglDepthbuffer[tt] === void 0))
                    ((F.__webglDepthbuffer[tt] = s.createRenderbuffer()),
                        Q(F.__webglDepthbuffer[tt], P, !1));
                else {
                    let ot = P.stencilBuffer
                        ? s.DEPTH_STENCIL_ATTACHMENT
                        : s.DEPTH_ATTACHMENT, wt = F.__webglDepthbuffer[tt];
                    (s.bindRenderbuffer(s.RENDERBUFFER, wt),
                        s.framebufferRenderbuffer(s.FRAMEBUFFER, ot, s.RENDERBUFFER, wt));
                }
        }
        else {
            let tt = P.texture.mipmaps;
            if ((tt && tt.length > 0
                ? e.bindFramebuffer(s.FRAMEBUFFER, F.__webglFramebuffer[0])
                : e.bindFramebuffer(s.FRAMEBUFFER, F.__webglFramebuffer),
                F.__webglDepthbuffer === void 0))
                ((F.__webglDepthbuffer = s.createRenderbuffer()),
                    Q(F.__webglDepthbuffer, P, !1));
            else {
                let ot = P.stencilBuffer
                    ? s.DEPTH_STENCIL_ATTACHMENT
                    : s.DEPTH_ATTACHMENT, wt = F.__webglDepthbuffer;
                (s.bindRenderbuffer(s.RENDERBUFFER, wt),
                    s.framebufferRenderbuffer(s.FRAMEBUFFER, ot, s.RENDERBUFFER, wt));
            }
        }
        e.bindFramebuffer(s.FRAMEBUFFER, null);
    }
    function et(P, F, X) {
        let tt = i.get(P);
        (F !== void 0 &&
            $(tt.__webglFramebuffer, P, P.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0),
            X !== void 0 && lt(P));
    }
    function B(P) {
        let F = P.texture, X = i.get(P), tt = i.get(F);
        P.addEventListener("dispose", M);
        let ot = P.textures, wt = P.isWebGLCubeRenderTarget === !0, Bt = ot.length > 1;
        if ((Bt ||
            (tt.__webglTexture === void 0 &&
                (tt.__webglTexture = s.createTexture()),
                (tt.__version = F.version),
                o.memory.textures++),
            wt)) {
            X.__webglFramebuffer = [];
            for (let kt = 0; kt < 6; kt++)
                if (F.mipmaps && F.mipmaps.length > 0) {
                    X.__webglFramebuffer[kt] = [];
                    for (let Nt = 0; Nt < F.mipmaps.length; Nt++)
                        X.__webglFramebuffer[kt][Nt] = s.createFramebuffer();
                }
                else
                    X.__webglFramebuffer[kt] = s.createFramebuffer();
        }
        else {
            if (F.mipmaps && F.mipmaps.length > 0) {
                X.__webglFramebuffer = [];
                for (let kt = 0; kt < F.mipmaps.length; kt++)
                    X.__webglFramebuffer[kt] = s.createFramebuffer();
            }
            else
                X.__webglFramebuffer = s.createFramebuffer();
            if (Bt)
                for (let kt = 0, Nt = ot.length; kt < Nt; kt++) {
                    let mt = i.get(ot[kt]);
                    mt.__webglTexture === void 0 &&
                        ((mt.__webglTexture = s.createTexture()), o.memory.textures++);
                }
            if (P.samples > 0 && ft(P) === !1) {
                ((X.__webglMultisampledFramebuffer = s.createFramebuffer()),
                    (X.__webglColorRenderbuffer = []),
                    e.bindFramebuffer(s.FRAMEBUFFER, X.__webglMultisampledFramebuffer));
                for (let kt = 0; kt < ot.length; kt++) {
                    let Nt = ot[kt];
                    ((X.__webglColorRenderbuffer[kt] = s.createRenderbuffer()),
                        s.bindRenderbuffer(s.RENDERBUFFER, X.__webglColorRenderbuffer[kt]));
                    let mt = r.convert(Nt.format, Nt.colorSpace), Mt = r.convert(Nt.type), gt = b(Nt.internalFormat, mt, Mt, Nt.colorSpace, P.isXRRenderTarget === !0), Yt = dt(P);
                    (s.renderbufferStorageMultisample(s.RENDERBUFFER, Yt, gt, P.width, P.height),
                        s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + kt, s.RENDERBUFFER, X.__webglColorRenderbuffer[kt]));
                }
                (s.bindRenderbuffer(s.RENDERBUFFER, null),
                    P.depthBuffer &&
                        ((X.__webglDepthRenderbuffer = s.createRenderbuffer()),
                            Q(X.__webglDepthRenderbuffer, P, !0)),
                    e.bindFramebuffer(s.FRAMEBUFFER, null));
            }
        }
        if (wt) {
            (e.bindTexture(s.TEXTURE_CUBE_MAP, tt.__webglTexture),
                q(s.TEXTURE_CUBE_MAP, F));
            for (let kt = 0; kt < 6; kt++)
                if (F.mipmaps && F.mipmaps.length > 0)
                    for (let Nt = 0; Nt < F.mipmaps.length; Nt++)
                        $(X.__webglFramebuffer[kt][Nt], P, F, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + kt, Nt);
                else
                    $(X.__webglFramebuffer[kt], P, F, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + kt, 0);
            (d(F) && v(s.TEXTURE_CUBE_MAP), e.unbindTexture());
        }
        else if (Bt) {
            for (let kt = 0, Nt = ot.length; kt < Nt; kt++) {
                let mt = ot[kt], Mt = i.get(mt), gt = s.TEXTURE_2D;
                ((P.isWebGL3DRenderTarget || P.isWebGLArrayRenderTarget) &&
                    (gt = P.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY),
                    e.bindTexture(gt, Mt.__webglTexture),
                    q(gt, mt),
                    $(X.__webglFramebuffer, P, mt, s.COLOR_ATTACHMENT0 + kt, gt, 0),
                    d(mt) && v(gt));
            }
            e.unbindTexture();
        }
        else {
            let kt = s.TEXTURE_2D;
            if (((P.isWebGL3DRenderTarget || P.isWebGLArrayRenderTarget) &&
                (kt = P.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY),
                e.bindTexture(kt, tt.__webglTexture),
                q(kt, F),
                F.mipmaps && F.mipmaps.length > 0))
                for (let Nt = 0; Nt < F.mipmaps.length; Nt++)
                    $(X.__webglFramebuffer[Nt], P, F, s.COLOR_ATTACHMENT0, kt, Nt);
            else
                $(X.__webglFramebuffer, P, F, s.COLOR_ATTACHMENT0, kt, 0);
            (d(F) && v(kt), e.unbindTexture());
        }
        P.depthBuffer && lt(P);
    }
    function xt(P) {
        let F = P.textures;
        for (let X = 0, tt = F.length; X < tt; X++) {
            let ot = F[X];
            if (d(ot)) {
                let wt = x(P), Bt = i.get(ot).__webglTexture;
                (e.bindTexture(wt, Bt), v(wt), e.unbindTexture());
            }
        }
    }
    let yt = [], it = [];
    function at(P) {
        if (P.samples > 0) {
            if (ft(P) === !1) {
                let F = P.textures, X = P.width, tt = P.height, ot = s.COLOR_BUFFER_BIT, wt = P.stencilBuffer
                    ? s.DEPTH_STENCIL_ATTACHMENT
                    : s.DEPTH_ATTACHMENT, Bt = i.get(P), kt = F.length > 1;
                if (kt)
                    for (let mt = 0; mt < F.length; mt++)
                        (e.bindFramebuffer(s.FRAMEBUFFER, Bt.__webglMultisampledFramebuffer),
                            s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + mt, s.RENDERBUFFER, null),
                            e.bindFramebuffer(s.FRAMEBUFFER, Bt.__webglFramebuffer),
                            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + mt, s.TEXTURE_2D, null, 0));
                e.bindFramebuffer(s.READ_FRAMEBUFFER, Bt.__webglMultisampledFramebuffer);
                let Nt = P.texture.mipmaps;
                Nt && Nt.length > 0
                    ? e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Bt.__webglFramebuffer[0])
                    : e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Bt.__webglFramebuffer);
                for (let mt = 0; mt < F.length; mt++) {
                    if ((P.resolveDepthBuffer &&
                        (P.depthBuffer && (ot |= s.DEPTH_BUFFER_BIT),
                            P.stencilBuffer &&
                                P.resolveStencilBuffer &&
                                (ot |= s.STENCIL_BUFFER_BIT)),
                        kt)) {
                        s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, Bt.__webglColorRenderbuffer[mt]);
                        let Mt = i.get(F[mt]).__webglTexture;
                        s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, Mt, 0);
                    }
                    (s.blitFramebuffer(0, 0, X, tt, 0, 0, X, tt, ot, s.NEAREST),
                        l === !0 &&
                            ((yt.length = 0),
                                (it.length = 0),
                                yt.push(s.COLOR_ATTACHMENT0 + mt),
                                P.depthBuffer &&
                                    P.resolveDepthBuffer === !1 &&
                                    (yt.push(wt),
                                        it.push(wt),
                                        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, it)),
                                s.invalidateFramebuffer(s.READ_FRAMEBUFFER, yt)));
                }
                if ((e.bindFramebuffer(s.READ_FRAMEBUFFER, null),
                    e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null),
                    kt))
                    for (let mt = 0; mt < F.length; mt++) {
                        (e.bindFramebuffer(s.FRAMEBUFFER, Bt.__webglMultisampledFramebuffer),
                            s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + mt, s.RENDERBUFFER, Bt.__webglColorRenderbuffer[mt]));
                        let Mt = i.get(F[mt]).__webglTexture;
                        (e.bindFramebuffer(s.FRAMEBUFFER, Bt.__webglFramebuffer),
                            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + mt, s.TEXTURE_2D, Mt, 0));
                    }
                e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Bt.__webglMultisampledFramebuffer);
            }
            else if (P.depthBuffer && P.resolveDepthBuffer === !1 && l) {
                let F = P.stencilBuffer
                    ? s.DEPTH_STENCIL_ATTACHMENT
                    : s.DEPTH_ATTACHMENT;
                s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [F]);
            }
        }
    }
    function dt(P) {
        return Math.min(n.maxSamples, P.samples);
    }
    function ft(P) {
        let F = i.get(P);
        return (P.samples > 0 &&
            t.has("WEBGL_multisampled_render_to_texture") === !0 &&
            F.__useRenderToTexture !== !1);
    }
    function Vt(P) {
        let F = o.render.frame;
        c.get(P) !== F && (c.set(P, F), P.update());
    }
    function It(P, F) {
        let X = P.colorSpace, tt = P.format, ot = P.type;
        return (P.isCompressedTexture === !0 ||
            P.isVideoTexture === !0 ||
            (X !== __ctx.Cn &&
                X !== __ctx.gs &&
                (__ctx.hi.getTransfer(X) === ki
                    ? (tt !== __ctx.Ni || ot !== __ctx.Sn) &&
                        console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")
                    : console.error("THREE.WebGLTextures: Unsupported texture color space:", X))),
            F);
    }
    function G(P) {
        return (typeof HTMLImageElement < "u" && P instanceof HTMLImageElement
            ? ((h.width = P.naturalWidth || P.width),
                (h.height = P.naturalHeight || P.height))
            : typeof VideoFrame < "u" && P instanceof VideoFrame
                ? ((h.width = P.displayWidth), (h.height = P.displayHeight))
                : ((h.width = P.width), (h.height = P.height)),
            h);
    }
    ((this.allocateTextureUnit = D),
        (this.resetTextureUnits = z),
        (this.setTexture2D = I),
        (this.setTexture2DArray = C),
        (this.setTexture3D = A),
        (this.setTextureCube = L),
        (this.rebindTextures = et),
        (this.setupRenderTarget = B),
        (this.updateRenderTargetMipmap = xt),
        (this.updateMultisampleRenderTarget = at),
        (this.setupDepthRenderbuffer = lt),
        (this.setupFrameBufferTexture = $),
        (this.useMultisampledRTT = ft));
}
function e_(s, t) {
    function e(i, n = __ctx.gs) {
        let r, o = __ctx.hi.getTransfer(n);
        if (i === __ctx.Sn)
            return s.UNSIGNED_BYTE;
        if (i === Ef)
            return s.UNSIGNED_SHORT_4_4_4_4;
        if (i === Tf)
            return s.UNSIGNED_SHORT_5_5_5_1;
        if (i === Up)
            return s.UNSIGNED_INT_5_9_9_9_REV;
        if (i === Bp)
            return s.UNSIGNED_INT_10F_11F_11F_REV;
        if (i === Np)
            return s.BYTE;
        if (i === Op)
            return s.SHORT;
        if (i === sl)
            return s.UNSIGNED_SHORT;
        if (i === _f)
            return s.INT;
        if (i === __ctx.hr)
            return s.UNSIGNED_INT;
        if (i === __ctx._n)
            return s.FLOAT;
        if (i === __ctx.Bn)
            return s.HALF_FLOAT;
        if (i === Hp)
            return s.ALPHA;
        if (i === Vp)
            return s.RGB;
        if (i === __ctx.Ni)
            return s.RGBA;
        if (i === Wa)
            return s.DEPTH_COMPONENT;
        if (i === ol)
            return s.DEPTH_STENCIL;
        if (i === __ctx.Mo)
            return s.RED;
        if (i === Af)
            return s.RED_INTEGER;
        if (i === __ctx.zc)
            return s.RG;
        if (i === Rf)
            return s.RG_INTEGER;
        if (i === kf)
            return s.RGBA_INTEGER;
        if (i === Fc || i === Pc || i === Dc || i === Nc)
            if (o === ki)
                if (((r = t.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
                    if (i === Fc)
                        return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
                    if (i === Pc)
                        return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
                    if (i === Dc)
                        return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
                    if (i === Nc)
                        return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
                }
                else
                    return null;
            else if (((r = t.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
                if (i === Fc)
                    return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
                if (i === Pc)
                    return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
                if (i === Dc)
                    return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
                if (i === Nc)
                    return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
            }
            else
                return null;
        if (i === Cf || i === If || i === Lf || i === zf)
            if (((r = t.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
                if (i === Cf)
                    return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
                if (i === If)
                    return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
                if (i === Lf)
                    return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
                if (i === zf)
                    return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
            }
            else
                return null;
        if (i === Ff || i === Pf || i === Df)
            if (((r = t.get("WEBGL_compressed_texture_etc")), r !== null)) {
                if (i === Ff || i === Pf)
                    return o === ki ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
                if (i === Df)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC
                        : r.COMPRESSED_RGBA8_ETC2_EAC;
            }
            else
                return null;
        if (i === Nf ||
            i === Of ||
            i === Uf ||
            i === Bf ||
            i === Hf ||
            i === Vf ||
            i === Wf ||
            i === qf ||
            i === Gf ||
            i === Xf ||
            i === jf ||
            i === Yf ||
            i === Kf ||
            i === Zf)
            if (((r = t.get("WEBGL_compressed_texture_astc")), r !== null)) {
                if (i === Nf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR
                        : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
                if (i === Of)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR
                        : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
                if (i === Uf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR
                        : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
                if (i === Bf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR
                        : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
                if (i === Hf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR
                        : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
                if (i === Vf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR
                        : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
                if (i === Wf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR
                        : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
                if (i === qf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR
                        : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
                if (i === Gf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
                        : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
                if (i === Xf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
                        : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
                if (i === jf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
                        : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
                if (i === Yf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
                        : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
                if (i === Kf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
                        : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
                if (i === Zf)
                    return o === ki
                        ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
                        : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
            }
            else
                return null;
        if (i === Jf || i === Qf || i === $f)
            if (((r = t.get("EXT_texture_compression_bptc")), r !== null)) {
                if (i === Jf)
                    return o === ki
                        ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
                        : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
                if (i === Qf)
                    return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
                if (i === $f)
                    return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
            }
            else
                return null;
        if (i === tu || i === eu || i === iu || i === nu)
            if (((r = t.get("EXT_texture_compression_rgtc")), r !== null)) {
                if (i === tu)
                    return r.COMPRESSED_RED_RGTC1_EXT;
                if (i === eu)
                    return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
                if (i === iu)
                    return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
                if (i === nu)
                    return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
            }
            else
                return null;
        return i === rl ? s.UNSIGNED_INT_24_8 : s[i] !== void 0 ? s[i] : null;
    }
    return { convert: e };
}
var i_ = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, n_ = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, h0 = class {
    constructor() {
        ((this.texture = null),
            (this.mesh = null),
            (this.depthNear = 0),
            (this.depthFar = 0));
    }
    init(t, e) {
        if (this.texture === null) {
            let i = new wc(t.texture);
            ((t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) &&
                ((this.depthNear = t.depthNear), (this.depthFar = t.depthFar)),
                (this.texture = i));
        }
    }
    getMesh(t) {
        if (this.texture !== null && this.mesh === null) {
            let e = t.cameras[0].viewport, i = new __ctx.Xi({
                vertexShader: i_,
                fragmentShader: n_,
                uniforms: {
                    depthColor: { value: this.texture },
                    depthWidth: { value: e.z },
                    depthHeight: { value: e.w },
                },
            });
            this.mesh = new __ctx.Xe(new __ctx.Gs(20, 20), i);
        }
        return this.mesh;
    }
    reset() {
        ((this.texture = null), (this.mesh = null));
    }
    getDepthTexture() {
        return this.texture;
    }
}, f0 = class extends Br {
    constructor(t, e) {
        super();
        let i = this, n = null, r = 1, o = null, a = "local-floor", l = 1, h = null, c = null, f = null, u = null, p = null, g = null, m = typeof XRWebGLBinding < "u", d = new h0(), v = {}, x = e.getContextAttributes(), b = null, y = null, w = [], S = [], M = new __ctx.je(), _ = null, T = new __ctx.hn();
        T.viewport = new __ctx.We();
        let E = new __ctx.hn();
        E.viewport = new __ctx.We();
        let k = [T, E], z = new ff(), D = null, R = null;
        ((this.cameraAutoUpdate = !0),
            (this.enabled = !1),
            (this.isPresenting = !1),
            (this.getController = function (j) {
                let Z = w[j];
                return (Z === void 0 && ((Z = new Za()), (w[j] = Z)),
                    Z.getTargetRaySpace());
            }),
            (this.getControllerGrip = function (j) {
                let Z = w[j];
                return (Z === void 0 && ((Z = new Za()), (w[j] = Z)),
                    Z.getGripSpace());
            }),
            (this.getHand = function (j) {
                let Z = w[j];
                return (Z === void 0 && ((Z = new Za()), (w[j] = Z)),
                    Z.getHandSpace());
            }));
        function I(j) {
            let Z = S.indexOf(j.inputSource);
            if (Z === -1)
                return;
            let $ = w[Z];
            $ !== void 0 &&
                ($.update(j.inputSource, j.frame, h || o),
                    $.dispatchEvent({ type: j.type, data: j.inputSource }));
        }
        function C() {
            (n.removeEventListener("select", I),
                n.removeEventListener("selectstart", I),
                n.removeEventListener("selectend", I),
                n.removeEventListener("squeeze", I),
                n.removeEventListener("squeezestart", I),
                n.removeEventListener("squeezeend", I),
                n.removeEventListener("end", C),
                n.removeEventListener("inputsourceschange", A));
            for (let j = 0; j < w.length; j++) {
                let Z = S[j];
                Z !== null && ((S[j] = null), w[j].disconnect(Z));
            }
            ((D = null), (R = null), d.reset());
            for (let j in v)
                delete v[j];
            (t.setRenderTarget(b),
                (p = null),
                (u = null),
                (f = null),
                (n = null),
                (y = null),
                Y.stop(),
                (i.isPresenting = !1),
                t.setPixelRatio(_),
                t.setSize(M.width, M.height, !1),
                i.dispatchEvent({ type: "sessionend" }));
        }
        ((this.setFramebufferScaleFactor = function (j) {
            ((r = j),
                i.isPresenting === !0 &&
                    console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting."));
        }),
            (this.setReferenceSpaceType = function (j) {
                ((a = j),
                    i.isPresenting === !0 &&
                        console.warn("THREE.WebXRManager: Cannot change reference space type while presenting."));
            }),
            (this.getReferenceSpace = function () {
                return h || o;
            }),
            (this.setReferenceSpace = function (j) {
                h = j;
            }),
            (this.getBaseLayer = function () {
                return u !== null ? u : p;
            }),
            (this.getBinding = function () {
                return (f === null && m && (f = new XRWebGLBinding(n, e)), f);
            }),
            (this.getFrame = function () {
                return g;
            }),
            (this.getSession = function () {
                return n;
            }),
            (this.setSession = async function (j) {
                if (((n = j), n !== null)) {
                    if (((b = t.getRenderTarget()),
                        n.addEventListener("select", I),
                        n.addEventListener("selectstart", I),
                        n.addEventListener("selectend", I),
                        n.addEventListener("squeeze", I),
                        n.addEventListener("squeezestart", I),
                        n.addEventListener("squeezeend", I),
                        n.addEventListener("end", C),
                        n.addEventListener("inputsourceschange", A),
                        x.xrCompatible !== !0 && (await e.makeXRCompatible()),
                        (_ = t.getPixelRatio()),
                        t.getSize(M),
                        m && "createProjectionLayer" in XRWebGLBinding.prototype)) {
                        let $ = null, Q = null, J = null;
                        x.depth &&
                            ((J = x.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24),
                                ($ = x.stencil ? ol : Wa),
                                (Q = x.stencil ? rl : __ctx.hr));
                        let lt = {
                            colorFormat: e.RGBA8,
                            depthFormat: J,
                            scaleFactor: r,
                        };
                        ((f = this.getBinding()),
                            (u = f.createProjectionLayer(lt)),
                            n.updateRenderState({ layers: [u] }),
                            t.setPixelRatio(1),
                            t.setSize(u.textureWidth, u.textureHeight, !1),
                            (y = new __ctx.is(u.textureWidth, u.textureHeight, {
                                format: __ctx.Ni,
                                type: __ctx.Sn,
                                depthTexture: new __ctx.ia(u.textureWidth, u.textureHeight, Q, void 0, void 0, void 0, void 0, void 0, void 0, $),
                                stencilBuffer: x.stencil,
                                colorSpace: t.outputColorSpace,
                                samples: x.antialias ? 4 : 0,
                                resolveDepthBuffer: u.ignoreDepthValues === !1,
                                resolveStencilBuffer: u.ignoreDepthValues === !1,
                            })));
                    }
                    else {
                        let $ = {
                            antialias: x.antialias,
                            alpha: !0,
                            depth: x.depth,
                            stencil: x.stencil,
                            framebufferScaleFactor: r,
                        };
                        ((p = new XRWebGLLayer(n, e, $)),
                            n.updateRenderState({ baseLayer: p }),
                            t.setPixelRatio(1),
                            t.setSize(p.framebufferWidth, p.framebufferHeight, !1),
                            (y = new __ctx.is(p.framebufferWidth, p.framebufferHeight, {
                                format: __ctx.Ni,
                                type: __ctx.Sn,
                                colorSpace: t.outputColorSpace,
                                stencilBuffer: x.stencil,
                                resolveDepthBuffer: p.ignoreDepthValues === !1,
                                resolveStencilBuffer: p.ignoreDepthValues === !1,
                            })));
                    }
                    ((y.isXRRenderTarget = !0),
                        this.setFoveation(l),
                        (h = null),
                        (o = await n.requestReferenceSpace(a)),
                        Y.setContext(n),
                        Y.start(),
                        (i.isPresenting = !0),
                        i.dispatchEvent({ type: "sessionstart" }));
                }
            }),
            (this.getEnvironmentBlendMode = function () {
                if (n !== null)
                    return n.environmentBlendMode;
            }),
            (this.getDepthTexture = function () {
                return d.getDepthTexture();
            }));
        function A(j) {
            for (let Z = 0; Z < j.removed.length; Z++) {
                let $ = j.removed[Z], Q = S.indexOf($);
                Q >= 0 && ((S[Q] = null), w[Q].disconnect($));
            }
            for (let Z = 0; Z < j.added.length; Z++) {
                let $ = j.added[Z], Q = S.indexOf($);
                if (Q === -1) {
                    for (let lt = 0; lt < w.length; lt++)
                        if (lt >= S.length) {
                            (S.push($), (Q = lt));
                            break;
                        }
                        else if (S[lt] === null) {
                            ((S[lt] = $), (Q = lt));
                            break;
                        }
                    if (Q === -1)
                        break;
                }
                let J = w[Q];
                J && J.connect($);
            }
        }
        let L = new __ctx._t(), O = new __ctx._t();
        function N(j, Z, $) {
            (L.setFromMatrixPosition(Z.matrixWorld),
                O.setFromMatrixPosition($.matrixWorld));
            let Q = L.distanceTo(O), J = Z.projectionMatrix.elements, lt = $.projectionMatrix.elements, et = J[14] / (J[10] - 1), B = J[14] / (J[10] + 1), xt = (J[9] + 1) / J[5], yt = (J[9] - 1) / J[5], it = (J[8] - 1) / J[0], at = (lt[8] + 1) / lt[0], dt = et * it, ft = et * at, Vt = Q / (-it + at), It = Vt * -it;
            if ((Z.matrixWorld.decompose(j.position, j.quaternion, j.scale),
                j.translateX(It),
                j.translateZ(Vt),
                j.matrixWorld.compose(j.position, j.quaternion, j.scale),
                j.matrixWorldInverse.copy(j.matrixWorld).invert(),
                J[10] === -1))
                (j.projectionMatrix.copy(Z.projectionMatrix),
                    j.projectionMatrixInverse.copy(Z.projectionMatrixInverse));
            else {
                let G = et + Vt, P = B + Vt, F = dt - It, X = ft + (Q - It), tt = ((xt * B) / P) * G, ot = ((yt * B) / P) * G;
                (j.projectionMatrix.makePerspective(F, X, tt, ot, G, P),
                    j.projectionMatrixInverse.copy(j.projectionMatrix).invert());
            }
        }
        function H(j, Z) {
            (Z === null
                ? j.matrixWorld.copy(j.matrix)
                : j.matrixWorld.multiplyMatrices(Z.matrixWorld, j.matrix),
                j.matrixWorldInverse.copy(j.matrixWorld).invert());
        }
        this.updateCamera = function (j) {
            if (n === null)
                return;
            let Z = j.near, $ = j.far;
            (d.texture !== null &&
                (d.depthNear > 0 && (Z = d.depthNear),
                    d.depthFar > 0 && ($ = d.depthFar)),
                (z.near = E.near = T.near = Z),
                (z.far = E.far = T.far = $),
                (D !== z.near || R !== z.far) &&
                    (n.updateRenderState({ depthNear: z.near, depthFar: z.far }),
                        (D = z.near),
                        (R = z.far)),
                (z.layers.mask = j.layers.mask | 6),
                (T.layers.mask = z.layers.mask & 3),
                (E.layers.mask = z.layers.mask & 5));
            let Q = j.parent, J = z.cameras;
            H(z, Q);
            for (let lt = 0; lt < J.length; lt++)
                H(J[lt], Q);
            (J.length === 2
                ? N(z, T, E)
                : z.projectionMatrix.copy(T.projectionMatrix),
                q(j, z, Q));
        };
        function q(j, Z, $) {
            ($ === null
                ? j.matrix.copy(Z.matrixWorld)
                : (j.matrix.copy($.matrixWorld),
                    j.matrix.invert(),
                    j.matrix.multiply(Z.matrixWorld)),
                j.matrix.decompose(j.position, j.quaternion, j.scale),
                j.updateMatrixWorld(!0),
                j.projectionMatrix.copy(Z.projectionMatrix),
                j.projectionMatrixInverse.copy(Z.projectionMatrixInverse),
                j.isPerspectiveCamera &&
                    ((j.fov = Zo * 2 * Math.atan(1 / j.projectionMatrix.elements[5])),
                        (j.zoom = 1)));
        }
        ((this.getCamera = function () {
            return z;
        }),
            (this.getFoveation = function () {
                if (!(u === null && p === null))
                    return l;
            }),
            (this.setFoveation = function (j) {
                ((l = j),
                    u !== null && (u.fixedFoveation = j),
                    p !== null &&
                        p.fixedFoveation !== void 0 &&
                        (p.fixedFoveation = j));
            }),
            (this.hasDepthSensing = function () {
                return d.texture !== null;
            }),
            (this.getDepthSensingMesh = function () {
                return d.getMesh(z);
            }),
            (this.getCameraTexture = function (j) {
                return v[j];
            }));
        let K = null;
        function W(j, Z) {
            if (((c = Z.getViewerPose(h || o)), (g = Z), c !== null)) {
                let $ = c.views;
                p !== null &&
                    (t.setRenderTargetFramebuffer(y, p.framebuffer),
                        t.setRenderTarget(y));
                let Q = !1;
                $.length !== z.cameras.length && ((z.cameras.length = 0), (Q = !0));
                for (let B = 0; B < $.length; B++) {
                    let xt = $[B], yt = null;
                    if (p !== null)
                        yt = p.getViewport(xt);
                    else {
                        let at = f.getViewSubImage(u, xt);
                        ((yt = at.viewport),
                            B === 0 &&
                                (t.setRenderTargetTextures(y, at.colorTexture, at.depthStencilTexture),
                                    t.setRenderTarget(y)));
                    }
                    let it = k[B];
                    (it === void 0 &&
                        ((it = new __ctx.hn()),
                            it.layers.enable(B),
                            (it.viewport = new __ctx.We()),
                            (k[B] = it)),
                        it.matrix.fromArray(xt.transform.matrix),
                        it.matrix.decompose(it.position, it.quaternion, it.scale),
                        it.projectionMatrix.fromArray(xt.projectionMatrix),
                        it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),
                        it.viewport.set(yt.x, yt.y, yt.width, yt.height),
                        B === 0 &&
                            (z.matrix.copy(it.matrix),
                                z.matrix.decompose(z.position, z.quaternion, z.scale)),
                        Q === !0 && z.cameras.push(it));
                }
                let J = n.enabledFeatures;
                if (J &&
                    J.includes("depth-sensing") &&
                    n.depthUsage == "gpu-optimized" &&
                    m) {
                    f = i.getBinding();
                    let B = f.getDepthInformation($[0]);
                    B && B.isValid && B.texture && d.init(B, n.renderState);
                }
                if (J && J.includes("camera-access") && m) {
                    (t.state.unbindTexture(), (f = i.getBinding()));
                    for (let B = 0; B < $.length; B++) {
                        let xt = $[B].camera;
                        if (xt) {
                            let yt = v[xt];
                            yt || ((yt = new wc()), (v[xt] = yt));
                            let it = f.getCameraImage(xt);
                            yt.sourceTexture = it;
                        }
                    }
                }
            }
            for (let $ = 0; $ < w.length; $++) {
                let Q = S[$], J = w[$];
                Q !== null && J !== void 0 && J.update(Q, Z, h || o);
            }
            (K && K(j, Z),
                Z.detectedPlanes &&
                    i.dispatchEvent({ type: "planesdetected", data: Z }),
                (g = null));
        }
        let Y = new vv();
        (Y.setAnimationLoop(W),
            (this.setAnimationLoop = function (j) {
                K = j;
            }),
            (this.dispose = function () { }));
    }
}, ca = new __ctx.In(), s_ = new __ctx.Pe();
function r_(s, t) {
    function e(d, v) {
        (d.matrixAutoUpdate === !0 && d.updateMatrix(), v.value.copy(d.matrix));
    }
    function i(d, v) {
        (v.color.getRGB(d.fogColor.value, Yp(s)),
            v.isFog
                ? ((d.fogNear.value = v.near), (d.fogFar.value = v.far))
                : v.isFogExp2 && (d.fogDensity.value = v.density));
    }
    function n(d, v, x, b, y) {
        v.isMeshBasicMaterial || v.isMeshLambertMaterial
            ? r(d, v)
            : v.isMeshToonMaterial
                ? (r(d, v), f(d, v))
                : v.isMeshPhongMaterial
                    ? (r(d, v), c(d, v))
                    : v.isMeshStandardMaterial
                        ? (r(d, v), u(d, v), v.isMeshPhysicalMaterial && p(d, v, y))
                        : v.isMeshMatcapMaterial
                            ? (r(d, v), g(d, v))
                            : v.isMeshDepthMaterial
                                ? r(d, v)
                                : v.isMeshDistanceMaterial
                                    ? (r(d, v), m(d, v))
                                    : v.isMeshNormalMaterial
                                        ? r(d, v)
                                        : v.isLineBasicMaterial
                                            ? (o(d, v), v.isLineDashedMaterial && a(d, v))
                                            : v.isPointsMaterial
                                                ? l(d, v, x, b)
                                                : v.isSpriteMaterial
                                                    ? h(d, v)
                                                    : v.isShadowMaterial
                                                        ? (d.color.value.copy(v.color),
                                                            (d.opacity.value = v.opacity))
                                                        : v.isShaderMaterial &&
                                                            (v.uniformsNeedUpdate = !1);
    }
    function r(d, v) {
        ((d.opacity.value = v.opacity),
            v.color && d.diffuse.value.copy(v.color),
            v.emissive &&
                d.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),
            v.map && ((d.map.value = v.map), e(v.map, d.mapTransform)),
            v.alphaMap &&
                ((d.alphaMap.value = v.alphaMap), e(v.alphaMap, d.alphaMapTransform)),
            v.bumpMap &&
                ((d.bumpMap.value = v.bumpMap),
                    e(v.bumpMap, d.bumpMapTransform),
                    (d.bumpScale.value = v.bumpScale),
                    v.side === __ctx.nn && (d.bumpScale.value *= -1)),
            v.normalMap &&
                ((d.normalMap.value = v.normalMap),
                    e(v.normalMap, d.normalMapTransform),
                    d.normalScale.value.copy(v.normalScale),
                    v.side === __ctx.nn && d.normalScale.value.negate()),
            v.displacementMap &&
                ((d.displacementMap.value = v.displacementMap),
                    e(v.displacementMap, d.displacementMapTransform),
                    (d.displacementScale.value = v.displacementScale),
                    (d.displacementBias.value = v.displacementBias)),
            v.emissiveMap &&
                ((d.emissiveMap.value = v.emissiveMap),
                    e(v.emissiveMap, d.emissiveMapTransform)),
            v.specularMap &&
                ((d.specularMap.value = v.specularMap),
                    e(v.specularMap, d.specularMapTransform)),
            v.alphaTest > 0 && (d.alphaTest.value = v.alphaTest));
        let x = t.get(v), b = x.envMap, y = x.envMapRotation;
        (b &&
            ((d.envMap.value = b),
                ca.copy(y),
                (ca.x *= -1),
                (ca.y *= -1),
                (ca.z *= -1),
                b.isCubeTexture &&
                    b.isRenderTargetTexture === !1 &&
                    ((ca.y *= -1), (ca.z *= -1)),
                d.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(ca)),
                (d.flipEnvMap.value =
                    b.isCubeTexture && b.isRenderTargetTexture === !1 ? -1 : 1),
                (d.reflectivity.value = v.reflectivity),
                (d.ior.value = v.ior),
                (d.refractionRatio.value = v.refractionRatio)),
            v.lightMap &&
                ((d.lightMap.value = v.lightMap),
                    (d.lightMapIntensity.value = v.lightMapIntensity),
                    e(v.lightMap, d.lightMapTransform)),
            v.aoMap &&
                ((d.aoMap.value = v.aoMap),
                    (d.aoMapIntensity.value = v.aoMapIntensity),
                    e(v.aoMap, d.aoMapTransform)));
    }
    function o(d, v) {
        (d.diffuse.value.copy(v.color),
            (d.opacity.value = v.opacity),
            v.map && ((d.map.value = v.map), e(v.map, d.mapTransform)));
    }
    function a(d, v) {
        ((d.dashSize.value = v.dashSize),
            (d.totalSize.value = v.dashSize + v.gapSize),
            (d.scale.value = v.scale));
    }
    function l(d, v, x, b) {
        (d.diffuse.value.copy(v.color),
            (d.opacity.value = v.opacity),
            (d.size.value = v.size * x),
            (d.scale.value = b * 0.5),
            v.map && ((d.map.value = v.map), e(v.map, d.uvTransform)),
            v.alphaMap &&
                ((d.alphaMap.value = v.alphaMap), e(v.alphaMap, d.alphaMapTransform)),
            v.alphaTest > 0 && (d.alphaTest.value = v.alphaTest));
    }
    function h(d, v) {
        (d.diffuse.value.copy(v.color),
            (d.opacity.value = v.opacity),
            (d.rotation.value = v.rotation),
            v.map && ((d.map.value = v.map), e(v.map, d.mapTransform)),
            v.alphaMap &&
                ((d.alphaMap.value = v.alphaMap), e(v.alphaMap, d.alphaMapTransform)),
            v.alphaTest > 0 && (d.alphaTest.value = v.alphaTest));
    }
    function c(d, v) {
        (d.specular.value.copy(v.specular),
            (d.shininess.value = Math.max(v.shininess, 1e-4)));
    }
    function f(d, v) {
        v.gradientMap && (d.gradientMap.value = v.gradientMap);
    }
    function u(d, v) {
        ((d.metalness.value = v.metalness),
            v.metalnessMap &&
                ((d.metalnessMap.value = v.metalnessMap),
                    e(v.metalnessMap, d.metalnessMapTransform)),
            (d.roughness.value = v.roughness),
            v.roughnessMap &&
                ((d.roughnessMap.value = v.roughnessMap),
                    e(v.roughnessMap, d.roughnessMapTransform)),
            v.envMap && (d.envMapIntensity.value = v.envMapIntensity));
    }
    function p(d, v, x) {
        ((d.ior.value = v.ior),
            v.sheen > 0 &&
                (d.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),
                    (d.sheenRoughness.value = v.sheenRoughness),
                    v.sheenColorMap &&
                        ((d.sheenColorMap.value = v.sheenColorMap),
                            e(v.sheenColorMap, d.sheenColorMapTransform)),
                    v.sheenRoughnessMap &&
                        ((d.sheenRoughnessMap.value = v.sheenRoughnessMap),
                            e(v.sheenRoughnessMap, d.sheenRoughnessMapTransform))),
            v.clearcoat > 0 &&
                ((d.clearcoat.value = v.clearcoat),
                    (d.clearcoatRoughness.value = v.clearcoatRoughness),
                    v.clearcoatMap &&
                        ((d.clearcoatMap.value = v.clearcoatMap),
                            e(v.clearcoatMap, d.clearcoatMapTransform)),
                    v.clearcoatRoughnessMap &&
                        ((d.clearcoatRoughnessMap.value = v.clearcoatRoughnessMap),
                            e(v.clearcoatRoughnessMap, d.clearcoatRoughnessMapTransform)),
                    v.clearcoatNormalMap &&
                        ((d.clearcoatNormalMap.value = v.clearcoatNormalMap),
                            e(v.clearcoatNormalMap, d.clearcoatNormalMapTransform),
                            d.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),
                            v.side === __ctx.nn && d.clearcoatNormalScale.value.negate())),
            v.dispersion > 0 && (d.dispersion.value = v.dispersion),
            v.iridescence > 0 &&
                ((d.iridescence.value = v.iridescence),
                    (d.iridescenceIOR.value = v.iridescenceIOR),
                    (d.iridescenceThicknessMinimum.value =
                        v.iridescenceThicknessRange[0]),
                    (d.iridescenceThicknessMaximum.value =
                        v.iridescenceThicknessRange[1]),
                    v.iridescenceMap &&
                        ((d.iridescenceMap.value = v.iridescenceMap),
                            e(v.iridescenceMap, d.iridescenceMapTransform)),
                    v.iridescenceThicknessMap &&
                        ((d.iridescenceThicknessMap.value = v.iridescenceThicknessMap),
                            e(v.iridescenceThicknessMap, d.iridescenceThicknessMapTransform))),
            v.transmission > 0 &&
                ((d.transmission.value = v.transmission),
                    (d.transmissionSamplerMap.value = x.texture),
                    d.transmissionSamplerSize.value.set(x.width, x.height),
                    v.transmissionMap &&
                        ((d.transmissionMap.value = v.transmissionMap),
                            e(v.transmissionMap, d.transmissionMapTransform)),
                    (d.thickness.value = v.thickness),
                    v.thicknessMap &&
                        ((d.thicknessMap.value = v.thicknessMap),
                            e(v.thicknessMap, d.thicknessMapTransform)),
                    (d.attenuationDistance.value = v.attenuationDistance),
                    d.attenuationColor.value.copy(v.attenuationColor)),
            v.anisotropy > 0 &&
                (d.anisotropyVector.value.set(v.anisotropy * Math.cos(v.anisotropyRotation), v.anisotropy * Math.sin(v.anisotropyRotation)),
                    v.anisotropyMap &&
                        ((d.anisotropyMap.value = v.anisotropyMap),
                            e(v.anisotropyMap, d.anisotropyMapTransform))),
            (d.specularIntensity.value = v.specularIntensity),
            d.specularColor.value.copy(v.specularColor),
            v.specularColorMap &&
                ((d.specularColorMap.value = v.specularColorMap),
                    e(v.specularColorMap, d.specularColorMapTransform)),
            v.specularIntensityMap &&
                ((d.specularIntensityMap.value = v.specularIntensityMap),
                    e(v.specularIntensityMap, d.specularIntensityMapTransform)));
    }
    function g(d, v) {
        v.matcap && (d.matcap.value = v.matcap);
    }
    function m(d, v) {
        let x = t.get(v).light;
        (d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),
            (d.nearDistance.value = x.shadow.camera.near),
            (d.farDistance.value = x.shadow.camera.far));
    }
    return { refreshFogUniforms: i, refreshMaterialUniforms: n };
}
function o_(s, t, e, i) {
    let n = {}, r = {}, o = [], a = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
    function l(x, b) {
        let y = b.program;
        i.uniformBlockBinding(x, y);
    }
    function h(x, b) {
        let y = n[x.id];
        y === void 0 &&
            (g(x), (y = c(x)), (n[x.id] = y), x.addEventListener("dispose", d));
        let w = b.program;
        i.updateUBOMapping(x, w);
        let S = t.render.frame;
        r[x.id] !== S && (u(x), (r[x.id] = S));
    }
    function c(x) {
        let b = f();
        x.__bindingPointIndex = b;
        let y = s.createBuffer(), w = x.__size, S = x.usage;
        return (s.bindBuffer(s.UNIFORM_BUFFER, y),
            s.bufferData(s.UNIFORM_BUFFER, w, S),
            s.bindBuffer(s.UNIFORM_BUFFER, null),
            s.bindBufferBase(s.UNIFORM_BUFFER, b, y),
            y);
    }
    function f() {
        for (let x = 0; x < a; x++)
            if (o.indexOf(x) === -1)
                return (o.push(x), x);
        return (console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),
            0);
    }
    function u(x) {
        let b = n[x.id], y = x.uniforms, w = x.__cache;
        s.bindBuffer(s.UNIFORM_BUFFER, b);
        for (let S = 0, M = y.length; S < M; S++) {
            let _ = Array.isArray(y[S]) ? y[S] : [y[S]];
            for (let T = 0, E = _.length; T < E; T++) {
                let k = _[T];
                if (p(k, S, T, w) === !0) {
                    let z = k.__offset, D = Array.isArray(k.value) ? k.value : [k.value], R = 0;
                    for (let I = 0; I < D.length; I++) {
                        let C = D[I], A = m(C);
                        typeof C == "number" || typeof C == "boolean"
                            ? ((k.__data[0] = C),
                                s.bufferSubData(s.UNIFORM_BUFFER, z + R, k.__data))
                            : C.isMatrix3
                                ? ((k.__data[0] = C.elements[0]),
                                    (k.__data[1] = C.elements[1]),
                                    (k.__data[2] = C.elements[2]),
                                    (k.__data[3] = 0),
                                    (k.__data[4] = C.elements[3]),
                                    (k.__data[5] = C.elements[4]),
                                    (k.__data[6] = C.elements[5]),
                                    (k.__data[7] = 0),
                                    (k.__data[8] = C.elements[6]),
                                    (k.__data[9] = C.elements[7]),
                                    (k.__data[10] = C.elements[8]),
                                    (k.__data[11] = 0))
                                : (C.toArray(k.__data, R),
                                    (R += A.storage / Float32Array.BYTES_PER_ELEMENT));
                    }
                    s.bufferSubData(s.UNIFORM_BUFFER, z, k.__data);
                }
            }
        }
        s.bindBuffer(s.UNIFORM_BUFFER, null);
    }
    function p(x, b, y, w) {
        let S = x.value, M = b + "_" + y;
        if (w[M] === void 0)
            return (typeof S == "number" || typeof S == "boolean"
                ? (w[M] = S)
                : (w[M] = S.clone()),
                !0);
        {
            let _ = w[M];
            if (typeof S == "number" || typeof S == "boolean") {
                if (_ !== S)
                    return ((w[M] = S), !0);
            }
            else if (_.equals(S) === !1)
                return (_.copy(S), !0);
        }
        return !1;
    }
    function g(x) {
        let b = x.uniforms, y = 0, w = 16;
        for (let M = 0, _ = b.length; M < _; M++) {
            let T = Array.isArray(b[M]) ? b[M] : [b[M]];
            for (let E = 0, k = T.length; E < k; E++) {
                let z = T[E], D = Array.isArray(z.value) ? z.value : [z.value];
                for (let R = 0, I = D.length; R < I; R++) {
                    let C = D[R], A = m(C), L = y % w, O = L % A.boundary, N = L + O;
                    ((y += O),
                        N !== 0 && w - N < A.storage && (y += w - N),
                        (z.__data = new Float32Array(A.storage / Float32Array.BYTES_PER_ELEMENT)),
                        (z.__offset = y),
                        (y += A.storage));
                }
            }
        }
        let S = y % w;
        return (S > 0 && (y += w - S), (x.__size = y), (x.__cache = {}), this);
    }
    function m(x) {
        let b = { boundary: 0, storage: 0 };
        return (typeof x == "number" || typeof x == "boolean"
            ? ((b.boundary = 4), (b.storage = 4))
            : x.isVector2
                ? ((b.boundary = 8), (b.storage = 8))
                : x.isVector3 || x.isColor
                    ? ((b.boundary = 16), (b.storage = 12))
                    : x.isVector4
                        ? ((b.boundary = 16), (b.storage = 16))
                        : x.isMatrix3
                            ? ((b.boundary = 48), (b.storage = 48))
                            : x.isMatrix4
                                ? ((b.boundary = 64), (b.storage = 64))
                                : x.isTexture
                                    ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.")
                                    : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", x),
            b);
    }
    function d(x) {
        let b = x.target;
        b.removeEventListener("dispose", d);
        let y = o.indexOf(b.__bindingPointIndex);
        (o.splice(y, 1), s.deleteBuffer(n[b.id]), delete n[b.id], delete r[b.id]);
    }
    function v() {
        for (let x in n)
            s.deleteBuffer(n[x]);
        ((o = []), (n = {}), (r = {}));
    }
    return { bind: l, update: h, dispose: v };
}
__ctx.lu = class {
    constructor(t = {}) {
        let { canvas: e = Wg(), context: i = null, depth: n = !0, stencil: r = !1, alpha: o = !1, antialias: a = !1, premultipliedAlpha: l = !0, preserveDrawingBuffer: h = !1, powerPreference: c = "default", failIfMajorPerformanceCaveat: f = !1, reversedDepthBuffer: u = !1, } = t;
        this.isWebGLRenderer = !0;
        let p;
        if (i !== null) {
            if (typeof WebGLRenderingContext < "u" &&
                i instanceof WebGLRenderingContext)
                throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
            p = i.getContextAttributes().alpha;
        }
        else
            p = o;
        let g = new Uint32Array(4), m = new Int32Array(4), d = null, v = null, x = [], b = [];
        ((this.domElement = e),
            (this.debug = { checkShaderErrors: !0, onShaderError: null }),
            (this.autoClear = !0),
            (this.autoClearColor = !0),
            (this.autoClearDepth = !0),
            (this.autoClearStencil = !0),
            (this.sortObjects = !0),
            (this.clippingPlanes = []),
            (this.localClippingEnabled = !1),
            (this.toneMapping = __ctx.ms),
            (this.toneMappingExposure = 1),
            (this.transmissionResolutionScale = 1));
        let y = this, w = !1;
        this._outputColorSpace = __ctx.Ri;
        let S = 0, M = 0, _ = null, T = -1, E = null, k = new __ctx.We(), z = new __ctx.We(), D = null, R = new __ctx.Ae(0), I = 0, C = e.width, A = e.height, L = 1, O = null, N = null, H = new __ctx.We(0, 0, C, A), q = new __ctx.We(0, 0, C, A), K = !1, W = new __ctx.yo(), Y = !1, j = !1, Z = new __ctx.Pe(), $ = new __ctx._t(), Q = new __ctx.We(), J = {
            background: null,
            fog: null,
            environment: null,
            overrideMaterial: null,
            isScene: !0,
        }, lt = !1;
        function et() {
            return _ === null ? L : 1;
        }
        let B = i;
        function xt(V, ut) {
            return e.getContext(V, ut);
        }
        try {
            let V = {
                alpha: !0,
                depth: n,
                stencil: r,
                antialias: a,
                premultipliedAlpha: l,
                preserveDrawingBuffer: h,
                powerPreference: c,
                failIfMajorPerformanceCaveat: f,
            };
            if (("setAttribute" in e &&
                e.setAttribute("data-engine", `three.js r${"180"}`),
                e.addEventListener("webglcontextlost", Gt, !1),
                e.addEventListener("webglcontextrestored", Rt, !1),
                e.addEventListener("webglcontextcreationerror", U, !1),
                B === null)) {
                let ut = "webgl2";
                if (((B = xt(ut, V)), B === null))
                    throw xt(ut)
                        ? new Error("Error creating WebGL context with your selected attributes.")
                        : new Error("Error creating WebGL context.");
            }
        }
        catch (V) {
            throw (console.error("THREE.WebGLRenderer: " + V.message), V);
        }
        let yt, it, at, dt, ft, Vt, It, G, P, F, X, tt, ot, wt, Bt, kt, Nt, mt, Mt, gt, Yt, Xt, Ht, At;
        function ht() {
            ((yt = new _5(B)),
                yt.init(),
                (Xt = new e_(B, yt)),
                (it = new v5(B, yt, t, Xt)),
                (at = new $S(B, yt)),
                it.reversedDepthBuffer && u && at.buffers.depth.setReversed(!0),
                (dt = new A5(B)),
                (ft = new BS()),
                (Vt = new t_(B, yt, at, ft, it, Xt, dt)),
                (It = new y5(y)),
                (G = new S5(y)),
                (P = new zw(B)),
                (Ht = new m5(B, P)),
                (F = new E5(B, P, dt, Ht)),
                (X = new k5(B, F, P, dt)),
                (Mt = new R5(B, it, Vt)),
                (kt = new x5(ft)),
                (tt = new US(y, It, G, yt, it, Ht, kt)),
                (ot = new r_(y, ft)),
                (wt = new VS()),
                (Bt = new YS(yt)),
                (mt = new p5(y, It, G, at, X, p, l)),
                (Nt = new JS(y, X, it)),
                (At = new o_(B, dt, it, at)),
                (gt = new g5(B, yt, dt)),
                (Yt = new T5(B, yt, dt)),
                (dt.programs = tt.programs),
                (y.capabilities = it),
                (y.extensions = yt),
                (y.properties = ft),
                (y.renderLists = wt),
                (y.shadowMap = Nt),
                (y.state = at),
                (y.info = dt));
        }
        ht();
        let Ut = new f0(y, B);
        ((this.xr = Ut),
            (this.getContext = function () {
                return B;
            }),
            (this.getContextAttributes = function () {
                return B.getContextAttributes();
            }),
            (this.forceContextLoss = function () {
                let V = yt.get("WEBGL_lose_context");
                V && V.loseContext();
            }),
            (this.forceContextRestore = function () {
                let V = yt.get("WEBGL_lose_context");
                V && V.restoreContext();
            }),
            (this.getPixelRatio = function () {
                return L;
            }),
            (this.setPixelRatio = function (V) {
                V !== void 0 && ((L = V), this.setSize(C, A, !1));
            }),
            (this.getSize = function (V) {
                return V.set(C, A);
            }),
            (this.setSize = function (V, ut, bt = !0) {
                if (Ut.isPresenting) {
                    console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
                    return;
                }
                ((C = V),
                    (A = ut),
                    (e.width = Math.floor(V * L)),
                    (e.height = Math.floor(ut * L)),
                    bt === !0 &&
                        ((e.style.width = V + "px"), (e.style.height = ut + "px")),
                    this.setViewport(0, 0, V, ut));
            }),
            (this.getDrawingBufferSize = function (V) {
                return V.set(C * L, A * L).floor();
            }),
            (this.setDrawingBufferSize = function (V, ut, bt) {
                ((C = V),
                    (A = ut),
                    (L = bt),
                    (e.width = Math.floor(V * bt)),
                    (e.height = Math.floor(ut * bt)),
                    this.setViewport(0, 0, V, ut));
            }),
            (this.getCurrentViewport = function (V) {
                return V.copy(k);
            }),
            (this.getViewport = function (V) {
                return V.copy(H);
            }),
            (this.setViewport = function (V, ut, bt, vt) {
                (V.isVector4 ? H.set(V.x, V.y, V.z, V.w) : H.set(V, ut, bt, vt),
                    at.viewport(k.copy(H).multiplyScalar(L).round()));
            }),
            (this.getScissor = function (V) {
                return V.copy(q);
            }),
            (this.setScissor = function (V, ut, bt, vt) {
                (V.isVector4 ? q.set(V.x, V.y, V.z, V.w) : q.set(V, ut, bt, vt),
                    at.scissor(z.copy(q).multiplyScalar(L).round()));
            }),
            (this.getScissorTest = function () {
                return K;
            }),
            (this.setScissorTest = function (V) {
                at.setScissorTest((K = V));
            }),
            (this.setOpaqueSort = function (V) {
                O = V;
            }),
            (this.setTransparentSort = function (V) {
                N = V;
            }),
            (this.getClearColor = function (V) {
                return V.copy(mt.getClearColor());
            }),
            (this.setClearColor = function () {
                mt.setClearColor(...arguments);
            }),
            (this.getClearAlpha = function () {
                return mt.getClearAlpha();
            }),
            (this.setClearAlpha = function () {
                mt.setClearAlpha(...arguments);
            }),
            (this.clear = function (V = !0, ut = !0, bt = !0) {
                let vt = 0;
                if (V) {
                    let Et = !1;
                    if (_ !== null) {
                        let Zt = _.texture.format;
                        Et = Zt === kf || Zt === Rf || Zt === Af;
                    }
                    if (Et) {
                        let Zt = _.texture.type, Qt = Zt === __ctx.Sn ||
                            Zt === __ctx.hr ||
                            Zt === sl ||
                            Zt === rl ||
                            Zt === Ef ||
                            Zt === Tf, re = mt.getClearColor(), Jt = mt.getClearAlpha(), nt = re.r, ct = re.g, St = re.b;
                        Qt
                            ? ((g[0] = nt),
                                (g[1] = ct),
                                (g[2] = St),
                                (g[3] = Jt),
                                B.clearBufferuiv(B.COLOR, 0, g))
                            : ((m[0] = nt),
                                (m[1] = ct),
                                (m[2] = St),
                                (m[3] = Jt),
                                B.clearBufferiv(B.COLOR, 0, m));
                    }
                    else
                        vt |= B.COLOR_BUFFER_BIT;
                }
                (ut && (vt |= B.DEPTH_BUFFER_BIT),
                    bt &&
                        ((vt |= B.STENCIL_BUFFER_BIT),
                            this.state.buffers.stencil.setMask(4294967295)),
                    B.clear(vt));
            }),
            (this.clearColor = function () {
                this.clear(!0, !1, !1);
            }),
            (this.clearDepth = function () {
                this.clear(!1, !0, !1);
            }),
            (this.clearStencil = function () {
                this.clear(!1, !1, !0);
            }),
            (this.dispose = function () {
                (e.removeEventListener("webglcontextlost", Gt, !1),
                    e.removeEventListener("webglcontextrestored", Rt, !1),
                    e.removeEventListener("webglcontextcreationerror", U, !1),
                    mt.dispose(),
                    wt.dispose(),
                    Bt.dispose(),
                    ft.dispose(),
                    It.dispose(),
                    G.dispose(),
                    X.dispose(),
                    Ht.dispose(),
                    At.dispose(),
                    tt.dispose(),
                    Ut.dispose(),
                    Ut.removeEventListener("sessionstart", xe),
                    Ut.removeEventListener("sessionend", we),
                    Se.stop());
            }));
        function Gt(V) {
            (V.preventDefault(),
                console.log("THREE.WebGLRenderer: Context Lost."),
                (w = !0));
        }
        function Rt() {
            (console.log("THREE.WebGLRenderer: Context Restored."), (w = !1));
            let V = dt.autoReset, ut = Nt.enabled, bt = Nt.autoUpdate, vt = Nt.needsUpdate, Et = Nt.type;
            (ht(),
                (dt.autoReset = V),
                (Nt.enabled = ut),
                (Nt.autoUpdate = bt),
                (Nt.needsUpdate = vt),
                (Nt.type = Et));
        }
        function U(V) {
            console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", V.statusMessage);
        }
        function Ot(V) {
            let ut = V.target;
            (ut.removeEventListener("dispose", Ot), ie(ut));
        }
        function ie(V) {
            (Dt(V), ft.remove(V));
        }
        function Dt(V) {
            let ut = ft.get(V).programs;
            ut !== void 0 &&
                (ut.forEach(function (bt) {
                    tt.releaseProgram(bt);
                }),
                    V.isShaderMaterial && tt.releaseShaderCache(V));
        }
        this.renderBufferDirect = function (V, ut, bt, vt, Et, Zt) {
            ut === null && (ut = J);
            let Qt = Et.isMesh && Et.matrixWorld.determinant() < 0, re = de(V, ut, bt, vt, Et);
            at.setMaterial(vt, Qt);
            let Jt = bt.index, nt = 1;
            if (vt.wireframe === !0) {
                if (((Jt = F.getWireframeAttribute(bt)), Jt === void 0))
                    return;
                nt = 2;
            }
            let ct = bt.drawRange, St = bt.attributes.position, zt = ct.start * nt, Wt = (ct.start + ct.count) * nt;
            (Zt !== null &&
                ((zt = Math.max(zt, Zt.start * nt)),
                    (Wt = Math.min(Wt, (Zt.start + Zt.count) * nt))),
                Jt !== null
                    ? ((zt = Math.max(zt, 0)), (Wt = Math.min(Wt, Jt.count)))
                    : St != null &&
                        ((zt = Math.max(zt, 0)), (Wt = Math.min(Wt, St.count))));
            let Kt = Wt - zt;
            if (Kt < 0 || Kt === 1 / 0)
                return;
            Ht.setup(Et, vt, re, bt, Jt);
            let le, te = gt;
            if ((Jt !== null && ((le = P.get(Jt)), (te = Yt), te.setIndex(le)),
                Et.isMesh))
                vt.wireframe === !0
                    ? (at.setLineWidth(vt.wireframeLinewidth * et()),
                        te.setMode(B.LINES))
                    : te.setMode(B.TRIANGLES);
            else if (Et.isLine) {
                let qt = vt.linewidth;
                (qt === void 0 && (qt = 1),
                    at.setLineWidth(qt * et()),
                    Et.isLineSegments
                        ? te.setMode(B.LINES)
                        : Et.isLineLoop
                            ? te.setMode(B.LINE_LOOP)
                            : te.setMode(B.LINE_STRIP));
            }
            else
                Et.isPoints
                    ? te.setMode(B.POINTS)
                    : Et.isSprite && te.setMode(B.TRIANGLES);
            if (Et.isBatchedMesh)
                if (Et._multiDrawInstances !== null)
                    (Ga("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
                        te.renderMultiDrawInstances(Et._multiDrawStarts, Et._multiDrawCounts, Et._multiDrawCount, Et._multiDrawInstances));
                else if (yt.get("WEBGL_multi_draw"))
                    te.renderMultiDraw(Et._multiDrawStarts, Et._multiDrawCounts, Et._multiDrawCount);
                else {
                    let qt = Et._multiDrawStarts, he = Et._multiDrawCounts, st = Et._multiDrawCount, Lt = Jt ? P.get(Jt).bytesPerElement : 1, Pt = ft.get(vt).currentProgram.getUniforms();
                    for (let $t = 0; $t < st; $t++)
                        (Pt.setValue(B, "_gl_DrawID", $t),
                            te.render(qt[$t] / Lt, he[$t]));
                }
            else if (Et.isInstancedMesh)
                te.renderInstances(zt, Kt, Et.count);
            else if (bt.isInstancedBufferGeometry) {
                let qt = bt._maxInstanceCount !== void 0 ? bt._maxInstanceCount : 1 / 0, he = Math.min(bt.instanceCount, qt);
                te.renderInstances(zt, Kt, he);
            }
            else
                te.render(zt, Kt);
        };
        function oe(V, ut, bt) {
            V.transparent === !0 && V.side === __ctx.Mi && V.forceSinglePass === !1
                ? ((V.side = __ctx.nn),
                    (V.needsUpdate = !0),
                    jt(V, ut, bt),
                    (V.side = __ctx.ps),
                    (V.needsUpdate = !0),
                    jt(V, ut, bt),
                    (V.side = __ctx.Mi))
                : jt(V, ut, bt);
        }
        ((this.compile = function (V, ut, bt = null) {
            (bt === null && (bt = V),
                (v = Bt.get(bt)),
                v.init(ut),
                b.push(v),
                bt.traverseVisible(function (Et) {
                    Et.isLight &&
                        Et.layers.test(ut.layers) &&
                        (v.pushLight(Et), Et.castShadow && v.pushShadow(Et));
                }),
                V !== bt &&
                    V.traverseVisible(function (Et) {
                        Et.isLight &&
                            Et.layers.test(ut.layers) &&
                            (v.pushLight(Et), Et.castShadow && v.pushShadow(Et));
                    }),
                v.setupLights());
            let vt = new Set();
            return (V.traverse(function (Et) {
                if (!(Et.isMesh || Et.isPoints || Et.isLine || Et.isSprite))
                    return;
                let Zt = Et.material;
                if (Zt)
                    if (Array.isArray(Zt))
                        for (let Qt = 0; Qt < Zt.length; Qt++) {
                            let re = Zt[Qt];
                            (oe(re, bt, Et), vt.add(re));
                        }
                    else
                        (oe(Zt, bt, Et), vt.add(Zt));
            }),
                (v = b.pop()),
                vt);
        }),
            (this.compileAsync = function (V, ut, bt = null) {
                let vt = this.compile(V, ut, bt);
                return new Promise((Et) => {
                    function Zt() {
                        if ((vt.forEach(function (Qt) {
                            ft.get(Qt).currentProgram.isReady() && vt.delete(Qt);
                        }),
                            vt.size === 0)) {
                            Et(V);
                            return;
                        }
                        setTimeout(Zt, 10);
                    }
                    yt.get("KHR_parallel_shader_compile") !== null
                        ? Zt()
                        : setTimeout(Zt, 10);
                });
            }));
        let ne = null;
        function _e(V) {
            ne && ne(V);
        }
        function xe() {
            Se.stop();
        }
        function we() {
            Se.start();
        }
        let Se = new vv();
        (Se.setAnimationLoop(_e),
            typeof self < "u" && Se.setContext(self),
            (this.setAnimationLoop = function (V) {
                ((ne = V),
                    Ut.setAnimationLoop(V),
                    V === null ? Se.stop() : Se.start());
            }),
            Ut.addEventListener("sessionstart", xe),
            Ut.addEventListener("sessionend", we),
            (this.render = function (V, ut) {
                if (ut !== void 0 && ut.isCamera !== !0) {
                    console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
                    return;
                }
                if (w === !0)
                    return;
                if ((V.matrixWorldAutoUpdate === !0 && V.updateMatrixWorld(),
                    ut.parent === null &&
                        ut.matrixWorldAutoUpdate === !0 &&
                        ut.updateMatrixWorld(),
                    Ut.enabled === !0 &&
                        Ut.isPresenting === !0 &&
                        (Ut.cameraAutoUpdate === !0 && Ut.updateCamera(ut),
                            (ut = Ut.getCamera())),
                    V.isScene === !0 && V.onBeforeRender(y, V, ut, _),
                    (v = Bt.get(V, b.length)),
                    v.init(ut),
                    b.push(v),
                    Z.multiplyMatrices(ut.projectionMatrix, ut.matrixWorldInverse),
                    W.setFromProjectionMatrix(Z, Vs, ut.reversedDepth),
                    (j = this.localClippingEnabled),
                    (Y = kt.init(this.clippingPlanes, j)),
                    (d = wt.get(V, x.length)),
                    d.init(),
                    x.push(d),
                    Ut.enabled === !0 && Ut.isPresenting === !0)) {
                    let Zt = y.xr.getDepthSensingMesh();
                    Zt !== null && Ee(Zt, ut, -1 / 0, y.sortObjects);
                }
                (Ee(V, ut, 0, y.sortObjects),
                    d.finish(),
                    y.sortObjects === !0 && d.sort(O, N),
                    (lt =
                        Ut.enabled === !1 ||
                            Ut.isPresenting === !1 ||
                            Ut.hasDepthSensing() === !1),
                    lt && mt.addToRenderList(d, V),
                    this.info.render.frame++,
                    Y === !0 && kt.beginShadows());
                let bt = v.state.shadowsArray;
                (Nt.render(bt, V, ut),
                    Y === !0 && kt.endShadows(),
                    this.info.autoReset === !0 && this.info.reset());
                let vt = d.opaque, Et = d.transmissive;
                if ((v.setupLights(), ut.isArrayCamera)) {
                    let Zt = ut.cameras;
                    if (Et.length > 0)
                        for (let Qt = 0, re = Zt.length; Qt < re; Qt++) {
                            let Jt = Zt[Qt];
                            Ie(vt, Et, V, Jt);
                        }
                    lt && mt.render(V);
                    for (let Qt = 0, re = Zt.length; Qt < re; Qt++) {
                        let Jt = Zt[Qt];
                        fe(d, V, Jt, Jt.viewport);
                    }
                }
                else
                    (Et.length > 0 && Ie(vt, Et, V, ut),
                        lt && mt.render(V),
                        fe(d, V, ut));
                (_ !== null &&
                    M === 0 &&
                    (Vt.updateMultisampleRenderTarget(_),
                        Vt.updateRenderTargetMipmap(_)),
                    V.isScene === !0 && V.onAfterRender(y, V, ut),
                    Ht.resetDefaultState(),
                    (T = -1),
                    (E = null),
                    b.pop(),
                    b.length > 0
                        ? ((v = b[b.length - 1]),
                            Y === !0 && kt.setGlobalState(y.clippingPlanes, v.state.camera))
                        : (v = null),
                    x.pop(),
                    x.length > 0 ? (d = x[x.length - 1]) : (d = null));
            }));
        function Ee(V, ut, bt, vt) {
            if (V.visible === !1)
                return;
            if (V.layers.test(ut.layers)) {
                if (V.isGroup)
                    bt = V.renderOrder;
                else if (V.isLOD)
                    V.autoUpdate === !0 && V.update(ut);
                else if (V.isLight)
                    (v.pushLight(V), V.castShadow && v.pushShadow(V));
                else if (V.isSprite) {
                    if (!V.frustumCulled || W.intersectsSprite(V)) {
                        vt && Q.setFromMatrixPosition(V.matrixWorld).applyMatrix4(Z);
                        let Qt = X.update(V), re = V.material;
                        re.visible && d.push(V, Qt, re, bt, Q.z, null);
                    }
                }
                else if ((V.isMesh || V.isLine || V.isPoints) &&
                    (!V.frustumCulled || W.intersectsObject(V))) {
                    let Qt = X.update(V), re = V.material;
                    if ((vt &&
                        (V.boundingSphere !== void 0
                            ? (V.boundingSphere === null && V.computeBoundingSphere(),
                                Q.copy(V.boundingSphere.center))
                            : (Qt.boundingSphere === null && Qt.computeBoundingSphere(),
                                Q.copy(Qt.boundingSphere.center)),
                            Q.applyMatrix4(V.matrixWorld).applyMatrix4(Z)),
                        Array.isArray(re))) {
                        let Jt = Qt.groups;
                        for (let nt = 0, ct = Jt.length; nt < ct; nt++) {
                            let St = Jt[nt], zt = re[St.materialIndex];
                            zt && zt.visible && d.push(V, Qt, zt, bt, Q.z, St);
                        }
                    }
                    else
                        re.visible && d.push(V, Qt, re, bt, Q.z, null);
                }
            }
            let Zt = V.children;
            for (let Qt = 0, re = Zt.length; Qt < re; Qt++)
                Ee(Zt[Qt], ut, bt, vt);
        }
        function fe(V, ut, bt, vt) {
            let Et = V.opaque, Zt = V.transmissive, Qt = V.transparent;
            (v.setupLightsView(bt),
                Y === !0 && kt.setGlobalState(y.clippingPlanes, bt),
                vt && at.viewport(k.copy(vt)),
                Et.length > 0 && ve(Et, ut, bt),
                Zt.length > 0 && ve(Zt, ut, bt),
                Qt.length > 0 && ve(Qt, ut, bt),
                at.buffers.depth.setTest(!0),
                at.buffers.depth.setMask(!0),
                at.buffers.color.setMask(!0),
                at.setPolygonOffset(!1));
        }
        function Ie(V, ut, bt, vt) {
            if ((bt.isScene === !0 ? bt.overrideMaterial : null) !== null)
                return;
            v.state.transmissionRenderTarget[vt.id] === void 0 &&
                (v.state.transmissionRenderTarget[vt.id] = new __ctx.is(1, 1, {
                    generateMipmaps: !0,
                    type: yt.has("EXT_color_buffer_half_float") ||
                        yt.has("EXT_color_buffer_float")
                        ? __ctx.Bn : __ctx.Sn,
                    minFilter: __ctx.Pi,
                    samples: 4,
                    stencilBuffer: r,
                    resolveDepthBuffer: !1,
                    resolveStencilBuffer: !1,
                    colorSpace: __ctx.hi.workingColorSpace,
                }));
            let Zt = v.state.transmissionRenderTarget[vt.id], Qt = vt.viewport || k;
            Zt.setSize(Qt.z * y.transmissionResolutionScale, Qt.w * y.transmissionResolutionScale);
            let re = y.getRenderTarget(), Jt = y.getActiveCubeFace(), nt = y.getActiveMipmapLevel();
            (y.setRenderTarget(Zt),
                y.getClearColor(R),
                (I = y.getClearAlpha()),
                I < 1 && y.setClearColor(16777215, 0.5),
                y.clear(),
                lt && mt.render(bt));
            let ct = y.toneMapping;
            y.toneMapping = __ctx.ms;
            let St = vt.viewport;
            if ((vt.viewport !== void 0 && (vt.viewport = void 0),
                v.setupLightsView(vt),
                Y === !0 && kt.setGlobalState(y.clippingPlanes, vt),
                ve(V, bt, vt),
                Vt.updateMultisampleRenderTarget(Zt),
                Vt.updateRenderTargetMipmap(Zt),
                yt.has("WEBGL_multisampled_render_to_texture") === !1)) {
                let zt = !1;
                for (let Wt = 0, Kt = ut.length; Wt < Kt; Wt++) {
                    let le = ut[Wt], te = le.object, qt = le.geometry, he = le.material, st = le.group;
                    if (he.side === __ctx.Mi && te.layers.test(vt.layers)) {
                        let Lt = he.side;
                        ((he.side = __ctx.nn),
                            (he.needsUpdate = !0),
                            Fe(te, bt, vt, qt, he, st),
                            (he.side = Lt),
                            (he.needsUpdate = !0),
                            (zt = !0));
                    }
                }
                zt === !0 &&
                    (Vt.updateMultisampleRenderTarget(Zt),
                        Vt.updateRenderTargetMipmap(Zt));
            }
            (y.setRenderTarget(re, Jt, nt),
                y.setClearColor(R, I),
                St !== void 0 && (vt.viewport = St),
                (y.toneMapping = ct));
        }
        function ve(V, ut, bt) {
            let vt = ut.isScene === !0 ? ut.overrideMaterial : null;
            for (let Et = 0, Zt = V.length; Et < Zt; Et++) {
                let Qt = V[Et], re = Qt.object, Jt = Qt.geometry, nt = Qt.group, ct = Qt.material;
                (ct.allowOverride === !0 && vt !== null && (ct = vt),
                    re.layers.test(bt.layers) && Fe(re, ut, bt, Jt, ct, nt));
            }
        }
        function Fe(V, ut, bt, vt, Et, Zt) {
            (V.onBeforeRender(y, ut, bt, vt, Et, Zt),
                V.modelViewMatrix.multiplyMatrices(bt.matrixWorldInverse, V.matrixWorld),
                V.normalMatrix.getNormalMatrix(V.modelViewMatrix),
                Et.onBeforeRender(y, ut, bt, vt, V, Zt),
                Et.transparent === !0 && Et.side === __ctx.Mi && Et.forceSinglePass === !1
                    ? ((Et.side = __ctx.nn),
                        (Et.needsUpdate = !0),
                        y.renderBufferDirect(bt, ut, vt, Et, V, Zt),
                        (Et.side = __ctx.ps),
                        (Et.needsUpdate = !0),
                        y.renderBufferDirect(bt, ut, vt, Et, V, Zt),
                        (Et.side = __ctx.Mi))
                    : y.renderBufferDirect(bt, ut, vt, Et, V, Zt),
                V.onAfterRender(y, ut, bt, vt, Et, Zt));
        }
        function jt(V, ut, bt) {
            ut.isScene !== !0 && (ut = J);
            let vt = ft.get(V), Et = v.state.lights, Zt = v.state.shadowsArray, Qt = Et.state.version, re = tt.getParameters(V, Et.state, Zt, ut, bt), Jt = tt.getProgramCacheKey(re), nt = vt.programs;
            ((vt.environment = V.isMeshStandardMaterial ? ut.environment : null),
                (vt.fog = ut.fog),
                (vt.envMap = (V.isMeshStandardMaterial ? G : It).get(V.envMap || vt.environment)),
                (vt.envMapRotation =
                    vt.environment !== null && V.envMap === null
                        ? ut.environmentRotation
                        : V.envMapRotation),
                nt === void 0 &&
                    (V.addEventListener("dispose", Ot),
                        (nt = new Map()),
                        (vt.programs = nt)));
            let ct = nt.get(Jt);
            if (ct !== void 0) {
                if (vt.currentProgram === ct && vt.lightsStateVersion === Qt)
                    return (ue(V, re), ct);
            }
            else
                ((re.uniforms = tt.getUniforms(V)),
                    V.onBeforeCompile(re, y),
                    (ct = tt.acquireProgram(re, Jt)),
                    nt.set(Jt, ct),
                    (vt.uniforms = re.uniforms));
            let St = vt.uniforms;
            return (((!V.isShaderMaterial && !V.isRawShaderMaterial) ||
                V.clipping === !0) &&
                (St.clippingPlanes = kt.uniform),
                ue(V, re),
                (vt.needsLights = rt(V)),
                (vt.lightsStateVersion = Qt),
                vt.needsLights &&
                    ((St.ambientLightColor.value = Et.state.ambient),
                        (St.lightProbe.value = Et.state.probe),
                        (St.directionalLights.value = Et.state.directional),
                        (St.directionalLightShadows.value = Et.state.directionalShadow),
                        (St.spotLights.value = Et.state.spot),
                        (St.spotLightShadows.value = Et.state.spotShadow),
                        (St.rectAreaLights.value = Et.state.rectArea),
                        (St.ltc_1.value = Et.state.rectAreaLTC1),
                        (St.ltc_2.value = Et.state.rectAreaLTC2),
                        (St.pointLights.value = Et.state.point),
                        (St.pointLightShadows.value = Et.state.pointShadow),
                        (St.hemisphereLights.value = Et.state.hemi),
                        (St.directionalShadowMap.value = Et.state.directionalShadowMap),
                        (St.directionalShadowMatrix.value =
                            Et.state.directionalShadowMatrix),
                        (St.spotShadowMap.value = Et.state.spotShadowMap),
                        (St.spotLightMatrix.value = Et.state.spotLightMatrix),
                        (St.spotLightMap.value = Et.state.spotLightMap),
                        (St.pointShadowMap.value = Et.state.pointShadowMap),
                        (St.pointShadowMatrix.value = Et.state.pointShadowMatrix)),
                (vt.currentProgram = ct),
                (vt.uniformsList = null),
                ct);
        }
        function ee(V) {
            if (V.uniformsList === null) {
                let ut = V.currentProgram.getUniforms();
                V.uniformsList = fl.seqWithValue(ut.seq, V.uniforms);
            }
            return V.uniformsList;
        }
        function ue(V, ut) {
            let bt = ft.get(V);
            ((bt.outputColorSpace = ut.outputColorSpace),
                (bt.batching = ut.batching),
                (bt.batchingColor = ut.batchingColor),
                (bt.instancing = ut.instancing),
                (bt.instancingColor = ut.instancingColor),
                (bt.instancingMorph = ut.instancingMorph),
                (bt.skinning = ut.skinning),
                (bt.morphTargets = ut.morphTargets),
                (bt.morphNormals = ut.morphNormals),
                (bt.morphColors = ut.morphColors),
                (bt.morphTargetsCount = ut.morphTargetsCount),
                (bt.numClippingPlanes = ut.numClippingPlanes),
                (bt.numIntersection = ut.numClipIntersection),
                (bt.vertexAlphas = ut.vertexAlphas),
                (bt.vertexTangents = ut.vertexTangents),
                (bt.toneMapping = ut.toneMapping));
        }
        function de(V, ut, bt, vt, Et) {
            (ut.isScene !== !0 && (ut = J), Vt.resetTextureUnits());
            let Zt = ut.fog, Qt = vt.isMeshStandardMaterial ? ut.environment : null, re = _ === null
                ? y.outputColorSpace
                : _.isXRRenderTarget === !0
                    ? _.texture.colorSpace
                    : __ctx.Cn, Jt = (vt.isMeshStandardMaterial ? G : It).get(vt.envMap || Qt), nt = vt.vertexColors === !0 &&
                !!bt.attributes.color &&
                bt.attributes.color.itemSize === 4, ct = !!bt.attributes.tangent && (!!vt.normalMap || vt.anisotropy > 0), St = !!bt.morphAttributes.position, zt = !!bt.morphAttributes.normal, Wt = !!bt.morphAttributes.color, Kt = __ctx.ms;
            vt.toneMapped &&
                (_ === null || _.isXRRenderTarget === !0) &&
                (Kt = y.toneMapping);
            let le = bt.morphAttributes.position ||
                bt.morphAttributes.normal ||
                bt.morphAttributes.color, te = le !== void 0 ? le.length : 0, qt = ft.get(vt), he = v.state.lights;
            if (Y === !0 && (j === !0 || V !== E)) {
                let Oe = V === E && vt.id === T;
                kt.setState(vt, V, Oe);
            }
            let st = !1;
            vt.version === qt.__version
                ? ((qt.needsLights && qt.lightsStateVersion !== he.state.version) ||
                    qt.outputColorSpace !== re ||
                    (Et.isBatchedMesh && qt.batching === !1) ||
                    (!Et.isBatchedMesh && qt.batching === !0) ||
                    (Et.isBatchedMesh &&
                        qt.batchingColor === !0 &&
                        Et.colorTexture === null) ||
                    (Et.isBatchedMesh &&
                        qt.batchingColor === !1 &&
                        Et.colorTexture !== null) ||
                    (Et.isInstancedMesh && qt.instancing === !1) ||
                    (!Et.isInstancedMesh && qt.instancing === !0) ||
                    (Et.isSkinnedMesh && qt.skinning === !1) ||
                    (!Et.isSkinnedMesh && qt.skinning === !0) ||
                    (Et.isInstancedMesh &&
                        qt.instancingColor === !0 &&
                        Et.instanceColor === null) ||
                    (Et.isInstancedMesh &&
                        qt.instancingColor === !1 &&
                        Et.instanceColor !== null) ||
                    (Et.isInstancedMesh &&
                        qt.instancingMorph === !0 &&
                        Et.morphTexture === null) ||
                    (Et.isInstancedMesh &&
                        qt.instancingMorph === !1 &&
                        Et.morphTexture !== null) ||
                    qt.envMap !== Jt ||
                    (vt.fog === !0 && qt.fog !== Zt) ||
                    (qt.numClippingPlanes !== void 0 &&
                        (qt.numClippingPlanes !== kt.numPlanes ||
                            qt.numIntersection !== kt.numIntersection)) ||
                    qt.vertexAlphas !== nt ||
                    qt.vertexTangents !== ct ||
                    qt.morphTargets !== St ||
                    qt.morphNormals !== zt ||
                    qt.morphColors !== Wt ||
                    qt.toneMapping !== Kt ||
                    qt.morphTargetsCount !== te) &&
                    (st = !0)
                : ((st = !0), (qt.__version = vt.version));
            let Lt = qt.currentProgram;
            st === !0 && (Lt = jt(vt, ut, Et));
            let Pt = !1, $t = !1, ae = !1, ce = Lt.getUniforms(), Ne = qt.uniforms;
            if ((at.useProgram(Lt.program) && ((Pt = !0), ($t = !0), (ae = !0)),
                vt.id !== T && ((T = vt.id), ($t = !0)),
                Pt || E !== V)) {
                (at.buffers.depth.getReversed() &&
                    V.reversedDepth !== !0 &&
                    ((V._reversedDepth = !0), V.updateProjectionMatrix()),
                    ce.setValue(B, "projectionMatrix", V.projectionMatrix),
                    ce.setValue(B, "viewMatrix", V.matrixWorldInverse));
                let Ve = ce.map.cameraPosition;
                (Ve !== void 0 &&
                    Ve.setValue(B, $.setFromMatrixPosition(V.matrixWorld)),
                    it.logarithmicDepthBuffer &&
                        ce.setValue(B, "logDepthBufFC", 2 / (Math.log(V.far + 1) / Math.LN2)),
                    (vt.isMeshPhongMaterial ||
                        vt.isMeshToonMaterial ||
                        vt.isMeshLambertMaterial ||
                        vt.isMeshBasicMaterial ||
                        vt.isMeshStandardMaterial ||
                        vt.isShaderMaterial) &&
                        ce.setValue(B, "isOrthographic", V.isOrthographicCamera === !0),
                    E !== V && ((E = V), ($t = !0), (ae = !0)));
            }
            if (Et.isSkinnedMesh) {
                (ce.setOptional(B, Et, "bindMatrix"),
                    ce.setOptional(B, Et, "bindMatrixInverse"));
                let Oe = Et.skeleton;
                Oe &&
                    (Oe.boneTexture === null && Oe.computeBoneTexture(),
                        ce.setValue(B, "boneTexture", Oe.boneTexture, Vt));
            }
            Et.isBatchedMesh &&
                (ce.setOptional(B, Et, "batchingTexture"),
                    ce.setValue(B, "batchingTexture", Et._matricesTexture, Vt),
                    ce.setOptional(B, Et, "batchingIdTexture"),
                    ce.setValue(B, "batchingIdTexture", Et._indirectTexture, Vt),
                    ce.setOptional(B, Et, "batchingColorTexture"),
                    Et._colorsTexture !== null &&
                        ce.setValue(B, "batchingColorTexture", Et._colorsTexture, Vt));
            let Le = bt.morphAttributes;
            if (((Le.position !== void 0 ||
                Le.normal !== void 0 ||
                Le.color !== void 0) &&
                Mt.update(Et, bt, Lt),
                ($t || qt.receiveShadow !== Et.receiveShadow) &&
                    ((qt.receiveShadow = Et.receiveShadow),
                        ce.setValue(B, "receiveShadow", Et.receiveShadow)),
                vt.isMeshGouraudMaterial &&
                    vt.envMap !== null &&
                    ((Ne.envMap.value = Jt),
                        (Ne.flipEnvMap.value =
                            Jt.isCubeTexture && Jt.isRenderTargetTexture === !1 ? -1 : 1)),
                vt.isMeshStandardMaterial &&
                    vt.envMap === null &&
                    ut.environment !== null &&
                    (Ne.envMapIntensity.value = ut.environmentIntensity),
                $t &&
                    (ce.setValue(B, "toneMappingExposure", y.toneMappingExposure),
                        qt.needsLights && ke(Ne, ae),
                        Zt && vt.fog === !0 && ot.refreshFogUniforms(Ne, Zt),
                        ot.refreshMaterialUniforms(Ne, vt, L, A, v.state.transmissionRenderTarget[V.id]),
                        fl.upload(B, ee(qt), Ne, Vt)),
                vt.isShaderMaterial &&
                    vt.uniformsNeedUpdate === !0 &&
                    (fl.upload(B, ee(qt), Ne, Vt), (vt.uniformsNeedUpdate = !1)),
                vt.isSpriteMaterial && ce.setValue(B, "center", Et.center),
                ce.setValue(B, "modelViewMatrix", Et.modelViewMatrix),
                ce.setValue(B, "normalMatrix", Et.normalMatrix),
                ce.setValue(B, "modelMatrix", Et.matrixWorld),
                vt.isShaderMaterial || vt.isRawShaderMaterial)) {
                let Oe = vt.uniformsGroups;
                for (let Ve = 0, se = Oe.length; Ve < se; Ve++) {
                    let pe = Oe[Ve];
                    (At.update(pe, Lt), At.bind(pe, Lt));
                }
            }
            return Lt;
        }
        function ke(V, ut) {
            ((V.ambientLightColor.needsUpdate = ut),
                (V.lightProbe.needsUpdate = ut),
                (V.directionalLights.needsUpdate = ut),
                (V.directionalLightShadows.needsUpdate = ut),
                (V.pointLights.needsUpdate = ut),
                (V.pointLightShadows.needsUpdate = ut),
                (V.spotLights.needsUpdate = ut),
                (V.spotLightShadows.needsUpdate = ut),
                (V.rectAreaLights.needsUpdate = ut),
                (V.hemisphereLights.needsUpdate = ut));
        }
        function rt(V) {
            return (V.isMeshLambertMaterial ||
                V.isMeshToonMaterial ||
                V.isMeshPhongMaterial ||
                V.isMeshStandardMaterial ||
                V.isShadowMaterial ||
                (V.isShaderMaterial && V.lights === !0));
        }
        ((this.getActiveCubeFace = function () {
            return S;
        }),
            (this.getActiveMipmapLevel = function () {
                return M;
            }),
            (this.getRenderTarget = function () {
                return _;
            }),
            (this.setRenderTargetTextures = function (V, ut, bt) {
                let vt = ft.get(V);
                ((vt.__autoAllocateDepthBuffer = V.resolveDepthBuffer === !1),
                    vt.__autoAllocateDepthBuffer === !1 &&
                        (vt.__useRenderToTexture = !1),
                    (ft.get(V.texture).__webglTexture = ut),
                    (ft.get(V.depthTexture).__webglTexture =
                        vt.__autoAllocateDepthBuffer ? void 0 : bt),
                    (vt.__hasExternalTextures = !0));
            }),
            (this.setRenderTargetFramebuffer = function (V, ut) {
                let bt = ft.get(V);
                ((bt.__webglFramebuffer = ut),
                    (bt.__useDefaultFramebuffer = ut === void 0));
            }));
        let Tt = B.createFramebuffer();
        ((this.setRenderTarget = function (V, ut = 0, bt = 0) {
            ((_ = V), (S = ut), (M = bt));
            let vt = !0, Et = null, Zt = !1, Qt = !1;
            if (V) {
                let Jt = ft.get(V);
                if (Jt.__useDefaultFramebuffer !== void 0)
                    (at.bindFramebuffer(B.FRAMEBUFFER, null), (vt = !1));
                else if (Jt.__webglFramebuffer === void 0)
                    Vt.setupRenderTarget(V);
                else if (Jt.__hasExternalTextures)
                    Vt.rebindTextures(V, ft.get(V.texture).__webglTexture, ft.get(V.depthTexture).__webglTexture);
                else if (V.depthBuffer) {
                    let St = V.depthTexture;
                    if (Jt.__boundDepthTexture !== St) {
                        if (St !== null &&
                            ft.has(St) &&
                            (V.width !== St.image.width || V.height !== St.image.height))
                            throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
                        Vt.setupDepthRenderbuffer(V);
                    }
                }
                let nt = V.texture;
                (nt.isData3DTexture ||
                    nt.isDataArrayTexture ||
                    nt.isCompressedArrayTexture) &&
                    (Qt = !0);
                let ct = ft.get(V).__webglFramebuffer;
                (V.isWebGLCubeRenderTarget
                    ? (Array.isArray(ct[ut]) ? (Et = ct[ut][bt]) : (Et = ct[ut]),
                        (Zt = !0))
                    : V.samples > 0 && Vt.useMultisampledRTT(V) === !1
                        ? (Et = ft.get(V).__webglMultisampledFramebuffer)
                        : Array.isArray(ct)
                            ? (Et = ct[bt])
                            : (Et = ct),
                    k.copy(V.viewport),
                    z.copy(V.scissor),
                    (D = V.scissorTest));
            }
            else
                (k.copy(H).multiplyScalar(L).floor(),
                    z.copy(q).multiplyScalar(L).floor(),
                    (D = K));
            if ((bt !== 0 && (Et = Tt),
                at.bindFramebuffer(B.FRAMEBUFFER, Et) && vt && at.drawBuffers(V, Et),
                at.viewport(k),
                at.scissor(z),
                at.setScissorTest(D),
                Zt)) {
                let Jt = ft.get(V.texture);
                B.framebufferTexture2D(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, B.TEXTURE_CUBE_MAP_POSITIVE_X + ut, Jt.__webglTexture, bt);
            }
            else if (Qt) {
                let Jt = ut;
                for (let nt = 0; nt < V.textures.length; nt++) {
                    let ct = ft.get(V.textures[nt]);
                    B.framebufferTextureLayer(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0 + nt, ct.__webglTexture, bt, Jt);
                }
            }
            else if (V !== null && bt !== 0) {
                let Jt = ft.get(V.texture);
                B.framebufferTexture2D(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, B.TEXTURE_2D, Jt.__webglTexture, bt);
            }
            T = -1;
        }),
            (this.readRenderTargetPixels = function (V, ut, bt, vt, Et, Zt, Qt, re = 0) {
                if (!(V && V.isWebGLRenderTarget)) {
                    console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
                    return;
                }
                let Jt = ft.get(V).__webglFramebuffer;
                if ((V.isWebGLCubeRenderTarget && Qt !== void 0 && (Jt = Jt[Qt]), Jt)) {
                    at.bindFramebuffer(B.FRAMEBUFFER, Jt);
                    try {
                        let nt = V.textures[re], ct = nt.format, St = nt.type;
                        if (!it.textureFormatReadable(ct)) {
                            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
                            return;
                        }
                        if (!it.textureTypeReadable(St)) {
                            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
                            return;
                        }
                        ut >= 0 &&
                            ut <= V.width - vt &&
                            bt >= 0 &&
                            bt <= V.height - Et &&
                            (V.textures.length > 1 &&
                                B.readBuffer(B.COLOR_ATTACHMENT0 + re),
                                B.readPixels(ut, bt, vt, Et, Xt.convert(ct), Xt.convert(St), Zt));
                    }
                    finally {
                        let nt = _ !== null ? ft.get(_).__webglFramebuffer : null;
                        at.bindFramebuffer(B.FRAMEBUFFER, nt);
                    }
                }
            }),
            (this.readRenderTargetPixelsAsync = async function (V, ut, bt, vt, Et, Zt, Qt, re = 0) {
                if (!(V && V.isWebGLRenderTarget))
                    throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
                let Jt = ft.get(V).__webglFramebuffer;
                if ((V.isWebGLCubeRenderTarget && Qt !== void 0 && (Jt = Jt[Qt]), Jt))
                    if (ut >= 0 &&
                        ut <= V.width - vt &&
                        bt >= 0 &&
                        bt <= V.height - Et) {
                        at.bindFramebuffer(B.FRAMEBUFFER, Jt);
                        let nt = V.textures[re], ct = nt.format, St = nt.type;
                        if (!it.textureFormatReadable(ct))
                            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
                        if (!it.textureTypeReadable(St))
                            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
                        let zt = B.createBuffer();
                        (B.bindBuffer(B.PIXEL_PACK_BUFFER, zt),
                            B.bufferData(B.PIXEL_PACK_BUFFER, Zt.byteLength, B.STREAM_READ),
                            V.textures.length > 1 && B.readBuffer(B.COLOR_ATTACHMENT0 + re),
                            B.readPixels(ut, bt, vt, Et, Xt.convert(ct), Xt.convert(St), 0));
                        let Wt = _ !== null ? ft.get(_).__webglFramebuffer : null;
                        at.bindFramebuffer(B.FRAMEBUFFER, Wt);
                        let Kt = B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE, 0);
                        return (B.flush(),
                            await qg(B, Kt, 4),
                            B.bindBuffer(B.PIXEL_PACK_BUFFER, zt),
                            B.getBufferSubData(B.PIXEL_PACK_BUFFER, 0, Zt),
                            B.deleteBuffer(zt),
                            B.deleteSync(Kt),
                            Zt);
                    }
                    else
                        throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
            }),
            (this.copyFramebufferToTexture = function (V, ut = null, bt = 0) {
                let vt = Math.pow(2, -bt), Et = Math.floor(V.image.width * vt), Zt = Math.floor(V.image.height * vt), Qt = ut !== null ? ut.x : 0, re = ut !== null ? ut.y : 0;
                (Vt.setTexture2D(V, 0),
                    B.copyTexSubImage2D(B.TEXTURE_2D, bt, 0, 0, Qt, re, Et, Zt),
                    at.unbindTexture());
            }));
        let pt = B.createFramebuffer(), Ft = B.createFramebuffer();
        ((this.copyTextureToTexture = function (V, ut, bt = null, vt = null, Et = 0, Zt = null) {
            Zt === null &&
                (Et !== 0
                    ? (Ga("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
                        (Zt = Et),
                        (Et = 0))
                    : (Zt = 0));
            let Qt, re, Jt, nt, ct, St, zt, Wt, Kt, le = V.isCompressedTexture ? V.mipmaps[Zt] : V.image;
            if (bt !== null)
                ((Qt = bt.max.x - bt.min.x),
                    (re = bt.max.y - bt.min.y),
                    (Jt = bt.isBox3 ? bt.max.z - bt.min.z : 1),
                    (nt = bt.min.x),
                    (ct = bt.min.y),
                    (St = bt.isBox3 ? bt.min.z : 0));
            else {
                let Le = Math.pow(2, -Et);
                ((Qt = Math.floor(le.width * Le)),
                    (re = Math.floor(le.height * Le)),
                    V.isDataArrayTexture
                        ? (Jt = le.depth)
                        : V.isData3DTexture
                            ? (Jt = Math.floor(le.depth * Le))
                            : (Jt = 1),
                    (nt = 0),
                    (ct = 0),
                    (St = 0));
            }
            vt !== null
                ? ((zt = vt.x), (Wt = vt.y), (Kt = vt.z))
                : ((zt = 0), (Wt = 0), (Kt = 0));
            let te = Xt.convert(ut.format), qt = Xt.convert(ut.type), he;
            (ut.isData3DTexture
                ? (Vt.setTexture3D(ut, 0), (he = B.TEXTURE_3D))
                : ut.isDataArrayTexture || ut.isCompressedArrayTexture
                    ? (Vt.setTexture2DArray(ut, 0), (he = B.TEXTURE_2D_ARRAY))
                    : (Vt.setTexture2D(ut, 0), (he = B.TEXTURE_2D)),
                B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL, ut.flipY),
                B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL, ut.premultiplyAlpha),
                B.pixelStorei(B.UNPACK_ALIGNMENT, ut.unpackAlignment));
            let st = B.getParameter(B.UNPACK_ROW_LENGTH), Lt = B.getParameter(B.UNPACK_IMAGE_HEIGHT), Pt = B.getParameter(B.UNPACK_SKIP_PIXELS), $t = B.getParameter(B.UNPACK_SKIP_ROWS), ae = B.getParameter(B.UNPACK_SKIP_IMAGES);
            (B.pixelStorei(B.UNPACK_ROW_LENGTH, le.width),
                B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, le.height),
                B.pixelStorei(B.UNPACK_SKIP_PIXELS, nt),
                B.pixelStorei(B.UNPACK_SKIP_ROWS, ct),
                B.pixelStorei(B.UNPACK_SKIP_IMAGES, St));
            let ce = V.isDataArrayTexture || V.isData3DTexture, Ne = ut.isDataArrayTexture || ut.isData3DTexture;
            if (V.isDepthTexture) {
                let Le = ft.get(V), Oe = ft.get(ut), Ve = ft.get(Le.__renderTarget), se = ft.get(Oe.__renderTarget);
                (at.bindFramebuffer(B.READ_FRAMEBUFFER, Ve.__webglFramebuffer),
                    at.bindFramebuffer(B.DRAW_FRAMEBUFFER, se.__webglFramebuffer));
                for (let pe = 0; pe < Jt; pe++)
                    (ce &&
                        (B.framebufferTextureLayer(B.READ_FRAMEBUFFER, B.COLOR_ATTACHMENT0, ft.get(V).__webglTexture, Et, St + pe),
                            B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER, B.COLOR_ATTACHMENT0, ft.get(ut).__webglTexture, Zt, Kt + pe)),
                        B.blitFramebuffer(nt, ct, Qt, re, zt, Wt, Qt, re, B.DEPTH_BUFFER_BIT, B.NEAREST));
                (at.bindFramebuffer(B.READ_FRAMEBUFFER, null),
                    at.bindFramebuffer(B.DRAW_FRAMEBUFFER, null));
            }
            else if (Et !== 0 || V.isRenderTargetTexture || ft.has(V)) {
                let Le = ft.get(V), Oe = ft.get(ut);
                (at.bindFramebuffer(B.READ_FRAMEBUFFER, pt),
                    at.bindFramebuffer(B.DRAW_FRAMEBUFFER, Ft));
                for (let Ve = 0; Ve < Jt; Ve++)
                    (ce
                        ? B.framebufferTextureLayer(B.READ_FRAMEBUFFER, B.COLOR_ATTACHMENT0, Le.__webglTexture, Et, St + Ve)
                        : B.framebufferTexture2D(B.READ_FRAMEBUFFER, B.COLOR_ATTACHMENT0, B.TEXTURE_2D, Le.__webglTexture, Et),
                        Ne
                            ? B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER, B.COLOR_ATTACHMENT0, Oe.__webglTexture, Zt, Kt + Ve)
                            : B.framebufferTexture2D(B.DRAW_FRAMEBUFFER, B.COLOR_ATTACHMENT0, B.TEXTURE_2D, Oe.__webglTexture, Zt),
                        Et !== 0
                            ? B.blitFramebuffer(nt, ct, Qt, re, zt, Wt, Qt, re, B.COLOR_BUFFER_BIT, B.NEAREST)
                            : Ne
                                ? B.copyTexSubImage3D(he, Zt, zt, Wt, Kt + Ve, nt, ct, Qt, re)
                                : B.copyTexSubImage2D(he, Zt, zt, Wt, nt, ct, Qt, re));
                (at.bindFramebuffer(B.READ_FRAMEBUFFER, null),
                    at.bindFramebuffer(B.DRAW_FRAMEBUFFER, null));
            }
            else
                Ne
                    ? V.isDataTexture || V.isData3DTexture
                        ? B.texSubImage3D(he, Zt, zt, Wt, Kt, Qt, re, Jt, te, qt, le.data)
                        : ut.isCompressedArrayTexture
                            ? B.compressedTexSubImage3D(he, Zt, zt, Wt, Kt, Qt, re, Jt, te, le.data)
                            : B.texSubImage3D(he, Zt, zt, Wt, Kt, Qt, re, Jt, te, qt, le)
                    : V.isDataTexture
                        ? B.texSubImage2D(B.TEXTURE_2D, Zt, zt, Wt, Qt, re, te, qt, le.data)
                        : V.isCompressedTexture
                            ? B.compressedTexSubImage2D(B.TEXTURE_2D, Zt, zt, Wt, le.width, le.height, te, le.data)
                            : B.texSubImage2D(B.TEXTURE_2D, Zt, zt, Wt, Qt, re, te, qt, le);
            (B.pixelStorei(B.UNPACK_ROW_LENGTH, st),
                B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, Lt),
                B.pixelStorei(B.UNPACK_SKIP_PIXELS, Pt),
                B.pixelStorei(B.UNPACK_SKIP_ROWS, $t),
                B.pixelStorei(B.UNPACK_SKIP_IMAGES, ae),
                Zt === 0 && ut.generateMipmaps && B.generateMipmap(he),
                at.unbindTexture());
        }),
            (this.initRenderTarget = function (V) {
                ft.get(V).__webglFramebuffer === void 0 && Vt.setupRenderTarget(V);
            }),
            (this.initTexture = function (V) {
                (V.isCubeTexture
                    ? Vt.setTextureCube(V, 0)
                    : V.isData3DTexture
                        ? Vt.setTexture3D(V, 0)
                        : V.isDataArrayTexture || V.isCompressedArrayTexture
                            ? Vt.setTexture2DArray(V, 0)
                            : Vt.setTexture2D(V, 0),
                    at.unbindTexture());
            }),
            (this.resetState = function () {
                ((S = 0), (M = 0), (_ = null), at.reset(), Ht.reset());
            }),
            typeof __THREE_DEVTOOLS__ < "u" &&
                __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    get coordinateSystem() {
        return Vs;
    }
    get outputColorSpace() {
        return this._outputColorSpace;
    }
    set outputColorSpace(t) {
        this._outputColorSpace = t;
        let e = this.getContext();
        ((e.drawingBufferColorSpace = __ctx.hi._getDrawingBufferColorSpace(t)),
            (e.unpackColorSpace = __ctx.hi._getUnpackColorSpace()));
    }
};
}
