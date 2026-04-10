var e = function() {
  return (e = Object.assign || function(e) {
    for (var r, t = 1, o = arguments.length; t < o; t++)
      for (var p in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, p) && (e[p] = r[p]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.visitReporter = exports.skuDialogReporter = exports.clickReporter = exports.preRenderReporter = exports.shareReporter = exports.buyReporter = exports.productDetailReporter = exports.addCartReport = void 0;
var r = require("../../../libs/actionReport/commonReport"),
  t = require("../../../libs/wxReport/index"),
  o = require("../../../libs/wxReport/constant"),
  p = require("../../../libs/wxReport/product/index"),
  d = r.default.getLogidReporter(20719);
exports.addCartReport = function(r, i, s, u, a) {
  var c = r.shoppingCartInfo.productInfo[0];
  d(e(e({}, s), {
    result: i,
    actionScene: 1,
    productId: c.productId,
    skuId: c.skuId,
    productSource: 1,
    couponPrice: u && u.showDiscountedPrice ? 1 : 0,
    tempType: 0
  })), i && t.default(o.default.EVENT_NAME.WXDARA_PURCHASE_GOODS, e(e({}, p.default.getBaseProductInfo(a, {
    skuId: c.skuId
  })), {
    action_type: 0,
    action_num: c.productCnt,
    is_goods_page: 1
  }))
}, exports.productDetailReporter = r.default.getLogidReporter(20720), exports.buyReporter = r.default.getLogidReporter(20874), exports.shareReporter = r.default.getLogidReporter(21269), exports.preRenderReporter = r.default.getLogidReporter(21376), exports.clickReporter = r.default.getLogidReporter(21756), exports.skuDialogReporter = r.default.getLogidReporter(23165), exports.visitReporter = r.default.getLogidReporter(23197);