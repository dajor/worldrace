// @ts-nocheck
export function init(__ctx: any): void {
var Bi = { FREE: 0, FIXED: 1, SOLID: 2, WHEEL: 3 };
__ctx.Ii = {
    FRONT: 0,
    REAR: 1,
    DOOR_L: 2,
    DOOR_R: 3,
    ROOF: 4,
    WHEEL: 5,
    SOLID: 6,
    CELL: 7,
};
var Sl = (s, t, e) => (s < t ? t : s > e ? e : s), k2 = (s, t, e) => s + (t - s) * e, Co = 9;
function Y_(s, t, e, i, n, r, o, a, l, h, c, f, u, p) {
    let g = 0;
    for (let m = 0; m < a; m++) {
        if (!o[m])
            continue;
        let d = u[m], v = m * Co, x = r[v], b = r[v + 1], y = r[v + 4] + 0.3;
        for (let w = 0; w < f && g < l.length; w++) {
            if (e[w] === 0 ||
                i[w] ||
                (d && w >= p && w < p + 16 && (d >> ((w - p) >> 2)) & 1))
                continue;
            let S = s[w * 3] - x, M = s[w * 3 + 2] - b, _ = y + n[w] + Math.abs(t[w * 3]) * c + Math.abs(t[w * 3 + 2]) * c;
            S * S + M * M < _ * _ && ((l[g] = w), (h[g++] = m));
        }
    }
    return g;
}
function K_(s, t, e, i, n, r, o, a, l, h, c, f, u) {
    for (let p = 0; p < u; p++) {
        let g = p * 3;
        if (!r[p]) {
            if (n[p] === 0) {
                let m = i[g], d = i[g + 1], v = i[g + 2];
                ((s[g] = a + o[0] * m + o[1] * d + o[2] * v),
                    (s[g + 1] = l + o[3] * m + o[4] * d + o[5] * v),
                    (s[g + 2] = h + o[6] * m + o[7] * d + o[8] * v));
                continue;
            }
            ((e[g + 1] += c),
                (t[g] = s[g]),
                (t[g + 1] = s[g + 1]),
                (t[g + 2] = s[g + 2]),
                (s[g] += e[g] * f),
                (s[g + 1] += e[g + 1] * f),
                (s[g + 2] += e[g + 2] * f));
        }
    }
}
function Z_(s, t, e, i, n, r, o, a, l, h, c, f, u, p, g, m, d, v) {
    for (let x = 0; x < h; x++) {
        if (l[x])
            continue;
        let b = t[x] * 3, y = e[x] * 3, w = i[t[x]], S = i[e[x]], M = s[y] - s[b], _ = s[y + 1] - s[b + 1], T = s[y + 2] - s[b + 2], E = Math.sqrt(M * M + _ * _ + T * T) + 1e-9, k = E - n[x];
        if (k > 0 && x >= c)
            continue;
        let z = n[x] / r[x], D = o[x] * f * (1 - (1 - g) * Math.min(1, a[x] * 3));
        k > 0
            ? (D *= m)
            : z < d + 0.12 &&
                (D = o[x] * f * (1 + (v - 1) * Sl((d + 0.12 - z) / 0.12, 0, 1.5)));
        let R = D / u, I = 1 / (R * p), C = k / (w + S + I), A = D * p;
        (C > A ? (C = A) : C < -A && (C = -A),
            (C /= E),
            (s[b] += M * C * w),
            (s[b + 1] += _ * C * w),
            (s[b + 2] += T * C * w),
            (s[y] -= M * C * S),
            (s[y + 1] -= _ * C * S),
            (s[y + 2] -= T * C * S));
    }
}
function J_(s, t, e, i, n, r, o, a, l, h, c, f, u, p) {
    for (let g = 0; g < t.length; g++) {
        let m = t[g], d = m * 3, v = e[d], x = e[d + 1], b = e[d + 2], y = l + a[0] * v + a[1] * x + a[2] * b - s[d], w = h + a[3] * v + a[4] * x + a[5] * b - s[d + 1], S = c + a[6] * v + a[7] * x + a[8] * b - s[d + 2], M = Math.sqrt(y * y + w * w + S * S);
        if (M < 1e-6)
            continue;
        let _ = v - i[d], T = x - i[d + 1], E = b - i[d + 2], k = n[m] - Math.sqrt(_ * _ + T * T + E * E), z = r[m] * f * (k < 0.012 ? 14 : 1), D = u / (z * p), R = M / (o[m] + D);
        (R > z * p && (R = z * p),
            (R *= o[m] / M),
            (s[d] += y * R),
            (s[d + 1] += w * R),
            (s[d + 2] += S * R));
    }
}
function Q_(s, t, e, i, n, r, o, a, l, h, c, f, u, p, g) {
    let m = 0;
    for (let d = 0; d < h; d++) {
        let v = d * Co;
        if (!l[d] || a[v + 4] > 0.6)
            continue;
        let x = a[v], b = a[v + 1], y = a[v + 4] + 0.22;
        for (let w = 0; w < o.length && m < c.length; w++) {
            let S = o[w], M = e[S];
            if (n[S] ||
                r[M] ||
                (p[d] && M >= g && M < g + 16 && (p[d] >> ((M - g) >> 2)) & 1))
                continue;
            let _ = M * 3, T = i[S] * 3, E = s[_] - x, k = s[_ + 2] - b, z = s[T] - s[_], D = s[T + 2] - s[_ + 2], R = Sl(-(E * z + k * D) / (z * z + D * D + 1e-9), 0, 1), I = E + z * R, C = k + D * R, A = y + (Math.abs(t[_]) + Math.abs(t[_ + 2])) * u;
            I * I + C * C < A * A && ((c[m] = S), (f[m++] = d));
        }
    }
    return m;
}
function $_(s, t, e, i, n, r, o, a, l, h, c, f, u, p, g, m, d) {
    let v = -1;
    for (let x = 0; x < g; x++) {
        let b = u[x];
        if (l[b])
            continue;
        let y = p[x] * Co, w = o[b], S = a[b], M = w * 3, _ = S * 3, T = s[M] - f[y], E = s[M + 2] - f[y + 1], k = s[_] - s[M], z = s[_ + 2] - s[M + 2], D = k * k + z * z;
        if (D < 1e-5)
            continue;
        let R = -(T * k + E * z) / D;
        if (R < 0.02 || R > 0.98)
            continue;
        let I = T + k * R, C = E + z * R, A = h[b], L = f[y + 4] + A, O = I * I + C * C;
        if (O >= L * L)
            continue;
        let N = s[M + 1] + (s[_ + 1] - s[M + 1]) * R, H = f[y + 2] + f[y + 3] + A - N;
        if (H <= 0 || N < f[y + 2] - 0.3)
            continue;
        let q = Math.sqrt(O) + 1e-9, K = I / q, W = 0, Y = C / q, j = L - q;
        H < j && H < 0.25 && ((K = Y = 0), (W = 1), (j = H));
        let Z = 1 - R, $ = r[w], Q = r[S], J = f[y + 8] > 0 ? 1 / f[y + 5] : 0, lt = Math.max(Z * Z * $ + R * R * Q, 0.07 * ($ + Q)) + J, et = j / lt, B = (s[M] - t[M]) * Z + (s[_] - t[_]) * R, xt = (s[M + 1] - t[M + 1]) * Z + (s[_ + 1] - t[_ + 1]) * R, yt = (s[M + 2] - t[M + 2]) * Z + (s[_ + 2] - t[_ + 2]) * R, it = B * K + xt * W + yt * Y;
        ((B -= it * K), (xt -= it * W), (yt -= it * Y));
        let at = Math.sqrt(B * B + xt * xt + yt * yt), dt = at > 1e-9 ? Math.min(m * et, at / lt) / at : 0, ft = K * et - B * dt, Vt = W * et - xt * dt, It = Y * et - yt * dt;
        if (((s[M] += ft * Z * $),
            (s[M + 1] += Vt * Z * $),
            (s[M + 2] += It * Z * $),
            (s[_] += ft * R * Q),
            (s[_ + 1] += Vt * R * Q),
            (s[_ + 2] += It * R * Q),
            (c[w] = c[S] = 1),
            (v = p[x]),
            J > 0)) {
            ((f[y] -= ft * J),
                (f[y + 1] -= It * J),
                (f[y + 6] -= ft * J * d),
                (f[y + 7] -= It * J * d));
            continue;
        }
        let G = Z * d, P = R * d, F = et * d;
        ((e[M] += ft * G),
            (e[M + 1] += Vt * G),
            (e[M + 2] += It * G),
            (e[_] += ft * P),
            (e[_ + 1] += Vt * P),
            (e[_ + 2] += It * P),
            (i[M] += K * et * G),
            (i[M + 1] += W * et * G),
            (i[M + 2] += Y * et * G),
            (i[_] += K * et * P),
            (i[_ + 1] += W * et * P),
            (i[_ + 2] += Y * et * P),
            (n[0] += K * F),
            (n[1] += W * F),
            (n[2] += Y * F));
    }
    return v;
}
function q0(s, t, e, i, n, r, o, a) {
    let l = e * i, h = 0, c = 0, f = 0, u = 0, p = 0, g = 0, m = 0, d = 0, v = 0;
    for (let b = 0; b < 2; b++)
        for (let y = 0; y < i; y++)
            for (let w = 0; w < e; w++) {
                let S = (t + w + e * y + l * (b ? o : r)) * 3, M = s[S], _ = s[S + 1], T = s[S + 2], E = b * 2 - 1;
                ((m += M),
                    (d += _),
                    (v += T),
                    (u += M * E),
                    (p += _ * E),
                    (g += T * E),
                    w === 0
                        ? ((h -= M), (c -= _), (f -= T))
                        : w === e - 1 && ((h += M), (c += _), (f += T)));
            }
    let x = 1 / Math.sqrt(h * h + c * c + f * f + 1e-12);
    ((h *= x),
        (c *= x),
        (f *= x),
        (x = h * u + c * p + f * g),
        (u -= h * x),
        (p -= c * x),
        (g -= f * x),
        (x = 1 / Math.sqrt(u * u + p * p + g * g + 1e-12)),
        (u *= x),
        (p *= x),
        (g *= x),
        (x = 1 / (2 * l)),
        (m *= x),
        (d *= x),
        (v *= x),
        (a[0] = m),
        (a[1] = d),
        (a[2] = v),
        (a[3] = h),
        (a[4] = c),
        (a[5] = f),
        (a[6] = p * f - g * c),
        (a[7] = g * h - u * f),
        (a[8] = u * c - p * h),
        (a[9] = u),
        (a[10] = p),
        (a[11] = g));
    for (let b = 0; b < e; b++) {
        let y = 0, w = 0;
        for (let S = 0; S < i; S++) {
            let M = (t + b + e * S + l * (n - 1)) * 3, _ = (t + b + e * S) * 3;
            ((y += (s[M] - m) * u + (s[M + 1] - d) * p + (s[M + 2] - v) * g),
                (w += (s[_] - m) * u + (s[_ + 1] - d) * p + (s[_ + 2] - v) * g));
        }
        ((a[14 + b] = y / i), (a[14 + e + b] = w / i));
    }
}
__ctx.q0 = q0;
function tE(s, t, e, i, n, r, o, a, l, h, c, f, u) {
    let p = o * a, g = f[12], m = f[13];
    for (let d = 0; d < i.length; d++) {
        let v = i[d], x = v * 3;
        if (e[v])
            continue;
        let b = s[x] - f[0], y = s[x + 1] - f[1], w = s[x + 2] - f[2], S = b * f[3] + y * f[4] + w * f[5];
        if (S > g + u || S < -g - u)
            continue;
        let M = b * f[6] + y * f[7] + w * f[8];
        if (M > m + u || M < -m - u)
            continue;
        let _ = b * f[9] + y * f[10] + w * f[11], T = Sl((S / g + 1) / 2, 0, 1) * (o - 1), E = Math.min(o - 2, Math.floor(T)), k = T - E, z = f[14 + E] * (1 - k) + f[15 + E] * k + u, D = f[14 + o + E] * (1 - k) + f[15 + o + E] * k - u;
        if (_ > z || _ < D)
            continue;
        let R = n[d], I = 9, C = 0;
        if ((R & 1 && ((I = z - _), (C = 1)),
            R & 2 && _ - D < I && ((I = _ - D), (C = 2)),
            R & 4 && g + u - S < I && ((I = g + u - S), (C = 4)),
            R & 8 && S + g + u < I && ((I = S + g + u), (C = 8)),
            R & 16 && m + u - M < I && ((I = m + u - M), (C = 16)),
            R & 32 && M + m + u < I && ((I = M + m + u), (C = 32)),
            !C))
            continue;
        I > 0.08 && (I = 0.08);
        let A = C < 4 ? 9 : C < 16 ? 3 : 6, L = C === 2 || C === 8 || C === 32 ? -1 : 1, O = f[A] * L, N = f[A + 1] * L, H = f[A + 2] * L, q = Sl((M / m + 1) / 2, 0, 1), K = Sl(_ / Math.max(0.02, z - D) + 0.5, 0, 1), W = 0, Y = 0, j = 0, Z = 0, $ = k, Q = q;
        C < 4
            ? ((W = r + E + (C === 1 ? p * (l - 1) : 0)),
                (Y = W + 1),
                (j = W + o * (a - 1)),
                (Z = j + 1))
            : C < 16
                ? ((W = r + (C === 4 ? o - 1 : 0) + p * h),
                    (Y = W + p * (c - h)),
                    (j = W + o * (a - 1)),
                    (Z = Y + o * (a - 1)),
                    ($ = K))
                : ((W = r + E + p * h + (C === 16 ? o * (a - 1) : 0)),
                    (Y = W + 1),
                    (j = W + p * (c - h)),
                    (Z = j + 1),
                    (Q = K));
        let J = (1 - $) * (1 - Q), lt = $ * (1 - Q), et = (1 - $) * Q, B = $ * Q, xt = I /
            (t[v] +
                J * J * t[W] +
                lt * lt * t[Y] +
                et * et * t[j] +
                B * B * t[Z]), yt = xt * t[v];
        ((s[x] += O * yt),
            (s[x + 1] += N * yt),
            (s[x + 2] += H * yt),
            (yt = -xt * J * t[W]),
            (W *= 3),
            (s[W] += O * yt),
            (s[W + 1] += N * yt),
            (s[W + 2] += H * yt),
            (yt = -xt * lt * t[Y]),
            (Y *= 3),
            (s[Y] += O * yt),
            (s[Y + 1] += N * yt),
            (s[Y + 2] += H * yt),
            (yt = -xt * et * t[j]),
            (j *= 3),
            (s[j] += O * yt),
            (s[j + 1] += N * yt),
            (s[j + 2] += H * yt),
            (yt = -xt * B * t[Z]),
            (Z *= 3),
            (s[Z] += O * yt),
            (s[Z + 1] += N * yt),
            (s[Z + 2] += H * yt));
    }
}
function eE(s, t, e, i, n, r, o, a, l, h) {
    for (let c = 0; c < e; c++) {
        let f = (t + c) * 3, u = s[f] - a, p = s[f + 1] - l, g = s[f + 2] - h, m = o[2] * u + o[5] * p + o[8] * g, d = i[c] - m;
        if ((d > 0 &&
            ((s[f] += o[2] * d), (s[f + 1] += o[5] * d), (s[f + 2] += o[8] * d)),
            n[c * 2] > 90 || m > r))
            continue;
        let v = o[0] * u + o[3] * p + o[6] * g - n[c * 2], x = o[1] * u + o[4] * p + o[7] * g - n[c * 2 + 1];
        ((v = v > 0.05 ? 0.05 - v : v < -0.05 ? -0.05 - v : 0),
            (x = x > 0.04 ? 0.04 - x : 0),
            (v !== 0 || x !== 0) &&
                ((s[f] += o[0] * v + o[1] * x),
                    (s[f + 1] += o[3] * v + o[4] * x),
                    (s[f + 2] += o[6] * v + o[7] * x)));
    }
}
function C2(s, t, e, i, n, r, o, a, l, h, c, f, u) {
    let p = o * 3, g = s[p] - t[p], m = s[p + 1] - t[p + 1], d = s[p + 2] - t[p + 2], v = g * a + m * l + d * h;
    ((g -= v * a), (m -= v * l), (d -= v * h));
    let x = Math.sqrt(g * g + m * m + d * d), b = x > 1e-9 ? Math.min(1, (f * c) / x) : 0, y = a * c - g * b, w = l * c - m * b, S = h * c - d * b, M = r[o] * u, _ = a * c * M, T = l * c * M, E = h * c * M;
    ((s[p] += y),
        (s[p + 1] += w),
        (s[p + 2] += S),
        (e[p] += y * M),
        (e[p + 1] += w * M),
        (e[p + 2] += S * M),
        (i[p] += _),
        (i[p + 1] += T),
        (i[p + 2] += E),
        (n[0] += _),
        (n[1] += T),
        (n[2] += E));
}
function iE(s, t, e, i, n, r, o, a, l, h, c, f) {
    let u = r * 3, p = i[n + 5], g = (h * p) / (p + e[r]), m = s[u] - t[u], d = s[u + 1] - t[u + 1], v = s[u + 2] - t[u + 2], x = m * o + d * a + v * l;
    ((m -= x * o), (d -= x * a), (v -= x * l));
    let b = Math.sqrt(m * m + d * d + v * v), y = b > 1e-9 ? Math.min(1, (c * g) / b) : 0, w = o * g - m * y, S = a * g - d * y, M = l * g - v * y, _ = (w * e[r]) / p, T = (M * e[r]) / p;
    ((s[u] += w),
        (s[u + 1] += S),
        (s[u + 2] += M),
        (i[n] -= _),
        (i[n + 1] -= T),
        (i[n + 6] -= _ * f),
        (i[n + 7] -= T * f));
}
function nE(s, t, e, i, n, r, o, a, l, h, c, f, u, p) {
    let g = -1;
    for (let m = 0; m < f; m++) {
        let d = h[m], v = c[m] * Co, x = d * 3, b = o[d], y = l[v + 2], w = s[x] - l[v], S = s[x + 2] - l[v + 1], M = b + l[v + 4], _ = w * w + S * S;
        if (_ >= M * M)
            continue;
        let T = y + l[v + 3] + b - s[x + 1];
        if (T <= 0 || s[x + 1] < y - 0.3)
            continue;
        let E = Math.sqrt(_) + 1e-9, k = w / E, z = 0, D = S / E, R = M - E;
        (T < R && T < 0.25 && ((k = D = 0), (z = 1), (R = T)),
            l[v + 8] > 0
                ? iE(s, t, r, l, v, d, k, z, D, R, u, p)
                : C2(s, t, e, i, n, r, d, k, z, D, R, u, p),
            (a[d] = 1),
            (g = c[m]));
    }
    return g;
}
function sE(s, t, e, i, n, r, o, a, l, h, c, f, u, p, g, m, d, v, x) {
    let b = !1;
    for (let y = 0; y < x; y++)
        if (h[y]) {
            let w = y * 3, S = y * 4, M = l[S + 3] +
                o[y] -
                (s[w] * l[S] + s[w + 1] * l[S + 1] + s[w + 2] * l[S + 2]);
            if (M > 0) {
                let _ = c[y], T = g[_] * (f[y] === 3 ? m : 1) * d * u[y] * (1 + M * 12);
                (C2(s, t, e, i, n, r, y, l[S], l[S + 1], l[S + 2], M < T ? M : T, p[_], v),
                    (b = !0),
                    (a[y] = 2));
            }
        }
    return b;
}
function rE(s, t, e, i, n, r, o) {
    for (let a = 0; a < o; a++) {
        if (i[a] === 0 || n[a])
            continue;
        let l = a * 3;
        ((e[l] = (s[l] - t[l]) * r),
            (e[l + 1] = (s[l + 1] - t[l + 1]) * r),
            (e[l + 2] = (s[l + 2] - t[l + 2]) * r));
    }
}
function oE(s, t, e, i, n) {
    for (let r = 0; r < n; r++) {
        if (t[r] === 0 || e[r])
            continue;
        let o = r * 3, a = s[o] * s[o] + s[o + 1] * s[o + 1] + s[o + 2] * s[o + 2];
        if (a > i * i) {
            let l = i / Math.sqrt(a);
            ((s[o] *= l), (s[o + 1] *= l), (s[o + 2] *= l));
        }
    }
}
function aE(s, t, e, i, n, r, o, a, l, h, c, f, u) {
    let p = 0, g = !1;
    for (let m = 0; m < l; m++) {
        if (a[m] || i[m] === 5)
            continue;
        let d = t[m] * 3, v = e[m] * 3, x = s[v] - s[d], b = s[v + 1] - s[d + 1], y = s[v + 2] - s[d + 2], w = Math.sqrt(x * x + b * b + y * y), S = w - n[m];
        if (i[m] === 6) {
            S < -h && ((n[m] = Math.max(w + h, r[m] * __ctx.BODY_CONTACT_PARAMS.tyre.flat)), (g = !0));
            continue;
        }
        if (i[m] === 4) {
            (S > h || S < -h) &&
                ((n[m] = Sl(S > 0 ? w - h : w + h, r[m] * 0.2, r[m] * 1.3)),
                    (g = !0));
            continue;
        }
        if (S > h)
            ((n[m] = w - h),
                (g = !0),
                n[m] > r[m] * (1 + (i[m] === 1 ? c : f)) && ((a[m] = 1), p++),
                (o[m] += (S - h) / r[m]));
        else if (S < -h)
            ((n[m] = Math.max(w + h, r[m] * 0.12)),
                (o[m] -= (S + h) / r[m]),
                (g = !0));
        else
            continue;
        !a[m] && o[m] > u[i[m]] && ((a[m] = 1), p++);
    }
    return g ? p : -1;
}
function lE(s, t, e, i, n, r, o, a, l, h) {
    let c = !1;
    for (let f = 0; f < t.length; f++) {
        let u = t[f], p = u * 3, g = s[p] - o, m = s[p + 1] - a, d = s[p + 2] - l, v = r[0] * g + r[3] * m + r[6] * d, x = r[1] * g + r[4] * m + r[7] * d, b = r[2] * g + r[5] * m + r[8] * d, y = v - e[p], w = x - e[p + 1], S = b - e[p + 2], M = Math.sqrt(y * y + w * w + S * S);
        if (M > h) {
            let _ = (M - h) / M, T = e[p] + y * _ - i[p], E = e[p + 1] + w * _ - i[p + 1], k = e[p + 2] + S * _ - i[p + 2], z = Math.sqrt(T * T + E * E + k * k);
            if (z > n[u]) {
                let D = n[u] / z;
                ((T *= D), (E *= D), (k *= D));
            }
            ((e[p] = i[p] + T),
                (e[p + 1] = i[p + 1] + E),
                (e[p + 2] = i[p + 2] + k),
                (c = !0));
        }
    }
    return c;
}
function cE(s, t, e, i, n, r, o, a, l, h, c, f) {
    let u = 0, p = 0, g = n[0], m = n[1], d = n[2], v = n[9], x = n[10], b = n[11];
    for (let y = 0; y < c; y++) {
        let w = y * 3, S = t[w], M = t[w + 1], _ = t[w + 2], T = 1, E = s[w] - S, k = s[w + 1] - M, z = s[w + 2] - _, D = e[w] - g, R = e[w + 1] - m, I = e[w + 2] - d;
        for (let C = 0; C < 2; C++) {
            C && ((S = E * T), (M = k * T), (_ = z * T));
            let A = Math.sqrt(S * S + M * M + _ * _);
            if (A < 1e-6) {
                if (!C)
                    break;
                continue;
            }
            p += 1 - C;
            let L = S / A, O = M / A, N = _ / A, H = (n[3] + n[7] * I - n[8] * R) * L +
                (n[4] + n[8] * D - n[6] * I) * O +
                (n[5] + n[6] * R - n[7] * D) * N, q = R * N - I * O, K = I * L - D * N, W = D * O - R * L, Y = q * r[0] + K * r[3] + W * r[6], j = q * r[1] + K * r[4] + W * r[7], Z = q * r[2] + K * r[5] + W * r[8], $ = l + (Y * Y) / v + (j * j) / x + (Z * Z) / b, Q = Math.max(0, (C ? -H : -H * (1 + (H < -2 ? h : 0)) + 0.1) / $), J = A > Q ? Q / A : 1;
            if (((S *= J), (M *= J), (_ *= J), C || (T = J), J === 0)) {
                if (!C)
                    break;
                continue;
            }
            ((n[3] += S * l), (n[4] += M * l), (n[5] += _ * l));
            let lt = R * _ - I * M, et = I * S - D * _, B = D * M - R * S, xt = (lt * r[0] + et * r[3] + B * r[6]) / v, yt = (lt * r[1] + et * r[4] + B * r[7]) / x, it = (lt * r[2] + et * r[5] + B * r[8]) / b;
            ((n[6] += xt * r[0] + yt * r[1] + it * r[2]),
                (n[7] += xt * r[3] + yt * r[4] + it * r[5]),
                (n[8] += xt * r[6] + yt * r[7] + it * r[8]));
            let at = Math.sqrt(S * S + M * M + _ * _);
            ((i[y] += at),
                (u += at),
                (o[0] += e[w] * at),
                (o[1] += e[w + 1] * at),
                (o[2] += e[w + 2] * at),
                (a[0] += S),
                (a[1] += M),
                (a[2] += _));
        }
    }
    return ((f[0] = p), u);
}
function hE(s, t, e, i, n, r, o, a, l) {
    for (let h = 0; h < l; h++) {
        if (i[h])
            continue;
        let c = h * 3, f = s[c] - r, u = s[c + 1] - o, p = s[c + 2] - a;
        ((e[c] = n[0] * f + n[3] * u + n[6] * p - t[c]),
            (e[c + 1] = n[1] * f + n[4] * u + n[7] * p - t[c + 1]),
            (e[c + 2] = n[2] * f + n[5] * u + n[8] * p - t[c + 2]));
    }
}
function fE(s) {
    let t = s.wheelbase / 2, e = s.body.W / 2, i = s.body.H, n = s.diff.split === 0, r = s.body.L / 2, o = (a, l, h, c, f, u) => ({
        min: [a - c, l - f, h - u],
        max: [a + c, l + f, h + u],
    });
    return {
        cell: { min: [-e + 0.06, 0.16, -t + 0.28], max: [e - 0.06, i, t - 0.52] },
        parts: {
            engine: {
                mass: 135,
                kind: "solid",
                box: n
                    ? o(0, 0.5, t - 0.12, 0.24, 0.24, 0.3)
                    : o(-0.1, 0.52, t + 0.1, 0.36, 0.24, 0.22),
            },
            gearbox: {
                mass: 48,
                kind: "solid",
                box: n
                    ? o(0, 0.36, t - 0.62, 0.15, 0.14, 0.28)
                    : o(0.38, 0.4, t + 0.06, 0.16, 0.17, 0.2),
            },
            radiator: {
                mass: 7,
                kind: "solid",
                box: o(0, 0.48, r - 0.3, 0.33, 0.2, 0.03),
            },
            intercooler: {
                mass: 6,
                kind: "solid",
                box: o(0, 0.36, r - 0.2, 0.32, 0.12, 0.04),
            },
            battery: {
                mass: 12,
                kind: "solid",
                box: o(-0.45, 0.55, -t + 0.1, 0.12, 0.1, 0.09),
            },
            fuel_cell: {
                mass: 40,
                kind: "solid",
                box: o(0, 0.42, -t - 0.12, 0.34, 0.16, 0.24),
            },
        },
    };
}
__ctx.DamageBeamGraph = class {
    constructor(t, e) {
        ((this.car = t), (this.spec = e = e && e.cell ? e : fE(t)));
        let i = [], n = [], r = t.body, o = __ctx.BODY_CONTACT_PARAMS.node.r, a = __ctx.BODY_CONTACT_PARAMS.node.step, l = r.L / 2, h = r.W / 2, c = r.H, f = t.wheelbase / 2, u = e.cell.max[2], p = e.cell.min[2], g = e.parts || {}, m = g.bumper_F ? g.bumper_F.box.max[2] - 0.03 : l, d = g.bumper_R ? g.bumper_R.box.min[2] + 0.02 : -l, v = (R, I, C, A, L, O, N = __ctx.BODY_CONTACT_PARAMS.node.mass, H = o) => (i.push({ x: R, y: I, z: C, kind: A, zone: L, S: O, m: N, r: H }),
            i.length - 1), x = ["engine", "gearbox"]
            .filter((R) => g[R] && g[R].box)
            .map((R) => {
            let I = g[R], C = I.core || I.box, A = C.min, L = C.max, O = L[2] - A[2];
            return {
                name: R,
                q: I,
                a: A,
                b: L,
                block: (I.core && I.core.block) ||
                    (R === "engine"
                        ? [A[2] + O * 0.3, L[2] - O * 0.3]
                        : [A[2], L[2]]),
            };
        }), b = (R, I, C, A, L, O) => {
            let N = Math.abs(R - I), H = Math.max(3, Math.round(N / a)), q = Math.sign(R - I), K = i.length, W = q * f;
            for (let Y = 0; Y <= H; Y++) {
                let j = Y / H, Z = R + (I - R) * j, $ = 1 - 0.16 * (1 - Math.min(1, Y / 2)) ** 2;
                for (let Q = -O; Q <= O; Q++)
                    for (let J = 0; J < L.length; J++) {
                        let lt = (Q / O) * (h - o) * $, et = O - Math.abs(Q), B = J === L.length - 1, xt, yt = L[J][0] + (L[J][1] - L[J][0]) * j, it = o, at = Math.abs(Z - W) < 0.24;
                        if ((et
                            ? B
                                ? (xt = A.top * (1 + j))
                                : et === 1
                                    ? (xt = k2(A.crash, at ? A.tower : A.rail, Math.min(1, j * 2.2)))
                                    : (xt = A.crash * (0.55 + 0.8 * j))
                            : (xt = A.side * (1 + 0.5 * j)),
                            O > 2 && (xt *= et === 1 ? __ctx.BODY_CONTACT_PARAMS.fine.rail : __ctx.BODY_CONTACT_PARAMS.fine.rest),
                            Y === 0 &&
                                (xt = Math.min(xt, A.tip * (et === 1 ? 1.6 : 1) * (O > 2 ? __ctx.BODY_CONTACT_PARAMS.fine.tip : 1))),
                            !et && J === 0 && Math.abs(Z - W) < 0.34))
                            continue;
                        let dt = Y < H &&
                            x.find((ft) => lt > ft.a[0] - 0.04 &&
                                lt < ft.b[0] + 0.04 &&
                                Z > ft.a[2] - 0.05 &&
                                Z < ft.b[2] + 0.05);
                        if (dt)
                            if (B)
                                yt = Math.max(yt, dt.b[1] + 0.06);
                            else {
                                if (J)
                                    continue;
                                ((yt = Math.min(yt, dt.a[1] - 0.05)), (it = 0.07));
                            }
                        v(lt, yt, Z, Y === H ? Bi.FIXED : Bi.FREE, Y === H ? __ctx.Ii.CELL : C, xt, __ctx.BODY_CONTACT_PARAMS.node.mass * (O > 2 ? __ctx.BODY_CONTACT_PARAMS.fine.mass : 1), it);
                    }
            }
            y(K, i.length, a * 1.78);
        }, y = (R, I, C, A = 0, L = 0, O) => {
            for (let N = R; N < I; N++)
                for (let H = L ? A : N + 1; H < (L || I); H++) {
                    let q = i[N], K = i[H];
                    if (N === H || (q.kind === Bi.FIXED && K.kind === Bi.FIXED))
                        continue;
                    let W = Math.hypot(q.x - K.x, q.y - K.y, q.z - K.z);
                    if (W > C * (Math.abs(q.x - K.x) > 0.3 ? 1.35 : 1) ||
                        (O && !O(q, K)))
                        continue;
                    let Y = Math.abs(q.z - K.z) / W, j = ((q.S + K.S) / 2) *
                        (0.45 + 0.55 * Y) *
                        (1 - (__ctx.BODY_CONTACT_PARAMS.shear * 2 * Y * Math.abs(q.x - K.x)) / W);
                    n.push([N, H, W, j, 0]);
                }
        };
        (b(m - o, u, __ctx.Ii.FRONT, __ctx.BODY_CONTACT_PARAMS.front, [
            [0.3, 0.3],
            [0.52, 0.54],
            [0.68, 0.84],
        ], 3),
            (this.nFront = i.length),
            b(d + o, p, __ctx.Ii.REAR, __ctx.BODY_CONTACT_PARAMS.rear, [
                [0.34, 0.32],
                [0.58, 0.58],
                [0.82, 0.9],
            ], 2));
        let w = Math.max(3, Math.round((u - p) / 0.27));
        for (let R of [1, -1]) {
            let I = i.length;
            for (let C = 0; C <= w; C++)
                for (let [A, L, O, N] of [
                    [0.27, __ctx.BODY_CONTACT_PARAMS.sill, 0, __ctx.BODY_CONTACT_PARAMS.cell.sill],
                    [0.52, __ctx.BODY_CONTACT_PARAMS.door, 0, __ctx.BODY_CONTACT_PARAMS.cell.door],
                    [
                        0.8,
                        __ctx.BODY_CONTACT_PARAMS.shoulder,
                        0.02,
                        C > 0 && C < w ? __ctx.BODY_CONTACT_PARAMS.cell.belt : __ctx.BODY_CONTACT_PARAMS.cell.shoulder,
                    ],
                ]) {
                    let H = p + ((u - p) * C) / w, q = v(R * (h - o - O), A, H, Bi.FREE, R > 0 ? __ctx.Ii.DOOR_L : __ctx.Ii.DOOR_R, L);
                    i[q].cap = N;
                }
            y(I, i.length, 0.42);
        }
        {
            let R = i.length, I = p + 0.02, C = u - 0.62, A = c - o;
            for (let L = 0; L <= 3; L++)
                for (let O of [-0.5, 0, 0.5]) {
                    let N = v(O * (h / 0.9), A - (L === 3 ? 0.03 : 0) - (L === 0 ? 0.05 : 0), k2(I, C, L / 3), Bi.FREE, __ctx.Ii.ROOF, __ctx.BODY_CONTACT_PARAMS.roof);
                    i[N].cap = __ctx.BODY_CONTACT_PARAMS.cell.roof;
                }
            for (let L of [1, -1])
                for (let O of [u - 0.28, p - 0.02]) {
                    let N = v(L * (h * 0.72), c * 0.5 + 0.38, O, Bi.FREE, __ctx.Ii.ROOF, __ctx.BODY_CONTACT_PARAMS.pillar);
                    i[N].cap = __ctx.BODY_CONTACT_PARAMS.cell.shoulder;
                }
            y(R, i.length, 0.55);
        }
        for (let R = 0, I = i.length; R < I; R++)
            i[R].cap && (i[R].capS = i[R].S);
        this.wheel = [];
        let S = t.wheel.radius;
        for (let R = 0; R < 4; R++) {
            let I = R < 2, C = R & 1 ? -1 : 1, A = C * ((I ? t.trackF : t.trackR) / 2 + t.wheel.width * 0.28), L = I ? f : -f, O = (I ? t.wheel.unsprungF : t.wheel.unsprungR) / 4, N = S - 0.1, H = i.length;
            for (let [J, lt] of [
                [0, N],
                [0, -N],
                [N, 0],
                [-N, 0],
            ])
                v(A, S + J, L + lt, Bi.WHEEL, __ctx.Ii.WHEEL, __ctx.BODY_CONTACT_PARAMS.hubK, O, 0.1);
            for (let J = 0; J < 4; J++)
                for (let lt = J + 1; lt < 4; lt++) {
                    let et = i[H + J], B = i[H + lt];
                    n.push([
                        H + J,
                        H + lt,
                        Math.hypot(et.y - B.y, et.z - B.z),
                        __ctx.BODY_CONTACT_PARAMS.hubK,
                        0,
                    ]);
                }
            let q = [], K = C * 0.36, W = C * (Math.abs(A) - 0.24), Y = e.susp && e.susp[["FL", "FR", "RL", "RR"][R]], j = Y ? Y.armIn[0] : [K, 0.24, L + 0.2], Z = Y ? Y.armIn[1] : [K, 0.24, L - 0.2], $ = Y ? Y.strutTop : [W, 0.74, L], Q = Y ? Y.rodIn : [K, 0.32, L - 0.24];
            for (let [J, lt, et, B, xt, yt] of [
                ["arm", 3, ...j, __ctx.BODY_CONTACT_PARAMS.arm],
                ["arm", 3, ...Z, __ctx.BODY_CONTACT_PARAMS.arm],
                ["strut", 2, ...$, __ctx.BODY_CONTACT_PARAMS.strut],
                ["arm", 0, K, 0.3, L + 0.22, __ctx.BODY_CONTACT_PARAMS.arm * 0.55],
                ["rod", Q[2] < L ? 1 : 0, ...Q, __ctx.BODY_CONTACT_PARAMS.rod],
                ["arm", 2, K, 0.6, L, __ctx.BODY_CONTACT_PARAMS.arm * 0.4],
                ["rod", 0, W, 0.56, L + 0.1, __ctx.BODY_CONTACT_PARAMS.rod],
                ["rod", 1, W, 0.56, L - 0.1, __ctx.BODY_CONTACT_PARAMS.rod],
            ]) {
                let it = i
                    .slice(0, H)
                    .map((at, dt) => [dt, Math.hypot(at.x - et, at.y - B, at.z - xt)])
                    .filter(([at]) => i[at].kind !== Bi.WHEEL && i[at].zone !== __ctx.Ii.ROOF)
                    .sort((at, dt) => at[1] - dt[1])
                    .slice(0, 2);
                for (let [at] of it) {
                    let dt = i[H + lt], ft = i[at];
                    (q.push({ kind: J, beam: n.length }),
                        n.push([
                            H + lt,
                            at,
                            Math.hypot(dt.x - ft.x, dt.y - ft.y, dt.z - ft.z),
                            yt * 0.5,
                            1,
                        ]));
                }
            }
            this.wheel.push({
                first: H,
                links: q,
                x: A,
                z: L,
                dx: 0,
                dy: 0,
                dz: 0,
                toe: 0,
                camber: 0,
                state: 0,
                torn: 0,
            });
        }
        this.solids = [];
        let M = (R, I) => Math.hypot(i[R].x - i[I].x, i[R].y - i[I].y, i[R].z - i[I].z);
        for (let { name: R, q: I, a: C, b: A, block: L } of x) {
            let O = R === "engine", N = O ? [C[0], (C[0] + A[0]) / 2, A[0]] : [C[0], A[0]], H = [C[1], A[1]], q = [...L];
            (L[0] - C[2] > 0.05 && q.unshift(C[2]),
                A[2] - L[1] > 0.05 && q.push(A[2]));
            let K = N.length, W = 2, Y = q.length, j = q.indexOf(L[0]), Z = q.indexOf(L[1]), $ = I.mass || 60, Q = (Y - 2) * K * W, J = K * W * 2 + 1, lt = Q ? ($ * __ctx.BODY_CONTACT_PARAMS.lump.soft) / Q : 0, et = ($ - lt * Q) / J, B = i.length, xt = (P) => P === j || P === Z, yt = [];
            for (let P = 0; P < Y; P++)
                for (let F of H)
                    for (let X of N)
                        v(X, F, q[P], Bi.SOLID, __ctx.Ii.SOLID, 0, xt(P) ? et : lt, 0.03);
            let it = v((N[0] + N[K - 1]) / 2, (H[0] + H[1]) / 2, (L[0] + L[1]) / 2, Bi.SOLID, __ctx.Ii.SOLID, 0, et, 0.03), at = i.length - B, dt = (P) => Math.floor((P - B) / (K * W));
            for (let P = B; P < it; P++) {
                xt(dt(P)) && n.push([P, it, M(P, it), __ctx.BODY_CONTACT_PARAMS.lump.cast, 5]);
                for (let F = P + 1; F < it; F++) {
                    let X = dt(P), tt = dt(F), ot = Math.abs(((P - B) % K) - ((F - B) % K));
                    if (tt - X > 1 || ot > 1)
                        continue;
                    let wt = xt(X) && xt(tt);
                    n.push([
                        P,
                        F,
                        M(P, F),
                        wt ? __ctx.BODY_CONTACT_PARAMS.lump.cast : __ctx.BODY_CONTACT_PARAMS.lump.rest,
                        wt ? 5 : 4,
                    ]);
                }
            }
            let ft = I.mounts && I.mounts.length
                ? I.mounts.reduce((P, F) => P + Math.min(F.strength, 40), 0) *
                    1e3 *
                    __ctx.BODY_CONTACT_PARAMS.mount.k
                : __ctx.BODY_CONTACT_PARAMS.mount[R] * 2.5, Vt = [];
            for (let P of [j, Z])
                for (let F of [0, K - 1])
                    Vt.push(B + F + K * W * P, B + F + K + K * W * P);
            for (let P of Vt)
                for (let [F, X] of i
                    .slice(0, B)
                    .map((tt, ot) => [ot, M(ot, P)])
                    .filter(([tt]) => i[tt].kind < Bi.SOLID &&
                    (i[tt].zone === __ctx.Ii.FRONT ||
                        i[tt].zone === __ctx.Ii.REAR ||
                        i[tt].zone === __ctx.Ii.CELL))
                    .sort((tt, ot) => tt[1] - ot[1])
                    .slice(0, 2))
                    (yt.push(n.length), n.push([P, F, X, ft / (Vt.length * 2), 2]));
            let It = new Float64Array(14 + K * 2);
            ((It[12] = (A[0] - C[0]) / 2), (It[13] = (A[1] - C[1]) / 2));
            let G = (P) => Math.min(u + 0.02, P);
            this.solids.push({
                name: R,
                node: it,
                first: B,
                n: at,
                nx: K,
                ny: W,
                nz: Y,
                k0: j,
                k1: Z,
                H: It,
                X: Float64Array.from(N),
                Y: Float64Array.from(H),
                Z: Float64Array.from(q),
                stop: Float64Array.from({ length: at }, (P, F) => {
                    let X = i[B + F].z;
                    return (X < u ? X - __ctx.BODY_CONTACT_PARAMS.lump.slide : G(X)) - t.cg.z;
                }),
                zc: u - t.cg.z,
                tun: Float64Array.from({ length: at * 2 }, (P, F) => {
                    let X = i[B + (F >> 1)];
                    return X.z >= u ? 99 : F & 1 ? X.y - t.cg.y : X.x;
                }),
                beams: yt,
                loose: !1,
                out: !1,
            });
        }
        if (this.solids.length > 1) {
            let [R, I] = this.solids, C = e.parts.gearbox.mounts &&
                e.parts.gearbox.mounts.find((L) => L.to === "engine"), A = (C ? C.strength : 60) * 1e3 * __ctx.BODY_CONTACT_PARAMS.lump.joint;
            for (let L = I.first; L < I.node; L++)
                for (let [O, N] of Array.from({ length: R.node - R.first }, (H, q) => [R.first + q, M(R.first + q, L)])
                    .sort((H, q) => H[1] - q[1])
                    .slice(0, 2))
                    n.push([L, O, N, A, 3]);
        }
        let _ = (this.nc = n.length);
        for (let R of this.wheel)
            for (let I = 0; I < 4; I++) {
                let C = i[R.first + I];
                for (let A = 0; A < this.wheel[0].first; A++) {
                    let L = i[A], O = (L.z - R.z) * Math.sign(R.z) < 0, N = Math.hypot(C.x - L.x, C.y - L.y, C.z - L.z);
                    L.zone === __ctx.Ii.ROOF ||
                        L.x * R.x < 0 ||
                        N > __ctx.BODY_CONTACT_PARAMS.tyre.reach ||
                        N < 0.12 ||
                        (L.kind === Bi.FIXED && Math.abs(L.x) > r.W / 2 - o - 0.02) ||
                        n.push([
                            R.first + I,
                            A,
                            Math.min(N, Math.max(C.r + L.r, O ? N - __ctx.BODY_CONTACT_PARAMS.tyre.gap : 0)),
                            O ? __ctx.BODY_CONTACT_PARAMS.tyre.yield : __ctx.BODY_CONTACT_PARAMS.tyre.outer,
                            6,
                        ]);
                }
            }
        for (let R of this.wheel)
            ((R.around = i
                .map((I, C) => C)
                .filter((I) => i[I].kind === Bi.FREE &&
                i[I].zone !== __ctx.Ii.ROOF &&
                i[I].x * R.x > 0 &&
                Math.hypot(i[I].x - R.x, i[I].z - R.z) < __ctx.BODY_CONTACT_PARAMS.tyre.around)),
                (R.crush = 0));
        let T = (this.n = i.length), E = (this.nb = n.length), k = (R) => new Float64Array(R), z = [0, t.cg.y, t.cg.z];
        ((this.rest = k(T * 3)),
            (this.p = k(T * 3)),
            (this.x = k(T * 3)),
            (this.xo = k(T * 3)),
            (this.vn = k(T * 3)),
            (this.u = k(T * 3)),
            (this.im = k(T)),
            (this.m = k(T)),
            (this.rad = k(T)),
            (this.kind = new Uint8Array(T)),
            (this.zone = new Uint8Array(T)),
            (this.cap = k(T)),
            (this.home = k(T * 3)),
            (this.capF = k(T)),
            (this.jx = k(T * 3)),
            (this.jn = k(T * 3)),
            (this.gh = k(T * 4)),
            (this.gs = new Uint8Array(T)),
            (this.gOn = new Uint8Array(T)),
            (this.touch = new Uint8Array(T)),
            (this.hit = k(T)),
            i.forEach((R, I) => {
                (this.rest.set([R.x, R.y, R.z], I * 3),
                    this.p.set([R.x - z[0], R.y - z[1], R.z - z[2]], I * 3),
                    (this.m[I] = R.m),
                    (this.im[I] = R.kind === Bi.FIXED ? 0 : 1 / R.m),
                    (this.rad[I] = R.r),
                    (this.kind[I] = R.kind),
                    (this.zone[I] = R.zone),
                    (this.cap[I] = R.cap || 0),
                    (this.capF[I] = R.capS || 0));
            }),
            this.home.set(this.p),
            (this.ba = new Int32Array(E)),
            (this.bb = new Int32Array(E)),
            (this.L0 = k(E)),
            (this.L = k(E)),
            (this.Fy = k(E)),
            (this.bk = new Uint8Array(E)),
            (this.fold = k(E)),
            (this.dead = new Uint8Array(E)),
            n.forEach(([R, I, C, A, L], O) => {
                ((this.ba[O] = R),
                    (this.bb[O] = I),
                    (this.L0[O] = this.L[O] = C),
                    (this.Fy[O] = A),
                    (this.bk[O] = L));
            }),
            (this.gone = new Uint8Array(T)),
            (this.shed = []),
            (this.nDead = 0),
            (this.cp = k(3)),
            (this.cq = k(3)),
            (this.cn = k(3)),
            (this.csum = 0),
            (this.lastOb = null),
            (this.seen = new Uint8Array(T)),
            (this.queue = new Int32Array(T)),
            (this.capL = Int32Array.from(i.map((R, I) => (R.cap ? I : -1)).filter((R) => R >= 0))));
        for (let R of this.solids) {
            let { X: I, Y: C, Z: A } = R, L = [], O = [], N = 0.02;
            (i.forEach((H, q) => {
                if (H.kind !== Bi.FREE || H.zone !== __ctx.Ii.FRONT)
                    return;
                let K = (H.z > A[A.length - 1] + N ? 1 : 0) |
                    (H.z < A[0] - N ? 2 : 0) |
                    (H.x > I[I.length - 1] + N ? 4 : 0) |
                    (H.x < I[0] - N ? 8 : 0) |
                    (H.y > C[1] + N ? 16 : 0) |
                    (H.y < C[0] - N ? 32 : 0);
                K && (L.push(q), O.push(K));
            }),
                (R.list = Int32Array.from(L)),
                (R.side = Uint8Array.from(O)));
        }
        this.thick = k(E);
        let D = [];
        for (let R = 0; R < E; R++) {
            let I = i[this.ba[R]], C = i[this.bb[R]], A = this.bk[R], L = I.x - C.x, O = I.z - C.z;
            A === 6 ||
                (A !== 0 && A < 4) ||
                (I.cap && C.cap && I.zone === __ctx.Ii.ROOF) ||
                L * L + O * O < 0.0025 ||
                ((this.thick[R] = A ? 0.02 : __ctx.BODY_CONTACT_PARAMS.node.span), D.push(R));
        }
        ((this.span = Int32Array.from(D)),
            (this.pn = new Int32Array(1200)),
            (this.po = new Int32Array(1200)),
            (this.sn = new Int32Array(1600)),
            (this.so = new Int32Array(1600)),
            (this.O = k(32 * Co)),
            (this.obOn = new Uint8Array(32)),
            (this.climb = new Uint8Array(32)),
            (this.B = k(12)),
            (this.out = k(1)),
            (this.R = k(9)),
            (this.snap = Float64Array.from(__ctx.BODY_CONTACT_PARAMS.snap)),
            (this.slide = Float64Array.from(__ctx.BODY_CONTACT_PARAMS.slide)),
            (this.dig = Float64Array.from(__ctx.BODY_CONTACT_PARAMS.dig)),
            (this.v0 = 0),
            (this.held = !1),
            (this.nDeadSeen = 0),
            (this.nDeadLump = 0),
            (this.sunk = k(T)),
            (this.awake = !1),
            (this.still = 0),
            (this.damaged = !1),
            (this.version = 0),
            (this.work = 0),
            (this.contacts = 0),
            (this.push = 0),
            (this.groundOn = !1),
            (this.zoneCrush = k(8)),
            (this.peak = 0),
            (this.nsol = 0),
            (this.sol = null));
    }
    repair() {
        (this.L.set(this.L0),
            this.fold.fill(0),
            this.dead.fill(0),
            this.u.fill(0),
            this.home.set(this.p),
            this.hit.fill(0));
        for (let t of this.solids)
            t.loose = t.out = !1;
        ((this.held = !1),
            this.gone.fill(0),
            (this.shed.length = 0),
            (this.nDead = this.nDeadSeen = this.nDeadLump = 0),
            (this.awake = !1),
            (this.damaged = !1),
            this.version++,
            this.measure());
    }
    mend(t, e, i) {
        let { n, nb: r, u: o, p: a, home: l, ba: h, bb: c, L: f, L0: u } = this, p = new Uint8Array(n), g = !1;
        for (let d = 0; d < n; d++)
            this.kind[d] === Bi.FREE && t.has(this.zone[d]) && (p[d] = 1);
        for (let d of e)
            for (let v = 0; v < 4; v++)
                p[this.wheel[d].first + v] = 1;
        for (let d of this.solids)
            i.has(d.name) &&
                (p.fill(1, d.first, d.first + d.n), (d.loose = d.out = !1));
        for (let d = 0; d < n; d++)
            if (p[d]) {
                for (let v = d * 3; v < d * 3 + 3; v++)
                    ((o[v] = 0), (l[v] = a[v]));
                ((this.gone[d] = 0), (this.hit[d] = 0));
            }
            else
                Math.abs(o[d * 3]) + Math.abs(o[d * 3 + 1]) + Math.abs(o[d * 3 + 2]) >
                    0.004 && (g = !0);
        for (let d = 0; d < r; d++) {
            let v = h[d], x = c[d], b = v * 3, y = x * 3;
            if ((!p[v] && !p[x]) || this.gone[v] || this.gone[x])
                continue;
            let w = Math.hypot(a[b] + o[b] - a[y] - o[y], a[b + 1] + o[b + 1] - a[y + 1] - o[y + 1], a[b + 2] + o[b + 2] - a[y + 2] - o[y + 2]);
            ((f[d] = d >= this.nc || Math.abs(w / u[d] - 1) < 0.02 ? u[d] : w),
                (this.fold[d] = 0),
                (this.dead[d] = 0));
        }
        let m = 0;
        for (let d = 0; d < r; d++)
            m += this.dead[d];
        ((this.nDead = this.nDeadSeen = m),
            (this.damaged = g || m > 0),
            (this.awake = !1),
            this.version++,
            this.damaged ? this.measure() : this.repair());
    }
    wake(t) {
        if (((this.still = 0), this.awake))
            return;
        ((this.awake = !0), (this.groundOn = !1));
        let { cg: e, q: i, v: n, w: r } = t;
        ((this.v0 = Math.hypot(n[0], n[1], n[2])), this._rot(i));
        let o = this.R, a = this.x, l = this.vn, h = this.p, c = this.u;
        for (let f = 0; f < this.n; f++) {
            let u = f * 3, p = h[u] + c[u], g = h[u + 1] + c[u + 1], m = h[u + 2] + c[u + 2], d = o[0] * p + o[1] * g + o[2] * m, v = o[3] * p + o[4] * g + o[5] * m, x = o[6] * p + o[7] * g + o[8] * m;
            ((a[u] = e[0] + d),
                (a[u + 1] = e[1] + v),
                (a[u + 2] = e[2] + x),
                (l[u] = n[0] + r[1] * x - r[2] * v),
                (l[u + 1] = n[1] + r[2] * d - r[0] * x),
                (l[u + 2] = n[2] + r[0] * v - r[1] * d));
        }
    }
    clear(t) {
        let { x: e, im: i, gone: n, rad: r, ba: o, bb: a, dead: l, span: h, thick: c, } = this, { ux: f, uz: u } = t;
        if (!f && !u)
            return !1;
        let p = (g, m, d, v) => {
            let x = t.x - g, b = t.z - d, y = v * v - x * x - b * b;
            if (y <= 0 || m < t.y - 0.3 || m > t.y + t.h + v - t.r)
                return 0;
            let w = x * f + b * u;
            return Math.sqrt(w * w + y) - w;
        };
        for (let g = 0; g < 0.4;) {
            let m = 0;
            for (let d = 0; d < this.n; d++)
                i[d] > 0 &&
                    !n[d] &&
                    (m = Math.max(m, p(e[d * 3], e[d * 3 + 1], e[d * 3 + 2], t.r + r[d])));
            for (let d = 0; d < h.length; d++) {
                let v = h[d];
                if (l[v] || n[o[v]])
                    continue;
                let x = o[v] * 3, b = a[v] * 3, y = e[b] - e[x], w = e[b + 2] - e[x + 2], S = ((t.x - e[x]) * y + (t.z - e[x + 2]) * w) /
                    (y * y + w * w + 1e-9);
                S > 0.02 &&
                    S < 0.98 &&
                    (m = Math.max(m, p(e[x] + y * S, e[x + 1] + (e[b + 1] - e[x + 1]) * S, e[x + 2] + w * S, t.r + c[v])));
            }
            if (m < 1e-4)
                return !0;
            ((m += 0.002), (t.x += f * m), (t.z += u * m), (g += m));
        }
        return !1;
    }
    shift(t, e, i) {
        let n = this.x;
        for (let r = 0; r < n.length; r += 3)
            ((n[r] += t), (n[r + 1] += e), (n[r + 2] += i));
    }
    _rot(t) {
        let e = this.R, i = t[0], n = t[1], r = t[2], o = t[3];
        ((e[0] = 1 - 2 * (n * n + r * r)),
            (e[3] = 2 * (i * n + o * r)),
            (e[6] = 2 * (i * r - o * n)),
            (e[1] = 2 * (i * n - o * r)),
            (e[4] = 1 - 2 * (i * i + r * r)),
            (e[7] = 2 * (n * r + o * i)),
            (e[2] = 2 * (i * r + o * n)),
            (e[5] = 2 * (n * r - o * i)),
            (e[8] = 1 - 2 * (i * i + n * n)));
    }
    ground(t, e, i, n) {
        let { x: r, vn: o, sunk: a } = this, l = this.gh, h = !this.groundOn;
        this.groundOn = !0;
        for (let c = 0; c < this.n; c++) {
            let f = this.kind[c], u = c * 3, p = !h && this.gOn[c];
            if (((this.gOn[c] = 0),
                f === Bi.FIXED || (f === Bi.WHEEL && i > 0.45) || f === Bi.SOLID))
                continue;
            t.ground(r[u], r[u + 2], e);
            let g = (r[u + 1] - e.h) * e.ny - this.rad[c];
            if (g > 0.45)
                continue;
            ((this.gOn[c] = 1), (this.gs[c] = e.surf & 7));
            let m = 1 / Math.hypot(e.nx, e.ny, e.nz);
            ((l[c * 4] = e.nx * m),
                (l[c * 4 + 1] = e.ny * m),
                (l[c * 4 + 2] = e.nz * m),
                (a[c] = Math.max(0, p ? Math.min(a[c] - __ctx.BODY_CONTACT_PARAMS.rise * n, -g) : -g)),
                (l[c * 4 + 3] =
                    (r[u] * e.nx + e.h * e.ny + r[u + 2] * e.nz) * m - a[c]));
        }
    }
    step(t, e, i, n, r = 1) {
        let a = t / 2, l = 1 / a, h = a * a, c = -9.81 * a, f = __ctx.BODY_CONTACT_PARAMS.elastic, { n: u, nb: p, x: g, xo: m, vn: d, im: v, ba: x, bb: b, bk: y, L: w, L0: S, Fy: M, dead: _, fold: T, home: E, p: k, cap: z, capL: D, gone: R, touch: I, jx: C, jn: A, cn: L, m: O, rad: N, solids: H, O: q, B: K, } = this;
        this._rot(e.q);
        let W = this.R;
        for (let et = 0; et < 3; et++)
            ((K[et] = e.cg[et]),
                (K[et + 3] = e.v[et]),
                (K[et + 6] = e.w[et]),
                (K[et + 9] = e.I[et]));
        (C.fill(0), A.fill(0));
        let Y = !1, j = -1, Z = !1;
        n > 32 && (n = 32);
        for (let et = 0; et < n; et++) {
            let B = i[et], xt = et * Co;
            ((this.obOn[et] = B.down ? 0 : 1),
                (q[xt] = B.x),
                (q[xt + 1] = B.z),
                (q[xt + 2] = B.y),
                (q[xt + 3] = B.h || 2),
                (q[xt + 4] = B.r),
                (q[xt + 5] = B.mass || 0),
                (q[xt + 6] = B.ghost ? B.vx : 0),
                (q[xt + 7] = B.ghost ? B.vz : 0),
                (q[xt + 8] = B.ghost ? 1 : 0),
                B.ghost && (Z = !0));
        }
        let $ = n
            ? Y_(g, d, v, R, N, q, this.obOn, n, this.pn, this.po, t, u, this.climb, this.wheel[0].first)
            : 0, Q = $
            ? Q_(g, d, x, b, _, R, this.span, q, this.obOn, n, this.sn, this.so, t, this.climb, this.wheel[0].first)
            : 0;
        for (let et = 0; et < 2; et++) {
            let B = (1 - et) * a, xt = K[0] - K[3] * B, yt = K[1] - K[4] * B, it = K[2] - K[5] * B;
            K_(g, m, d, E, v, R, W, xt, yt, it, c, a, u);
            for (let dt = 0; dt < 3; dt++) {
                if ((Z_(g, x, b, v, w, S, M, T, _, p, this.nc, r, f, h, __ctx.BODY_CONTACT_PARAMS.soften, __ctx.BODY_CONTACT_PARAMS.tension, __ctx.BODY_CONTACT_PARAMS.dense, __ctx.BODY_CONTACT_PARAMS.denseK),
                    J_(g, D, E, k, z, this.capF, v, W, xt, yt, it, r, f, h),
                    dt !== 1))
                    for (let ft of H)
                        ft.out ||
                            (q0(g, ft.first, ft.nx, ft.ny, ft.nz, ft.k0, ft.k1, ft.H),
                                tE(g, v, R, ft.list, ft.side, ft.first, ft.nx, ft.ny, ft.nz, ft.k0, ft.k1, ft.H, 0.05),
                                eE(g, ft.first, ft.n, ft.stop, ft.tun, ft.zc, W, xt, yt, it));
                if ($) {
                    let ft = Math.max(nE(g, m, C, A, L, O, N, I, q, this.pn, this.po, $, __ctx.BODY_CONTACT_PARAMS.bark, l), Q
                        ? $_(g, m, C, A, L, v, x, b, _, this.thick, I, q, this.sn, this.so, Q, __ctx.BODY_CONTACT_PARAMS.bark, l)
                        : -1);
                    ft >= 0 && ((j = ft), (Y = !0));
                }
                this.groundOn &&
                    sE(g, m, C, A, L, O, N, I, this.gh, this.gOn, this.gs, this.kind, v, this.slide, this.dig, __ctx.BODY_CONTACT_PARAMS.rim, h, l, u) &&
                    (Y = !0);
            }
            rE(g, m, d, v, R, l, u);
            let at = aE(g, x, b, y, w, S, T, _, p, f, __ctx.BODY_CONTACT_PARAMS.armTear, __ctx.BODY_CONTACT_PARAMS.tear, this.snap);
            if ((at >= 0 && (this.damaged = !0),
                at > 0 && (this.nDead += at),
                this.nDead !== this.nDeadLump)) {
                this.nDeadLump = this.nDead;
                for (let dt of H)
                    dt.out || this._lastMounts(dt);
            }
            if ((lE(g, D, E, k, z, W, xt, yt, it, f) && (this.damaged = !0), Z))
                for (let dt = 0; dt < n; dt++) {
                    let ft = dt * Co;
                    q[ft + 8] > 0 &&
                        ((q[ft] += q[ft + 6] * a), (q[ft + 1] += q[ft + 7] * a));
                }
        }
        if ((j >= 0 && (this.lastOb = i[j]), Z))
            for (let et = 0; et < n; et++) {
                let B = i[et], xt = et * Co;
                B.ghost &&
                    ((B.x = q[xt]),
                        (B.z = q[xt + 1]),
                        (B.vx = q[xt + 6]),
                        (B.vz = q[xt + 7]));
            }
        oE(d, v, R, 9 + 1.25 * Math.sqrt(K[3] * K[3] + K[4] * K[4] + K[5] * K[5]) + this.v0, u);
        let J = 0, lt = 1 / e.M;
        if (((this.contacts = 0), Y)) {
            ((J = cE(C, A, g, this.hit, K, W, this.cp, this.cq, lt, __ctx.BODY_CONTACT_PARAMS.rebound, u, this.out)),
                (this.contacts = this.out[0]));
            for (let et = 0; et < 3; et++)
                ((e.v[et] = K[et + 3]), (e.w[et] = K[et + 6]));
        }
        return ((this.csum += J),
            (this.push = J * lt),
            (this.still = Y ? 0 : this.still + t),
            hE(g, k, this.u, R, W, K[0], K[1], K[2], u),
            this.version++,
            this.push);
    }
    _lastMounts(t) {
        let e = 0;
        for (let i of t.beams)
            e += this.dead[i];
        if (e >= t.beams.length * __ctx.BODY_CONTACT_PARAMS.hold && e < t.beams.length)
            for (let i of t.beams)
                this.dead[i] || ((this.dead[i] = 1), this.nDead++);
    }
    measure() {
        let t = this.u, e = this.p;
        for (let n = 0; n < 4; n++) {
            let r = this.wheel[n], o = r.first * 3, a = this.car.wheel.radius - 0.1, l = 0, h = 0, c = 0;
            for (let S = 0; S < 4; S++)
                ((l += t[o + S * 3]),
                    (h += t[o + S * 3 + 1]),
                    (c += t[o + S * 3 + 2]));
            ((r.dx = l / 4),
                (r.dy = h / 4),
                (r.dz = c / 4),
                (r.toe = Math.atan2(t[o] - t[o + 3], 2 * a + t[o + 2] - t[o + 5])),
                (r.camber = Math.atan2(t[o + 6] - t[o + 9], 2 * a + t[o + 7] - t[o + 10])));
            let f = 0, u = 0, p = 0, g = 0, m = 0, d = 0, v = 0, x = 0;
            for (let S of r.links) {
                let M = this.dead[S.beam];
                (f++,
                    (u += M),
                    S.kind === "arm"
                        ? (g++, (p += M))
                        : S.kind === "strut"
                            ? (d++, (m += M))
                            : (x++, (v += M)));
            }
            ((r.torn = u / f), (r.arm = p / g), (r.strut = m / d), (r.rod = v / x));
            let b = 0, y = 0, w = 0;
            for (let S of r.around) {
                let M = Math.hypot(t[S * 3], t[S * 3 + 1], t[S * 3 + 2]);
                M > b
                    ? ((w = y), (y = b), (b = M))
                    : M > y
                        ? ((w = y), (y = M))
                        : M > w && (w = M);
            }
            r.crush = (b + y + w) / 3;
        }
        let i = this.zoneCrush;
        i.fill(0);
        for (let n = 0; n < this.n; n++) {
            let r = n * 3;
            this.kind[n] === Bi.FREE &&
                (i[this.zone[n]] = Math.max(i[this.zone[n]], Math.hypot(t[r], t[r + 1], t[r + 2])));
        }
        return this;
    }
    squeeze(t, e = 0.06) {
        let i = t.min, n = t.max, r = this.rest, o = 0, a = 0, l = 0;
        for (let h = 0; h < this.nb; h++) {
            if (this.bk[h])
                continue;
            let c = this.ba[h] * 3, f = this.bb[h] * 3, u = (r[c] + r[f]) / 2, p = (r[c + 1] + r[f + 1]) / 2, g = (r[c + 2] + r[f + 2]) / 2;
            if (u < i[0] - e ||
                u > n[0] + e ||
                p < i[1] - e ||
                p > n[1] + e ||
                g < i[2] - e ||
                g > n[2] + e)
                continue;
            let m = this.dead[h]
                ? 1
                : Math.abs(this.L[h] - this.L0[h]) / this.L0[h];
            m > o
                ? ((l = a), (a = o), (o = m))
                : m > a
                    ? ((l = a), (a = m))
                    : m > l && (l = m);
        }
        return (o + a + l) / 3;
    }
    detach() {
        if (this.nDead === this.nDeadSeen && !this.held)
            return this.shed;
        ((this.nDeadSeen = this.nDead), (this.held = !1));
        let { seen: t, queue: e, ba: i, bb: n, dead: r, n: o, nc: a, im: l, gone: h, } = this;
        if (!this.adj) {
            let f = new Int32Array(o + 1);
            for (let g = 0; g < a; g++)
                (f[i[g] + 1]++, f[n[g] + 1]++);
            for (let g = 0; g < o; g++)
                f[g + 1] += f[g];
            let u = f.slice(), p = new Int32Array(a * 2);
            for (let g = 0; g < a; g++)
                ((p[u[i[g]]++] = g), (p[u[n[g]]++] = g));
            ((this.adj = f), (this.adjE = p));
        }
        let c = (f) => {
            let u = 0, p = 0;
            for (e[p++] = f, t[f] = 1; u < p;) {
                let g = e[u++];
                for (let m = this.adj[g]; m < this.adj[g + 1]; m++) {
                    let d = this.adjE[m];
                    if (r[d])
                        continue;
                    let v = i[d] === g ? n[d] : i[d];
                    !t[v] && !h[v] && ((t[v] = 1), (e[p++] = v));
                }
            }
            return p;
        };
        t.fill(0);
        for (let f = 0; f < o; f++)
            !t[f] && (l[f] === 0 || this.cap[f] > 0) && !h[f] && c(f);
        for (let f = 0; f < o; f++) {
            if (t[f] || h[f] || l[f] === 0)
                continue;
            let u = c(f), p = Array.from(e.subarray(0, u)), g = [0, 0, 0], m = 0;
            if (p.every((x) => this.kind[x] === Bi.SOLID)) {
                let x = this.solids.filter((b) => p.includes(b.node));
                for (let b of x)
                    b.loose = !0;
                if (x.some((b) => this._shut(b))) {
                    this.held = !0;
                    continue;
                }
            }
            for (let x of p) {
                ((h[x] = 1), (m += this.m[x]));
                for (let b = 0; b < 3; b++)
                    g[b] += this.vn[x * 3 + b] * this.m[x];
            }
            for (let x = 0; x < 3; x++)
                g[x] /= m;
            let d = [], v = [];
            this.wheel.forEach((x, b) => {
                p.includes(x.first) && d.push(b);
            });
            for (let x of this.solids)
                p.includes(x.node) && ((x.out = !0), v.push(x.name));
            this.shed.push({ nodes: p, v: g, wheels: d, solids: v });
        }
        return this.shed;
    }
    _shut(t) {
        let { p: e, u: i, kind: n, gone: r, n: o } = this, a = t.node * 3;
        if (i[a + 1] < -0.18)
            return !1;
        let l = e[a] + i[a], h = e[a + 2] + i[a + 2], c = !1, f = !1;
        for (let u = 0; u < o && !(c && f); u++) {
            if (r[u] ||
                n[u] === Bi.WHEEL ||
                n[u] === Bi.SOLID ||
                Math.abs(e[u * 3 + 2] + i[u * 3 + 2] - h) > 0.3)
                continue;
            let p = e[u * 3] + i[u * 3] - l;
            p > 0.1 ? (c = !0) : p < -0.1 && (f = !0);
        }
        return c && f;
    }
    bind(t, e = 4, i) {
        let n = [];
        for (let a = 0; a < this.n; a++)
            this.kind[a] === Bi.WHEEL ||
                this.kind[a] === Bi.SOLID ||
                (i && i(a)) ||
                n.push([
                    a,
                    Math.hypot(this.rest[a * 3] - t[0], this.rest[a * 3 + 1] - t[1], this.rest[a * 3 + 2] - t[2]),
                ]);
        (n.sort((a, l) => a[1] - l[1]), (n.length = e));
        let r = 0, o = n.map(([, a]) => 1 / (a * a + 4e-4));
        for (let a of o)
            r += a;
        return {
            i: Int32Array.from(n, (a) => a[0]),
            w: Float64Array.from(o, (a) => a / r),
        };
    }
    sample(t, e) {
        let i = 0, n = 0, r = 0, o = 0, a = this.u;
        for (let l = 0; l < t.i.length; l++) {
            let h = t.i[l], c = h * 3;
            if (this.gone[h])
                continue;
            let f = t.w[l];
            ((i += a[c] * f), (n += a[c + 1] * f), (r += a[c + 2] * f), (o += f));
        }
        return (o > 0 && ((i /= o), (n /= o), (r /= o)),
            (e[0] = i),
            (e[1] = n),
            (e[2] = r),
            o);
    }
    sleep() {
        ((this.awake = !1), this.touch.fill(0), this.measure(), this.version++);
    }
    save() {
        return {
            u: Array.from(this.u, (t) => Math.round(t * 1e3)),
            L: Array.from(this.L, (t, e) => Math.round((t / this.L0[e]) * 250)),
            dead: Array.from(this.dead).reduce((t, e, i) => (e && t.push(i), t), []),
            gone: Array.from(this.gone).reduce((t, e, i) => (e && t.push(i), t), []),
            home: Array.from(this.home, (t, e) => Math.round((t - this.p[e]) * 1e3)),
        };
    }
    load(t) {
        if (!t || !t.u || t.u.length !== this.n * 3 || t.L.length !== this.nb)
            return !1;
        for (let e = 0; e < t.u.length; e++)
            ((this.u[e] = t.u[e] / 1e3),
                (this.home[e] = this.p[e] + t.home[e] / 1e3));
        for (let e = 0; e < this.nb; e++)
            ((this.L[e] = (t.L[e] / 250) * this.L0[e]),
                (this.fold[e] = Math.abs(1 - t.L[e] / 250)));
        (this.dead.fill(0), this.gone.fill(0));
        for (let e of t.dead)
            this.dead[e] = 1;
        for (let e of t.gone || [])
            this.gone[e] = 1;
        this.nDead = this.nDeadSeen = t.dead.length;
        for (let e of this.solids)
            e.out = !!this.gone[e.node];
        return ((this.awake = !1),
            (this.damaged = !0),
            this.version++,
            this.measure(),
            !0);
    }
};
}
