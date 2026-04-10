var e = function() {
  return (e = Object.assign || function(e) {
    for (var t, r = 1, o = arguments.length; r < o; r++)
      for (var n in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("dateformat"),
  r = require("../../libs/format"),
  o = require("./statusCode"),
  n = require("../../enums/ShippingMethodEnum"),
  c = require("../comment/enums"),
  i = {
    show: !1,
    price: "0.00",
    type: 0
  },
  u = 1,
  T = 2,
  a = [o.ProductOffStatus.PRODUCT_STATUS_OFF, o.ProductOffStatus.PRODUCT_STATUS_SALE_OUT_OFF, o.ProductOffStatus.PRODUCT_STATUS_VIOLATION_OFF, o.ProductOffStatus.PRODUCT_SKU_STATUS_DELETE],
  d = function() {
    function d() {}
    return d.prototype.getOrderAllowRefundType = function(e, t, r, n) {
      var c = [];
      if (e === o.STATUS.ORDER_STATUS_PAY_SUC_WAITING_VERIFY) return [u];
      if (e < o.STATUS.ORDER_STATUS_PENDING_SHIP) return c;
      if (e === o.STATUS.ORDER_STATUS_CANCEL || e === o.STATUS.ORDER_STATUS_DEL || e === o.STATUS.ORDER_STATUS_AUTO_CANCEL || e === o.STATUS.ORDER_STATUS_OVERSOLD_CANCEL) return c;
      if (e === o.STATUS.ORDER_STATUS_PENDING_SHIP) return [u];
      if (e > o.STATUS.ORDER_STATUS_PENDING_SHIP) {
        if (r && r.length) {
          var i = r.findIndex((function(e) {
            return e.productInfos[0] && e.productInfos[0].productId === t
          }));
          if (-1 !== i)
            if (3 === r[i].deliverType || n) return [u]
        } else if (n) return [u];
        return [u, T]
      }
      return c
    }, d.prototype._checkOrderCanRefund = function(e) {
      return this.getOrderAllowRefundType(e).length > 0
    }, d.prototype._getDetailStatusText = function(e, t) {
      var r = o.STATUS_TEXT[e] || "";
      return t === n.default.ShippingMethodPickup && (e === o.STATUS.ORDER_STATUS_PENDING_SHIP && (r = "商家备货中"), e === o.STATUS.ORDER_STATUS_PENDING_RECEIVED && (r = "待自提")), t === n.default.ShippingMethodSameCity && (e === o.STATUS.ORDER_STATUS_PENDING_SHIP && (r = "待配送"), e === o.STATUS.ORDER_STATUS_PENDING_RECEIVED && (r = "配送中")), r
    }, d.prototype._getStatusText = function(e, t) {
      var r = o.STATUS_TEXT[e] || "";
      return t === n.default.ShippingMethodPickup && (e === o.STATUS.ORDER_STATUS_PENDING_SHIP && (r = "备货中"), e === o.STATUS.ORDER_STATUS_PENDING_RECEIVED && (r = "待自提")), r
    }, d.prototype._getAddressText = function(e) {
      return {
        userName: e.userName,
        telNumber: e.telNumber,
        detail: this.getAddressDetail(e)
      }
    }, d.prototype.getAddressDetail = function(e) {
      return "" + (e.provinceName || "") + (e.cityName || "") + (e.countyName || "") + (e.detailInfo || "") + (e.houseNumber || "")
    }, d.prototype._checkOrderIsFree = function(e) {
      return 0 === Number(e.orderPrice)
    }, d.prototype._getPriceText = function(e) {
      var t = {
        freightText: r.normalizedPrice(e.freight),
        productPriceText: r.normalizedPrice(e.productPrice),
        orderPriceText: r.normalizedPrice(e.orderPrice),
        changeDownPrice: e.changeDownPrice ? r.normalizedPrice(e.changeDownPrice) : ""
      };
      return e.isDiscounted && (e.discountedPrice && (t.discountedPriceText = r.normalizedPrice(e.discountedPrice)), e.estimateProductPrice && (t.estimateProductPriceText = r.normalizedPrice(e.estimateProductPrice))), t
    }, d.prototype._getDeliveryText = function(e) {
      return {
        deliveryMethod: e.deliveryMethod
      }
    }, d.prototype._checkCanDelete = function(e) {
      return e >= o.STATUS.ORDER_STATUS_COMPLETE
    }, d.prototype._processProductList = function(e, t) {
      var r = this;
      void 0 === e && (e = []);
      var o = 0;
      return e.forEach((function(e) {
        (e = r._processProduct(e)).canRefund = t && e.canAfterSale, o += e.productCnt
      })), {
        productList: e,
        totalCnt: o
      }
    }, d.prototype._processDeliveryProductList = function(e) {
      return {
        deliveryProductCnt: e.reduce((function(e, t) {
          return e + t.productInfos.reduce((function(e, t) {
            return e + t.productCnt || 0
          }), 0)
        }), 0)
      }
    }, d.prototype._processProduct = function(e) {
      var t = e.extInfo;
      return t.saleParam ? e.saleParamText = t.saleParam.map((function(e) {
        return "" + e.categorys[e.categorys.length - 1].name
      })).filter((function(e) {
        return "" !== e
      })).join(";") : e.saleParamText = "", t.isDiscounted ? e.productPriceText = r.normalizedPrice(t.perEstimatePrice) : e.productPriceText = r.normalizedPrice(t.salePrice), e.oriProductPriceText = r.normalizedPrice(t.salePrice), e
    }, d.prototype._dateTimeFormat = function(e, r) {
      return void 0 === r && (r = !1), t(1e3 * e, r ? "mm/dd HH:MM" : "yyyy/mm/dd HH:MM:ss")
    }, d.prototype._getInsuranceInfo = function(t) {
      try {
        return !t || 2 !== t.type && 1 !== t.type ? i : e({
          show: !0,
          price: r.normalizedPrice(t.insurancePrice)
        }, t)
      } catch (e) {
        return i
      }
    }, d.prototype._processAllowOperateBtns = function(e, t, r, o) {
      var n = {
        cancel: 0,
        pay: 0,
        logistic: 0,
        receive: 0,
        delete: 0,
        rebuy: 0,
        express: 0,
        comment: 0
      };
      return 10 === e ? (n.cancel = 1, n.pay = 1) : 30 === e ? (n.logistic = 1, n.receive = 1, n.express = 0 === t && 3 !== r ? 1 : 0) : 100 === e || 250 === e || (15 === e ? n.cancel = 1 : -1 !== [21, 30, 40].indexOf(e) && 0 === t && 3 !== r && (n.express = 1)), o === c.default.enEvaluationStatus.EVALUATION_STATUS_WAIT && (n.comment = 1), n
    }, d.prototype._checkProductIsSoldOut = function(e) {
      var t = !1;
      return e.checkProduct && (e.checkProduct.isEnough || 0 !== e.checkProduct.stockNum && "0" !== e.checkProduct.stockNum || (t = !0), a.indexOf(e.checkProduct.status) > -1 && (t = !0)), t
    }, d
  }();
exports.default = d;