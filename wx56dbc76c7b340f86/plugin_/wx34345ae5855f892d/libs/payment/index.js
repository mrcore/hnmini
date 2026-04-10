var e = function() {
  return (e = Object.assign || function(e) {
    for (var r, t = 1, n = arguments.length; t < n; t++)
      for (var a in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../reporter"),
  t = require("../logger/index");
exports.default = function(n) {
  var a = wx.requestOrderPaymentForPlugin ? "requestOrderPaymentForPlugin" : "requestPaymentForPlugin",
    o = wx.requestOrderPaymentForPlugin || wx.requestPaymentForPlugin,
    l = n || {},
    u = l.success,
    i = l.fail,
    c = l.complete;
  return t.default.log("[payment] call " + a), new Promise((function(l, s) {
    var p = e({}, n);
    p.success = function(e) {
      t.default.log("[payment] call " + a + " success", e), u && u(e), l(e)
    }, p.fail = function(e) {
      t.default.log("[payment] call " + a + " fail", e);
      try {
        i && i(e), s(e)
      } catch (e) {
        throw console.error(e), e
      }
      var n, o; - 1 === e.errMsg.indexOf("fail cancel") && (n = a, o = e, t.default.log("[payment] " + n + " fail report"), r.reporter.addReport({
        event_name: "requestPaymentForPluginFail",
        key: "apiFail",
        ext_key2: n,
        ext_key3: o,
        detail: o || {}
      }), r.reporter.send())
    }, p.complete = function(e) {
      void 0 === e && (e = {}), c && c(e)
    };
    try {
      o.apply(wx, [p])
    } catch (e) {
      console.error(e)
    }
  }))
};