var e = function() {
  return (e = Object.assign || function(e) {
    for (var r, o = 1, t = arguments.length; o < t; o++)
      for (var n in r = arguments[o]) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../constant"),
  o = require("./baseOrder"),
  t = require("../product/index"),
  n = r.default.DATA_BASE,
  a = {
    getBaseOrderInfo: function(r, a, d) {
      void 0 === d && (d = {});
      var s = t.default.getBaseProductInfo(a, {
          isOrderProduct: !0
        }),
        u = e({}, s);
      return n.BASE_ORDER.forEach((function(e) {
        try {
          o.default[e] && (u[e] = o.default[e]({
            order: r,
            orderProduct: a,
            opt: d
          }))
        } catch (o) {
          console.log("[WxReport getBaseOrderInfo error]", o.message), console.log("[WxReport getBaseOrderInfo key]", e), console.log("[WxReport getBaseOrderInfo order]", r)
        }
      })), u
    }
  };
exports.default = a;