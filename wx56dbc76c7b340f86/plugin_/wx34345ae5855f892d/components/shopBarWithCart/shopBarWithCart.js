require("../../@babel/runtime/helpers/Arrayincludes");
var t = function(t, e, i, r) {
    return new(i || (i = Promise))((function(n, o) {
      function a(t) {
        try {
          u(r.next(t))
        } catch (t) {
          o(t)
        }
      }

      function s(t) {
        try {
          u(r.throw(t))
        } catch (t) {
          o(t)
        }
      }

      function u(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof i ? e : new i((function(t) {
          t(e)
        }))).then(a, s)
      }
      u((r = r.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var i, r, n, o, a = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function s(o) {
      return function(s) {
        return function(o) {
          if (i) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (i = 1, r && (n = 2 & o[0] ? r.return : o[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, o[1])).done) return n;
            switch (r = 0, n && (o = [2 & o[0], n.value]), o[0]) {
              case 0:
              case 1:
                n = o;
                break;
              case 4:
                return a.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                a.label++, r = o[1], o = [0];
                continue;
              case 7:
                o = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(n = a.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  a = 0;
                  continue
                }
                if (3 === o[0] && (!n || o[1] > n[0] && o[1] < n[3])) {
                  a.label = o[1];
                  break
                }
                if (6 === o[0] && a.label < n[1]) {
                  a.label = n[1], n = o;
                  break
                }
                if (n && a.label < n[2]) {
                  a.label = n[2], a.ops.push(o);
                  break
                }
                n[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            o = e.call(t, a)
          } catch (t) {
            o = [6, t], r = 0
          } finally {
            i = n = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i = require("../../viewModels/shoppingCartVM"),
  r = require("../../behaviors/commonBehavior"),
  n = require("../../behaviors/navigateData"),
  o = require("../../libs/cgi"),
  a = require("../../libs/actionReport/commonReport"),
  s = require("../../libs/appWx"),
  u = a.default.getLogidReporter(20874),
  d = new i.default,
  c = 0;
Component({
  options: {
    addGlobalClass: !0
  },
  behaviors: [r.default, n.default],
  properties: {
    shoppingCartNum: {
      type: Number,
      value: 0
    },
    cartList: {
      type: Array
    },
    extClass: {
      type: String,
      value: ""
    },
    productId: {
      type: String,
      value: ""
    },
    isSearchPage: {
      type: Boolean,
      value: !1
    },
    maxShopCartHeight: {
      type: Number,
      value: 800
    },
    isSelectProduct: {
      type: Boolean,
      value: !0
    },
    ratio: {
      type: Number,
      value: 1
    }
  },
  data: {
    hidden: !0,
    open: !1,
    isLoadingShoppingCart: !1,
    shoppingCartLocked: !1,
    shoppingCartKey: {},
    chargeDetail: {
      productPrice: "0",
      typeCoupon: "0",
      shopCoupon: "0",
      rawProductPrice: "0"
    },
    submitingOrder: !1,
    reportQuery: {
      widgetId: "",
      result: 1,
      actionScene: "",
      productId: "",
      skuId: ""
    },
    updateReqNum: 0,
    upShoppingCartLoading: !1,
    buyList: [],
    banList: [],
    scrollviewHeight: 600,
    MAX_SKU_NUM: i.MAX_SKU_NUM,
    isNeedForceUpdate: !0
  },
  lifetimes: {
    attached: function() {
      return t(this, void 0, void 0, (function() {
        return e(this, (function(t) {
          return this.loadShoppingCart(!1), [2]
        }))
      }))
    }
  },
  methods: {
    goToProductDetail: function(t) {
      var e = getCurrentPages();
      console.log("goToProductDetail>>>", e);
      var i = t.currentTarget.dataset.spuid;
      console.log("goToProductDetail>>>", i), this.data.productId !== i && (1 === e.length ? s.default.getAppWx().navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/offlineTplProductDetail/offlineTplProductDetail?productId=" + i,
        success: function() {},
        fail: function(t) {
          console.log("reLaunch fail", t)
        }
      }) : e.length > 1 && wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/offlineTplProductDetail/offlineTplProductDetail?productId=" + i
      }))
    },
    deleteProduct: function(t) {
      var e = t.target.dataset.index;
      this.data.banList && this.data.banList.length && this.deleteCartItem(e, "ban")
    },
    calcHeihgt: function() {
      var t = this;
      this.createSelectorQuery().select("#hs-layer__bd-inner").boundingClientRect((function(e) {
        if (e) {
          var i = (e.height / t.data.ratio).toFixed(0);
          i && t.setData({
            scrollviewHeight: Number(i)
          })
        }
      })).exec()
    },
    toggleLayer: function() {
      this.setData({
        open: !this.data.open
      }), this.calcHeihgt()
    },
    setOpen: function(t) {
      this.setData({
        open: t
      }), this.calcHeihgt()
    },
    preventScroll: function() {
      return !1
    },
    scrollviewtouchmove: function() {
      return !(this.data.scrollviewHeight < 800)
    },
    updateCart: function(i) {
      return void 0 === i && (i = !1), t(this, void 0, void 0, (function() {
        return e(this, (function(t) {
          switch (t.label) {
            case 0:
              return c += 1, console.log("updateReqNum first", c), [4, this.loadShoppingCart(i)];
            case 1:
              return t.sent(), [2]
          }
        }))
      }))
    },
    loadShoppingCart: function(r) {
      return t(this, void 0, void 0, (function() {
        var t, n, a, s, u, p;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              if (this.data.shoppingCartLocked) return [2];
              c = 0, this.setData({
                shoppingCartLocked: !0
              }), e.label = 1;
            case 1:
              return e.trys.push([1, 5, , 6]), [4, o.default.getShoppingCart({
                shoppingCartKey: {}
              })];
            case 2:
              if (t = e.sent(), ![0, 100002].includes(t.errcode)) throw new Error(t.errmsg);
              return t.shoppingCart.shoppingCartInfo && t.shoppingCart.shoppingCartInfo.productInfo ? (d.updateCartList({
                shoppingCart: t.shoppingCart,
                oldShoppingCart: this.data.cartList
              }), [4, i.default.getShoppingCartAvailableItemTotal({
                shoppingCart: t.shoppingCart,
                countSku: !0
              })]) : (this.setData({
                isLoadingShoppingCart: !1,
                initShoppingCartError: !1,
                shoppingCartLocked: !1,
                buyList: [],
                banList: [],
                open: !1,
                shoppingCartNum: 0,
                chargeDetail: {
                  productPrice: "0",
                  typeCoupon: "0",
                  shopCoupon: "0",
                  rawProductPrice: "0"
                }
              }), this.triggerEvent("update", {
                cartList: [],
                buyListLen: 0
              }), [2]);
            case 3:
              return n = e.sent(), a = d.view.cartList, s = a.filter((function(t) {
                return !1 === t.isOffShelf
              })), u = a.filter((function(t) {
                return !0 === t.isOffShelf
              })), console.log("buyList", a, s), this.setData({
                isLoading: !1,
                cartList: a,
                buyList: s,
                banList: u,
                initShoppingCartError: !1,
                shoppingCartNum: n
              }), r || this.triggerEvent("update", {
                cartList: a,
                buyListLen: this.data.buyList.length,
                isNeedForceUpdate: this.data.isNeedForceUpdate
              }), [4, this.genOrder(r)];
            case 4:
              return e.sent(), [3, 6];
            case 5:
              return p = e.sent(), console.error(p), wx.showToast({
                title: "加载购物车失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                isLoadingShoppingCart: !1,
                cartList: [],
                initShoppingCartError: !0,
                shoppingCartLocked: !1
              }), this.triggerEvent("update", {
                cartList: [],
                buyListLen: 0
              }), [3, 6];
            case 6:
              return [2]
          }
        }))
      }))
    },
    upShoppingCart: function(i) {
      return t(this, void 0, void 0, (function() {
        var t, r;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              this.setData({
                upShoppingCartLoading: !0
              }), e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), [4, o.default.upShoppingCart(i)];
            case 2:
              if (t = e.sent(), this.setData({
                  upShoppingCartLoading: !1
                }), 0 !== t.errcode && 1e5 !== t.errcode && 108001 !== t.errcode) throw wx.showToast({
                title: "操作失败",
                icon: "none",
                duration: 2e3
              }), new Error(t.errmsg);
              return 1e5 === t.errcode ? (wx.showToast({
                title: "暂无购买权限",
                icon: "none",
                duration: 2e3
              }), [2, !1]) : 108001 === t.errcode ? (wx.showToast({
                title: "库存不足，添加失败",
                icon: "none",
                duration: 2e3
              }), [2, !1]) : [2, !0];
            case 3:
              return r = e.sent(), console.error(r), this.setData({
                upShoppingCartLoading: !1
              }), [2, !1];
            case 4:
              return [2]
          }
        }))
      }))
    },
    genOrder: function(r) {
      var n;
      return void 0 === r && (r = !1), t(this, void 0, void 0, (function() {
        var t, a, s, u, p, l;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              if (!(null === (n = this.data.buyList) || void 0 === n ? void 0 : n.length)) return d.updateChargeDetail({
                priceInfo: {
                  productPrice: "0",
                  orderPrice: "0",
                  discountedPrice: "0",
                  freight: 0
                }
              }), this.setData({
                chargeDetail: d.view.chargeDetail,
                shoppingCartLocked: !1
              }), [2];
              t = this.data.buyList.map((function(t) {
                return {
                  productCnt: t.cnt,
                  skuId: t.skuId,
                  productId: t.productId,
                  salePrice: t.salePrice
                }
              })), e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), [4, o.default.genOrder({
                productInfos: t,
                couponMode: 2,
                isShoppingCart: !0
              })];
            case 2:
              if (a = e.sent(), -1 === [0, 1e5, 108002, 108041, 108001].indexOf(a.errcode)) throw new Error(a.errmsg);
              return 0 === a.errcode ? (s = {
                priceInfo: a.rightOrder.orderInfo.priceInfo
              }, u = {
                orderProductInfo: a.order.orderInfo.orderProductInfo
              }, d.updateChargeDetail(s), d.updateCouponTips(u), p = {
                chargeDetail: d.view.chargeDetail
              }, this.setData(p)) : 1e5 === a.errcode ? (wx.showToast({
                title: "暂无购买权限",
                icon: "none",
                duration: 2e3
              }), this._resetChargeDetail()) : 108002 === a.errcode ? (wx.showToast({
                title: "商品状态异常，暂无法购买",
                icon: "none",
                duration: 2e3
              }), this._resetChargeDetail()) : 108041 === a.errcode ? wx.showToast({
                title: "最多选择" + i.MAX_SKU_NUM + "个商品",
                icon: "none",
                duration: 2e3
              }) : a.errcode, [3, 4];
            case 3:
              return l = e.sent(), this._resetChargeDetail(), wx.showToast({
                title: "加载订单价格失败",
                icon: "none",
                duration: 2e3
              }), console.error(l), [3, 4];
            case 4:
              return this.setData({
                shoppingCartLocked: !1
              }), console.log("updateReqNum genroder", c), c > 0 && this.updateCart(r), [2]
          }
        }))
      }))
    },
    onProductCntChange: function(t) {
      var e = t.target.dataset.index,
        i = this.data.buyList[e].cnt,
        r = t.detail.count;
      r !== i && (console.log("onProductCntChange", r, i), this.productCntChange(e, r, i))
    },
    onProductCntUnvalidate: function(t) {
      var e, i, r = this,
        n = t.target.dataset.index,
        o = t.detail,
        a = o.type,
        s = o.limit,
        u = this.data.buyList[n];
      if (console.log("onProductCntUnvalidate", u, a, s), u.hideCntUnvalidate) this.setData(((e = {})["buyList[" + n + "].hideCntUnvalidate"] = !1, e));
      else if ("LOWER_ZERO" !== a) {
        var d = u.cnt;
        "EXCEED_LIMIT" === a && (d !== s && this.setData(((i = {})["buyList[" + n + "].cnt"] = s, i["buyList[" + n + "].updateCountCtrlCachedValue"] = !1, i), (function() {
          r.productCntChange(n, s, d)
        })), wx.showToast({
          title: "库存不足, 剩余" + s + "件",
          icon: "none",
          duration: 2e3
        }))
      } else {
        if (u.locked) return;
        this.data.buyList && this.deleteCartItem(n, "buy")
      }
    },
    onTapClearShopBarAll: function() {
      return t(this, void 0, void 0, (function() {
        var t, i, r, n, o, a;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return e.trys.push([0, 3, , 4]), t = this.data.buyList.length, i = this.data.banList.length, r = [], n = [], t && (r = this.data.buyList.map((function(t) {
                var e = t.productId,
                  i = t.skuId,
                  r = t.cnt;
                return {
                  productId: Number(e),
                  skuId: Number(i),
                  productCnt: r
                }
              }))), i && (n = this.data.banList.map((function(t) {
                var e = t.productId,
                  i = t.skuId,
                  r = t.cnt;
                return {
                  productId: Number(e),
                  skuId: Number(i),
                  productCnt: r
                }
              }))), o = {
                shoppingCartKey: this.data.shoppingCartKey,
                shoppingCartInfo: {
                  productInfo: r.concat(n)
                }
              }, [4, this.upShoppingCart({
                delShoppingCart: o
              })];
            case 1:
              return e.sent() && this.setData({
                buyList: [],
                banList: [],
                cartList: [],
                open: !1
              }), [4, this.updateCart()];
            case 2:
              return e.sent(), [3, 4];
            case 3:
              return a = e.sent(), console.error("deleteAllCartItem", a), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    deleteCartItem: function(i, r) {
      var n, o, a, s, u;
      return t(this, void 0, void 0, (function() {
        var t, d, c, p, l, h, g, f;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return e.trys.push([0, 6, , 7]), t = "buy" === r ? this.data.buyList : this.data.banList, "buy" === r && t[i].locked ? [2] : (d = t.splice(i, 1)[0], "buy" === r ? this.setData({
                buyList: t
              }) : this.setData({
                banList: t
              }), this.calcHeihgt(), this.setData({
                open: !!(this.data.productId || this.data.buyList.length || this.data.banList.length) && this.data.shoppingCartNum > 0
              }), c = d.productId, p = d.skuId, l = d.cnt, h = {
                shoppingCartKey: this.data.shoppingCartKey,
                shoppingCartInfo: {
                  productInfo: [{
                    productId: Number(c),
                    skuId: Number(p),
                    productCnt: l
                  }]
                }
              }, (null === (n = d.limitedDiscountProductInfo) || void 0 === n ? void 0 : n.isLimitedDiscountProduct) && (null === (a = null === (o = d.limitedDiscountProductInfo) || void 0 === o ? void 0 : o.limitedDiscountProductView) || void 0 === a ? void 0 : a.isDuringValidTime) && (g = null === (u = null === (s = d.limitedDiscountProductInfo) || void 0 === s ? void 0 : s.limitedDiscountProductView) || void 0 === u ? void 0 : u.task.taskId, h.shoppingCartInfo.productInfo[0].limitedDiscountTaskId = g), [4, this.upShoppingCart({
                delShoppingCart: h
              })]);
            case 1:
              return e.sent() ? ("buy" === r ? this.setData({
                buyList: t
              }) : this.setData({
                banList: t
              }), this.setData({
                open: !!(this.data.productId || this.data.buyList.length || this.data.banList.length) && this.data.shoppingCartNum > 0
              }), [4, this.updateCart()]) : [3, 3];
            case 2:
              return e.sent(), this.setData({
                genOrderLoading: !1,
                "reportQuery.result": 1,
                "reportQuery.widgetId": "delete",
                "reportQuery.productId": c,
                "reportQuery.skuId": p
              }), [3, 5];
            case 3:
              return [4, this.updateCart()];
            case 4:
              e.sent(), wx.showToast({
                title: "操作失败",
                icon: "none",
                duration: 2e3
              }), e.label = 5;
            case 5:
              return [3, 7];
            case 6:
              return f = e.sent(), console.error("deleteCartItem", f), [3, 7];
            case 7:
              return [2]
          }
        }))
      }))
    },
    productCntChange: function(i, r, n) {
      var o, a, s, u, d;
      return t(this, void 0, void 0, (function() {
        var t, c, p, l, h, g, f, C, v;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return (t = this.data.buyList[i]).locked ? [2] : (this.setData(((f = {})["buyList[" + i + "].locked"] = !0, f)), c = t.productId, p = t.skuId, l = {
                shoppingCartKey: this.data.shoppingCartKey,
                shoppingCartInfo: {
                  productInfo: [{
                    productId: Number(c),
                    skuId: Number(p),
                    productCnt: Math.abs(r - n)
                  }]
                }
              }, console.log(">>>>>>>>>>>>..", t), (null === (o = t.limitedDiscountProductInfo) || void 0 === o ? void 0 : o.isLimitedDiscountProduct) && (null === (s = null === (a = t.limitedDiscountProductInfo) || void 0 === a ? void 0 : a.limitedDiscountProductView) || void 0 === s ? void 0 : s.isDuringValidTime) && (h = null === (d = null === (u = t.limitedDiscountProductInfo) || void 0 === u ? void 0 : u.limitedDiscountProductView) || void 0 === d ? void 0 : d.task.taskId, l.shoppingCartInfo.productInfo[0].limitedDiscountTaskId = h), g = r > n ? {
                addShoppingCart: l
              } : {
                delShoppingCart: l
              }, [4, this.upShoppingCart(g)]);
            case 1:
              return e.sent() ? [4, this.updateCart()] : (this.setData(((C = {})["buyList[" + i + "].locked"] = !1, C)), this.updateCart(), [2]);
            case 2:
              return e.sent(), this.setData(((v = {})["buyList[" + i + "].locked"] = !1, v)), [2]
          }
        }))
      }))
    },
    onTapCanNotBuyBtn: function() {
      this.data.buyList.length >= i.MAX_SKU_NUM ? wx.showToast({
        title: "最多选择" + i.MAX_SKU_NUM + "个商品",
        icon: "none",
        duration: 2e3
      }) : wx.showToast({
        title: "请选择要购买的商品",
        icon: "none",
        duration: 2e3
      })
    },
    onTapNavigator: function() {
      if (!this.data.submitingOrder) {
        this.setData({
          submitingOrder: !0
        });
        var t = "",
          e = "",
          i = "",
          r = this.data.buyList.map((function(r) {
            var n, o = Number(r.productId),
              a = Number(r.skuId);
            return t += ";" + o, e += ";" + a, i += ";" + (r.saleParamText ? "plural" : "single"), {
              productCnt: r.cnt > r.stockNum ? r.stockNum : r.cnt,
              skuId: a,
              productId: o,
              salePrice: r.salePrice,
              limitedDiscount: null === (n = r.limitedDiscountProductInfo.limitedDiscountProductVM) || void 0 === n ? void 0 : n.getReportInfo()
            }
          }));
        this.setNavigateData({
          productInfos: r,
          fromShoppingCart: !0,
          reportQuery: {}
        }), this.setData({
          submitingOrder: !1
        }), u({
          widgetId: "buy",
          result: 1,
          productId: t.substring(1),
          skuId: e.substring(1),
          skuNum: i,
          tempType: 1
        })
      }
    },
    _resetChargeDetail: function() {
      this.setData({
        chargeDetail: {
          productPrice: "0",
          typeCoupon: "0",
          shopCoupon: "0",
          rawProductPrice: "0"
        },
        addOnInfo: null
      })
    }
  }
});