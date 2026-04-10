var e = function() {
  return (e = Object.assign || function(e) {
    for (var r, t = 1, o = arguments.length; t < o; t++)
      for (var n in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../constant"),
  t = require("./baseRefund"),
  o = require("../product/index"),
  n = r.default.DATA_BASE,
  a = {
    getBaseRefundInfo: function(r, a, u) {
      void 0 === u && (u = {});
      var f = o.default.getBaseProductInfo(a, {
          isOrderProduct: !0
        }),
        d = e({}, f);
      return n.BASE_REFUND_ORDER.forEach((function(e) {
        try {
          t.default[e] && (d[e] = t.default[e]({
            afterSaleOrder: r,
            orderProduct: a,
            opt: u
          }))
        } catch (t) {
          console.log("[WxReport getBaseRefundInfo error]", t.message), console.log("[WxReport getBaseRefundInfo key]", e), console.log("[WxReport getBaseRefundInfo afterSaleOrder]", r)
        }
      })), d
    }
  };
exports.default = a;