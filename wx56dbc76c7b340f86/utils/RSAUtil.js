Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t, r, s, e = require("./weappJwtDecode");

function n(i) {
  t = new Array(i);
  for (var e = 0; e < t.length; e++) t[e] = 0;
  r = new g, (s = new g).digits[0] = 1
}
n(20);
o(1e15);

function g(i) {
  this.digits = "boolean" == typeof i && 1 == i ? null : t.slice(0), this.isNeg = !1
}

function d(i) {
  var t = new g(!0);
  return t.digits = i.digits.slice(0), t.isNeg = i.isNeg, t
}

function o(i) {
  var t = new g;
  t.isNeg = i < 0, i = Math.abs(i);
  for (var r = 0; i > 0;) t.digits[r++] = 65535 & i, i >>= 16;
  return t
}

function u(i) {
  for (var t = "", r = i.length - 1; r > -1; --r) t += i.charAt(r);
  return t
}
var a = new Array("0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z");

function h(i, t) {
  var s = new g;
  s.digits[0] = t;
  for (var e = R(i, s), n = a[e[1].digits[0]]; 1 == K(e[0], r);) e = R(e[0], s), digit = e[1].digits[0], n += a[e[1].digits[0]];
  return (i.isNeg ? "-" : "") + u(n)
}
var f = new Array("0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f");

function c(t) {
  var r = "";
  for (i = 0; i < 4; ++i) r += f[15 & t], t >>>= 4;
  return u(r)
}

function l(i) {
  for (var t = "", r = (C(i), C(i)); r > -1; --r) t += c(i.digits[r]);
  return t
}

function N(i) {
  return i >= 48 && i <= 57 ? i - 48 : i >= 65 && i <= 90 ? 10 + i - 65 : i >= 97 && i <= 122 ? 10 + i - 97 : 0
}

function v(i) {
  for (var t = 0, r = Math.min(i.length, 4), s = 0; s < r; ++s) t <<= 4, t |= N(i.charCodeAt(s));
  return t
}

function w(i) {
  for (var t = new g, r = i.length, s = 0; r > 0; r -= 4, ++s) t.digits[s] = v(i.substr(Math.max(r - 4, 0), Math.min(r, 4)));
  return t
}

function m(i) {
  for (var t = "", r = C(i); r > -1; --r) t += A(i.digits[r]);
  return t
}

function A(i) {
  var t = String.fromCharCode(255 & i);
  return i >>>= 8, String.fromCharCode(255 & i) + t
}

function E(i, t) {
  var r;
  if (i.isNeg != t.isNeg) t.isNeg = !t.isNeg, r = k(i, t), t.isNeg = !t.isNeg;
  else {
    r = new g;
    for (var s, e = 0, n = 0; n < i.digits.length; ++n) s = i.digits[n] + t.digits[n] + e, r.digits[n] = 65535 & s, e = Number(s >= 65536);
    r.isNeg = i.isNeg
  }
  return r
}

function k(i, t) {
  var r;
  if (i.isNeg != t.isNeg) t.isNeg = !t.isNeg, r = E(i, t), t.isNeg = !t.isNeg;
  else {
    var s, e;
    r = new g, e = 0;
    for (var n = 0; n < i.digits.length; ++n) s = i.digits[n] - t.digits[n] + e, r.digits[n] = 65535 & s, r.digits[n] < 0 && (r.digits[n] += 65536), e = 0 - Number(s < 0);
    if (-1 == e) {
      e = 0;
      for (n = 0; n < i.digits.length; ++n) s = 0 - r.digits[n] + e, r.digits[n] = 65535 & s, r.digits[n] < 0 && (r.digits[n] += 65536), e = 0 - Number(s < 0);
      r.isNeg = !i.isNeg
    } else r.isNeg = i.isNeg
  }
  return r
}

function C(i) {
  for (var t = i.digits.length - 1; t > 0 && 0 == i.digits[t];) --t;
  return t
}

function M(i) {
  var t, r = C(i),
    s = i.digits[r],
    e = 16 * (r + 1);
  for (t = e; t > e - 16 && 0 == (32768 & s); --t) s <<= 1;
  return t
}

