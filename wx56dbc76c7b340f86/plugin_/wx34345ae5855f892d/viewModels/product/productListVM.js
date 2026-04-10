var t = function() {
    return (t = Object.assign || function(t) {
      for (var o, r = 1, e = arguments.length; r < e; r++)
        for (var i in o = arguments[r]) Object.prototype.hasOwnProperty.call(o, i) && (t[i] = o[i]);
      return t
    }).apply(this, arguments)
  },
  o = function(t, o, r, e) {
    return new(r || (r = Promise))((function(i, u) {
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
        var o;
        t.done ? i(t.value) : (o = t.value, o instanceof r ? o : new r((function(t) {
          t(o)
        }))).then(n, c)
      }
      d((e = e.apply(t, o || [])).next())
    }))
  },
  r = function(t, o) {
    var r, e, i, u, n = {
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
          if (r) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (r = 1, e && (i = 2 & u[0] ? e.return : u[0] ? e.throw || ((i = e.return) && i.call(e), 0) : e.next) && !(i = i.call(e, u[1])).done) return i;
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
            u = o.call(t, n)
          } catch (t) {
            u = [6, t], e = 0
          } finally {
            r = i = 0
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
  i = require("../../libs/reporter"),
  u = require("../../libs/cgi"),
  n = require("../../libs/wxReport/index"),
  c = require("./limitedDiscountProductVM"),
  d = require("../groupPurchase/groupPurchaseBaseVM"),
  s = require("../coupon/couponBaseVM"),
  a = require("./productBase"),
  l = require("../../libs/wxReport/product/index"),
  p = require("../../libs/wxReport/constant"),
  f = require("../../enums/ProductTagTypeEnum"),
  h = require("../../helpers/getCpsCouponStr"),
  m = function() {
    function m() {
      this.data = [], this.isBottom = !1, this.productId = 0, this.nextKey = "", this.pageNum = 0, this.limitedDiscountInfo = {
        hasLimitedDiscountProduct: !1,
        timer: 0
      }, this.groupBuyInfo = {
        hasGroupBuyProduct: !1,
        timer: 0
      }
    }
    return m.prototype.update = function(t, o) {
      var r = this;
      void 0 === o && (o = !1);
      var e = JSON.parse(JSON.stringify(t)),
        u = [];
      return e.forEach((function(o) {
        try {
          var e = r.getProductView(o);
          u.push(e)
        } catch (o) {
          i.reporter.addReport({
            event_name: "productListVMError",
            key: "catchError",
            detail: {
              productId: t.map((function(t) {
                var o;
                return null === (o = t.productKey) || void 0 === o ? void 0 : o.productId
              })),
              error: o
            }
          }), i.reporter.send(), console.log("[ProductListViewModel] error", o)
        }
      })), o ? this.data = this.data.concat(u) : (this.data = u, this.isBottom = !1), this.limitedDiscountInfo.hasLimitedDiscountProduct = this.getHasLimitedDiscountProduct(), this.groupBuyInfo.hasGroupBuyProduct = this.getHasGroupBuyProduct(), console.log("[ProductListViewModel add]", u), u
    }, m.prototype.startLimitedDiscountTimer = function(t) {
      var e = this;
      void 0 === t && (t = null), this.clearLimitedDiscountInfo(), this.limitedDiscountInfo.hasLimitedDiscountProduct && (this.limitedDiscountInfo.timer = setTimeout((function() {
        return o(e, void 0, void 0, (function() {
          var o, e, i, u, n = this;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                for (o = [], e = function(t) {
                    var r = i.data[t];
                    r.isLimitedDiscountProduct && o.push(new Promise((function(o) {
                      var e = r.limitedDiscountProductVM;
                      if (!e) return n.data[t].isLimitedDiscountProduct = !1, void o();
                      e.updateCountDownText();
                      var i = e.view,
                        u = i.fromWarmUpToValid,
                        c = i.fromValidToExpire;
                      u || c ? n.getProduct(r.productId).then((function(r) {
                        n.data[t] = Object.assign(n.data[t], r), o()
                      })) : (r.limitedDiscountProductView = e.view, o())
                    })))
                  }, i = this, u = 0; u < this.data.length; u++) e(u);
                return [4, Promise.all(o)];
              case 1:
                r.sent();
                try {
                  t && t()
                } catch (t) {
                  console.log("[startLimitedDiscountTimer cb err]", t)
                }
                return this.limitedDiscountInfo.hasLimitedDiscountProduct = this.getHasLimitedDiscountProduct(), this.startLimitedDiscountTimer(t), [2]
            }
          }))
        }))
      }), 1e3))
    }, m.prototype.clearLimitedDiscountInfo = function() {
      var t;
      (null === (t = this.limitedDiscountInfo) || void 0 === t ? void 0 : t.timer) && (clearTimeout(this.limitedDiscountInfo.timer), this.limitedDiscountInfo.timer = 0)
    }, m.prototype.startGroupBuyTimer = function(t) {
      var e = this;
      void 0 === t && (t = null), this.clearGroupBuyInfo();
      var i = Math.floor(Date.now() / 1e3);
      this.groupBuyInfo.hasGroupBuyProduct && (this.groupBuyInfo.timer = setTimeout((function() {
        return o(e, void 0, void 0, (function() {
          var o, e, u, n, c, d = this;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                for (o = [], e = function(t) {
                    var r = u.data[t];
                    if (r.isGroupBuyProduct) {
                      var e = (null === (c = r.groupBuyProductView) || void 0 === c ? void 0 : c.endTime) || i;
                      o.push(new Promise((function(o) {
                        var u = r.GroupPurchaseBaseVM;
                        if (!u) return r.isGroupBuyProduct = !1, void o();
                        u.updateCountDownInfo(e, 1), i >= e ? d.getProduct(r.productId).then((function(e) {
                          d.data[t] = Object.assign(r, e), o()
                        })) : (r.groupBuyProductView = u.view, o())
                      })))
                    }
                  }, u = this, n = 0; n < this.data.length; n++) e(n);
                return [4, Promise.all(o)];
              case 1:
                r.sent();
                try {
                  t && t()
                } catch (t) {
                  console.log("[startGroupBuyTimer cb err]", t)
                }
                return this.groupBuyInfo.hasGroupBuyProduct = this.getHasGroupBuyProduct(), this.startGroupBuyTimer(t), [2]
            }
          }))
        }))
      }), 1e3))
    }, m.prototype.clearGroupBuyInfo = function() {
      var t;
      (null === (t = this.groupBuyInfo) || void 0 === t ? void 0 : t.timer) && (clearTimeout(this.groupBuyInfo.timer), this.groupBuyInfo.timer = 0)
    }, m.prototype.getProductView = function(o) {
      var r, i, u, f, m, v, y, g, P, I, w, D, B, b, L, T = t(t({
        minPriceText: "",
        title: "",
        img: "",
        productId: "",
        isLimitedDiscountProduct: !1,
        isCpsProduct: !1,
        url: "",
        platformName: ""
      }, o), {
        coupons: [],
        productObj: o,
        isGroupBuyProduct: !1
      });
      if (T.productId = o.productKey.productId, T.minPriceText = e.formatNormalizedPrice(e.normalizedPrice(null === (r = o.info.skuList) || void 0 === r ? void 0 : r.minPrice)), T.title = o.info.title, o.info.headImg && o.info.headImg.length ? T.img = o.info.headImg[0] : o.info.headVideoInfo && o.info.headVideoInfo.length && (T.img = o.info.headVideoInfo[0].videoHeadImg), o.coupons && o.coupons.length > 0) {
        var V = new s.default;
        T.coupons = V.getProductCouponsFormat(o.coupons)
      }
      c.default.isLimitedDiscountProduct(o) && ((V = new c.default).initLimitedDiscountProduct(o), T.isLimitedDiscountProduct = !0, T.limitedDiscountProductVM = V, T.limitedDiscountProductView = V.view);
      if (d.default.isGroupBuyProduct(o)) {
        var G = new d.default;
        G.initGroupBuyProduct(o, 1), T.isGroupBuyProduct = !0, T.groupBuyProductView = G.view, T.GroupPurchaseBaseVM = G
      }
      var x = o.source && (2 === o.source || 4 === o.source || 8 === o.source);
      T.isCpsProduct = x, T.url = (x ? "plugin-private://wx34345ae5855f892d/pages/cpsProductDetail/cpsProductDetail" : "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail") + "?productId=" + T.productId;
      var C = null === (f = null === (u = null === (i = null == o ? void 0 : o.info) || void 0 === i ? void 0 : i.skuIdList) || void 0 === u ? void 0 : u.skuIds) || void 0 === f ? void 0 : f.length;
      if (T.url += C > 50 ? "&splitSku=1" : "", x) try {
        var S = void 0;
        if (2 === o.source) {
          S = (null === (m = o.info.amsProductInfo) || void 0 === m ? void 0 : m.platformName) || "第三方平台";
          var E = null === (v = o.info.amsProductInfo) || void 0 === v ? void 0 : v.coupon;
          E && (T.cpsCouponStr = h.default(E))
        }
        if (4 === o.source && (S = (null === (y = o.info.leagueProductInfo) || void 0 === y ? void 0 : y.leagueName) || "小商店", null === (P = null === (g = o.info.leagueProductInfo) || void 0 === g ? void 0 : g.couponInfos) || void 0 === P ? void 0 : P.length)) {
          var M = (new s.default).getProductCouponsFormat(o.info.leagueProductInfo.couponInfos);
          T.cpsCouponStr = null === (I = M[0]) || void 0 === I ? void 0 : I.homeShortDesc
        }
        8 === o.source && (S = (null === (w = o.info.recommenderProductInfo) || void 0 === w ? void 0 : w.outerNickname) || "小商店"), T.platformName = S, T.amsImprReportUrl = null === (B = null === (D = o.info.amsProductInfo) || void 0 === D ? void 0 : D.reportUrl) || void 0 === B ? void 0 : B.expUrl, T.amsClickReportUrl = null === (L = null === (b = o.info.amsProductInfo) || void 0 === b ? void 0 : b.reportUrl) || void 0 === L ? void 0 : L.clickUrl, T.labels = o.info.labels
      } catch (t) {
        console.log(t)
      }
      return T.tags = this.getProductTags(T), T.historyInfo = a.getHistoryInfo(o), n.default(p.default.EVENT_NAME.WXDATA_EXPOSE_GOODS, l.default.getBaseProductInfo(o)), T
    }, m.prototype.getProduct = function(t) {
      return o(this, void 0, void 0, (function() {
        var o, e, n, c;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              o = {}, r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), e = {
                productKey: {
                  productId: t
                }
              }, [4, u.default.getProduct(e)];
            case 2:
              if (0 !== (n = r.sent()).errcode && 108e3 !== n.errcode) throw i.reporter.addReport({
                event_name: "getProductError",
                key: "errcode",
                err_code: n.errcode,
                page: "productListVm",
                detail: {
                  productId: t,
                  errcode: n.errcode
                }
              }), i.reporter.send(), new Error(n.errmsg);
              return n.product && (o = this.getProductView(n.product)), [3, 4];
            case 3:
              return c = r.sent(), console.error(">>>>>GetProdcut Error", c), [3, 4];
            case 4:
              return [2, o]
          }
        }))
      }))
    }, m.prototype.getHasLimitedDiscountProduct = function() {
      return this.data.filter((function(t) {
        var o;
        return t.isLimitedDiscountProduct && (null === (o = t.limitedDiscountProductView) || void 0 === o ? void 0 : o.showLimitedDiscountStyle)
      })).length > 0
    }, m.prototype.getProductTags = function(t) {
      var o, r, e = [];
      return (null === (o = t.coupons) || void 0 === o ? void 0 : o.length) && Array.prototype.push.apply(e, t.coupons.map((function(t) {
        return {
          text: t.homeShortDesc || "",
          type: f.default.CouponTag
        }
      }))), t.isCpsProduct && t.cpsCouponStr && e.push({
        text: t.cpsCouponStr,
        type: f.default.CouponTag
      }), (null === (r = t.labels) || void 0 === r ? void 0 : r.length) && Array.prototype.push.apply(e, t.labels.map((function(t) {
        return {
          text: t,
          type: f.default.CpsRecommendationTag
        }
      }))), t.isGroupBuyProduct && (e = []), e
    }, m.prototype.hideHistoryMsg = function(t) {
      t.historyInfo = a.hideHistoryInfo(t.historyInfo)
    }, m.prototype.getHasGroupBuyProduct = function() {
      return this.data.filter((function(t) {
        var o, r;
        return 1 === (null === (r = null === (o = t.info) || void 0 === o ? void 0 : o.groupbuyInfo) || void 0 === r ? void 0 : r.status)
      })).length > 0
    }, m
  }();
exports.default = m;