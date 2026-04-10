Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.setCurrentOrderId = exports.logEvent = void 0;
var e, o = require("../../../libs/actionReport/logIds/24948");
exports.logEvent = function(t) {
  var r, n, d, i = t.widgetId,
    a = t.pathtype,
    p = t.action;
  try {
    var c = {
      appid: (null === (r = wx.getSystemInfoSync().host) || void 0 === r ? void 0 : r.appId) || (null === (n = __wxConfig.accountInfo) || void 0 === n ? void 0 : n.appId),
      username: null === (d = __wxConfig.accountInfo) || void 0 === d ? void 0 : d.nickname,
      pathtype: a,
      widgetId: i,
      action: p,
      orderId: e
    };
    o.default(c)
  } catch (e) {
    console.error("logger error", e)
  }
}, exports.setCurrentOrderId = function(o) {
  e = o
};