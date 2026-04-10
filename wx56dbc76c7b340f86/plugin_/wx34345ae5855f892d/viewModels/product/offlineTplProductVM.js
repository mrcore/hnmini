require("../../@babel/runtime/helpers/Arrayincludes");
var t = function() {
    return (t = Object.assign || function(t) {
      for (var r, o = 1, e = arguments.length; o < e; o++)
        for (var i in r = arguments[o]) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i]);
      return t
    }).apply(this, arguments)
  },
  r = function(t, r, o, e) {
    return new(o || (o = Promise))((function(i, u) {
      function n(t) {
        try {
          d(e.next(t))
        } catch (t) {
          u(t)
        }
      }

      function c(t) {
        try {
          d(e.throw(t))
        } catch (t) {
          u(t)
        }
      }

      function d(t) {
        var r;
        t.done ? i(t.value) : (r = t.value, r instanceof o ? r : new o((function(t) {
          t(r)
        }))).then(n, c)
      }
      d((e = e.apply(t, r || [])).next())
    }))
  },
  o = function(t, r) {
    var o, e, i, u, n = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return u = {
      next: c(0),
      throw: c(1),
      return: c(2)
    }, "function" == typeof Symbol && (u[Symbol.iterator] = function() {
      return this
    }), u;

    function c(u) {
      return function(c) {
        return function(u) {
          if (o) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (o = 1, e && (i = 2 & u[0] ? e.return : u[0] ? e.throw || ((i = e.return) && i.call(e), 0) : e.next) && !(i = i.call(e, u[1])).done) return i;
            switch (e = 0, i && (u = [2 & u[0], i.value]), u[0]) {
              case 0:
              case 1:
                i = u;
                break;
              case 4:
                return n.label++, {
                  value: u[1],
                  done: !1
                };
              case 5:
                n.label++, e = u[1], u = [0];
                continue;
              case 7:
                u = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (!(i = n.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== u[0] && 2 !== u[0])) {
                  n = 0;
                  continue
                }
                if (3 === u[0] && (!i || u[1] > i[0] && u[1] < i[3])) {
                  n.label = u[1];
                  break
                }
                if (6 === u[0] && n.label < i[1]) {
                  n.label = i[1], i = u;
                  break
                }
                if (i && n.label < i[2]) {
                  n.label = i[2], n.ops.push(u);
                  break
                }
                i[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            u = r.call(t, n)
          } catch (t) {
            u = [6, t], e = 0
          } finally {
            o = i = 0
          }
          if (5 & u[0]) throw u[1];
          return {
            value: u[0] ? u[1] : void 0,
            done: !0
          }
        }([u, c])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../libs/format"),
  i = require("../coupon/couponBaseVM"),
  u = require("./limitedDiscountProductVM"),
  n = require("./productBase"),
  c = require("../../libs/reporter"),
  d = require("../../libs/cgi"),
  s = require("../groupPurchase/groupPurchaseBaseVM"),
  a = "plugin-private://wx34345ae5855f892d/pages/cpsProductDetail/cpsProductDetail",
  l = function() {
    function l() {
      this.productInCartMap = {}, this.productList = [], this.isBottom = !1, this.nextKey = "", this.pageNum = 0
    }
    return l.prototype.updateAllProductList = function(t, r) {
      void 0 === r && (r = !1);
      var o = this.getProductList(t),
        e = o[0],
        i = o[1];
      return !!e && (r ? (this.productList = this.productList.concat(i), this.updateProductCartNum()) : (this.productList = i, this.isBottom = !1, this.updateProductCartNum()), !0)
    }, l.prototype.getProduct = function(t) {
      return r(this, void 0, void 0, (function() {
        var r, e, i, u, n;
        return o(this, (function(o) {
          switch (o.label) {
            case 0:
              r = void 0, o.label = 1;
            case 1:
              return o.trys.push([1, 3, , 4]), e = {
                productKey: {
                  productId: t
                }
              }, [4, d.default.getProduct(e)];
            case 2:
              if (0 !== (i = o.sent()).errcode && 108e3 !== i.errcode) throw c.reporter.addReport({
                event_name: "getProductError",
                key: "errcode",
                err_code: i.errcode,
                page: "productListVm",
                detail: {
                  productId: t,
                  errcode: i.errcode
                }
              }), c.reporter.send(), new Error(i.errmsg);
              return i.product && (u = this.getProductInfo(i.product))[0] && (r = u[1]), [3, 4];
            case 3:
              return n = o.sent(), console.error(">>>>>GetProdcut Error", n), [3, 4];
            case 4:
              return [2, r]
          }
        }))
      }))
    }, l.prototype.resetProductList = function() {
      this.productList = [], this.nextKey = "", this.pageNum = 0, this.isBottom = !1
    }, l.prototype.setLastProductInfo = function(t) {
      this.nextKey = t.nextKey, this.pageNum = t.pageNum
    }, l.prototype.updateCategoryProductList = function(t) {
      var r = this.getProductList(t),
        o = r[0],
        e = r[1];
      return o ? (this.productList = e, this.updateProductCartNum(), !0) : (this.resetProductList(), !1)
    }, l.prototype.getProductList = function(t) {
      var r = this,
        o = [];
      try {
        return t.forEach((function(t) {
          var e = r.getProductInfo(t),
            i = e[0],
            u = e[1];
          i && o.push(u)
        })), console.log("[OfflineTplProductListViewModel]", o), [!0, o]
      } catch (t) {
        return console.error("[OfflineTplProductListViewModel] error", t), [!1, o]
      }
    }, l.prototype.updateProductCartMap = function(t) {
      var r = {};
      console.log("cartList????????", t), t.forEach((function(t) {
        r[t.productId] || (r[t.productId] = {
          sKuInCartNum: 0,
          cartList: [],
          locked: !1
        }), r[t.productId].cartList.push(t), t.isOffShelf || (r[t.productId].sKuInCartNum += 1)
      })), console.log("productInCartMap????????", r), this.productInCartMap = r, this.updateProductCartNum()
    }, l.prototype.updateProductCartNum = function() {
      var t = this.productInCartMap;
      if (this.productList && this.productList.length) {
        var r = this.productList;
        r.forEach((function(r) {
          var o = r.productKey.productId,
            e = t[o];
          r.cartInfo = e || {
            sKuInCartNum: 0,
            cartList: [],
            locked: !1
          }
        })), this.productList = r
      }
    }, l.prototype.isProductOffShelf = function(t) {
      var r;
      return (null == t ? void 0 : t.status) >= 11 && (null == t ? void 0 : t.status) <= 20 ? [!0, 0] : [!1, Number(null === (r = null == t ? void 0 : t.info) || void 0 === r ? void 0 : r.totalStockNum)]
    }, l.prototype.getProductInfo = function(r) {
      var o, c, d, l, p, f, h, v, m, P, y, g, I, L, w = t(t({
        hasSaleParam: !1,
        offShelf: !1,
        stockNum: 0,
        minPriceText: "",
        title: r.info.title,
        desc: r.info.subTitle,
        cartInfo: {
          sKuInCartNum: 0,
          cartList: [],
          locked: !1
        },
        isLimitedDiscountProduct: !1,
        limitedDiscountProductVM: null,
        limitedDiscountProductView: null,
        imgSrc: r.info.headImg && r.info.headImg.length ? r.info.headImg[0] : "",
        productId: r.productKey.productId,
        isCpsProduct: !1,
        url: "",
        historyInfo: {
          show: !1,
          msg: ""
        }
      }, r), {
        isGroupBuyProduct: !1
      });
      try {
        if (w.hasSaleParam = !!((null === (l = null === (d = null === (c = null == r ? void 0 : r.info) || void 0 === c ? void 0 : c.skuIdList) || void 0 === d ? void 0 : d.skuIds) || void 0 === l ? void 0 : l.length) > 1) || !1, o = this.isProductOffShelf(r), w.offShelf = o[0], w.stockNum = o[1], w.minPriceText = e.formatNormalizedPrice(e.normalizedPrice(null === (f = null === (p = r.info) || void 0 === p ? void 0 : p.skuList) || void 0 === f ? void 0 : f.minPrice)), u.default.isLimitedDiscountProduct(r))(k = new u.default).showTimeIfGreaterThanOneDay = !1, k.initLimitedDiscountProduct(r), w.isLimitedDiscountProduct = !0, w.limitedDiscountProductVM = k, w.limitedDiscountProductView = k.view;
        if (s.default.isGroupBuyProduct(r)) {
          var b = new s.default;
          b.showTimeIfGreaterThanOneDay = !1, b.initGroupBuyProduct(r, 1), w.isGroupBuyProduct = !0, w.groupBuyProductView = b.view, w.groupPurchaseBaseVM = b
        }
        var N = r.source && (2 === r.source || 4 === r.source || 8 === r.source);
        w.isCpsProduct = N;
        var C = 2 === (null === (h = null == r ? void 0 : r.info) || void 0 === h ? void 0 : h.productType);
        if (w.url = C ? (N ? a : "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail") + "?productId=" + w.productId + "&isVoucher=1" : (N ? a : "plugin-private://wx34345ae5855f892d/pages/offlineTplProductDetail/offlineTplProductDetail") + "?productId=" + w.productId, N) try {
          var D = {
            platformName: (null === (m = null === (v = null == r ? void 0 : r.info) || void 0 === v ? void 0 : v.amsProductInfo) || void 0 === m ? void 0 : m.platformName) || ([4, 8].includes(r.source) ? "小商店" : "第三方平台"),
            amsImprReportUrl: null === (y = null === (P = r.info.amsProductInfo) || void 0 === P ? void 0 : P.reportUrl) || void 0 === y ? void 0 : y.expUrl,
            amsClickReportUrl: null === (I = null === (g = r.info.amsProductInfo) || void 0 === g ? void 0 : g.reportUrl) || void 0 === I ? void 0 : I.clickUrl
          };
          w.cpsDetailInfo = D
        } catch (t) {
          console.log(t)
        }
        var x = n.getHistoryInfo(w);
        if (w.historyInfo = x, null === (L = null == w ? void 0 : w.coupons) || void 0 === L ? void 0 : L.length) {
          var k = new i.default;
          w.coupons = k.getProductCouponsFormat(w.coupons)
        }
        return [!0, w]
      } catch (t) {
        return console.error("getProductInfoErr", t), [!1, w]
      }
    }, l
  }();
exports.default = l;