function p(i, t) {
  for (var r, s, e, n = new g, d = C(i), o = C(t), u = 0; u <= o; ++u) {
    r = 0, e = u;
    for (var a = 0; a <= d; ++a, ++e) s = n.digits[e] + i.digits[a] * t.digits[u] + r, n.digits[e] = 65535 & s, r = s >>> 16;
    n.digits[u + d + 1] = r
  }
  return n.isNeg = i.isNeg != t.isNeg, n
}

function D(i, t) {
  var r, s, e, n;
  n = new g, r = C(i), s = 0;
  for (var d = 0; d <= r; ++d) e = n.digits[d] + i.digits[d] * t + s, n.digits[d] = 65535 & e, s = e >>> 16;
  return n.digits[1 + r] = s, n
}

function S(i, t, r, s, e) {
  for (var n = Math.min(t + e, i.length), g = t, d = s; g < n; ++g, ++d) r[d] = i[g]
}
var b = new Array(0, 32768, 49152, 57344, 61440, 63488, 64512, 65024, 65280, 65408, 65472, 65504, 65520, 65528, 65532, 65534, 65535);

function y(i, t) {
  var r = Math.floor(t / 16),
    s = new g;
  S(i.digits, 0, s.digits, r, s.digits.length - r);
  for (var e = t % 16, n = 16 - e, d = s.digits.length - 1, o = d - 1; d > 0; --d, --o) s.digits[d] = s.digits[d] << e & 65535 | (s.digits[o] & b[e]) >>> n;
  return s.digits[0] = s.digits[d] << e & 65535, s.isNeg = i.isNeg, s
}
var F = new Array(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);

function z(i, t) {
  var r = Math.floor(t / 16),
    s = new g;
  S(i.digits, r, s.digits, 0, i.digits.length - r);
  for (var e = t % 16, n = 16 - e, d = 0, o = d + 1; d < s.digits.length - 1; ++d, ++o) s.digits[d] = s.digits[d] >>> e | (s.digits[o] & F[e]) << n;
  return s.digits[s.digits.length - 1] >>>= e, s.isNeg = i.isNeg, s
}

function B(i, t) {
  var r = new g;
  return S(i.digits, 0, r.digits, t, r.digits.length - t), r
}

function P(i, t) {
  var r = new g;
  return S(i.digits, t, r.digits, 0, r.digits.length - t), r
}

function x(i, t) {
  var r = new g;
  return S(i.digits, 0, r.digits, 0, t), r
}

function K(i, t) {
  if (i.isNeg != t.isNeg) return 1 - 2 * Number(i.isNeg);
  for (var r = i.digits.length - 1; r >= 0; --r)
    if (i.digits[r] != t.digits[r]) return i.isNeg ? 1 - 2 * Number(i.digits[r] > t.digits[r]) : 1 - 2 * Number(i.digits[r] < t.digits[r]);
  return 0
}

function R(i, t) {
  var r, e, n = M(i),
    o = M(t),
    u = t.isNeg;
  if (n < o) return i.isNeg ? ((r = d(s)).isNeg = !t.isNeg, i.isNeg = !1, t.isNeg = !1, e = k(t, i), i.isNeg = !0, t.isNeg = u) : (r = new g, e = d(i)), new Array(r, e);
  r = new g, e = i;
  for (var a = Math.ceil(o / 16) - 1, h = 0; t.digits[a] < 32768;) t = y(t, 1), ++h, ++o, a = Math.ceil(o / 16) - 1;
  e = y(e, h), n += h;
  for (var f = Math.ceil(n / 16) - 1, c = B(t, f - a); - 1 != K(e, c);) ++r.digits[f - a], e = k(e, c);
  for (var l = f; l > a; --l) {
    var N = l >= e.digits.length ? 0 : e.digits[l],
      v = l - 1 >= e.digits.length ? 0 : e.digits[l - 1],
      w = l - 2 >= e.digits.length ? 0 : e.digits[l - 2],
      m = a >= t.digits.length ? 0 : t.digits[a],
      A = a - 1 >= t.digits.length ? 0 : t.digits[a - 1];
    r.digits[l - a - 1] = N == m ? 65535 : Math.floor((65536 * N + v) / m);
    for (var p = r.digits[l - a - 1] * (65536 * m + A), S = 4294967296 * N + (65536 * v + w); p > S;) --r.digits[l - a - 1], p = r.digits[l - a - 1] * (65536 * m | A), S = 65536 * N * 65536 + (65536 * v + w);
    (e = k(e, D(c = B(t, l - a - 1), r.digits[l - a - 1]))).isNeg && (e = E(e, c), --r.digits[l - a - 1])
  }
  return e = z(e, h), r.isNeg = i.isNeg != u, i.isNeg && (r = u ? E(r, s) : k(r, s), e = k(t = z(t, h), e)), 0 == e.digits[0] && 0 == C(e) && (e.isNeg = !1), new Array(r, e)
}

