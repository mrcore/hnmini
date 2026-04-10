var u;
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../constant"),
  t = require("./utils"),
  r = n.default.FILL_TYPE,
  o = n.default.KEY_NAME,
  e = ((u = {})["" + o.SPU_ID] = function(u) {
    return String(u.productKey.productId)
  }, u["" + o.SPU_NAME] = function(u) {
    return String(u.info.title)
  }, u["" + o.SKU_ID] = function(u, n) {
    var t = (void 0 === n ? {} : n).skuId;
    return t && String(t) || String(u.info.skuIdList.skuIds[0])
  }, u["" + o.SKU_NAME] = function(u, n) {
    var i, d, I, S, f = (void 0 === n ? {} : n).skuId;
    if (!((null === (S = null === (I = null === (d = null === (i = u.productSkus) || void 0 === i ? void 0 : i[0]) || void 0 === d ? void 0 : d.productSkuInfo) || void 0 === I ? void 0 : I.saleParam) || void 0 === S ? void 0 : S.length) > 0 || !1)) return r.STRING;
    var l = e["" + o.SKU_ID](u, {
        skuId: f
      }),
      a = t.default.getSkuInfoBySkuId(Number(l), u);
    return a && a.productSkuInfo.saleParam.map((function(u) {
      return u.categorys[u.categorys.length - 1].name
    })).join(r.CAT) || r.STRING
  }, u["" + o.PRICE_ORIGINAL] = function(u, n) {
    var r, i = (void 0 === n ? {} : n).skuId,
      d = e["" + o.SKU_ID](u, {
        skuId: i
      }),
      I = t.default.getSkuInfoBySkuId(Number(d), u),
      S = null === (r = null == I ? void 0 : I.productSkuInfo) || void 0 === r ? void 0 : r.marketPrice;
    return void 0 === S ? e["" + o.PRICE_CURRENT](u, {
      skuId: i
    }) : S
  }, u["" + o.PRICE_CURRENT] = function(u, n) {
    var i, d = (void 0 === n ? {} : n).skuId,
      I = e["" + o.SKU_ID](u, {
        skuId: d
      }),
      S = t.default.getSkuInfoBySkuId(Number(I), u);
    return (null === (i = null == S ? void 0 : S.productSkuInfo) || void 0 === i ? void 0 : i.salePrice) || r.NUMBER
  }, u["" + o.PRIMARY_IMAGE_URL] = function(u) {
    return u.info.headImg[0]
  }, u["" + o.SPU_STANDARD_CATG_ID] = function(u) {
    return String(u.info.category[u.info.category.length - 1].catId)
  }, u["" + o.SPU_CATG_FIRST_ID] = function() {
    return r.STRING
  }, u["" + o.SPU_CATG_FIRST_NAME] = function() {
    return r.STRING
  }, u["" + o.SPU_CATG_SECOND_ID] = function() {
    return r.STRING
  }, u["" + o.SPU_CATG_SECOND_NAME] = function() {
    return r.STRING
  }, u);
exports.default = e;