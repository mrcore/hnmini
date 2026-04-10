Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../libs/format"),
  i = require("../../libs/reporter"),
  o = require("../coupon/couponBaseVM"),
  t = require("./limitedDiscountProductVM"),
  r = require("./productBase"),
  u = new o.default,
  c = function() {
    function o() {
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
        }
      }
    }
    return o.prototype.reset = function() {
      this.clearLimitedDiscountTimer(), this.view = {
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
        }
      }
    }, o.prototype.update = function(o) {
      var c, n, s, a, d, l, m;
      if (this.model.product = o.product, o.product) {
        this.view.product = JSON.parse(JSON.stringify(o.product));
        var f = this.view.product;
        if (f) try {
          if (f.info.headImg && f.info.headImg.length) this.view.headSwiper = f.info.headImg.map((function(e) {
            return {
              src: e
            }
          }));
          else if (f.info.headVideoInfo && f.info.headVideoInfo.length) {
            var p = f.info.headVideoInfo[0];
            this.view.headSwiper = [{
              src: p.videoHeadImg
            }]
          }
          var h = f.info.skuList;
          if (h.isDiscounted && h.discountedPrice && (this.view.couponInfo.showDiscountedPrice = !0, this.view.couponInfo.estimatePriceText = e.formatNormalizedPrice(e.normalizedPrice(h.estimatePrice)), h.minPrice && h.maxPrice && h.minPrice === h.maxPrice && (this.view.couponInfo.onlyOneSalePrice = !0)), h.minPriceTxt = e.formatNormalizedPrice(e.normalizedPrice(h.minPrice)), h.maxPriceTxt = e.formatNormalizedPrice(e.normalizedPrice(h.minPrice)), o.coupons) {
            var v = u.getProductCoupons(o.coupons);
            this.view.couponInfo.showCoupons = v.slice(0, 3), this.view.couponInfo.coupons = v
          }
          if (f.productSkus = f.productSkus ? f.productSkus : [], this.view.salePriceText = this._getMinMaxPrice(f.productSkus, "salePrice"), this.view.marketPriceText = this._getMinMaxPrice(f.productSkus, "marketPrice"), f.info.param && (f.saleParam = [], f.info.param.forEach((function(e) {
              var i = e.categorys[0].name,
                o = e.categorys[e.categorys.length - 1].name;
              f.saleParam.push({
                key: i,
                value: o
              })
            }))), this.view.hasSaleParam = (null === (a = null === (s = null === (n = f.productSkus[0]) || void 0 === n ? void 0 : n.productSkuInfo) || void 0 === s ? void 0 : s.saleParam) || void 0 === a ? void 0 : a.length) || !1, this.view.hasSaleParam) {
            for (var P = !1, k = 0; k < (null === (d = f.productSkus) || void 0 === d ? void 0 : d.length); k++) {
              for (var S = 0; S < (null === (m = null === (l = f.productSkus[k].productSkuInfo) || void 0 === l ? void 0 : l.saleParam) || void 0 === m ? void 0 : m.length); S++) {
                var w = f.productSkus[k].productSkuInfo.saleParam[S];
                if (!w.categorys[w.categorys.length - 1].name) {
                  f.skuKey = "选择规格", P = !0;
                  break
                }
              }
              if (P) break
            }
            P || (f.skuKey = f.productSkus[0].productSkuInfo.saleParam.map((function(e) {
              return e.categorys[0].name
            })).join(" "))
          }
          if (this.view.hasSaleParam ? this.view.notSelectedSkuTip = "请选择 " + f.skuKey.split(" ").map((function(e) {
              return 0 === e.indexOf("选择") ? e.replace("选择", "") : e
            })).slice(0, 3).join(" ") : this.view.notSelectedSkuTip = "", c = this._isProductOffShelf(f), f.offShelf = c[0], f.stockNum = c[1], t.default.isLimitedDiscountProduct(f)) {
            var I = new t.default;
            if (I.initLimitedDiscountProduct(f), this.view.limitedDiscountProductInfo.isLimitedDiscountProduct = !0, this.view.limitedDiscountProductInfo.view = I.view, this.view.limitedDiscountProductInfo.vm = I, I.view.isDuringValidTime) {
              var g = I.getMinPriceFromSingeSku(f.productSkus),
                D = g.salePriceText,
                y = g.marketPriceText;
              this.view.salePriceText = D, this.view.marketPriceText = y
            }
          } else this.view.limitedDiscountProductInfo = {
            isLimitedDiscountProduct: !1
          };
          f.showNormalPrice = this._showNormalPrice(), f.historyInfo = r.getHistoryInfo(f), console.log("[productDetailVM]", this.view)
        } catch (e) {
          console.log(e), i.reporter.addReport({
            event_name: "productDetailVMError",
            key: "catchError",
            page: "productDetail",
            detail: {
              data: {
                product: o.product,
                e: e
              }
            }
          }), i.reporter.send()
        }
      }
    }, o.prototype.clearLimitedDiscountTimer = function() {
      var e;
      (null === (e = this.view.limitedDiscountProductInfo.vm) || void 0 === e ? void 0 : e.timer) && this.view.limitedDiscountProductInfo.vm.clearTimer()
    }, o.prototype._getMinMaxPrice = function(i, o) {
      var t = Number.MAX_SAFE_INTEGER,
        r = Number.MIN_SAFE_INTEGER;
      return i.forEach((function(e) {
        e.productSkuInfo.marketPriceEmpty && "marketPrice" === o || (t = Math.min(t, e.productSkuInfo[o]), r = Math.max(r, e.productSkuInfo[o]))
      })), t === Number.MAX_SAFE_INTEGER ? ["", ""] : [e.formatNormalizedPrice(e.normalizedPrice(t)), e.formatNormalizedPrice(e.normalizedPrice(r))]
    }, o.prototype._isProductOffShelf = function(e) {
      if (e.status >= 11 && e.status <= 20) return [!0, 0];
      var i = 0,
        o = !0;
      return e.productSkus && e.productSkus.length ? (e.productSkus.forEach((function(e) {
        var t = e.editStatus,
          r = e.productSkuInfo;
        5 !== t || r.stockInfo || (o = !1);
        var u = r.stockInfo && r.stockInfo.stockNum ? r.stockInfo.stockNum : 0;
        i += u
      })), o ? [0 === i, i] : [!1, i]) : [!1, 0]
    }, o.prototype._showNormalPrice = function() {
      return !this.view.couponInfo.showDiscountedPrice && (!this.view.limitedDiscountProductInfo.isLimitedDiscountProduct || !this.view.limitedDiscountProductInfo.view.isDuringValidTime)
    }, o.getWxReportEventProductDetail = function(e) {
      var i, o;
      console.log(e);
      return {
        spu_id: e.productKey.productId + "",
        spu_name: e.info.title,
        sku_id: (null === (o = null === (i = e.info.skuIdList) || void 0 === i ? void 0 : i.skuIds) || void 0 === o ? void 0 : o.toString()) || "",
        sku_name: "测试",
        price_original: 200,
        price_current: 100,
        primary_image_url: e.info.headImg[0]
      }
    }, o
  }();
exports.default = c;