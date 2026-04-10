var n;
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../constant"),
  r = o.default.FILL_TYPE,
  i = o.default.KEY_NAME,
  t = ((n = {})["" + i.SPU_ID] = function(n) {
    var o;
    return String(null === (o = n.info.amsProductInfo) || void 0 === o ? void 0 : o.productKey.amsProductId)
  }, n["" + i.SPU_NAME] = function(n) {
    return String(n.info.title)
  }, n["" + i.SKU_ID] = function() {
    return r.STRING
  }, n["" + i.SKU_NAME] = function() {
    return r.STRING
  }, n["" + i.PRICE_ORIGINAL] = function(n) {
    return n.info.skuList.minPrice
  }, n["" + i.PRICE_CURRENT] = function(n) {
    return n.info.skuList.maxPrice
  }, n["" + i.PRIMARY_IMAGE_URL] = function(n) {
    return n.info.headImg[0]
  }, n["" + i.SPU_STANDARD_CATG_ID] = function() {
    return r.STRING
  }, n["" + i.SPU_CATG_FIRST_ID] = function(n) {
    var o, i;
    return String((null === (i = null === (o = n.info.amsProductInfo) || void 0 === o ? void 0 : o.firstCategory) || void 0 === i ? void 0 : i.id) || r.STRING)
  }, n["" + i.SPU_CATG_FIRST_NAME] = function(n) {
    var o, i;
    return (null === (i = null === (o = n.info.amsProductInfo) || void 0 === o ? void 0 : o.firstCategory) || void 0 === i ? void 0 : i.name) || r.STRING
  }, n["" + i.SPU_CATG_SECOND_ID] = function(n) {
    var o, i;
    return String((null === (i = null === (o = n.info.amsProductInfo) || void 0 === o ? void 0 : o.secondCategory) || void 0 === i ? void 0 : i.id) || r.STRING)
  }, n["" + i.SPU_CATG_SECOND_NAME] = function(n) {
    var o, i;
    return (null === (i = null === (o = n.info.amsProductInfo) || void 0 === o ? void 0 : o.secondCategory) || void 0 === i ? void 0 : i.name) || r.STRING
  }, n);
exports.default = t;