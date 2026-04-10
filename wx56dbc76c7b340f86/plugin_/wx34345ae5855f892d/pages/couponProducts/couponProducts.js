require("../../@babel/runtime/helpers/Arrayincludes");
var t = function(t, e, r, o) {
    return new(r || (r = Promise))((function(n, a) {
      function i(t) {
        try {
          u(o.next(t))
        } catch (t) {
          a(t)
        }
      }

      function s(t) {
        try {
          u(o.throw(t))
        } catch (t) {
          a(t)
        }
      }

      function u(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(i, s)
      }
      u((o = o.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var r, o, n, a, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function s(a) {
      return function(s) {
        return function(a) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, o && (n = 2 & a[0] ? o.return : a[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, a[1])).done) return n;
            switch (o = 0, n && (a = [2 & a[0], n.value]), a[0]) {
              case 0:
              case 1:
                n = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, o = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!n || a[1] > n[0] && a[1] < n[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < n[1]) {
                  i.label = n[1], n = a;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(a);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = e.call(t, i)
          } catch (t) {
            a = [6, t], o = 0
          } finally {
            r = n = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("dateformat"),
  o = require("../../libs/cgi"),
  n = require("../../viewModels/product/productListVM"),
  a = require("../../behaviors/commonBehavior"),
  i = require("../../libs/eventCenter"),
  s = require("../../libs/reporter"),
  u = require("../../viewModels/coupon/couponBaseVM"),
  c = require("../../viewModels/coupon/couponProductsShoppingCart"),
  d = require("../../libs/logger/index"),
  p = require("../../viewModels/shoppingCartVM"),
  l = require("../../libs/actionReport/commonReport"),
  h = require("../../libs/util"),
  f = l.default.getLogidReporter(24477),
  g = new n.default,
  C = new u.default,
  I = new p.default,
  v = new c.default;
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [a.default],
  data: {
    userCouponId: "0",
    couponData: {},
    showAllProduct: !1,
    initData: !1,
    navbar: {
      title: "选购商品"
    },
    navBgColor: "var(--weui-BG-0)",
    topBarExtClass: "relative",
    products: [],
    _pageName: "couponProducts",
    showNavBack: !0,
    shouldFilterCps: !0,
    couponId: "0",
    skuDialog: {
      open: !1,
      btnSkuDisabled: !0,
      productSkus: null,
      defaultImg: null,
      productId: "0",
      selectedSku: null
    },
    shoppingCart: {
      buyCount: 1,
      productId: null,
      selectedSku: {},
      salePrice: 0
    },
    selectedCartList: [],
    genOrderLoading: !1,
    selectedSkuList: [],
    cartList: [],
    chargeDetail: {
      productPrice: "0",
      typeCoupon: "0",
      shopCoupon: "0",
      rawProductPrice: "0"
    },
    word: "",
    selectableCnt: 0,
    localSelectedSkuMap: {},
    timer: null,
    nowUid: "",
    cisCondition: !1,
    cIsUseTime: !1,
    userCouponStartTime: ""
  },
  onLoad: function(r) {
    return t(this, void 0, void 0, (function() {
      var o, n = this;
      return e(this, (function(a) {
        switch (a.label) {
          case 0:
            return this.setShowNavBack(), this.setData({
              enterPage: !0
            }), o = this, wx.getSystemInfo({
              success: function(t) {
                var e = !!(t.system.toLowerCase().search("ios") + 1);
                o.setData({
                  ios: e,
                  statusBarHeight: t.statusBarHeight
                }), console.log(t.statusBarHeight)
              }
            }), r.couponId ? (this.data.couponId = r.couponId, this.setData({
              couponId: r.couponId
            }), [4, this.getCouponInfo(r.couponId)]) : [3, 3];
          case 1:
            return a.sent(), [4, this.getUserCouponStartTime()];
          case 2:
            return a.sent(), [3, 4];
          case 3:
            this.getOpenerEventChannel().on("init", (function(r) {
              return t(n, void 0, void 0, (function() {
                var t, o, n = this;
                return e(this, (function(e) {
                  switch (e.label) {
                    case 0:
                      return console.log("couponProducts: init", r), t = r.couponData, o = "shop" === t.useScope, [4, this.getUserCouponId(t.couponId)];
                    case 1:
                      return e.sent(), [4, this.getUserCouponStartTime()];
                    case 2:
                      return e.sent(), this.setData({
                        couponData: t,
                        showAllProduct: o,
                        initData: !0
                      }, (function() {
                        n.initPage()
                      })), [2]
                  }
                }))
              }))
            })), a.label = 4;
          case 4:
            return this.updateCountDownTime(), this.data.nowUid = h.uuid(), f({
              widgetId: "recommand_product",
              action: 3,
              pageSessionId: this.data.nowUid
            }), [2]
        }
      }))
    }))
  },
  onShow: function() {
    return t(this, void 0, void 0, (function() {
      var t;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return this.data.showAllProduct ? [3, 2] : (t = this._getDiscountProductIds(this.data.couponData), console.log("productIds", t), t.length ? [4, this.loadCouponProducts(t)] : [3, 2]);
          case 1:
            e.sent(), e.label = 2;
          case 2:
            return [4, this.loadShoppingCart(!this.data.showAllProduct)];
          case 3:
            return e.sent(), [4, this.genOrder()];
          case 4:
            return e.sent(), this.updateTips(), [2]
        }
      }))
    }))
  },
  getUserCouponStartTime: function() {
    var r;
    return t(this, void 0, void 0, (function() {
      var t;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return [4, o.default.getUserCouponById({
              userCouponId: this.data.userCouponId
            })];
          case 1:
            return t = e.sent(), this.setData({
              userCouponStartTime: null === (r = null == t ? void 0 : t.userCoupon) || void 0 === r ? void 0 : r.startTime
            }), [2]
        }
      }))
    }))
  },
  onPageScroll: function(t) {
    t.scrollTop < 100 ? "relative" !== this.data.topBarExtClass && this.setData({
      topBarExtClass: "relative"
    }) : "fixed" !== this.data.topBarExtClass && this.setData({
      topBarExtClass: "fixed"
    })
  },
  onReachBottom: function() {
    i.default.trigger("onReachBottom")
  },
  initPage: function() {
    return t(this, void 0, void 0, (function() {
      var t, r;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return t = this.data.couponData, this.data.showAllProduct ? [4, this.loadShoppingCart()] : [3, 3];
          case 1:
            return e.sent(), [4, this.genOrder()];
          case 2:
            return e.sent(), this.updateTips(), [3, 9];
          case 3:
            return r = this._getDiscountProductIds(t), console.log("productIds", r), r.length ? [4, this.loadCouponProducts(r)] : [3, 5];
          case 4:
            return e.sent(), [3, 6];
          case 5:
            return wx.showToast({
              title: "获取优惠券商品数据失败",
              icon: "none",
              duration: 2e3
            }), [2];
          case 6:
            return [4, this.loadShoppingCart(!0)];
          case 7:
            return e.sent(), [4, this.genOrder()];
          case 8:
            e.sent(), this.updateTips(), e.label = 9;
          case 9:
            return [2]
        }
      }))
    }))
  },
  _getDiscountProductIds: function(t) {
    try {
      return t.couponInfo.discountInfo.discountCondition.productIds
    } catch (t) {
      return console.log("getDiscountProductIds error", t), []
    }
  },
  loadCouponProducts: function(r) {
    return t(this, void 0, void 0, (function() {
      var t, n, a, i;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            this.setData({
              isLoadingTop: !0
            }), t = {
              productKeys: r.map((function(t) {
                return {
                  productId: String(t)
                }
              })),
              needOn: 1,
              needStock: 1,
              source: 1
            }, e.label = 1;
          case 1:
            return e.trys.push([1, 3, , 4]), [4, o.default.batchGetSPUInfo(t)];
          case 2:
            if (0 !== (n = e.sent()).errcode) throw new Error(n.errmsg);
            return !n.products || n.products.length <= 0 ? this.setData({
              products: [],
              isLoadingTop: !1,
              initError: !0
            }) : (g.update(n.products), g.data.forEach((function(t) {
              g.hideHistoryMsg(t)
            })), a = g.data.filter((function(t) {
              return !t.isGroupBuyProduct
            })), this.setData({
              products: a,
              isLoadingTop: !1,
              initError: !1
            })), [3, 4];
          case 3:
            return i = e.sent(), wx.showToast({
              title: "加载失败",
              icon: "none",
              duration: 2e3
            }), this.setData({
              isLoadingTop: !1,
              initError: !0
            }), console.error(i), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  _showToast: function(t) {
    wx.showToast({
      title: t,
      icon: "none",
      duration: 2e3
    })
  },
  getCouponInfo: function(r) {
    return t(this, void 0, void 0, (function() {
      var t, n, a, i, u, c, p, l = this;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return d.default.log("getCouponInfo: ******** ", r), r ? [4, this.getUserCouponId(r)] : [3, 6];
          case 1:
            e.sent(), t = {
              couponId: +r
            }, n = void 0, e.label = 2;
          case 2:
            return e.trys.push([2, 4, , 5]), [4, o.default.getCoupon(t)];
          case 3:
            return n = e.sent(), [3, 5];
          case 4:
            return a = e.sent(), n = a, [3, 5];
          case 5:
            if (d.default.log("getCouponInfo: ******** ", n), 0 !== n.errcode) {
              if (100002 === n.errcode || 109100 === n.errcode) return i = {
                tplName: "invalidCouponTpl",
                errMsg: "优惠券不存在"
              }, this.setData({
                couponTpl: i
              }), [2];
              u = n.errmsg || "加载优惠券信息失败，errcode:" + n.errcode, this._showToast(u), s.reporter.addReport({
                event_name: "getCouponDetailError",
                key: "errcode",
                detail: {
                  couponId: r,
                  resp: n
                }
              }), s.reporter.send()
            } else c = C.getUserCouponInfoFromBag(n), p = "shop" === c.useScope, this.setData({
              couponData: c,
              showAllProduct: p,
              initData: !0
            }, (function() {
              l.initPage()
            }));
            e.label = 6;
          case 6:
            return [2]
        }
      }))
    }))
  },
  setShowNavBack: function() {
    var t = getCurrentPages();
    this.setData({
      showNavBack: t.length > 1
    })
  },
  onTapHomeBtn: function() {
    this.data.showNavBack || wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  _loadProduct: function(r) {
    return t(this, void 0, void 0, (function() {
      var t, n;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 2, , 3]), [4, o.default.getProduct({
              productKey: {
                productId: r
              }
            })];
          case 1:
            if (0 !== (t = e.sent()).errcode) throw s.reporter.addReport({
              event_name: "getProductError",
              key: "errcode",
              detail: {
                productId: r,
                errcode: t.errcode
              }
            }), s.reporter.send(), new Error(t.errmsg);
            return [2, t.product];
          case 2:
            return n = e.sent(), console.error(n), this._showToast("加载失败"), [2, null];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onAddCart: function(r) {
    return t(this, void 0, void 0, (function() {
      var t;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return console.log("[add cart]", r), t = r.detail.productId, this.setData({
              "shoppingCart.productId": t
            }), [4, this._handleAddCart(t)];
          case 1:
            return e.sent(), [2]
        }
      }))
    }))
  },
  _handleAddCart: function(r) {
    return t(this, void 0, void 0, (function() {
      var t, o;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return [4, this._loadProduct(r)];
          case 1:
            return 2 === (t = e.sent()).info.productType ? (this._showToast("核销商品不能加入购物袋"), [2]) : t.productSkus.some((function(t) {
              return t.productSkuInfo.saleParam
            })) ? (o = {
              open: !0,
              btnSkuDisabled: !0,
              productSkus: t.productSkus,
              defaultImg: t.info.headImg,
              productId: t.productKey.productId
            }, console.log("oooo ", o, t), this.setData({
              skuDialog: o
            }), [2]) : (this.addProductIntoCartList(r, {
              productId: r,
              skuId: t.productSkus[0].skuKey.skuId
            }), [2])
        }
      }))
    }))
  },
  onTapAddShoppingCart: function() {
    return t(this, void 0, void 0, (function() {
      return e(this, (function(t) {
        return this.setData({
          "skuDialog.open": !1
        }), this.addProductIntoCartList(this.data.skuDialog.productId), [2]
      }))
    }))
  },
  onBuyCntChange: function(t) {
    this.setData({
      "shoppingCart.buyCount": t.detail.count
    })
  },
  onBuyCntUnvalidate: function(t) {
    "EXCEED_LIMIT" === t.detail.type && (this.setData({
      "shoppingCart.buyCount": t.detail.limit
    }), this._showToast("库存不足, 剩余" + t.detail.limit + "件"))
  },
  onSelectAllSku: function(t) {
    var e = t.detail.sku;
    this.setData({
      "shoppingCart.selectedSku": e[e.length - 1],
      "skuDialog.btnSkuDisabled": !1
    })
  },
  onTapGoShoppingCart: function() {
    var t = this.data.selectedCartList.map((function(t) {
        return {
          skuId: t.skuId,
          cnt: t.productCnt
        }
      })),
      e = encodeURIComponent(JSON.stringify(t));
    console.log("88 ", e), wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/shoppingCart/shoppingCart?couponCarts=" + e
    })
  },
  _resetSelectedCartList: function() {},
  _resetChargeDetail: function() {},
  upShoppingCart: function(r) {
    return t(this, void 0, void 0, (function() {
      var t, n;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 2, , 3]), r.addShoppingCart && I.limitedDiscountInfo.hasLimitedDiscountProduct && I.addQueryForLimitedDiscountProduct(r.addShoppingCart), [4, o.default.upShoppingCart(r)];
          case 1:
            if (0 !== (t = e.sent()).errcode && 1e5 !== t.errcode && 108001 !== t.errcode) throw s.reporter.addReport({
              event_name: "upShoppingCartError",
              key: "errcode",
              detail: {
                query: r,
                errcode: t.errcode
              }
            }), s.reporter.send(), wx.showToast({
              title: "操作失败",
              icon: "none",
              duration: 2e3
            }), new Error(t.errmsg);
            return 1e5 === t.errcode ? (wx.showToast({
              title: "暂无购买权限",
              icon: "none",
              duration: 2e3
            }), this.setData({
              "skuDialog.open": !1
            }), [2, !1]) : 108001 === t.errcode ? (wx.showToast({
              title: "库存不足，添加失败",
              icon: "none",
              duration: 2e3
            }), [2, !1]) : [2, !0];
          case 2:
            return n = e.sent(), console.error(n), this.setData({
              "skuDialog.open": !1
            }), [2, !1];
          case 3:
            return [2]
        }
      }))
    }))
  },
  addProductIntoCartList: function(r, o) {
    return t(this, void 0, void 0, (function() {
      var t, n, a, i, s;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return o ? (n = o.productId, a = o.skuId, t = {
              addShoppingCart: {
                shoppingCartKey: {},
                shoppingCartInfo: {
                  productInfo: [{
                    productId: String(n),
                    skuId: String(a),
                    productCnt: 1
                  }]
                }
              }
            }, this.data.localSelectedSkuMap[n] || (this.data.localSelectedSkuMap[n] = {})) : (n = r, a = this.data.shoppingCart.selectedSku.skuKey.skuId, i = this.data.shoppingCart.buyCount, this.data.localSelectedSkuMap[n] || (this.data.localSelectedSkuMap[n] = {}), 0, s = {
              shoppingCartKey: {},
              shoppingCartInfo: {
                productInfo: [{
                  productId: String(n),
                  skuId: String(a),
                  productCnt: Math.abs(i - 0)
                }]
              }
            }, t = i > 0 ? {
              addShoppingCart: s
            } : {
              delShoppingCart: s
            }), [4, this.upShoppingCart(t)];
          case 1:
            return e.sent() ? (this.data.localSelectedSkuMap[n][a] = this.data.shoppingCart.buyCount, console.log("selected ", this.data.localSelectedSkuMap), wx.showToast({
              title: "已加入购物袋",
              icon: "success",
              duration: 2e3
            }), [4, this.loadShoppingCart(!this.data.showAllProduct)]) : [2];
          case 2:
            return e.sent(), [4, this.genOrder()];
          case 3:
            return e.sent(), [4, this.updateTips()];
          case 4:
            return e.sent(), [2]
        }
      }))
    }))
  },
  updateTips: function() {
    return t(this, void 0, void 0, (function() {
      return e(this, (function(t) {
        return v.updateSatisfiedStatus(this.data.couponData, Number(this.data.chargeDetail.rawProductPrice), this.data.selectableCnt, Number(this.data.chargeDetail.productPrice), this.data.cIsUseTime), this.setData({
          word: v.text
        }), [2]
      }))
    }))
  },
  loadShoppingCart: function(r) {
    return void 0 === r && (r = !1), t(this, void 0, void 0, (function() {
      var t, n, a;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 2, , 3]), [4, o.default.getShoppingCart({
              shoppingCartKey: {}
            })];
          case 1:
            if (t = e.sent(), ![0, 100002].includes(t.errcode)) throw s.reporter.addReport({
              event_name: "getShoppingCartError",
              key: "errcode",
              detail: {
                data: {
                  errcode: t.errcode
                }
              }
            }), s.reporter.send(), new Error(t.errmsg);
            return t.shoppingCart.shoppingCartInfo && t.shoppingCart.shoppingCartInfo.productInfo ? (r && (n = this.data.products.map((function(t) {
              return String(t.productId)
            })), console.log("[SHOPPINGCART] productIds", n), t.shoppingCart.shoppingCartInfo.productInfo = t.shoppingCart.shoppingCartInfo.productInfo.filter((function(t) {
              return n.indexOf(String(t.productId)) > -1
            }))), I.updateCartList({
              shoppingCart: t.shoppingCart,
              oldShoppingCart: []
            }), console.log("[SHOPPINGCART]", I.view.cartList), this.setData({
              selectedCartList: I.view.cartList,
              chargeDetail: I.view.chargeDetail
            }), [3, 3]) : (I.reset(), [2]);
          case 2:
            return a = e.sent(), console.error(a), wx.showToast({
              title: "加载失败",
              icon: "none",
              duration: 2e3
            }), this.setData({
              isLoading: !1,
              selectedCartList: [],
              initError: !0
            }), [3, 3];
          case 3:
            return this.setData({
              shoppingCartLocked: !1
            }), [2]
        }
      }))
    }))
  },
  genOrder: function() {
    return t(this, void 0, void 0, (function() {
      var t, r, n, a, i, u, c;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            if (0 === this.data.selectedCartList.length) return this.setData({
              selectableCnt: 0
            }), [2];
            this.setData({
              genOrderLoading: !0
            }), t = this.data.selectedCartList.map((function(t) {
              return {
                productCnt: t.cnt,
                skuId: String(t.skuId),
                productId: String(t.productId),
                salePrice: t.salePrice
              }
            })), e.label = 1;
          case 1:
            return e.trys.push([1, 3, , 4]), [4, o.default.genOrder({
              productInfos: t,
              couponMode: 1,
              userCouponId: String(this.data.userCouponId),
              isUseCoupon: !0,
              isShoppingCart: !1
            })];
          case 2:
            if (0 !== (r = e.sent()).errcode && 1e5 !== r.errcode && 108002 !== r.errcode && 108014 !== r.errcode) throw s.reporter.addReport({
              event_name: "genOrderError",
              key: "errcode",
              detail: {
                productInfos: t,
                errcode: r.errcode
              }
            }), s.reporter.send(), new Error(r.errmsg);
            return 0 === r.errcode || 108014 === r.errcode ? (n = r.couponInfo.chooseCoupon, this.setData({
              cisCondition: n.checkCoupon.cIsCondition,
              cIsUseTime: n.checkCoupon.cIsUseTime
            }), a = {
              priceInfo: r.rightOrder.orderInfo.priceInfo
            }, i = {
              orderProductInfo: r.order.orderInfo.orderProductInfo
            }, I.updateChargeDetail(a), I.updateCouponTips(i), u = I.view.cartList.filter((function(t) {
              return !t.disabled && !t.isOffShelf
            })), this.setData({
              chargeDetail: I.view.chargeDetail,
              selectableCnt: u.reduce((function(t, e) {
                return t + e.productCnt
              }), 0)
            })) : 1e5 === r.errcode ? (wx.showToast({
              title: "暂无购买权限",
              icon: "none",
              duration: 2e3
            }), this._resetSelectedCartList(), this._resetChargeDetail()) : 108002 === r.errcode && (wx.showToast({
              title: "商品状态异常，暂无法购买",
              icon: "none",
              duration: 2e3
            }), this._resetSelectedCartList(), this._resetChargeDetail()), [3, 4];
          case 3:
            return c = e.sent(), this._resetSelectedCartList(), this._resetChargeDetail(), wx.showToast({
              title: "加载失败",
              icon: "none",
              duration: 2e3
            }), console.error(c), [3, 4];
          case 4:
            return this.setData({
              genOrderLoading: !1
            }), [2]
        }
      }))
    }))
  },
  onSelectSkuChange: function(t) {
    var e = t.detail.selectedSku;
    console.log(e)
  },
  getUserCouponId: function(r) {
    return t(this, void 0, void 0, (function() {
      var t, n, a, i;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 2, , 3]), [4, o.default.getUserCoupons()];
          case 1:
            return 0 === (t = e.sent()).errcode && t.coupons && (n = C.getUserCouponInfo(t), (a = n.filter((function(t) {
              return String(t.couponKey.couponId) === String(r)
            })) || [])[0] && this.setData({
              userCouponId: a[0].couponInfo.userExpiredInfo.userCouponId
            })), [3, 3];
          case 2:
            return i = e.sent(), console.error(i), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  initExpiredTime: function() {
    var t = this.data.couponData,
      e = (new Date).getTime() / 1e3,
      o = t.useExpireTimeStamp - e;
    if (Number(this.data.userCouponStartTime) > e) {
      var n = this.data.userCouponStartTime,
        a = r(1e3 * Number(n), "yyyy/mm/dd HH:MM:ss");
      t.countDownExpireTime = "可用时间：" + a
    } else if (o < 86400) {
      var i = Math.floor(o / 3600) + "",
        s = Math.floor(o / 60 % 60) + "",
        u = Math.floor(o % 60) + "";
      i = 1 === i.length ? "0" + i : "" + i, s = 1 === s.length ? "0" + s : "" + s, u = 1 === u.length ? "0" + u : "" + u, t.countDownExpireTime = i + ":" + s + ":" + u + "后失效"
    } else if (o < 604800) {
      var c = Math.floor(o / 86400);
      t.countDownExpireTime = c + "天后失效", clearInterval(this.data.timer)
    } else t.countDownExpireTime = "", clearInterval(this.data.timer);
    this.setData({
      couponData: t
    })
  },
  updateCountDownTime: function() {
    var t = this;
    this.data.timer = setInterval((function() {
      t.initExpiredTime()
    }), 1e3)
  }
});