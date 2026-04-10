function t(r) {
  return (t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
    return typeof t
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
  })(r)
}
module.exports = {
  isValidUrl: function(t) {
    return /(ht|f)tp(s?):\/\/([^ \\/]*\.)+[^ \\/]*(:[0-9]+)?\/?/.test(t)
  },
  equal: function r(e, n) {
    if (e === n) return !0;
    if (e && n && "object" == t(e) && "object" == t(n)) {
      var o, f, i, u = Array.isArray(e),
        a = Array.isArray(n);
      if (u && a) {
        if ((f = e.length) != n.length) return !1;
        for (o = f; 0 != o--;)
          if (!r(e[o], n[o])) return !1;
        return !0
      }
      if (u != a) return !1;
      var s = e instanceof Date,
        c = n instanceof Date;
      if (s != c) return !1;
      if (s && c) return e.getTime() == n.getTime();
      var l = e instanceof RegExp,
        y = n instanceof RegExp;
      if (l != y) return !1;
      if (l && y) return e.toString() == n.toString();
      var p = Object.keys(e);
      if ((f = p.length) !== Object.keys(n).length) return !1;
      for (o = f; 0 != o--;)
        if (!Object.prototype.hasOwnProperty.call(n, p[o])) return !1;
      for (o = f; 0 != o--;)
        if (!r(e[i = p[o]], n[i])) return !1;
      return !0
    }
    return e != e && n != n
  },
  canUseNewCanvas: function() {
    return 0 <= function(t, r) {
      t = t.split("."), r = r.split(".");
      for (var e = Math.max(t.length, r.length); t.length < e;) t.push("0");
      for (; r.length < e;) r.push("0");
      for (var n = 0; n < e; n++) {
        var o = parseInt(t[n]),
          f = parseInt(r[n]);
        if (o > f) return 1;
        if (o < f) return -1
      }
      return 0
    }(wx.getSystemInfoSync().SDKVersion, "2.9.0")
  }
};