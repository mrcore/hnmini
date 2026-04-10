var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, i = arguments.length; r < i; r++)
        for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, i) {
    return new(r || (r = Promise))((function(o, a) {
      function n(e) {
        try {
          d(i.next(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        try {
          d(i.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function d(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(n, s)
      }
      d((i = i.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, i, o, a, n = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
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
          for (; n;) try {
            if (r = 1, i && (o = 2 & a[0] ? i.return : a[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, a[1])).done) return o;
            switch (i = 0, o && (a = [2 & a[0], o.value]), a[0]) {
              case 0:
              case 1:
                o = a;
                break;
              case 4:
                return n.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                n.label++, i = a[1], a = [0];
                continue;
              case 7:
                a = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (!(o = n.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  n = 0;
                  continue
                }
                if (3 === a[0] && (!o || a[1] > o[0] && a[1] < o[3])) {
                  n.label = a[1];
                  break
                }
                if (6 === a[0] && n.label < o[1]) {
                  n.label = o[1], o = a;
                  break
                }
                if (o && n.label < o[2]) {
                  n.label = o[2], n.ops.push(a);
                  break
                }
                o[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            a = t.call(e, n)
          } catch (e) {
            a = [6, e], i = 0
          } finally {
            r = o = 0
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
var i = require("../../libs/cgi"),
  o = require("../../viewModels/product/productDetailVM"),
  a = require("../../viewModels/shoppingCartVM"),
  n = require("../../behaviors/navigateData"),
  s = require("../../behaviors/commonBehavior"),
  d = require("../../behaviors/commentBehavior"),
  u = require("../../libs/authorize"),
  c = require("../../libs/reporter"),
  l = require("../../libs/actionReport/commonReport"),
  h = require("../../libs/logger/index"),
  p = require("../../config/global"),
  f = require("../../config/pluginDevConfig"),
  g = require("../productDetail/poster/limitedDiscount"),
  v = require("../../libs/wxReport/index"),
  m = require("../../libs/wxReport/product/index"),
  S = require("../../libs/wxReport/constant"),
  I = require("../productDetail/logic/delivery"),
  y = require("../productDetail/report/wego"),
  w = require("../../behaviors/productDetailExpress"),
  D = require("../productDetail/tool/config"),
  k = require("../../behaviors/wholeStoreOpenBehavior"),
  P = require("../productShare/store/shareStore"),
  T = require("../../viewModels/offlineTmp/offlineTmp"),
  _ = require("../../common/utils/enmu"),
  b = require("../productDetail/tool/index"),
  C = require("../../libs/mpClose"),
  x = require("../../libs/request/productMinorRequest/cgi"),
  L = require("../../libs/request/base/reportClickStream"),
  O = l.default.getLogidReporter(20719),
  E = l.default.getLogidReporter(20720),
  R = l.default.getLogidReporter(21269),
  A = l.default.getLogidReporter(21376),
  H = l.default.getLogidReporter(21756),
  M = null;
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [n.default, s.default, w.default, d.default, k.default],
  limitedDiscountPoster: null,
  data: {
    productId: "",
    navbar: {
      title: ""
    },
    navBgColor: "rgba(255,255,255,1)",
    isLoading: !0,
    salePriceText: [],
    marketPriceText: [],
    product: void 0,
    headSwiper: [],
    sendTime: "",
    offShelf: !1,
    showHomeIcon: !1,
    defaultImg: null,
    authDialogOpen: !1,
    hasAuth: !1,
    actionLoad: {},
    initError: !1,
    previewImage: [],
    deleted: !1,
    isPreview: !1,
    handlingBuy: !1,
    upShoppingCartLoading: !1,
    openCouponDialog: !1,
    couponPrice: 0,
    couponInfo: {
      showDiscountedPrice: !1
    },
    isShareTimeLine: !1,
    insuranceInfo: {
      show: !1,
      price: ""
    },
    jumpSrc: "common",
    reportQuery: {
      productId: "",
      skuId: "",
      roomId: "",
      widgetId: "",
      limitedDiscount: 0,
      ticket: "",
      source: "",
      imgType: "",
      imageId: "",
      shareType: "",
      enterTime: 0,
      tempType: 1
    },
    serviceDialogOpen: !1,
    currentHeadSwiperIndex: 0,
    headVideo: "",
    prerenderReportQuery: {
      eventTime: 0,
      isPreRender: 0
    },
    _lat: null,
    _lng: null,
    deliveryInfo: {
      deliveryType: "",
      deliveryTypeTxt: [],
      multipleDeliveryType: "",
      deliveryTemplate: null
    },
    _deliveryExpressFee: null,
    _addressInfo: null,
    showDelivery: !0,
    pickupAddressInfo: [],
    pickupAddressId: "",
    backHomePath: p.default.backHomePath,
    isFirstPage: !1,
    hasChooseAddressInfo: !1,
    isDecoration: !1,
    errTxt: D.ErrorMsg.default,
    isLimited: !1,
    _pageName: "offlineTplProductDetail",
    cntCtrlOption: {
      count: 0,
      limit: 0,
      disabled: !1
    },
    sku: {
      skuPopOpen: !1,
      productSkus: null,
      selectedSku: [],
      selectedSkuLength: 0
    },
    maxShopCartHeight: 800,
    fixSkuSelect: !1,
    statusBarHeight: 0,
    ios: !1,
    ratio: 1,
    showProductDetailShare: !0,
    showNormalShare: !0,
    showNormalShareText: !0,
    shareDialogOpen: !1,
    enterOptionScene: 0,
    goodsRecommendScrollHeight: 0,
    goodsRecommendInVisibleArea: !1
  },
  deliveryDataResp: {},
  getOfflineStoreInfo: function() {
    return t(this, void 0, void 0, (function() {
      var e, t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return [4, x.GetOfflineStoreInfo()];
          case 1:
            return 0 === (e = r.sent()).baseResp.errcode && (t = {
              useOffline: !1
            }, e.offlineStoreInfo && e.offlineStoreInfo.useOffline && (t = T.default(e.offlineStoreInfo)), console.log("shopTmpStoreInfo", t), wx.setStorageSync("SHOP_ADDRESS_INFO", t)), [2]
        }
      }))
    }))
  },
  onLoad: function(e) {
    var i;
    return t(this, void 0, void 0, (function() {
      var t, a, n, s, d, u, c, g, v, m, S, I, w;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            this.vm = new o.default;
            try {
              C.checkMpClose(C.pageMap.productDetail), t = wx.getStorageSync("SHOP_ADDRESS_INFO"), console.log("shopTmpStoreInfo", t, e), this.setData({
                offlineStoreInfo: t
              }), this.getOfflineStoreInfo(), a = e.isVoucher, n = void 0 === a ? "" : a, this.setData({
                isVoucher: !!n,
                productId: e.productId
              }), this.isOfflineStore(t, !!n), L.default({
                extParam: JSON.stringify(e),
                interfaceName: "offlineProductDetail_show"
              })
            } catch (e) {
              console.error(e)
            }
            return this.setData({
              isDecoration: f.default.isDecoration,
              showProductDetailShare: f.default.showProductDetailShare
            }), console.log("[productDetail options]", l.default.getPath()[1]), h.default.log("[productDetail options]", this.options), l.default.setSessionParams(this.options), l.default.sessionParams.queryId || l.default.setSessionParams({
              queryId: l.default.getPath()[1]
            }), e.productId && b.checkProductValid(e.productId) ? (s = null === (i = e.productId) || void 0 === i ? void 0 : i.trim(), d = e.mode && "preview" === e.mode, this.setData({
              productId: s,
              isPreview: d,
              actionLoad: {
                productId: s + ""
              },
              "reportQuery.productId": s
            }), u = wx.getSystemInfoSync(), c = u.windowWidth, g = u.screenHeight, v = c / 750, this.setData({
              maxShopCartHeight: g / v * .75,
              ratio: v
            }), m = this, wx.getSystemInfo({
              success: function(e) {
                var t = !!(e.system.toLowerCase().search("ios") + 1);
                m.setData({
                  statusBarHeight: (t ? 44 : 48) + e.statusBarHeight - 1
                }), console.log(e.statusBarHeight)
              }
            }), this.data.isPreview && (wx.hideShareMenu(), this.setData({
              firstLoad: !0
            })), void 0 !== e.room_id && this.setData({
              "reportQuery.roomId": e.room_id
            }), e.ticket ? (this.setData({
              "reportQuery.ticket": e.ticket
            }), [4, this.reportGuideTicket(e.ticket)]) : [3, 2]) : [3, 3];
          case 1:
            r.sent(), h.default.log("pass ticket, value: " + e.ticket), y.reportProductIdGuideTicket(e), r.label = 2;
          case 2:
            return (e.imgType || e.imageId) && this.setData({
              "reportQuery.imgType": e.imgType || "",
              "reportQuery.imageId": e.imageId || ""
            }), e.shareType && this.setData({
              "reportQuery.shareType": e.shareType || ""
            }), e.recommend && this.setData({
              fromRecommend: !0,
              planId: e.planId
            }), e.unionTicket && this.setData({
              "reportQuery.unionTicket": e.unionTicket || ""
            }), e.splitSku && (this.splitSku = !0), h.default.log("[productDetail query]", e), h.default.log("productId: " + s), [3, 4];
          case 3:
            wx.showToast({
              title: "商品详情页初始化失败，缺少必要参数",
              icon: "none",
              duration: 2e3
            }), y.reportProductIdError(f.default, e), r.label = 4;
          case 4:
            return S = this._isFirstPage(), h.default.log("isFirstPage", this.data.isFirstPage), I = !1, S && !this.data.isPreview && (I = !0), [4, this._checkHasAuth()];
          case 5:
            return w = r.sent(), this.setData({
              windowWidth: wx.getSystemInfoSync().windowWidth,
              showHomeIcon: I,
              isFirstPage: S,
              backHomePath: p.default.backHomePath,
              hasAuth: w
            }), P.default.init(this), [4, this.setCanUseComment()];
          case 6:
            return r.sent(), [2]
        }
      }))
    }))
  },
  getLocation: function() {
    return t(this, void 0, void 0, (function() {
      return r(this, (function(e) {
        return [2, new Promise((function(e, t) {
          wx.getLocation({
            type: "gcj02",
            success: function(t) {
              e(t)
            },
            fail: function(e) {
              console.error("getLocation", e), t(e)
            }
          })
        }))]
      }))
    }))
  },
  getSupportedShippingMethods: function() {
    return t(this, void 0, void 0, (function() {
      var e, t, o, a;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 6, , 7]), [4, i.default.getSupportedShippingMethods()];
          case 1:
            return (e = r.sent()).baseResp && 0 === e.baseResp.errcode ? e.supportedShippingMethods ? (t = 1 === e.supportedShippingMethods.pickup || 1 === e.supportedShippingMethods.sameCity, console.log("supportedShippingMethods>>>", t), t ? [4, this.getLocation()] : [3, 3]) : [3, 3] : [3, 4];
          case 2:
            o = r.sent(), console.log("async getLocation>>>", o), o.latitude && o.longitude && this.setData({
              _lat: o.latitude,
              _lng: o.longitude
            }), r.label = 3;
          case 3:
            return [3, 5];
          case 4:
            y.reportGetSupportedShippingMethodsError(e), r.label = 5;
          case 5:
            return [3, 7];
          case 6:
            return a = r.sent(), y.reportGetSupportedShippingMethodsCatch(a), [3, 7];
          case 7:
            return [2]
        }
      }))
    }))
  },
  refreshPos: function() {
    return t(this, void 0, void 0, (function() {
      var e;
      return r(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), [4, i.default.asyncRefreshUserPos()];
          case 1:
            return t.sent(), [3, 3];
          case 2:
            return e = t.sent(), console.error("刷新位置信息失败", e), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  GetExpressFeeDetail: function() {
    var e, o;
    return t(this, void 0, void 0, (function() {
      var t, a, n, s, d, u, c, l, h, p, f, g, v, m, S, w, D;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            this.data._addressInfo && wx.showLoading({
              title: "加载中"
            }), r.label = 1;
          case 1:
            return r.trys.push([1, 3, 4, 5]), t = {
              expressProductInfo: [{
                templateId: (null === (e = this.data.product) || void 0 === e ? void 0 : e.info).expressInfo.templateId,
                productId: this.data.product && this.data.product.productKey.productId ? this.data.product.productKey.productId : 0
              }],
              lat: this.data._lat,
              lng: this.data._lng
            }, this.data._addressInfo && (t.addressInfo = this.data._addressInfo), [4, i.default.getExpressFeeDetail(t)];
          case 2:
            return a = r.sent(), this.data._addressInfo && wx.hideLoading(), a.baseResp && [0, 400002, 400003].indexOf(a.baseResp.errcode) > -1 ? (this.setData({
              showDelivery: !0
            }), (n = a.deliveryExpressFee.length) && this.setData({
              _deliveryExpressFee: a.deliveryExpressFee[0]
            }), this.deliveryDataResp = a, n > 1 ? (s = this.data.multipleDeliveryType, d = null === (o = this.data.deliveryInfo) || void 0 === o ? void 0 : o.deliveryTypeTxt, 0 === a.deliveryExpressFee.filter((function(e) {
              return I.DeliveryTypeMap[e.shippingMethod] === s
            })).length && (u = I.handleDeliveryArr(a.deliveryExpressFee), c = u.deliveryTypeTxt, l = u.multipleDeliveryType, s = l, d = c), h = I.handlePickupAddressInfo(a, this.data.pickupAddressId), g = h.pickupAddressInfo, v = h.pickupAddressId, p = I.handleDeliveryFee(a, s, v), w = I.handleDeliveryMehtod(a, s, v).deliveryTemplate, this.setData({
              "deliveryInfo.deliveryType": "multi",
              "deliveryInfo.deliveryTypeTxt": d,
              "deliveryInfo.deliveryTemplate": w,
              multipleDeliveryType: s,
              deliveryExpressFeeSelectInfo: p,
              pickupAddressInfo: g,
              pickupAddressId: v
            })) : 1 === n ? (f = I.handlePickupAddressInfo(a, this.data.pickupAddressId), g = f.pickupAddressInfo, v = f.pickupAddressId, m = I.handleDeliveryMehtod(a, void 0, v), S = m.shippingMethodTxt, w = m.deliveryTemplate, this.setData({
              "deliveryInfo.deliveryType": S,
              "deliveryInfo.deliveryTemplate": w,
              pickupAddressInfo: g,
              pickupAddressId: v
            })) : y.reportGetExpressFeeDetailError(a, "catchError", this.data.productId)) : (y.reportGetExpressFeeDetailError(a, "errcode", this.data.productId), this.setData({
              showDelivery: !1
            })), console.log("GetExpressFeeDetail", a), [3, 5];
          case 3:
            return D = r.sent(), this.data._addressInfo && wx.hideLoading(), this.setData({
              showDelivery: !1
            }), console.error("获取物流信息失败", D), y.reportGetExpressFeeDetailExcpition(D), [3, 5];
          case 4:
            return this.calcHeight(), [7];
          case 5:
            return [2]
        }
      }))
    }))
  },
  onShow: function() {
    var e = this;
    this.refreshPos();
    var t = Math.floor((new Date).getTime());
    if (this.setData({
        "reportQuery.enterTime": t
      }), h.default.log("onShow eventTime:", t), l.default.rememberContext) l.default.rememberContext = !1;
    else {
      1154 === l.default.innerOptions.scene && this._handleShareTimeLine();
      var r = wx.getEnterOptionsSync(),
        i = r.scene;
      h.default.log(">>>>enterOptionScene>>>>", r), this.setData({
        enterOptionScene: i
      }), this.data.isPreview && !this.data.firstLoad && this.setData({
        showHomeIcon: !0
      }), setTimeout((function() {
        e.getShopUserInfo()
      }), 0), Promise.all([this.loadProduct(!this.data.product), this.getSupportedShippingMethods(), new Promise((function(e) {
        e(M ? M.loadShoppingCart(!0) : "init")
      }))]).then((function() {
        e.getRecommendPosition(), e.GetExpressFeeDetail()
      })), 1177 === l.default.scene && this.data.isFirstPage && (this.reportPreRenderData(t), l.default.addInnerOptionsCbs((function() {
        var t = l.default.sceneNoteQuery;
        e.setData({
          prerenderReportQuery: Object.assign(e.data.prerenderReportQuery, t)
        })
      })), p.default.enterPDPageInFinderLive = !0)
    }
  },
  reportPreRenderData: function(t) {
    var r = wx.getLaunchOptionsSync();
    h.default.log("wx.getLaunchOptionsSync res:", r);
    var i = r.prerender ? 1 : 0;
    A(e(e({}, this.data.prerenderReportQuery), {
      isPreRender: i,
      eventTime: t
    }))
  },
  onTapShowAllCoupons: function() {
    this._checkIsShareTimeLine() || this.setData({
      openCouponDialog: !0
    })
  },
  onHide: function() {
    this.vm.clearLimitedDiscountTimer(), v.default(S.default.EVENT_NAME.WXDATA_BROWSE_GOODS, e(e({}, m.default.getBaseProductInfo(this.data.product)), {
      stay_time: (new Date).getTime() - this.data.reportQuery.enterTime
    })), this.setData({
      firstLoad: !1,
      "reportQuery.enterTime": 0,
      shareDialogOpen: !1
    })
  },
  onUnload: function() {
    v.default(S.default.EVENT_NAME.WXDATA_BROWSE_GOODS, e(e({}, m.default.getBaseProductInfo(this.data.product)), {
      stay_time: (new Date).getTime() - this.data.reportQuery.enterTime
    })), this.setData({
      "reportQuery.enterTime": 0
    }), this.vm.reset()
  },
  onShareAppMessage: function(t) {
    var r, i, o, a, n = "button" === t.from ? "share_talk_detail" : "share_talk",
      s = "button" === t.from ? 1 : 2;
    return R(e(e({}, this.data.reportQuery), {
      result: 1,
      widgetId: n
    })), this._wxReportShare({
      share_to: 1,
      share_from: s,
      share_image_url: this.data.defaultImg[0]
    }), this.data.limitedDiscountProductInfo.isLimitedDiscountProduct && (null === (r = this.data.limitedDiscountProductInfo.view) || void 0 === r ? void 0 : r.isDuringValidTime) && this.limitedDiscountPoster ? {
      title: null === (i = this.data.product) || void 0 === i ? void 0 : i.info.title,
      imageUrl: this.limitedDiscountPoster
    } : (null === (o = this.data.product) || void 0 === o ? void 0 : o.info.title) ? {
      title: null === (a = this.data.product) || void 0 === a ? void 0 : a.info.title,
      imageUrl: this.data.defaultImg[0]
    } : (c.reporter.addReport({
      event_name: "shareAppMessageError",
      key: "catchError",
      detail: {
        data: this.data
      }
    }), c.reporter.send(), {})
  },
  onShareTimeline: function() {
    var t, r;
    return (null === (t = this.data.product) || void 0 === t ? void 0 : t.info.title) ? (R(e(e({}, this.data.reportQuery), {
      result: 1,
      widgetId: "share_pyq"
    })), {
      title: null === (r = this.data.product) || void 0 === r ? void 0 : r.info.title,
      imageUrl: this.data.defaultImg[0]
    }) : {}
  },
  updateCouponReviceStatus: function() {
    this.loadProduct(!this.data.product, !1)
  },
  onTapHomeBtn: function() {
    if (this._canHandleGoHome()) {
      wx.reLaunch({
        url: "/pages/index/index",
        fail: function(e) {
          console.log("reLaunch fail", e)
        }
      })
    }
  },
  onHeadSwiperChange: function(e) {
    this.setData({
      currentHeadSwiperIndex: e.detail.current
    })
  },
  reportGuideTicket: function(e) {
    return t(this, void 0, void 0, (function() {
      var t, o;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), [4, i.default.reportGuideTicketClick({
              ticket: e
            })];
          case 1:
            return t = r.sent(), this.setData({
              "reportQuery.source": t.type
            }), l.default.setSessionParams({
              source: t.type
            }), h.default.log("reportTicket success, resp:", t), [3, 3];
          case 2:
            return o = r.sent(), h.default.log("reportGuideTicket error: " + o), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  loadProduct: function(e, o) {
    return void 0 === e && (e = !0), void 0 === o && (o = !0), t(this, void 0, void 0, (function() {
      var t, a, n, s, d, u, l, h, p = this;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            this.setData({
              isLoading: e
            }), r.label = 1;
          case 1:
            return r.trys.push([1, 3, , 4]), t = {
              productKey: {
                productId: this.data.productId
              }
            }, this.data.isPreview && (t.isGetEditData = !0), [4, i.default.getProduct(t)];
          case 2:
            if (0 !== (a = r.sent()).errcode && 108e3 !== a.errcode && 104e3 !== a.errcode) throw a.errcode, this.setData({
              errTxt: "活动太火爆，请稍后再试"
            }), c.reporter.addReport({
              event_name: "getProductError",
              key: "errcode",
              err_code: a.errcode,
              detail: {
                productId: this.data.productId,
                errcode: a.errcode
              }
            }), c.reporter.send(), new Error(a.errmsg);
            if (a.product) this.vm.update(a), n = this.vm.view.product, s = n.offShelf, d = n.saleParam, u = (null == d ? void 0 : d.length) <= 7, this.setDataPro({
              "navbar.title": "商品详情",
              isLoading: !1,
              product: this.vm.view.product,
              headSwiper: this.vm.view.headSwiper,
              salePriceText: this.vm.view.salePriceText,
              marketPriceText: this.vm.view.marketPriceText,
              hasSaleParam: this.vm.view.hasSaleParam,
              defaultImg: a.product.info.headImg,
              offShelf: s || 108e3 === a.errcode,
              showAllSaleParam: u,
              initError: !1,
              couponInfo: this.vm.view.couponInfo,
              btnBuy: {
                disabled: !0,
                show: !0
              },
              btnCart: {
                disabled: !0,
                show: !0
              },
              insuranceInfo: this.vm.view.insuranceInfo,
              headVideo: a.product.info.headVideoInfo && a.product.info.headVideoInfo.length ? a.product.info.headVideoInfo[0] : "",
              limitedDiscountProductInfo: this.vm.view.limitedDiscountProductInfo,
              isLimited: 104e3 === a.errcode,
              couponCodeInfo: this.vm.view.couponCodeInfo,
              showServices: this.vm.view.showServices
            }), M = this.selectComponent("#shopBarWithCart"), console.log("shopBarWithCart", M), this._initSku(), this.data.limitedDiscountProductInfo.isLimitedDiscountProduct && ((l = this.data.limitedDiscountProductInfo.vm).startTimer((function() {
              p.setData({
                "limitedDiscountProductInfo.view": l.view
              }), l.view.showLimitedDiscountStyle || p.loadProduct(!1, !1)
            })), this._drawPoster(), this.setData({
              "reportQuery.limitedDiscount": l.getReportInfo()
            }));
            else {
              if (104e3 === a.errcode) throw this.setData({
                errTxt: "活动太火爆，请稍后再试"
              }), c.reporter.addReport({
                event_name: "getProductError104000",
                key: "errcode",
                err_code: a.errcode,
                detail: {
                  productId: this.data.productId,
                  errcode: a.errcode
                }
              }), new Error(a.errmsg);
              this.setData({
                deleted: !0,
                initError: !1,
                isLoading: !1,
                showHomeIcon: !0
              })
            }
            return [3, 4];
          case 3:
            return h = r.sent(), console.error(">>>>>GetProdcut Error", h), this.setData({
              isLoading: !1,
              initError: !0
            }), [3, 4];
          case 4:
            return o && E(Object.assign(this.data.reportQuery, {
              couponPrice: this.data.couponInfo && this.data.couponInfo.showDiscountedPrice ? 1 : 0
            })), [2]
        }
      }))
    }))
  },
  upShoppingCart: function(e, o) {
    var a;
    return void 0 === o && (o = !0), t(this, void 0, void 0, (function() {
      var t, n;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            this.setData({
              upShoppingCartLoading: !0
            }), t = !1, r.label = 1;
          case 1:
            return r.trys.push([1, 3, , 4]), [4, i.default.upShoppingCart(e)];
          case 2:
            if (0 !== (n = r.sent()).errcode && 108001 !== n.errcode && 1e5 !== n.errcode) throw c.reporter.addReport({
              event_name: "upShoppingCartError",
              key: "errcode",
              err_code: n.errcode,
              detail: {
                query: e,
                errcode: n.errcode
              }
            }), c.reporter.send(), new Error(String(n.errcode));
            return 0 === n.errcode ? (o || this._showToast("已加入购物袋", "success"), t = !0, M.updateCart(!0)) : 108001 === n.errcode ? (null === (a = n.checkList) || void 0 === a ? void 0 : a.length) && n.checkList[0].inCart ? wx.showToast({
              title: "已加入购物袋",
              icon: "success",
              duration: 2e3
            }) : wx.showToast({
              title: "添加失败，库存不足",
              icon: "none",
              duration: 2e3
            }) : 1e5 === n.errcode && this._showToast("暂无购买权限"), [3, 4];
          case 3:
            return r.sent(), this._showToast("添加失败"), [3, 4];
          case 4:
            return this.setData({
              upShoppingCartLoading: !1
            }), [2, t]
        }
      }))
    }))
  },
  onShare: function() {
    P.default.setProductImgMap(this.vm.view), this.setData({
      shareDialogOpen: !0
    })
  },
  handleShare: function(e) {
    var t, r = (null === (t = e.detail) || void 0 === t ? void 0 : t.type) || 1;
    wx.setStorageSync(_.cacheKey.shareCurrentTab, r), wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/productShare/productShare?productId=" + this.data.productId
    })
  },
  cancelShare: function() {
    this.setData({
      shareDialogOpen: !1
    })
  },
  getShopUserInfo: function() {
    var e;
    return t(this, void 0, void 0, (function() {
      var t, i, o, a, n;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return t = wx.getAccountInfoSync(), i = t.miniProgram.appId, [4, x.GetShopUserInfo({
              appId: i
            })];
          case 1:
            return o = r.sent(), console.log(o, "--------------"), 0 === o.errcode && (a = !0, n = !0, (null === (e = o.userInfo) || void 0 === e ? void 0 : e.isShopStaff) && (a = !1, n = !1), this.setData({
              showNormalShare: a,
              showNormalShareText: n
            })), [2]
        }
      }))
    }))
  },
  onOpenSkuPop: function() {
    return t(this, void 0, void 0, (function() {
      return r(this, (function(e) {
        return this._checkProductCanBuyStatus() ? (this.setData({
          "sku.skuPopOpen": !0
        }), this.reportClick("offlineTemp_selectSku", "plural"), console.log("[onOpenSkuPop]", this.data.sku), [2]) : [2]
      }))
    }))
  },
  onTapAddCart: function() {
    var e, i, o, a;
    return t(this, void 0, void 0, (function() {
      var t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return !this._checkProductCanBuyStatus() || this.data.upShoppingCartLoading ? [2] : this._checkHasAuth() ? [3, 1] : (this.setData({
              authDialogOpen: !0
            }), [3, 3]);
          case 1:
            return t = this._getUpShoppingCartQuery(), [4, this.upShoppingCart(t, !1)];
          case 2:
            r.sent() && this.setData({
              "cntCtrlOption.count": 1
            }), O({
              result: 1,
              actionScene: 2,
              productId: this.data.productId,
              skuId: (null === (a = null === (o = null === (i = null === (e = this.data.product) || void 0 === e ? void 0 : e.productSkus) || void 0 === i ? void 0 : i[0]) || void 0 === o ? void 0 : o.skuKey) || void 0 === a ? void 0 : a.skuId) || "",
              couponPrice: 0,
              productSource: "",
              tempType: 1,
              skuNum: "single"
            }), r.label = 3;
          case 3:
            return [2]
        }
      }))
    }))
  },
  onCntChange: function(e) {
    var t = this.data.cntCtrlOption,
      r = e.detail.count,
      i = t.count;
    if (r > i ? this.reportClick("offlineTemp_add", "single") : this.reportClick("offlineTemp_minus", "single"), !(r === i || r > t.limit)) {
      this.setData({
        "cntCtrlOption.count": r
      });
      var o = this._getUpShoppingCartQuery({
        count: r,
        oldCount: i
      });
      this.upShoppingCart(o)
    }
  },
  onCtnUnvalidate: function(e) {
    var t = this,
      r = e.detail,
      i = r.type,
      o = r.limit,
      a = this.data.cntCtrlOption.count;
    if ("LOWER_ZERO" !== i) "EXCEED_LIMIT" === i && (a !== o && this.setData({
      "cntCtrlOption.count": o
    }, (function() {
      var e = t._getUpShoppingCartQuery({
        count: o,
        oldCount: a
      });
      t.upShoppingCart(e)
    })), this._showToast("库存不足, 剩余" + o + "件")), "DISABLED" === i && this._checkProductCanBuyStatus();
    else {
      if (this.data.upShoppingCartLoading) return;
      this.setData({
        "cntCtrlOption.count": 0
      });
      var n = this._getUpShoppingCartQuery({
        count: 0,
        oldCount: a
      });
      this.upShoppingCart(n)
    }
  },
  onSkuDialogUpdate: function() {
    M.updateCart(!0), this._updateSelectedSkuLength()
  },
  onSkuDialogClose: function() {
    this.setData({
      "sku.skuPopOpen": !1
    })
  },
  onTapShowAllSaleParam: function() {
    this.setData({
      showAllSaleParam: !this.data.showAllSaleParam
    })
  },
  onTapNavBack: function() {
    wx.navigateBack({
      delta: 1
    })
  },
  onTapDisabledGoShoppingCart: function() {
    this._checkIsShareTimeLine()
  },
  onTapServiceInfoCell: function() {
    this.setData({
      serviceDialogOpen: !0
    })
  },
  onTapPic: function(e) {
    this._checkIsShareTimeLine() || (l.default.rememberContext = !0, wx.previewImage({
      current: e.target.dataset.src,
      urls: this.data.headSwiper.map((function(e) {
        return e.src
      })),
      fail: function(e) {
        console.log(e)
      }
    }))
  },
  onTapBack: function() {
    H(e(e({}, this.data.reportQuery), {
      widgetId: "back",
      action: 1
    }))
  },
  onSetAuthSuccess: function() {
    this.setData({
      hasAuth: !0
    })
  },
  onTapSubscribeSnapUp: function() {
    return t(this, void 0, void 0, (function() {
      var t, o, a, n;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            if (this.data.subscribeSnapUping) return [2];
            this.setData({
              subscribeSnapUping: !0
            }), r.label = 1;
          case 1:
            if (r.trys.push([1, 3, , 4]), !(t = this.data.limitedDiscountProductInfo.vm)) throw new Error("抢购信息错误");
            return t.canSubscribeSnapUp() ? (o = this.data.limitedDiscountProductInfo.vm.getTaskId(), [4, i.default.subscribeSnapUp({
              taskId: o
            })]) : (wx.showToast({
              title: "当前商品将于" + t.getRemainingMintue() + "分钟后开始抢购，做好准备哦!",
              icon: "none"
            }), this.setData({
              subscribeSnapUping: !1
            }), [2]);
          case 2:
            if (0 !== (a = r.sent()).errcode) throw c.reporter.addReport({
              event_name: "subscribeSnapUpError",
              key: "errcode",
              page: "productDetail",
              err_code: a.errcode,
              detail: {
                productId: this.data.productId,
                taskId: o,
                errcode: a.errcode
              }
            }), c.reporter.send(), new Error("errcode: " + a.errcode);
            return wx.showToast({
              title: "开抢五分钟前将通知提示!",
              icon: "none",
              duration: 1500
            }), t.setSubscribeSnapUp(), [3, 4];
          case 3:
            return n = r.sent(), wx.showToast({
              title: "预约失败，" + n.message,
              icon: "none"
            }), [3, 4];
          case 4:
            return this.setData({
              subscribeSnapUping: !1
            }), H(e(e({}, this.data.reportQuery), {
              widgetId: "flash_sale_book",
              action: 1
            })), [2]
        }
      }))
    }))
  },
  _initSku: function() {
    this.data.hasSaleParam ? this._initSkuPop() : this._initCntCtrlOption()
  },
  _drawPoster: function() {
    var e = this;
    try {
      var i = this.data.headSwiper[0].src,
        o = this.data.salePriceText[0],
        a = this.data.marketPriceText[0];
      this.createSelectorQuery().select("#limitedDiscountPoster").node().exec((function(n) {
        return t(e, void 0, void 0, (function() {
          var e, t, s, d;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return e = n[0].node, t = e.getContext("2d"), console.log("rendering ctx", t), s = new g.default(e, t), d = this, [4, s.paint({
                  bgI: i,
                  salePrice: o,
                  marketPrice: a
                })];
              case 1:
                return d.limitedDiscountPoster = r.sent(), [2]
            }
          }))
        }))
      }))
    } catch (e) {
      console.log(e)
    }
  },
  _handleShareTimeLine: function() {
    this.setData({
      isShareTimeLine: !0
    })
  },
  _checkIsShareTimeLine: function(e) {
    return void 0 === e && (e = !0), !!this.data.isShareTimeLine && (e && this._showToast("点击右下角“前往小程序”，体验完整能力"), !0)
  },
  _canHandleBuy: function() {
    return !this._checkIsShareTimeLine() && !(this.data.offShelf || this.data.btnBuy.disabled || this.data.handlingBuy || this.data.isPreview)
  },
  _canHandleKf: function() {
    return !this._checkIsShareTimeLine() && !this.data.isPreview
  },
  _canHandleGoHome: function() {
    return !this._checkIsShareTimeLine() && !this.data.isPreview
  },
  _addCartReport: function(t, r) {
    var i = t.shoppingCartInfo.productInfo[0];
    O(e(e({}, this.data.reportQuery), {
      result: r,
      actionScene: 1,
      productId: i.productId,
      skuId: i.skuId,
      couponPrice: this.data.couponInfo && this.data.couponInfo.showDiscountedPrice ? 1 : 0,
      tempType: 1,
      skuNum: "single"
    })), r && v.default(S.default.EVENT_NAME.WXDARA_PURCHASE_GOODS, e(e({}, m.default.getBaseProductInfo(this.data.product, {
      skuId: i.skuId
    })), {
      action_type: 0,
      action_num: i.productCnt,
      is_goods_page: 1
    }))
  },
  _isFirstPage: function() {
    var e = getCurrentPages();
    return 1 === e.length && e[0] === this
  },
  _showToast: function(e, t) {
    void 0 === t && (t = "none"), wx.showToast({
      title: e,
      icon: t,
      duration: 2e3
    })
  },
  _checkHasAuth: function() {
    return t(this, void 0, void 0, (function() {
      return r(this, (function(e) {
        switch (e.label) {
          case 0:
            return this.data.hasAuth ? [3, 2] : [4, u.default.checkHasAuth()];
          case 1:
            return [2, e.sent()];
          case 2:
            return [2, !0]
        }
      }))
    }))
  },
  _initSkuPop: function() {
    return t(this, void 0, void 0, (function() {
      var e, t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return [4, a.default.getShoppingCartItemByProductId(Number(this.data.productId))];
          case 1:
            return e = r.sent(), this._resetSku(), t = e.map((function(e) {
              return {
                saleParam: e.extInfo.saleParam.map((function(e) {
                  return {
                    key: e.categorys[0].name || "",
                    val: e.categorys[e.categorys.length - 1].name || ""
                  }
                })),
                skuId: e.skuId,
                cnt: e.productCnt
              }
            })), this.setData({
              "sku.selectedSku": t,
              "sku.productSkus": this.data.product.productSkus
            }), this._updateSelectedSkuLength(), [2]
        }
      }))
    }))
  },
  _initCntCtrlOption: function() {
    return t(this, void 0, void 0, (function() {
      var e, t, i, o = this;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return this._resetSku(), [4, a.default.getShoppingCartItemByProductId(Number(this.data.productId))];
          case 1:
            return (e = r.sent()).length ? (t = e.map((function(e) {
              return {
                skuId: e.skuId,
                cnt: e.productCnt,
                stock: e.checkProduct.stockNum
              }
            })), i = this.data.product.productSkus[0].skuKey.skuId, t.forEach((function(e) {
              e.skuId === i && o.setData({
                "cntCtrlOption.count": e.cnt,
                "cntCtrlOption.limit": e.stock
              })
            }))) : this.setData({
              "cntCtrlOption.limit": this.data.product.stockNum
            }), this.setData({
              "cntCtrlOption.disabled": !this._checkProductCanBuyStatus(!1)
            }), [2]
        }
      }))
    }))
  },
  _resetSku: function() {
    this.setData({
      cntCtrlOption: {
        count: 0,
        limit: 0,
        disabled: !1
      },
      sku: {
        skuPopOpen: !1,
        productSkus: null,
        selectedSku: [],
        selectedSkuLength: 0
      }
    })
  },
  _updateSelectedSkuLength: function() {
    return t(this, void 0, void 0, (function() {
      var e, t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return [4, a.default.getShoppingCartItemByProductId(Number(this.data.productId))];
          case 1:
            return e = r.sent(), t = e.reduce((function(e, t) {
              return e + t.productCnt
            }), 0), this.data.sku.selectedSkuLength !== t && this.setData({
              "sku.selectedSkuLength": t
            }), [2]
        }
      }))
    }))
  },
  _checkProductCanBuyStatus: function(e) {
    return void 0 === e && (e = !0), this.data.isLimited ? (e && this._showToast("活动太火爆，请稍后再试"), !1) : this.data.product && this.data.product.productSkus && this.data.product.productSkus.length && (this.data.offShelf || this.data.product.stockNum) ? M.data.buyList.length >= a.MAX_SKU_NUM ? (wx.showToast({
      title: "最多选择" + a.MAX_SKU_NUM + "个商品",
      icon: "none",
      duration: 2e3
    }), !1) : !this._checkIsShareTimeLine(e) && (!this.data.offShelf && !this.data.isPreview) : (e && this._showToast("活动太火爆，请稍后再试"), !1)
  },
  _getUpShoppingCartQuery: function(e) {
    var t, r, i = void 0 === e ? {
        count: 1,
        oldCount: 0
      } : e,
      o = i.count,
      a = i.oldCount,
      n = {
        shoppingCartKey: {},
        shoppingCartInfo: {
          productInfo: [{
            productId: this.data.productId,
            skuId: this.data.product.productSkus[0].skuKey.skuId,
            productCnt: Math.abs(o - a)
          }]
        }
      },
      s = this.data.limitedDiscountProductInfo;
    if (s.isLimitedDiscountProduct && (null === (t = s.view) || void 0 === t ? void 0 : t.isDuringValidTime)) {
      var d = null === (r = s.view) || void 0 === r ? void 0 : r.task.taskId;
      n.shoppingCartInfo.productInfo[0].limitedDiscountTaskId = d
    }
    return o > a ? {
      addShoppingCart: n
    } : {
      delShoppingCart: n
    }
  },
  _wxReportShare: function(t) {
    v.default(S.default.EVENT_NAME.WXDATA_PAGE_SHARE, e(e(e({}, m.default.getBaseProductInfo(this.data.product)), t), {
      is_goods_page: 1,
      share_title: this.data.product.info.title
    }))
  },
  reportClick: function(t, r) {
    H(e(e({}, this.data.reportQuery), {
      widgetId: t,
      action: 1,
      skuNum: r
    }))
  },
  calcHeight: function() {
    var e = this;
    this.createSelectorQuery().select("#skuSelect").boundingClientRect((function(t) {
      if (t) {
        console.log("rect", t);
        var r = t.top;
        r && e.setData({
          skuCellTop: r - 50
        })
      }
    })).exec()
  },
  onPageScroll: function(e) {
    var t = e.scrollTop;
    t >= this.data.skuCellTop && !this.data.fixSkuSelect ? this.setData({
      fixSkuSelect: !0
    }) : t < this.data.skuCellTop && this.data.fixSkuSelect && this.setData({
      fixSkuSelect: !1
    });
    var r = this.data.goodsRecommendScrollHeight,
      i = this.data.goodsRecommendInVisibleArea;
    0 !== r && t >= r && !i && this.setData({
      goodsRecommendInVisibleArea: !0
    })
  },
  isOfflineStore: function(e, t) {
    var r = wx.getLaunchOptionsSync();
    return !(!(null == e ? void 0 : e.useOffline) || t || 1177 === r.scene)
  },
  getRecommendPosition: function() {
    var e = this;
    this.createSelectorQuery().select("#goodsRecommendId").boundingClientRect((function(t) {
      console.log("getRecommendPosition resp", t);
      var r = wx.getSystemInfoSync().windowHeight,
        i = null == t ? void 0 : t.top;
      (r || i) && (e.data.goodsRecommendScrollHeight = i + 56 - r + 92 + 88, e.data.goodsRecommendScrollHeight <= 0 && e.setData({
        goodsRecommendInVisibleArea: !0
      }))
    })).exec()
  }
});