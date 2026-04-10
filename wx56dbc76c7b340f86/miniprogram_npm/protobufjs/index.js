var e, t, r, i = require("../../@babel/runtime/helpers/typeof");
module.exports = (e = {}, r = function(t, r) {
  if (!e[t]) return require(r);
  if (!e[t].status) {
    var n = e[t].m;
    n._exports = n._tempexports;
    var o = Object.getOwnPropertyDescriptor(n, "exports");
    o && o.configurable && Object.defineProperty(n, "exports", {
      set: function(e) {
        "object" === i(e) && e !== n._exports && (n._exports.__proto__ = e.__proto__, Object.keys(e).forEach((function(t) {
          n._exports[t] = e[t]
        }))), n._tempexports = e
      },
      get: function() {
        return n._tempexports
      }
    }), e[t].status = 1, e[t].func(e[t].req, n, n.exports)
  }
  return e[t].m.exports
}, (t = function(t, r, i) {
  e[t] = {
    status: 0,
    func: r,
    req: i,
    m: {
      exports: {},
      _tempexports: {}
    }
  }
})(1698737666948, (function(e, t, r) {
  t.exports = e("./src/index")
}), (function(e) {
  return r({
    "./src/index": 1698737666949
  } [e], e)
})), t(1698737666949, (function(e, t, r) {
  var i = t.exports = e("./index-light");
  i.build = "full", i.tokenize = e("./tokenize"), i.parse = e("./parse"), i.common = e("./common"), i.Root._configure(i.Type, i.parse, i.common)
}), (function(e) {
  return r({
    "./index-light": 1698737666950,
    "./tokenize": 1698737666979,
    "./parse": 1698737666980,
    "./common": 1698737666981
  } [e], e)
})), t(1698737666950, (function(e, t, r) {
  var i = t.exports = e("./index-minimal");
  i.build = "light", i.load = function(e, t, r) {
    return "function" == typeof t ? (r = t, t = new i.Root) : t || (t = new i.Root), t.load(e, r)
  }, i.loadSync = function(e, t) {
    return t || (t = new i.Root), t.loadSync(e)
  }, i.encoder = e("./encoder"), i.decoder = e("./decoder"), i.verifier = e("./verifier"), i.converter = e("./converter"), i.ReflectionObject = e("./object"), i.Namespace = e("./namespace"), i.Root = e("./root"), i.Enum = e("./enum"), i.Type = e("./type"), i.Field = e("./field"), i.OneOf = e("./oneof"), i.MapField = e("./mapfield"), i.Service = e("./service"), i.Method = e("./method"), i.Message = e("./message"), i.wrappers = e("./wrappers"), i.types = e("./types"), i.util = e("./util"), i.ReflectionObject._configure(i.Root), i.Namespace._configure(i.Type, i.Service, i.Enum), i.Root._configure(i.Type), i.Field._configure(i.Type)
}), (function(e) {
  return r({
    "./index-minimal": 1698737666951,
    "./encoder": 1698737666961,
    "./decoder": 1698737666974,
    "./verifier": 1698737666975,
    "./converter": 1698737666976,
    "./object": 1698737666963,
    "./namespace": 1698737666966,
    "./root": 1698737666978,
    "./enum": 1698737666962,
    "./type": 1698737666965,
    "./field": 1698737666967,
    "./oneof": 1698737666969,
    "./mapfield": 1698737666970,
    "./service": 1698737666971,
    "./method": 1698737666972,
    "./message": 1698737666973,
    "./wrappers": 1698737666977,
    "./types": 1698737666968,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666951, (function(e, t, r) {
  var i = r;

  function n() {
    i.util._configure(), i.Writer._configure(i.BufferWriter), i.Reader._configure(i.BufferReader)
  }
  i.build = "minimal", i.Writer = e("./writer"), i.BufferWriter = e("./writer_buffer"), i.Reader = e("./reader"), i.BufferReader = e("./reader_buffer"), i.util = e("./util/minimal"), i.rpc = e("./rpc"), i.roots = e("./roots"), i.configure = n, n()
}), (function(e) {
  return r({
    "./writer": 1698737666952,
    "./writer_buffer": 1698737666955,
    "./reader": 1698737666956,
    "./reader_buffer": 1698737666957,
    "./util/minimal": 1698737666953,
    "./rpc": 1698737666958,
    "./roots": 1698737666960
  } [e], e)
})), t(1698737666952, (function(e, t, r) {
  t.exports = p;
  var i, n = e("./util/minimal"),
    o = n.LongBits,
    s = n.base64,
    a = n.utf8;

  function u(e, t, r) {
    this.fn = e, this.len = t, this.next = void 0, this.val = r
  }

  function f() {}

  function l(e) {
    this.head = e.head, this.tail = e.tail, this.len = e.len, this.next = e.states
  }

  function p() {
    this.len = 0, this.head = new u(f, 0, 0), this.tail = this.head, this.states = null
  }
  var c = function() {
    return n.Buffer ? function() {
      return (p.create = function() {
        return new i
      })()
    } : function() {
      return new p
    }
  };

  function h(e, t, r) {
    t[r] = 255 & e
  }

  function d(e, t) {
    this.len = e, this.next = void 0, this.val = t
  }

  function y(e, t, r) {
    for (; e.hi;) t[r++] = 127 & e.lo | 128, e.lo = (e.lo >>> 7 | e.hi << 25) >>> 0, e.hi >>>= 7;
    for (; e.lo > 127;) t[r++] = 127 & e.lo | 128, e.lo = e.lo >>> 7;
    t[r++] = e.lo
  }

  function m(e, t, r) {
    t[r] = 255 & e, t[r + 1] = e >>> 8 & 255, t[r + 2] = e >>> 16 & 255, t[r + 3] = e >>> 24
  }
  p.create = c(), p.alloc = function(e) {
    return new n.Array(e)
  }, n.Array !== Array && (p.alloc = n.pool(p.alloc, n.Array.prototype.subarray)), p.prototype._push = function(e, t, r) {
    return this.tail = this.tail.next = new u(e, t, r), this.len += t, this
  }, d.prototype = Object.create(u.prototype), d.prototype.fn = function(e, t, r) {
    for (; e > 127;) t[r++] = 127 & e | 128, e >>>= 7;
    t[r] = e
  }, p.prototype.uint32 = function(e) {
    return this.len += (this.tail = this.tail.next = new d((e >>>= 0) < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5, e)).len, this
  }, p.prototype.int32 = function(e) {
    return e < 0 ? this._push(y, 10, o.fromNumber(e)) : this.uint32(e)
  }, p.prototype.sint32 = function(e) {
    return this.uint32((e << 1 ^ e >> 31) >>> 0)
  }, p.prototype.uint64 = function(e) {
    var t = o.from(e);
    return this._push(y, t.length(), t)
  }, p.prototype.int64 = p.prototype.uint64, p.prototype.sint64 = function(e) {
    var t = o.from(e).zzEncode();
    return this._push(y, t.length(), t)
  }, p.prototype.bool = function(e) {
    return this._push(h, 1, e ? 1 : 0)
  }, p.prototype.fixed32 = function(e) {
    return this._push(m, 4, e >>> 0)
  }, p.prototype.sfixed32 = p.prototype.fixed32, p.prototype.fixed64 = function(e) {
    var t = o.from(e);
    return this._push(m, 4, t.lo)._push(m, 4, t.hi)
  }, p.prototype.sfixed64 = p.prototype.fixed64, p.prototype.float = function(e) {
    return this._push(n.float.writeFloatLE, 4, e)
  }, p.prototype.double = function(e) {
    return this._push(n.float.writeDoubleLE, 8, e)
  };
  var v = n.Array.prototype.set ? function(e, t, r) {
    t.set(e, r)
  } : function(e, t, r) {
    for (var i = 0; i < e.length; ++i) t[r + i] = e[i]
  };
  p.prototype.bytes = function(e) {
    var t = e.length >>> 0;
    if (!t) return this._push(h, 1, 0);
    if (n.isString(e)) {
      var r = p.alloc(t = s.length(e));
      s.decode(e, r, 0), e = r
    }
    return this.uint32(t)._push(v, t, e)
  }, p.prototype.string = function(e) {
    var t = a.length(e);
    return t ? this.uint32(t)._push(a.write, t, e) : this._push(h, 1, 0)
  }, p.prototype.fork = function() {
    return this.states = new l(this), this.head = this.tail = new u(f, 0, 0), this.len = 0, this
  }, p.prototype.reset = function() {
    return this.states ? (this.head = this.states.head, this.tail = this.states.tail, this.len = this.states.len, this.states = this.states.next) : (this.head = this.tail = new u(f, 0, 0), this.len = 0), this
  }, p.prototype.ldelim = function() {
    var e = this.head,
      t = this.tail,
      r = this.len;
    return this.reset().uint32(r), r && (this.tail.next = e.next, this.tail = t, this.len += r), this
  }, p.prototype.finish = function() {
    for (var e = this.head.next, t = this.constructor.alloc(this.len), r = 0; e;) e.fn(e.val, t, r), r += e.len, e = e.next;
    return t
  }, p._configure = function(e) {
    i = e, p.create = c(), i._configure()
  }
}), (function(e) {
  return r({
    "./util/minimal": 1698737666953
  } [e], e)
})), t(1698737666953, (function(e, t, r) {
  var n = r;

  function o(e, t, r) {
    for (var i = Object.keys(t), n = 0; n < i.length; ++n) void 0 !== e[i[n]] && r || (e[i[n]] = t[i[n]]);
    return e
  }

  function s(e) {
    function t(e, r) {
      if (!(this instanceof t)) return new t(e, r);
      Object.defineProperty(this, "message", {
        get: function() {
          return e
        }
      }), Error.captureStackTrace ? Error.captureStackTrace(this, t) : Object.defineProperty(this, "stack", {
        value: (new Error).stack || ""
      }), r && o(this, r)
    }
    return (t.prototype = Object.create(Error.prototype)).constructor = t, Object.defineProperty(t.prototype, "name", {
      get: function() {
        return e
      }
    }), t.prototype.toString = function() {
      return this.name + ": " + this.message
    }, t
  }
  n.asPromise = e("@protobufjs/aspromise"), n.base64 = e("@protobufjs/base64"), n.EventEmitter = e("@protobufjs/eventemitter"), n.float = e("@protobufjs/float"), n.inquire = e("@protobufjs/inquire"), n.utf8 = e("@protobufjs/utf8"), n.pool = e("@protobufjs/pool"), n.LongBits = e("./longbits"), n.isNode = Boolean("undefined" != typeof global && global && global.process && global.process.versions && global.process.versions.node), n.global = n.isNode && global || "undefined" != typeof window && window || "undefined" != typeof self && self || this, n.emptyArray = Object.freeze ? Object.freeze([]) : [], n.emptyObject = Object.freeze ? Object.freeze({}) : {}, n.isInteger = Number.isInteger || function(e) {
    return "number" == typeof e && isFinite(e) && Math.floor(e) === e
  }, n.isString = function(e) {
    return "string" == typeof e || e instanceof String
  }, n.isObject = function(e) {
    return e && "object" === i(e)
  }, n.isset = n.isSet = function(e, t) {
    var r = e[t];
    return !(null == r || !e.hasOwnProperty(t)) && ("object" !== i(r) || (Array.isArray(r) ? r.length : Object.keys(r).length) > 0)
  }, n.Buffer = function() {
    try {
      var e = n.inquire("buffer").Buffer;
      return e.prototype.utf8Write ? e : null
    } catch (e) {
      return null
    }
  }(), n._Buffer_from = null, n._Buffer_allocUnsafe = null, n.newBuffer = function(e) {
    return "number" == typeof e ? n.Buffer ? n._Buffer_allocUnsafe(e) : new n.Array(e) : n.Buffer ? n._Buffer_from(e) : "undefined" == typeof Uint8Array ? e : new Uint8Array(e)
  }, n.Array = "undefined" != typeof Uint8Array ? Uint8Array : Array, n.Long = n.global.dcodeIO && n.global.dcodeIO.Long || n.global.Long || n.inquire("long"), n.key2Re = /^true|false|0|1$/, n.key32Re = /^-?(?:0|[1-9][0-9]*)$/, n.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/, n.longToHash = function(e) {
    return e ? n.LongBits.from(e).toHash() : n.LongBits.zeroHash
  }, n.longFromHash = function(e, t) {
    var r = n.LongBits.fromHash(e);
    return n.Long ? n.Long.fromBits(r.lo, r.hi, t) : r.toNumber(Boolean(t))
  }, n.merge = o, n.lcFirst = function(e) {
    return e.charAt(0).toLowerCase() + e.substring(1)
  }, n.newError = s, n.ProtocolError = s("ProtocolError"), n.oneOfGetter = function(e) {
    for (var t = {}, r = 0; r < e.length; ++r) t[e[r]] = 1;
    return function() {
      for (var e = Object.keys(this), r = e.length - 1; r > -1; --r)
        if (1 === t[e[r]] && void 0 !== this[e[r]] && null !== this[e[r]]) return e[r]
    }
  }, n.oneOfSetter = function(e) {
    return function(t) {
      for (var r = 0; r < e.length; ++r) e[r] !== t && delete this[e[r]]
    }
  }, n.toJSONOptions = {
    longs: String,
    enums: String,
    bytes: String,
    json: !0
  }, n._configure = function() {
    var e = n.Buffer;
    e ? (n._Buffer_from = e.from !== Uint8Array.from && e.from || function(t, r) {
      return new e(t, r)
    }, n._Buffer_allocUnsafe = e.allocUnsafe || function(t) {
      return new e(t)
    }) : n._Buffer_from = n._Buffer_allocUnsafe = null
  }
}), (function(e) {
  return r({
    "./longbits": 1698737666954
  } [e], e)
})), t(1698737666954, (function(e, t, r) {
  t.exports = n;
  var i = e("../util/minimal");

  function n(e, t) {
    this.lo = e >>> 0, this.hi = t >>> 0
  }
  var o = n.zero = new n(0, 0);
  o.toNumber = function() {
    return 0
  }, o.zzEncode = o.zzDecode = function() {
    return this
  }, o.length = function() {
    return 1
  };
  var s = n.zeroHash = "\0\0\0\0\0\0\0\0";
  n.fromNumber = function(e) {
    if (0 === e) return o;
    var t = e < 0;
    t && (e = -e);
    var r = e >>> 0,
      i = (e - r) / 4294967296 >>> 0;
    return t && (i = ~i >>> 0, r = ~r >>> 0, ++r > 4294967295 && (r = 0, ++i > 4294967295 && (i = 0))), new n(r, i)
  }, n.from = function(e) {
    if ("number" == typeof e) return n.fromNumber(e);
    if (i.isString(e)) {
      if (!i.Long) return n.fromNumber(parseInt(e, 10));
      e = i.Long.fromString(e)
    }
    return e.low || e.high ? new n(e.low >>> 0, e.high >>> 0) : o
  }, n.prototype.toNumber = function(e) {
    if (!e && this.hi >>> 31) {
      var t = 1 + ~this.lo >>> 0,
        r = ~this.hi >>> 0;
      return t || (r = r + 1 >>> 0), -(t + 4294967296 * r)
    }
    return this.lo + 4294967296 * this.hi
  }, n.prototype.toLong = function(e) {
    return i.Long ? new i.Long(0 | this.lo, 0 | this.hi, Boolean(e)) : {
      low: 0 | this.lo,
      high: 0 | this.hi,
      unsigned: Boolean(e)
    }
  };
  var a = String.prototype.charCodeAt;
  n.fromHash = function(e) {
    return e === s ? o : new n((a.call(e, 0) | a.call(e, 1) << 8 | a.call(e, 2) << 16 | a.call(e, 3) << 24) >>> 0, (a.call(e, 4) | a.call(e, 5) << 8 | a.call(e, 6) << 16 | a.call(e, 7) << 24) >>> 0)
  }, n.prototype.toHash = function() {
    return String.fromCharCode(255 & this.lo, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, 255 & this.hi, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24)
  }, n.prototype.zzEncode = function() {
    var e = this.hi >> 31;
    return this.hi = ((this.hi << 1 | this.lo >>> 31) ^ e) >>> 0, this.lo = (this.lo << 1 ^ e) >>> 0, this
  }, n.prototype.zzDecode = function() {
    var e = -(1 & this.lo);
    return this.lo = ((this.lo >>> 1 | this.hi << 31) ^ e) >>> 0, this.hi = (this.hi >>> 1 ^ e) >>> 0, this
  }, n.prototype.length = function() {
    var e = this.lo,
      t = (this.lo >>> 28 | this.hi << 4) >>> 0,
      r = this.hi >>> 24;
    return 0 === r ? 0 === t ? e < 16384 ? e < 128 ? 1 : 2 : e < 2097152 ? 3 : 4 : t < 16384 ? t < 128 ? 5 : 6 : t < 2097152 ? 7 : 8 : r < 128 ? 9 : 10
  }
}), (function(e) {
  return r({
    "../util/minimal": 1698737666953
  } [e], e)
})), t(1698737666955, (function(e, t, r) {
  t.exports = o;
  var i = e("./writer");
  (o.prototype = Object.create(i.prototype)).constructor = o;
  var n = e("./util/minimal");

  function o() {
    i.call(this)
  }

  function s(e, t, r) {
    e.length < 40 ? n.utf8.write(e, t, r) : t.utf8Write ? t.utf8Write(e, r) : t.write(e, r)
  }
  o._configure = function() {
    o.alloc = n._Buffer_allocUnsafe, o.writeBytesBuffer = n.Buffer && n.Buffer.prototype instanceof Uint8Array && "set" === n.Buffer.prototype.set.name ? function(e, t, r) {
      t.set(e, r)
    } : function(e, t, r) {
      if (e.copy) e.copy(t, r, 0, e.length);
      else
        for (var i = 0; i < e.length;) t[r++] = e[i++]
    }
  }, o.prototype.bytes = function(e) {
    n.isString(e) && (e = n._Buffer_from(e, "base64"));
    var t = e.length >>> 0;
    return this.uint32(t), t && this._push(o.writeBytesBuffer, t, e), this
  }, o.prototype.string = function(e) {
    var t = n.Buffer.byteLength(e);
    return this.uint32(t), t && this._push(s, t, e), this
  }, o._configure()
}), (function(e) {
  return r({
    "./writer": 1698737666952,
    "./util/minimal": 1698737666953
  } [e], e)
})), t(1698737666956, (function(e, t, r) {
  t.exports = u;
  var i, n = e("./util/minimal"),
    o = n.LongBits,
    s = n.utf8;

  function a(e, t) {
    return RangeError("index out of range: " + e.pos + " + " + (t || 1) + " > " + e.len)
  }

  function u(e) {
    this.buf = e, this.pos = 0, this.len = e.length
  }
  var f, l = "undefined" != typeof Uint8Array ? function(e) {
      if (e instanceof Uint8Array || Array.isArray(e)) return new u(e);
      throw Error("illegal buffer")
    } : function(e) {
      if (Array.isArray(e)) return new u(e);
      throw Error("illegal buffer")
    },
    p = function() {
      return n.Buffer ? function(e) {
        return (u.create = function(e) {
          return n.Buffer.isBuffer(e) ? new i(e) : l(e)
        })(e)
      } : l
    };

  function c() {
    var e = new o(0, 0),
      t = 0;
    if (!(this.len - this.pos > 4)) {
      for (; t < 3; ++t) {
        if (this.pos >= this.len) throw a(this);
        if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 7 * t) >>> 0, this.buf[this.pos++] < 128) return e
      }
      return e.lo = (e.lo | (127 & this.buf[this.pos++]) << 7 * t) >>> 0, e
    }
    for (; t < 4; ++t)
      if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 7 * t) >>> 0, this.buf[this.pos++] < 128) return e;
    if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 28) >>> 0, e.hi = (e.hi | (127 & this.buf[this.pos]) >> 4) >>> 0, this.buf[this.pos++] < 128) return e;
    if (t = 0, this.len - this.pos > 4) {
      for (; t < 5; ++t)
        if (e.hi = (e.hi | (127 & this.buf[this.pos]) << 7 * t + 3) >>> 0, this.buf[this.pos++] < 128) return e
    } else
      for (; t < 5; ++t) {
        if (this.pos >= this.len) throw a(this);
        if (e.hi = (e.hi | (127 & this.buf[this.pos]) << 7 * t + 3) >>> 0, this.buf[this.pos++] < 128) return e
      }
    throw Error("invalid varint encoding")
  }

  function h(e, t) {
    return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0
  }

  function d() {
    if (this.pos + 8 > this.len) throw a(this, 8);
    return new o(h(this.buf, this.pos += 4), h(this.buf, this.pos += 4))
  }
  u.create = p(), u.prototype._slice = n.Array.prototype.subarray || n.Array.prototype.slice, u.prototype.uint32 = (f = 4294967295, function() {
    if (f = (127 & this.buf[this.pos]) >>> 0, this.buf[this.pos++] < 128) return f;
    if (f = (f | (127 & this.buf[this.pos]) << 7) >>> 0, this.buf[this.pos++] < 128) return f;
    if (f = (f | (127 & this.buf[this.pos]) << 14) >>> 0, this.buf[this.pos++] < 128) return f;
    if (f = (f | (127 & this.buf[this.pos]) << 21) >>> 0, this.buf[this.pos++] < 128) return f;
    if (f = (f | (15 & this.buf[this.pos]) << 28) >>> 0, this.buf[this.pos++] < 128) return f;
    if ((this.pos += 5) > this.len) throw this.pos = this.len, a(this, 10);
    return f
  }), u.prototype.int32 = function() {
    return 0 | this.uint32()
  }, u.prototype.sint32 = function() {
    var e = this.uint32();
    return e >>> 1 ^ -(1 & e) | 0
  }, u.prototype.bool = function() {
    return 0 !== this.uint32()
  }, u.prototype.fixed32 = function() {
    if (this.pos + 4 > this.len) throw a(this, 4);
    return h(this.buf, this.pos += 4)
  }, u.prototype.sfixed32 = function() {
    if (this.pos + 4 > this.len) throw a(this, 4);
    return 0 | h(this.buf, this.pos += 4)
  }, u.prototype.float = function() {
    if (this.pos + 4 > this.len) throw a(this, 4);
    var e = n.float.readFloatLE(this.buf, this.pos);
    return this.pos += 4, e
  }, u.prototype.double = function() {
    if (this.pos + 8 > this.len) throw a(this, 4);
    var e = n.float.readDoubleLE(this.buf, this.pos);
    return this.pos += 8, e
  }, u.prototype.bytes = function() {
    var e = this.uint32(),
      t = this.pos,
      r = this.pos + e;
    if (r > this.len) throw a(this, e);
    return this.pos += e, Array.isArray(this.buf) ? this.buf.slice(t, r) : t === r ? new this.buf.constructor(0) : this._slice.call(this.buf, t, r)
  }, u.prototype.string = function() {
    var e = this.bytes();
    return s.read(e, 0, e.length)
  }, u.prototype.skip = function(e) {
    if ("number" == typeof e) {
      if (this.pos + e > this.len) throw a(this, e);
      this.pos += e
    } else
      do {
        if (this.pos >= this.len) throw a(this)
      } while (128 & this.buf[this.pos++]);
    return this
  }, u.prototype.skipType = function(e) {
    switch (e) {
      case 0:
        this.skip();
        break;
      case 1:
        this.skip(8);
        break;
      case 2:
        this.skip(this.uint32());
        break;
      case 3:
        for (; 4 != (e = 7 & this.uint32());) this.skipType(e);
        break;
      case 5:
        this.skip(4);
        break;
      default:
        throw Error("invalid wire type " + e + " at offset " + this.pos)
    }
    return this
  }, u._configure = function(e) {
    i = e, u.create = p(), i._configure();
    var t = n.Long ? "toLong" : "toNumber";
    n.merge(u.prototype, {
      int64: function() {
        return c.call(this)[t](!1)
      },
      uint64: function() {
        return c.call(this)[t](!0)
      },
      sint64: function() {
        return c.call(this).zzDecode()[t](!1)
      },
      fixed64: function() {
        return d.call(this)[t](!0)
      },
      sfixed64: function() {
        return d.call(this)[t](!1)
      }
    })
  }
}), (function(e) {
  return r({
    "./util/minimal": 1698737666953
  } [e], e)
})), t(1698737666957, (function(e, t, r) {
  t.exports = o;
  var i = e("./reader");
  (o.prototype = Object.create(i.prototype)).constructor = o;
  var n = e("./util/minimal");

  function o(e) {
    i.call(this, e)
  }
  o._configure = function() {
    n.Buffer && (o.prototype._slice = n.Buffer.prototype.slice)
  }, o.prototype.string = function() {
    var e = this.uint32();
    return this.buf.utf8Slice ? this.buf.utf8Slice(this.pos, this.pos = Math.min(this.pos + e, this.len)) : this.buf.toString("utf-8", this.pos, this.pos = Math.min(this.pos + e, this.len))
  }, o._configure()
}), (function(e) {
  return r({
    "./reader": 1698737666956,
    "./util/minimal": 1698737666953
  } [e], e)
})), t(1698737666958, (function(e, t, r) {
  r.Service = e("./rpc/service")
}), (function(e) {
  return r({
    "./rpc/service": 1698737666959
  } [e], e)
})), t(1698737666959, (function(e, t, r) {
  t.exports = n;
  var i = e("../util/minimal");

  function n(e, t, r) {
    if ("function" != typeof e) throw TypeError("rpcImpl must be a function");
    i.EventEmitter.call(this), this.rpcImpl = e, this.requestDelimited = Boolean(t), this.responseDelimited = Boolean(r)
  }(n.prototype = Object.create(i.EventEmitter.prototype)).constructor = n, n.prototype.rpcCall = function e(t, r, n, o, s) {
    if (!o) throw TypeError("request must be specified");
    var a = this;
    if (!s) return i.asPromise(e, a, t, r, n, o);
    if (a.rpcImpl) try {
      return a.rpcImpl(t, r[a.requestDelimited ? "encodeDelimited" : "encode"](o).finish(), (function(e, r) {
        if (e) return a.emit("error", e, t), s(e);
        if (null !== r) {
          if (!(r instanceof n)) try {
            r = n[a.responseDelimited ? "decodeDelimited" : "decode"](r)
          } catch (e) {
            return a.emit("error", e, t), s(e)
          }
          return a.emit("data", r, t), s(null, r)
        }
        a.end(!0)
      }))
    } catch (e) {
      return a.emit("error", e, t), void setTimeout((function() {
        s(e)
      }), 0)
    } else setTimeout((function() {
      s(Error("already ended"))
    }), 0)
  }, n.prototype.end = function(e) {
    return this.rpcImpl && (e || this.rpcImpl(null, null, null), this.rpcImpl = null, this.emit("end").off()), this
  }
}), (function(e) {
  return r({
    "../util/minimal": 1698737666953
  } [e], e)
})), t(1698737666960, (function(e, t, r) {
  t.exports = {}
}), (function(e) {
  return r({} [e], e)
})), t(1698737666961, (function(e, t, r) {
  t.exports = function(e) {
    for (var t, r = o.codegen(["m", "w"], e.name + "$encode")("if(!w)")("w=Writer.create()"), a = e.fieldsArray.slice().sort(o.compareFieldsById), u = 0; u < a.length; ++u) {
      var f = a[u].resolve(),
        l = e._fieldsArray.indexOf(f),
        p = f.resolvedType instanceof i ? "int32" : f.type,
        c = n.basic[p];
      t = "m" + o.safeProp(f.name), f.map ? (r("if(%s!=null&&Object.hasOwnProperty.call(m,%j)){", t, f.name)("for(var ks=Object.keys(%s),i=0;i<ks.length;++i){", t)("w.uint32(%i).fork().uint32(%i).%s(ks[i])", (f.id << 3 | 2) >>> 0, 8 | n.mapKey[f.keyType], f.keyType), void 0 === c ? r("types[%i].encode(%s[ks[i]],w.uint32(18).fork()).ldelim().ldelim()", l, t) : r(".uint32(%i).%s(%s[ks[i]]).ldelim()", 16 | c, p, t), r("}")("}")) : f.repeated ? (r("if(%s!=null&&%s.length){", t, t), f.packed && void 0 !== n.packed[p] ? r("w.uint32(%i).fork()", (f.id << 3 | 2) >>> 0)("for(var i=0;i<%s.length;++i)", t)("w.%s(%s[i])", p, t)("w.ldelim()") : (r("for(var i=0;i<%s.length;++i)", t), void 0 === c ? s(r, f, l, t + "[i]") : r("w.uint32(%i).%s(%s[i])", (f.id << 3 | c) >>> 0, p, t)), r("}")) : (f.optional && r("if(%s!=null&&Object.hasOwnProperty.call(m,%j))", t, f.name), void 0 === c ? s(r, f, l, t) : r("w.uint32(%i).%s(%s)", (f.id << 3 | c) >>> 0, p, t))
    }
    return r("return w")
  };
  var i = e("./enum"),
    n = e("./types"),
    o = e("./util");

  function s(e, t, r, i) {
    return t.resolvedType.group ? e("types[%i].encode(%s,w.uint32(%i)).uint32(%i)", r, i, (t.id << 3 | 3) >>> 0, (t.id << 3 | 4) >>> 0) : e("types[%i].encode(%s,w.uint32(%i).fork()).ldelim()", r, i, (t.id << 3 | 2) >>> 0)
  }
}), (function(e) {
  return r({
    "./enum": 1698737666962,
    "./types": 1698737666968,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666962, (function(e, t, r) {
  t.exports = a;
  var n = e("./object");
  ((a.prototype = Object.create(n.prototype)).constructor = a).className = "Enum";
  var o = e("./namespace"),
    s = e("./util");

  function a(e, t, r, o, s) {
    if (n.call(this, e, r), t && "object" !== i(t)) throw TypeError("values must be an object");
    if (this.valuesById = {}, this.values = Object.create(this.valuesById), this.comment = o, this.comments = s || {}, this.reserved = void 0, t)
      for (var a = Object.keys(t), u = 0; u < a.length; ++u) "number" == typeof t[a[u]] && (this.valuesById[this.values[a[u]] = t[a[u]]] = a[u])
  }
  a.fromJSON = function(e, t) {
    var r = new a(e, t.values, t.options, t.comment, t.comments);
    return r.reserved = t.reserved, r
  }, a.prototype.toJSON = function(e) {
    var t = !!e && Boolean(e.keepComments);
    return s.toObject(["options", this.options, "values", this.values, "reserved", this.reserved && this.reserved.length ? this.reserved : void 0, "comment", t ? this.comment : void 0, "comments", t ? this.comments : void 0])
  }, a.prototype.add = function(e, t, r) {
    if (!s.isString(e)) throw TypeError("name must be a string");
    if (!s.isInteger(t)) throw TypeError("id must be an integer");
    if (void 0 !== this.values[e]) throw Error("duplicate name '" + e + "' in " + this);
    if (this.isReservedId(t)) throw Error("id " + t + " is reserved in " + this);
    if (this.isReservedName(e)) throw Error("name '" + e + "' is reserved in " + this);
    if (void 0 !== this.valuesById[t]) {
      if (!this.options || !this.options.allow_alias) throw Error("duplicate id " + t + " in " + this);
      this.values[e] = t
    } else this.valuesById[this.values[e] = t] = e;
    return this.comments[e] = r || null, this
  }, a.prototype.remove = function(e) {
    if (!s.isString(e)) throw TypeError("name must be a string");
    var t = this.values[e];
    if (null == t) throw Error("name '" + e + "' does not exist in " + this);
    return delete this.valuesById[t], delete this.values[e], delete this.comments[e], this
  }, a.prototype.isReservedId = function(e) {
    return o.isReservedId(this.reserved, e)
  }, a.prototype.isReservedName = function(e) {
    return o.isReservedName(this.reserved, e)
  }
}), (function(e) {
  return r({
    "./object": 1698737666963,
    "./namespace": 1698737666966,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666963, (function(e, t, r) {
  t.exports = o, o.className = "ReflectionObject";
  var i, n = e("./util");

  function o(e, t) {
    if (!n.isString(e)) throw TypeError("name must be a string");
    if (t && !n.isObject(t)) throw TypeError("options must be an object");
    this.options = t, this.parsedOptions = null, this.name = e, this.parent = null, this.resolved = !1, this.comment = null, this.filename = null
  }
  Object.defineProperties(o.prototype, {
    root: {
      get: function() {
        for (var e = this; null !== e.parent;) e = e.parent;
        return e
      }
    },
    fullName: {
      get: function() {
        for (var e = [this.name], t = this.parent; t;) e.unshift(t.name), t = t.parent;
        return e.join(".")
      }
    }
  }), o.prototype.toJSON = function() {
    throw Error()
  }, o.prototype.onAdd = function(e) {
    this.parent && this.parent !== e && this.parent.remove(this), this.parent = e, this.resolved = !1;
    var t = e.root;
    t instanceof i && t._handleAdd(this)
  }, o.prototype.onRemove = function(e) {
    var t = e.root;
    t instanceof i && t._handleRemove(this), this.parent = null, this.resolved = !1
  }, o.prototype.resolve = function() {
    return this.resolved || this.root instanceof i && (this.resolved = !0), this
  }, o.prototype.getOption = function(e) {
    if (this.options) return this.options[e]
  }, o.prototype.setOption = function(e, t, r) {
    return r && this.options && void 0 !== this.options[e] || ((this.options || (this.options = {}))[e] = t), this
  }, o.prototype.setParsedOption = function(e, t, r) {
    this.parsedOptions || (this.parsedOptions = []);
    var i = this.parsedOptions;
    if (r) {
      var o = i.find((function(t) {
        return Object.prototype.hasOwnProperty.call(t, e)
      }));
      if (o) {
        var s = o[e];
        n.setProperty(s, r, t)
      } else(o = {})[e] = n.setProperty({}, r, t), i.push(o)
    } else {
      var a = {};
      a[e] = t, i.push(a)
    }
    return this
  }, o.prototype.setOptions = function(e, t) {
    if (e)
      for (var r = Object.keys(e), i = 0; i < r.length; ++i) this.setOption(r[i], e[r[i]], t);
    return this
  }, o.prototype.toString = function() {
    var e = this.constructor.className,
      t = this.fullName;
    return t.length ? e + " " + t : e
  }, o._configure = function(e) {
    i = e
  }
}), (function(e) {
  return r({
    "./util": 1698737666964
  } [e], e)
})), t(1698737666964, (function(e, t, r) {
  var n, o, s = t.exports = e("./util/minimal"),
    a = e("./roots");
  s.codegen = e("@protobufjs/codegen"), s.fetch = e("@protobufjs/fetch"), s.path = e("@protobufjs/path"), s.fs = s.inquire("fs"), s.toArray = function(e) {
    if (e) {
      for (var t = Object.keys(e), r = new Array(t.length), i = 0; i < t.length;) r[i] = e[t[i++]];
      return r
    }
    return []
  }, s.toObject = function(e) {
    for (var t = {}, r = 0; r < e.length;) {
      var i = e[r++],
        n = e[r++];
      void 0 !== n && (t[i] = n)
    }
    return t
  };
  var u = /\\/g,
    f = /"/g;
  s.isReserved = function(e) {
    return /^(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$/.test(e)
  }, s.safeProp = function(e) {
    return !/^[$\w_]+$/.test(e) || s.isReserved(e) ? '["' + e.replace(u, "\\\\").replace(f, '\\"') + '"]' : "." + e
  }, s.ucFirst = function(e) {
    return e.charAt(0).toUpperCase() + e.substring(1)
  };
  var l = /_([a-z])/g;
  s.camelCase = function(e) {
    return e.substring(0, 1) + e.substring(1).replace(l, (function(e, t) {
      return t.toUpperCase()
    }))
  }, s.compareFieldsById = function(e, t) {
    return e.id - t.id
  }, s.decorateType = function(t, r) {
    if (t.$type) return r && t.$type.name !== r && (s.decorateRoot.remove(t.$type), t.$type.name = r, s.decorateRoot.add(t.$type)), t.$type;
    n || (n = e("./type"));
    var i = new n(r || t.name);
    return s.decorateRoot.add(i), i.ctor = t, Object.defineProperty(t, "$type", {
      value: i,
      enumerable: !1
    }), Object.defineProperty(t.prototype, "$type", {
      value: i,
      enumerable: !1
    }), i
  };
  var p = 0;
  s.decorateEnum = function(t) {
    if (t.$type) return t.$type;
    o || (o = e("./enum"));
    var r = new o("Enum" + p++, t);
    return s.decorateRoot.add(r), Object.defineProperty(t, "$type", {
      value: r,
      enumerable: !1
    }), r
  }, s.setProperty = function(e, t, r) {
    if ("object" !== i(e)) throw TypeError("dst must be an object");
    if (!t) throw TypeError("path must be specified");
    return function e(t, r, i) {
      var n = r.shift();
      if ("__proto__" === n || "prototype" === n) return t;
      if (r.length > 0) t[n] = e(t[n] || {}, r, i);
      else {
        var o = t[n];
        o && (i = [].concat(o).concat(i)), t[n] = i
      }
      return t
    }(e, t = t.split("."), r)
  }, Object.defineProperty(s, "decorateRoot", {
    get: function() {
      return a.decorated || (a.decorated = new(e("./root")))
    }
  })
}), (function(e) {
  return r({
    "./util/minimal": 1698737666953,
    "./roots": 1698737666960,
    "./type": 1698737666965,
    "./enum": 1698737666962,
    "./root": 1698737666978
  } [e], e)
})), t(1698737666965, (function(e, t, r) {
  t.exports = g;
  var i = e("./namespace");
  ((g.prototype = Object.create(i.prototype)).constructor = g).className = "Type";
  var n = e("./enum"),
    o = e("./oneof"),
    s = e("./field"),
    a = e("./mapfield"),
    u = e("./service"),
    f = e("./message"),
    l = e("./reader"),
    p = e("./writer"),
    c = e("./util"),
    h = e("./encoder"),
    d = e("./decoder"),
    y = e("./verifier"),
    m = e("./converter"),
    v = e("./wrappers");

  function g(e, t) {
    i.call(this, e, t), this.fields = {}, this.oneofs = void 0, this.extensions = void 0, this.reserved = void 0, this.group = void 0, this._fieldsById = null, this._fieldsArray = null, this._oneofsArray = null, this._ctor = null
  }

  function b(e) {
    return e._fieldsById = e._fieldsArray = e._oneofsArray = null, delete e.encode, delete e.decode, delete e.verify, e
  }
  Object.defineProperties(g.prototype, {
    fieldsById: {
      get: function() {
        if (this._fieldsById) return this._fieldsById;
        this._fieldsById = {};
        for (var e = Object.keys(this.fields), t = 0; t < e.length; ++t) {
          var r = this.fields[e[t]],
            i = r.id;
          if (this._fieldsById[i]) throw Error("duplicate id " + i + " in " + this);
          this._fieldsById[i] = r
        }
        return this._fieldsById
      }
    },
    fieldsArray: {
      get: function() {
        return this._fieldsArray || (this._fieldsArray = c.toArray(this.fields))
      }
    },
    oneofsArray: {
      get: function() {
        return this._oneofsArray || (this._oneofsArray = c.toArray(this.oneofs))
      }
    },
    ctor: {
      get: function() {
        return this._ctor || (this.ctor = g.generateConstructor(this)())
      },
      set: function(e) {
        var t = e.prototype;
        t instanceof f || ((e.prototype = new f).constructor = e, c.merge(e.prototype, t)), e.$type = e.prototype.$type = this, c.merge(e, f, !0), this._ctor = e;
        for (var r = 0; r < this.fieldsArray.length; ++r) this._fieldsArray[r].resolve();
        var i = {};
        for (r = 0; r < this.oneofsArray.length; ++r) i[this._oneofsArray[r].resolve().name] = {
          get: c.oneOfGetter(this._oneofsArray[r].oneof),
          set: c.oneOfSetter(this._oneofsArray[r].oneof)
        };
        r && Object.defineProperties(e.prototype, i)
      }
    }
  }), g.generateConstructor = function(e) {
    for (var t, r = c.codegen(["p"], e.name), i = 0; i < e.fieldsArray.length; ++i)(t = e._fieldsArray[i]).map ? r("this%s={}", c.safeProp(t.name)) : t.repeated && r("this%s=[]", c.safeProp(t.name));
    return r("if(p)for(var ks=Object.keys(p),i=0;i<ks.length;++i)if(p[ks[i]]!=null)")("this[ks[i]]=p[ks[i]]")
  }, g.fromJSON = function(e, t) {
    var r = new g(e, t.options);
    r.extensions = t.extensions, r.reserved = t.reserved;
    for (var f = Object.keys(t.fields), l = 0; l < f.length; ++l) r.add((void 0 !== t.fields[f[l]].keyType ? a.fromJSON : s.fromJSON)(f[l], t.fields[f[l]]));
    if (t.oneofs)
      for (f = Object.keys(t.oneofs), l = 0; l < f.length; ++l) r.add(o.fromJSON(f[l], t.oneofs[f[l]]));
    if (t.nested)
      for (f = Object.keys(t.nested), l = 0; l < f.length; ++l) {
        var p = t.nested[f[l]];
        r.add((void 0 !== p.id ? s.fromJSON : void 0 !== p.fields ? g.fromJSON : void 0 !== p.values ? n.fromJSON : void 0 !== p.methods ? u.fromJSON : i.fromJSON)(f[l], p))
      }
    return t.extensions && t.extensions.length && (r.extensions = t.extensions), t.reserved && t.reserved.length && (r.reserved = t.reserved), t.group && (r.group = !0), t.comment && (r.comment = t.comment), r
  }, g.prototype.toJSON = function(e) {
    var t = i.prototype.toJSON.call(this, e),
      r = !!e && Boolean(e.keepComments);
    return c.toObject(["options", t && t.options || void 0, "oneofs", i.arrayToJSON(this.oneofsArray, e), "fields", i.arrayToJSON(this.fieldsArray.filter((function(e) {
      return !e.declaringField
    })), e) || {}, "extensions", this.extensions && this.extensions.length ? this.extensions : void 0, "reserved", this.reserved && this.reserved.length ? this.reserved : void 0, "group", this.group || void 0, "nested", t && t.nested || void 0, "comment", r ? this.comment : void 0])
  }, g.prototype.resolveAll = function() {
    for (var e = this.fieldsArray, t = 0; t < e.length;) e[t++].resolve();
    var r = this.oneofsArray;
    for (t = 0; t < r.length;) r[t++].resolve();
    return i.prototype.resolveAll.call(this)
  }, g.prototype.get = function(e) {
    return this.fields[e] || this.oneofs && this.oneofs[e] || this.nested && this.nested[e] || null
  }, g.prototype.add = function(e) {
    if (this.get(e.name)) throw Error("duplicate name '" + e.name + "' in " + this);
    if (e instanceof s && void 0 === e.extend) {
      if (this._fieldsById ? this._fieldsById[e.id] : this.fieldsById[e.id]) throw Error("duplicate id " + e.id + " in " + this);
      if (this.isReservedId(e.id)) throw Error("id " + e.id + " is reserved in " + this);
      if (this.isReservedName(e.name)) throw Error("name '" + e.name + "' is reserved in " + this);
      return e.parent && e.parent.remove(e), this.fields[e.name] = e, e.message = this, e.onAdd(this), b(this)
    }
    return e instanceof o ? (this.oneofs || (this.oneofs = {}), this.oneofs[e.name] = e, e.onAdd(this), b(this)) : i.prototype.add.call(this, e)
  }, g.prototype.remove = function(e) {
    if (e instanceof s && void 0 === e.extend) {
      if (!this.fields || this.fields[e.name] !== e) throw Error(e + " is not a member of " + this);
      return delete this.fields[e.name], e.parent = null, e.onRemove(this), b(this)
    }
    if (e instanceof o) {
      if (!this.oneofs || this.oneofs[e.name] !== e) throw Error(e + " is not a member of " + this);
      return delete this.oneofs[e.name], e.parent = null, e.onRemove(this), b(this)
    }
    return i.prototype.remove.call(this, e)
  }, g.prototype.isReservedId = function(e) {
    return i.isReservedId(this.reserved, e)
  }, g.prototype.isReservedName = function(e) {
    return i.isReservedName(this.reserved, e)
  }, g.prototype.create = function(e) {
    return new this.ctor(e)
  }, g.prototype.setup = function() {
    for (var e = this.fullName, t = [], r = 0; r < this.fieldsArray.length; ++r) t.push(this._fieldsArray[r].resolve().resolvedType);
    this.encode = h(this)({
      Writer: p,
      types: t,
      util: c
    }), this.decode = d(this)({
      Reader: l,
      types: t,
      util: c
    }), this.verify = y(this)({
      types: t,
      util: c
    }), this.fromObject = m.fromObject(this)({
      types: t,
      util: c
    }), this.toObject = m.toObject(this)({
      types: t,
      util: c
    });
    var i = v[e];
    if (i) {
      var n = Object.create(this);
      n.fromObject = this.fromObject, this.fromObject = i.fromObject.bind(n), n.toObject = this.toObject, this.toObject = i.toObject.bind(n)
    }
    return this
  }, g.prototype.encode = function(e, t) {
    return this.setup().encode(e, t)
  }, g.prototype.encodeDelimited = function(e, t) {
    return this.encode(e, t && t.len ? t.fork() : t).ldelim()
  }, g.prototype.decode = function(e, t) {
    return this.setup().decode(e, t)
  }, g.prototype.decodeDelimited = function(e) {
    return e instanceof l || (e = l.create(e)), this.decode(e, e.uint32())
  }, g.prototype.verify = function(e) {
    return this.setup().verify(e)
  }, g.prototype.fromObject = function(e) {
    return this.setup().fromObject(e)
  }, g.prototype.toObject = function(e, t) {
    return this.setup().toObject(e, t)
  }, g.d = function(e) {
    return function(t) {
      c.decorateType(t, e)
    }
  }
}), (function(e) {
  return r({
    "./namespace": 1698737666966,
    "./enum": 1698737666962,
    "./oneof": 1698737666969,
    "./field": 1698737666967,
    "./mapfield": 1698737666970,
    "./service": 1698737666971,
    "./message": 1698737666973,
    "./reader": 1698737666956,
    "./writer": 1698737666952,
    "./util": 1698737666964,
    "./encoder": 1698737666961,
    "./decoder": 1698737666974,
    "./verifier": 1698737666975,
    "./converter": 1698737666976,
    "./wrappers": 1698737666977
  } [e], e)
})), t(1698737666966, (function(e, t, r) {
  t.exports = p;
  var i = e("./object");
  ((p.prototype = Object.create(i.prototype)).constructor = p).className = "Namespace";
  var n, o, s, a = e("./field"),
    u = e("./oneof"),
    f = e("./util");

  function l(e, t) {
    if (e && e.length) {
      for (var r = {}, i = 0; i < e.length; ++i) r[e[i].name] = e[i].toJSON(t);
      return r
    }
  }

  function p(e, t) {
    i.call(this, e, t), this.nested = void 0, this._nestedArray = null
  }

  function c(e) {
    return e._nestedArray = null, e
  }
  p.fromJSON = function(e, t) {
    return new p(e, t.options).addJSON(t.nested)
  }, p.arrayToJSON = l, p.isReservedId = function(e, t) {
    if (e)
      for (var r = 0; r < e.length; ++r)
        if ("string" != typeof e[r] && e[r][0] <= t && e[r][1] > t) return !0;
    return !1
  }, p.isReservedName = function(e, t) {
    if (e)
      for (var r = 0; r < e.length; ++r)
        if (e[r] === t) return !0;
    return !1
  }, Object.defineProperty(p.prototype, "nestedArray", {
    get: function() {
      return this._nestedArray || (this._nestedArray = f.toArray(this.nested))
    }
  }), p.prototype.toJSON = function(e) {
    return f.toObject(["options", this.options, "nested", l(this.nestedArray, e)])
  }, p.prototype.addJSON = function(e) {
    if (e)
      for (var t, r = Object.keys(e), i = 0; i < r.length; ++i) t = e[r[i]], this.add((void 0 !== t.fields ? n.fromJSON : void 0 !== t.values ? s.fromJSON : void 0 !== t.methods ? o.fromJSON : void 0 !== t.id ? a.fromJSON : p.fromJSON)(r[i], t));
    return this
  }, p.prototype.get = function(e) {
    return this.nested && this.nested[e] || null
  }, p.prototype.getEnum = function(e) {
    if (this.nested && this.nested[e] instanceof s) return this.nested[e].values;
    throw Error("no such enum: " + e)
  }, p.prototype.add = function(e) {
    if (!(e instanceof a && void 0 !== e.extend || e instanceof n || e instanceof s || e instanceof o || e instanceof p || e instanceof u)) throw TypeError("object must be a valid nested object");
    if (this.nested) {
      var t = this.get(e.name);
      if (t) {
        if (!(t instanceof p && e instanceof p) || t instanceof n || t instanceof o) throw Error("duplicate name '" + e.name + "' in " + this);
        for (var r = t.nestedArray, i = 0; i < r.length; ++i) e.add(r[i]);
        this.remove(t), this.nested || (this.nested = {}), e.setOptions(t.options, !0)
      }
    } else this.nested = {};
    return this.nested[e.name] = e, e.onAdd(this), c(this)
  }, p.prototype.remove = function(e) {
    if (!(e instanceof i)) throw TypeError("object must be a ReflectionObject");
    if (e.parent !== this) throw Error(e + " is not a member of " + this);
    return delete this.nested[e.name], Object.keys(this.nested).length || (this.nested = void 0), e.onRemove(this), c(this)
  }, p.prototype.define = function(e, t) {
    if (f.isString(e)) e = e.split(".");
    else if (!Array.isArray(e)) throw TypeError("illegal path");
    if (e && e.length && "" === e[0]) throw Error("path must be relative");
    for (var r = this; e.length > 0;) {
      var i = e.shift();
      if (r.nested && r.nested[i]) {
        if (!((r = r.nested[i]) instanceof p)) throw Error("path conflicts with non-namespace objects")
      } else r.add(r = new p(i))
    }
    return t && r.addJSON(t), r
  }, p.prototype.resolveAll = function() {
    for (var e = this.nestedArray, t = 0; t < e.length;) e[t] instanceof p ? e[t++].resolveAll() : e[t++].resolve();
    return this.resolve()
  }, p.prototype.lookup = function(e, t, r) {
    if ("boolean" == typeof t ? (r = t, t = void 0) : t && !Array.isArray(t) && (t = [t]), f.isString(e) && e.length) {
      if ("." === e) return this.root;
      e = e.split(".")
    } else if (!e.length) return this;
    if ("" === e[0]) return this.root.lookup(e.slice(1), t);
    var i = this.get(e[0]);
    if (i) {
      if (1 === e.length) {
        if (!t || t.indexOf(i.constructor) > -1) return i
      } else if (i instanceof p && (i = i.lookup(e.slice(1), t, !0))) return i
    } else
      for (var n = 0; n < this.nestedArray.length; ++n)
        if (this._nestedArray[n] instanceof p && (i = this._nestedArray[n].lookup(e, t, !0))) return i;
    return null === this.parent || r ? null : this.parent.lookup(e, t)
  }, p.prototype.lookupType = function(e) {
    var t = this.lookup(e, [n]);
    if (!t) throw Error("no such type: " + e);
    return t
  }, p.prototype.lookupEnum = function(e) {
    var t = this.lookup(e, [s]);
    if (!t) throw Error("no such Enum '" + e + "' in " + this);
    return t
  }, p.prototype.lookupTypeOrEnum = function(e) {
    var t = this.lookup(e, [n, s]);
    if (!t) throw Error("no such Type or Enum '" + e + "' in " + this);
    return t
  }, p.prototype.lookupService = function(e) {
    var t = this.lookup(e, [o]);
    if (!t) throw Error("no such Service '" + e + "' in " + this);
    return t
  }, p._configure = function(e, t, r) {
    n = e, o = t, s = r
  }
}), (function(e) {
  return r({
    "./object": 1698737666963,
    "./field": 1698737666967,
    "./oneof": 1698737666969,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666967, (function(e, t, r) {
  t.exports = l;
  var n = e("./object");
  ((l.prototype = Object.create(n.prototype)).constructor = l).className = "Field";
  var o, s = e("./enum"),
    a = e("./types"),
    u = e("./util"),
    f = /^required|optional|repeated$/;

  function l(e, t, r, i, o, s, l) {
    if (u.isObject(i) ? (l = o, s = i, i = o = void 0) : u.isObject(o) && (l = s, s = o, o = void 0), n.call(this, e, s), !u.isInteger(t) || t < 0) throw TypeError("id must be a non-negative integer");
    if (!u.isString(r)) throw TypeError("type must be a string");
    if (void 0 !== i && !f.test(i = i.toString().toLowerCase())) throw TypeError("rule must be a string rule");
    if (void 0 !== o && !u.isString(o)) throw TypeError("extend must be a string");
    "proto3_optional" === i && (i = "optional"), this.rule = i && "optional" !== i ? i : void 0, this.type = r, this.id = t, this.extend = o || void 0, this.required = "required" === i, this.optional = !this.required, this.repeated = "repeated" === i, this.map = !1, this.message = null, this.partOf = null, this.typeDefault = null, this.defaultValue = null, this.long = !!u.Long && void 0 !== a.long[r], this.bytes = "bytes" === r, this.resolvedType = null, this.extensionField = null, this.declaringField = null, this._packed = null, this.comment = l
  }
  l.fromJSON = function(e, t) {
    return new l(e, t.id, t.type, t.rule, t.extend, t.options, t.comment)
  }, Object.defineProperty(l.prototype, "packed", {
    get: function() {
      return null === this._packed && (this._packed = !1 !== this.getOption("packed")), this._packed
    }
  }), l.prototype.setOption = function(e, t, r) {
    return "packed" === e && (this._packed = null), n.prototype.setOption.call(this, e, t, r)
  }, l.prototype.toJSON = function(e) {
    var t = !!e && Boolean(e.keepComments);
    return u.toObject(["rule", "optional" !== this.rule && this.rule || void 0, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", t ? this.comment : void 0])
  }, l.prototype.resolve = function() {
    if (this.resolved) return this;
    if (void 0 === (this.typeDefault = a.defaults[this.type]) && (this.resolvedType = (this.declaringField ? this.declaringField.parent : this.parent).lookupTypeOrEnum(this.type), this.resolvedType instanceof o ? this.typeDefault = null : this.typeDefault = this.resolvedType.values[Object.keys(this.resolvedType.values)[0]]), this.options && null != this.options.default && (this.typeDefault = this.options.default, this.resolvedType instanceof s && "string" == typeof this.typeDefault && (this.typeDefault = this.resolvedType.values[this.typeDefault])), this.options && (!0 !== this.options.packed && (void 0 === this.options.packed || !this.resolvedType || this.resolvedType instanceof s) || delete this.options.packed, Object.keys(this.options).length || (this.options = void 0)), this.long) this.typeDefault = u.Long.fromNumber(this.typeDefault, "u" === this.type.charAt(0)), Object.freeze && Object.freeze(this.typeDefault);
    else if (this.bytes && "string" == typeof this.typeDefault) {
      var e;
      u.base64.test(this.typeDefault) ? u.base64.decode(this.typeDefault, e = u.newBuffer(u.base64.length(this.typeDefault)), 0) : u.utf8.write(this.typeDefault, e = u.newBuffer(u.utf8.length(this.typeDefault)), 0), this.typeDefault = e
    }
    return this.map ? this.defaultValue = u.emptyObject : this.repeated ? this.defaultValue = u.emptyArray : this.defaultValue = this.typeDefault, this.parent instanceof o && (this.parent.ctor.prototype[this.name] = this.defaultValue), n.prototype.resolve.call(this)
  }, l.d = function(e, t, r, n) {
    return "function" == typeof t ? t = u.decorateType(t).name : t && "object" === i(t) && (t = u.decorateEnum(t).name),
      function(i, o) {
        u.decorateType(i.constructor).add(new l(o, e, t, r, {
          default: n
        }))
      }
  }, l._configure = function(e) {
    o = e
  }
}), (function(e) {
  return r({
    "./object": 1698737666963,
    "./enum": 1698737666962,
    "./types": 1698737666968,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666968, (function(e, t, r) {
  var i = r,
    n = e("./util"),
    o = ["double", "float", "int32", "uint32", "sint32", "fixed32", "sfixed32", "int64", "uint64", "sint64", "fixed64", "sfixed64", "bool", "string", "bytes"];

  function s(e, t) {
    var r = 0,
      i = {};
    for (t |= 0; r < e.length;) i[o[r + t]] = e[r++];
    return i
  }
  i.basic = s([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2, 2]), i.defaults = s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, !1, "", n.emptyArray, null]), i.long = s([0, 0, 0, 1, 1], 7), i.mapKey = s([0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2], 2), i.packed = s([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0])
}), (function(e) {
  return r({
    "./util": 1698737666964
  } [e], e)
})), t(1698737666969, (function(e, t, r) {
  t.exports = s;
  var i = e("./object");
  ((s.prototype = Object.create(i.prototype)).constructor = s).className = "OneOf";
  var n = e("./field"),
    o = e("./util");

  function s(e, t, r, n) {
    if (Array.isArray(t) || (r = t, t = void 0), i.call(this, e, r), void 0 !== t && !Array.isArray(t)) throw TypeError("fieldNames must be an Array");
    this.oneof = t || [], this.fieldsArray = [], this.comment = n
  }

  function a(e) {
    if (e.parent)
      for (var t = 0; t < e.fieldsArray.length; ++t) e.fieldsArray[t].parent || e.parent.add(e.fieldsArray[t])
  }
  s.fromJSON = function(e, t) {
    return new s(e, t.oneof, t.options, t.comment)
  }, s.prototype.toJSON = function(e) {
    var t = !!e && Boolean(e.keepComments);
    return o.toObject(["options", this.options, "oneof", this.oneof, "comment", t ? this.comment : void 0])
  }, s.prototype.add = function(e) {
    if (!(e instanceof n)) throw TypeError("field must be a Field");
    return e.parent && e.parent !== this.parent && e.parent.remove(e), this.oneof.push(e.name), this.fieldsArray.push(e), e.partOf = this, a(this), this
  }, s.prototype.remove = function(e) {
    if (!(e instanceof n)) throw TypeError("field must be a Field");
    var t = this.fieldsArray.indexOf(e);
    if (t < 0) throw Error(e + " is not a member of " + this);
    return this.fieldsArray.splice(t, 1), (t = this.oneof.indexOf(e.name)) > -1 && this.oneof.splice(t, 1), e.partOf = null, this
  }, s.prototype.onAdd = function(e) {
    i.prototype.onAdd.call(this, e);
    for (var t = 0; t < this.oneof.length; ++t) {
      var r = e.get(this.oneof[t]);
      r && !r.partOf && (r.partOf = this, this.fieldsArray.push(r))
    }
    a(this)
  }, s.prototype.onRemove = function(e) {
    for (var t, r = 0; r < this.fieldsArray.length; ++r)(t = this.fieldsArray[r]).parent && t.parent.remove(t);
    i.prototype.onRemove.call(this, e)
  }, s.d = function() {
    for (var e = new Array(arguments.length), t = 0; t < arguments.length;) e[t] = arguments[t++];
    return function(t, r) {
      o.decorateType(t.constructor).add(new s(r, e)), Object.defineProperty(t, r, {
        get: o.oneOfGetter(e),
        set: o.oneOfSetter(e)
      })
    }
  }
}), (function(e) {
  return r({
    "./object": 1698737666963,
    "./field": 1698737666967,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666970, (function(e, t, r) {
  t.exports = a;
  var n = e("./field");
  ((a.prototype = Object.create(n.prototype)).constructor = a).className = "MapField";
  var o = e("./types"),
    s = e("./util");

  function a(e, t, r, i, o, a) {
    if (n.call(this, e, t, i, void 0, void 0, o, a), !s.isString(r)) throw TypeError("keyType must be a string");
    this.keyType = r, this.resolvedKeyType = null, this.map = !0
  }
  a.fromJSON = function(e, t) {
    return new a(e, t.id, t.keyType, t.type, t.options, t.comment)
  }, a.prototype.toJSON = function(e) {
    var t = !!e && Boolean(e.keepComments);
    return s.toObject(["keyType", this.keyType, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", t ? this.comment : void 0])
  }, a.prototype.resolve = function() {
    if (this.resolved) return this;
    if (void 0 === o.mapKey[this.keyType]) throw Error("invalid key type: " + this.keyType);
    return n.prototype.resolve.call(this)
  }, a.d = function(e, t, r) {
    return "function" == typeof r ? r = s.decorateType(r).name : r && "object" === i(r) && (r = s.decorateEnum(r).name),
      function(i, n) {
        s.decorateType(i.constructor).add(new a(n, e, t, r))
      }
  }
}), (function(e) {
  return r({
    "./field": 1698737666967,
    "./types": 1698737666968,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666971, (function(e, t, r) {
  t.exports = a;
  var i = e("./namespace");
  ((a.prototype = Object.create(i.prototype)).constructor = a).className = "Service";
  var n = e("./method"),
    o = e("./util"),
    s = e("./rpc");

  function a(e, t) {
    i.call(this, e, t), this.methods = {}, this._methodsArray = null
  }

  function u(e) {
    return e._methodsArray = null, e
  }
  a.fromJSON = function(e, t) {
    var r = new a(e, t.options);
    if (t.methods)
      for (var i = Object.keys(t.methods), o = 0; o < i.length; ++o) r.add(n.fromJSON(i[o], t.methods[i[o]]));
    return t.nested && r.addJSON(t.nested), r.comment = t.comment, r
  }, a.prototype.toJSON = function(e) {
    var t = i.prototype.toJSON.call(this, e),
      r = !!e && Boolean(e.keepComments);
    return o.toObject(["options", t && t.options || void 0, "methods", i.arrayToJSON(this.methodsArray, e) || {}, "nested", t && t.nested || void 0, "comment", r ? this.comment : void 0])
  }, Object.defineProperty(a.prototype, "methodsArray", {
    get: function() {
      return this._methodsArray || (this._methodsArray = o.toArray(this.methods))
    }
  }), a.prototype.get = function(e) {
    return this.methods[e] || i.prototype.get.call(this, e)
  }, a.prototype.resolveAll = function() {
    for (var e = this.methodsArray, t = 0; t < e.length; ++t) e[t].resolve();
    return i.prototype.resolve.call(this)
  }, a.prototype.add = function(e) {
    if (this.get(e.name)) throw Error("duplicate name '" + e.name + "' in " + this);
    return e instanceof n ? (this.methods[e.name] = e, e.parent = this, u(this)) : i.prototype.add.call(this, e)
  }, a.prototype.remove = function(e) {
    if (e instanceof n) {
      if (this.methods[e.name] !== e) throw Error(e + " is not a member of " + this);
      return delete this.methods[e.name], e.parent = null, u(this)
    }
    return i.prototype.remove.call(this, e)
  }, a.prototype.create = function(e, t, r) {
    for (var i, n = new s.Service(e, t, r), a = 0; a < this.methodsArray.length; ++a) {
      var u = o.lcFirst((i = this._methodsArray[a]).resolve().name).replace(/[^$\w_]/g, "");
      n[u] = o.codegen(["r", "c"], o.isReserved(u) ? u + "_" : u)("return this.rpcCall(m,q,s,r,c)")({
        m: i,
        q: i.resolvedRequestType.ctor,
        s: i.resolvedResponseType.ctor
      })
    }
    return n
  }
}), (function(e) {
  return r({
    "./namespace": 1698737666966,
    "./method": 1698737666972,
    "./util": 1698737666964,
    "./rpc": 1698737666958
  } [e], e)
})), t(1698737666972, (function(e, t, r) {
  t.exports = o;
  var i = e("./object");
  ((o.prototype = Object.create(i.prototype)).constructor = o).className = "Method";
  var n = e("./util");

  function o(e, t, r, o, s, a, u, f, l) {
    if (n.isObject(s) ? (u = s, s = a = void 0) : n.isObject(a) && (u = a, a = void 0), void 0 !== t && !n.isString(t)) throw TypeError("type must be a string");
    if (!n.isString(r)) throw TypeError("requestType must be a string");
    if (!n.isString(o)) throw TypeError("responseType must be a string");
    i.call(this, e, u), this.type = t || "rpc", this.requestType = r, this.requestStream = !!s || void 0, this.responseType = o, this.responseStream = !!a || void 0, this.resolvedRequestType = null, this.resolvedResponseType = null, this.comment = f, this.parsedOptions = l
  }
  o.fromJSON = function(e, t) {
    return new o(e, t.type, t.requestType, t.responseType, t.requestStream, t.responseStream, t.options, t.comment, t.parsedOptions)
  }, o.prototype.toJSON = function(e) {
    var t = !!e && Boolean(e.keepComments);
    return n.toObject(["type", "rpc" !== this.type && this.type || void 0, "requestType", this.requestType, "requestStream", this.requestStream, "responseType", this.responseType, "responseStream", this.responseStream, "options", this.options, "comment", t ? this.comment : void 0, "parsedOptions", this.parsedOptions])
  }, o.prototype.resolve = function() {
    return this.resolved ? this : (this.resolvedRequestType = this.parent.lookupType(this.requestType), this.resolvedResponseType = this.parent.lookupType(this.responseType), i.prototype.resolve.call(this))
  }
}), (function(e) {
  return r({
    "./object": 1698737666963,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666973, (function(e, t, r) {
  t.exports = n;
  var i = e("./util/minimal");

  function n(e) {
    if (e)
      for (var t = Object.keys(e), r = 0; r < t.length; ++r) this[t[r]] = e[t[r]]
  }
  n.create = function(e) {
    return this.$type.create(e)
  }, n.encode = function(e, t) {
    return this.$type.encode(e, t)
  }, n.encodeDelimited = function(e, t) {
    return this.$type.encodeDelimited(e, t)
  }, n.decode = function(e) {
    return this.$type.decode(e)
  }, n.decodeDelimited = function(e) {
    return this.$type.decodeDelimited(e)
  }, n.verify = function(e) {
    return this.$type.verify(e)
  }, n.fromObject = function(e) {
    return this.$type.fromObject(e)
  }, n.toObject = function(e, t) {
    return this.$type.toObject(e, t)
  }, n.prototype.toJSON = function() {
    return this.$type.toObject(this, i.toJSONOptions)
  }
}), (function(e) {
  return r({
    "./util/minimal": 1698737666953
  } [e], e)
})), t(1698737666974, (function(e, t, r) {
  t.exports = function(e) {
    var t = o.codegen(["r", "l"], e.name + "$decode")("if(!(r instanceof Reader))")("r=Reader.create(r)")("var c=l===undefined?r.len:r.pos+l,m=new this.ctor" + (e.fieldsArray.filter((function(e) {
      return e.map
    })).length ? ",k,value" : ""))("while(r.pos<c){")("var t=r.uint32()");
    e.group && t("if((t&7)===4)")("break"), t("switch(t>>>3){");
    for (var r = 0; r < e.fieldsArray.length; ++r) {
      var a = e._fieldsArray[r].resolve(),
        u = a.resolvedType instanceof i ? "int32" : a.type,
        f = "m" + o.safeProp(a.name);
      t("case %i:", a.id), a.map ? (t("if(%s===util.emptyObject)", f)("%s={}", f)("var c2 = r.uint32()+r.pos"), void 0 !== n.defaults[a.keyType] ? t("k=%j", n.defaults[a.keyType]) : t("k=null"), void 0 !== n.defaults[u] ? t("value=%j", n.defaults[u]) : t("value=null"), t("while(r.pos<c2){")("var tag2=r.uint32()")("switch(tag2>>>3){")("case 1: k=r.%s(); break", a.keyType)("case 2:"), void 0 === n.basic[u] ? t("value=types[%i].decode(r,r.uint32())", r) : t("value=r.%s()", u), t("break")("default:")("r.skipType(tag2&7)")("break")("}")("}"), void 0 !== n.long[a.keyType] ? t('%s[typeof k==="object"?util.longToHash(k):k]=value', f) : t("%s[k]=value", f)) : a.repeated ? (t("if(!(%s&&%s.length))", f, f)("%s=[]", f), void 0 !== n.packed[u] && t("if((t&7)===2){")("var c2=r.uint32()+r.pos")("while(r.pos<c2)")("%s.push(r.%s())", f, u)("}else"), void 0 === n.basic[u] ? t(a.resolvedType.group ? "%s.push(types[%i].decode(r))" : "%s.push(types[%i].decode(r,r.uint32()))", f, r) : t("%s.push(r.%s())", f, u)) : void 0 === n.basic[u] ? t(a.resolvedType.group ? "%s=types[%i].decode(r)" : "%s=types[%i].decode(r,r.uint32())", f, r) : t("%s=r.%s()", f, u), t("break")
    }
    for (t("default:")("r.skipType(t&7)")("break")("}")("}"), r = 0; r < e._fieldsArray.length; ++r) {
      var l = e._fieldsArray[r];
      l.required && t("if(!m.hasOwnProperty(%j))", l.name)("throw util.ProtocolError(%j,{instance:m})", s(l))
    }
    return t("return m")
  };
  var i = e("./enum"),
    n = e("./types"),
    o = e("./util");

  function s(e) {
    return "missing required '" + e.name + "'"
  }
}), (function(e) {
  return r({
    "./enum": 1698737666962,
    "./types": 1698737666968,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666975, (function(e, t, r) {
  t.exports = function(e) {
    var t = n.codegen(["m"], e.name + "$verify")('if(typeof m!=="object"||m===null)')("return%j", "object expected"),
      r = e.oneofsArray,
      i = {};
    r.length && t("var p={}");
    for (var u = 0; u < e.fieldsArray.length; ++u) {
      var f = e._fieldsArray[u].resolve(),
        l = "m" + n.safeProp(f.name);
      if (f.optional && t("if(%s!=null&&m.hasOwnProperty(%j)){", l, f.name), f.map) t("if(!util.isObject(%s))", l)("return%j", o(f, "object"))("var k=Object.keys(%s)", l)("for(var i=0;i<k.length;++i){"), a(t, f, "k[i]"), s(t, f, u, l + "[k[i]]")("}");
      else if (f.repeated) t("if(!Array.isArray(%s))", l)("return%j", o(f, "array"))("for(var i=0;i<%s.length;++i){", l), s(t, f, u, l + "[i]")("}");
      else {
        if (f.partOf) {
          var p = n.safeProp(f.partOf.name);
          1 === i[f.partOf.name] && t("if(p%s===1)", p)("return%j", f.partOf.name + ": multiple values"), i[f.partOf.name] = 1, t("p%s=1", p)
        }
        s(t, f, u, l)
      }
      f.optional && t("}")
    }
    return t("return null")
  };
  var i = e("./enum"),
    n = e("./util");

  function o(e, t) {
    return e.name + ": " + t + (e.repeated && "array" !== t ? "[]" : e.map && "object" !== t ? "{k:" + e.keyType + "}" : "") + " expected"
  }

  function s(e, t, r, n) {
    if (t.resolvedType)
      if (t.resolvedType instanceof i) {
        e("switch(%s){", n)("default:")("return%j", o(t, "enum value"));
        for (var s = Object.keys(t.resolvedType.values), a = 0; a < s.length; ++a) e("case %i:", t.resolvedType.values[s[a]]);
        e("break")("}")
      } else e("{")("var e=types[%i].verify(%s);", r, n)("if(e)")("return%j+e", t.name + ".")("}");
    else switch (t.type) {
      case "int32":
      case "uint32":
      case "sint32":
      case "fixed32":
      case "sfixed32":
        e("if(!util.isInteger(%s))", n)("return%j", o(t, "integer"));
        break;
      case "int64":
      case "uint64":
      case "sint64":
      case "fixed64":
      case "sfixed64":
        e("if(!util.isInteger(%s)&&!(%s&&util.isInteger(%s.low)&&util.isInteger(%s.high)))", n, n, n, n)("return%j", o(t, "integer|Long"));
        break;
      case "float":
      case "double":
        e('if(typeof %s!=="number")', n)("return%j", o(t, "number"));
        break;
      case "bool":
        e('if(typeof %s!=="boolean")', n)("return%j", o(t, "boolean"));
        break;
      case "string":
        e("if(!util.isString(%s))", n)("return%j", o(t, "string"));
        break;
      case "bytes":
        e('if(!(%s&&typeof %s.length==="number"||util.isString(%s)))', n, n, n)("return%j", o(t, "buffer"))
    }
    return e
  }

  function a(e, t, r) {
    switch (t.keyType) {
      case "int32":
      case "uint32":
      case "sint32":
      case "fixed32":
      case "sfixed32":
        e("if(!util.key32Re.test(%s))", r)("return%j", o(t, "integer key"));
        break;
      case "int64":
      case "uint64":
      case "sint64":
      case "fixed64":
      case "sfixed64":
        e("if(!util.key64Re.test(%s))", r)("return%j", o(t, "integer|Long key"));
        break;
      case "bool":
        e("if(!util.key2Re.test(%s))", r)("return%j", o(t, "boolean key"))
    }
    return e
  }
}), (function(e) {
  return r({
    "./enum": 1698737666962,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666976, (function(e, t, r) {
  var i = r,
    n = e("./enum"),
    o = e("./util");

  function s(e, t, r, i) {
    if (t.resolvedType)
      if (t.resolvedType instanceof n) {
        e("switch(d%s){", i);
        for (var o = t.resolvedType.values, s = Object.keys(o), a = 0; a < s.length; ++a) t.repeated && o[s[a]] === t.typeDefault && e("default:"), e("case%j:", s[a])("case %i:", o[s[a]])("m%s=%j", i, o[s[a]])("break");
        e("}")
      } else e('if(typeof d%s!=="object")', i)("throw TypeError(%j)", t.fullName + ": object expected")("m%s=types[%i].fromObject(d%s)", i, r, i);
    else {
      var u = !1;
      switch (t.type) {
        case "double":
        case "float":
          e("m%s=Number(d%s)", i, i);
          break;
        case "uint32":
        case "fixed32":
          e("m%s=d%s>>>0", i, i);
          break;
        case "int32":
        case "sint32":
        case "sfixed32":
          e("m%s=d%s|0", i, i);
          break;
        case "uint64":
          u = !0;
        case "int64":
        case "sint64":
        case "fixed64":
        case "sfixed64":
          e("if(util.Long)")("(m%s=util.Long.fromValue(d%s)).unsigned=%j", i, i, u)('else if(typeof d%s==="string")', i)("m%s=parseInt(d%s,10)", i, i)('else if(typeof d%s==="number")', i)("m%s=d%s", i, i)('else if(typeof d%s==="object")', i)("m%s=new util.LongBits(d%s.low>>>0,d%s.high>>>0).toNumber(%s)", i, i, i, u ? "true" : "");
          break;
        case "bytes":
          e('if(typeof d%s==="string")', i)("util.base64.decode(d%s,m%s=util.newBuffer(util.base64.length(d%s)),0)", i, i, i)("else if(d%s.length)", i)("m%s=d%s", i, i);
          break;
        case "string":
          e("m%s=String(d%s)", i, i);
          break;
        case "bool":
          e("m%s=Boolean(d%s)", i, i)
      }
    }
    return e
  }

  function a(e, t, r, i) {
    if (t.resolvedType) t.resolvedType instanceof n ? e("d%s=o.enums===String?types[%i].values[m%s]:m%s", i, r, i, i) : e("d%s=types[%i].toObject(m%s,o)", i, r, i);
    else {
      var o = !1;
      switch (t.type) {
        case "double":
        case "float":
          e("d%s=o.json&&!isFinite(m%s)?String(m%s):m%s", i, i, i, i);
          break;
        case "uint64":
          o = !0;
        case "int64":
        case "sint64":
        case "fixed64":
        case "sfixed64":
          e('if(typeof m%s==="number")', i)("d%s=o.longs===String?String(m%s):m%s", i, i, i)("else")("d%s=o.longs===String?util.Long.prototype.toString.call(m%s):o.longs===Number?new util.LongBits(m%s.low>>>0,m%s.high>>>0).toNumber(%s):m%s", i, i, i, i, o ? "true" : "", i);
          break;
        case "bytes":
          e("d%s=o.bytes===String?util.base64.encode(m%s,0,m%s.length):o.bytes===Array?Array.prototype.slice.call(m%s):m%s", i, i, i, i, i);
          break;
        default:
          e("d%s=m%s", i, i)
      }
    }
    return e
  }
  i.fromObject = function(e) {
    var t = e.fieldsArray,
      r = o.codegen(["d"], e.name + "$fromObject")("if(d instanceof this.ctor)")("return d");
    if (!t.length) return r("return new this.ctor");
    r("var m=new this.ctor");
    for (var i = 0; i < t.length; ++i) {
      var a = t[i].resolve(),
        u = o.safeProp(a.name);
      a.map ? (r("if(d%s){", u)('if(typeof d%s!=="object")', u)("throw TypeError(%j)", a.fullName + ": object expected")("m%s={}", u)("for(var ks=Object.keys(d%s),i=0;i<ks.length;++i){", u), s(r, a, i, u + "[ks[i]]")("}")("}")) : a.repeated ? (r("if(d%s){", u)("if(!Array.isArray(d%s))", u)("throw TypeError(%j)", a.fullName + ": array expected")("m%s=[]", u)("for(var i=0;i<d%s.length;++i){", u), s(r, a, i, u + "[i]")("}")("}")) : (a.resolvedType instanceof n || r("if(d%s!=null){", u), s(r, a, i, u), a.resolvedType instanceof n || r("}"))
    }
    return r("return m")
  }, i.toObject = function(e) {
    var t = e.fieldsArray.slice().sort(o.compareFieldsById);
    if (!t.length) return o.codegen()("return {}");
    for (var r = o.codegen(["m", "o"], e.name + "$toObject")("if(!o)")("o={}")("var d={}"), i = [], s = [], u = [], f = 0; f < t.length; ++f) t[f].partOf || (t[f].resolve().repeated ? i : t[f].map ? s : u).push(t[f]);
    if (i.length) {
      for (r("if(o.arrays||o.defaults){"), f = 0; f < i.length; ++f) r("d%s=[]", o.safeProp(i[f].name));
      r("}")
    }
    if (s.length) {
      for (r("if(o.objects||o.defaults){"), f = 0; f < s.length; ++f) r("d%s={}", o.safeProp(s[f].name));
      r("}")
    }
    if (u.length) {
      for (r("if(o.defaults){"), f = 0; f < u.length; ++f) {
        var l = u[f],
          p = o.safeProp(l.name);
        if (l.resolvedType instanceof n) r("d%s=o.enums===String?%j:%j", p, l.resolvedType.valuesById[l.typeDefault], l.typeDefault);
        else if (l.long) r("if(util.Long){")("var n=new util.Long(%i,%i,%j)", l.typeDefault.low, l.typeDefault.high, l.typeDefault.unsigned)("d%s=o.longs===String?n.toString():o.longs===Number?n.toNumber():n", p)("}else")("d%s=o.longs===String?%j:%i", p, l.typeDefault.toString(), l.typeDefault.toNumber());
        else if (l.bytes) {
          var c = "[" + Array.prototype.slice.call(l.typeDefault).join(",") + "]";
          r("if(o.bytes===String)d%s=%j", p, String.fromCharCode.apply(String, l.typeDefault))("else{")("d%s=%s", p, c)("if(o.bytes!==Array)d%s=util.newBuffer(d%s)", p, p)("}")
        } else r("d%s=%j", p, l.typeDefault)
      }
      r("}")
    }
    var h = !1;
    for (f = 0; f < t.length; ++f) {
      l = t[f];
      var d = e._fieldsArray.indexOf(l);
      p = o.safeProp(l.name), l.map ? (h || (h = !0, r("var ks2")), r("if(m%s&&(ks2=Object.keys(m%s)).length){", p, p)("d%s={}", p)("for(var j=0;j<ks2.length;++j){"), a(r, l, d, p + "[ks2[j]]")("}")) : l.repeated ? (r("if(m%s&&m%s.length){", p, p)("d%s=[]", p)("for(var j=0;j<m%s.length;++j){", p), a(r, l, d, p + "[j]")("}")) : (r("if(m%s!=null&&m.hasOwnProperty(%j)){", p, l.name), a(r, l, d, p), l.partOf && r("if(o.oneofs)")("d%s=%j", o.safeProp(l.partOf.name), l.name)), r("}")
    }
    return r("return d")
  }
}), (function(e) {
  return r({
    "./enum": 1698737666962,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666977, (function(e, t, r) {
  var i = r,
    n = e("./message");
  i[".google.protobuf.Any"] = {
    fromObject: function(e) {
      if (e && e["@type"]) {
        var t = e["@type"].substring(e["@type"].lastIndexOf("/") + 1),
          r = this.lookup(t);
        if (r) {
          var i = "." === e["@type"].charAt(0) ? e["@type"].substr(1) : e["@type"];
          return -1 === i.indexOf("/") && (i = "/" + i), this.create({
            type_url: i,
            value: r.encode(r.fromObject(e)).finish()
          })
        }
      }
      return this.fromObject(e)
    },
    toObject: function(e, t) {
      var r = "",
        i = "";
      if (t && t.json && e.type_url && e.value) {
        i = e.type_url.substring(e.type_url.lastIndexOf("/") + 1), r = e.type_url.substring(0, e.type_url.lastIndexOf("/") + 1);
        var o = this.lookup(i);
        o && (e = o.decode(e.value))
      }
      if (!(e instanceof this.ctor) && e instanceof n) {
        var s = e.$type.toObject(e, t);
        return "" === r && (r = "type.googleapis.com/"), i = r + ("." === e.$type.fullName[0] ? e.$type.fullName.substr(1) : e.$type.fullName), s["@type"] = i, s
      }
      return this.toObject(e, t)
    }
  }
}), (function(e) {
  return r({
    "./message": 1698737666973
  } [e], e)
})), t(1698737666978, (function(e, t, r) {
  t.exports = p;
  var i = e("./namespace");
  ((p.prototype = Object.create(i.prototype)).constructor = p).className = "Root";
  var n, o, s, a = e("./field"),
    u = e("./enum"),
    f = e("./oneof"),
    l = e("./util");

  function p(e) {
    i.call(this, "", e), this.deferred = [], this.files = []
  }

  function c() {}
  p.fromJSON = function(e, t) {
    return t || (t = new p), e.options && t.setOptions(e.options), t.addJSON(e.nested)
  }, p.prototype.resolvePath = l.path.resolve, p.prototype.fetch = l.fetch, p.prototype.load = function e(t, r, i) {
    "function" == typeof r && (i = r, r = void 0);
    var n = this;
    if (!i) return l.asPromise(e, n, t, r);
    var a = i === c;

    function u(e, t) {
      if (i) {
        var r = i;
        if (i = null, a) throw e;
        r(e, t)
      }
    }

    function f(e) {
      var t = e.lastIndexOf("google/protobuf/");
      if (t > -1) {
        var r = e.substring(t);
        if (r in s) return r
      }
      return null
    }

    function p(e, t) {
      try {
        if (l.isString(t) && "{" === t.charAt(0) && (t = JSON.parse(t)), l.isString(t)) {
          o.filename = e;
          var i, s = o(t, n, r),
            p = 0;
          if (s.imports)
            for (; p < s.imports.length; ++p)(i = f(s.imports[p]) || n.resolvePath(e, s.imports[p])) && h(i);
          if (s.weakImports)
            for (p = 0; p < s.weakImports.length; ++p)(i = f(s.weakImports[p]) || n.resolvePath(e, s.weakImports[p])) && h(i, !0)
        } else n.setOptions(t.options).addJSON(t.nested)
      } catch (e) {
        u(e)
      }
      a || d || u(null, n)
    }

    function h(e, t) {
      if (!(n.files.indexOf(e) > -1))
        if (n.files.push(e), e in s) a ? p(e, s[e]) : (++d, setTimeout((function() {
          --d, p(e, s[e])
        })));
        else if (a) {
        var r;
        try {
          r = l.fs.readFileSync(e).toString("utf8")
        } catch (e) {
          return void(t || u(e))
        }
        p(e, r)
      } else ++d, n.fetch(e, (function(r, o) {
        --d, i && (r ? t ? d || u(null, n) : u(r) : p(e, o))
      }))
    }
    var d = 0;
    l.isString(t) && (t = [t]);
    for (var y, m = 0; m < t.length; ++m)(y = n.resolvePath("", t[m])) && h(y);
    if (a) return n;
    d || u(null, n)
  }, p.prototype.loadSync = function(e, t) {
    if (!l.isNode) throw Error("not supported");
    return this.load(e, t, c)
  }, p.prototype.resolveAll = function() {
    if (this.deferred.length) throw Error("unresolvable extensions: " + this.deferred.map((function(e) {
      return "'extend " + e.extend + "' in " + e.parent.fullName
    })).join(", "));
    return i.prototype.resolveAll.call(this)
  };
  var h = /^[A-Z]/;

  function d(e, t) {
    var r = t.parent.lookup(t.extend);
    if (r) {
      var i = new a(t.fullName, t.id, t.type, t.rule, void 0, t.options);
      return i.declaringField = t, t.extensionField = i, r.add(i), !0
    }
    return !1
  }
  p.prototype._handleAdd = function(e) {
    if (e instanceof a) void 0 === e.extend || e.extensionField || d(0, e) || this.deferred.push(e);
    else if (e instanceof u) h.test(e.name) && (e.parent[e.name] = e.values);
    else if (!(e instanceof f)) {
      if (e instanceof n)
        for (var t = 0; t < this.deferred.length;) d(0, this.deferred[t]) ? this.deferred.splice(t, 1) : ++t;
      for (var r = 0; r < e.nestedArray.length; ++r) this._handleAdd(e._nestedArray[r]);
      h.test(e.name) && (e.parent[e.name] = e)
    }
  }, p.prototype._handleRemove = function(e) {
    if (e instanceof a) {
      if (void 0 !== e.extend)
        if (e.extensionField) e.extensionField.parent.remove(e.extensionField), e.extensionField = null;
        else {
          var t = this.deferred.indexOf(e);
          t > -1 && this.deferred.splice(t, 1)
        }
    } else if (e instanceof u) h.test(e.name) && delete e.parent[e.name];
    else if (e instanceof i) {
      for (var r = 0; r < e.nestedArray.length; ++r) this._handleRemove(e._nestedArray[r]);
      h.test(e.name) && delete e.parent[e.name]
    }
  }, p._configure = function(e, t, r) {
    n = e, o = t, s = r
  }
}), (function(e) {
  return r({
    "./namespace": 1698737666966,
    "./field": 1698737666967,
    "./enum": 1698737666962,
    "./oneof": 1698737666969,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666979, (function(e, t, r) {
  t.exports = h;
  var i = /[\s{}=;:[\],'"()<>]/g,
    n = /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g,
    o = /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g,
    s = /^ *[*/]+ */,
    a = /^\s*\*?\/*/,
    u = /\n/g,
    f = /\s/,
    l = /\\(.?)/g,
    p = {
      0: "\0",
      r: "\r",
      n: "\n",
      t: "\t"
    };

  function c(e) {
    return e.replace(l, (function(e, t) {
      switch (t) {
        case "\\":
        case "":
          return t;
        default:
          return p[t] || ""
      }
    }))
  }

  function h(e, t) {
    e = e.toString();
    var r = 0,
      l = e.length,
      p = 1,
      h = null,
      d = null,
      y = 0,
      m = !1,
      v = !1,
      g = [],
      b = null;

    function w(e) {
      return Error("illegal " + e + " (line " + p + ")")
    }

    function O(t) {
      return e.charAt(t)
    }

    function j(r, i, n) {
      h = e.charAt(r++), y = p, m = !1, v = n;
      var o, f = r - (t ? 2 : 3);
      do {
        if (--f < 0 || "\n" === (o = e.charAt(f))) {
          m = !0;
          break
        }
      } while (" " === o || "\t" === o);
      for (var l = e.substring(r, i).split(u), c = 0; c < l.length; ++c) l[c] = l[c].replace(t ? a : s, "").trim();
      d = l.join("\n").trim()
    }

    function k(t) {
      var r = _(t),
        i = e.substring(t, r);
      return /^\s*\/{1,2}/.test(i)
    }

    function _(e) {
      for (var t = e; t < l && "\n" !== O(t);) t++;
      return t
    }

    function A() {
      if (g.length > 0) return g.shift();
      if (b) return function() {
        var t = "'" === b ? o : n;
        t.lastIndex = r - 1;
        var i = t.exec(e);
        if (!i) throw w("string");
        return r = t.lastIndex, x(b), b = null, c(i[1])
      }();
      var s, a, u, h, d, y = 0 === r;
      do {
        if (r === l) return null;
        for (s = !1; f.test(u = O(r));)
          if ("\n" === u && (y = !0, ++p), ++r === l) return null;
        if ("/" === O(r)) {
          if (++r === l) throw w("comment");
          if ("/" === O(r))
            if (t) {
              if (h = r, d = !1, k(r)) {
                d = !0;
                do {
                  if ((r = _(r)) === l) break;
                  r++
                } while (k(r))
              } else r = Math.min(l, _(r) + 1);
              d && j(h, r, y), p++, s = !0
            } else {
              for (d = "/" === O(h = r + 1);
                "\n" !== O(++r);)
                if (r === l) return null;
              ++r, d && j(h, r - 1, y), ++p, s = !0
            }
          else {
            if ("*" !== (u = O(r))) return "/";
            h = r + 1, d = t || "*" === O(h);
            do {
              if ("\n" === u && ++p, ++r === l) throw w("comment");
              a = u, u = O(r)
            } while ("*" !== a || "/" !== u);
            ++r, d && j(h, r - 2, y), s = !0
          }
        }
      } while (s);
      var m = r;
      if (i.lastIndex = 0, !i.test(O(m++)))
        for (; m < l && !i.test(O(m));) ++m;
      var v = e.substring(r, r = m);
      return '"' !== v && "'" !== v || (b = v), v
    }

    function x(e) {
      g.push(e)
    }

    function S() {
      if (!g.length) {
        var e = A();
        if (null === e) return null;
        x(e)
      }
      return g[0]
    }
    return Object.defineProperty({
      next: A,
      peek: S,
      push: x,
      skip: function(e, t) {
        var r = S();
        if (r === e) return A(), !0;
        if (!t) throw w("token '" + r + "', '" + e + "' expected");
        return !1
      },
      cmnt: function(e) {
        var r = null;
        return void 0 === e ? y === p - 1 && (t || "*" === h || m) && (r = v ? d : null) : (y < e && S(), y !== e || m || !t && "/" !== h || (r = v ? null : d)), r
      }
    }, "line", {
      get: function() {
        return p
      }
    })
  }
  h.unescape = c
}), (function(e) {
  return r({} [e], e)
})), t(1698737666980, (function(e, t, r) {
  t.exports = _, _.filename = null, _.defaults = {
    keepCase: !1
  };
  var i = e("./tokenize"),
    n = e("./root"),
    o = e("./type"),
    s = e("./field"),
    a = e("./mapfield"),
    u = e("./oneof"),
    f = e("./enum"),
    l = e("./service"),
    p = e("./method"),
    c = e("./types"),
    h = e("./util"),
    d = /^[1-9][0-9]*$/,
    y = /^-?[1-9][0-9]*$/,
    m = /^0[x][0-9a-fA-F]+$/,
    v = /^-?0[x][0-9a-fA-F]+$/,
    g = /^0[0-7]+$/,
    b = /^-?0[0-7]+$/,
    w = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/,
    O = /^[a-zA-Z_][a-zA-Z_0-9]*$/,
    j = /^(?:\.?[a-zA-Z_][a-zA-Z_0-9]*)(?:\.[a-zA-Z_][a-zA-Z_0-9]*)*$/,
    k = /^(?:\.[a-zA-Z_][a-zA-Z_0-9]*)+$/;

  function _(e, t, r) {
    t instanceof n || (r = t, t = new n), r || (r = _.defaults);
    var A, x, S, T, N, E = r.preferTrailingComment || !1,
      B = i(e, r.alternateCommentMode || !1),
      I = B.next,
      R = B.push,
      P = B.peek,
      D = B.skip,
      J = B.cmnt,
      $ = !0,
      L = !1,
      F = t,
      q = r.keepCase ? function(e) {
        return e
      } : h.camelCase;

    function z(e, t, r) {
      var i = _.filename;
      return r || (_.filename = null), Error("illegal " + (t || "token") + " '" + e + "' (" + (i ? i + ", " : "") + "line " + B.line + ")")
    }

    function V() {
      var e, t = [];
      do {
        if ('"' !== (e = I()) && "'" !== e) throw z(e);
        t.push(I()), D(e), e = P()
      } while ('"' === e || "'" === e);
      return t.join("")
    }

    function C(e) {
      var t = I();
      switch (t) {
        case "'":
        case '"':
          return R(t), V();
        case "true":
        case "TRUE":
          return !0;
        case "false":
        case "FALSE":
          return !1
      }
      try {
        return function(e, t) {
          var r = 1;
          switch ("-" === e.charAt(0) && (r = -1, e = e.substring(1)), e) {
            case "inf":
            case "INF":
            case "Inf":
              return r * (1 / 0);
            case "nan":
            case "NAN":
            case "Nan":
            case "NaN":
              return NaN;
            case "0":
              return 0
          }
          if (d.test(e)) return r * parseInt(e, 10);
          if (m.test(e)) return r * parseInt(e, 16);
          if (g.test(e)) return r * parseInt(e, 8);
          if (w.test(e)) return r * parseFloat(e);
          throw z(e, "number", t)
        }(t, !0)
      } catch (r) {
        if (e && j.test(t)) return t;
        throw z(t, "value")
      }
    }

    function U(e, t) {
      var r, i;
      do {
        !t || '"' !== (r = P()) && "'" !== r ? e.push([i = M(I()), D("to", !0) ? M(I()) : i]) : e.push(V())
      } while (D(",", !0));
      D(";")
    }

    function M(e, t) {
      switch (e) {
        case "max":
        case "MAX":
        case "Max":
          return 536870911;
        case "0":
          return 0
      }
      if (!t && "-" === e.charAt(0)) throw z(e, "id");
      if (y.test(e)) return parseInt(e, 10);
      if (v.test(e)) return parseInt(e, 16);
      if (b.test(e)) return parseInt(e, 8);
      throw z(e, "id")
    }

    function H() {
      if (void 0 !== A) throw z("package");
      if (A = I(), !j.test(A)) throw z(A, "name");
      F = F.define(A), D(";")
    }

    function W() {
      var e, t = P();
      switch (t) {
        case "weak":
          e = S || (S = []), I();
          break;
        case "public":
          I();
        default:
          e = x || (x = [])
      }
      t = V(), D(";"), e.push(t)
    }

    function Z() {
      if (D("="), T = V(), !(L = "proto3" === T) && "proto2" !== T) throw z(T, "syntax");
      D(";")
    }

    function K(e, t) {
      switch (t) {
        case "option":
          return Q(e, t), D(";"), !0;
        case "message":
          return function(e, t) {
            if (!O.test(t = I())) throw z(t, "type name");
            var r = new o(t);
            G(r, (function(e) {
              if (!K(r, e)) switch (e) {
                case "map":
                  ! function(e) {
                    D("<");
                    var t = I();
                    if (void 0 === c.mapKey[t]) throw z(t, "type");
                    D(",");
                    var r = I();
                    if (!j.test(r)) throw z(r, "type");
                    D(">");
                    var i = I();
                    if (!O.test(i)) throw z(i, "name");
                    D("=");
                    var n = new a(q(i), M(I()), t, r);
                    G(n, (function(e) {
                      if ("option" !== e) throw z(e);
                      Q(n, e), D(";")
                    }), (function() {
                      te(n)
                    })), e.add(n)
                  }(r);
                  break;
                case "required":
                case "repeated":
                  X(r, e);
                  break;
                case "optional":
                  X(r, L ? "proto3_optional" : "optional");
                  break;
                case "oneof":
                  ! function(e, t) {
                    if (!O.test(t = I())) throw z(t, "name");
                    var r = new u(q(t));
                    G(r, (function(e) {
                      "option" === e ? (Q(r, e), D(";")) : (R(e), X(r, "optional"))
                    })), e.add(r)
                  }(r, e);
                  break;
                case "extensions":
                  U(r.extensions || (r.extensions = []));
                  break;
                case "reserved":
                  U(r.reserved || (r.reserved = []), !0);
                  break;
                default:
                  if (!L || !j.test(e)) throw z(e);
                  R(e), X(r, "optional")
              }
            })), e.add(r)
          }(e, t), !0;
        case "enum":
          return function(e, t) {
            if (!O.test(t = I())) throw z(t, "name");
            var r = new f(t);
            G(r, (function(e) {
              switch (e) {
                case "option":
                  Q(r, e), D(";");
                  break;
                case "reserved":
                  U(r.reserved || (r.reserved = []), !0);
                  break;
                default:
                  ! function(e, t) {
                    if (!O.test(t)) throw z(t, "name");
                    D("=");
                    var r = M(I(), !0),
                      i = {};
                    G(i, (function(e) {
                      if ("option" !== e) throw z(e);
                      Q(i, e), D(";")
                    }), (function() {
                      te(i)
                    })), e.add(t, r, i.comment)
                  }(r, e)
              }
            })), e.add(r)
          }(e, t), !0;
        case "service":
          return function(e, t) {
            if (!O.test(t = I())) throw z(t, "service name");
            var r = new l(t);
            G(r, (function(e) {
              if (!K(r, e)) {
                if ("rpc" !== e) throw z(e);
                ! function(e, t) {
                  var r = J(),
                    i = t;
                  if (!O.test(t = I())) throw z(t, "name");
                  var n, o, s, a, u = t;
                  if (D("("), D("stream", !0) && (o = !0), !j.test(t = I())) throw z(t);
                  if (n = t, D(")"), D("returns"), D("("), D("stream", !0) && (a = !0), !j.test(t = I())) throw z(t);
                  s = t, D(")");
                  var f = new p(u, i, n, s, o, a);
                  f.comment = r, G(f, (function(e) {
                    if ("option" !== e) throw z(e);
                    Q(f, e), D(";")
                  })), e.add(f)
                }(r, e)
              }
            })), e.add(r)
          }(e, t), !0;
        case "extend":
          return function(e, t) {
            if (!j.test(t = I())) throw z(t, "reference");
            var r = t;
            G(null, (function(t) {
              switch (t) {
                case "required":
                case "repeated":
                  X(e, t, r);
                  break;
                case "optional":
                  X(e, L ? "proto3_optional" : "optional", r);
                  break;
                default:
                  if (!L || !j.test(t)) throw z(t);
                  R(t), X(e, "optional", r)
              }
            }))
          }(e, t), !0
      }
      return !1
    }

    function G(e, t, r) {
      var i = B.line;
      if (e && ("string" != typeof e.comment && (e.comment = J()), e.filename = _.filename), D("{", !0)) {
        for (var n;
          "}" !== (n = I());) t(n);
        D(";", !0)
      } else r && r(), D(";"), e && ("string" != typeof e.comment || E) && (e.comment = J(i) || e.comment)
    }

    function X(e, t, r) {
      var i = I();
      if ("group" !== i) {
        if (!j.test(i)) throw z(i, "type");
        var n = I();
        if (!O.test(n)) throw z(n, "name");
        n = q(n), D("=");
        var a = new s(n, M(I()), i, t, r);
        if (G(a, (function(e) {
            if ("option" !== e) throw z(e);
            Q(a, e), D(";")
          }), (function() {
            te(a)
          })), "proto3_optional" === t) {
          var f = new u("_" + n);
          a.setOption("proto3_optional", !0), f.add(a), e.add(f)
        } else e.add(a);
        L || !a.repeated || void 0 === c.packed[i] && void 0 !== c.basic[i] || a.setOption("packed", !1, !0)
      } else ! function(e, t) {
        var r = I();
        if (!O.test(r)) throw z(r, "name");
        var i = h.lcFirst(r);
        r === i && (r = h.ucFirst(r)), D("=");
        var n = M(I()),
          a = new o(r);
        a.group = !0;
        var u = new s(i, n, r, t);
        u.filename = _.filename, G(a, (function(e) {
          switch (e) {
            case "option":
              Q(a, e), D(";");
              break;
            case "required":
            case "repeated":
              X(a, e);
              break;
            case "optional":
              X(a, L ? "proto3_optional" : "optional");
              break;
            default:
              throw z(e)
          }
        })), e.add(a).add(u)
      }(e, t)
    }

    function Q(e, t) {
      var r = D("(", !0);
      if (!j.test(t = I())) throw z(t, "name");
      var i, n = t,
        o = n;
      r && (D(")"), o = n = "(" + n + ")", t = P(), k.test(t) && (i = t.substr(1), n += t, I())), D("="),
        function(e, t, r, i) {
          e.setParsedOption && e.setParsedOption(t, r, i)
        }(e, o, Y(e, n), i)
    }

    function Y(e, t) {
      if (D("{", !0)) {
        for (var r = {}; !D("}", !0);) {
          if (!O.test(N = I())) throw z(N, "name");
          var i, n = N;
          "{" === P() ? i = Y(e, t + "." + N) : (D(":"), "{" === P() ? i = Y(e, t + "." + N) : (i = C(!0), ee(e, t + "." + N, i)));
          var o = r[n];
          o && (i = [].concat(o).concat(i)), r[n] = i, D(",", !0)
        }
        return r
      }
      var s = C(!0);
      return ee(e, t, s), s
    }

    function ee(e, t, r) {
      e.setOption && e.setOption(t, r)
    }

    function te(e) {
      if (D("[", !0)) {
        do {
          Q(e, "option")
        } while (D(",", !0));
        D("]")
      }
      return e
    }
    for (; null !== (N = I());) switch (N) {
      case "package":
        if (!$) throw z(N);
        H();
        break;
      case "import":
        if (!$) throw z(N);
        W();
        break;
      case "syntax":
        if (!$) throw z(N);
        Z();
        break;
      case "option":
        Q(F, N), D(";");
        break;
      default:
        if (K(F, N)) {
          $ = !1;
          continue
        }
        throw z(N)
    }
    return _.filename = null, {
      package: A,
      imports: x,
      weakImports: S,
      syntax: T,
      root: t
    }
  }
}), (function(e) {
  return r({
    "./tokenize": 1698737666979,
    "./root": 1698737666978,
    "./type": 1698737666965,
    "./field": 1698737666967,
    "./mapfield": 1698737666970,
    "./oneof": 1698737666969,
    "./enum": 1698737666962,
    "./service": 1698737666971,
    "./method": 1698737666972,
    "./types": 1698737666968,
    "./util": 1698737666964
  } [e], e)
})), t(1698737666981, (function(e, t, r) {
  t.exports = o;
  var i, n = /\/|\./;

  function o(e, t) {
    n.test(e) || (e = "google/protobuf/" + e + ".proto", t = {
      nested: {
        google: {
          nested: {
            protobuf: {
              nested: t
            }
          }
        }
      }
    }), o[e] = t
  }
  o("any", {
    Any: {
      fields: {
        type_url: {
          type: "string",
          id: 1
        },
        value: {
          type: "bytes",
          id: 2
        }
      }
    }
  }), o("duration", {
    Duration: i = {
      fields: {
        seconds: {
          type: "int64",
          id: 1
        },
        nanos: {
          type: "int32",
          id: 2
        }
      }
    }
  }), o("timestamp", {
    Timestamp: i
  }), o("empty", {
    Empty: {
      fields: {}
    }
  }), o("struct", {
    Struct: {
      fields: {
        fields: {
          keyType: "string",
          type: "Value",
          id: 1
        }
      }
    },
    Value: {
      oneofs: {
        kind: {
          oneof: ["nullValue", "numberValue", "stringValue", "boolValue", "structValue", "listValue"]
        }
      },
      fields: {
        nullValue: {
          type: "NullValue",
          id: 1
        },
        numberValue: {
          type: "double",
          id: 2
        },
        stringValue: {
          type: "string",
          id: 3
        },
        boolValue: {
          type: "bool",
          id: 4
        },
        structValue: {
          type: "Struct",
          id: 5
        },
        listValue: {
          type: "ListValue",
          id: 6
        }
      }
    },
    NullValue: {
      values: {
        NULL_VALUE: 0
      }
    },
    ListValue: {
      fields: {
        values: {
          rule: "repeated",
          type: "Value",
          id: 1
        }
      }
    }
  }), o("wrappers", {
    DoubleValue: {
      fields: {
        value: {
          type: "double",
          id: 1
        }
      }
    },
    FloatValue: {
      fields: {
        value: {
          type: "float",
          id: 1
        }
      }
    },
    Int64Value: {
      fields: {
        value: {
          type: "int64",
          id: 1
        }
      }
    },
    UInt64Value: {
      fields: {
        value: {
          type: "uint64",
          id: 1
        }
      }
    },
    Int32Value: {
      fields: {
        value: {
          type: "int32",
          id: 1
        }
      }
    },
    UInt32Value: {
      fields: {
        value: {
          type: "uint32",
          id: 1
        }
      }
    },
    BoolValue: {
      fields: {
        value: {
          type: "bool",
          id: 1
        }
      }
    },
    StringValue: {
      fields: {
        value: {
          type: "string",
          id: 1
        }
      }
    },
    BytesValue: {
      fields: {
        value: {
          type: "bytes",
          id: 1
        }
      }
    }
  }), o("field_mask", {
    FieldMask: {
      fields: {
        paths: {
          rule: "repeated",
          type: "string",
          id: 1
        }
      }
    }
  }), o.get = function(e) {
    return o[e] || null
  }
}), (function(e) {
  return r({} [e], e)
})), r(1698737666948));