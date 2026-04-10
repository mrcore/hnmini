Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getNormalProductStr = exports.getCouponStr = exports.CouponValidType = exports.PromoteType = exports.CouponUseScopeDesc = exports.CouponTypeDesc = exports.CouponStatus = exports.CouponType = void 0, exports.CouponType = {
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
var o = [exports.CouponType.COUPON_TYPE_PRODUCT_DISCOUNT, exports.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE, exports.CouponType.COUPON_TYPE_PRODUCT_DIRECT_DISCOUNT, exports.CouponType.COUPON_TYPE_PRODUCT_DIRECT_REDUCE],
  e = function(o, e) {
    return void 0 === e && (e = 2), (o / 100).toFixed(e).replace(/([0-9]+(\.[0-9]+[1-9])?)(\.?0+$)/, "$1")
  };

function t(o) {
  var e = parseFloat(o / 100 + "").toFixed(2);
  return Number(e)
}
exports.getCouponStr = function(o) {
  if (o) return 0 === o.couponType ? "立减" + e(o.discount) + "元" : 1 === o.couponType ? "满" + e(o.quota) + "元减" + e(o.discount) + "元" : void 0
}, exports.getNormalProductStr = function(e) {
  if (!e) return [!0, null];
  var c, s = {};
  try {
    var p = e.couponKey.type;
    if (!p) throw new Error("coupon_type is empty");
    var n = e.couponInfo.discountInfo;
    if (!n) throw new Error("discount_info is empty");
    s.useScope = (c = p, o.indexOf(c) > -1 ? "product" : "shop"), s.useScopeDesc = function(e) {
      return o.indexOf(e) > -1 ? exports.CouponUseScopeDesc.PRODUCT : exports.CouponUseScopeDesc.SHOP
    }(p), s.canReceive = e.checkCoupon && e.checkCoupon.canReceive, s.hasReceived = e.checkCoupon && e.checkCoupon.receivedNum > 0;
    var C = n.discountCondition;
    s.discountCondition = "无门槛使用", s.couponItemDesc = "无门槛使用";
    var u = 0;
    C && C.productPrice && (u = t(C.productPrice));
    var r = 0;
    n.discountFee && (r = t(n.discountFee));
    var _ = 0;
    if (n.discountNum) {
      var O = parseFloat(n.discountNum / 1e3 + "").toFixed(2);
      _ = Number(O)
    }
    return p === exports.CouponType.COUPON_TYPE_PRODUCT_DISCOUNT ? (s.discountContent = _ + "折", s.discountCondition = s.useScopeDesc + "满" + C.productCnt + "件可用", s.couponItemDesc = "买" + C.productCnt + "件可用", s.shortDesc = "" + s.useScopeDesc + C.productCnt + "件" + _ + "折", s.coverDesc = s.useScopeDesc + "满" + C.productCnt + "件可用") : p === exports.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE ? (s.discountContent = "¥" + r, s.couponItemDesc = "买¥" + u + "可用", s.discountCondition = s.useScopeDesc + "满￥" + u + "可用", s.shortDesc = s.useScopeDesc + "满￥" + u + "减" + r, s.coverDesc = s.useScopeDesc + "满￥" + u + "可用") : p === exports.CouponType.COUPON_TYPE_PRODUCT_DIRECT_DISCOUNT ? (s.discountContent = _ + "折", s.shortDesc = "" + s.useScopeDesc + _ + "折", s.coverDesc = s.useScopeDesc + "可用") : p === exports.CouponType.COUPON_TYPE_PRODUCT_DIRECT_REDUCE ? (s.discountContent = "¥" + r, s.shortDesc = s.useScopeDesc + "直减￥" + r + "元", s.coverDesc = s.useScopeDesc + "直减") : p === exports.CouponType.COUPON_TYPE_SHOP_DISCOUNT ? (s.discountContent = _ + "折", s.discountCondition = s.useScopeDesc + "满" + C.productCnt + "件可用", s.couponItemDesc = "买" + C.productCnt + "件可用", s.shortDesc = "" + s.useScopeDesc + C.productCnt + "件" + _ + "折", s.coverDesc = s.useScopeDesc + "满" + C.productCnt + "件可用") : p === exports.CouponType.COUPON_TYPE_SHOP_FULL_REDUCE ? (s.discountContent = "¥" + r, s.couponItemDesc = "买¥" + u + "可用", s.discountCondition = s.useScopeDesc + "满￥" + u + "可用", s.shortDesc = s.useScopeDesc + "满￥" + u + "减" + r, s.coverDesc = s.useScopeDesc + "满￥" + u + "可用") : p === exports.CouponType.COUPON_TYPE_SHOP_DIRECT_DISCOUNT ? (s.discountContent = _ + "折", s.shortDesc = "" + s.useScopeDesc + _ + "折", s.coverDesc = "全店无门槛") : p === exports.CouponType.COUPON_TYPE_SHOP_DIRECT_REDUCE && (s.discountContent = "¥" + r, s.shortDesc = s.useScopeDesc + "直减￥" + r + "元", s.coverDesc = "全店无门槛"), [null, s]
  } catch (o) {
    return [o, null]
  }
};