var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, r = 1, o = arguments.length; r < o; r++)
        for (var i in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, r, o) {
    return new(r || (r = Promise))((function(i, n) {
      function a(t) {
        try {
          u(o.next(t))
        } catch (t) {
          n(t)
        }
      }

      function s(t) {
        try {
          u(o.throw(t))
        } catch (t) {
          n(t)
        }
      }

      function u(t) {
        var e;
        t.done ? i(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(a, s)
      }
      u((o = o.apply(t, e || [])).next())
    }))
  },
  r = function(t, e) {
    var r, o, i, n, a = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function s(n) {
      return function(s) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (r = 1, o && (i = 2 & n[0] ? o.return : n[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, n[1])).done) return i;
            switch (o = 0, i && (n = [2 & n[0], i.value]), n[0]) {
              case 0:
              case 1:
                i = n;
                break;
              case 4:
                return a.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                a.label++, o = n[1], n = [0];
                continue;
              case 7:
                n = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(i = a.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  a = 0;
                  continue
                }
                if (3 === n[0] && (!i || n[1] > i[0] && n[1] < i[3])) {
                  a.label = n[1];
                  break
                }
                if (6 === n[0] && a.label < i[1]) {
                  a.label = i[1], i = n;
                  break
                }
                if (i && a.label < i[2]) {
                  a.label = i[2], a.ops.push(n);
                  break
                }
                i[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            n = e.call(t, a)
          } catch (t) {
            n = [6, t], o = 0
          } finally {
            r = i = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, s])
      }
    }
  },
  o = function() {
    for (var t = 0, e = 0, r = arguments.length; e < r; e++) t += arguments[e].length;
    var o = Array(t),
      i = 0;
    for (e = 0; e < r; e++)
      for (var n = arguments[e], a = 0, s = n.length; a < s; a++, i++) o[i] = n[a];
    return o
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.OfflineStoreComponent = void 0;
var i, n = require("miniprogram-recycle-view"),
  a = require("../../libs/cgi"),
  s = require("../../libs/reporter"),
  u = require("../../viewModels/categoryVM"),
  d = require("../../viewModels/product/offlineTplProductVM"),
  c = require("../../libs/eventCenter"),
  l = require("../../libs/actionReport/commonReport"),
  h = require("../../behaviors/reachBottom"),
  p = require("../../behaviors/scroll"),
  g = require("../../behaviors/commonBehavior"),
  f = require("../../viewModels/shoppingCartVM"),
  v = require("../../viewModels/coupon/couponBaseVM"),
  m = require("../../viewModels/coupon/config"),
  y = require("../../helpers/getProductSource"),
  C = require("../../libs/util"),
  L = require("./typed"),
  I = require("../../libs/appWx"),
  T = require("../../libs/request/productMinorRequest/cgi"),
  S = {
    1: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=",
    2: "plugin-private://wx34345ae5855f892d/pages/couponDetail/couponDetail?couponId=",
    3: "plugin-private://wx34345ae5855f892d/pages/recommend/recommend?planId="
  },
  w = 0,
  b = l.default.getLogidReporter(20716),
  _ = l.default.getLogidReporter(21119),
  P = l.default.getLogidReporter(23872),
  D = new u.default,
  x = new d.default,
  H = new v.default,
  k = {},
  E = {},
  B = [],
  M = [],
  R = [],
  O = function() {
    function t() {}
    return t.Update = function() {
      var t = wx.getSystemInfoSync(),
        e = t.windowHeight,
        r = t.windowWidth,
        o = t.screenHeight,
        i = t.safeArea;
      console.log("screenHeight", o, e), this.ratio = r / 750, this.fullBarHeight = 160 * this.ratio, this.notch = o - i.height - i.top, this.menuWidth = 176 * this.ratio, this.contentWidth = r - 176 * this.ratio, this.contentHeight = e, this.windowWidth = r, this.windowHeight = e, this.maxShopCartHeight = o / this.ratio * .75, this.itemHeight = Math.ceil(192 * this.ratio) + Math.floor(40 * this.ratio), this.firstTitleHeight = Math.ceil(82 * this.ratio), this.titleHeight = Math.ceil(82 * this.ratio) - Math.floor(24 * this.ratio), this.topCatHeight = 88 * this.ratio, this.recycleViewWidth = Math.floor(this.contentWidth), this.recycleViewHeight = Math.floor(this.contentHeight - this.notch)
    }, t.fullBarHeight = 0, t.itemHeight = 0, t.firstTitleHeight = 0, t.titleHeight = 0, t.currentScroll = 0, t.currentListHeight = 0, t.notch = 0, t.ratio = 0, t.menuWidth = 0, t.contentWidth = 0, t.contentHeight = 0, t.windowWidth = 0, t.windowHeight = 0, t.maxShopCartHeight = 0, t.topCatHeight = 0, t.recycleViewWidth = 0, t.recycleViewHeight = 0, t
  }();
var U, V = null,
  N = !1,
  A = !1,
  K = 1e3;
! function(t) {
  t[t.PROMOTE_TYPE_SHOP = 1] = "PROMOTE_TYPE_SHOP", t[t.PROMOTE_TYPE_CUSTOMIZE = 2] = "PROMOTE_TYPE_CUSTOMIZE", t[t.PROMOTE_TYPE_LUCKY = 6] = "PROMOTE_TYPE_LUCKY"
}(U || (U = {}));
var W = 0,
  q = 0,
  G = !0,
  j = !0,
  F = !1,
  Y = L.CreateComponent({
    options: {
      styleIsolation: "page-apply-shared"
    },
    properties: {
      offlineStoreInfo: {
        type: Object,
        value: {}
      },
      payScoreAuth: {
        type: Boolean,
        value: !1
      },
      payscorePath: {
        type: String,
        value: ""
      },
      offlineTemplate: {
        type: Object,
        value: {}
      },
      billboardsInfo: {
        type: Object,
        value: {}
      }
    },
    behaviors: [g.default, h.default, p.default],
    data: {
      banners: [],
      bannerCurrentIndex: 0,
      itemHeightStyle: "",
      titleHeightStyle: "",
      discountTimer: 0,
      groupBuyTimer: 0,
      categoryMap: {},
      productMap: {},
      navBgColor: "rgba(255,255,255,1)",
      navTextColor: "rgba(0,0,0,0.9)",
      showCat: !1,
      loadProductErr: !0,
      offlineStoreInfo: {},
      cartList: [],
      sku: {
        skuPopOpen: !1,
        productId: null,
        title: "",
        productSkus: null,
        selectedSku: [],
        limitedDiscountSkus: []
      },
      tabbar: [{
        id: "0",
        text: "首页",
        icon: "tab-icon_home",
        page: 1,
        action: 52
      }, {
        id: "1",
        text: "订单",
        icon: "tab-icon_order",
        action: 26
      }, {
        id: "2",
        text: "我",
        icon: "tab-icon_me",
        page: 3,
        action: 55
      }],
      allCategorys: {
        selected: !1
      },
      userInfo: {
        headImg: "",
        nickName: ""
      },
      shopInfo: {
        name: "",
        headImg: "",
        introduction: ""
      },
      products: [],
      currentTab: "0",
      showStoreInfo: !1,
      isLoadingTop: !1,
      isLoadingBottom: !1,
      rootCategorys: [],
      rootCategorysActiveIndex: -1,
      categorys: [],
      initError: !1,
      scrollClass: "scrollTop",
      buyListLen: 0,
      currentCatL1: "",
      currentCatL2: {
        catId: "",
        name: ""
      },
      currentCatL2Names: [],
      isLoadingProduct: !1,
      isShowBuyBar: !1,
      isShowAllCateL2: !1,
      ticket: "",
      scene: 1,
      coupons: [],
      announcement: "",
      announcementTxt: "",
      announceLen: 0,
      checkResult: 0,
      shopBarHeight: 0,
      ratio: 1,
      contentHeight: 0,
      contentWidth: 0,
      recycleViewWidth: 0,
      recycleViewHeight: 0,
      targetScrollTop: 0,
      targetScrollLeft: 0,
      isTapCatScroll: !1,
      topCatHeight: 0,
      isFirstShowCat2: !0,
      isUpdateCtx: !1,
      maxShopCartHeight: 800
    },
    observers: {
      billboardsInfo: function(t) {
        if ("{}" !== JSON.stringify(t)) {
          var e = t.announcement,
            r = t.onlineBannerInfo,
            o = t.checkResult,
            i = void 0 === o ? 0 : o,
            n = "公告：" + e;
          this.setData({
            banners: (r || []).filter((function(t) {
              return 2 === t.percentage
            })),
            announcement: e,
            announcementTxt: n,
            announceLen: C.len(n),
            bannerCurrentIndex: 0,
            checkResult: i
          })
        }
      },
      isShowBuyBar: function(t) {
        this.setData({
          shopBarHeight: t ? O.fullBarHeight : 0
        })
      }
    },
    lifetimes: {
      ready: function() {
        var t, e, r, o, a = this;
        console.log("offline attached>>>");
        try {
          O.Update();
          var s = O.menuWidth,
            u = O.contentWidth,
            d = O.contentHeight,
            c = O.maxShopCartHeight,
            l = O.ratio,
            h = O.notch,
            p = O.itemHeight,
            g = O.firstTitleHeight,
            f = O.titleHeight,
            v = O.topCatHeight,
            m = O.recycleViewWidth,
            y = O.recycleViewHeight;
          this.setData({
            menuWidth: s,
            contentWidth: u,
            contentHeight: d,
            maxShopCartHeight: c,
            ratio: l,
            notch: h,
            topCatHeight: v,
            recycleViewWidth: m,
            recycleViewHeight: y,
            itemHeightStyle: "height: " + Math.ceil(192 * l) + "px; margin-bottom: " + Math.floor(40 * l) + "px; display: block;",
            titleHeightStyle: "height: " + (f - Math.floor(24 * l)) + "px; margin-top: " + Math.floor(24 * l) + "px; margin-bottom: " + Math.floor(24 * l) + "px; overflow: hidden; display: block;"
          }), wx.setBackgroundColor({
            backgroundColorTop: "#ffffff",
            backgroundColorBottom: "#ffffff"
          }), this.initHome(), V = this.selectComponent("#shopBarWithCart"), this.setData({
            isShowBuyBar: !(!(null === (e = null === (t = V.data) || void 0 === t ? void 0 : t.buyList) || void 0 === e ? void 0 : e.length) && !(null === (o = null === (r = V.data) || void 0 === r ? void 0 : r.banList) || void 0 === o ? void 0 : o.length))
          }), i = n({
            id: "recycleId",
            dataKey: "recycleList",
            page: this,
            itemSize: function(t) {
              var e = 0 === t.__index__ ? g : f;
              return {
                width: a.data.contentWidth,
                height: "category" === t.type ? e : p
              }
            }
          }), this.startTImer()
        } catch (t) {
          console.error("attached", t)
        }
      },
      detached: function() {
        try {
          this.stopTimer(), console.log("offline detached>>>"), c.default.remove("onReachBottom"), c.default.remove("onPageScroll"), this.destroyVars()
        } catch (t) {
          console.error("set OFFLINE_SELECT_CATE", t)
        }
      }
    },
    pageLifetimes: {
      show: function() {
        console.log("on show >>>>>"), this.reLoading(), j = !0, this._updateShopCart(j), this.startTImer()
      },
      hide: function() {
        this.stopTimer()
      }
    },
    methods: {
      destroyVars: function() {
        i.destroy(), k = {}, E = {}, B = [], R = [], M = [], x.resetProductList(), V = null
      },
      reportMmdata: function() {
        _({
          widgetId: "",
          result: 1,
          sortScene: "",
          productId: "",
          limitedDiscountProductId: null,
          action: 3,
          tempType: 1
        })
      },
      reLoading: function() {
        this.reportMmdata()
      },
      _isLocked: function() {
        return this.data.isLoadingTop || this.data.isLoadingBottom
      },
      onScrollToLower: function() {
        var t;
        (null === (t = this.data.categorys) || void 0 === t ? void 0 : t.length) && (i.getScrollTop() - (this._getCtxListItemTopHeight(R[R.length - 1]) - this.data.contentHeight + O.titleHeight) < 200 && this.onTapAll(!1))
      },
      initHome: function() {
        var t = this;
        Promise.all([this.loadCategory(), this.getShopCenter(), this.getUserCenter(), this.getShopCoupons()]).then((function() {
          t.createSelectorQuery().select("#mainContainer").boundingClientRect((function(e) {
            if (e) {
              console.log("#mainContainer", e);
              var r = t.data.contentHeight - e.top;
              t.setData({
                contentHeight: r,
                recycleViewHeight: t.data.recycleViewHeight - (t.data.contentHeight - r)
              })
            }
          })).exec()
        }))
      },
      onTapAll: function(t) {
        var o;
        return void 0 === t && (t = !0), e(this, void 0, void 0, (function() {
          var e;
          return r(this, (function(r) {
            return e = this.data.rootCategorys, -1, this.setData({
              "allCategorys.selected": !0,
              rootCategorys: e,
              rootCategorysActiveIndex: -1,
              currentCatL1: "",
              currentCatL2: {},
              currentCatL2Names: [],
              isShowAllCateL2: !1,
              isTapCatScroll: !0
            }), t && (null === (o = this.data.categorys) || void 0 === o ? void 0 : o.length) > 0 && this.getProductListDetail(Math.max(R[R.length - 1].position - 8, 0), 16), this.loadFirstPageProductList(t), [2]
          }))
        }))
      },
      loadFirstPageProductList: function(t) {
        var o, n, a, u, d, c;
        return e(this, void 0, void 0, (function() {
          var e, l, h, p, g, f, v, m, y = this;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                if (console.log("[loadFirstPageProductList]"), x.isBottom && (null === (o = this.data.categorys) || void 0 === o ? void 0 : o.length) > 0) return this.setData({
                  targetScrollTop: R.length ? this._getCtxListItemTopHeight(R[R.length - 1]) : this.data.targetScrollTop
                }), [2];
                this.setData({
                  isLoadingProduct: !0
                }), i.append(new Array(8).fill(0).map((function(t, e) {
                  return {
                    uuid: w++,
                    productId: "",
                    type: "product",
                    isLoaded: !1,
                    id: e + 1,
                    isTitle: !1
                  }
                })), (function() {
                  var e;
                  t && (null === (e = y.data.categorys) || void 0 === e ? void 0 : e.length) > 0 && y.setData({
                    targetScrollTop: R.length ? y._getCtxListItemTopHeight(R[R.length - 1]) : y.data.targetScrollTop
                  })
                })), e = this._getLoadProductQuery(!0), r.label = 1;
              case 1:
                return r.trys.push([1, 7, , 8]), [4, T.BatchGetProductByBizUin(e)];
              case 2:
                return l = r.sent(), this.setData({
                  isLoadingProduct: !1
                }), 0 === l.errcode ? [3, 3] : (s.reporter.addReport({
                  event_name: "getCategoryError",
                  key: "errcode",
                  ext_key: "loadFirstPageProductList",
                  detail: {
                    errcode: l.errcode
                  }
                }), s.reporter.send(), [3, 6]);
              case 3:
                return !l.products || l.products.length <= 0 ? (this.setData({
                  loadProductErr: !1
                }), [3, 6]) : [3, 4];
              case 4:
                return [4, this.getBatchCoupons(l.products)];
              case 5:
                h = r.sent(), x.updateAllProductList(h) ? (p = {
                  nextKey: l.nextKey,
                  pageNum: 2
                }, x.setLastProductInfo(p), this.startTImer(), g = (null === (n = i.getList()) || void 0 === n ? void 0 : n.length) - 8, f = x.productList.map((function(t) {
                  return {
                    uuid: w++,
                    type: "product",
                    productId: t.productId,
                    isLoaded: !0
                  }
                })), B.push.apply(B, f), x.productList.forEach((function(t) {
                  E[t.productId] = {
                    isLoaded: !0,
                    vm: t
                  }
                })), this._updateCatListCnt(null === (a = null == V ? void 0 : V.data) || void 0 === a ? void 0 : a.cartList, !0), (null === (u = x.productList) || void 0 === u ? void 0 : u.length) < 8 && (x.isBottom = !0, v = null === (d = x.productList) || void 0 === d ? void 0 : d.length, i.splice((null === (c = i.getList()) || void 0 === c ? void 0 : c.length) + v - 8, 8 - v)), this.setDataPro({
                  productMap: E,
                  loadProductErr: !1
                }), i.update(g, f)) : this.setData({
                  loadProductErr: !1
                }), r.label = 6;
              case 6:
                return [3, 8];
              case 7:
                return m = r.sent(), s.reporter.addReport({
                  event_name: "getCategoryError",
                  key: "jsError",
                  ext_key: "loadFirstPageProductList",
                  detail: m
                }), s.reporter.send(), this.setData({
                  isLoadingTop: !1,
                  initError: !0,
                  isLoadingProduct: !1
                }), console.error(m), [3, 8];
              case 8:
                return this.setData({
                  isLoadingTop: !1
                }), [2]
            }
          }))
        }))
      },
      loadNextPageProductList: function() {
        var t, o, n;
        return e(this, void 0, void 0, (function() {
          var e, a, s, u, d, c;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                if (x.isBottom) return [2];
                this.setData({
                  isLoadingBottom: !0
                }), e = this._getLoadProductQuery(!1, !0), r.label = 1;
              case 1:
                return r.trys.push([1, 7, , 8]), [4, T.BatchGetProductByBizUin(e)];
              case 2:
                if (a = r.sent(), this.setData({
                    isLoadingBottom: !1
                  }), 0 === a.errcode) return [3, 3];
                throw new Error(a.errmsg);
              case 3:
                return !a.products || a.products.length <= 0 ? (x.isBottom = !0, this._updateCatListCnt(null === (t = null == V ? void 0 : V.data) || void 0 === t ? void 0 : t.cartList, !0), [3, 6]) : [3, 4];
              case 4:
                return s = {
                  nextKey: a.nextKey,
                  pageNum: e.pageNum + 1
                }, x.setLastProductInfo(s), [4, this.getBatchCoupons(a.products)];
              case 5:
                u = r.sent(), x.updateAllProductList(u, !1) && (this.startTImer(), d = x.productList.map((function(t) {
                  return {
                    uuid: w++,
                    type: "product",
                    isLoaded: !0,
                    productId: t.productId
                  }
                })), B.push.apply(B, d), x.productList.forEach((function(t) {
                  E[t.productId] = {
                    isLoaded: !0,
                    vm: t
                  }
                })), this._updateCatListCnt(null === (o = null == V ? void 0 : V.data) || void 0 === o ? void 0 : o.cartList, !0, (null === (n = i.getList()) || void 0 === n ? void 0 : n.length) - 8, x.productList), this.setDataPro({
                  productMap: E,
                  loadProductErr: !1
                }), i.append(d), i.forceUpdate()), r.label = 6;
              case 6:
                return [3, 8];
              case 7:
                return c = r.sent(), this.setData({
                  isLoadingBottom: !1
                }), console.error(c), [3, 8];
              case 8:
                return [2]
            }
          }))
        }))
      },
      startLimitedDiscountTimer: function(t) {
        var o = this;
        this.data.discountTimer && (clearInterval(this.data.discountTimer), this.data.discountTimer = 0), this.data.discountTimer = setInterval((function() {
          return e(o, void 0, void 0, (function() {
            var e, o, n, a, s, u, d = this;
            return r(this, (function(r) {
              switch (r.label) {
                case 0:
                  if (e = i.getViewportItems(0), !((o = e.filter((function(t) {
                      if ("product" === t.type && E[t.productId]) {
                        var e = E[t.productId];
                        if (e.isLoaded && e.vm) return function(t) {
                          var e;
                          return t.isLimitedDiscountProduct && t.limitedDiscountProductVM && (null === (e = t.limitedDiscountProductView) || void 0 === e ? void 0 : e.showLimitedDiscountStyle)
                        }(e.vm)
                      }
                      return !1
                    })).map((function(t) {
                      return E[t.productId]
                    }))).length > 0)) return [3, 2];
                  for (n = [], a = function(t) {
                      var e = o[t];
                      n.push(new Promise((function(r) {
                        var o = e.vm.limitedDiscountProductVM;
                        o.updateCountDownText();
                        var i = o.view,
                          n = i.fromWarmUpToValid,
                          a = i.fromValidToExpire;
                        n || a ? x.getProduct(e.vm.productId).then((function(e) {
                          x.productList[t] = Object.assign(x.productList[t], e), r()
                        })) : (e.vm.limitedDiscountProductView = o.view, r())
                      })))
                    }, s = 0; s < o.length; s++) a(s);
                  return [4, Promise.all(n)];
                case 1:
                  r.sent(), r.label = 2;
                case 2:
                  try {
                    o.length && (u = e[0].__index__, i.update(u, i.getList().slice(u, u + e.length - 1), (function() {
                      t && t(), console.log("discountTimerDone", d.data.discountTimer)
                    })))
                  } catch (t) {
                    console.log("[startGroupBuyTimer cb err]", t)
                  }
                  return [2]
              }
            }))
          }))
        }), 1e3)
      },
      startGroupBuyTimer: function(t) {
        var o = this;
        this.data.groupBuyTimer && (clearInterval(this.data.groupBuyTimer), this.data.groupBuyTimer = 0);
        var n = Math.floor(Date.now() / 1e3);
        this.data.groupBuyTimer = setInterval((function() {
          return e(o, void 0, void 0, (function() {
            var e, o, a, s, u, d, c, l = this;
            return r(this, (function(r) {
              switch (r.label) {
                case 0:
                  if (e = i.getViewportItems(0), !((o = e.filter((function(t) {
                      if ("product" === t.type && E[t.productId]) {
                        var e = E[t.productId];
                        if (e.isLoaded && e.vm) return function(t) {
                          var e, r;
                          return !(!t.isGroupBuyProduct || !t.groupPurchaseBaseVM) && 1 === (null === (r = null === (e = t.info) || void 0 === e ? void 0 : e.groupbuyInfo) || void 0 === r ? void 0 : r.status)
                        }(e.vm)
                      }
                      return !1
                    })).map((function(t) {
                      return E[t.productId]
                    }))).length > 0)) return [3, 2];
                  for (a = [], s = function(t) {
                      var e = o[t],
                        r = (null === (c = e.vm.groupBuyProductView) || void 0 === c ? void 0 : c.endTime) || n;
                      a.push(new Promise((function(o) {
                        var i = e.vm.groupPurchaseBaseVM;
                        i.updateCountDownInfo(r, 1), n >= r ? x.getProduct(e.vm.productId).then((function(r) {
                          x.productList[t] = Object.assign(e, r), o()
                        })) : (e.vm.groupBuyProductView = i.view, o())
                      })))
                    }, u = 0; u < o.length; u++) s(u);
                  return [4, Promise.all(a)];
                case 1:
                  r.sent(), r.label = 2;
                case 2:
                  try {
                    o.length && (d = e[0].__index__, i.update(d, i.getList().slice(d, d + e.length - 1), (function() {
                      t && t(), console.log("groupBuyTimerDone", l.data.groupBuyTimer)
                    })))
                  } catch (t) {
                    console.log("[startGroupBuyTimer cb err]", t)
                  }
                  return [2]
              }
            }))
          }))
        }), 1e3)
      },
      startTImer: function() {
        var t = this;
        this.startLimitedDiscountTimer((function() {
          t.setData({
            productMap: E
          })
        })), this.startGroupBuyTimer((function() {
          t.setData({
            productMap: E
          })
        }))
      },
      stopTimer: function() {
        this.data.discountTimer && (clearInterval(this.data.discountTimer), this.data.discountTimer = 0), this.data.groupBuyTimer && (clearInterval(this.data.groupBuyTimer), this.data.groupBuyTimer = 0)
      },
      onSelectTab: function(t) {
        var e = this,
          r = t.detail.id;
        this.setData({
          currentTab: r
        }, (function() {
          "0" === e.data.currentTab && (V = e.selectComponent("#shopBarWithCart"), e.stopTimer())
        }))
      },
      _resetAll: function() {},
      getUserCenter: function() {
        return e(this, void 0, void 0, (function() {
          var t, e;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return r.trys.push([0, 2, , 3]), [4, T.GetUserCenter()];
              case 1:
                return 0 !== (t = r.sent()).errcode ? (wx.showToast({
                  title: t.errmsg || "获取个人信息失败，errcode:" + t.errcode,
                  icon: "none",
                  duration: 2e3
                }), s.reporter.addReport({
                  event_name: "getUserCenterError",
                  key: "errcode",
                  err_code: t.errcode,
                  detail: {
                    resp: t
                  }
                }), s.reporter.send()) : this.setData({
                  "userInfo.headImg": t.userInfo.headImg,
                  "userInfo.nickName": t.userInfo.nickName
                }), [3, 3];
              case 2:
                return e = r.sent(), s.reporter.addReport({
                  event_name: "getUserCenterError",
                  key: "catchError",
                  detail: {
                    error: e
                  }
                }), s.reporter.send(), [3, 3];
              case 3:
                return [2]
            }
          }))
        }))
      },
      _getLoadProductQuery: function(t, e) {
        var r = {
          pageSize: 8,
          sortType: 6,
          status: 5,
          productSources: y.default(),
          needSku: !1,
          needStockNum: !0
        };
        return e ? Object.assign(this._getLastProductInfo(), r) : r
      },
      _getLastProductInfo: function() {
        var t = x;
        return {
          nextKey: t.nextKey,
          pageNum: t.pageNum
        }
      },
      onSkuDialogUpdate: function() {
        this._updateShopCart(!0)
      },
      onUpdateProductInCart: function() {
        this._updateShopCart(j), j = !1
      },
      onTapShowStoreInfo: function() {
        this.data.offlineStoreInfo && this.setData({
          showStoreInfo: !0
        })
      },
      onCartListUpdate: function(t) {
        var e, r, o, i;
        if (null == V ? void 0 : V.data) {
          var n = t.detail,
            a = n.cartList,
            s = void 0 === a ? [] : a,
            u = n.isNeedForceUpdate,
            d = void 0 === u || u;
          this.setData({
            isShowBuyBar: !(!(null === (r = null === (e = V.data) || void 0 === e ? void 0 : e.buyList) || void 0 === r ? void 0 : r.length) && !(null === (i = null === (o = V.data) || void 0 === o ? void 0 : o.banList) || void 0 === i ? void 0 : i.length))
          }), s.length || V.setOpen(!1), this.setData({
            buyListLen: t.detail.buyListLen
          }), this._updateCatListCnt(s, d)
        }
      },
      _updateCatListCnt: function(t, e, r, o) {
        var n;
        void 0 === r && (r = 0), void 0 === o && (o = []);
        var a = o.length ? o : i.getList().map((function(t) {
          if ("category" !== t.type) {
            var e = E[t.productId];
            if (e && e.isLoaded) return e.vm
          }
        }));
        if (a.length) {
          for (var s = {}, u = 0; u < a.length; u++) {
            var d = !1,
              c = a[u];
            if (c) {
              for (var l = 0, h = t; l < h.length; l++) {
                var p = h[l];
                if (p.productId === c.productKey.productId) {
                  if (d = !0, p.isOffShelf) continue;
                  s[u + "_" + p.productId] ? (c.cartInfo.cartList.push(p), c.cartInfo.sKuInCartNum += p.cnt) : (s[u + "_" + p.productId] = 1, c.cartInfo.cartList = [p], c.cartInfo.sKuInCartNum = p.cnt), e && i.update(u + r, [i.getList()[u + r]])
                }
              }!d && (null === (n = c.cartInfo) || void 0 === n ? void 0 : n.sKuInCartNum) && (c.cartInfo = {
                sKuInCartNum: 0,
                cartList: [],
                locked: !1
              }, e && i.update(u + r, [i.getList()[u + r]]))
            }
          }
          this.setData({
            productMap: E
          })
        }
      },
      getShopCenter: function() {
        return e(this, void 0, void 0, (function() {
          var t, e;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return r.trys.push([0, 2, , 3]), [4, T.GetShopCenter()];
              case 1:
                return 0 !== (t = r.sent()).errcode ? (wx.showToast({
                  title: t.errmsg || "获取店铺信息失败，errcode:" + t.errcode,
                  icon: "none",
                  duration: 2e3
                }), s.reporter.addReport({
                  event_name: "getShopCenterError",
                  key: "errcode",
                  detail: {
                    resp: t
                  }
                }), s.reporter.send()) : (this.setData({
                  "shopInfo.headImg": t.headImg,
                  "shopInfo.name": t.name,
                  "shopInfo.introduction": t.introduction
                }), t.wxproductRegisterType && 1 === t.wxproductRegisterType && (console.log("set storage isPersonalShop: true"), wx.setStorageSync("isPersonalShop", !0)), console.log(this.data.shopInfo)), [3, 3];
              case 2:
                return e = r.sent(), s.reporter.addReport({
                  event_name: "getShopCenterError",
                  key: "catchError",
                  detail: {
                    error: e
                  }
                }), s.reporter.send(), [3, 3];
              case 3:
                return [2]
            }
          }))
        }))
      },
      loadCategory: function() {
        var t, o, n, u, d, c, l, h, p, g, f, v, m, y, C, L, I;
        return e(this, void 0, void 0, (function() {
          var e, T, S, b, _, P, x, H, E, M, O, U, V, N, A, K, W, q, j, F, Y, Q, z, X;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return r.trys.push([0, 2, , 3]), [4, a.default.getShopCat({
                  filterStatusOff: 1
                })];
              case 1:
                if (0 !== (e = r.sent()).errcode && 100002 !== e.errcode && 400001 !== e.errcode && (s.reporter.addReport({
                    event_name: "getCategoryError",
                    key: "errcode",
                    detail: {
                      errcode: e.errcode
                    }
                  }), s.reporter.send()), D.reset(), D.updateCategory(e.shopCats || []), D.view.categorys.length) {
                  for (D.view.categorys.forEach((function(t) {
                      Object.keys(t).forEach((function(e) {
                        if (t[e].isLeaf) {
                          var r = t[e].productId || [];
                          k[e] = {
                            isLoaded: !0,
                            productIds: r,
                            name: t[e].name
                          }
                        }
                      }))
                    })), T = [], S = 0, b = 0, _ = D.view.rootCategorys; b < _.length; b++)
                    if (P = _[b], (null === (t = null == P ? void 0 : P.productId) || void 0 === t ? void 0 : t.length) && (!(null === (o = null == P ? void 0 : P.children) || void 0 === o ? void 0 : o.length) || (null === (n = null == P ? void 0 : P.children) || void 0 === n ? void 0 : n.length) && (null === (u = null == P ? void 0 : P.childrenProductId) || void 0 === u ? void 0 : u.length))) {
                      if (T.push(P), G) {
                        if (G = !1, x = !1, H = null === (c = null === (d = D.view.categorys) || void 0 === d ? void 0 : d[0]) || void 0 === c ? void 0 : c[P.catId], null === (l = null == H ? void 0 : H.children) || void 0 === l ? void 0 : l.length)
                          for (E = 0, M = H.children; E < M.length; E++)
                            if (O = M[E], null === (p = null === (h = D.view.categorys[1][O]) || void 0 === h ? void 0 : h.productId) || void 0 === p ? void 0 : p.length) {
                              x = !0;
                              break
                            } this.setData({
                          isFirstShowCat2: x
                        })
                      }
                      if (null === (g = P.childrenProductId) || void 0 === g ? void 0 : g.length) {
                        if (R.push({
                            name: P.name,
                            catId: P.catId,
                            isRoot: !0,
                            isTitle: !1,
                            position: B.length + S
                          }), null === (f = P.children) || void 0 === f ? void 0 : f.length)
                          for (U = 0, V = P.children; U < V.length; U++) N = V[U], k[N].productIds.length && (A = {
                            name: k[N].name,
                            catId: N,
                            isRoot: !1,
                            father: P.catId,
                            position: B.length + S,
                            isTitle: !0
                          }, R.push(A), B.push.apply(B, k[N].productIds.map((function(t) {
                            return {
                              uuid: w++,
                              type: "product",
                              isLoaded: !1,
                              productId: t
                            }
                          }))), S++)
                      } else A = {
                        name: P.name,
                        catId: P.catId,
                        isRoot: !0,
                        position: B.length + S,
                        isTitle: !0
                      }, R.push(A), B.push.apply(B, k[P.catId].productIds.map((function(t) {
                        return {
                          uuid: w++,
                          type: "product",
                          isLoaded: !1,
                          productId: t
                        }
                      }))), S++
                    } if (R.forEach((function(t) {
                      t.isTitle && B.splice(t.position, 0, {
                        uuid: w++,
                        type: "category",
                        categoryId: t.catId
                      })
                    })), k.all = {
                      name: "全部",
                      isLoaded: !1,
                      productIds: []
                    }, B.push({
                      uuid: w++,
                      type: "category",
                      categoryId: "all"
                    }), R.push({
                      name: "全部",
                      catId: "all",
                      isRoot: !0,
                      position: B.length - 1,
                      isTitle: !0
                    }), this.setData({
                      categoryMap: k
                    }), !T.length) return this.setData({
                    categorys: [],
                    initError: !1,
                    loading: !1
                  }), this.onTapAll(), [2];
                  if (K = T[0].catId, W = null === (v = D.view.categorys[0]) || void 0 === v ? void 0 : v[K], q = "", j = (null === (m = null == W ? void 0 : W.children) || void 0 === m ? void 0 : m.length) ? W.children : "")
                    for (F = 0, Y = j; F < Y.length; F++)
                      if (Q = Y[F], null === (I = null === (L = null === (C = null === (y = D.view.categorys) || void 0 === y ? void 0 : y[1]) || void 0 === C ? void 0 : C[Q]) || void 0 === L ? void 0 : L.productId) || void 0 === I ? void 0 : I.length) {
                        q = Q;
                        break
                      } this._setCurrentCatL2Name(W), z = void 0, q && (z = D.view.categorys[1][q]), i.append(B), this.getProductListDetail(0, 16), this.setData({
                    categorys: D.view.categorys,
                    rootCategorys: T,
                    initError: !1,
                    loading: !1,
                    currentCatL1: W.catId,
                    currentCatL2: {
                      catId: q,
                      name: null == z ? void 0 : z.name
                    }
                  }), this._updateCategorySelectStatus(W.catId), (null == B ? void 0 : B.length) < 8 && this.onTapAll(!1)
                } else this.setData({
                  categorys: [],
                  initError: !1,
                  loading: !1
                }), this.onTapAll();
                return [3, 3];
              case 2:
                return X = r.sent(), s.reporter.addReport({
                  event_name: "getCategoryError",
                  key: "errcode",
                  ext_key: "loadCategory",
                  detail: {
                    errcode: X
                  }
                }), s.reporter.send(), this.data.categorys.length || this.setData({
                  initError: !0,
                  loading: !1
                }), console.error(X), [3, 3];
              case 3:
                return [2]
            }
          }))
        }))
      },
      _updateShopCart: function(t) {
        V && (V.data.isNeedForceUpdate = t, V.updateCart())
      },
      onScroll: function(t) {
        if (!(Date.now() - q < 100)) {
          q = Date.now();
          var e = t.detail.scrollTop;
          if (this.data.isTapCatScroll) this.data.isTapCatScroll = !1;
          else {
            if (this._getCurrentSelectedCat(), this.data.allCategorys.selected) {
              if (this._isLocked() || x.isBottom) return;
              if (e >= this._getCtxListHeight() - 1.5 * this.data.contentHeight) return void this.loadNextPageProductList()
            }
            if (i.getList().filter((function(t) {
                var e, r;
                return "product" === t.type ? null === (e = E[t.productId]) || void 0 === e ? void 0 : e.isLoaded : null === (r = E[t.categoryId]) || void 0 === r ? void 0 : r.isLoaded
              })).length !== B.length) {
              var r = this.data.contentHeight;
              if (0 === O.currentScroll) e - O.currentScroll + r / 2 >= O.currentListHeight / 2 && (O.currentScroll = e, this.getProductListDetail(W, 16));
              else if (Math.abs(e - O.currentScroll) + r >= O.currentListHeight / 2)
                if (e - O.currentScroll > 0) O.currentScroll = e, this.getProductListDetail(W, 16);
                else {
                  if (O.currentScroll = e, 0 === Math.max(W - 32, 0)) return;
                  this.getProductListDetail(Math.max(W - 32, 0), 16)
                }
            }
          }
        }
      },
      _getCurrentSelectedCat: function() {
        var t, e, r;
        if (null === (t = this.data.categorys) || void 0 === t ? void 0 : t.length) {
          var o = i.getScrollTop() + O.titleHeight,
            n = -1,
            a = R.filter((function(t) {
              return t.isTitle
            }));
          if (o >= this._getCtxListItemTopHeight(a[a.length - 1])) n = a.length - 1;
          else
            for (var s = 0; s < a.length; s++) {
              var u = a[s] ? this._getCtxListItemTopHeight(a[s]) : 0,
                d = a[s + 1] ? this._getCtxListItemTopHeight(a[s + 1]) : 0;
              if (o >= u && o < d) {
                n = s;
                break
              }
            }
          if (null == a ? void 0 : a[n])
            if (null == a ? void 0 : a[n].isRoot) this.data.currentCatL1 !== a[n].catId && (this._updateCateMenuStatus(a[n].catId), this.setData({
              targetScrollLeft: 0
            }));
            else {
              var c = a[n].father;
              if (this.data.currentCatL1 !== c && (this._updateCateMenuStatus(c), this.setData({
                  targetScrollLeft: 0
                })), a[n].catId === (null === (e = this.data.currentCatL2) || void 0 === e ? void 0 : e.catId)) return;
              this.setData({
                currentCatL2: {
                  catId: a[n].catId,
                  name: null === (r = a[n]) || void 0 === r ? void 0 : r.name
                }
              }), this._setCat2MenuScroll()
            }
        }
      },
      _setCat2MenuScroll: function() {
        var t, e, r = this;
        (null === (t = this.data.currentCatL2) || void 0 === t ? void 0 : t.catId) && this.createSelectorQuery().select("#cat" + (null === (e = this.data.currentCatL2) || void 0 === e ? void 0 : e.catId)).boundingClientRect((function(t) {
          if (t) {
            var e = (null == t ? void 0 : t.left) + r.data.targetScrollLeft;
            r.setData({
              targetScrollLeft: e < 408 * r.data.ratio ? 0 : Math.max(e - 416 * r.data.ratio, 0)
            })
          }
        })).exec()
      },
      _updateCateMenuStatus: function(t) {
        var e, r;
        this._updateCategorySelectStatus(t), this._setCurrentCatL2Name(null === (r = null === (e = D.view.categorys) || void 0 === e ? void 0 : e[0]) || void 0 === r ? void 0 : r[t])
      },
      _getCurrentListHeight: function(t) {
        var e = t.filter((function(t) {
            return "category" !== t.type
          })),
          r = t.filter((function(t) {
            return "category" === t.type
          }));
        return O.itemHeight * e.length + O.titleHeight * r.length
      },
      _getCtxListHeight: function() {
        return i.getTotalHeight()
      },
      _getCtxListItemTopHeight: function(t) {
        var e;
        return t ? (null === (e = i.getBoundingClientRect(t.position)) || void 0 === e ? void 0 : e.top) || 0 : (console.error("getCtxListItemTopHeight error!"), 0)
      },
      getProductListDetail: function() {
        for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
        for (var r = !0, o = 0, i = M; o < i.length; o++) {
          var n = i[o];
          if (n[0] === t[0] && n[1] === t[1]) {
            r = !1;
            break
          }
        }
        r && (M.push(t), F || this._invockReqStack())
      },
      _invockReqStack: function() {
        return e(this, void 0, void 0, (function() {
          var t;
          return r(this, (function(e) {
            switch (e.label) {
              case 0:
                if (F = !0, !M.length) return [3, 3];
                e.label = 1;
              case 1:
                return M.length ? (t = M.pop(), [4, this.getProductList.apply(this, t)]) : [3, 3];
              case 2:
                return e.sent(), [3, 1];
              case 3:
                return F = !1, [2]
            }
          }))
        }))
      },
      getProductList: function(n, a) {
        return e(this, void 0, void 0, (function() {
          var e, s, u, d, c, l, h = this;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return r.trys.push([0, 2, , 3]), (e = B.slice(n, n + a)).length ? (s = Array.from(new Set(e.filter((function(t) {
                  var e;
                  return "category" !== t.type && !(null === (e = E[t.productId]) || void 0 === e ? void 0 : e.isLoaded)
                }))))).length ? [4, this._batchGetSPUInfo(s.map((function(t) {
                  return t.productId
                })))] : (O.currentListHeight = 2 * this.data.contentHeight, W = n + a, [2]) : [2];
              case 1:
                if (null == (u = r.sent()) ? void 0 : u.length) {
                  if (d = e.map((function(e) {
                      for (var r = 0, o = u; r < o.length; r++) {
                        var i = o[r];
                        if ("product" === e.type && e.productId === i.productKey.productId) return t(t({}, e), {
                          isLoaded: !0
                        })
                      }
                      return t({}, e)
                    })), B.splice.apply(B, o([n, a], d)), this.data.isUpdateCtx = !0, i.update(n, d, (function() {
                      h.data.isUpdateCtx = !1
                    })), setTimeout((function() {
                      h.data.isUpdateCtx && i.forceUpdate()
                    }), 300), O.currentListHeight = this._getCurrentListHeight(d), W = n + a, !(c = !(!this.data.isTapCatScroll && 0 !== n))) return [2];
                  this._updateCatListCnt(null == V ? void 0 : V.data.cartList, c, n, d.map((function(t) {
                    if ("product" === t.type) {
                      var e = E[t.productId];
                      if (e && e.isLoaded) return e.vm
                    }
                  })))
                }
                return [3, 3];
              case 2:
                return l = r.sent(), console.error(l), [3, 3];
              case 3:
                return [2]
            }
          }))
        }))
      },
      _setCurrentCatL2Name: function(t) {
        var e, r = [];
        (null === (e = null == t ? void 0 : t.children) || void 0 === e ? void 0 : e.length) && t.children.forEach((function(t) {
          var e, o;
          (null === (o = null === (e = D.view.categorys[1][t]) || void 0 === e ? void 0 : e.productId) || void 0 === o ? void 0 : o.length) && r.push({
            name: D.view.categorys[1][t].name,
            catId: D.view.categorys[1][t].catId
          })
        })), this.setData({
          currentCatL2Names: r
        })
      },
      onTapCategoryItem: function(t) {
        var o;
        return e(this, void 0, void 0, (function() {
          var e, i, n, a, s, u, d, c;
          return r(this, (function(r) {
            if (!(null === (o = this.data.categorys) || void 0 === o ? void 0 : o.length)) return [2];
            if (e = t.currentTarget.dataset.catid, this.data.isLoadingProduct || e === this.data.currentCatL1) return [2];
            for (this.setData({
                isShowAllCateL2: !1
              }), i = 0, n = this.data.topCatHeight, a = 0, s = 0; s < R.length; s++)
              if (u = R[s].position, R[s].catId === e) {
                this.data.isTapCatScroll = !0, d = this._getCtxListItemTopHeight(R[s + 1]), c = this._getCtxListItemTopHeight(R[s]), a = R[s].isTitle ? c - n : d - O.titleHeight / 3 - n, i = u, this.setData({
                  targetScrollTop: a
                }), R[s].isTitle || (this.setData({
                  currentCatL2: {
                    catId: R[s + 1].catId,
                    name: R[s + 1].name
                  }
                }), i = R[s + 1].position);
                break
              } return this._updateCateMenuStatus(e), this.getProductListDetail(Math.max(0, i - 8), 16), [2]
          }))
        }))
      },
      _batchGetSPUInfo: function(t) {
        return e(this, void 0, void 0, (function() {
          var e, o, i;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                this.setData({
                  isLoadingProduct: !0
                }), e = {
                  productKeys: t.map((function(t) {
                    return {
                      productId: t
                    }
                  })),
                  needProductSkus: 0,
                  needStock: 1
                }, r.label = 1;
              case 1:
                return r.trys.push([1, 3, , 4]), [4, a.default.batchGetSPUInfo(e)];
              case 2:
                if (o = r.sent(), this.setData({
                    isLoadingProduct: !1
                  }), 0 !== o.errcode) throw new Error(o.errmsg);
                return !o.products || o.products.length <= 0 ? (this.setData({
                  products: [],
                  loadProductErr: !1
                }), [2, []]) : x.updateCategoryProductList(o.products) ? (x.productList.forEach((function(t) {
                  E[t.productId] = {
                    isLoaded: !0,
                    vm: t
                  }
                })), this.setData({
                  productMap: E,
                  loadProductErr: !1
                }), [2, x.productList]) : (this.setData({
                  products: [],
                  loadProductErr: !0
                }), [2, []]);
              case 3:
                return i = r.sent(), this.setData({
                  loadProductErr: !0,
                  isLoadingProduct: !1
                }), console.error(i), [2, []];
              case 4:
                return [2]
            }
          }))
        }))
      },
      _showToast: function(t, e, r) {
        void 0 === e && (e = "none"), void 0 === r && (r = 2e3), wx.showToast({
          title: t,
          icon: e,
          duration: r
        })
      },
      _updateCategorySelectStatus: function(t) {
        for (var e = this.data.rootCategorys, r = -1, o = 0; o < e.length; o++) {
          if (e[o].catId === t) {
            r = o;
            break
          }
        }
        this.setData({
          rootCategorys: e,
          rootCategorysActiveIndex: r,
          "allCategorys.selected": "all" === t,
          currentCatL1: t
        })
      },
      onOpenSkuPop: function(e) {
        var r, o, n, a;
        if (this._checkSkuBuyLimit()) {
          for (var s, u = e.detail.productId, d = i.getList(), c = 0; c < d.length; c++) {
            var l = d[c];
            if (l && "product" === l.type && l.productId === u) {
              var h = E[l.productId];
              if (h && h.isLoaded) {
                (s = h).vm.productSkus = e.detail.productSkus, i.update(c, [l]);
                break
              }
            }
          }
          if (s) {
            var p = e.detail.productSkus,
              g = e.detail.selectedSku,
              f = s.vm.isLimitedDiscountProduct && (null === (r = s.vm.limitedDiscountProductView) || void 0 === r ? void 0 : r.isDuringValidTime);
            this.setData({
              sku: t(t({}, this.data.sku), {
                skuPopOpen: !0,
                productSkus: p,
                selectedSku: g,
                productId: u,
                title: s.vm.title,
                limitedDiscountSkus: f && (null === (a = null === (n = null === (o = s.vm.limitedDiscountInfo) || void 0 === o ? void 0 : o.limitedDiscountTask) || void 0 === n ? void 0 : n.limitedDiscountSkuInfo) || void 0 === a ? void 0 : a.limitedDiscountSkuList) || []
              })
            })
          }
        }
      },
      onSkuPopLoadProduct: function(t) {
        return e(this, void 0, void 0, (function() {
          var e, o, i, n;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                e = t.detail.productId, r.label = 1;
              case 1:
                return r.trys.push([1, 3, , 4]), o = {
                  productKey: {
                    productId: e
                  }
                }, [4, a.default.getProduct(o)];
              case 2:
                if (0 !== (i = r.sent()).errcode) throw s.reporter.addReport({
                  event_name: "getProductError",
                  key: "errcode",
                  page: "offlineStore",
                  err_code: i.errcode,
                  detail: {
                    productId: e,
                    errcode: i.errcode
                  }
                }), new Error(i.errmsg);
                return i.product && this.setData({
                  "sku.productSkus": i.product.productSkus
                }), [3, 4];
              case 3:
                return n = r.sent(), console.log(n), [3, 4];
              case 4:
                return [2]
            }
          }))
        }))
      },
      _checkSkuBuyLimit: function() {
        return !(V && V.data.buyList.length >= f.MAX_SKU_NUM) || (wx.showToast({
          title: "最多选择" + f.MAX_SKU_NUM + "个商品",
          icon: "none",
          duration: 2e3
        }), !1)
      },
      onTapCatL2: function(t) {
        var e = t.target.dataset.id;
        if (e) {
          for (var r = "", o = this.data.topCatHeight, i = 0; i < R.length; i++)
            if (R[i].catId === e) {
              r = R[i].name, this.setData({
                targetScrollTop: this._getCtxListItemTopHeight(R[i]) - o,
                isTapCatScroll: !0
              }), this.getProductListDetail(Math.max(0, R[i].position - 7), 16);
              break
            } this.setData({
            currentCatL2: {
              catId: e,
              name: r
            },
            "allCategorys.selected": !1
          })
        }
      },
      onTapOpenAllCatL2: function() {
        this.setData({
          isShowAllCateL2: !0
        })
      },
      onTapCloseAllCatL2: function() {
        this.setData({
          isShowAllCateL2: !1
        })
      },
      getShopCoupons: function() {
        return e(this, void 0, void 0, (function() {
          var t, e, o;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return r.trys.push([0, 2, , 3]), [4, a.default.getShopCoupons()];
              case 1:
                return 0 !== (t = r.sent()).errcode ? (s.reporter.addReport({
                  event_name: "getShopCouponsError",
                  key: "errcode",
                  detail: {
                    resp: t
                  }
                }), s.reporter.send()) : (e = [], t.coupons && (e = H.getUserCouponInfo(t)), this.setData({
                  coupons: e
                })), [3, 3];
              case 2:
                return o = r.sent(), s.reporter.addReport({
                  event_name: "getShopCouponsError",
                  key: "catchError",
                  detail: {
                    errcode: o
                  }
                }), s.reporter.send(), console.log("error", o), [3, 3];
              case 3:
                return [2]
            }
          }))
        }))
      },
      _canShowToast: function(t) {
        return t !== U.PROMOTE_TYPE_LUCKY
      },
      _reportCgiRtnErr: function(t, e, r) {
        s.reporter.addReport({
          event_name: t,
          key: "errcode",
          err_code: e,
          detail: r || {}
        }), s.reporter.send()
      },
      receiveCoupon: function(t) {
        var o, i, n, s, u;
        return e(this, void 0, void 0, (function() {
          var e, d, c, l, h, p, g;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                if (e = t.target.dataset.coupen, d = void 0 === e ? {} : e, A || N) return [2];
                if (N = !0, A = !0, setTimeout((function() {
                    N = !1
                  }), K), "{}" === JSON.stringify(d)) return [2];
                c = {
                  couponId: null === (o = null == d ? void 0 : d.couponKey) || void 0 === o ? void 0 : o.couponId
                }, 5 === (null === (i = null == d ? void 0 : d.promoteInfo) || void 0 === i ? void 0 : i.promoteType) && this.data.ticket && (c.receiveExtinfo = {
                  value: this.data.ticket,
                  type: m.CouponReceiveExtType.COUPON_RECEIVE_EXT_GUIDE_TICKET
                }), l = {
                  couponId: null === (n = null == d ? void 0 : d.couponKey) || void 0 === n ? void 0 : n.couponId,
                  result: 0,
                  actionScene: 2,
                  productId: "",
                  ticket: this.data.ticket
                }, r.label = 1;
              case 1:
                return r.trys.push([1, 3, , 4]), [4, a.default.receiveCoupon(c)];
              case 2:
                return 0 !== (h = r.sent()).errcode ? (p = h.errmsg || "领取异常，重新试试或检查网络", 109103 === h.errcode ? p = "不可再领，已达领取上限" : 109101 === h.errcode ? p = "券库存不足，无法领取" : 109100 === h.errcode ? p = "领取失败，优惠券已失效" : 104e3 === h.errcode && (K = 3e3, p = "失手没抢到，重新再试试"), this._showToast(p), b(l), this._reportCgiRtnErr("ReceiveCouponCgiRtnErr", h.errcode, {
                  query: c
                })) : (this._canShowToast(null === (u = null === (s = null == d ? void 0 : d.couponInfo) || void 0 === s ? void 0 : s.promoteInfo) || void 0 === u ? void 0 : u.promoteType) && this._showToast("已加入\r\n微信卡包", "success", 1e3), b(Object.assign(l, {
                  result: 1,
                  userCouponId: h.userCouponId
                }))), A = !1, [3, 4];
              case 3:
                return g = r.sent(), console.error("receiveCoupon error", g), wx.hideLoading(), A = !1, this._showToast("领取异常，重新试试或检查网络"), b(l), this._reportCgiRtnErr("ReceiveCouponCatchErr", 0, g), [3, 4];
              case 4:
                return [2]
            }
          }))
        }))
      },
      onTapUsrCenter: function() {
        this.setData({
          currentTab: "2"
        })
      },
      onTapBackToHome: function() {
        this.setData({
          currentTab: "0"
        })
      },
      getBatchCoupons: function(t) {
        return e(this, void 0, void 0, (function() {
          var e, o, i;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                e = {
                  products: v.default.getProductCouponQuery(t),
                  promoteTypeList: [1, 7, 8]
                }, r.label = 1;
              case 1:
                return r.trys.push([1, 3, , 4]), [4, a.default.getProductCoupons(e)];
              case 2:
                return 0 !== (o = r.sent()).errcode ? (s.reporter.addReport({
                  event_name: "homeProductCouponListError",
                  key: "errcode",
                  detail: {
                    errcode: o.errcode
                  }
                }), s.reporter.send(), [2, t]) : (i = H.getProductId2CouponObj(o.cwpList), [2, t.map((function(t) {
                  return t.coupons = i[t.productKey.productId], t
                }))]);
              case 3:
                return r.sent(), console.error("getBatchCoupons failed !!!", e), [3, 4];
              case 4:
                return [2, t]
            }
          }))
        }))
      },
      onHeadSwiperChange: function(t) {
        var e = t.detail.current;
        this.setData({
          bannerCurrentIndex: e
        });
        var r = this.data.banners[e];
        if (r) {
          var o = r.bannerId;
          P({
            bannerId: o,
            action: 1
          })
        }
      },
      handleTapBanner: function(t) {
        var e, r = (null === (e = null == t ? void 0 : t.currentTarget) || void 0 === e ? void 0 : e.dataset).banner,
          o = r.linkId,
          i = r.type,
          n = r.bannerId;
        P({
          bannerId: n,
          type: 2
        });
        var a = S[Number(i)];
        if (a && "0" !== o) {
          var s = a + o;
          I.default.getAppWx().navigateTo({
            url: s,
            success: function() {},
            fail: function(t) {
              console.log("跳转banner失败", t)
            }
          })
        }
      },
      onTapShowAllCoupons: function() {
        this.setData({
          openCouponDialog: !0
        })
      }
    }
  });
exports.OfflineStoreComponent = Y.component;