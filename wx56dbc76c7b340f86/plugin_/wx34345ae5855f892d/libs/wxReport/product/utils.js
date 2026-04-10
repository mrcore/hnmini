Object.defineProperty(exports, "__esModule", {
  value: !0
});
var u = {
  getSkuInfoBySkuId: function(u, e) {
    if (!(null == e ? void 0 : e.productSkus)) return null;
    var r = null == e ? void 0 : e.productSkus.filter((function(e) {
      return Number(e.skuKey.skuId) === u
    }));
    return r.length ? r[0] : null
  },
  isCpsProduct: function(u) {
    return 2 === u.source
  }
};
exports.default = u;