var e, t = function() {
  return (t = Object.assign || function(e) {
    for (var t, o = 1, r = arguments.length; o < r; o++)
      for (var n in t = arguments[o]) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
    value: !0
  }), exports.request = exports.MethodType = void 0,
  function(e) {
    e.GET = "GET", e.POST = "POST", e.PUT = "PUT", e.DELETE = "DELETE", e.PATCH = "PATCH", e.HEAD = "HEAD"
  }(e = exports.MethodType || (exports.MethodType = {})), exports.request = function(o, r, n, i, s) {
    void 0 === o && (o = ""), void 0 === r && (r = e.GET), void 0 === n && (n = {}), void 0 === i && (i = {});
    var u = t({
      "X-Requested-With": "XMLHttpRequest",
      "Content-Type": "application/json"
    }, i);
    return console.log("request detail:", {
      url: o,
      method: r,
      data: n,
      header: u,
      timeout: s || 1e4
    }), new Promise((function(e, t) {
      wx.request({
        url: o,
        method: r,
        data: n,
        header: u,
        timeout: s || 1e4,
        success: function(t) {
          e(t)
        },
        fail: function(e) {
          t(e)
        }
      })
    }))
  };