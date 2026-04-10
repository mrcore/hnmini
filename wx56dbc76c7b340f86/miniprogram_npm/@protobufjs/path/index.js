var e, t, r = require("../../../@babel/runtime/helpers/typeof");
module.exports = (e = {}, t = function(t, o) {
  if (!e[t]) return require(o);
  if (!e[t].status) {
    var n = e[t].m;
    n._exports = n._tempexports;
    var s = Object.getOwnPropertyDescriptor(n, "exports");
    s && s.configurable && Object.defineProperty(n, "exports", {
      set: function(e) {
        "object" === r(e) && e !== n._exports && (n._exports.__proto__ = e.__proto__, Object.keys(e).forEach((function(t) {
          n._exports[t] = e[t]
        }))), n._tempexports = e
      },
      get: function() {
        return n._tempexports
      }
    }), e[t].status = 1, e[t].func(e[t].req, n, n.exports)
  }
  return e[t].m.exports
}, function(t, r, o) {
  e[t] = {
    status: 0,
    func: r,
    req: o,
    m: {
      exports: {},
      _tempexports: {}
    }
  }
}(1698737666907, (function(e, t, r) {
  var o = r,
    n = o.isAbsolute = function(e) {
      return /^(?:\/|\w+:)/.test(e)
    },
    s = o.normalize = function(e) {
      var t = (e = e.replace(/\\/g, "/").replace(/\/{2,}/g, "/")).split("/"),
        r = n(e),
        o = "";
      r && (o = t.shift() + "/");
      for (var s = 0; s < t.length;) ".." === t[s] ? s > 0 && ".." !== t[s - 1] ? t.splice(--s, 2) : r ? t.splice(s, 1) : ++s : "." === t[s] ? t.splice(s, 1) : ++s;
      return o + t.join("/")
    };
  o.resolve = function(e, t, r) {
    return r || (t = s(t)), n(t) ? t : (r || (e = s(e)), (e = e.replace(/(?:\/|^)[^/]+$/, "")).length ? s(e + "/" + t) : t)
  }
}), (function(e) {
  return t({} [e], e)
})), t(1698737666907));