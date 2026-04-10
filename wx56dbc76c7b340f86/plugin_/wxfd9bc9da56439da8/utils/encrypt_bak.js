function r(r, e) {
  return r << e | r >>> 32 - e
}

function e(r, e) {
  var t, n, i, o, c;
  return i = 2147483648 & r, o = 2147483648 & e, c = (1073741823 & r) + (1073741823 & e), (t = 1073741824 & r) & (n = 1073741824 & e) ? 2147483648 ^ c ^ i ^ o : t | n ? 1073741824 & c ? 3221225472 ^ c ^ i ^ o : 1073741824 ^ c ^ i ^ o : c ^ i ^ o
}

function t(t, n, i, o, c, a, s) {
  return t = e(t, e(e(function(r, e, t) {
    return r & e | ~r & t
  }(n, i, o), c), s)), e(r(t, a), n)
}

function n(t, n, i, o, c, a, s) {
  return t = e(t, e(e(function(r, e, t) {
    return r & t | e & ~t
  }(n, i, o), c), s)), e(r(t, a), n)
}

function i(t, n, i, o, c, a, s) {
  return t = e(t, e(e(function(r, e, t) {
    return r ^ e ^ t
  }(n, i, o), c), s)), e(r(t, a), n)
}

function o(t, n, i, o, c, a, s) {
  return t = e(t, e(e(function(r, e, t) {
    return e ^ (r | ~t)
  }(n, i, o), c), s)), e(r(t, a), n)
}

