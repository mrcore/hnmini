Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../constant"),
  r = require("./baseProduct"),
  t = require("./cpsProduct"),
  o = require("./orderProduct"),
  u = require("./utils"),
  d = e.default.DATA_BASE,
  c = {
    getBaseProductInfo: function(e, c) {
      void 0 === c && (c = {});
      var a = {};
      return d.BASE_PRODUCT.forEach((function(d) {
        try {
          if (c.isOrderProduct) return void(o.default[d] && (a[d] = o.default[d](e)));
          u.default.isCpsProduct(e) ? t.default[d] && (a[d] = t.default[d](e)) : r.default[d] && (a[d] = r.default[d](e, c))
        } catch (r) {
          console.log("[WxReport getBaseProductInfo error]", r.message), console.log("[WxReport getBaseProductInfo key]", d), console.log("[WxReport getBaseProductInfo product]", e)
        }
      })), a
    }
  };
exports.default = c;