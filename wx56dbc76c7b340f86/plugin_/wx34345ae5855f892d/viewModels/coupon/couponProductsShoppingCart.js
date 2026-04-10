Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("number-precision"),
  e = require("../../libs/logger/index"),
  i = require("./config"),
  o = function() {
    function o() {
      this.status = 0, this.text = "选购商品享受优惠"
    }
    return o.prototype.updateSatisfiedStatus = function(o, u, n, s, r) {
      var d;
      void 0 === u && (u = 0), void 0 === n && (n = 0), void 0 === s && (s = 0);
      var _ = null === (d = null == o ? void 0 : o.couponKey) || void 0 === d ? void 0 : d.type;
      if (_) {
        var p = o.couponInfo.discountInfo;
        if (p) {
          var C = p.discountCondition,
            O = 0;
          C && C.productPrice && (O = this._regFenToYuan(C.productPrice));
          var T = 0;
          p.discountFee && (T = this._regFenToYuan(+p.discountFee));
          var f = 0;
          if (p.discountNum && (f = t.default.divide(p.discountNum, 1e3)), !r) return this.status = 0, void(this.text = "优惠券不在可用时间内");
          if ([i.CouponType.COUPON_TYPE_PRODUCT_DISCOUNT, i.CouponType.COUPON_TYPE_SHOP_DISCOUNT].indexOf(_) > -1) {
            if (C.productCnt - n <= 0) {
              var P = (u - s).toFixed(2);
              return this.status = 1, void(this.text = "已优惠￥" + P + " ")
            }
            this.text = "还差 " + (C.productCnt - n) + " 件可打 " + f + "折"
          }
          if ([i.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE, i.CouponType.COUPON_TYPE_SHOP_FULL_REDUCE].indexOf(_) > -1) {
            if (O - u <= 0) return this.status = 1, void(this.text = "已优惠￥" + T);
            P = (O - u).toFixed(2);
            this.text = "还差 ¥" + P + " 可优惠 ￥" + T
          }
          if ([i.CouponType.COUPON_TYPE_PRODUCT_DIRECT_REDUCE, i.CouponType.COUPON_TYPE_SHOP_DIRECT_REDUCE].indexOf(_) > -1 && (this.status = 1, this.text = "已优惠￥" + T), [i.CouponType.COUPON_TYPE_PRODUCT_DIRECT_DISCOUNT, i.CouponType.COUPON_TYPE_SHOP_DIRECT_DISCOUNT].indexOf(_) > -1) {
            P = (u - s).toFixed(2);
            this.status = 1, this.text = "已优惠￥" + P
          }
        } else e.default.log("discount_info is empty")
      } else e.default.log("coupon_type is empty")
    }, o.prototype._regFenToYuan = function(e) {
      return t.default.divide(e, 100)
    }, o
  }();
exports.default = o;