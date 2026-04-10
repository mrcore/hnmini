var e = function() {
  return (e = Object.assign || function(e) {
    for (var t, i = 1, n = arguments.length; i < n; i++)
      for (var r in t = arguments[i]) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.send = exports.tick = void 0;
var t = !1,
  i = [],
  n = function(e, n) {
    var r = 0,
      s = i.length;
    if (n = n || 2e3, i[0]) {
      for (var o = 0; o < s; o++) {
        var a = i.shift();
        a && (a.isTicking = !1, a((function() {
          ++r === s && e && !e.isCalled && (e.isCalled = !0, e())
        })))
      }
      e && setTimeout((function() {
        e.isCalled || (e.isCalled = !0, e())
      }), n)
    } else e && e();
    t = !1
  };
exports.tick = function(e) {
  e.isTicking || (e.isTicking = !0, i.push(e)), t || (setTimeout(n, 3e3), t = !0)
}, exports.send = function(t) {
  if (t.url) return new Promise((function(i, n) {
    var r = t.method || "GET",
      s = e({}, t.data);
    "GET" === r && (s.r = Date.now()), wx.request({
      method: r,
      url: t.url,
      data: s,
      success: function(e) {
        var t = ((e.data || {}).baseResp || {}).ret;
        void 0 === t || 0 === t ? i(e) : n(e)
      },
      fail: function(e) {
        n(e)
      }
    })
  }));
  console.warn("request url can't be empty!")
};