Object.defineProperty(exports, "__esModule", {
    value: !0
  }), exports.CouponReceiveExtType = exports.CouponActionType = exports.CouponValidType = exports.PromoteType = exports.CouponUseScopeDesc = exports.CouponTypeDesc = exports.CouponStatus = exports.CouponType = void 0, exports.CouponType = {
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
    PROMOTE_TYPE_CUSTOMIZE: 2,
    PROMOTE_TYPE_LUCKY: 6,
    PROMOTE_TYPE_REPURCHASE_COUPON: 7,
    PROMOTE_TYPE_NEW_COUPON: 8
  }, exports.CouponValidType = {
    COUPON_VALID_TYPE_TIME: 1,
    COUPON_VALID_TYPE_DAY: 2
  }, exports.CouponActionType = {
    RECEIVE: "1",
    SHARE: "2"
  },
  function(_) {
    _[_.COUPON_RECEIVE_EXT_GUIDE_TICKET = 1] = "COUPON_RECEIVE_EXT_GUIDE_TICKET"
  }(exports.CouponReceiveExtType || (exports.CouponReceiveExtType = {}));