function j(i) {
  this.modulus = d(i), this.k = C(this.modulus) + 1;
  var t, r, s = new g;
  s.digits[2 * this.k] = 1, this.mu = (t = s, r = this.modulus, R(t, r)[0]), this.bkplus1 = new g, this.bkplus1.digits[this.k + 1] = 1, this.modulo = q, this.multiplyMod = _, this.powMod = J
}

function q(i) {
  var t = P(i, this.k - 1),
    r = P(p(t, this.mu), this.k + 1),
    s = k(x(i, this.k + 1), x(p(r, this.modulus), this.k + 1));
  s.isNeg && (s = E(s, this.bkplus1));
  for (var e = K(s, this.modulus) >= 0; e;) e = K(s = k(s, this.modulus), this.modulus) >= 0;
  return s
}

function _(i, t) {
  var r = p(i, t);
  return this.modulo(r)
}

function J(i, t) {
  var r = new g;
  r.digits[0] = 1;
  for (var s = i, e = t; 0 != (1 & e.digits[0]) && (r = this.multiplyMod(r, s)), 0 != (e = z(e, 1)).digits[0] || 0 != C(e);) s = this.multiplyMod(s, s);
  return r
}
var O = {};

function G(i, t, r, s) {
  this.e = w(i), this.d = w(t), this.m = w(r), this.chunkSize = "number" != typeof s ? 2 * C(this.m) : s / 8, this.radix = 16, this.barrett = new j(this.m)
}
O.NoPadding = "NoPadding", O.PKCS1Padding = "PKCS1Padding", O.RawEncoding = "RawEncoding", O.NumericEncoding = "NumericEncoding";
var H = null;
var I = {
  encryptedString: function(i) {
    return H || (n(262), H = new G("010001", "", "CC4B22F476DFD8081ED4B681BF09D56BA479D26F11874C08355164A65A97FE34E4D223173AA8B2742A6C84732C46A568A978EFC7CDBCEFB648E87C2295E6D4D3E1E5BB5A1125BD7E86D7F9F7B82F1E4DE37682F1E8A22037B1CD31A512AA8517AE58FFF47AA19F1AD2E8895F8517D292998365F7DED4DF8C068E64C22DE060E1", 1024)), (0, e.weBtoa)(function(i, t, r, s) {
      var e, n, d, o, u, a, f, c, N, v = new Array,
        w = t.length,
        A = "";
      for (o = "string" == typeof r ? r == O.NoPadding ? 1 : r == O.PKCS1Padding ? 2 : 0 : 0, u = "string" == typeof s && s == O.RawEncoding ? 1 : 0, 1 == o ? w > i.chunkSize && (w = i.chunkSize) : 2 == o && w > i.chunkSize - 11 && (w = i.chunkSize - 11), e = 0, n = 2 == o ? w - 1 : i.chunkSize - 1; e < w;) o ? v[n] = t.charCodeAt(e) : v[e] = t.charCodeAt(e), e++, n--;
      for (1 == o && (e = 0), n = i.chunkSize - w % i.chunkSize; n > 0;) {
        if (2 == o) {
          for (a = Math.floor(256 * Math.random()); !a;) a = Math.floor(256 * Math.random());
          v[e] = a
        } else v[e] = 0;
        e++, n--
      }
      for (2 == o && (v[w] = 0, v[i.chunkSize - 2] = 2, v[i.chunkSize - 1] = 0), f = v.length, e = 0; e < f; e += i.chunkSize) {
        for (c = new g, n = 0, d = e; d < e + i.chunkSize; ++n) c.digits[n] = v[d++], c.digits[n] += v[d++] << 8;
        N = i.barrett.powMod(c, i.e), A += 1 == u ? m(N) : 16 == i.radix ? l(N) : h(N, i.radix)
      }
      return A
    }(H, i, O.PKCS1Padding, O.RawEncoding))
  }
};
exports.default = I;