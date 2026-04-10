var n;
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../constant"),
  e = t.default.FILL_TYPE,
  r = t.default.KEY_NAME,
  I = ((n = {})["" + r.SPU_ID] = function(n) {
    return String(n.productId)
  }, n["" + r.SPU_NAME] = function(n) {
    return n.extInfo ? n.extInfo.title : e.STRING
  }, n["" + r.SKU_ID] = function(n) {
    return String(n.skuId)
  }, n["" + r.SKU_NAME] = function(n) {
    var t;
    return n.extInfo && (null === (t = n.extInfo.saleParam) || void 0 === t ? void 0 : t.length) > 0 && n.extInfo.saleParam.map((function(n) {
      return n.categorys[n.categorys.length - 1].name
    })).join(e.CAT) || e.STRING
  }, n["" + r.PRICE_ORIGINAL] = function(n) {
    if (!n.extInfo) return e.NUMBER;
    var t = n.extInfo.marketPrice;
    return void 0 === t ? I["" + r.PRICE_CURRENT](n) : t
  }, n["" + r.PRICE_CURRENT] = function(n) {
    return n.extInfo && 1 * n.extInfo.salePrice || e.NUMBER
  }, n["" + r.PRIMARY_IMAGE_URL] = function(n) {
    return n.extInfo ? n.extInfo.thumbImg : e.STRING
  }, n["" + r.SPU_STANDARD_CATG_ID] = function(n) {
    var t;
    if (!n.extInfo) return e.STRING;
    var r = null === (t = n.extInfo.catIds) || void 0 === t ? void 0 : t.length;
    return r ? String(n.extInfo.catIds[r - 1]) : e.STRING
  }, n["" + r.SPU_CATG_FIRST_ID] = function() {
    return e.STRING
  }, n["" + r.SPU_CATG_FIRST_NAME] = function() {
    return e.STRING
  }, n["" + r.SPU_CATG_SECOND_ID] = function() {
    return e.STRING
  }, n["" + r.SPU_CATG_SECOND_NAME] = function() {
    return e.STRING
  }, n);
exports.default = I;