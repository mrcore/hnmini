Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../../../libs/format");
exports.default = function(e, t) {
  var o = Number.MAX_SAFE_INTEGER,
    a = Number.MIN_SAFE_INTEGER;
  return e.forEach((function(r) {
    r.productSkuInfo.marketPriceEmpty && "marketPrice" === t || (o = Math.min(o, r.productSkuInfo[t]), a = Math.max(a, r.productSkuInfo[t]))
  })), o === Number.MAX_SAFE_INTEGER ? ["", ""] : [r.formatNormalizedPrice(r.normalizedPrice(o)), r.formatNormalizedPrice(r.normalizedPrice(a))]
};