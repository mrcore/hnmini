require("../../@babel/runtime/helpers/Arrayincludes");
var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, r = 1, n = arguments.length; r < n; r++)
        for (var a in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, a) && (t[a] = e[a]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, r, n) {
    return new(r || (r = Promise))((function(a, i) {
      function o(t) {
        try {
          d(n.next(t))
        } catch (t) {
          i(t)
        }
      }

      function s(t) {
        try {
          d(n.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function d(t) {
        var e;
        t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(o, s)
      }
      d((n = n.apply(t, e || [])).next())
    }))
  },
  r = function(t, e) {
    var r, n, a, i, o = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function s(i) {
      return function(s) {
        return function(i) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (r = 1, n && (a = 2 & i[0] ? n.return : i[0] ? n.throw || ((a = n.return) && a.call(n), 0) : n.next) && !(a = a.call(n, i[1])).done) return a;
            switch (n = 0, a && (i = [2 & i[0], a.value]), i[0]) {
              case 0:
              case 1:
                a = i;
                break;
              case 4:
                return o.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                o.label++, n = i[1], i = [0];
                continue;
              case 7:
                i = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(a = o.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  o = 0;
                  continue
                }
                if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
                  o.label = i[1];
                  break
                }
                if (6 === i[0] && o.label < a[1]) {
                  o.label = a[1], a = i;
                  break
                }
                if (a && o.label < a[2]) {
                  o.label = a[2], o.ops.push(i);
                  break
                }
                a[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            i = e.call(t, o)
          } catch (t) {
            i = [6, t], n = 0
          } finally {
            r = a = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../libs/cgi"),
  a = require("../../viewModels/shoppingCartVM"),
  i = require("../../viewModels/coupon/couponBaseVM"),
  o = require("../../behaviors/commonBehavior"),
  s = require("../../behaviors/navigateData"),
  d = require("../../libs/authorize"),
  c = require("../../libs/eventCenter"),
  u = require("../../libs/reporter"),
  l = require("../../libs/actionReport/commonReport"),
  h = require("../../libs/wxReport/index"),
  p = require("../../libs/wxReport/product/index"),
  g = require("../../libs/wxReport/constant"),
  f = require("../../libs/mpClose"),
  C = l.default.getLogidReporter(20718),
  I = l.default.getLogidReporter(20874),
  v = l.default.getLogidReporter(23165),
  S = l.default.getLogidReporter(23278),
  L = new a.default,
  D = new i.default;
Component({
  options: {
    styleIsolation: "page-apply-shared",
    multipleSlots: !0
  },
  properties: {
    showNav: {
      type: Boolean,
      value: !0
    }
  },
  behaviors: [o.default, s.default],
  observers: {
    cartList: function() {
      this.setData({
        toggleClass: !this.data.toggleClass
      })
    }
  },
  data: {
    navbar: {
      title: "购物袋"
    },
    navBgColor: "var(--weui-BG-0)",
    isLoading: !1,
    genOrderLoading: !1,
    showNavbar: !1,
    cartList: [],
    selectableCnt: 0,
    selectedCartList: [],
    chargeDetail: {
      productPrice: "0",
      typeCoupon: "0",
      shopCoupon: "0",
      rawProductPrice: "0",
      totalCnt: 0
    },
    selectAll: !1,
    isManage: !1,
    tips: {
      show: !1,
      content: ""
    },
    chargeDetailDialogOpen: !1,
    slideButtons: [{
      type: "warn",
      text: "普通",
      extClass: "slide-btn_delete shoppingCart--slide-btn_delete",
      src: ""
    }],
    currCartItemIdx: null,
    selectedSku: {},
    skuDialog: {
      open: !1,
      buyCount: null,
      buyLimit: null,
      btnSkuDisabled: !0,
      productSkus: null,
      defaultImg: null,
      selectedSku: null,
      disableCnt: !1,
      autoSelectSku: !0
    },
    auth: !1,
    authDialogOpen: !1,
    initError: !1,
    submitingOrer: !1,
    upShoppingCartLoading: !1,
    toggleClass: !1,
    reportQuery: {
      widgetId: "",
      result: 1,
      actionScene: "",
      productId: "",
      skuId: ""
    },
    _pageName: "shoppingCart",
    isAndroid: 2 === l.default.systemInfo.platform,
    showMask: -1,
    couponCartsInfo: [],
    isFromCouponCart: !1,
    extraInfo: {
      pageName: "shoppingCart",
      source: 1
    }
  },
  lifetimes: {
    attached: function() {
      return e(this, void 0, void 0, (function() {
        var t;
        return r(this, (function(e) {
          switch (e.label) {
            case 0:
              return this.checkAuth(), this.loadShoppingCart(this.data.shoppingCartKey, !0, !0), this._resetSelectedCartList(), [4, d.default.checkHasAuth()];
            case 1:
              return t = e.sent(), this.setData({
                auth: t
              }), S({
                action: 0,
                widgetId: "shoppingCartPage"
              }), [2]
          }
        }))
      }))
    },
    detached: function() {
      L.clearLimitedDiscountInfo()
    }
  },
  pageLifetimes: {
    show: function() {
      this.loadShoppingCart(this.data.shoppingCartKey, !0, !0), this._resetSelectedCartList()
    },
    hide: function() {
      L.clearLimitedDiscountInfo()
    }
  },
  methods: {
    checkAuth: function() {
      return e(this, void 0, void 0, (function() {
        return r(this, (function(t) {
          return f.checkMpClose(f.pageMap.shoppingCart), [2]
        }))
      }))
    },
    onLoad: function(t) {
      this.getCartProductFromCouponLuodi(t)
    },
    getCartProductFromCouponLuodi: function(t) {
      if (t.couponCarts) {
        var e = decodeURIComponent(t.couponCarts),
          r = JSON.parse(e);
        this.setData({
          couponCartsInfo: r,
          isFromCouponCart: !0
        })
      }
    },
    pickupSelectedProducts: function() {
      if (this.data.isFromCouponCart) {
        var t = this.data.couponCartsInfo.map((function(t) {
            return t.skuId
          })),
          e = [];
        this.data.cartList.forEach((function(r, n) {
          t.indexOf(r.skuId) > -1 && e.push(String(n))
        })), this._handleSelectProductChange(e)
      }
    },
    loadShoppingCart: function(t, i, o) {
      return void 0 === i && (i = !0), void 0 === o && (o = !1), e(this, void 0, void 0, (function() {
        var e, s, d, c, l = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.shoppingCartLocked) return [2];
              this.setData({
                isLoading: i,
                shoppingCartLocked: !0
              }), r.label = 1;
            case 1:
              return r.trys.push([1, 4, , 5]), [4, n.default.getShoppingCart({
                shoppingCartKey: t
              })];
            case 2:
              if (e = r.sent(), ![0, 100002].includes(e.errcode)) throw u.reporter.addReport({
                event_name: "getShoppingCartError",
                key: "errcode",
                err_code: e.errcode,
                detail: {
                  data: {
                    errcode: e.errcode
                  }
                }
              }), u.reporter.send(), new Error(e.errmsg);
              return e.shoppingCart && e.shoppingCart.shoppingCartInfo && e.shoppingCart.shoppingCartInfo.productInfo ? (L.updateCartList({
                shoppingCart: e.shoppingCart,
                oldShoppingCart: this.data.cartList
              }), s = L.view.cartList.filter((function(t) {
                return !t.disabled
              })).length, this.setData({
                isLoading: !1,
                cartList: L.view.cartList,
                selectableCnt: s,
                initError: !1
              }, (function() {
                if (o) {
                  l.onTapSelectAll(!1);
                  var t = setTimeout((function() {
                    clearTimeout(t), l.data.cartList.forEach((function(t, e) {
                      l._reportAction({
                        widgetId: "productCard",
                        action: 0,
                        cartIdx: e
                      })
                    }))
                  }), 2e3)
                }
              })), [4, a.default.getShoppingCartAvailableItemTotal({
                shoppingCart: e.shoppingCart
              })]) : (this.setData({
                isLoading: !1,
                cartList: [],
                initError: !1
              }), this.triggerEvent("updateShoppingCartCount", {
                total: 0
              }), [2]);
            case 3:
              return d = r.sent(), this.triggerEvent("updateShoppingCartCount", {
                total: d
              }), this._startLimitedDiscountProductTimer(), this.pickupSelectedProducts(), [3, 5];
            case 4:
              return c = r.sent(), console.error(c), wx.showToast({
                title: "加载失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                isLoading: !1,
                cartList: [],
                initError: !0
              }), [3, 5];
            case 5:
              return this.setData({
                shoppingCartLocked: !1
              }), [2]
          }
        }))
      }))
    },
    upShoppingCart: function(t) {
      return e(this, void 0, void 0, (function() {
        var e, a;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), t.addShoppingCart && L.limitedDiscountInfo.hasLimitedDiscountProduct && L.addQueryForLimitedDiscountProduct(t.addShoppingCart), [4, n.default.upShoppingCart(t)];
            case 1:
              if (e = r.sent(), this._reportPurchase(t), 0 !== e.errcode && 1e5 !== e.errcode && 108001 !== e.errcode) throw u.reporter.addReport({
                event_name: "upShoppingCartError",
                key: "errcode",
                err_code: e.errcode,
                detail: {
                  query: t,
                  errcode: e.errcode
                }
              }), u.reporter.send(), wx.showToast({
                title: "操作失败",
                icon: "none",
                duration: 2e3
              }), new Error(e.errmsg);
              return 1e5 === e.errcode ? (wx.showToast({
                title: "暂无购买权限",
                icon: "none",
                duration: 2e3
              }), this.setData({
                "skuDialog.open": !1
              }), [2, !1]) : (108001 === e.errcode && wx.showToast({
                title: "库存不足，添加失败",
                icon: "none",
                duration: 2e3
              }), [2, !0]);
            case 2:
              return a = r.sent(), console.error(a), this.setData({
                "skuDialog.open": !1
              }), [2, !1];
            case 3:
              return [2]
          }
        }))
      }))
    },
    genOrder: function() {
      return e(this, void 0, void 0, (function() {
        var t, e, i, o, s, d, c, l, h, p, g;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (!this.data.selectedCartList.length) return this._resetChargeDetail(), [2];
              t = this.data.selectedCartList.map((function(t) {
                return {
                  productCnt: t.cnt,
                  skuId: t.skuId,
                  productId: t.productId
                }
              })), r.label = 1;
            case 1:
              return r.trys.push([1, 7, , 8]), [4, n.default.genOrder({
                productInfos: t,
                couponMode: 2,
                isShoppingCart: !0
              })];
            case 2:
              if (e = r.sent(), i = [0, 1e5, 108002, 108041, 108001], o = {
                  1e5: "暂无购买权限",
                  108002: "商品状态异常，暂无法购买",
                  108001: "商品库存不足",
                  108041: "最多选择" + a.MAX_SKU_NUM + "个商品"
                }, i.includes(e.errcode)) return [3, 3];
              throw u.reporter.addReport({
                event_name: "genOrderError",
                key: "errcode",
                err_code: e.errcode,
                detail: {
                  productInfos: t,
                  errcode: e.errcode
                }
              }), u.reporter.send(), new Error(e.errmsg);
            case 3:
              return 0 !== e.errcode ? [3, 4] : (s = {
                priceInfo: e.rightOrder.orderInfo.priceInfo,
                productInfos: t
              }, d = {
                orderProductInfo: e.order.orderInfo.orderProductInfo
              }, L.updateChargeDetail(s), L.updateCouponTips(d), c = {
                chargeDetail: L.view.chargeDetail,
                cartList: L.view.cartList
              }, e.couponInfo && e.couponInfo.tipsCoupon ? (l = D.getAddOnOrderInfo(e.couponInfo.tipsCoupon), h = l[0], p = l[1], h || (c.addOnInfo = p, c.coupon = e.couponInfo.useCoupon)) : c.addOnInfo = null, this.setData(c), c.addOnInfo && C(this._getAddOnOrderReportQuery(2)), [3, 6]);
            case 4:
              return wx.showToast({
                title: o[e.errcode] || "加载失败",
                icon: "none",
                duration: 2e3
              }), this._resetSelectedCartList(), this._resetChargeDetail(), [4, this.loadShoppingCart(this.data.shoppingCartKey, !1)];
            case 5:
              r.sent(), r.label = 6;
            case 6:
              return [3, 8];
            case 7:
              return g = r.sent(), this._resetSelectedCartList(), this._resetChargeDetail(), wx.showToast({
                title: "加载失败",
                icon: "none",
                duration: 2e3
              }), console.error(g), [3, 8];
            case 8:
              return [2]
          }
        }))
      }))
    },
    loadProduct: function(t, a) {
      return void 0 === a && (a = !1), e(this, void 0, void 0, (function() {
        var e, i;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), [4, n.default.getProduct({
                productKey: {
                  productId: t
                }
              })];
            case 1:
              if (0 !== (e = r.sent()).errcode) throw u.reporter.addReport({
                event_name: "getProductError",
                key: "errcode",
                err_code: e.errcode,
                detail: {
                  productId: t,
                  errcode: e.errcode
                }
              }), u.reporter.send(), new Error(e.errmsg);
              return [2, e.product];
            case 2:
              return i = r.sent(), console.error(i), a || wx.showToast({
                title: "加载失败",
                icon: "none",
                duration: 2e3
              }), [2, null];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onSelectProductChange: function(t) {
      var e, r = t.detail.value,
        n = this.data.selectableCnt;
      if (r.length > a.MAX_SKU_NUM) return this.setData(((e = {})["cartList[" + r[a.MAX_SKU_NUM - 1] + "].checked"] = !1, e)), void wx.showToast({
        title: "最多选择" + a.MAX_SKU_NUM + "个商品",
        icon: "none",
        duration: 2e3
      });
      var i = this.data.cartList.filter((function(t) {
        return t.checked
      })).length;
      r.length > i && this._reportAction({
        widgetId: "select",
        action: 1,
        cartIdx: r[r.length - 1]
      });
      var o = n && r.length === n;
      this.setData({
        selectAll: o
      }), this._handleSelectProductChange(r)
    },
    onSlideButtonTap: function(t) {
      var e = t.detail.index,
        r = t.target.dataset.index;
      0 === e && this.deleteCartItem(r)
    },
    onLongPressCartItem: function(t) {
      var e;
      if (this.data.isAndroid) {
        var r = t.currentTarget.dataset.index;
        this.setData(((e = {})["cartList[" + r + "].showDelete"] = !0, e.showMask = r, e))
      }
    },
    onTapDeleteCartItem: function(t) {
      var e = t.target.dataset.index;
      this.setData({
        showMask: -1
      }), this.deleteCartItem(e)
    },
    onTapMask: function() {
      var t, e = this.data.showMask;
      this.setData(((t = {})["cartList[" + e + "].showDelete"] = !1, t.showMask = -1, t))
    },
    onTapNavigator: function() {
      this.setData({
        submitingOrer: !0
      });
      var t = "",
        e = "",
        r = this.data.selectedCartList.map((function(r) {
          var n, a = r.productId,
            i = r.skuId;
          return t += ";" + a, e += ";" + i, {
            productCnt: r.cnt,
            skuId: i,
            productId: a,
            salePrice: r.salePrice,
            limitedDiscount: null === (n = r.limitedDiscountProductInfo.limitedDiscountProductVM) || void 0 === n ? void 0 : n.getReportInfo()
          }
        }));
      this.setNavigateData({
        productInfos: r,
        fromShoppingCart: !0,
        reportQuery: {},
        expressProductInfos: this.data.selectedCartList.map((function(t) {
          var e;
          return {
            templateId: null === (e = t.expressInfo) || void 0 === e ? void 0 : e.templateId,
            productId: t.productId
          }
        }))
      }), this.setData({
        submitingOrer: !1
      }), I({
        widgetId: "buy",
        result: 1,
        productId: t.substring(1),
        skuId: e.substring(1),
        productSource: 1
      })
    },
    onTapChargeWithoutSelected: function() {
      return e(this, void 0, void 0, (function() {
        return r(this, (function(t) {
          return this.data.selectedCartList.length ? this.data.auth || this.setData({
            authDialogOpen: !0
          }) : wx.showToast({
            title: "请选择结算商品",
            icon: "none",
            duration: 2e3
          }), [2]
        }))
      }))
    },
    setAuthSuccess: function() {
      this.setData({
        auth: !0
      })
    },
    onTapSelectAll: function(t) {
      void 0 === t && (t = !0);
      var e = !this.data.selectAll,
        r = this.data.selectableCnt;
      if (e && r) {
        var n = Object.keys(this.data.cartList);
        this._handleSelectProductChange(n), this.setData({
          selectAll: !this.data.selectAll && r
        })
      } else this._resetChargeDetail(), this._resetSelectedCartList();
      t && S({
        widgetId: "selectAll",
        action: 1
      })
    },
    onTapShowChargeDetail: function() {
      this.setData({
        chargeDetailDialogOpen: !0
      }), S({
        widgetId: "chargeDetail",
        action: 1
      })
    },
    onTapOpenSkuDialog: function(t) {
      var e = t.currentTarget.dataset.index,
        r = this.data.cartList[e];
      r.isOffShelf || (this.setData({
        currCartItemIdx: e
      }), this._handlOpenSkuDialog(r))
    },
    onSkuDialogClose: function() {},
    onSelectSkuChange: function(t) {
      for (var e = t.detail.selectedSku, r = !1, n = 0; n < e.length && e[n].value; n++) n === e.length - 1 && (r = !0);
      r ? this.setData({
        "skuDialog.btnSkuDisabled": !1
      }) : this.setData({
        "skuDialog.btnSkuDisabled": !0
      })
    },
    onSelectAllSku: function(e) {
      var r = e.detail.sku;
      this.setData({
        selectedSku: t({
          cnt: this.data.selectedSku.cnt
        }, r[r.length - 1])
      })
    },
    onBuyCntChange: function(t) {
      this.setData({
        "selectedSku.cnt": t.detail.count
      })
    },
    onBuyCntUnvalidate: function(t) {
      "EXCEED_LIMIT" === t.detail.type && (this.setData({
        "skuDialog.buyCount": t.detail.limit
      }), wx.showToast({
        title: "库存不足, 剩余" + t.detail.limit + "件",
        icon: "none",
        duration: 2e3
      }))
    },
    onProductCntChange: function(t) {
      var e = t.target.dataset.index,
        r = this.data.cartList[e].cnt,
        n = t.detail.count;
      n !== r && (console.log("onProductCntChange", n, r), this.productCntChange(e, n, r))
    },
    onProductCntUnvalidate: function(t) {
      var e, r, n = this,
        a = t.target.dataset.index,
        i = t.detail,
        o = i.type,
        s = i.limit,
        d = this.data.cartList[a];
      if (console.log("onProductCntUnvalidate", d, o, s), d.hideCntUnvalidate) this.setData(((e = {})["cartList[" + a + "].hideCntUnvalidate"] = !1, e));
      else if ("LOWER_ZERO" !== o) {
        var c = d.cnt;
        "EXCEED_LIMIT" === o && (c !== s && this.setData(((r = {})["cartList[" + a + "].cnt"] = s, r["cartList[" + a + "].updateCountCtrlCachedValue"] = !1, r), (function() {
          n.productCntChange(a, s, c)
        })), wx.showToast({
          title: "库存不足, 剩余" + s + "件",
          icon: "none",
          duration: 2e3
        })), "SPU_LIMIT" === o && wx.showToast({
          title: "限购" + d.effectiveStockNum + "件, 已达购买上限",
          icon: "none",
          duration: 2e3
        })
      } else wx.showToast({
        title: "商品数量不能再减少了",
        icon: "none",
        duration: 2e3
      })
    },
    onTapChangeSku: function() {
      this.data.upShoppingCartLoading || (this.setData({
        upShoppingCartLoading: !0
      }), this._handleChangeSku())
    },
    productCntChange: function(t, n, a) {
      return e(this, void 0, void 0, (function() {
        var e, i, o, s, d, c, u, l;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return (e = this.data.cartList[t]).locked ? [2] : (this.setData(((c = {})["cartList[" + t + "].locked"] = !0, c)), i = e.productId, o = e.skuId, s = {
                shoppingCartKey: this.data.shoppingCartKey,
                shoppingCartInfo: {
                  productInfo: [{
                    productId: i,
                    skuId: o,
                    productCnt: Math.abs(n - a)
                  }]
                }
              }, d = n > a ? {
                addShoppingCart: s
              } : {
                delShoppingCart: s
              }, this.setData({
                genOrderLoading: this._genOrderLoading()
              }), [4, this.upShoppingCart(d)]);
            case 1:
              return r.sent() ? [4, this.loadShoppingCart(this.data.shoppingCartKey, !1)] : (this.setData(((u = {})["cartList[" + t + "].locked"] = !1, u)), this.loadShoppingCart(this.data.shoppingCartKey, !1), [2]);
            case 2:
              return r.sent(), this.setData(((l = {})["cartList[" + t + "].locked"] = !1, l)), [4, this._setSelectedCartList()];
            case 3:
              return r.sent(), this.setData({
                genOrderLoading: !1
              }), [2]
          }
        }))
      }))
    },
    deleteCartItem: function(t) {
      return e(this, void 0, void 0, (function() {
        var e, n, a, i, o, s;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return e = this.data.cartList, n = e.splice(t, 1)[0], this.setData({
                genOrderLoading: this._genOrderLoading(),
                cartList: e
              }), a = n.productId, i = n.skuId, o = n.cnt, s = {
                shoppingCartKey: this.data.shoppingCartKey,
                shoppingCartInfo: {
                  productInfo: [{
                    productId: a,
                    skuId: i,
                    productCnt: o
                  }]
                }
              }, [4, this.upShoppingCart({
                delShoppingCart: s
              })];
            case 1:
              return r.sent(), [4, this.loadShoppingCart(this.data.shoppingCartKey, !1)];
            case 2:
              return r.sent(), [4, this._setSelectedCartList()];
            case 3:
              return r.sent(), this.setData({
                genOrderLoading: !1
              }), [2]
          }
        }))
      }))
    },
    _handlOpenSkuDialog: function(t) {
      return e(this, void 0, void 0, (function() {
        var e, n, a, i, o, s;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return this.setData(((i = {})["cartList[" + this.data.currCartItemIdx + "].loading"] = !0, i)), [4, this.loadProduct(t.productId)];
            case 1:
              return (e = r.sent()) || this.setData(((o = {})["cartList[" + this.data.currCartItemIdx + "].loading"] = !1, o)), n = t.saleParam ? t.rawSaleParam.map((function(t) {
                return {
                  key: t.categorys[0].name,
                  val: t.categorys[t.categorys.length - 1].name
                }
              })) : null, a = {
                open: !0,
                buyCount: t.autoSelectSku && t.stockNum >= t.cnt ? t.cnt : 1,
                buyLimit: null,
                btnSkuDisabled: !0,
                productSkus: e.productSkus,
                defaultImg: e.info.headImg,
                selectedSku: n,
                autoSelectSku: t.autoSelectSku
              }, this.setData(((s = {
                skuDialog: a,
                "selectedSku.cnt": t.cnt
              })["cartList[" + this.data.currCartItemIdx + "].loading"] = !1, s)), v({
                productId: t.productId,
                action: 1,
                source: 1,
                productSource: 1,
                pageName: "shoppingCart"
              }), [2]
          }
        }))
      }))
    },
    _handleChangeSku: function() {
      return e(this, void 0, void 0, (function() {
        var t, e, n, a, i, o, s, d, c, u, l, h, p;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return this.setData(((h = {})["cartList[" + this.data.currCartItemIdx + "].loading"] = !0, h.upShoppingCartLoading = !0, h)), t = this.data.cartList[this.data.currCartItemIdx], e = t.productId, n = t.skuId, a = t.cnt, i = this.data.selectedSku, o = i.skuKey, s = i.cnt, c = {
                shoppingCartKey: d = {},
                shoppingCartInfo: {
                  productInfo: [{
                    productId: e,
                    skuId: o.skuId,
                    productCnt: s
                  }]
                }
              }, u = {
                shoppingCartKey: d,
                shoppingCartInfo: {
                  productInfo: [{
                    productId: e,
                    skuId: n,
                    productCnt: a
                  }]
                }
              }, [4, this.upShoppingCart({
                addShoppingCart: c,
                delShoppingCart: u
              })];
            case 1:
              return l = r.sent(), this.setData(((p = {})["cartList[" + this.data.currCartItemIdx + "].loading"] = !1, p)), l ? (this.setData({
                "skuDialog.open": !1,
                genOrderLoading: this._genOrderLoading()
              }), [4, this.loadShoppingCart(this.data.shoppingCartKey, !1)]) : (this.setData({
                upShoppingCartLoading: !1
              }), [2]);
            case 2:
              return r.sent(), [4, this._setSelectedCartList()];
            case 3:
              return r.sent(), this.setData({
                genOrderLoading: !1,
                upShoppingCartLoading: !1
              }), [2]
          }
        }))
      }))
    },
    _handleSelectProductChange: function(t) {
      return e(this, void 0, void 0, (function() {
        var e, n;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return e = this.data.cartList, n = [], e.forEach((function(e, r) {
                -1 === t.indexOf(r + "") || e.disabled ? (e.checked = !1, e.estimatePriceText = "", e.estimatePrice = 0) : (e.checked = !0, n.push(e))
              })), this.setData({
                cartList: e,
                selectedCartList: n
              }), this.setData({
                genOrderLoading: this._genOrderLoading()
              }), [4, this.genOrder()];
            case 1:
              return r.sent(), this.setData({
                genOrderLoading: !1
              }), [2]
          }
        }))
      }))
    },
    _resetChargeDetail: function() {
      this.setData({
        chargeDetail: {
          productPrice: "0",
          typeCoupon: "0",
          shopCoupon: "0",
          rawProductPrice: "0",
          totalCnt: 0
        },
        addOnInfo: null
      })
    },
    _resetSelectedCartList: function() {
      var t = this.data.cartList;
      t.forEach((function(t) {
        t.checked = !1, t.estimatePriceText = ""
      })), this.setData({
        selectedCartList: [],
        cartList: t,
        selectAll: !1
      })
    },
    _setSelectedCartList: function() {
      return e(this, void 0, void 0, (function() {
        var t, e, n, a, i, o;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return t = this.data, e = t.selectedCartList, n = t.cartList, a = t.selectableCnt, n.length ? (i = {}, e.forEach((function(t) {
                var e = t.productId,
                  r = t.skuId;
                i[e] ? i[e].push(String(r)) : i[e] = [String(r)]
              })), o = [], n.forEach((function(t) {
                var e = t.productId,
                  r = t.skuId,
                  n = t.stockNum,
                  a = t.cnt;
                t.hideCntUnvalidate = n < a, i[e] && i[e].indexOf(String(r)) > -1 ? (t.checked = !0, o.push(t)) : t.checked = !1
              })), this.setData({
                cartList: n,
                selectedCartList: o,
                selectAll: a && o.length === a
              }), [4, this.genOrder()]) : [2];
            case 1:
              return r.sent(), [2]
          }
        }))
      }))
    },
    _genOrderLoading: function() {
      return this.data.selectedCartList.length > 0
    },
    onCloseAuthDialog: function() {},
    onTapAddOnOrder: function() {
      var t = this;
      c.default.listen("addOnOrder", (function(n) {
        return e(t, void 0, void 0, (function() {
          var t;
          return r(this, (function(e) {
            switch (e.label) {
              case 0:
                return console.log("from add on Order", n), [4, this.loadShoppingCart(this.data.shoppingCartKey, !1)];
              case 1:
                return e.sent(), t = n.addedShoppingCart, this.setData({
                  selectedCartList: n.selectedCartList.concat(t)
                }), this._setSelectedCartList(), c.default.remove("addOnOrder"), [2]
            }
          }))
        }))
      }));
      var n = this.data,
        a = n.addOnInfo,
        i = n.selectedCartList,
        o = n.coupon;
      this.setNavigateData({
        addOnInfo: a,
        selectedCartList: i,
        coupon: o
      }), C(this._getAddOnOrderReportQuery(1))
    },
    onCntClick: function(t) {
      var e = t.detail.type,
        r = t.target.dataset.index;
      this._reportAction({
        widgetId: e,
        cartIdx: r,
        action: 1
      })
    },
    onShowCartItemActionSheet: function(t) {
      var e = this,
        r = t.currentTarget.dataset.index;
      wx.showActionSheet({
        itemList: ["删除该商品"],
        itemColor: "#fa5151",
        success: function(n) {
          console.log(n.tapIndex, t, r), 0 === n.tapIndex && e.deleteCartItem(r)
        },
        fail: function(t) {
          console.log(t.errMsg)
        }
      })
    },
    _getAddOnOrderReportQuery: function(t) {
      var e, r, n, a = this.data.coupon;
      return {
        couponId: null === (e = null == a ? void 0 : a.couponKey) || void 0 === e ? void 0 : e.couponId,
        userCouponId: null === (n = null === (r = null == a ? void 0 : a.couponInfo) || void 0 === r ? void 0 : r.userExpiredInfo) || void 0 === n ? void 0 : n.userCouponId,
        actionType: t
      }
    },
    _clearLimitedDiscountProductTimer: function() {
      L.clearLimitedDiscountInfo()
    },
    _startLimitedDiscountProductTimer: function() {
      var t = this;
      L.limitedDiscountInfo.hasLimitedDiscountProduct && L.startLimitedDiscountTimer((function(n, a) {
        return e(t, void 0, void 0, (function() {
          var t = this;
          return r(this, (function(e) {
            switch (e.label) {
              case 0:
                return console.log("[needToReload ShoppingCart]", n), n ? [4, this.loadShoppingCart(this.data.shoppingCartKey, !1)] : [3, 3];
              case 1:
                return e.sent(), [4, this._setSelectedCartList()];
              case 2:
                return e.sent(), [3, 4];
              case 3:
                a.forEach((function(e) {
                  var r, n, a;
                  t.setData(((r = {})["cartList[" + e + "].limitedDiscountProductInfo.limitedDiscountProductView.limitedDiscountTaskView.countDownText"] = null === (a = null === (n = L.view.cartList[Number(e)].limitedDiscountProductInfo.limitedDiscountProductView) || void 0 === n ? void 0 : n.limitedDiscountTaskView) || void 0 === a ? void 0 : a.countDownText, r))
                })), e.label = 4;
              case 4:
                return [2]
            }
          }))
        }))
      }))
    },
    _reportPurchase: function(n) {
      return e(this, void 0, void 0, (function() {
        var e, a, i, o, s;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return e = n.addShoppingCart || n.delShoppingCart, a = e.shoppingCartInfo.productInfo[0].productId, [4, this.loadProduct(a, !0)];
            case 1:
              return (i = r.sent()) ? (n.addShoppingCart && (o = n.addShoppingCart.shoppingCartInfo.productInfo[0], s = o.skuId, i && h.default(g.default.EVENT_NAME.WXDARA_PURCHASE_GOODS, t(t({}, p.default.getBaseProductInfo(i, {
                skuId: s
              })), {
                action_type: 0,
                action_num: o.productCnt,
                is_goods_page: 0
              }))), n.delShoppingCart && (o = n.delShoppingCart.shoppingCartInfo.productInfo[0], s = o.skuId, i && h.default(g.default.EVENT_NAME.WXDARA_PURCHASE_GOODS, t(t({}, p.default.getBaseProductInfo(i, {
                skuId: s
              })), {
                action_type: 1,
                action_num: o.productCnt,
                is_goods_page: 0
              }))), [2]) : [2]
          }
        }))
      }))
    },
    _reportAction: function(t) {
      var e = t.widgetId,
        r = t.cartIdx,
        n = t.action,
        a = this.data.cartList[r],
        i = L.getProductInfoStr(a);
      S({
        widgetId: e,
        action: n,
        productInfo: i
      })
    }
  }
});