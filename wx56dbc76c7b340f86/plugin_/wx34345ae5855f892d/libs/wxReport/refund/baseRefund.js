var r;
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../constant"),
  t = e.default.KEY_NAME,
  n = e.default.FILL_TYPE,
  o = ((r = {})["" + t.ORDER_ID] = function(r) {
    var e = r.afterSaleOrder;
    return String(e.originalOrderId || "")
  }, r["" + t.REFUND_ORDER_ID] = function(r) {
    var e = r.afterSaleOrder;
    return String(e.orderId || "")
  }, r["" + t.REFUND_AMT] = function(r) {
    var e;
    return (null === (e = r.afterSaleOrder.refundInfo) || void 0 === e ? void 0 : e.amount) || n.NUMBER
  }, r["" + t.SKU_REFUND_AMT] = function(r) {
    var e = r.orderProduct;
    return e.extInfo ? e.extInfo.realPrice || e.extInfo.estimatePrice || e.extInfo.salePrice : n.NUMBER
  }, r["" + t.SKU_COUNT] = function(r) {
    var e = r.orderProduct;
    return e.extInfo ? e.productCnt : n.NUMBER
  }, r);
exports.default = o;