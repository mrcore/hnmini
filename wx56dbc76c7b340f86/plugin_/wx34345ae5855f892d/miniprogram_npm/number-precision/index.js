var t, e, r = require("../../@babel/runtime/helpers/typeof");
module.exports = (t = {}, e = function(e, n) {
  if (!t[e]) return require(n);
  if (!t[e].status) {
    var o = t[e].m;
    o._exports = o._tempexports;
    var i = Object.getOwnPropertyDescriptor(o, "exports");
    i && i.configurable && Object.defineProperty(o, "exports", {
      set: function(t) {
        "object" === r(t) && t !== o._exports && (o._exports.__proto__ = t.__proto__, Object.keys(t).forEach((function(e) {
          o._exports[e] = t[e]
        }))), o._tempexports = t
      },
      get: function() {
        return o._tempexports
      }
    }), t[e].status = 1, t[e].func(t[e].req, o, o.exports)
  }
  return t[e].m.exports
}, function(e, r, n) {
  t[e] = {
    status: 0,
    func: r,
    req: n,
    m: {
      exports: {},
      _tempexports: {}
    }
  }
}(1729253429781, (function(t, e, r) {
  function n(t, e) {
    return void 0 === e && (e = 12), +parseFloat(t.toPrecision(e))
  }

  function o(t) {
    var e = t.toString().split(/[eE]/),
      r = (e[0].split(".")[1] || "").length - +(e[1] || 0);
    return r > 0 ? r : 0
  }

  function i(t) {
    if (-1 === t.toString().indexOf("e")) return Number(t.toString().replace(".", ""));
    var e = o(t);
    return e > 0 ? n(t * Math.pow(10, e)) : t
  }

  function u(t) {
    l && (t > Number.MAX_SAFE_INTEGER || t < Number.MIN_SAFE_INTEGER) && console.warn(t + " is beyond boundary when transfer to integer, the results may not be accurate")
  }

  function a(t, e) {
    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
    if (r.length > 0) return a.apply(void 0, [a(t, e), r[0]].concat(r.slice(1)));
    var p = i(t),
      s = i(e),
      c = o(t) + o(e),
      f = p * s;
    return u(f), f / Math.pow(10, c)
  }

  function p(t, e) {
    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
    if (r.length > 0) return p.apply(void 0, [p(t, e), r[0]].concat(r.slice(1)));
    var i = Math.pow(10, Math.max(o(t), o(e)));
    return (a(t, i) + a(e, i)) / i
  }

  function s(t, e) {
    for (var r = [], n = 2; n < arguments.length; n++) r[n - 2] = arguments[n];
    if (r.length > 0) return s.apply(void 0, [s(t, e), r[0]].concat(r.slice(1)));
    var i = Math.pow(10, Math.max(o(t), o(e)));
    return (a(t, i) - a(e, i)) / i
  }

  function c(t, e) {
    for (var r = [], p = 2; p < arguments.length; p++) r[p - 2] = arguments[p];
    if (r.length > 0) return c.apply(void 0, [c(t, e), r[0]].concat(r.slice(1)));
    var s = i(t),
      f = i(e);
    return u(s), u(f), a(s / f, n(Math.pow(10, o(e) - o(t))))
  }

  function f(t, e) {
    var r = Math.pow(10, e);
    return c(Math.round(a(t, r)), r)
  }
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var l = !0;

  function d(t) {
    void 0 === t && (t = !0), l = t
  }
  var h = {
    strip: n,
    plus: p,
    minus: s,
    times: a,
    divide: c,
    round: f,
    digitLength: o,
    float2Fixed: i,
    enableBoundaryChecking: d
  };
  r.strip = n, r.plus = p, r.minus = s, r.times = a, r.divide = c, r.round = f, r.digitLength = o, r.float2Fixed = i, r.enableBoundaryChecking = d, r.default = h
}), (function(t) {
  return e({} [t], t)
})), e(1729253429781));