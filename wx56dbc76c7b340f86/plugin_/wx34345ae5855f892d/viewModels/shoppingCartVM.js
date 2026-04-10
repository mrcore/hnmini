require("../@babel/runtime/helpers/Arrayincludes");
var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, r = 1, i = arguments.length; r < i; r++)
        for (var o in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, r, i) {
    return new(r || (r = Promise))((function(o, n) {
      function u(t) {
        try {
          s(i.next(t))
        } catch (t) {
          n(t)
        }
      }

      function c(t) {
        try {
          s(i.throw(t))
        } catch (t) {
          n(t)
        }
      }

      function s(t) {
        var e;
        t.done ? o(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(u, c)
      }
      s((i = i.apply(t, e || [])).next())
    }))
  },
  r = function(t, e) {
    var r, i, o, n, u = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: c(0),
      throw: c(1),
      return: c(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function c(n) {
      return function(c) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; u;) try {
            if (r = 1, i && (o = 2 & n[0] ? i.return : n[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, n[1])).done) return o;
            switch (i = 0, o && (n = [2 & n[0], o.value]), n[0]) {
              case 0:
              case 1:
                o = n;
                break;
              case 4:
                return u.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                u.label++, i = n[1], n = [0];
                continue;
              case 7:
                n = u.ops.pop(), u.trys.pop();
                continue;
              default:
                if (!(o = u.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  u = 0;
                  continue
                }
                if (3 === n[0] && (!o || n[1] > o[0] && n[1] < o[3])) {
                  u.label = n[1];
                  break
                }
                if (6 === n[0] && u.label < o[1]) {
                  u.label = o[1], o = n;
                  break
                }
                if (o && u.label < o[2]) {
                  u.label = o[2], u.ops.push(n);
                  break
                }
                o[2] && u.ops.pop(), u.trys.pop();
                continue
            }
            n = e.call(t, u)
          } catch (t) {
            n = [6, t], i = 0
          } finally {
            r = o = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, c])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.MAX_SKU_NUM = void 0;
var i = require("../libs/format"),
  o = require("../libs/reporter"),
  n = require("../libs/logger/index"),
  u = require("../libs/cgi"),
  c = require("./product/limitedDiscountProductVM");

function s(t) {
  var e = t.status,
    r = t.skuStatus,
    i = t.canChooseOtherSku;
  return 5 !== e || (5 !== r && !i || Number(t.stockNum) < 1 && !i)
}

function a(t) {
  return 5 === t
}

function d(t, e, r) {
  return s(t) || e < r || !a(t.skuStatus)
}
exports.MAX_SKU_NUM = 50;
var l = function() {
  function l() {
    this.model = {
      shoppingCart: void 0
    }, this.view = {
      cartList: [],
      chargeDetail: {
        productPrice: "0",
        typeCoupon: "0",
        shopCoupon: "0",
        rawProductPrice: "0",
        totalCnt: 0
      }
    }, this.limitedDiscountInfo = {
      hasLimitedDiscountProduct: !1,
      timer: 0,
      limitedDiscountProductIds: {}
    }
  }
  return l.prototype.reset = function() {
    this.view = {
      cartList: [],
      chargeDetail: {
        productPrice: "0",
        typeCoupon: "0",
        shopCoupon: "0",
        rawProductPrice: "0"
      }
    }
  }, l.prototype.resetLimitedDiscountInfo = function() {
    this.limitedDiscountInfo = {
      hasLimitedDiscountProduct: !1,
      timer: 0,
      limitedDiscountProductIds: {}
    }, this.resetLimitedDiscountInfo()
  }, l.prototype.updateCartList = function(e) {
    var r = this;
    this.reset();
    try {
      this.model.shoppingCart = e.shoppingCart;
      var u = JSON.parse(JSON.stringify(e.shoppingCart)),
        l = {};
      e.oldShoppingCart.length && e.oldShoppingCart.forEach((function(t) {
        l[t.productId + "_" + t.skuId] = {
          locked: t.locked
        }
      })), this.view.cartList = u.shoppingCartInfo.productInfo.map((function(u) {
        var p, f;
        try {
          var h = u.extInfo,
            m = u.checkProduct,
            P = h.title,
            g = h.thumbImg,
            v = m.status,
            I = m.stockNum,
            C = m.isEnough,
            D = m.skuStatus,
            y = u.productCnt,
            k = u.skuId,
            w = u.productId,
            b = i.normalizedPrice(h.salePrice),
            L = i.normalizedPrice(h.marketPrice),
            S = void 0,
            x = void 0;
          h.saleParam ? x = (S = null === (p = h.saleParam) || void 0 === p ? void 0 : p.map((function(t) {
            return t.categorys[t.categorys.length - 1].name
          })).filter((function(t) {
            return "" !== t
          }))).join(" / ") : (S = "", x = "");
          var N = l[w + "_" + k],
            T = !!(e.oldShoppingCart.length && N && N.locked) && N.locked,
            E = t(t({}, u), {
              title: P,
              thumbImg: g,
              saleParam: S,
              saleParamText: x,
              rawSaleParam: h.saleParam,
              salePriceText: b,
              salePrice: h.salePrice,
              marketPrice: L,
              productId: w,
              skuId: k,
              status: v,
              cnt: y,
              checked: !1,
              stockNum: I,
              isEnough: C,
              ctrlTip: m.stockNum < 10 ? "库存紧张" : "",
              isOffShelf: s(m),
              disabled: d(m, Number(I), y),
              hideCntUnvalidate: Number(y) > Number(I),
              updateCountCtrlCachedValue: Number(y) > Number(I),
              loading: !1,
              locked: T,
              autoSelectSku: a(D),
              limitedDiscountProductInfo: {
                isLimitedDiscountProduct: !1
              },
              expressInfo: h.expressInfo,
              effectiveStockNum: -1,
              showDelete: !1
            });
          if (c.default.isLimitedDiscountProduct(u)) {
            var _ = E.limitedDiscountProductInfo,
              V = new c.default;
            V.initLimitedDiscountProduct(u), _.isLimitedDiscountProduct = !0, _.limitedDiscountProductVM = V, _.limitedDiscountProductView = V.view
          }
          return r.showNormalPrice(E), n.default.log("cartItem：productId-" + w + ", skuId:-" + k), E
        } catch (t) {
          return 5 === (null === (f = u.checkProduct) || void 0 === f ? void 0 : f.status) && (o.reporter.addReport({
            event_name: "shoppingCartVMError",
            key: "catchError",
            page: "shoppingCart",
            detail: {
              product: u,
              error: t
            }
          }), o.reporter.send()), {}
        }
      })).filter((function(t) {
        return t.title
      })), this.limitedDiscountInfo.hasLimitedDiscountProduct = this.getHasLimitedDiscountProduct()
    } catch (t) {
      console.log(t), o.reporter.addReport({
        event_name: "shoppingCartVMError",
        key: "catchError",
        page: "shoppingCart",
        detail: {
          shoppingCart: e.shoppingCart
        }
      }), o.reporter.send()
    }
  }, l.prototype.updateChargeDetail = function(t) {
    var e = t.priceInfo,
      r = i.normalizedPrice(e.productPrice),
      o = e.isDiscounted ? i.normalizedPrice(e.discountedPrice) : "0",
      n = 0;
    t.productInfos && (n = t.productInfos.reduce((function(t, e) {
      return t + e.productCnt
    }), 0)), this.view.chargeDetail = {
      rawProductPrice: r,
      estimateProductPrice: i.normalizedPrice(String(t.priceInfo.estimateProductPrice)),
      productPrice: i.normalizedPrice(t.priceInfo.orderPrice),
      typeCoupon: "0",
      shopCoupon: o,
      totalCnt: n
    }
  }, l.prototype.updateCouponTips = function(t) {
    var e = t.orderProductInfo,
      r = this.view.cartList;
    r.forEach((function(t) {
      t.estimatePrice = 0, t.estimatePriceText = ""
    })), e.forEach((function(t) {
      var e;
      if (null === (e = t.extInfo) || void 0 === e ? void 0 : e.isDiscounted)
        for (var o = 0; o < r.length; o++) r[o].productId === t.productId && r[o].skuId === t.skuId && (r[o].estimatePrice = t.extInfo.perEstimatePrice, r[o].estimatePriceText = i.normalizedPrice(t.extInfo.perEstimatePrice))
    }))
  }, l.getShoppingCartAvailableItemTotal = function(t) {
    return e(this, void 0, void 0, (function() {
      var e, i, n;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 3, , 4]), e = null == t ? void 0 : t.shoppingCart, i = (null == t ? void 0 : t.countSku) || !1, e ? [3, 2] : [4, u.default.getShoppingCart({
              shoppingCartKey: {}
            })];
          case 1:
            if (n = r.sent(), ![0, 100002].includes(n.errcode)) throw o.reporter.addReport({
              event_name: "getShoppingCartError",
              key: "errcode",
              err_code: n.errcode,
              detail: {
                data: {
                  errcode: n.errcode
                }
              }
            }), o.reporter.send(), new Error(n.errmsg);
            if (!n.shoppingCart || !n.shoppingCart.shoppingCartInfo || !n.shoppingCart.shoppingCartInfo.productInfo) return [2, 0];
            e = n.shoppingCart, r.label = 2;
          case 2:
            return [2, e.shoppingCartInfo.productInfo.reduce((function(t, e) {
              var r = e.checkProduct;
              if (!r) return t;
              var o = i ? e.productCnt : 1;
              return d(r, Number(r.stockNum), e.productCnt) ? t : t + o
            }), 0)];
          case 3:
            return r.sent(), [2, 0];
          case 4:
            return [2]
        }
      }))
    }))
  }, l.getShoppingCartItemByProductId = function(t, i) {
    return e(this, void 0, void 0, (function() {
      var e, n, c;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 3, , 4]), (e = null == i ? void 0 : i.shoppingCart) ? [3, 2] : [4, u.default.getShoppingCart({
              shoppingCartKey: {}
            })];
          case 1:
            if (n = r.sent(), ![0, 100002].includes(n.errcode)) throw o.reporter.addReport({
              event_name: "getShoppingCartError",
              key: "errcode",
              err_code: n.errcode,
              detail: {
                data: {
                  errcode: n.errcode
                }
              }
            }), o.reporter.send(), new Error(n.errmsg);
            if (!n.shoppingCart || !n.shoppingCart.shoppingCartInfo || !n.shoppingCart.shoppingCartInfo.productInfo) return [2, []];
            e = n.shoppingCart, r.label = 2;
          case 2:
            return [2, (c = e.shoppingCartInfo.productInfo.filter((function(e) {
              return e.productId === t.toString() && !s(e.checkProduct)
            }))).length ? c : []];
          case 3:
            return r.sent(), [2, []];
          case 4:
            return [2]
        }
      }))
    }))
  }, l.prototype.getHasLimitedDiscountProduct = function() {
    var t = this;
    return this.view.cartList.filter((function(e) {
      var r, i = e.limitedDiscountProductInfo;
      return !(!i.isLimitedDiscountProduct || !(null === (r = i.limitedDiscountProductView) || void 0 === r ? void 0 : r.isDuringValidTime)) && (t.limitedDiscountInfo.limitedDiscountProductIds[e.productId] = e.limitedDiscountTaskId, !0)
    })).length > 0
  }, l.prototype.startLimitedDiscountTimer = function(t) {
    var i = this;
    void 0 === t && (t = null), this.clearLimitedDiscountInfo(), this.limitedDiscountInfo.hasLimitedDiscountProduct && (this.limitedDiscountInfo.timer = setTimeout((function() {
      return e(i, void 0, void 0, (function() {
        var e, i, o, n, u, c;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              for (e = !1, i = [], o = 0; o < this.view.cartList.length; o++)
                if ((n = this.view.cartList[o].limitedDiscountProductInfo).isLimitedDiscountProduct) {
                  if (!(u = n.limitedDiscountProductVM)) {
                    n.isLimitedDiscountProduct = !1;
                    continue
                  }
                  if (u.updateCountDownText(), i.push(o), u.view.fromValidToExpire) {
                    e = !0;
                    break
                  }
                } r.label = 1;
            case 1:
              return r.trys.push([1, 4, , 5]), t ? [4, t(e, i)] : [3, 3];
            case 2:
              r.sent(), r.label = 3;
            case 3:
              return [3, 5];
            case 4:
              return c = r.sent(), console.log("[startLimitedDiscountTimer cb err]", c), [3, 5];
            case 5:
              return this.limitedDiscountInfo.hasLimitedDiscountProduct = this.getHasLimitedDiscountProduct(), this.startLimitedDiscountTimer(t), [2]
          }
        }))
      }))
    }), 1e3))
  }, l.prototype.clearLimitedDiscountInfo = function() {
    var t;
    (null === (t = this.limitedDiscountInfo) || void 0 === t ? void 0 : t.timer) && (clearTimeout(this.limitedDiscountInfo.timer), this.limitedDiscountInfo.timer = 0)
  }, l.prototype.addQueryForLimitedDiscountProduct = function(t) {
    var e = this;
    t.shoppingCartInfo.productInfo.forEach((function(t) {
      var r = e.limitedDiscountInfo.limitedDiscountProductIds[t.productId];
      r && (t.limitedDiscountTaskId = r)
    }))
  }, l.prototype.showNormalPrice = function(t) {
    var e;
    t.showNormalPrice = !1, t.showNormalPriceText = "";
    var r = t.limitedDiscountProductInfo;
    r.isLimitedDiscountProduct && r.limitedDiscountProductView.isDuringValidTime && (t.showNormalPrice = !0, t.showNormalPriceText = i.normalizedPrice(null === (e = t.extInfo) || void 0 === e ? void 0 : e.originalSalePrice))
  }, l.prototype.getCartItemByProductIdAndSkuId = function(t) {
    var e = t.productId,
      r = t.skuId;
    return this.view.cartList.find((function(t) {
      return t.productId === e && t.skuId === r
    }))
  }, l.prototype.handleSpuLimited = function(t) {
    var e, r = t.stockNum,
      i = t.extInfo;
    if (null === (e = null == i ? void 0 : i.spuLimited) || void 0 === e ? void 0 : e.limitedBuyNum) {
      var o = i.spuLimited.limitedBuyNum;
      o >= r || (t.effectiveStockNum = o)
    }
  }, l.prototype.getProductInfoStr = function(t) {
    var e = t.productId,
      r = t.skuId,
      i = t.productCnt,
      o = t.disabled,
      n = [e, r, t.saleParamText ? "plural" : "single", i, o ? "0" : "1", t.estimatePriceText ? "1" : "0"].join(":");
    return console.log("23278", t, n), n
  }, l
}();
exports.default = l;