var o = function() {
  return (o = Object.assign || function(o) {
    for (var e, r = 1, t = arguments.length; r < t; r++)
      for (var u in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, u) && (o[u] = e[u]);
    return o
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./libs/price"),
  r = require("../../../viewModels/couponCode/productCouponCode"),
  t = require("../../../viewModels/product/limitedDiscountProductVM");
exports.default = function(u) {
  var n, i, a, c = u.product,
    d = o(o({}, c), {
      salePriceText: [],
      marketPriceText: [],
      skuKey: "",
      offShelf: !1,
      stockNum: 0,
      hasSaleParam: !1,
      couponCodeInfo: {}
    });
  try {
    var f = c.productSkus || [];
    d.salePriceText = e.default(f, "salePrice"), d.marketPriceText = e.default(f, "marketPrice"), d.hasSaleParam = !!(null === (a = null === (i = null === (n = c.productSkus[0]) || void 0 === n ? void 0 : n.productSkuInfo) || void 0 === i ? void 0 : i.saleParam) || void 0 === a ? void 0 : a.length), d.skuKey = d.hasSaleParam ? function(o) {
      for (var e, r, t = "", u = !1, n = 0; n < (null == o ? void 0 : o.length); n++) {
        for (var i = 0; i < (null === (r = null === (e = o[n].productSkuInfo) || void 0 === e ? void 0 : e.saleParam) || void 0 === r ? void 0 : r.length); i++) {
          var a = o[n].productSkuInfo.saleParam[i];
          if (!a.categorys[a.categorys.length - 1].name) {
            t = "选择规格", u = !0;
            break
          }
        }
        if (u) break
      }
      return u || (t = o[0].productSkuInfo.saleParam.map((function(o) {
        return o.categorys[0].name
      })).join(" ")), t
    }(c.productSkus) : "";
    var s = function(o) {
      if (o.status >= 11 && o.status <= 20) return [!0, 0];
      if (!o.productSkus || !o.productSkus.length) return [!1, 0];
      var e = 0,
        r = !0;
      return o.productSkus.forEach((function(o) {
        var t = o.editStatus,
          u = o.productSkuInfo;
        5 !== t || u.stockInfo || (r = !1);
        var n = u.stockInfo && u.stockInfo.stockNum ? u.stockInfo.stockNum : 0;
        e += n
      })), r ? [0 === e, e] : [!1, e]
    }(c);
    if (d.offShelf = s[0], d.stockNum = s[1], t.default.isLimitedDiscountProduct(c)) {
      var l = new t.default;
      if (l.initLimitedDiscountProduct(c), l.view.isDuringValidTime) {
        var p = l.getMinPriceFromSingeSku(c.productSkus),
          v = p.salePriceText,
          k = p.marketPriceText;
        d.salePriceText = v, d.marketPriceText = k
      }
    }
    d.couponCodeInfo = function(e) {
      var t = !1,
        u = {};
      if (2 === e.info.productType && e.info.couponcodeInfo) {
        var n = e.info.couponcodeInfo;
        n.validInfo && n.validInfo.startTime && n.validInfo.endTime && (t = !0, u = r.default(e.info.couponcodeInfo))
      }
      return o({
        isCouponCodeProduct: t
      }, u)
    }(c), !d.couponCodeInfo.isValid && d.couponCodeInfo.isCouponCodeProduct && (d.offShelf = !0)
  } catch (o) {
    console.log(o)
  }
  return d
};