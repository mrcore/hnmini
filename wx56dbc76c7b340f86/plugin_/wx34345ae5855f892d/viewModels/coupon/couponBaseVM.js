require("../../@babel/runtime/helpers/Arrayincludes");
var o = function() {
  return (o = Object.assign || function(o) {
    for (var e, t = 1, n = arguments.length; t < n; t++)
      for (var u in e = arguments[t]) Object.prototype.hasOwnProperty.call(e, u) && (o[u] = e[u]);
    return o
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("number-precision"),
  t = require("dateformat"),
  n = require("../../libs/format"),
  u = require("./config"),
  r = [u.CouponType.COUPON_TYPE_PRODUCT_DISCOUNT, u.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE, u.CouponType.COUPON_TYPE_PRODUCT_DIRECT_DISCOUNT, u.CouponType.COUPON_TYPE_PRODUCT_DIRECT_REDUCE],
  c = [u.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE, u.CouponType.COUPON_TYPE_PRODUCT_DIRECT_REDUCE, u.CouponType.COUPON_TYPE_SHOP_FULL_REDUCE, u.CouponType.COUPON_TYPE_SHOP_DIRECT_REDUCE],
  p = function() {
    function p() {}
    return p.prototype.getCouponDetailTemplate = function(o) {
      var e = "获取优惠券信息异常",
        t = "invalidCouponTpl",
        n = o.coupon;
      if (!n || !n.couponKey || !n.couponKey.type) return {
        tplName: t,
        errMsg: e
      };
      if (n.status === u.CouponStatus.COUPON_STATUS_VALID) {
        var c = n.couponKey.type,
          p = this._getCouponBaseInfo(n),
          i = p[0],
          s = p[1];
        if (i) return {
          tplName: t,
          errMsg: e
        };
        var d = s;
        if (r.indexOf(c) > -1) {
          var C = o.products;
          if (C)
            if (1 === C.length) return {
              tplName: "singleProductCouponTpl",
              couponInfo: d,
              productData: this._processProductInfo(C[0])
            }
        }
        return {
          tplName: "defaultCouponTpl",
          couponInfo: d
        }
      }
      return n.status !== u.CouponStatus.COUPON_STATUS_EXPIRED && n.status !== u.CouponStatus.COUPON_STATUS_INVALID || (e = "优惠券已失效"), n.status !== u.CouponStatus.COUPON_STATUS_EDIT && n.status !== u.CouponStatus.COUPON_STATUS_DEL || (e = "优惠券不存在"), {
        tplName: t,
        errMsg: e
      }
    }, p.prototype.getNotes = function(o) {
      var e, t, n;
      return null !== (n = null === (t = null === (e = o.couponInfo) || void 0 === e ? void 0 : e.extInfo) || void 0 === t ? void 0 : t.notes) && void 0 !== n ? n : ""
    }, p.prototype.checkUseScope = function(o) {
      return r.indexOf(o) > -1 ? "product" : "shop"
    }, p.prototype.getUserCouponInfo = function(o) {
      var e = this,
        t = o.coupons,
        n = [];
      return t.forEach((function(o) {
        var t = e._getCouponBaseInfo(o),
          u = t[0],
          r = t[1];
        u || n.push(r)
      })), n
    }, p.prototype.getUserCouponInfoFromBag = function(o) {
      var e = o.coupon,
        t = this._getCouponBaseInfo(e),
        n = t[0],
        u = t[1];
      return n || u
    }, p.prototype.getCanUseCoupons = function(o) {
      var e = this;
      try {
        var t = [];
        o.forEach((function(o) {
          var n = e.getUseCouponInfo(o),
            u = n[0],
            r = n[1];
          u || t.push(r)
        }));
        var n = this._generateFakeCoupon();
        return t.length > 0 && t.push(n), [null, t]
      } catch (o) {
        return [o, null]
      }
    }, p.prototype.getAddOnOrderInfo = function(o) {
      try {
        if (!o.checkCoupon.discountConditionNeedPrice) throw new Error("discount_condition_need_price is empty!");
        if (o.couponKey.type !== u.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE && o.couponKey.type !== u.CouponType.COUPON_TYPE_SHOP_FULL_REDUCE) throw new Error("coupon type error");
        var e = n.normalizedPrice(o.checkCoupon.discountConditionNeedPrice),
          t = n.normalizedPrice(+o.couponInfo.discountInfo.discountFee),
          r = o.couponKey.type === u.CouponType.COUPON_TYPE_SHOP_FULL_REDUCE,
          c = {
            discountConditionNeedPriceText: e,
            discountFeeText: t,
            fullProduct: r,
            discountConditionNeedPrice: o.checkCoupon.discountConditionNeedPrice,
            discountFee: o.couponInfo.discountInfo.discountFee
          };
        return r || (c.productIds = o.couponInfo.discountInfo.discountCondition.productIds), [null, c]
      } catch (o) {
        return [o, null]
      }
    }, p.prototype._generateFakeCoupon = function() {
      return {
        discountCondition: "不使用优惠券",
        userCouponId: "0"
      }
    }, p.prototype._checkIsShowCustomizeChannel = function(o) {
      return !(o.promoteType !== u.PromoteType.PROMOTE_TYPE_CUSTOMIZE || !o.customizeChannel || !o.customizeChannel.length)
    }, p.prototype.getUseCouponInfo = function(e) {
      try {
        if (!e.checkCoupon || void 0 === e.checkCoupon.discountedPrice) throw new Error("discounted_price is empty!");
        var t = this._getCouponBaseInfo(e),
          u = t[0],
          r = t[1];
        if (u) throw new Error("coupon_base_info error!");
        var c = n.normalizedPrice(e.checkCoupon.discountedPrice),
          p = e.couponInfo.promoteInfo,
          i = this._checkIsShowCustomizeChannel(p),
          s = e.couponInfo.userExpiredInfo.userCouponId,
          d = e.checkCoupon.cCanUse;
        return [null, o(o({}, r), {
          discountPriceText: c,
          showCustomizeChannel: i,
          userCouponId: s,
          canUse: d
        })]
      } catch (o) {
        return [o, null]
      }
    }, p.prototype.getProductCoupons = function(o) {
      var e = this,
        t = [];
      return o.forEach((function(o) {
        var n = e._getCouponBaseInfo(o),
          u = n[0],
          r = n[1];
        u || t.push(r)
      })), t
    }, p.prototype.getFugouCouponDetailTemplate = function(o) {
      var e = "获取优惠券信息异常",
        t = "invalidCouponTpl",
        n = o;
      if (!n || !n.couponKey || !n.couponKey.type) return {
        tplName: t,
        errMsg: e
      };
      if (n.status === u.CouponStatus.COUPON_STATUS_VALID) {
        var r = this._getCouponBaseInfo(n),
          c = r[0],
          p = r[1];
        return c ? {
          tplName: t,
          errMsg: e
        } : {
          tplName: "defaultCouponTpl",
          couponInfo: p
        }
      }
      return n.status !== u.CouponStatus.COUPON_STATUS_EXPIRED && n.status !== u.CouponStatus.COUPON_STATUS_INVALID || (e = "优惠券已失效"), n.status !== u.CouponStatus.COUPON_STATUS_EDIT && n.status !== u.CouponStatus.COUPON_STATUS_DEL || (e = "优惠券不存在"), {
        tplName: t,
        errMsg: e
      }
    }, p.prototype._getCouponBaseInfo = function(o) {
      var t, n, r = JSON.parse(JSON.stringify(o));
      try {
        var c = o.couponKey.couponId;
        r.couponId = String(c);
        var p = o.couponKey.type;
        if (!p) throw new Error("coupon_type is empty");
        var i = o.couponInfo.discountInfo;
        if (!i) throw new Error("discount_info is empty");
        r.useScope = this.checkUseScope(p), r.useScopeDesc = this._getUseScopeDesc(p);
        var s = o.couponInfo.validInfo;
        if (!s) throw new Error("valid_info is empty");
        r.validTimeText = this._getValidTimeText(s), r.canReceive = o.checkCoupon && o.checkCoupon.canReceive, r.hasReceived = o.checkCoupon && o.checkCoupon.receivedNum > 0, r.discountType = this._getDiscountType(p);
        var d = i.discountCondition;
        r.discountCondition = "无门槛使用", r.couponItemDesc = "无门槛使用";
        var C = 0;
        d && d.productPrice && (C = this._regFenToYuan(d.productPrice));
        var a = 0;
        i.discountFee && (a = this._regFenToYuan(+i.discountFee));
        var T = 0;
        return i.discountNum && (T = e.default.divide(i.discountNum, 1e3)), r.discountBaseType = this._getDiscountBaseType(i), p === u.CouponType.COUPON_TYPE_PRODUCT_DISCOUNT ? (r.discountContent = T + "折", r.isDiscount = !0, r.numberContent = "" + T, r.discountCondition = r.useScopeDesc + "满" + d.productCnt + "件可用", r.couponItemDesc = "买" + d.productCnt + "件可用", r.shortDesc = "" + r.useScopeDesc + d.productCnt + "件" + T + "折", r.homeShortDesc = "满" + d.productCnt + "件可用", r.coverDesc = r.useScopeDesc + "满" + d.productCnt + "件可用") : p === u.CouponType.COUPON_TYPE_PRODUCT_FULL_REDUCE ? (r.discountContent = "¥" + a, r.numberContent = "¥" + a, r.couponItemDesc = "买¥" + C + "可用", r.discountCondition = r.useScopeDesc + "满￥" + C + "可用", r.shortDesc = r.useScopeDesc + "满" + C + "元减" + a + "元", r.homeShortDesc = "满￥" + C + "可用", r.coverDesc = r.useScopeDesc + "满￥" + C + "可用") : p === u.CouponType.COUPON_TYPE_PRODUCT_DIRECT_DISCOUNT ? (r.discountContent = T + "折", r.numberContent = "" + T, r.isDiscount = !0, r.shortDesc = "" + r.useScopeDesc + T + "折", r.homeShortDesc = T + "折", r.coverDesc = r.useScopeDesc + "可用") : p === u.CouponType.COUPON_TYPE_PRODUCT_DIRECT_REDUCE ? (r.discountContent = "¥" + a, r.numberContent = "¥" + a, r.shortDesc = r.useScopeDesc + "直减" + a + "元", r.homeShortDesc = "直减¥" + a, r.coverDesc = r.useScopeDesc + "直减", (null === (t = o.couponInfo.promoteInfo) || void 0 === t ? void 0 : t.promoteType) === u.PromoteType.PROMOTE_TYPE_REPURCHASE_COUPON && (r.couponItemDesc = "老客专享 · 部分商品可用", r.shortDesc = "老客专享 · 店铺直减" + a + "元", r.detailDesc = "直减¥" + a + "元")) : p === u.CouponType.COUPON_TYPE_SHOP_DISCOUNT ? (r.discountContent = T + "折", r.numberContent = "" + T, r.isDiscount = !0, r.discountCondition = r.useScopeDesc + "满" + d.productCnt + "件可用", r.couponItemDesc = "买" + d.productCnt + "件可用", r.shortDesc = "" + r.useScopeDesc + d.productCnt + "件" + T + "折", r.coverDesc = r.useScopeDesc + "满" + d.productCnt + "件可用") : p === u.CouponType.COUPON_TYPE_SHOP_FULL_REDUCE ? (r.discountContent = "¥" + a, r.numberContent = "¥" + a, r.couponItemDesc = "买¥" + C + "可用", r.discountCondition = r.useScopeDesc + "满￥" + C + "可用", r.shortDesc = r.useScopeDesc + "满" + C + "元减" + a + "元", r.coverDesc = r.useScopeDesc + "满￥" + C + "可用") : p === u.CouponType.COUPON_TYPE_SHOP_DIRECT_DISCOUNT ? (r.discountContent = T + "折", r.numberContent = "" + T, r.isDiscount = !0, r.shortDesc = "" + r.useScopeDesc + T + "折", r.coverDesc = "全店无门槛") : p === u.CouponType.COUPON_TYPE_SHOP_DIRECT_REDUCE && (r.discountContent = "¥" + a, r.numberContent = "¥" + a, r.shortDesc = r.useScopeDesc + "直减" + a + "元", r.coverDesc = "全店无门槛", (null === (n = o.couponInfo.promoteInfo) || void 0 === n ? void 0 : n.promoteType) === u.PromoteType.PROMOTE_TYPE_NEW_COUPON && (r.couponItemDesc = "新客 · 全店通用", r.shortDesc = "新客 · 店铺直减" + a + "元", r.detailDesc = "直减¥" + a + "元")), o.couponInfo.userExpiredInfo && o.couponInfo.userExpiredInfo.startTime && o.couponInfo.userExpiredInfo.expireTime && (r.useStartTime = this._dateTimeFormat(+o.couponInfo.userExpiredInfo.startTime), r.useExpireTime = this._dateTimeFormat(+o.couponInfo.userExpiredInfo.expireTime), r.useExpireTimeTxt = "有效期至" + this._dateTimeFormatToDay(+o.couponInfo.userExpiredInfo.expireTime), r.useExpireTimeStamp = +o.couponInfo.userExpiredInfo.expireTime), [null, r]
      } catch (o) {
        return [o, null]
      }
    }, p.prototype._getDiscountType = function(o) {
      return c.indexOf(o) > -1 ? "fee" : "num"
    }, p.prototype.getJumpPath = function(o, e) {
      var t = o.couponKey.type;
      try {
        return r.indexOf(t) > -1 && o.couponInfo.extInfo && Number(o.couponInfo.extInfo.jumpProductId) > 0 ? e ? "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + o.couponInfo.extInfo.jumpProductId + "&ticket=" + e : "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + o.couponInfo.extInfo.jumpProductId : "/pages/index/index"
      } catch (o) {
        return "/pages/index/index"
      }
    }, p.prototype._getCouponTypeDesc = function(o) {
      return "shop" === o ? u.CouponUseScopeDesc.SHOP : u.CouponUseScopeDesc.PRODUCT
    }, p.prototype._getUseScopeDesc = function(o) {
      return r.indexOf(o) > -1 ? u.CouponUseScopeDesc.PRODUCT : u.CouponUseScopeDesc.SHOP
    }, p.prototype._getValidTimeText = function(o) {
      try {
        if (o.validType === u.CouponValidType.COUPON_VALID_TYPE_DAY) return "领取后" + o.validDayNum + "天有效";
        if (!o.endTime || !o.startTime) throw new Error("discount condition error");
        return "有效期" + this._dateTimeFormat(+o.startTime) + "至" + this._dateTimeFormat(+o.endTime)
      } catch (o) {
        return "有效期数据异常"
      }
    }, p.prototype._processProductInfo = function(o) {
      var e = Object.assign(o, {
          img: o.info.headImg[0],
          onlyOnePrice: !0
        }),
        t = n.normalizedPrice(o.info.skuList.minPrice);
      return e.originalPriceText = t, e.showDiscountPrice = o.info.skuList.isDiscounted, o.info.skuList.minPrice !== o.info.skuList.maxPrice && (e.onlyOnePrice = !1), e.showDiscountPrice && (e.discountPriceText = n.normalizedPrice(o.info.skuList.estimatePrice)), e
    }, p.prototype._dateTimeFormat = function(o) {
      return t(1e3 * o, "yyyy/mm/dd HH:MM")
    }, p.prototype._dateTimeFormatToDay = function(o) {
      return t(1e3 * o, "yyyy/mm/dd")
    }, p.prototype._dateTimeFormatToSecond = function(o) {
      return t(1e3 * o, "yyyy/mm/dd HH:MM:ss")
    }, p.prototype._regFenToYuan = function(o) {
      return e.default.divide(o, 100)
    }, p.getProductCouponQuery = function(o) {
      return o.map((function(o) {
        return {
          productKey: o.productKey
        }
      }))
    }, p.prototype.getProductId2CouponObj = function(o) {
      var e = this;
      return o ? o.reduce((function(o, t) {
        var n = t.product.productKey.productId,
          u = e.getProductCouponsFormat(t.coupons);
        return o[n] = u, o
      }), {}) : {}
    }, p.prototype.getProductCouponsFormat = function(o) {
      var e = this;
      return o ? o.map((function(o) {
        var t = e._getCouponBaseInfo(o),
          n = t[0],
          u = t[1];
        return n ? {} : u
      })).filter((function(o) {
        return r.includes(o.couponKey.type)
      })) : []
    }, p.prototype.updateCanReive = function(o) {
      return !!o.checkCoupon && (o.canReceive = !1, o.checkCoupon.canReceive = !1, !0)
    }, p.prototype._getDiscountBaseType = function(o) {
      try {
        if (!o.discountNum && !o.discountFee) throw new Error("discount content error");
        return o.discountNum ? 2 : 1
      } catch (o) {
        return -1
      }
    }, p
  }();
exports.default = p;