function c(r) {
  var e, t = "",
    n = "";
  for (e = 0; e <= 3; e++) t += (n = "0" + (r >>> 8 * e & 255).toString(16)).substr(n.length - 2, 2);
  return t
}
module.exports.aes = function(r, e) {
  var t, n, i, o, c, a = a || function(r, e) {
    var t = {},
      n = t.lib = {},
      i = n.Base = function() {
        function r() {}
        return {
          extend: function(e) {
            r.prototype = this;
            var t = new r;
            return e && t.mixIn(e), t.hasOwnProperty("init") || (t.init = function() {
              t.$super.init.apply(this, arguments)
            }), t.init.prototype = t, t.$super = this, t
          },
          create: function() {
            var r = this.extend();
            return r.init.apply(r, arguments), r
          },
          init: function() {},
          mixIn: function(r) {
            for (var e in r) r.hasOwnProperty(e) && (this[e] = r[e]);
            r.hasOwnProperty("toString") && (this.toString = r.toString)
          },
          clone: function() {
            return this.init.prototype.extend(this)
          }
        }
      }(),
      o = n.WordArray = i.extend({
        init: function(r, e) {
          r = this.words = r || [], this.sigBytes = null != e ? e : 4 * r.length
        },
        toString: function(r) {
          return (r || a).stringify(this)
        },
        concat: function(r) {
          var e = this.words,
            t = r.words,
            n = this.sigBytes,
            i = r.sigBytes;
          if (this.clamp(), n % 4)
            for (var o = 0; o < i; o++) {
              var c = t[o >>> 2] >>> 24 - o % 4 * 8 & 255;
              e[n + o >>> 2] |= c << 24 - (n + o) % 4 * 8
            } else
              for (o = 0; o < i; o += 4) e[n + o >>> 2] = t[o >>> 2];
          return this.sigBytes += i, this
        },
        clamp: function() {
          var e = this.words,
            t = this.sigBytes;
          e[t >>> 2] &= 4294967295 << 32 - t % 4 * 8, e.length = r.ceil(t / 4)
        },
        clone: function() {
          var r = i.clone.call(this);
          return r.words = this.words.slice(0), r
        },
        random: function(e) {
          for (var t, n = [], i = function(e) {
              e = e;
              var t = 987654321,
                n = 4294967295;
              return function() {
                var i = ((t = 36969 * (65535 & t) + (t >> 16) & n) << 16) + (e = 18e3 * (65535 & e) + (e >> 16) & n) & n;
                return i /= 4294967296, (i += .5) * (r.random() > .5 ? 1 : -1)
              }
            }, c = 0; c < e; c += 4) {
            var a = i(4294967296 * (t || r.random()));
            t = 987654071 * a(), n.push(4294967296 * a() | 0)
          }
          return new o.init(n, e)
        }
      }),
      c = t.enc = {},
      a = c.Hex = {
        stringify: function(r) {
          for (var e = r.words, t = r.sigBytes, n = [], i = 0; i < t; i++) {
            var o = e[i >>> 2] >>> 24 - i % 4 * 8 & 255;
            n.push((o >>> 4).toString(16)), n.push((15 & o).toString(16))
          }
          return n.join("")
        },
        parse: function(r) {
          for (var e = r.length, t = [], n = 0; n < e; n += 2) t[n >>> 3] |= parseInt(r.substr(n, 2), 16) << 24 - n % 8 * 4;
          return new o.init(t, e / 2)
        }
      },
      s = c.Latin1 = {
        stringify: function(r) {
          for (var e = r.words, t = r.sigBytes, n = [], i = 0; i < t; i++) {
            var o = e[i >>> 2] >>> 24 - i % 4 * 8 & 255;
            n.push(String.fromCharCode(o))
          }
          return n.join("")
        },
        parse: function(r) {
          for (var e = r.length, t = [], n = 0; n < e; n++) t[n >>> 2] |= (255 & r.charCodeAt(n)) << 24 - n % 4 * 8;
          return new o.init(t, e)
        }
      },
      f = c.Utf8 = {
        stringify: function(r) {
          try {
            return decodeURIComponent(escape(s.stringify(r)))
          } catch (r) {
            throw new Error("Malformed UTF-8 data")
          }
        },
        parse: function(r) {
          return s.parse(unescape(encodeURIComponent(r)))
        }
      },
      h = n.BufferedBlockAlgorithm = i.extend({
        reset: function() {
          this._data = new o.init, this._nDataBytes = 0
        },
        _append: function(r) {
          "string" == typeof r && (r = f.parse(r)), this._data.concat(r), this._nDataBytes += r.sigBytes
        },
        _process: function(e) {
          var t = this._data,
            n = t.words,
            i = t.sigBytes,
            c = this.blockSize,
            a = i / (4 * c),
            s = (a = e ? r.ceil(a) : r.max((0 | a) - this._minBufferSize, 0)) * c,
            f = r.min(4 * s, i);
          if (s) {
            for (var h = 0; h < s; h += c) this._doProcessBlock(n, h);
            var u = n.splice(0, s);
            t.sigBytes -= f
          }
          return new o.init(u, f)
        },
        clone: function() {
          var r = i.clone.call(this);
          return r._data = this._data.clone(), r
        },
        _minBufferSize: 0
      }),
      u = (n.Hasher = h.extend({
        cfg: i.extend(),
        init: function(r) {
          this.cfg = this.cfg.extend(r), this.reset()
        },
        reset: function() {
          h.reset.call(this), this._doReset()
        },
        update: function(r) {
          return this._append(r), this._process(), this
        },
        finalize: function(r) {
          return r && this._append(r), this._doFinalize()
        },
        blockSize: 16,
        _createHelper: function(r) {
          return function(e, t) {
            return new r.init(t).finalize(e)
          }
        },
        _createHmacHelper: function(r) {
          return function(e, t) {
            return new u.HMAC.init(r, t).finalize(e)
          }
        }
      }), t.algo = {});
    return t
  }(Math);
  n = (t = a).lib.WordArray, t.enc.Base64 = {
      stringify: function(r) {
        var e = r.words,
          t = r.sigBytes,
          n = this._map;
        r.clamp();
        for (var i = [], o = 0; o < t; o += 3)
          for (var c = (e[o >>> 2] >>> 24 - o % 4 * 8 & 255) << 16 | (e[o + 1 >>> 2] >>> 24 - (o + 1) % 4 * 8 & 255) << 8 | e[o + 2 >>> 2] >>> 24 - (o + 2) % 4 * 8 & 255, a = 0; a < 4 && o + .75 * a < t; a++) i.push(n.charAt(c >>> 6 * (3 - a) & 63));
        var s = n.charAt(64);
        if (s)
          for (; i.length % 4;) i.push(s);
        return i.join("")
      },
      parse: function(r) {
        var e = r.length,
          t = this._map,
          i = t.charAt(64);
        if (i) {
          var o = r.indexOf(i); - 1 != o && (e = o)
        }
        for (var c = [], a = 0, s = 0; s < e; s++)
          if (s % 4) {
            var f = t.indexOf(r.charAt(s - 1)) << s % 4 * 2 | t.indexOf(r.charAt(s)) >>> 6 - s % 4 * 2;
            c[a >>> 2] |= f << 24 - a % 4 * 8, a++
          } return n.create(c, a)
      },
      _map: "abcdefghijklmnoqprstuvwxyzABCDEFGHJIKLMNOPQRSTUVWXYZ0123456789~/="
    }, a.lib.Cipher || function(r) {
      var e = a,
        t = e.lib,
        n = t.Base,
        i = t.WordArray,
        o = t.BufferedBlockAlgorithm,
        c = e.enc,
        s = (c.Utf8, c.Base64),
        f = e.algo.EvpKDF,
        h = t.Cipher = o.extend({
          cfg: n.extend(),
          createEncryptor: function(r, e) {
            return this.create(this._ENC_XFORM_MODE, r, e)
          },
          createDecryptor: function(r, e) {
            return this.create(this._DEC_XFORM_MODE, r, e)
          },
          init: function(r, e, t) {
            this.cfg = this.cfg.extend(t), this._xformMode = r, this._key = e, this.reset()
          },
          reset: function() {
            o.reset.call(this), this._doReset()
          },
          process: function(r) {
            return this._append(r), this._process()
          },
          finalize: function(r) {
            return r && this._append(r), this._doFinalize()
          },
          keySize: 4,
          ivSize: 4,
          _ENC_XFORM_MODE: 1,
          _DEC_XFORM_MODE: 2,
          _createHelper: function() {
            function r(r) {
              return "string" == typeof r ? C : y
            }
            return function(e) {
              return {
                encrypt: function(t, n, i) {
                  return r(n).encrypt(e, t, n, i)
                },
                decrypt: function(t, n, i) {
                  return r(n).decrypt(e, t, n, i)
                }
              }
            }
          }()
        }),
        u = (t.StreamCipher = h.extend({
          _doFinalize: function() {
            return this._process(!0)
          },
          blockSize: 1
        }), e.mode = {}),
        d = t.BlockCipherMode = n.extend({
          createEncryptor: function(r, e) {
            return this.Encryptor.create(r, e)
          },
          createDecryptor: function(r, e) {
            return this.Decryptor.create(r, e)
          },
          init: function(r, e) {
            this._cipher = r, this._iv = e
          }
        }),
        l = u.CBC = function() {
          var r = d.extend();

          function e(r, e, t) {
            var n = this._iv;
            if (n) {
              var i = n;
              this._iv = void 0
            } else i = this._prevBlock;
            for (var o = 0; o < t; o++) r[e + o] ^= i[o]
          }
          return r.Encryptor = r.extend({
            processBlock: function(r, t) {
              var n = this._cipher,
                i = n.blockSize;
              e.call(this, r, t, i), n.encryptBlock(r, t), this._prevBlock = r.slice(t, t + i)
            }
          }), r.Decryptor = r.extend({
            processBlock: function(r, t) {
              var n = this._cipher,
                i = n.blockSize,
                o = r.slice(t, t + i);
              n.decryptBlock(r, t), e.call(this, r, t, i), this._prevBlock = o
            }
          }), r
        }(),
        p = (e.pad = {}).Pkcs7 = {
          pad: function(r, e) {
            for (var t = 4 * e, n = t - r.sigBytes % t, o = n << 24 | n << 16 | n << 8 | n, c = [], a = 0; a < n; a += 4) c.push(o);
            var s = i.create(c, n);
            r.concat(s)
          },
          unpad: function(r) {
            var e = 255 & r.words[r.sigBytes - 1 >>> 2];
            r.sigBytes -= e
          }
        },
        v = (t.BlockCipher = h.extend({
          cfg: h.cfg.extend({
            mode: l,
            padding: p
          }),
          reset: function() {
            h.reset.call(this);
            var r = this.cfg,
              e = r.iv,
              t = r.mode;
            if (this._xformMode == this._ENC_XFORM_MODE) var n = t.createEncryptor;
            else {
              n = t.createDecryptor;
              this._minBufferSize = 1
            }
            this._mode = n.call(t, this, e && e.words)
          },
          _doProcessBlock: function(r, e) {
            this._mode.processBlock(r, e)
          },
          _doFinalize: function() {
            var r = this.cfg.padding;
            if (this._xformMode == this._ENC_XFORM_MODE) {
              r.pad(this._data, this.blockSize);
              var e = this._process(!0)
            } else {
              e = this._process(!0);
              r.unpad(e)
            }
            return e
          },
          blockSize: 4
        }), t.CipherParams = n.extend({
          init: function(r) {
            this.mixIn(r)
          },
          toString: function(r) {
            return (r || this.formatter).stringify(this)
          }
        })),
        g = (e.format = {}).OpenSSL = {
          stringify: function(r) {
            var e = r.ciphertext,
              t = r.salt;
            if (t) var n = i.create([1398893684, 1701076831]).concat(t).concat(e);
            else n = e;
            return n.toString(s)
          },
          parse: function(r) {
            var e = s.parse(r),
              t = e.words;
            if (1398893684 == t[0] && 1701076831 == t[1]) {
              var n = i.create(t.slice(2, 4));
              t.splice(0, 4), e.sigBytes -= 16
            }
            return v.create({
              ciphertext: e,
              salt: n
            })
          }
        },
        y = t.SerializableCipher = n.extend({
          cfg: n.extend({
            format: g
          }),
          encrypt: function(r, e, t, n) {
            n = this.cfg.extend(n);
            var i = r.createEncryptor(t, n),
              o = i.finalize(e),
              c = i.cfg;
            return v.create({
              ciphertext: o,
              key: t,
              iv: c.iv,
              algorithm: r,
              mode: c.mode,
              padding: c.padding,
              blockSize: r.blockSize,
              formatter: n.format
            })
          },
          decrypt: function(r, e, t, n) {
            return n = this.cfg.extend(n), e = this._parse(e, n.format), r.createDecryptor(t, n).finalize(e.ciphertext)
          },
          _parse: function(r, e) {
            return "string" == typeof r ? e.parse(r, this) : r
          }
        }),
        _ = (e.kdf = {}).OpenSSL = {
          execute: function(r, e, t, n) {
            n || (n = i.random(8));
            var o = f.create({
                keySize: e + t
              }).compute(r, n),
              c = i.create(o.words.slice(e), 4 * t);
            return o.sigBytes = 4 * e, v.create({
              key: o,
              iv: c,
              salt: n
            })
          }
        },
        C = t.PasswordBasedCipher = y.extend({
          cfg: y.cfg.extend({
            kdf: _
          }),
          encrypt: function(r, e, t, n) {
            var i = (n = this.cfg.extend(n)).kdf.execute(t, r.keySize, r.ivSize);
            n.iv = i.iv;
            var o = y.encrypt.call(this, r, e, i.key, n);
            return o.mixIn(i), o
          },
          decrypt: function(r, e, t, n) {
            n = this.cfg.extend(n), e = this._parse(e, n.format);
            var i = n.kdf.execute(t, r.keySize, r.ivSize, e.salt);
            return n.iv = i.iv, y.decrypt.call(this, r, e, i.key, n)
          }
        })
    }(), a.mode.CFB = function() {
      var r = a.lib.BlockCipherMode.extend();

      function e(r, e, t, n) {
        var i = this._iv;
        if (i) {
          var o = i.slice(0);
          this._iv = void 0
        } else o = this._prevBlock;
        n.encryptBlock(o, 0);
        for (var c = 0; c < t; c++) r[e + c] ^= o[c]
      }
      return r.Encryptor = r.extend({
        processBlock: function(r, t) {
          var n = this._cipher,
            i = n.blockSize;
          e.call(this, r, t, i, n), this._prevBlock = r.slice(t, t + i)
        }
      }), r.Decryptor = r.extend({
        processBlock: function(r, t) {
          var n = this._cipher,
            i = n.blockSize,
            o = r.slice(t, t + i);
          e.call(this, r, t, i, n), this._prevBlock = o
        }
      }), r
    }(), a.mode.ECB = ((i = a.lib.BlockCipherMode.extend()).Encryptor = i.extend({
      processBlock: function(r, e) {
        this._cipher.encryptBlock(r, e)
      }
    }), i.Decryptor = i.extend({
      processBlock: function(r, e) {
        this._cipher.decryptBlock(r, e)
      }
    }), i), a.pad.AnsiX923 = {
      pad: function(r, e) {
        var t = r.sigBytes,
          n = 4 * e,
          i = n - t % n,
          o = t + i - 1;
        r.clamp(), r.words[o >>> 2] |= i << 24 - o % 4 * 8, r.sigBytes += i
      },
      unpad: function(r) {
        var e = 255 & r.words[r.sigBytes - 1 >>> 2];
        r.sigBytes -= e
      }
    }, a.mode.OFB = (o = a.lib.BlockCipherMode.extend(), c = o.Encryptor = o.extend({
      processBlock: function(r, e) {
        var t = this._cipher,
          n = t.blockSize,
          i = this._iv,
          o = this._keystream;
        i && (o = this._keystream = i.slice(0), this._iv = void 0), t.encryptBlock(o, 0);
        for (var c = 0; c < n; c++) r[e + c] ^= o[c]
      }
    }), o.Decryptor = c, o), a.pad.NoPadding = {
      pad: function() {},
      unpad: function() {}
    },
    function() {
      var r = a,
        e = r.lib.BlockCipher,
        t = r.algo,
        n = [],
        i = [],
        o = [],
        c = [],
        s = [],
        f = [],
        h = [],
        u = [],
        d = [],
        l = [];
      ! function() {
        for (var r = [], e = 0; e < 256; e++) r[e] = e < 128 ? e << 1 : e << 1 ^ 283;
        var t = 0,
          a = 0;
        for (e = 0; e < 256; e++) {
          var p = a ^ a << 1 ^ a << 2 ^ a << 3 ^ a << 4;
          p = p >>> 8 ^ 255 & p ^ 99, n[t] = p, i[p] = t;
          var v = r[t],
            g = r[v],
            y = r[g],
            _ = 257 * r[p] ^ 16843008 * p;
          o[t] = _ << 24 | _ >>> 8, c[t] = _ << 16 | _ >>> 16, s[t] = _ << 8 | _ >>> 24, f[t] = _;
          _ = 16843009 * y ^ 65537 * g ^ 257 * v ^ 16843008 * t;
          h[p] = _ << 24 | _ >>> 8, u[p] = _ << 16 | _ >>> 16, d[p] = _ << 8 | _ >>> 24, l[p] = _, t ? (t = v ^ r[r[r[y ^ v]]], a ^= r[r[a]]) : t = a = 1
        }
      }();
      var p = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
        v = t.AES = e.extend({
          _doReset: function() {
            for (var r = this._key, e = r.words, t = r.sigBytes / 4, i = 4 * ((this._nRounds = t + 6) + 1), o = this._keySchedule = [], c = 0; c < i; c++)
              if (c < t) o[c] = e[c];
              else {
                var a = o[c - 1];
                c % t ? t > 6 && c % t == 4 && (a = n[a >>> 24] << 24 | n[a >>> 16 & 255] << 16 | n[a >>> 8 & 255] << 8 | n[255 & a]) : (a = n[(a = a << 8 | a >>> 24) >>> 24] << 24 | n[a >>> 16 & 255] << 16 | n[a >>> 8 & 255] << 8 | n[255 & a], a ^= p[c / t | 0] << 24), o[c] = o[c - t] ^ a
              } for (var s = this._invKeySchedule = [], f = 0; f < i; f++) {
              c = i - f;
              if (f % 4) a = o[c];
              else a = o[c - 4];
              s[f] = f < 4 || c <= 4 ? a : h[n[a >>> 24]] ^ u[n[a >>> 16 & 255]] ^ d[n[a >>> 8 & 255]] ^ l[n[255 & a]]
            }
          },
          encryptBlock: function(r, e) {
            this._doCryptBlock(r, e, this._keySchedule, o, c, s, f, n)
          },
          decryptBlock: function(r, e) {
            var t = r[e + 1];
            r[e + 1] = r[e + 3], r[e + 3] = t, this._doCryptBlock(r, e, this._invKeySchedule, h, u, d, l, i);
            t = r[e + 1];
            r[e + 1] = r[e + 3], r[e + 3] = t
          },
          _doCryptBlock: function(r, e, t, n, i, o, c, a) {
            for (var s = this._nRounds, f = r[e] ^ t[0], h = r[e + 1] ^ t[1], u = r[e + 2] ^ t[2], d = r[e + 3] ^ t[3], l = 4, p = 1; p < s; p++) {
              var v = n[f >>> 24] ^ i[h >>> 16 & 255] ^ o[u >>> 8 & 255] ^ c[255 & d] ^ t[l++],
                g = n[h >>> 24] ^ i[u >>> 16 & 255] ^ o[d >>> 8 & 255] ^ c[255 & f] ^ t[l++],
                y = n[u >>> 24] ^ i[d >>> 16 & 255] ^ o[f >>> 8 & 255] ^ c[255 & h] ^ t[l++],
                _ = n[d >>> 24] ^ i[f >>> 16 & 255] ^ o[h >>> 8 & 255] ^ c[255 & u] ^ t[l++];
              f = v, h = g, u = y, d = _
            }
            v = (a[f >>> 24] << 24 | a[h >>> 16 & 255] << 16 | a[u >>> 8 & 255] << 8 | a[255 & d]) ^ t[l++], g = (a[h >>> 24] << 24 | a[u >>> 16 & 255] << 16 | a[d >>> 8 & 255] << 8 | a[255 & f]) ^ t[l++], y = (a[u >>> 24] << 24 | a[d >>> 16 & 255] << 16 | a[f >>> 8 & 255] << 8 | a[255 & h]) ^ t[l++], _ = (a[d >>> 24] << 24 | a[f >>> 16 & 255] << 16 | a[h >>> 8 & 255] << 8 | a[255 & u]) ^ t[l++];
            r[e] = v, r[e + 1] = g, r[e + 2] = y, r[e + 3] = _
          },
          keySize: 8
        });
      r.AES = e._createHelper(v)
    }(), a.pad.ZeroPadding = {
      pad: function(r, e) {
        var t = 4 * e;
        r.clamp(), r.sigBytes += t - (r.sigBytes % t || t)
      },
      unpad: function(r) {
        for (var e = r.words, t = r.sigBytes - 1; !(e[t >>> 2] >>> 24 - t % 4 * 8 & 255);) t--;
        r.sigBytes = t + 1
      }
    },
    function() {
      var r = a,
        e = r.lib.BlockCipher,
        t = r.algo,
        n = [],
        i = [],
        o = [],
        c = [],
        s = [],
        f = [],
        h = [],
        u = [],
        d = [],
        l = [];
      ! function() {
        for (var r = [], e = 0; e < 256; e++) r[e] = e < 128 ? e << 1 : e << 1 ^ 283;
        var t = 0,
          a = 0;
        for (e = 0; e < 256; e++) {
          var p = a ^ a << 1 ^ a << 2 ^ a << 3 ^ a << 4;
          p = p >>> 8 ^ 255 & p ^ 99, n[t] = p, i[p] = t;
          var v = r[t],
            g = r[v],
            y = r[g],
            _ = 257 * r[p] ^ 16843008 * p;
          o[t] = _ << 24 | _ >>> 8, c[t] = _ << 16 | _ >>> 16, s[t] = _ << 8 | _ >>> 24, f[t] = _;
          _ = 16843009 * y ^ 65537 * g ^ 257 * v ^ 16843008 * t;
          h[p] = _ << 24 | _ >>> 8, u[p] = _ << 16 | _ >>> 16, d[p] = _ << 8 | _ >>> 24, l[p] = _, t ? (t = v ^ r[r[r[y ^ v]]], a ^= r[r[a]]) : t = a = 1
        }
      }();
      var p = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
        v = t.AES = e.extend({
          _doReset: function() {
            for (var r = this._key, e = r.words, t = r.sigBytes / 4, i = 4 * ((this._nRounds = t + 6) + 1), o = this._keySchedule = [], c = 0; c < i; c++)
              if (c < t) o[c] = e[c];
              else {
                var a = o[c - 1];
                c % t ? t > 6 && c % t == 4 && (a = n[a >>> 24] << 24 | n[a >>> 16 & 255] << 16 | n[a >>> 8 & 255] << 8 | n[255 & a]) : (a = n[(a = a << 8 | a >>> 24) >>> 24] << 24 | n[a >>> 16 & 255] << 16 | n[a >>> 8 & 255] << 8 | n[255 & a], a ^= p[c / t | 0] << 24), o[c] = o[c - t] ^ a
              } for (var s = this._invKeySchedule = [], f = 0; f < i; f++) {
              c = i - f;
              if (f % 4) a = o[c];
              else a = o[c - 4];
              s[f] = f < 4 || c <= 4 ? a : h[n[a >>> 24]] ^ u[n[a >>> 16 & 255]] ^ d[n[a >>> 8 & 255]] ^ l[n[255 & a]]
            }
          },
          encryptBlock: function(r, e) {
            this._doCryptBlock(r, e, this._keySchedule, o, c, s, f, n)
          },
          decryptBlock: function(r, e) {
            var t = r[e + 1];
            r[e + 1] = r[e + 3], r[e + 3] = t, this._doCryptBlock(r, e, this._invKeySchedule, h, u, d, l, i);
            t = r[e + 1];
            r[e + 1] = r[e + 3], r[e + 3] = t
          },
          _doCryptBlock: function(r, e, t, n, i, o, c, a) {
            for (var s = this._nRounds, f = r[e] ^ t[0], h = r[e + 1] ^ t[1], u = r[e + 2] ^ t[2], d = r[e + 3] ^ t[3], l = 4, p = 1; p < s; p++) {
              var v = n[f >>> 24] ^ i[h >>> 16 & 255] ^ o[u >>> 8 & 255] ^ c[255 & d] ^ t[l++],
                g = n[h >>> 24] ^ i[u >>> 16 & 255] ^ o[d >>> 8 & 255] ^ c[255 & f] ^ t[l++],
                y = n[u >>> 24] ^ i[d >>> 16 & 255] ^ o[f >>> 8 & 255] ^ c[255 & h] ^ t[l++],
                _ = n[d >>> 24] ^ i[f >>> 16 & 255] ^ o[h >>> 8 & 255] ^ c[255 & u] ^ t[l++];
              f = v, h = g, u = y, d = _
            }
            v = (a[f >>> 24] << 24 | a[h >>> 16 & 255] << 16 | a[u >>> 8 & 255] << 8 | a[255 & d]) ^ t[l++], g = (a[h >>> 24] << 24 | a[u >>> 16 & 255] << 16 | a[d >>> 8 & 255] << 8 | a[255 & f]) ^ t[l++], y = (a[u >>> 24] << 24 | a[d >>> 16 & 255] << 16 | a[f >>> 8 & 255] << 8 | a[255 & h]) ^ t[l++], _ = (a[d >>> 24] << 24 | a[f >>> 16 & 255] << 16 | a[h >>> 8 & 255] << 8 | a[255 & u]) ^ t[l++];
            r[e] = v, r[e + 1] = g, r[e + 2] = y, r[e + 3] = _
          },
          keySize: 8
        });
      r.AES = e._createHelper(v)
    }();
  var s = a.enc.Latin1.parse(e),
    f = a.enc.Latin1.parse("Mnz14C2tXod8AUJ5");
  return a.AES.encrypt(r, s, {
    iv: f,
    mode: a.mode.CBC,
    padding: a.pad.Pkcs7
  }).toString()
}, module.exports.md5 = function(r) {
  var a, s, f, h, u, d, l, p, v, g = Array();
  for (g = function(r) {
      var e, t = r.length,
        n = t + 8,
        i = 16 * ((n - n % 64) / 64 + 1),
        o = Array(i - 1),
        c = 0,
        a = 0;
      for (; a < t;) c = a % 4 * 8, o[e = (a - a % 4) / 4] = o[e] | r.charCodeAt(a) << c, a++;
      return c = a % 4 * 8, o[e = (a - a % 4) / 4] = o[e] | 128 << c, o[i - 2] = t << 3, o[i - 1] = t >>> 29, o
    }(r = function(r) {
      for (var e = "", t = 0; t < r.length; t++) {
        var n = r.charCodeAt(t);
        n < 128 ? e += String.fromCharCode(n) : n > 127 && n < 2048 ? (e += String.fromCharCode(n >> 6 | 192), e += String.fromCharCode(63 & n | 128)) : (e += String.fromCharCode(n >> 12 | 224), e += String.fromCharCode(n >> 6 & 63 | 128), e += String.fromCharCode(63 & n | 128))
      }
      return e
    }(r)), d = 1732584193, l = 4023233417, p = 2562383102, v = 271733878, a = 0; a < g.length; a += 16) s = d, f = l, h = p, u = v, d = t(d, l, p, v, g[a + 0], 7, 3614090360), v = t(v, d, l, p, g[a + 1], 12, 3905402710), p = t(p, v, d, l, g[a + 2], 17, 606105819), l = t(l, p, v, d, g[a + 3], 22, 3250441966), d = t(d, l, p, v, g[a + 4], 7, 4118548399), v = t(v, d, l, p, g[a + 5], 12, 1200080426), p = t(p, v, d, l, g[a + 6], 17, 2821735955), l = t(l, p, v, d, g[a + 7], 22, 4249261313), d = t(d, l, p, v, g[a + 8], 7, 1770035416), v = t(v, d, l, p, g[a + 9], 12, 2336552879), p = t(p, v, d, l, g[a + 10], 17, 4294925233), l = t(l, p, v, d, g[a + 11], 22, 2304563134), d = t(d, l, p, v, g[a + 12], 7, 1804603682), v = t(v, d, l, p, g[a + 13], 12, 4254626195), p = t(p, v, d, l, g[a + 14], 17, 2792965006), d = n(d, l = t(l, p, v, d, g[a + 15], 22, 1236535329), p, v, g[a + 1], 5, 4129170786), v = n(v, d, l, p, g[a + 6], 9, 3225465664), p = n(p, v, d, l, g[a + 11], 14, 643717713), l = n(l, p, v, d, g[a + 0], 20, 3921069994), d = n(d, l, p, v, g[a + 5], 5, 3593408605), v = n(v, d, l, p, g[a + 10], 9, 38016083), p = n(p, v, d, l, g[a + 15], 14, 3634488961), l = n(l, p, v, d, g[a + 4], 20, 3889429448), d = n(d, l, p, v, g[a + 9], 5, 568446438), v = n(v, d, l, p, g[a + 14], 9, 3275163606), p = n(p, v, d, l, g[a + 3], 14, 4107603335), l = n(l, p, v, d, g[a + 8], 20, 1163531501), d = n(d, l, p, v, g[a + 13], 5, 2850285829), v = n(v, d, l, p, g[a + 2], 9, 4243563512), p = n(p, v, d, l, g[a + 7], 14, 1735328473), d = i(d, l = n(l, p, v, d, g[a + 12], 20, 2368359562), p, v, g[a + 5], 4, 4294588738), v = i(v, d, l, p, g[a + 8], 11, 2272392833), p = i(p, v, d, l, g[a + 11], 16, 1839030562), l = i(l, p, v, d, g[a + 14], 23, 4259657740), d = i(d, l, p, v, g[a + 1], 4, 2763975236), v = i(v, d, l, p, g[a + 4], 11, 1272893353), p = i(p, v, d, l, g[a + 7], 16, 4139469664), l = i(l, p, v, d, g[a + 10], 23, 3200236656), d = i(d, l, p, v, g[a + 13], 4, 681279174), v = i(v, d, l, p, g[a + 0], 11, 3936430074), p = i(p, v, d, l, g[a + 3], 16, 3572445317), l = i(l, p, v, d, g[a + 6], 23, 76029189), d = i(d, l, p, v, g[a + 9], 4, 3654602809), v = i(v, d, l, p, g[a + 12], 11, 3873151461), p = i(p, v, d, l, g[a + 15], 16, 530742520), d = o(d, l = i(l, p, v, d, g[a + 2], 23, 3299628645), p, v, g[a + 0], 6, 4096336452), v = o(v, d, l, p, g[a + 7], 10, 1126891415), p = o(p, v, d, l, g[a + 14], 15, 2878612391), l = o(l, p, v, d, g[a + 5], 21, 4237533241), d = o(d, l, p, v, g[a + 12], 6, 1700485571), v = o(v, d, l, p, g[a + 3], 10, 2399980690), p = o(p, v, d, l, g[a + 10], 15, 4293915773), l = o(l, p, v, d, g[a + 1], 21, 2240044497), d = o(d, l, p, v, g[a + 8], 6, 1873313359), v = o(v, d, l, p, g[a + 15], 10, 4264355552), p = o(p, v, d, l, g[a + 6], 15, 2734768916), l = o(l, p, v, d, g[a + 13], 21, 1309151649), d = o(d, l, p, v, g[a + 4], 6, 4149444226), v = o(v, d, l, p, g[a + 11], 10, 3174756917), p = o(p, v, d, l, g[a + 2], 15, 718787259), l = o(l, p, v, d, g[a + 9], 21, 3951481745), d = e(d, s), l = e(l, f), p = e(p, h), v = e(v, u);
  return c(d) + c(l) + c(p) + c(v)
}, module.exports.generateMixed = function(r) {
  for (var e = "", t = 0; t < r; t++) {
    e += "abcdefghijklmnoqprstuvwxyzABCDEFGHJIKLMNOPQRSTUVWXYZ0123456789" [Math.ceil(35 * Math.random())]
  }
  return e
}, module.exports.decryptFromBase64 = function() {
  var r, e = (r = [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 62, -1, -1, -1, 63, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, -1, -1, -1, -1, -1, -1, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, -1, -1, -1, -1, -1, -1, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, -1, -1, -1, -1, -1], function(e) {
    var t, n, i, o, c, a, s, f, h, u;
    if ((s = e.length) % 4 != 0) return "";
    if (/[^ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789\+\/\=]/.test(e)) return "";
    for (h = s, (f = "=" == e.charAt(s - 2) ? 1 : "=" == e.charAt(s - 1) ? 2 : 0) > 0 && (h -= 4), h = 3 * (h >> 2) + f, u = new Array(h), c = a = 0; c < s && -1 != (t = r[e.charCodeAt(c++)]) && -1 != (n = r[e.charCodeAt(c++)]) && (u[a++] = String.fromCharCode(t << 2 | (48 & n) >> 4), -1 != (i = r[e.charCodeAt(c++)])) && (u[a++] = String.fromCharCode((15 & n) << 4 | (60 & i) >> 2), -1 != (o = r[e.charCodeAt(c++)]));) u[a++] = String.fromCharCode((3 & i) << 6 | o);
    return u.join("")
  });

  function t(r, e) {
    var t, n = r.length,
      i = n >> 2;
    0 != (3 & n) && ++i, e ? (t = new Array(i + 1))[i] = n : t = new Array(i);
    for (var o = 0; o < n; ++o) t[o >> 2] |= r.charCodeAt(o) << ((3 & o) << 3);
    return t
  }

  function n(r) {
    return 4294967295 & r
  }

  function i(r, e, t, n, i, o) {
    return (t >>> 5 ^ e << 2) + (e >>> 3 ^ t << 4) ^ (r ^ e) + (o[3 & n ^ i] ^ t)
  }

  function o(r, e) {
    return (null == e || e < 0) && (e = r.length), 0 === e ? "" : /^[\x00-\x7f]*$/.test(r) || !/^[\x00-\xff]*$/.test(r) ? e === r.length ? r : r.substr(0, e) : e < 65535 ? function(r, e) {
      for (var t = new Array(e), n = 0, i = 0, o = r.length; n < e && i < o; n++) {
        var c = r.charCodeAt(i++);
        switch (c >> 4) {
          case 0:
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
          case 6:
          case 7:
            t[n] = c;
            break;
          case 12:
          case 13:
            if (!(i < o)) throw new Error("Unfinished UTF-8 octet sequence");
            t[n] = (31 & c) << 6 | 63 & r.charCodeAt(i++);
            break;
          case 14:
            if (!(i + 1 < o)) throw new Error("Unfinished UTF-8 octet sequence");
            t[n] = (15 & c) << 12 | (63 & r.charCodeAt(i++)) << 6 | 63 & r.charCodeAt(i++);
            break;
          case 15:
            if (!(i + 2 < o)) throw new Error("Unfinished UTF-8 octet sequence");
            var a = ((7 & c) << 18 | (63 & r.charCodeAt(i++)) << 12 | (63 & r.charCodeAt(i++)) << 6 | 63 & r.charCodeAt(i++)) - 65536;
            if (!(0 <= a && a <= 1048575)) throw new Error("Character outside valid Unicode range: 0x" + a.toString(16));
            t[n++] = a >> 10 & 1023 | 55296, t[n] = 1023 & a | 56320;
            break;
          default:
            throw new Error("Bad UTF-8 encoding 0x" + c.toString(16))
        }
      }
      return n < e && (t.length = n), String.fromCharCode.apply(String, t)
    }(r, e) : function(r, e) {
      for (var t = [], n = new Array(32768), i = 0, o = 0, c = r.length; i < e && o < c; i++) {
        var a = r.charCodeAt(o++);
        switch (a >> 4) {
          case 0:
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
          case 6:
          case 7:
            n[i] = a;
            break;
          case 12:
          case 13:
            if (!(o < c)) throw new Error("Unfinished UTF-8 octet sequence");
            n[i] = (31 & a) << 6 | 63 & r.charCodeAt(o++);
            break;
          case 14:
            if (!(o + 1 < c)) throw new Error("Unfinished UTF-8 octet sequence");
            n[i] = (15 & a) << 12 | (63 & r.charCodeAt(o++)) << 6 | 63 & r.charCodeAt(o++);
            break;
          case 15:
            if (!(o + 2 < c)) throw new Error("Unfinished UTF-8 octet sequence");
            var s = ((7 & a) << 18 | (63 & r.charCodeAt(o++)) << 12 | (63 & r.charCodeAt(o++)) << 6 | 63 & r.charCodeAt(o++)) - 65536;
            if (!(0 <= s && s <= 1048575)) throw new Error("Character outside valid Unicode range: 0x" + s.toString(16));
            n[i++] = s >> 10 & 1023 | 55296, n[i] = 1023 & s | 56320;
            break;
          default:
            throw new Error("Bad UTF-8 encoding 0x" + a.toString(16))
        }
        if (i >= 32766) {
          var f = i + 1;
          n.length = f, t[t.length] = String.fromCharCode.apply(String, n), e -= f, i = -1
        }
      }
      return i > 0 && (n.length = i, t[t.length] = String.fromCharCode.apply(String, n)), t.join("")
    }(r, e)
  }

  function c(r, e) {
    return null == r || 0 === r.length ? r : (e = function(r) {
      if (/^[\x00-\x7f]*$/.test(r)) return r;
      for (var e = [], t = r.length, n = 0, i = 0; n < t; ++n, ++i) {
        var o = r.charCodeAt(n);
        if (o < 128) e[i] = r.charAt(n);
        else if (o < 2048) e[i] = String.fromCharCode(192 | o >> 6, 128 | 63 & o);
        else {
          if (!(o < 55296 || o > 57343)) {
            if (n + 1 < t) {
              var c = r.charCodeAt(n + 1);
              if (o < 56320 && 56320 <= c && c <= 57343) {
                var a = 65536 + ((1023 & o) << 10 | 1023 & c);
                e[i] = String.fromCharCode(240 | a >> 18 & 63, 128 | a >> 12 & 63, 128 | a >> 6 & 63, 128 | 63 & a), ++n;
                continue
              }
            }
            throw new Error("Malformed string")
          }
          e[i] = String.fromCharCode(224 | o >> 12, 128 | o >> 6 & 63, 128 | 63 & o)
        }
      }
      return e.join("")
    }(e), o(function(r, e) {
      var t = r.length,
        n = t << 2;
      if (e) {
        var i = r[t - 1];
        if (i < (n -= 4) - 3 || i > n) return null;
        n = i
      }
      for (var o = 0; o < t; o++) r[o] = String.fromCharCode(255 & r[o], r[o] >>> 8 & 255, r[o] >>> 16 & 255, r[o] >>> 24 & 255);
      var c = r.join("");
      return e ? c.substring(0, n) : c
    }(function(r, e) {
      var t, o, c, a, s, f = r.length,
        h = f - 1;
      for (t = r[0], c = n(2654435769 * Math.floor(6 + 52 / f)); 0 !== c; c = n(c - 2654435769)) {
        for (a = c >>> 2 & 3, s = h; s > 0; --s) o = r[s - 1], t = r[s] = n(r[s] - i(c, t, o, s, a, e));
        o = r[h], t = r[0] = n(r[0] - i(c, t, o, 0, a, e))
      }
      return r
    }(t(r, !1), ((c = t(e, !1)).length < 4 && (c.length = 4), c)), !0)));
    var c
  }
  return {
    decrypt: c,
    decryptFromBase64: function(r, t) {
      return null == r || 0 === r.length ? r : c(e(r), t)
    }
  }
}().decryptFromBase64;