var e, t = (e = function(t, r) {
    return (e = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(e, t) {
        e.__proto__ = t
      } || function(e, t) {
        for (var r in t) t.hasOwnProperty(r) && (e[r] = t[r])
      })(t, r)
  }, function(t, r) {
    function o() {
      this.constructor = t
    }
    e(t, r), t.prototype = null === r ? Object.create(r) : (o.prototype = r.prototype, new o)
  }),
  r = function() {
    return (r = Object.assign || function(e) {
      for (var t, r = 1, o = arguments.length; r < o; r++)
        for (var i in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
      return e
    }).apply(this, arguments)
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("./orderBaseVM"),
  i = require("../../libs/format"),
  c = function(e) {
    function o() {
      var t = null !== e && e.apply(this, arguments) || this;
      return t.view = {
        productList: [],
        totalCnt: 0,
        deliveryText: {
          deliveryMethod: ""
        },
        addressText: {
          userName: "",
          telNumber: "",
          detail: ""
        },
        priceText: {
          freightText: "",
          productPriceText: "",
          orderPriceText: ""
        },
        insuranceInfo: {
          show: !1
        }
      }, t.dataError = !1, t
    }
    return t(o, e), o.prototype.getGenOrderView = function(e, t) {
      var r = this,
        o = e,
        c = t;
      this.view.priceText = this._getPriceText(c.orderInfo.priceInfo);
      var n = o.orderInfo,
        u = n.orderProductInfo,
        s = 0,
        d = {},
        a = [],
        h = 0,
        f = 0,
        l = !1,
        p = !1,
        m = "商品已达购买上限",
        v = 0,
        P = !1;
      for (var I in u.forEach((function(e) {
          var t, o, c, n, u = e.extInfo;
          if (u.saleParam ? e.saleParamText = u.saleParam.map((function(e) {
              var t = e.categorys[e.categorys.length - 1].name;
              return t ? e.categorys[0].name + ":" + t : ""
            })).filter((function(e) {
              return "" !== e
            })).join(";") : e.saleParamText = "", f = Number(null === (t = e.checkProduct) || void 0 === t ? void 0 : t.stockNum), h = Number(null === (o = e.checkProduct) || void 0 === o ? void 0 : o.stockNum), u.spuLimited) {
            var s = Number(u.spuLimited.limitedBuyNum),
              a = e.checkProduct && (null === (c = e.checkProduct) || void 0 === c ? void 0 : c.hitSpuLimited) && (null === (n = e.checkProduct) || void 0 === n ? void 0 : n.hasBuyNum) ? Number(e.checkProduct.hasBuyNum) : 0;
            d[e.productId] ? (d[e.productId].cnt += e.productCnt, d[e.productId].list.push(e)) : d[e.productId] = {
              cnt: e.productCnt,
              list: [e],
              limitCnt: s,
              hasBuyNum: a
            }, l = !0, h = s
          }
          if (e.productPriceText = i.normalizedPrice(u.salePrice), e.checkProduct) {
            e.statusError = 5 !== e.checkProduct.status || 5 !== e.checkProduct.skuStatus;
            var m = e.checkProduct.stockNum ? Number(e.checkProduct.stockNum) : 0;
            if (e.isSoldOut = !e.checkProduct.isEnough && !m, e.disabled = e.statusError || e.isSoldOut, e.checkProduct.newSalePrice && e.checkProduct.oldSalePrice && (e.priceChange = e.checkProduct.newSalePrice !== e.checkProduct.oldSalePrice), (!e.checkProduct.isEnough || e.statusError || e.priceChange) && (P = !0), e.disabled && (v += 1), e.checkProduct.hitSpuLimited && e.checkProduct.hasBuyNum)(a = Number(e.checkProduct.hasBuyNum)) >= h ? p = !0 : h -= a
          } else r.dataError = !0
        })), d) {
        var y = d[I],
          k = y.hasBuyNum >= y.limitCnt ? 0 : y.limitCnt - y.hasBuyNum;
        if (y.cnt > k) {
          var g = y.hasBuyNum >= k ? "无法购买  共限购" + y.limitCnt + "件" : "以下商品限购" + k + "件，请调整数量";
          m = y.hasBuyNum >= k ? "限购" + y.limitCnt + "件  已达购买上限" : "限购" + k + "件，请调整数量", a.push({
            tipsWording: g,
            spuInfo: y
          })
        }
      }
      this.view.spuLimitList = a;
      var N = c.orderInfo.orderProductInfo;
      N ? N.forEach((function(e) {
        s += e.productCnt
      })) : s = 0, this.view.allProductDisabled = u.length === v, this.view.orderStatuschange = P, this.view.productList = u, this.view.totalCnt = s, this.view.limitNum = f, this.view.limitBuyNum = h, this.view.productLimit = l, this.view.exceedBuyLimit = p, this.view.hitSpuLimitTips = m, this.view.storeInfo = this.getStoreInfo(n), this.view.deliveryText = this._getDeliveryText(n.deliveryInfo);
      var w = n.deliveryInfo.insuranceInfo;
      this.view.insuranceInfo = this._getInsuranceInfo(w), console.log("[genOrderVm]", this.view)
    }, o.prototype.getStoreInfo = function(e) {
      var t = {
        hasStoreInfo: !1,
        addressText: ""
      };
      if (e.orderCouponcodeInfo && e.orderCouponcodeInfo.offlineStoreInfo && !this.checkStoreInfoEmpty(e.orderCouponcodeInfo.offlineStoreInfo)) {
        var o = e.orderCouponcodeInfo.offlineStoreInfo;
        return t = r(r({
          hasStoreInfo: !0
        }, e.orderCouponcodeInfo.offlineStoreInfo), {
          addressText: this.getAddressDetail(o.addressInfo)
        })
      }
      return t
    }, o.prototype.checkStoreInfoEmpty = function(e) {
      var t = e.addressInfo;
      return !(t && t.provinceName && t.cityName && t.detailInfo)
    }, o.prototype.getSimilarOrderInfo = function(e) {
      return {
        orderPrice: this._getPriceText(e.orderInfo.priceInfo).orderPriceText
      }
    }, o.prototype.updateAddressText = function(e) {
      this.view.addressText = this._getAddressText(e)
    }, o
  }(o.default);
exports.default = c;