var e, t = (e = function(t, r) {
  return (e = Object.setPrototypeOf || {
      __proto__: []
    }
    instanceof Array && function(e, t) {
      e.__proto__ = t
    } || function(e, t) {
      for (var r in t) t.hasOwnProperty(r) && (e[r] = t[r])
    })(t, r)
}, function(t, r) {
  function o() {
    this.constructor = t
  }
  e(t, r), t.prototype = null === r ? Object.create(r) : (o.prototype = r.prototype, new o)
});
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.reporterExtra = exports.reporter = void 0;
var r = require("./cubeReport/index"),
  o = require("./actionReport/utils"),
  n = require("./logger/index"),
  a = function(e) {
    function r() {
      return null !== e && e.apply(this, arguments) || this
    }
    return t(r, e), r.prototype.addReport = function(t) {
      var r, n, a, i;
      if (void 0 === t.path || void 0 === t.page) {
        var p = getCurrentPages(),
          u = p.length;
        void 0 === t.path && (t.path = o.getPath(null === (r = p[u - 1]) || void 0 === r ? void 0 : r.route, null === (n = p[u - 1]) || void 0 === n ? void 0 : n.options)), void 0 === t.page && (t.page = (null === (i = null === (a = p[u - 1]) || void 0 === a ? void 0 : a.data) || void 0 === i ? void 0 : i._pageName) || t.path || "", t.page && (t.page = t.page.replace(/__plugin__\/wx34345ae5855f892d\/([^?]+)(\?)?(.*)/, "$1")))
      }
      for (var c in void 0 === t.err_code && void 0 !== t.errcode && (t.err_code = t.errcode), t) void 0 === t[c] && delete t[c];
      e.prototype.addReport.call(this, t)
    }, r
  }(r.default);
exports.reporter = new a({
  bizid: 1288,
  type: "plugin",
  combine: !0,
  delay: 3e3,
  maxDataNum: 10,
  setExtData: {
    systemInfo: !0,
    accountInfo: !0,
    networkType: !0
  }
}), exports.reporterExtra = new r.default({
  bizid: 2743,
  type: "plugin",
  combine: !0,
  delay: 2e3,
  maxDataNum: 3,
  setExtData: {
    systemInfo: !0,
    accountInfo: !0,
    networkType: !0
  }
}), setTimeout((function() {
  var e = "";
  try {
    e = wx.getAccountInfoSync().plugin.version
  } catch (e) {
    console.error("[cube-reporter] get accountinfo error, error:", e)
  }
  exports.reporter.baseData.plugin_version = e, exports.reporterExtra.baseData.plugin_version = e, n.default.log("[reporter] plugin version", e)
}), 1e3);