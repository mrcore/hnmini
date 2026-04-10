var r;
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../constant"),
  o = e.default.KEY_NAME,
  t = e.default.FILL_TYPE,
  n = ((r = {})["" + o.ORDER_ID] = function(r) {
    var e = r.order;
    return String(e.orderKey.orderId || "")
  }, r["" + o.ORDER_AMT] = function(r) {
    var e = r.order;
    return Number(e.orderInfo.priceInfo.originalOrderPrice || e.orderInfo.priceInfo.orderPrice)
  }, r["" + o.PAY_AMT] = function(r) {
    var e = r.order;
    return Number(e.orderInfo.priceInfo.orderPrice)
  }, r["" + o.SKU_PAY_AMT] = function(r) {
    var e = r.orderProduct;
    return e.extInfo ? e.extInfo.realPrice || e.extInfo.estimatePrice || e.extInfo.salePrice : t.NUMBER
  }, r["" + o.SKU_COUNT] = function(r) {
    var e = r.orderProduct;
    return e.extInfo ? e.productCnt : t.NUMBER
  }, r);
exports.default = n;