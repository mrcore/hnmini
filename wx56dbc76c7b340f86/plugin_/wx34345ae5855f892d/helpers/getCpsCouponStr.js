Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../libs/format");
exports.default = function(o) {
  if (o) return 0 === o.couponType ? "立减" + e.formatPrice(o.discount) + "元" : 1 === o.couponType ? "满" + e.formatPrice(o.quota) + "元减" + e.formatPrice(o.discount) + "元" : void 0
};