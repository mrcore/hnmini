Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getNormalProductStr = exports.getCouponStr = exports.CouponValidType = exports.PromoteType = exports.CouponUseScopeDesc = exports.CouponTypeDesc = exports.CouponStatus = exports.CouponType = void 0;
var o = require("../../../../common/utils/format");
exports.CouponType = {
  COUPON_TYPE_PRODUCT_DISCOUNT: 1,
  COUPON_TYPE_PRODUCT_FULL_REDUCE: 2,
  COUPON_TYPE_PRODUCT_DIRECT_DISCOUNT: 3,
  COUPON_TYPE_PRODUCT_DIRECT_REDUCE: 4,
  COUPON_TYPE_SHOP_DISCOUNT: 101,
  COUPON_TYPE_SHOP_FULL_REDUCE: 102,
  COUPON_TYPE_SHOP_DIRECT_DISCOUNT: 103,
  COUPON_TYPE_SHOP_DIRECT_REDUCE: 104
}, exports.CouponStatus = {
  COUPON_STATUS_EDIT: 1,
  COUPON_STATUS_VALID: 2,
  COUPON_STATUS_EXPIRED: 3,
  COUPON_STATUS_INVALID: 4,
  COUPON_STATUS_DEL: 5,
  COUPON_USER_STATUS_VALID: 100,
  COUPON_USER_STATUS_EXPIRED: 101,
  COUPON_USER_STATUS_USED: 102
}, exports.CouponTypeDesc = {
  SHOP: "全场通用券",
  PRODUCT: "指定商品券"
}, exports.CouponUseScopeDesc = {
  SHOP: "店铺",
  PRODUCT: "指定商品"
}, exports.PromoteType = {
  PROMOTE_TYPE_SHOP: 1,
  PROMOTE_TYPE_CUSTOMIZE: 2
}, exports.CouponValidType = {
  COUPON_VALID_TYPE_TIME: 1,
  COUPON_VALID_TYPE_DAY: 2
};
var e = [exports.CouponType.COUPON_TYPE_PRODUCT_DISCOUNT, exports.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE, exports.CouponType.COUPON_TYPE_PRODUCT_DIRECT_DISCOUNT, exports.CouponType.COUPON_TYPE_PRODUCT_DIRECT_REDUCE];

function t(o) {
  var e = parseFloat(o / 100 + "").toFixed(2);
  return Number(e)
}
exports.getCouponStr = function(e) {
  if (e) return 0 === e.couponType ? "立减" + o.formatPrice(e.discount) + "元" : 1 === e.couponType ? "满" + o.formatPrice(e.quota) + "元减" + o.formatPrice(e.discount) + "元" : void 0
}, exports.getNormalProductStr = function(o) {
  if (!o) return [!0, null];
  var s, n = {};
  try {
    var p = o.couponKey.type;
    if (!p) throw new Error("coupon_type is empty");
    var C = o.couponInfo.discountInfo;
    if (!C) throw new Error("discount_info is empty");
    n.useScope = (s = p, e.indexOf(s) > -1 ? "product" : "shop"), n.useScopeDesc = function(o) {
      return e.indexOf(o) > -1 ? exports.CouponUseScopeDesc.PRODUCT : exports.CouponUseScopeDesc.SHOP
    }(p), n.canReceive = o.checkCoupon && o.checkCoupon.canReceive, n.hasReceived = o.checkCoupon && o.checkCoupon.receivedNum > 0;
    var c = C.discountCondition;
    n.discountCondition = "无门槛使用", n.couponItemDesc = "无门槛使用";
    var u = 0;
    c && c.productPrice && (u = t(c.productPrice));
    var r = 0;
    C.discountFee && (r = t(C.discountFee));
    var _ = 0;
    if (C.discountNum) {
      var O = parseFloat(C.discountNum / 1e3 + "").toFixed(2);
      _ = Number(O)
    }
    return p === exports.CouponType.COUPON_TYPE_PRODUCT_DISCOUNT ? (n.discountContent = _ + "折", n.discountCondition = n.useScopeDesc + "满" + c.productCnt + "件可用", n.couponItemDesc = "买" + c.productCnt + "件可用", n.shortDesc = "" + n.useScopeDesc + c.productCnt + "件" + _ + "折", n.isDiscount = !0) : p === exports.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE ? (n.discountContent = "¥" + r, n.couponItemDesc = "买¥" + u + "可用", n.discountCondition = n.useScopeDesc + "满￥" + u + "可用", n.shortDesc = n.useScopeDesc + "满" + u + "减" + r) : p === exports.CouponType.COUPON_TYPE_PRODUCT_DIRECT_DISCOUNT ? (n.isDiscount = !0, n.discountContent = _ + "折", n.shortDesc = "" + n.useScopeDesc + _ + "折") : p === exports.CouponType.COUPON_TYPE_PRODUCT_DIRECT_REDUCE ? (n.discountContent = "¥" + r, n.shortDesc = n.useScopeDesc + "直减" + r + "元") : p === exports.CouponType.COUPON_TYPE_SHOP_DISCOUNT ? (n.isDiscount = !0, n.discountContent = _ + "折", n.discountCondition = n.useScopeDesc + "满" + c.productCnt + "件可用", n.couponItemDesc = "买" + c.productCnt + "件可用", n.shortDesc = "" + n.useScopeDesc + c.productCnt + "件" + _ + "折") : p === exports.CouponType.COUPON_TYPE_SHOP_FULL_REDUCE ? (n.discountContent = "¥" + r, n.couponItemDesc = "买¥" + u + "可用", n.discountCondition = n.useScopeDesc + "满￥" + u + "可用", n.shortDesc = n.useScopeDesc + "满" + u + "减" + r) : p === exports.CouponType.COUPON_TYPE_SHOP_DIRECT_DISCOUNT ? (n.isDiscount = !0, n.discountContent = _ + "折", n.shortDesc = "" + n.useScopeDesc + _ + "折") : p === exports.CouponType.COUPON_TYPE_SHOP_DIRECT_REDUCE && (n.discountContent = "¥" + r, n.shortDesc = n.useScopeDesc + "直减" + r + "元"), [null, n]
  } catch (o) {
    return [o, null]
  }
};