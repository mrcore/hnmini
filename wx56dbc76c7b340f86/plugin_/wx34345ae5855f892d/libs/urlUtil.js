Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = {
  addQuery: function(e, t) {
    var n = e.split("?"),
      o = n[0],
      r = n[1],
      c = {};
    (void 0 === r ? "" : r).split("&").forEach((function(e) {
      var t = e.split("="),
        n = t[0],
        o = t[1];
      c[n] = o
    })), Object.keys(t).forEach((function(e) {
      c[e] = encodeURIComponent(t[e])
    }));
    var i = Object.keys(c).map((function(e) {
      return e + "=" + c[e]
    })).join("&");
    return i ? o.concat("?", i) : e
  }
};