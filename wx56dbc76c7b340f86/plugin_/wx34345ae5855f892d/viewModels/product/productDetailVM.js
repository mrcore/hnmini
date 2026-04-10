var e = function() {
  return (e = Object.assign || function(e) {
    for (var o, i = 1, r = arguments.length; i < r; i++)
      for (var t in o = arguments[i]) Object.prototype.hasOwnProperty.call(o, t) && (e[t] = o[t]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../libs/format"),
  i = require("../../libs/reporter"),
  r = require("../coupon/couponBaseVM"),
  t = require("./limitedDiscountProductVM"),
  u = require("../groupPurchase/groupPurchaseBaseVM"),
  n = require("../couponCode/productCouponCode"),
  s = require("./productBase"),
  c = new r.default,
  d = {
    1: "4小时",
    2: "8小时",
    3: "12小时",
    4: "16小时",
    5: "20小时",
    6: "24小时",
    7: "48小时",
    8: "三天",
    9: "五天",
    10: "七天",
    11: "十天",
    12: "十二天",
    13: "十四天",
    14: "十六天",
    15: "二十天",
    16: "二十五天",
    17: "三十天",
    18: "三十五天",
    19: "四十五天"
  },
  a = function() {
    function r() {
      this.model = {
        product: void 0
      }, this.view = {
        product: void 0,
        headSwiper: [],
        salePriceText: [],
        marketPriceText: [],
        skuGroup: {},
        selectedSku: null,
        defaultSelectedSku: null,
        couponInfo: {
          showDiscountedPrice: !1
        },
        insuranceInfo: {
          show: !1
        },
        limitedDiscountProductInfo: {
          isLimitedDiscountProduct: !1
        },
        groupBuyInfo: {
          isGroupBuyProduct: !1
        },
        couponCodeInfo: {
          isCouponCodeProduct: !1
        },
        showServices: []
      }
    }
    return r.prototype.reset = function() {
      this.clearLimitedDiscountTimer(), this.model = {
        product: void 0
      }, this.view = {
        product: void 0,
        headSwiper: [],
        salePriceText: [],
        marketPriceText: [],
        skuGroup: {},
        selectedSku: null,
        defaultSelectedSku: null,
        couponInfo: {
          showDiscountedPrice: !1
        },
        insuranceInfo: {
          show: !1,
          price: "0.00"
        },
        limitedDiscountProductInfo: {
          isLimitedDiscountProduct: !1
        },
        groupBuyInfo: {
          isGroupBuyProduct: !1
        },
        couponCodeInfo: {
          isCouponCodeProduct: !1
        },
        showServices: []
      }
    }, r.prototype.updateFirstScreenInfo = function(e, i) {
      if (e.info.headImg && e.info.headImg.length) this.view.headSwiper = e.info.headImg.map((function(e) {
        return {
          src: e
        }
      }));
      else if (e.info.headVideoInfo && e.info.headVideoInfo.length) {
        var r = e.info.headVideoInfo[0];
        this.view.headSwiper = [{
          src: r.videoHeadImg
        }]
      }
      var t = e.info.skuList;
      if (t.isDiscounted && t.discountedPrice && (this.view.couponInfo.showDiscountedPrice = !0, this.view.couponInfo.estimatePriceText = o.formatNormalizedPrice(o.normalizedPrice(t.estimatePrice)), t.minPrice && t.maxPrice && t.minPrice === t.maxPrice && (this.view.couponInfo.onlyOneSalePrice = !0)), t.minPriceTxt = o.formatNormalizedPrice(o.normalizedPrice(t.minPrice)), t.maxPriceTxt = o.formatNormalizedPrice(o.normalizedPrice(t.minPrice)), i.coupons) {
        var u = c.getProductCoupons(i.coupons);
        this.view.couponInfo.showCoupons = u.slice(0, 3), this.view.couponInfo.coupons = u
      }
    }, r.prototype.update = function(r) {
      var c, a, p, l, f, v, m, h, P, I, w;
      if (this.model.product = r.product, r.product) {
        this.view.product = JSON.parse(JSON.stringify(r.product));
        var y = this.view.product;
        if (y) try {
          if (this.view.showServices = [], this.updateFirstScreenInfo(y, r), y.productSkus = y.productSkus ? y.productSkus : [], this.view.salePriceText = this._getMinMaxPrice(y.productSkus, "salePrice"), this.view.marketPriceText = this._getMinMaxPrice(y.productSkus, "marketPrice"), y.info.param && (y.saleParam = [], y.info.param.forEach((function(e) {
              var o = e.categorys[0].name,
                i = e.categorys[e.categorys.length - 1].name;
              y.saleParam.push({
                key: o,
                value: i
              })
            }))), this.view.hasSaleParam = (null === (l = null === (p = null === (a = y.productSkus[0]) || void 0 === a ? void 0 : a.productSkuInfo) || void 0 === p ? void 0 : p.saleParam) || void 0 === l ? void 0 : l.length) || !1, this.view.hasSaleParam) {
            for (var k = !1, S = 0; S < (null === (f = y.productSkus) || void 0 === f ? void 0 : f.length); S++) {
              for (var g = 0; g < (null === (m = null === (v = y.productSkus[S].productSkuInfo) || void 0 === v ? void 0 : v.saleParam) || void 0 === m ? void 0 : m.length); g++) {
                var T = y.productSkus[S].productSkuInfo.saleParam[g];
                if (!T.categorys[T.categorys.length - 1].name) {
                  y.skuKey = "选择规格", k = !0;
                  break
                }
              }
              if (k) break
            }
            k || (y.skuKey = y.productSkus[0].productSkuInfo.saleParam.map((function(e) {
              return e.categorys[0].name
            })).join(" "))
          }
          if (this.view.hasSaleParam ? this.view.notSelectedSkuTip = "请选择 " + y.skuKey.split(" ").map((function(e) {
              return 0 === e.indexOf("选择") ? e.replace("选择", "") : e
            })).slice(0, 3).join(" ") : this.view.notSelectedSkuTip = "", c = this._isProductOffShelf(y), y.offShelf = c[0], y.stockNum = c[1], y.deliveryInfo = {
              sendTime: "",
              provinceName: "",
              city: "",
              valueText: ""
            }, r.templateInfo && r.templateInfo.length) {
            var D = r.templateInfo[0];
            y.deliveryInfo.sendTime = d[D.sendTime], y.deliveryInfo.provinceName = D.addressInfo.provinceName, y.deliveryInfo.city = D.addressInfo.cityName
          }
          if (r.deliveryExpressFee && r.deliveryExpressFee.length) {
            var x = o.formatNormalizedPrice(o.normalizedPrice(r.deliveryExpressFee[0].result));
            y.deliveryInfo.valueText = "0" === x ? "快递包邮" : "快递 ¥" + x, y.deliveryInfo.cureValueText = "0" === x ? "包邮" : "￥" + x
          }
          if (r.insuranceInfo && 2 === r.insuranceInfo.type && (this.view.insuranceInfo = {
              show: !0,
              price: o.normalizedPrice(r.insuranceInfo.insurancePrice)
            }, this.view.showServices.push("insurance")), t.default.isLimitedDiscountProduct(y)) {
            var N = new t.default;
            if (N.initLimitedDiscountProduct(y), this.view.limitedDiscountProductInfo.isLimitedDiscountProduct = !0, this.view.limitedDiscountProductInfo.view = N.view, this.view.limitedDiscountProductInfo.vm = N, N.view.isDuringValidTime) {
              var B = N.getMinPriceFromSingeSku(y.productSkus),
                C = B.salePriceText,
                _ = B.marketPriceText;
              this.view.salePriceText = C, this.view.marketPriceText = _
            }
          } else this.view.limitedDiscountProductInfo = {
            isLimitedDiscountProduct: !1
          };
          if (u.default.isGroupBuyProduct(y)) {
            var E = new u.default;
            E.initGroupBuyProduct(y, 2), this.view.groupBuyInfo.isGroupBuyProduct = !0, this.view.groupBuyInfo.view = E.view, this.view.groupBuyInfo.vm = E, this.view.groupBuyInfo.skuList = null === (P = null === (h = y.info) || void 0 === h ? void 0 : h.groupbuyInfo) || void 0 === P ? void 0 : P.skuList, this.view.groupBuyInfo.showPop = !1, this.view.hasSaleParam && (this.view.groupBuyInfo.productSkus = y.productSkus, this.view.groupBuyInfo.groupBuySkus = E.getGroupBuySkuList(y.productSkus, (null === (w = null === (I = y.info) || void 0 === I ? void 0 : I.groupbuyInfo) || void 0 === w ? void 0 : w.skuList) || [])), this.view.groupBuyInfo.list = []
          } else this.view.groupBuyInfo = {
            isGroupBuyProduct: !1
          };
          if (2 === y.info.productType && y.info.couponcodeInfo) {
            var M = y.info.couponcodeInfo;
            M.validInfo && M.validInfo.startTime && M.validInfo.endTime && (this.view.couponCodeInfo = e({
              isCouponCodeProduct: !0
            }, n.default(y.info.couponcodeInfo))), this.view.showServices = ["couponCode"], this.view.couponCodeInfo.isValid || (y.offShelf = !0)
          } else this.view.couponCodeInfo = {
            isCouponCodeProduct: !1
          };
          y.showNormalPrice = this._showNormalPrice(), y.historyInfo = s.getHistoryInfo(y), console.log("[productDetailVM]", this.view)
        } catch (e) {
          console.error(e), i.reporter.addReport({
            event_name: "productDetailVMError",
            key: "catchError",
            page: "productDetail",
            detail: {
              data: {
                product: r.product,
                e: e
              }
            }
          }), i.reporter.send()
        }
      }
    }, r.prototype.clearLimitedDiscountTimer = function() {
      var e, o, i;
      (null === (e = this.view.limitedDiscountProductInfo.vm) || void 0 === e ? void 0 : e.timer) && this.view.limitedDiscountProductInfo.vm.clearTimer(), (null === (i = null === (o = this.view.groupBuyInfo) || void 0 === o ? void 0 : o.vm) || void 0 === i ? void 0 : i.timer) && this.view.groupBuyInfo.vm.clearTimer()
    }, r.prototype._getMinMaxPrice = function(e, i) {
      var r = Number.MAX_SAFE_INTEGER,
        t = Number.MIN_SAFE_INTEGER;
      return e.forEach((function(e) {
        e.productSkuInfo.marketPriceEmpty && "marketPrice" === i || (r = Math.min(r, e.productSkuInfo[i]), t = Math.max(t, e.productSkuInfo[i]))
      })), r === Number.MAX_SAFE_INTEGER ? ["", ""] : [o.formatNormalizedPrice(o.normalizedPrice(r)), o.formatNormalizedPrice(o.normalizedPrice(t))]
    }, r.prototype._isProductOffShelf = function(e) {
      if (e.status >= 11 && e.status <= 20) return [!0, 0];
      var o = 0,
        i = !0;
      return e.productSkus && e.productSkus.length ? (e.productSkus.forEach((function(e) {
        var r = e.editStatus,
          t = e.productSkuInfo;
        5 !== r || t.stockInfo || (i = !1);
        var u = t.stockInfo && t.stockInfo.stockNum ? t.stockInfo.stockNum : 0;
        o += u
      })), i ? [0 === o, o] : [!1, o]) : [!1, 0]
    }, r.prototype._showNormalPrice = function() {
      return !this.view.couponInfo.showDiscountedPrice && (!this.view.limitedDiscountProductInfo.isLimitedDiscountProduct || !this.view.limitedDiscountProductInfo.view.isDuringValidTime)
    }, r.getWxReportEventProductDetail = function(e) {
      var o, i;
      console.log(e);
      return {
        spu_id: e.productKey.productId + "",
        spu_name: e.info.title,
        sku_id: (null === (i = null === (o = e.info.skuIdList) || void 0 === o ? void 0 : o.skuIds) || void 0 === i ? void 0 : i.toString()) || "",
        sku_name: "测试",
        price_original: 200,
        price_current: 100,
        primary_image_url: e.info.headImg[0]
      }
    }, r.prototype.isProductCanAddCart = function() {
      return !this.view.couponCodeInfo.isCouponCodeProduct
    }, r
  }();
exports.default = a;