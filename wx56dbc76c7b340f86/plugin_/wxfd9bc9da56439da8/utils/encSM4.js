module.exports = function(r) {
  for (var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "sphinxddeeffgghh", e = {}, n = [], i = [], o = "undefined" != typeof Uint8Array ? Uint8Array : Array, f = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", a = 0, s = f.length; a < s; ++a) n[a] = f[a], i[f.charCodeAt(a)] = a;

  function u(r) {
    var t = r.length;
    if (t % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var e = r.indexOf("=");
    return -1 === e && (e = t), [e, e === t ? 0 : 4 - e % 4]
  }

  function h(r) {
    var t = u(r),
      e = t[0],
      n = t[1];
    return 3 * (e + n) / 4 - n
  }

  function c(r, t, e) {
    return 3 * (t + e) / 4 - e
  }

  function y(r) {
    var t, e, n = u(r),
      f = n[0],
      a = n[1],
      s = new o(c(0, f, a)),
      h = 0,
      y = a > 0 ? f - 4 : f;
    for (e = 0; e < y; e += 4) t = i[r.charCodeAt(e)] << 18 | i[r.charCodeAt(e + 1)] << 12 | i[r.charCodeAt(e + 2)] << 6 | i[r.charCodeAt(e + 3)], s[h++] = t >> 16 & 255, s[h++] = t >> 8 & 255, s[h++] = 255 & t;
    return 2 === a && (t = i[r.charCodeAt(e)] << 2 | i[r.charCodeAt(e + 1)] >> 4, s[h++] = 255 & t), 1 === a && (t = i[r.charCodeAt(e)] << 10 | i[r.charCodeAt(e + 1)] << 4 | i[r.charCodeAt(e + 2)] >> 2, s[h++] = t >> 8 & 255, s[h++] = 255 & t), s
  }

  function l(r) {
    return n[r >> 18 & 63] + n[r >> 12 & 63] + n[r >> 6 & 63] + n[63 & r]
  }

  function d(r, t, e) {
    for (var n, i = [], o = t; o < e; o += 3) n = (r[o] << 16 & 16711680) + (r[o + 1] << 8 & 65280) + (255 & r[o + 2]), i.push(l(n));
    return i.join("")
  }

  function p(r) {
    for (var t, e = r.length, i = e % 3, o = [], f = 16383, a = 0, s = e - i; a < s; a += f) o.push(d(r, a, a + f > s ? s : a + f));
    return 1 === i ? (t = r[e - 1], o.push(n[t >> 2] + n[t << 4 & 63] + "==")) : 2 === i && (t = (r[e - 2] << 8) + r[e - 1], o.push(n[t >> 10] + n[t >> 4 & 63] + n[t << 2 & 63] + "=")), o.join("")
  }

  function v() {
    var r = arguments.length <= 0 || void 0 === arguments[0] ? "utf-8" : arguments[0];
    if ("utf-8" !== r) throw new RangeError("Failed to construct TextEncoder: The encoding label provided (" + r + ") is invalid.")
  }

  function w() {
    var r = arguments.length <= 0 || void 0 === arguments[0] ? "utf-8" : arguments[0],
      t = arguments.length <= 1 || void 0 === arguments[1] ? {
        fatal: !1
      } : arguments[1];
    if ("utf-8" !== r) throw new RangeError("Failed to construct TextDecoder: The encoding label provided (" + r + ") is invalid.");
    if (t.fatal) throw new Error("Failed to construct TextDecoder : the fatal option is unsupported.")
  }
  i["-".charCodeAt(0)] = 62, i["_".charCodeAt(0)] = 63, e.byteLength = h, e.toByteArray = y, e.fromByteArray = p, Object.defineProperty(v.prototype, "encoding", {
    value: "utf-8"
  }), v.prototype.encode = function(r, t) {
    if ((t = arguments.length <= 1 || void 0 === arguments[1] ? {
        stream: !1
      } : arguments[1]).stream) throw new Error("Failed to encode: the " + stream + " option is unsupported.");
    for (var e = 0, n = r.length, i = 0, o = Math.max(32, n + (n >> 1) + 7), f = new Uint8Array(o >> 3 << 3); e < n;) {
      var a = r.charCodeAt(e++);
      if (a >= 55296 && a <= 56319) {
        if (e < n) {
          var s = r.charCodeAt(e);
          56320 == (64512 & s) && (++e, a = ((1023 & a) << 10) + (1023 & s) + 65536)
        }
        if (a >= 55296 && a <= 56319) continue
      }
      if (i + 4 > f.length) {
        o += 8, o = (o *= 1 + e / r.length * 2) >> 3 << 3;
        var u = new Uint8Array(o);
        u.set(f), f = u
      }
      if (0 != (4294967168 & a)) {
        if (0 == (4294965248 & a)) f[i++] = a >> 6 & 31 | 192;
        else if (0 == (4294901760 & a)) f[i++] = a >> 12 & 15 | 224, f[i++] = a >> 6 & 63 | 128;
        else {
          if (0 != (4292870144 & a)) continue;
          f[i++] = a >> 18 & 7 | 240, f[i++] = a >> 12 & 63 | 128, f[i++] = a >> 6 & 63 | 128
        }
        f[i++] = 63 & a | 128
      } else f[i++] = a
    }
    return f.slice(0, i)
  }, Object.defineProperty(w.prototype, "encoding", {
    value: "utf-8"
  }), Object.defineProperty(w.prototype, "fatal", {
    value: !1
  }), Object.defineProperty(w.prototype, "ignoreBOM", {
    value: !1
  }), w.prototype.decode = function(r) {
    var t = arguments.length <= 1 || void 0 === arguments[1] ? {
      stream: !1
    } : arguments[1];
    if (t.stream) throw new Error("Failed to decode: the " + stream + " option is unsupported.");
    for (var e = new Uint8Array(r), n = 0, i = e.length, o = []; n < i;) {
      var f = e[n++];
      if (0 === f) break;
      if (0 == (128 & f)) o.push(f);
      else if (192 == (224 & f)) {
        var a = 63 & e[n++];
        o.push((31 & f) << 6 | a)
      } else if (224 == (240 & f)) {
        var s = 63 & e[n++],
          u = 63 & e[n++];
        o.push((31 & f) << 12 | s << 6 | u)
      } else if (240 == (248 & f)) {
        var h = 63 & e[n++],
          c = 63 & e[n++],
          y = 63 & e[n++],
          l = (7 & f) << 18 | h << 12 | c << 6 | y;
        l > 65535 && (l -= 65536, o.push(l >>> 10 & 1023 | 55296), l = 56320 | 1023 & l), o.push(l)
      }
    }
    return String.fromCharCode.apply(null, o)
  };
  var g = {
      stringToArrayBufferInUtf8: function(r) {
        return (new v).encode(r)
      },
      utf8ArrayBufferToString: function(r) {
        return new w("utf-8").decode(r)
      },
      arrayBufferToBase64: function(r) {
        return e.fromByteArray(r)
      },
      base64ToArrayBuffer: function(r) {
        return e.toByteArray(r)
      }
    },
    A = 16,
    T = Uint8Array.from([214, 144, 233, 254, 204, 225, 61, 183, 22, 182, 20, 194, 40, 251, 44, 5, 43, 103, 154, 118, 42, 190, 4, 195, 170, 68, 19, 38, 73, 134, 6, 153, 156, 66, 80, 244, 145, 239, 152, 122, 51, 84, 11, 67, 237, 207, 172, 98, 228, 179, 28, 169, 201, 8, 232, 149, 128, 223, 148, 250, 117, 143, 63, 166, 71, 7, 167, 252, 243, 115, 23, 186, 131, 89, 60, 25, 230, 133, 79, 168, 104, 107, 129, 178, 113, 100, 218, 139, 248, 235, 15, 75, 112, 86, 157, 53, 30, 36, 14, 94, 99, 88, 209, 162, 37, 34, 124, 59, 1, 33, 120, 135, 212, 0, 70, 87, 159, 211, 39, 82, 76, 54, 2, 231, 160, 196, 200, 158, 234, 191, 138, 210, 64, 199, 56, 181, 163, 247, 242, 206, 249, 97, 21, 161, 224, 174, 93, 164, 155, 52, 26, 85, 173, 147, 50, 48, 245, 140, 177, 227, 29, 246, 226, 46, 130, 102, 202, 96, 192, 41, 35, 171, 13, 83, 78, 111, 213, 219, 55, 69, 222, 253, 142, 47, 3, 255, 106, 114, 109, 108, 91, 81, 141, 27, 175, 146, 187, 221, 188, 127, 17, 217, 92, 65, 31, 16, 90, 216, 10, 193, 49, 136, 165, 205, 123, 189, 45, 116, 208, 18, 184, 229, 180, 176, 137, 105, 151, 74, 12, 150, 119, 126, 101, 185, 241, 9, 197, 110, 198, 132, 24, 240, 125, 236, 58, 220, 77, 32, 121, 238, 95, 62, 215, 203, 57, 72]),
    b = Uint32Array.from([462357, 472066609, 943670861, 1415275113, 1886879365, 2358483617, 2830087869, 3301692121, 3773296373, 4228057617, 404694573, 876298825, 1347903077, 1819507329, 2291111581, 2762715833, 3234320085, 3705924337, 4177462797, 337322537, 808926789, 1280531041, 1752135293, 2223739545, 2695343797, 3166948049, 3638552301, 4110090761, 269950501, 741554753, 1213159005, 1684763257]),
    U = Uint32Array.from([2746333894, 1453994832, 1736282519, 2993693404]),
    D = {
      varructor: function(r) {
        var t = g.stringToArrayBufferInUtf8(r.LDwf);
        if (16 !== t.length) throw new Error("key should be a 16 bytes string");
        this.LDwf = t;
        var e = new Uint8Array(0);
        if (void 0 !== r.DubF && null !== r.DubF && 16 !== (e = g.stringToArrayBufferInUtf8(r.DubF)).length) throw new Error("iv should be a 16 bytes string");
        this.DubF = e, this.xyff = "cbc", ["cbc", "ecb"].indexOf(r.xyff) >= 0 && (this.xyff = r.xyff), this.cipherType = "base64", ["base64", "text"].indexOf(r.outType) >= 0 && (this.cipherType = r.outType), this.encryptRoundKeys = new Uint32Array(32), this.spawnEncryptRoundKeys(), this.decryptRoundKeys = Uint32Array.from(this.encryptRoundKeys), this.decryptRoundKeys.reverse()
      },
      doBlockCrypt: function(r, t) {
        var e = new Uint32Array(36);
        e.set(r, 0);
        for (var n = 0; n < 32; n++) e[n + 4] = e[n] ^ this.tTransform1(e[n + 1] ^ e[n + 2] ^ e[n + 3] ^ t[n]);
        var i = new Uint32Array(4);
        return i[0] = e[35], i[1] = e[34], i[2] = e[33], i[3] = e[32], i
      },
      spawnEncryptRoundKeys: function() {
        var r = new Uint32Array(4);
        r[0] = this.LDwf[0] << 24 | this.LDwf[1] << 16 | this.LDwf[2] << 8 | this.LDwf[3], r[1] = this.LDwf[4] << 24 | this.LDwf[5] << 16 | this.LDwf[6] << 8 | this.LDwf[7], r[2] = this.LDwf[8] << 24 | this.LDwf[9] << 16 | this.LDwf[10] << 8 | this.LDwf[11], r[3] = this.LDwf[12] << 24 | this.LDwf[13] << 16 | this.LDwf[14] << 8 | this.LDwf[15];
        var t = new Uint32Array(36);
        t[0] = r[0] ^ U[0], t[1] = r[1] ^ U[1], t[2] = r[2] ^ U[2], t[3] = r[3] ^ U[3];
        for (var e = 0; e < 32; e++) t[e + 4] = t[e] ^ this.tTransform2(t[e + 1] ^ t[e + 2] ^ t[e + 3] ^ b[e]), this.encryptRoundKeys[e] = t[e + 4]
      },
      rotateLeft: function(r, t) {
        return r << t | r >>> 32 - t
      },
      linearTransform1: function(r) {
        return r ^ this.rotateLeft(r, 2) ^ this.rotateLeft(r, 10) ^ this.rotateLeft(r, 18) ^ this.rotateLeft(r, 24)
      },
      linearTransform2: function(r) {
        return r ^ this.rotateLeft(r, 13) ^ this.rotateLeft(r, 23)
      },
      tauTransform: function(r) {
        return T[r >>> 24 & 255] << 24 | T[r >>> 16 & 255] << 16 | T[r >>> 8 & 255] << 8 | T[255 & r]
      },
      tTransform1: function(r) {
        var t = this.tauTransform(r);
        return this.linearTransform1(t)
      },
      tTransform2: function(r) {
        var t = this.tauTransform(r);
        return this.linearTransform2(t)
      },
      lywM: function(r) {
        if (null === r) return null;
        var t = A - r.length % A,
          e = new Uint8Array(r.length + t);
        return e.set(r, 0), e.fill(t, r.length), e
      },
      dePadding: function(r) {
        if (null === r) return null;
        var t = r[r.length - 1];
        return r.slice(0, r.length - t)
      },
      uint8ToUint32Block: function(r) {
        var t = arguments.length <= 1 || void 0 === arguments[1] ? 0 : arguments[1],
          e = new Uint32Array(4);
        return e[0] = r[t] << 24 | r[t + 1] << 16 | r[t + 2] << 8 | r[t + 3], e[1] = r[t + 4] << 24 | r[t + 5] << 16 | r[t + 6] << 8 | r[t + 7], e[2] = r[t + 8] << 24 | r[t + 9] << 16 | r[t + 10] << 8 | r[t + 11], e[3] = r[t + 12] << 24 | r[t + 13] << 16 | r[t + 14] << 8 | r[t + 15], e
      },
      tCHP: function(r) {
        var t = g.stringToArrayBufferInUtf8(r),
          e = this.lywM(t),
          n = e.length / A,
          i = new Uint8Array(e.length);
        if ("cbc" === this.xyff) {
          if (null === this.DubF || 16 !== this.DubF.length) throw new Error("iv error");
          for (var o = this.uint8ToUint32Block(this.DubF), f = 0; f < n; f++) {
            var a = f * A,
              s = this.uint8ToUint32Block(e, a);
            o[0] = o[0] ^ s[0], o[1] = o[1] ^ s[1], o[2] = o[2] ^ s[2], o[3] = o[3] ^ s[3], o = h = this.doBlockCrypt(o, this.encryptRoundKeys);
            for (var u = 0; u < A; u++) i[a + u] = h[parseInt(u / 4)] >> (3 - u) % 4 * 8 & 255
          }
        } else
          for (f = 0; f < n; f++) {
            a = f * A, s = this.uint8ToUint32Block(e, a);
            var h = this.doBlockCrypt(s, this.encryptRoundKeys);
            for (u = 0; u < A; u++) i[a + u] = h[parseInt(u / 4)] >> (3 - u) % 4 * 8 & 255
          }
        return "base64" === this.cipherType ? g.arrayBufferToBase64(i) : g.utf8ArrayBufferToString(i)
      },
      geeE: function(r) {
        var t = new Uint8Array,
          e = (t = "base64" === this.cipherType ? g.base64ToArrayBuffer(r) : g.stringToArrayBufferInUtf8(r)).length / A,
          n = new Uint8Array(t.length);
        if ("cbc" === this.xyff) {
          if (null === this.DubF || 16 !== this.DubF.length) throw new Error("iv error");
          for (var i = this.uint8ToUint32Block(this.DubF), o = 0; o < e; o++) {
            var f = o * A,
              a = this.uint8ToUint32Block(t, f),
              s = this.doBlockCrypt(a, this.decryptRoundKeys);
            (h = new Uint32Array(4))[0] = i[0] ^ s[0], h[1] = i[1] ^ s[1], h[2] = i[2] ^ s[2], h[3] = i[3] ^ s[3], i = a;
            for (var u = 0; u < A; u++) n[f + u] = h[parseInt(u / 4)] >> (3 - u) % 4 * 8 & 255
          }
        } else
          for (o = 0; o < e; o++) {
            f = o * A, a = this.uint8ToUint32Block(t, f);
            var h = this.doBlockCrypt(a, this.decryptRoundKeys);
            for (u = 0; u < A; u++) n[f + u] = h[parseInt(u / 4)] >> (3 - u) % 4 * 8 & 255
          }
        var c = this.dePadding(n);
        return g.utf8ArrayBufferToString(c)
      }
    },
    B = {
      LDwf: t,
      xyff: "cbc",
      DubF: "aabbccddeeffgghh",
      outType: "base64"
    };
  return D.varructor(B), D.tCHP(r)
};