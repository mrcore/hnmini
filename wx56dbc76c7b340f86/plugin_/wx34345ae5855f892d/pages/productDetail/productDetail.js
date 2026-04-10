var t = require("../../@babel/runtime/helpers/typeof");
require("../../@babel/runtime/helpers/Arrayincludes");
var e = function() {
    return (e = Object.assign || function(t) {
      for (var e, o = 1, i = arguments.length; o < i; o++)
        for (var r in e = arguments[o]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
      return t
    }).apply(this, arguments)
  },
  o = function(t, e, o, i) {
    return new(o || (o = Promise))((function(r, a) {
      function n(t) {
        try {
          u(i.next(t))
        } catch (t) {
          a(t)
        }
      }

      function s(t) {
        try {
          u(i.throw(t))
        } catch (t) {
          a(t)
        }
      }

      function u(t) {
        var e;
        t.done ? r(t.value) : (e = t.value, e instanceof o ? e : new o((function(t) {
          t(e)
        }))).then(n, s)
      }
      u((i = i.apply(t, e || [])).next())
    }))
  },
  i = function(t, e) {
    var o, i, r, a, n = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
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
          if (o) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (o = 1, i && (r = 2 & a[0] ? i.return : a[0] ? i.throw || ((r = i.return) && r.call(i), 0) : i.next) && !(r = r.call(i, a[1])).done) return r;
            switch (i = 0, r && (a = [2 & a[0], r.value]), a[0]) {
              case 0:
              case 1:
                r = a;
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
                if (!(r = n.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  n = 0;
                  continue
                }
                if (3 === a[0] && (!r || a[1] > r[0] && a[1] < r[3])) {
                  n.label = a[1];
                  break
                }
                if (6 === a[0] && n.label < r[1]) {
                  n.label = r[1], r = a;
                  break
                }
                if (r && n.label < r[2]) {
                  n.label = r[2], n.ops.push(a);
                  break
                }
                r[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            a = e.call(t, n)
          } catch (t) {
            a = [6, t], i = 0
          } finally {
            o = r = 0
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
var r = require("../../libs/cgi"),
  a = require("../../viewModels/product/productDetailVM"),
  n = require("../../viewModels/shoppingCartVM"),
  s = require("../../behaviors/navigateData"),
  u = require("../../behaviors/commonBehavior"),
  d = require("../../behaviors/commentBehavior"),
  c = require("../../behaviors/productDetailExpress"),
  l = require("../../libs/authorize"),
  p = require("../../libs/actionReport/commonReport"),
  h = require("../../libs/logger/index"),
  f = require("./poster/limitedDiscount"),
  g = require("../../config/global"),
  v = require("../../config/pluginDevConfig"),
  m = require("../../libs/wxReport/index"),
  y = require("../../libs/wxReport/product/index"),
  I = require("../../libs/wxReport/constant"),
  S = require("../productShare/store/shareStore"),
  w = require("../../viewModels/offlineTmp/offlineTmp"),
  D = require("../../common/utils/enmu"),
  k = require("./tool/config"),
  T = require("./tool/index"),
  b = require("./logic/delivery"),
  P = require("./report/wego"),
  x = require("./report/commonReport"),
  C = require("../../libs/mpClose"),
  _ = require("../../components/pictureDisplay/utils/utils"),
  B = require("../../behaviors/wholeStoreOpenBehavior"),
  R = require("../../libs/request/productMinorRequest/cgi"),
  L = require("../../libs/request/base/reportClickStream");
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [s.default, u.default, c.default, d.default, B.default],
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
    selectedSku: null,
    buyCount: 1,
    buyLimit: null,
    sendTime: "",
    offShelf: !1,
    skuDialogOpen: !1,
    skuDialogShoppingCartText: "加入购物袋",
    skuDialogBuyText: "买！",
    skuKey: "",
    skuKeyText: "",
    skuKeyNotSelectText: "",
    btnBuy: {
      disabled: !0,
      show: !0
    },
    btnCart: {
      disabled: !0,
      show: !0
    },
    showHomeIcon: !1,
    productSkus: null,
    defaultImg: null,
    authDialogOpen: !1,
    currentAuth: 1,
    actionLoad: {},
    initError: !1,
    previewImage: [],
    deleted: !1,
    isPreview: !1,
    handlingBuy: !1,
    upShoppingCartLoading: !1,
    openCouponDialog: !1,
    couponPrice: {
      showDiscountedPrice: !1
    },
    couponInfo: {},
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
      unionTicket: "",
      groupbuyId: "",
      userGroupbuyId: "",
      skuNum: "plural",
      tempType: 0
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
      deliveryTypeTxt: "",
      multipleDeliveryType: "",
      deliveryTemplate: null
    },
    _deliveryExpressFee: null,
    _addressInfo: null,
    showDelivery: !0,
    backHomePath: g.default.backHomePath,
    isFirstPage: !1,
    hasChooseAddressInfo: !1,
    isDecoration: !1,
    errTxt: k.ErrorMsg.default,
    isLimited: !1,
    _pageName: "productDetail",
    shoppingCartCount: 0,
    fromRecommend: !1,
    spuLimitData: {
      spuLimitNum: -1,
      hasBuyNum: 0
    },
    showNormalShare: !0,
    showNormalShareText: !0,
    shareDialogOpen: !1,
    onPageScrollLock: !0,
    scene: 0,
    enterOptionScene: 0,
    showProductDetailShare: !0,
    isVoucher: !1,
    recommendGoodsList: [],
    goodsRecommendScrollHeight: 0,
    goodsRecommendInVisibleArea: !1,
    commentTotalNum: 0,
    commentSkuId: "",
    pickupAddressInfo: [],
    pickupAddressId: "",
    showCommentItem: !0
  },
  splitSku: !1,
  loadingSkuInfo: !1,
  deliveryDataResp: {},
  isChannelsScene: !0,
  getOfflineStoreInfo: function() {
    return o(this, void 0, void 0, (function() {
      var t, e;
      return i(this, (function(o) {
        switch (o.label) {
          case 0:
            return [4, R.GetOfflineStoreInfo()];
          case 1:
            return 0 === (t = o.sent()).baseResp.errcode && (e = {
              useOffline: !1
            }, t.offlineStoreInfo && t.offlineStoreInfo.useOffline && (e = w.default(t.offlineStoreInfo)), console.log("shopTmpStoreInfo", e), wx.setStorageSync("SHOP_ADDRESS_INFO", e)), [2]
        }
      }))
    }))
  },
  onLoad: function(t) {
    var e;
    return o(this, void 0, void 0, (function() {
      var o, r, n, s, u, d, c;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            this.vm = new a.default;
            try {
              if (C.checkMpClose(C.pageMap.productDetail), o = wx.getStorageSync("SHOP_ADDRESS_INFO"), console.log("shopTmpStoreInfo", o, t), this.setData({
                  offlineStoreInfo: o
                }), this.getOfflineStoreInfo(), r = t.isVoucher, n = void 0 === r ? "" : r, this.setData({
                  isVoucher: !!n,
                  productId: t.productId
                }), this.isOfflineStore(o, !!n) && t.productId) return wx.redirectTo({
                url: "plugin-private://wx34345ae5855f892d/pages/offlineTplProductDetail/offlineTplProductDetail?productId=" + t.productId,
                success: function(t) {
                  console.log("redirectTo offlineTplProductDetail suc >>>", t)
                },
                fail: function(t) {
                  console.log("redirectTo offlineTplProductDetail fail >>>", t)
                }
              }), [2];
              L.default({
                extParam: JSON.stringify(t),
                interfaceName: "productDetail_show"
              })
            } catch (t) {
              console.error(t)
            }
            return this.setData({
              isDecoration: v.default.isDecoration,
              showProductDetailShare: v.default.showProductDetailShare
            }), console.log("[productDetail options]", p.default.getPath()[1]), h.default.log("[productDetail options]", this.options), p.default.setSessionParams(this.options), p.default.sessionParams.queryId || p.default.setSessionParams({
              queryId: p.default.getPath()[1]
            }), t.productId && T.checkProductValid(t.productId) ? (s = null === (e = t.productId) || void 0 === e ? void 0 : e.trim(), u = t.mode && "preview" === t.mode, this.setData({
              productId: s,
              isPreview: u,
              actionLoad: {
                productId: s + ""
              },
              "reportQuery.productId": s
            }), this.data.isPreview && (wx.hideShareMenu(), this.setData({
              firstLoad: !0
            })), void 0 !== t.room_id && this.setData({
              "reportQuery.roomId": t.room_id
            }), t.ticket ? (this.setData({
              "reportQuery.ticket": t.ticket
            }), h.default.log("pass ticket, value: " + t.ticket), [4, this.reportGuideTicket(t.ticket)]) : [3, 2]) : [3, 3];
          case 1:
            i.sent(), P.reportProductIdGuideTicket(t), i.label = 2;
          case 2:
            return (t.imgType || t.imageId) && this.setData({
              "reportQuery.imgType": t.imgType || "",
              "reportQuery.imageId": t.imageId || ""
            }), t.shareType && this.setData({
              "reportQuery.shareType": t.shareType || ""
            }), t.recommend && this.setData({
              fromRecommend: !0,
              planId: t.planId
            }), t.unionTicket && this.setData({
              "reportQuery.unionTicket": t.unionTicket || ""
            }), t.splitSku && (this.splitSku = !0), h.default.log("[productDetail query]", t), h.default.log("productId: " + s), [3, 4];
          case 3:
            wx.showToast({
              title: "商品详情页初始化失败，缺少必要参数",
              icon: "none",
              duration: 2e3
            }), P.reportProductIdError(v.default, t), i.label = 4;
          case 4:
            return d = this._isFirstPage(), h.default.log("isFirstPage", this.data.isFirstPage), c = !1, d && !this.data.isPreview && (c = !0), this.setData({
              windowWidth: wx.getSystemInfoSync().windowWidth,
              showHomeIcon: c,
              isFirstPage: d,
              backHomePath: g.default.backHomePath
            }), S.default.init(this), [4, this.setCanUseComment()];
          case 5:
            return i.sent(), [2]
        }
      }))
    }))
  },
  examGoodsIllegal: function() {
    var t, e;
    return o(this, void 0, void 0, (function() {
      var o, a, n, s, u, d, c, l, p, h;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            o = this.data.productId, P.reportGoodsIllegal(o, "总量"), i.label = 1;
          case 1:
            return i.trys.push([1, 3, , 4]), a = {
              bizUin: 0,
              status: 0,
              contentTypeList: [507],
              content: o
            }, [4, r.default.GetIllegalRecordList(a)];
          case 2:
            return n = i.sent(), (null === (t = null == n ? void 0 : n.illegalRecordList) || void 0 === t ? void 0 : t.length) && (s = null === (e = null == n ? void 0 : n.illegalRecordList) || void 0 === e ? void 0 : e[0], u = null == s ? void 0 : s.illegalReason, d = null == u ? void 0 : u.appWapUrl, c = null == u ? void 0 : u.reasonDescription, l = null == u ? void 0 : u.illegalType, d && c && l) ? (P.reportGoodsIllegal(o, "命中", a, n), p = {
              appWapUrl: d,
              reasonDescription: c,
              illegalType: l
            }, wx.redirectTo({
              url: "plugin-private://wx34345ae5855f892d/pages/productViolation/productViolation?type=productViolation&data=" + encodeURIComponent(JSON.stringify(p))
            }), [2]) : (P.reportGoodsIllegal(o, "未命中", a, n), [3, 4]);
          case 3:
            return h = i.sent(), P.reportGoodsIllegal(o, "catch error", {}, h), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  getLocation: function() {
    return o(this, void 0, void 0, (function() {
      return i(this, (function(t) {
        return [2, new Promise((function(t, e) {
          wx.getLocation({
            type: "gcj02",
            success: function(e) {
              t(e)
            },
            fail: function(t) {
              console.error("getLocation", t), e(t)
            }
          })
        }))]
      }))
    }))
  },
  getSupportedShippingMethods: function() {
    return o(this, void 0, void 0, (function() {
      var t, e, o;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            return i.trys.push([0, 6, , 7]), [4, r.default.getSupportedShippingMethods()];
          case 1:
            return (t = i.sent()).baseResp && 0 === t.baseResp.errcode ? t.supportedShippingMethods && (1 === t.supportedShippingMethods.pickup || 1 === t.supportedShippingMethods.sameCity) ? [4, this.getLocation()] : [3, 3] : [3, 4];
          case 2:
            e = i.sent(), console.log("async getLocation>>>", e), e.latitude && e.longitude && this.setData({
              _lat: e.latitude,
              _lng: e.longitude
            }), i.label = 3;
          case 3:
            return [3, 5];
          case 4:
            P.reportGetSupportedShippingMethodsError(t), i.label = 5;
          case 5:
            return [3, 7];
          case 6:
            return o = i.sent(), P.reportGetSupportedShippingMethodsCatch(o), [3, 7];
          case 7:
            return [2]
        }
      }))
    }))
  },
  onTapOpenMap: function() {
    var t, e, o = this.data.deliveryInfo.deliveryTemplate;
    if ((null === (t = o.addressPosition) || void 0 === t ? void 0 : t.lat) && (null === (e = o.addressPosition) || void 0 === e ? void 0 : e.lng)) {
      var i = wx.getStorageSync("GetShopCenter");
      wx.openLocation({
        latitude: o.addressPosition.lat,
        longitude: o.addressPosition.lng,
        name: i.name,
        address: o.addressTxt,
        scale: 18
      })
    } else wx.showToast({
      title: "获取店家位置失败",
      icon: "none",
      duration: 2e3
    })
  },
  onTapAddContactInfo: function() {
    wx.chooseAddressDirectly ? this._chooseAddressDirectly() : wx.chooseAddressForPlugin ? this._chooseAddressForPlugin() : wx.showToast({
      title: "你的微信版本太低，请升级微信后体验完整功能",
      icon: "none",
      duration: 2e3
    })
  },
  refreshPos: function() {
    return o(this, void 0, void 0, (function() {
      var t;
      return i(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 2, , 3]), [4, r.default.asyncRefreshUserPos()];
          case 1:
            return e.sent(), [3, 3];
          case 2:
            return t = e.sent(), console.error("刷新位置信息失败", t), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  GetExpressFeeDetail: function() {
    var t, e, a, n;
    return o(this, void 0, void 0, (function() {
      var o, s, u, d, c, l, p, h, f, g, v, m, y, I, S, w, D;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            this.data._addressInfo && wx.showLoading({
              title: "加载中"
            }), i.label = 1;
          case 1:
            return i.trys.push([1, 3, , 4]), o = {
              expressProductInfo: [{
                templateId: null === (a = null === (e = null === (t = this.data.product) || void 0 === t ? void 0 : t.info) || void 0 === e ? void 0 : e.expressInfo) || void 0 === a ? void 0 : a.templateId,
                productId: this.data.product && this.data.product.productKey.productId ? this.data.product.productKey.productId : 0
              }],
              lat: this.data._lat,
              lng: this.data._lng
            }, this.data._addressInfo && (o.addressInfo = this.data._addressInfo), [4, r.default.getExpressFeeDetail(o)];
          case 2:
            return s = i.sent(), this.data._addressInfo && wx.hideLoading(), s.baseResp && [0, 400002, 400003].indexOf(s.baseResp.errcode) > -1 ? (this.setData({
              showDelivery: !0
            }), (u = s.deliveryExpressFee.length) && this.setData({
              _deliveryExpressFee: s.deliveryExpressFee[0]
            }), this.deliveryDataResp = s, u > 1 ? (d = this.data.multipleDeliveryType, c = null === (n = this.data.deliveryInfo) || void 0 === n ? void 0 : n.deliveryTypeTxt, 0 === s.deliveryExpressFee.filter((function(t) {
              return b.DeliveryTypeMap[t.shippingMethod] === d
            })).length && (l = b.handleDeliveryArr(s.deliveryExpressFee), p = l.deliveryTypeTxt, h = l.multipleDeliveryType, d = h, c = p), f = b.handlePickupAddressInfo(s, this.data.pickupAddressId), m = f.pickupAddressInfo, y = f.pickupAddressId, g = b.handleDeliveryFee(s, d, y), w = b.handleDeliveryMehtod(s, d, y).deliveryTemplate, this.setData({
              "deliveryInfo.deliveryType": "multi",
              "deliveryInfo.deliveryTypeTxt": c,
              "deliveryInfo.deliveryTemplate": w,
              multipleDeliveryType: d,
              deliveryExpressFeeSelectInfo: g,
              pickupAddressInfo: m,
              pickupAddressId: y
            })) : 1 === u ? (v = b.handlePickupAddressInfo(s, this.data.pickupAddressId), m = v.pickupAddressInfo, y = v.pickupAddressId, I = b.handleDeliveryMehtod(s, void 0, y), S = I.shippingMethodTxt, w = I.deliveryTemplate, this.setData({
              "deliveryInfo.deliveryType": S,
              "deliveryInfo.deliveryTemplate": w,
              pickupAddressInfo: m,
              pickupAddressId: y
            })) : P.reportGetExpressFeeDetailError(s, "catchError", this.data.productId)) : (P.reportGetExpressFeeDetailError(s, "errcode", this.data.productId), this.setData({
              showDelivery: !1
            })), console.log("GetExpressFeeDetail", s), [3, 4];
          case 3:
            return D = i.sent(), this.data._addressInfo && wx.hideLoading(), this.setData({
              showDelivery: !1
            }), console.error("获取物流信息失败", D), P.reportGetExpressFeeDetailExcpition(D), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  onShow: function() {
    return o(this, void 0, void 0, (function() {
      var t, e, r, a, n, s = this;
      return i(this, (function(u) {
        return p.default.visitStart = Date.now(), this.isOfflineStore(this.data.offlineStoreInfo, this.data.isVoucher) ? [2] : (this.refreshPos(), t = Math.floor((new Date).getTime()), this.setData({
          "reportQuery.enterTime": t
        }), h.default.log("onShow eventTime:", t), h.default.log("onShow CommonReport.rememberContext:", p.default.rememberContext), e = wx.getLaunchOptionsSync(), r = e.scene, h.default.log("getLaunchOptionsSync:", e), this.data.scene = r, p.default.rememberContext ? (p.default.rememberContext = !1, [2]) : (p.default.sessionParams.queryId || p.default.setSessionParams({
          queryId: p.default.getPath()[1]
        }), 1154 === r && this._handleShareTimeLine(), a = wx.getEnterOptionsSync(), n = a.scene, h.default.log(">>>>enterOptionScene>>>>", a), this.setData({
          enterOptionScene: n
        }), this.data.isPreview && !this.data.firstLoad && this.setData({
          showHomeIcon: !0
        }), this.setInitProductError(this.data.productId) || (this.getShoppingCartCount(), setTimeout((function() {
          s.getShopUserInfo()
        }), 0), Promise.all([this.loadProduct(!this.data.product), this.getSupportedShippingMethods()]).then((function() {
          return o(s, void 0, void 0, (function() {
            return i(this, (function(t) {
              switch (t.label) {
                case 0:
                  return this.getRecommendPosition(), P.reportProductDetailFMP(this.data.pageStartTime), [4, this.GetExpressFeeDetail()];
                case 1:
                  return t.sent(), P.reportProductDetailEndCgiTime(this.data.pageStartTime), [2]
              }
            }))
          }))
        })), 1177 === r && this.data.isFirstPage && (this.reportPreRenderData(t), p.default.addInnerOptionsCbs((function() {
          var t = p.default.sceneNoteQuery;
          s.setData({
            prerenderReportQuery: Object.assign(s.data.prerenderReportQuery, t)
          })
        })), g.default.enterPDPageInFinderLive = !0), this.isChannels()), [2]))
      }))
    }))
  },
  reportPreRenderData: function(t) {
    var o = wx.getLaunchOptionsSync();
    h.default.log("wx.getLaunchOptionsSync res:", o);
    var i = o.prerender ? 1 : 0;
    x.preRenderReporter(e(e({}, this.data.prerenderReportQuery), {
      isPreRender: i,
      eventTime: t
    }))
  },
  goodsRecommendReporter: function(t) {
    if (this.selectComponent) try {
      this.selectComponent("#goodsRecommendId").reportByPage(t)
    } catch (t) {
      console.log("e", t)
    }
  },
  getRecommendPosition: function() {
    var t = this;
    this.createSelectorQuery().select("#goodsRecommendId").boundingClientRect((function(e) {
      console.log("getRecommendPosition resp", e);
      var o = wx.getSystemInfoSync().windowHeight,
        i = null == e ? void 0 : e.top;
      (o || i) && (t.data.goodsRecommendScrollHeight = i + 56 - o + 92 + 88, t.data.goodsRecommendScrollHeight <= 0 && t.setData({
        goodsRecommendInVisibleArea: !0
      }))
    })).exec()
  },
  onTapShowAllCoupons: function() {
    this.setData({
      openCouponDialog: !0
    })
  },
  onHide: function() {
    this.vm.clearLimitedDiscountTimer();
    var t = (new Date).getTime() - this.data.reportQuery.enterTime;
    m.default(I.default.EVENT_NAME.WXDATA_BROWSE_GOODS, e(e({}, y.default.getBaseProductInfo(this.data.product)), {
      stay_time: t
    })), x.visitReporter({
      pageName: "productDetail",
      duration: t
    }), this.setData({
      firstLoad: !1,
      "reportQuery.enterTime": 0,
      shareDialogOpen: !1
    })
  },
  onUnload: function() {
    var t = (new Date).getTime() - this.data.reportQuery.enterTime;
    m.default(I.default.EVENT_NAME.WXDATA_BROWSE_GOODS, e(e({}, y.default.getBaseProductInfo(this.data.product)), {
      stay_time: t
    })), x.visitReporter({
      pageName: "productDetail",
      duration: t
    }), this.setData({
      "reportQuery.enterTime": 0
    }), this.deliveryDataResp = {}, this.vm.reset()
  },
  onShareAppMessage: function(t) {
    var r, a, n = this,
      s = "button" === t.from ? "share_talk_detail" : "share_talk",
      u = "button" === t.from ? 1 : 2;
    x.shareReporter(e(e({}, this.data.reportQuery), {
      result: 1,
      widgetId: s
    })), this._wxReportShare({
      share_to: 1,
      share_from: u,
      share_image_url: this.data.defaultImg[0]
    });
    var d = null === (r = this.data.product) || void 0 === r ? void 0 : r.info.title,
      c = this.data.defaultImg[0];
    _.isC2C(c) && (c += "?imageView2/1/w/630/h/504"), this.data.limitedDiscountProductInfo.isLimitedDiscountProduct && (null === (a = this.data.limitedDiscountProductInfo.view) || void 0 === a ? void 0 : a.isDuringValidTime) && this.limitedDiscountPoster && (c = this.limitedDiscountPoster, h.default.log("[productDetailShare limitedDiscountPoster imageUrl]", c));
    var l = new Promise((function(t) {
      return o(n, void 0, void 0, (function() {
        var e, o;
        return i(this, (function(i) {
          switch (i.label) {
            case 0:
              return e = p.default.getPath()[1], v.default.productDetailShareCb ? [4, v.default.productDetailShareCb("__plugin__/wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + this.data.productId)] : [3, 2];
            case 1:
              o = i.sent(), e += "&componentExtraData=" + encodeURIComponent(o), i.label = 2;
            case 2:
              return h.default.log("[productDetailShare path]", e), h.default.log("[productDetailShare imageUrl]", c), t({
                path: e,
                title: d,
                imageUrl: c
              }), [2]
          }
        }))
      }))
    }));
    return d ? {
      title: d,
      imageUrl: c,
      promise: l
    } : (P.reportShareAppMessageError(this.data), {})
  },
  onShareTimeline: function() {
    var t, o;
    return (null === (t = this.data.product) || void 0 === t ? void 0 : t.info.title) ? (x.shareReporter(e(e({}, this.data.reportQuery), {
      result: 1,
      widgetId: "share_pyq"
    })), this._wxReportShare({
      share_to: 3,
      share_from: 2,
      share_image_url: this.data.defaultImg[0]
    }), {
      title: null === (o = this.data.product) || void 0 === o ? void 0 : o.info.title,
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
        fail: function(t) {
          console.log("reLaunch fail", t)
        }
      })
    }
  },
  onHeadSwiperChange: function(t) {
    this.setData({
      currentHeadSwiperIndex: t.detail.current
    })
  },
  reportGuideTicket: function(t) {
    return o(this, void 0, void 0, (function() {
      var e, o;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            return i.trys.push([0, 2, , 3]), [4, r.default.reportGuideTicketClick({
              ticket: t
            })];
          case 1:
            return e = i.sent(), h.default.log("reportTicket success, resp:", e), this.setData({
              "reportQuery.source": e.type
            }), p.default.setSessionParams({
              source: e.type
            }), h.default.log("reportTicket success, resp:", e), P.reportReportGuideTicket(t, e), [3, 3];
          case 2:
            return o = i.sent(), h.default.log("reportGuideTicket error: " + o), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  getShoppingCartCount: function(t) {
    return o(this, void 0, void 0, (function() {
      var e;
      return i(this, (function(o) {
        switch (o.label) {
          case 0:
            return [4, n.default.getShoppingCartAvailableItemTotal({
              shoppingCart: t
            })];
          case 1:
            return e = o.sent(), this.setData({
              shoppingCartCount: e
            }), [2]
        }
      }))
    }))
  },
  canGetUnionCoupon: function(t) {
    1177 === wx.getLaunchOptionsSync().scene && (t.promoteTypeList = [1, 5, 7, 8])
  },
  loadProduct: function(t, e) {
    var a, n, s, u, d, c, l, p, f, g;
    return void 0 === t && (t = !0), void 0 === e && (e = !0), o(this, void 0, void 0, (function() {
      var m, y, I, S, w, D, k, T = this;
      return i(this, (function(b) {
        switch (b.label) {
          case 0:
            if (this.setInitProductError(this.data.productId)) return [2];
            this.setData({
              isLoading: t
            }), b.label = 1;
          case 1:
            return b.trys.push([1, 3, , 4]), m = {
              productKey: {
                productId: this.data.productId
              },
              promoteTypeList: [1, 7, 8]
            }, this.data.isPreview ? m.isGetEditData = !0 : m.isGetEditData = !1, this.canGetUnionCoupon(m), h.default.log("!!!!canGetUnionCoupon ", m), this.splitSku && (m.needSku = !1, m.needStockNum = !1), y = Date.now(), [4, r.default.getProduct(m)];
          case 2:
            if (I = b.sent(), [2, 4, 8].includes(null === (a = I.product) || void 0 === a ? void 0 : a.source)) return P.reportGetProductWithAmsId(this.data.productId, I), wx.navigateTo({
              url: "plugin-private://wx34345ae5855f892d/pages/cpsProductDetail/cpsProductDetail?productId=" + this.data.productId
            }), [2];
            if (13 === I.product.status && this.examGoodsIllegal(), S = Date.now(), 0 !== I.errcode && 108e3 !== I.errcode && 104e3 !== I.errcode) throw I.errcode, this.setData({
              errTxt: "活动太火爆，请稍后再试"
            }), P.reportGetProductError(this.data.productId, I, v.default), new Error(I.errmsg);
            if (I.product)(null === (n = I.product) || void 0 === n ? void 0 : n.productSkus) || (null === (d = null === (u = null === (s = I.product) || void 0 === s ? void 0 : s.info) || void 0 === u ? void 0 : u.skuIdList) || void 0 === d ? void 0 : d.skuIds) || (console.warn("没有sku------------------", this.data.productId, I), setTimeout((function() {
              return o(T, void 0, void 0, (function() {
                var t;
                return i(this, (function(e) {
                  switch (e.label) {
                    case 0:
                      return t = {}, [4, R.GetShopCenter()];
                    case 1:
                      return t = e.sent(), P.reportGetProductWithNoSku(this.data.productId, I, t), [2]
                  }
                }))
              }))
            }), 0)), this.vm.update(I), this.splitSku && (this.productBasicInfo = I, this.batchGetSKUInfo(null === (c = this.vm.view.product) || void 0 === c ? void 0 : c.info)), this.handleProductData(I);
            else {
              if (104e3 === I.errcode) throw this.setData({
                errTxt: "活动太火爆，请稍后再试"
              }), P.reportGetProductError104000(this.data.productId, I), new Error(I.errmsg);
              this.setData({
                deleted: !0,
                initError: !1,
                isLoading: !1,
                showHomeIcon: !0
              })
            }
            return w = S - y, D = this.splitSku ? "splitSku" : "noSplitSku", P.reportSplitProductSku(w, I, D, null === (g = null === (f = null === (p = null === (l = this.vm.view.product) || void 0 === l ? void 0 : l.info) || void 0 === p ? void 0 : p.skuIdList) || void 0 === f ? void 0 : f.skuIds) || void 0 === g ? void 0 : g.length), [3, 4];
          case 3:
            return k = b.sent(), console.error(">>>>>GetProdcut Error", k), this.setData({
              isLoading: !1,
              initError: !0
            }), P.reportProductInitError(this.data.productId, k), [3, 4];
          case 4:
            return e && x.productDetailReporter(Object.assign(this.data.reportQuery, {
              productSource: 1,
              couponPrice: this.data.couponInfo && this.data.couponInfo.showDiscountedPrice ? 1 : 0,
              timestamp: Date.now()
            })), [2]
        }
      }))
    }))
  },
  handleProductData: function(t) {
    var e, r, a;
    return o(this, void 0, void 0, (function() {
      var n, s, u, d, c, l, p, h, f = this;
      return i(this, (function(g) {
        switch (g.label) {
          case 0:
            return n = this.vm.view.product, s = n.skuKey, u = n.offShelf, d = n.saleParam, c = (null == d ? void 0 : d.length) <= 7, this.setDataPro({
              "navbar.title": "商品详情",
              isLoading: !1,
              product: this.vm.view.product,
              headSwiper: this.vm.view.headSwiper,
              salePriceText: this.vm.view.salePriceText,
              marketPriceText: this.vm.view.marketPriceText,
              hasSaleParam: this.vm.view.hasSaleParam,
              notSelectedSkuTip: this.vm.view.notSelectedSkuTip,
              defaultImg: t.product.info.headImg,
              skuKey: s || "",
              skuKeyText: s || "",
              offShelf: u || 108e3 === t.errcode,
              showAllSaleParam: c,
              initError: !1,
              couponInfo: this.vm.view.couponInfo,
              selectedSku: null,
              btnBuy: {
                disabled: !0,
                show: !0
              },
              btnCart: {
                disabled: !0,
                show: !0
              },
              insuranceInfo: this.vm.view.insuranceInfo,
              headVideo: t.product.info.headVideoInfo && t.product.info.headVideoInfo.length ? t.product.info.headVideoInfo[0] : "",
              limitedDiscountProductInfo: this.vm.view.limitedDiscountProductInfo,
              groupBuyInfo: this.vm.view.groupBuyInfo,
              isLimited: 104e3 === t.errcode,
              spuLimitData: {
                spuLimitNum: t.product.info.spuLimited && (null === (e = t.product.info) || void 0 === e ? void 0 : e.spuLimited.periodType) > 0 && (null === (a = null === (r = t.product.info) || void 0 === r ? void 0 : r.spuLimited) || void 0 === a ? void 0 : a.limitedBuyNum) || -1,
                hasBuyNum: t.hasBuyNum
              },
              couponCodeInfo: this.vm.view.couponCodeInfo,
              canAddCart: this.vm.isProductCanAddCart(),
              showServices: this.vm.view.showServices
            }), this.data.hasSaleParam || this.setData({
              "btnCart.disabled": !1,
              "btnBuy.disabled": !1,
              "reportQuery.skuNum": "single"
            }), this.data.limitedDiscountProductInfo.isLimitedDiscountProduct && ((l = this.data.limitedDiscountProductInfo.vm).startTimer((function() {
              f.setData({
                "limitedDiscountProductInfo.view": l.view
              }), l.view.showLimitedDiscountStyle || f.loadProduct(!1, !1)
            })), this.drawPoster(), this.setData({
              "reportQuery.limitedDiscount": l.getReportInfo()
            })), this.data.groupBuyInfo.isGroupBuyProduct ? [4, (p = this.data.groupBuyInfo.vm).getUserGroupBuyList(p.view.groupbuyId)] : [3, 2];
          case 1:
            h = g.sent(), this.setData({
              "reportQuery.groupbuyId": p.view.groupbuyId
            }), h && h.length > 0 && this.setData({
              "groupBuyInfo.list": h,
              "groupBuyInfo.firstGroup": h[0]
            }), p.startTimer((function() {
              return o(f, void 0, void 0, (function() {
                var t;
                return i(this, (function(e) {
                  return h && h.length > 0 ? (t = p.filterUserGroupBuyList(h), this.setData({
                    "groupBuyInfo.view": p.view,
                    "groupBuyInfo.list": t,
                    "groupBuyInfo.firstGroup": t[0]
                  })) : this.setData({
                    "groupBuyInfo.view": p.view
                  }), p.view.stopCountDown && this.loadProduct(!1, !1), [2]
                }))
              }))
            }), this.data.groupBuyInfo.view.endTime, 2), g.label = 2;
          case 2:
            return [2]
        }
      }))
    }))
  },
  addShoppingCart: function() {
    var t, e, a, n;
    return o(this, void 0, void 0, (function() {
      var o, s, u, d, c, l, p, h, f;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            this.setData({
              upShoppingCartLoading: !0
            }), o = null, this.data.hasSaleParam ? (s = null === (t = this.data.selectedSku) || void 0 === t ? void 0 : t.skuKey, u = s.productKey.productId, c = s.skuId, o = {
              shoppingCartKey: {},
              shoppingCartInfo: {
                productInfo: [{
                  productId: u,
                  skuId: c,
                  productCnt: this.data.buyCount
                }]
              }
            }) : (d = this.data.product, c = d.productSkus[0].skuKey.skuId, o = {
              shoppingCartKey: {},
              shoppingCartInfo: {
                productInfo: [{
                  productId: d.productKey.productId,
                  skuId: c,
                  productCnt: 1
                }]
              }
            }), (l = this.data.limitedDiscountProductInfo).isLimitedDiscountProduct && (null === (e = l.view) || void 0 === e ? void 0 : e.isDuringValidTime) && (p = null === (a = l.view) || void 0 === a ? void 0 : a.task.taskId, o.shoppingCartInfo.productInfo[0].limitedDiscountTaskId = p), i.label = 1;
          case 1:
            return i.trys.push([1, 3, , 4]), [4, r.default.upShoppingCart({
              addShoppingCart: o
            })];
          case 2:
            if (h = i.sent(), console.log("shopping cart resp", h), 0 !== h.errcode && 108001 !== h.errcode && 1e5 !== h.errcode) throw P.reportUpShoppingCartError(o, h), this._addCartReport(o, 0), new Error(h.errmsg);
            return 0 === h.errcode ? (wx.showToast({
              title: "已加入购物袋",
              icon: "success",
              duration: 2e3
            }), this.getShoppingCartCount(), this._addCartReport(o, 1)) : 108001 === h.errcode ? ((null === (n = h.checkList) || void 0 === n ? void 0 : n.length) && h.checkList[0].inCart ? wx.showToast({
              title: "已加入购物袋",
              icon: "success",
              duration: 2e3
            }) : wx.showToast({
              title: "添加失败，库存不足",
              icon: "none",
              duration: 2e3
            }), this._addCartReport(o, 0)) : 1e5 === h.errcode && (wx.showToast({
              title: "暂无购买权限",
              icon: "none",
              duration: 2e3
            }), this._addCartReport(o, 0)), this.setData({
              skuDialogOpen: !1
            }), [3, 4];
          case 3:
            return f = i.sent(), this.setData({
              skuDialogOpen: !1
            }), wx.showToast({
              title: "添加失败",
              icon: "none",
              duration: 2e3
            }), console.log("add shopping cart err", f), [3, 4];
          case 4:
            return this.setData({
              upShoppingCartLoading: !1
            }), [2]
        }
      }))
    }))
  },
  onTapOpenSku: function(t, r, a, n, s) {
    return void 0 === t && (t = !0), void 0 === r && (r = !0), void 0 === a && (a = "加入购物袋"), void 0 === n && (n = "买！"), void 0 === s && (s = 2), o(this, void 0, void 0, (function() {
      return i(this, (function(o) {
        return this._canOpenSku() || this.data.isPreview ? (x.clickReporter(e(e({}, this.data.reportQuery), {
          widgetId: "select_sku",
          action: 1
        })), this.goodsRecommendReporter("select_sku"), this.loadingSkuInfo ? (wx.showToast({
          title: "信息正在加载,请1秒再操作",
          icon: "none",
          duration: 2e3
        }), [2]) : (this.setData({
          "btnCart.show": t,
          "btnBuy.show": r,
          skuDialogOpen: !0,
          skuDialogShoppingCartText: a,
          skuDialogBuyText: n,
          source: s,
          extraInfo: {
            pageName: "productDetail",
            source: s
          }
        }), x.skuDialogReporter(e(e({}, this.data.reportQuery), {
          action: 1,
          source: s,
          productSource: 1,
          pageName: "productDetail"
        })), [2])) : [2]
      }))
    }))
  },
  onSelectSkuChange: function(t) {
    for (var e, o = t.detail.selectedSku, i = t.detail.skuGroup, r = !1, a = 0; a < o.length && o[a].value; a++) a === o.length - 1 && (r = !0);
    var n = o.filter((function(t) {
      return "" !== t.value
    }));
    if (console.log("onSelectSkuChange", o, i), n.length) {
      var s = "已选 " + n.map((function(t) {
          return t.value
        })).join(" "),
        u = o.filter((function(t) {
          return "" === t.value
        }));
      l = "";
      if (u.length && (l = "请选择 " + u.map((function(t) {
          return 0 === t.key.indexOf("选择") ? t.key.replace("选择", "") : t.key
        })).slice(0, 3).join(" ")), 1 === u.length) {
        var d = 0;
        for (var c in i[u[0].key]) 3 === i[u[0].key][c].disabled && (d += 1);
        e = "共" + d + "种" + u[0].key + "可选"
      } else u.length > 1 && (e = u.map((function(t) {
        return 0 === t.key.indexOf("选择") ? t.key.replace("选择", "") : t.key
      })).slice(0, 3).join("、"), e += "可选");
      this.setData({
        skuKeyText: s,
        notSelectedSkuTip: l,
        skuKeyNotSelectText: e
      })
    } else {
      var l = "请选择 " + this.data.skuKey.split(" ").map((function(t) {
        return 0 === t.indexOf("选择") ? t.replace("选择", "") : t
      })).slice(0, 3).join(" ");
      this.setData({
        skuKeyText: this.data.skuKey,
        notSelectedSkuTip: l,
        skuKeyNotSelectText: ""
      })
    }
    r ? this.setData({
      "btnCart.disabled": !1,
      "btnBuy.disabled": !1,
      notSelectedSkuTip: "",
      skuKeyNotSelectText: ""
    }) : this.setData({
      selectedSku: null,
      "btnCart.disabled": !0,
      "btnBuy.disabled": !0
    })
  },
  onSelectAllSku: function(t) {
    var e = t.detail.sku;
    this.setData({
      selectedSku: e[e.length - 1]
    })
  },
  onBuyCntChange: function(t) {
    this.setData({
      buyCount: t.detail.count
    })
  },
  onBuyCntUnvalidate: function(t) {
    console.log("onBuyCntUnvalidate", t.detail);
    var e = t.detail,
      o = e.type,
      i = e.limit,
      r = e.value,
      a = this.data.spuLimitData,
      n = a.hasBuyNum,
      s = a.spuLimitNum;
    if ("EXCEED_LIMIT" === o && (this.data.buyCount !== i && this.setData({
        buyCount: t.detail.limit
      }), wx.showToast({
        title: "库存不足, 剩余" + t.detail.limit + "件",
        icon: "none",
        duration: 2e3
      })), "SPU_LIMIT" === o) {
      if (+n >= +s) return this.setData({
        buyCount: 0
      }), void this.showSpuLimitToast();
      var u = s - n;
      u > 0 && u < +r && (this.setData({
        buyCount: u
      }), this.showSpuLimitToast(r))
    }
  },
  _canOpenSku: function() {
    var t;
    return this.data.isLimited || !(this.data.product && this.data.product.productSkus && (null === (t = this.data.product.productSkus) || void 0 === t ? void 0 : t.length)) || !this.data.offShelf && !this.data.product.stockNum ? (wx.showToast({
      title: "活动太火爆，请稍后再试",
      icon: "none",
      duration: 2e3
    }), !1) : !this.data.offShelf && !this.data.isPreview
  },
  onTapBtnBuyAndSelectSku: function() {
    this._canOpenSku() && (this.data.hasSaleParam ? (this.setData({
      "reportQuery.widgetId": "buy_pop"
    }), this.onTapOpenSku(!1, !0, "确定", "确定", 4)) : (this.setData({
      "reportQuery.widgetId": "buy"
    }), this.onTapBtnBuy()))
  },
  onTapBtnCartAndSelectSku: function() {
    this._canOpenSku() && this.data.canAddCart && (this.data.hasSaleParam ? this.onTapOpenSku(!0, !1, "确定", "确定", 3) : this.onTapAddCart())
  },
  onTapBtnBuy: function() {
    return o(this, void 0, void 0, (function() {
      var t, o, r, a;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            return this.data.isLimited ? (wx.showToast({
              title: "活动太火爆，请稍后再试",
              icon: "none",
              duration: 2e3
            }), [2]) : this.data.product && this.data.product.productSkus && this.data.product.productSkus.length && (this.data.offShelf || this.data.product.stockNum) ? (t = this.data.spuLimitData, o = t.hasBuyNum, r = t.spuLimitNum, a = r - o, +r > -1 && (+o == +r || a < +this.data.buyCount) ? (this.showSpuLimitToast(), [2]) : this._canHandleBuy() ? (this.setData({
              handlingBuy: !0
            }), [4, l.default.checkHasAuth()]) : [2]) : (wx.showToast({
              title: "活动太火爆，请稍后再试",
              icon: "none",
              duration: 2e3
            }), [2]);
          case 1:
            return i.sent() ? this._handleBtnBuy() : this.setData({
              authDialogOpen: !0,
              currentAuth: 1,
              handlingBuy: !1
            }), x.skuDialogReporter(e({
              widgetId: this.data.btnCart.show ? "buy" : "buy_confirm",
              productId: this.data.productId,
              action: 2,
              productSource: 1,
              result: 1
            }, this.data.extraInfo)), [2]
        }
      }))
    }))
  },
  _isFirstPage: function() {
    var t = getCurrentPages();
    return 1 === t.length && t[0] === this
  },
  _handleBtnBuy: function() {
    var t, o, i, r, a, n, s, u, d, c, l = this,
      p = (null === (i = null === (o = null === (t = this.data.deliveryExpressFeeSelectInfo) || void 0 === t ? void 0 : t.filter((function(t) {
        return t.checked
      }))) || void 0 === o ? void 0 : o[0]) || void 0 === i ? void 0 : i.shippingMethod) || 0;
    if (this.data.hasSaleParam) {
      var h = this.data.selectedSku,
        f = {
          productId: h.skuKey.productKey.productId,
          skuId: v = h.skuKey.skuId,
          productCnt: this.data.buyCount,
          salePrice: h.salePrice,
          limitedDiscount: this.data.reportQuery.limitedDiscount,
          virtualType: (null === (r = this.data.product) || void 0 === r ? void 0 : r.info.virtualType) || 0
        };
      this.setNavigateData({
        expressProductInfos: [{
          templateId: null === (n = null === (a = this.data.product) || void 0 === a ? void 0 : a.info) || void 0 === n ? void 0 : n.expressInfo.templateId,
          productId: this.data.product && this.data.product.productKey.productId ? this.data.product.productKey.productId : 0
        }],
        deliveryExpressFee: this.data._deliveryExpressFee,
        productInfos: [f],
        fromShoppingCart: !1,
        isCouponCodeProduct: this.data.couponCodeInfo.isCouponCodeProduct,
        reportQuery: this.data.reportQuery,
        groupBuyInfo: {
          groupbuyId: (null === (s = this.data.groupBuyInfo) || void 0 === s ? void 0 : s.groupbuyId) || "",
          userGroupbuyId: this.data.groupBuyInfo.userGroupbuyId || ""
        },
        selectedDeliveryMethod: p,
        pickupAddressId: this.data.pickupAddressId
      }), this.setData({
        "reportQuery.skuId": v
      })
    } else {
      var g = this.data.product,
        v = g.productSkus[0].skuKey.skuId,
        m = g.productSkus[0].productSkuInfo.salePrice;
      !this.data.groupBuyInfo.isGroupBuyProduct || "2" !== this.data.groupBuyInfo.type && "3" !== this.data.groupBuyInfo.type || (m = this.data.groupBuyInfo.skuList[0].price);
      f = {
        productId: g.productKey.productId,
        skuId: v,
        productCnt: 1,
        salePrice: m,
        limitedDiscount: this.data.reportQuery.limitedDiscount
      };
      this.setNavigateData({
        expressProductInfos: [{
          templateId: null === (d = null === (u = this.data.product) || void 0 === u ? void 0 : u.info) || void 0 === d ? void 0 : d.expressInfo.templateId,
          productId: this.data.product && this.data.product.productKey.productId ? this.data.product.productKey.productId : 0
        }],
        deliveryExpressFee: this.data._deliveryExpressFee,
        productInfos: [f],
        fromShoppingCart: !1,
        isCouponCodeProduct: this.data.couponCodeInfo.isCouponCodeProduct,
        reportQuery: this.data.reportQuery,
        groupBuyInfo: {
          groupbuyId: (null === (c = this.data.groupBuyInfo) || void 0 === c ? void 0 : c.groupbuyId) || "",
          userGroupbuyId: this.data.groupBuyInfo.userGroupbuyId || ""
        },
        selectedDeliveryMethod: p,
        pickupAddressId: this.data.pickupAddressId
      }), this.setData({
        "reportQuery.skuId": v
      })
    }
    this.setData({
      skuDialogOpen: !1
    }), x.buyReporter(e({
      productSource: 1,
      result: 1
    }, this.data.reportQuery)), wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/payOrder/payOrder?fromRecommend=" + this.data.fromRecommend + "&planId=" + this.data.planId,
      complete: function() {
        l.setData({
          handlingBuy: !1
        })
      }
    })
  },
  setAuthSuccess: function() {},
  onTapAddCart: function() {
    return o(this, void 0, void 0, (function() {
      return i(this, (function(t) {
        switch (t.label) {
          case 0:
            return this._canHandleAddCart() ? (this.setData({
              upShoppingCartLoading: !0
            }), [4, l.default.checkHasAuth()]) : [2];
          case 1:
            return t.sent() ? this.addShoppingCart() : this.setData({
              authDialogOpen: !0,
              currentAuth: 2,
              upShoppingCartLoading: !1
            }), x.skuDialogReporter(e({
              widgetId: this.data.btnBuy.show ? "add_cart" : "add_cart_confirm",
              productId: this.data.productId,
              action: 2,
              productSource: 1,
              result: 1
            }, this.data.extraInfo)), [2]
        }
      }))
    }))
  },
  onTapShowAllSaleParam: function() {
    this.setData({
      showAllSaleParam: !this.data.showAllSaleParam
    })
  },
  onSkuDialogClose: function() {},
  onTapNavBack: function() {
    wx.navigateBack({
      delta: 1
    })
  },
  onCloseAuthDialog: function() {},
  onTapKf: function() {
    return o(this, void 0, void 0, (function() {
      var t, e, o, a, n, s;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            if (!this._canHandleKf()) return [2];
            i.label = 1;
          case 1:
            return i.trys.push([1, 3, , 4]), wx.enterContactForPlugin ? [4, r.default.getKFInfo()] : (wx.showToast({
              title: "当前微信版本过低，暂不支持客服功能，请升级微信版本",
              icon: "none",
              duration: 2e3
            }), [2]);
          case 2:
            return (t = i.sent()).isKf ? (e = t.username, o = t.appid, a = t.title, n = t.subtitle, wx.enterContactForPlugin({
              appId: o,
              sessionFrom: o,
              userName: e + "@app",
              title: a,
              subTitle: n,
              sendMessageTitle: this.data.product && this.data.product.info.title,
              showMessageCard: !0,
              sendMessageImg: this.data.headSwiper[this.data.currentHeadSwiperIndex].src || "",
              sendMessagePath: "productDetail?productId=" + this.data.productId + "&minishopScene=3",
              success: function(t) {
                console.log("enterContact suc", t);
                var e = t.path,
                  o = t.query;
                e && (o.productId ? (console.log("--------商详页特殊逻辑---------"), wx.redirectTo({
                  url: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + o.productId,
                  success: function(t) {
                    console.log("redirectTo suc", t)
                  },
                  fail: function(t) {
                    console.log("redirectTo fail", t)
                  }
                })) : o.minishopScene && 1 === parseInt(o.minishopScene, 10) ? (console.log("--------订单详情页特殊逻辑---------"), wx.redirectTo({
                  url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + o.orderId,
                  success: function(t) {
                    console.log("redirectTo suc", t)
                  },
                  fail: function(t) {
                    console.log("redirectTo fail", t)
                  }
                })) : o.minishopScene && 2 === parseInt(o.minishopScene, 10) && (console.log("--------售后详情页特殊逻辑---------"), wx.redirectTo({
                  url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + o.orderId,
                  success: function(t) {
                    console.log("redirectTo suc", t)
                  },
                  fail: function(t) {
                    console.log("redirectTo fail", t)
                  }
                })))
              },
              fail: function(t) {
                console.log("enterContact fail", t), wx.showToast({
                  title: "获取客服信息失败",
                  icon: "none",
                  duration: 2e3
                })
              }
            }), [3, 4]) : (wx.showToast({
              title: "该商家暂未绑定客服",
              icon: "none",
              duration: 2e3
            }), [2]);
          case 3:
            return s = i.sent(), wx.showToast({
              title: "获取客服信息失败",
              icon: "none",
              duration: 2e3
            }), console.error(s), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  onTapServiceInfoCell: function() {
    this.setData({
      serviceDialogOpen: !0
    })
  },
  onTapMaskPage: function() {
    wx.showToast({
      title: "点击右下角“前往小程序”，体验完整能力",
      icon: "none",
      duration: 2e3
    })
  },
  onTapPic: function(t) {
    p.default.rememberContext = !0, wx.previewImage({
      current: t.target.dataset.src,
      urls: this.data.headSwiper.map((function(t) {
        return t.src
      })),
      fail: function(t) {
        console.log(t)
      }
    })
  },
  onTapDetailPic: function(t) {
    var e, o;
    p.default.rememberContext = !0;
    var i = this.data.product;
    wx.previewImage({
      current: t.target.dataset.src,
      urls: ((null === (o = null === (e = null == i ? void 0 : i.info) || void 0 === e ? void 0 : e.detail) || void 0 === o ? void 0 : o.detailImg) || []).map((function(t) {
        return t
      })),
      fail: function(t) {
        console.log(t)
      }
    })
  },
  onTapBack: function() {
    x.clickReporter(e(e({}, this.data.reportQuery), {
      widgetId: "back",
      action: 1
    }))
  },
  _handleShareTimeLine: function() {
    this.setData({
      isShareTimeLine: !0
    })
  },
  _canHandleBuy: function() {
    if (this.data.btnBuy.disabled && this.data.notSelectedSkuTip) return wx.showToast({
      title: this.data.notSelectedSkuTip,
      icon: "none",
      duration: 2e3
    }), !1;
    if (this.data.isLimited || !(this.data.product && this.data.product.productSkus && this.data.product.productSkus.length) || !this.data.offShelf && !this.data.product.stockNum) return wx.showToast({
      title: "活动太火爆，请稍后再试",
      icon: "none",
      duration: 2e3
    }), !1;
    var t = this.data.spuLimitData,
      e = t.hasBuyNum,
      o = t.spuLimitNum;
    return +o > -1 && (+e == +o || o - e < +this.data.buyCount) ? (this.showSpuLimitToast(), !1) : !(this.data.offShelf || this.data.btnBuy.disabled || this.data.handlingBuy || this.data.isPreview)
  },
  _canHandleAddCart: function() {
    return this.data.btnCart.disabled && this.data.notSelectedSkuTip ? (wx.showToast({
      title: this.data.notSelectedSkuTip,
      icon: "none",
      duration: 2e3
    }), !1) : this.data.isLimited || !(this.data.product && this.data.product.productSkus && this.data.product.productSkus.length) || !this.data.offShelf && !this.data.product.stockNum ? (wx.showToast({
      title: "活动太火爆，请稍后再试",
      icon: "none",
      duration: 2e3
    }), !1) : !(this.data.btnCart.disabled || this.data.isPreview || this.data.upShoppingCartLoading || !this.data.canAddCart)
  },
  _canHandleKf: function() {
    return !this.data.isPreview
  },
  _canHandleGoHome: function() {
    return !this.data.isPreview
  },
  _addCartReport: function(t, e) {
    x.addCartReport(t, e, this.data.reportQuery, this.data.couponInfo, this.data.product)
  },
  reportClick: function(t) {
    var o = t.target.dataset.widget || t.currentTarget.dataset.widget;
    x.clickReporter(e(e({}, this.data.reportQuery), {
      widgetId: o,
      action: 1
    })), this.goodsRecommendReporter(o)
  },
  drawPoster: function() {
    var t = this;
    try {
      var e = this.data.headSwiper[0].src,
        r = this.data.salePriceText[0],
        a = this.data.marketPriceText[0];
      this.createSelectorQuery().select("#limitedDiscountPoster").node().exec((function(n) {
        return o(t, void 0, void 0, (function() {
          var t, o, s, u;
          return i(this, (function(i) {
            switch (i.label) {
              case 0:
                return t = n[0].node, o = t.getContext("2d"), console.log("rendering ctx", o), s = new f.default(t, o), u = this, [4, s.paint({
                  bgI: e,
                  salePrice: r,
                  marketPrice: a
                })];
              case 1:
                return u.limitedDiscountPoster = i.sent(), [2]
            }
          }))
        }))
      }))
    } catch (t) {
      console.log(t)
    }
  },
  onTapSubscribeSnapUp: function() {
    return o(this, void 0, void 0, (function() {
      var o, a, n, s, u;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            if (this.data.subscribeSnapUping) return [2];
            this.setData({
              subscribeSnapUping: !0
            }), i.label = 1;
          case 1:
            if (i.trys.push([1, 3, , 4]), !(o = this.data.limitedDiscountProductInfo.vm)) throw new Error("抢购信息错误");
            return o.canSubscribeSnapUp() ? (a = this.data.limitedDiscountProductInfo.vm.getTaskId(), [4, r.default.subscribeSnapUp({
              taskId: a
            })]) : (wx.showToast({
              title: "当前商品将于" + o.getRemainingMintue() + "分钟后开始抢购，做好准备哦!",
              icon: "none"
            }), this.setData({
              subscribeSnapUping: !1
            }), [2]);
          case 2:
            if (0 !== (n = i.sent()).errcode) throw P.reportSubscribeSnapUpError(this.data.productId, a, n), new Error("errcode: " + n.errcode);
            return wx.showToast({
              title: "开抢五分钟前将通知提示!",
              icon: "none",
              duration: 1500
            }), o.setSubscribeSnapUp(), [3, 4];
          case 3:
            return s = i.sent(), u = "object" === t(s) ? s.message || "" : s, wx.showToast({
              title: "预约失败，" + u,
              icon: "none"
            }), [3, 4];
          case 4:
            return this.setData({
              subscribeSnapUping: !1
            }), x.clickReporter(e(e({}, this.data.reportQuery), {
              widgetId: "flash_sale_book",
              action: 1
            })), [2]
        }
      }))
    }))
  },
  _wxReportShare: function(t) {
    m.default(I.default.EVENT_NAME.WXDATA_PAGE_SHARE, e(e(e({}, y.default.getBaseProductInfo(this.data.product)), t), {
      is_goods_page: 1,
      share_title: this.data.product.info.title
    }))
  },
  showSpuLimitToast: function(t) {
    var e = this.data.spuLimitData,
      o = e.hasBuyNum,
      i = e.spuLimitNum,
      r = "",
      a = i - o,
      n = t || this.data.buyCount;
    o === i || a < 0 ? r = "限购" + i + "件 已达到购买上限" : a > 0 && a < n && (r = "限购" + a + "件"), r && wx.showToast({
      title: r,
      icon: "none",
      duration: 2e3
    })
  },
  onShare: function() {
    S.default.setProductImgMap(this.vm.view), this.setData({
      shareDialogOpen: !0
    })
  },
  handleShare: function(t) {
    var e, o = (null === (e = t.detail) || void 0 === e ? void 0 : e.type) || 1;
    wx.setStorageSync(D.cacheKey.shareCurrentTab, o), wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/productShare/productShare?productId=" + this.data.productId
    })
  },
  cancelShare: function() {
    this.setData({
      shareDialogOpen: !1
    })
  },
  getShopUserInfo: function() {
    var t, e, r, a;
    return o(this, void 0, void 0, (function() {
      var o, n, s, u, d;
      return i(this, (function(i) {
        switch (i.label) {
          case 0:
            return o = wx.getAccountInfoSync(), n = o.miniProgram.appId, [4, R.GetShopUserInfo({
              appId: n
            })];
          case 1:
            return 0 === (s = i.sent()).errcode && (u = !0, d = !0, ((null === (t = s.userInfo) || void 0 === t ? void 0 : t.isShopStaff) || (null === (e = s.userInfo) || void 0 === e ? void 0 : e.isShopGuide) || (null === (r = s.userInfo) || void 0 === r ? void 0 : r.isFinderSharer) || (null === (a = s.userInfo) || void 0 === a ? void 0 : a.isFinderAgent)) && (u = !1, d = !1), this.setData({
              showNormalShare: u,
              showNormalShareText: d
            })), [2]
        }
      }))
    }))
  },
  onTapGroupBuy: function(t) {
    var o = t.currentTarget.dataset,
      i = o.type,
      r = o.gid,
      a = o.uid,
      n = this.data.groupBuyInfo,
      s = n.groupBuySkus,
      u = n.productSkus;
    "2" === i ? (this.setGroupBuyData(s, !0, i, r, ""), x.clickReporter(e(e({}, this.data.reportQuery), {
      userGroupbuyId: "",
      widgetId: "launch_pintuan",
      action: 1
    }))) : "3" === i ? (this.setGroupBuyData(s, !0, i, r, a), x.clickReporter(e(e({}, this.data.reportQuery), {
      userGroupbuyId: a,
      widgetId: "participate_pintuan_bottombar",
      action: 1
    }))) : (this.setGroupBuyData(u, !1, i, "", ""), x.clickReporter(e(e({}, this.data.reportQuery), {
      userGroupbuyId: "",
      widgetId: "original_price_pintuan",
      action: 1
    })))
  },
  onTapGroupBar: function(t) {
    var o = t.detail,
      i = o.type,
      r = o.gid,
      a = o.uid,
      n = this.data.groupBuyInfo.groupBuySkus;
    x.clickReporter(e(e({}, this.data.reportQuery), {
      userGroupbuyId: a,
      widgetId: "participate_pintuan_picbar",
      action: 1
    })), this.setGroupBuyData(n, !0, i, r, a)
  },
  onTapOpenStoreMap: function() {
    var t = this.data.offlineStoreInfo;
    t.addressInfo.lat && t.addressInfo.lng && wx.openLocation({
      latitude: t.addressInfo.lat,
      longitude: t.addressInfo.lng,
      name: t.name || "",
      address: t.addressFullText,
      scale: 18
    })
  },
  setGroupBuyData: function(t, e, o, i, r, a) {
    void 0 === a && (a = 1), this.setData({
      productSkus: t,
      "groupBuyInfo.type": o,
      isGroupBuyProduct: e,
      "groupBuyInfo.userGroupbuyId": r,
      "groupBuyInfo.groupbuyId": i,
      buyCount: a
    }), this.onTapBtnBuyAndSelectSku()
  },
  toggleGroupBuyPop: function(t) {
    var e = this;
    void 0 === t && (t = !0);
    var o = 0,
      i = -56;
    t || (o = -56, i = 0), this.animate(".group-purchase__pop", [{
      translateY: o,
      ease: "ease"
    }, {
      translateY: i,
      ease: "ease"
    }], 300, (function() {
      e.setData({
        "groupBuyInfo.showPop": t
      })
    }))
  },
  onPageScroll: function(t) {
    var e = t.scrollTop || 0,
      o = this.data.goodsRecommendScrollHeight,
      i = this.data.goodsRecommendInVisibleArea;
    0 !== o && e >= o && !i && this.setData({
      goodsRecommendInVisibleArea: !0
    })
  },
  batchGetSKUInfo: function(t) {
    var e, a;
    return void 0 === t && (t = {}), o(this, void 0, void 0, (function() {
      var o, n, s, u, d, c, l, p, h, f, g, v, m = this;
      return i(this, (function(i) {
        if (o = null === (e = null == t ? void 0 : t.skuIdList) || void 0 === e ? void 0 : e.skuIds, n = {}, ((null === (a = null == t ? void 0 : t.skuList) || void 0 === a ? void 0 : a.skuInfo) || []).forEach((function(t) {
            n[t.skuId] = t.skuSnapId
          })), !o || 0 === o.length) return [2];
        for (this.loadingSkuInfo = !0, 50, s = Math.ceil(o.length / 50), u = [], d = [], c = 0; c < s; c++) l = 50 * c, p = 50 * (c + 1), h = o.slice(l, p), f = h.map((function(t) {
          return {
            skuId: t
          }
        })), g = h.map((function(t) {
          return {
            skuId: t,
            snapId: n[t]
          }
        })), d.push({
          skuKeys: f
        }), v = r.default.batchGetSKUInfo({
          skuKeys: f,
          skuSnapKeys: g
        }), u.push(v);
        return Promise.all(u).then((function(t) {
          var e = [];
          t.forEach((function(t, o) {
            var i;
            t.productSkus && 0 !== (null === (i = t.productSkus) || void 0 === i ? void 0 : i.length) || P.reportProductSkuError(d[o], t), e = e.concat(t.productSkus || [])
          }));
          var o = m.productBasicInfo;
          o.product.productSkus = e, m.vm.update(o), m.handleProductData(o), m.loadingSkuInfo = !1
        })), [2]
      }))
    }))
  },
  onTapGoProductComment: function() {
    x.clickReporter(e(e({}, this.data.reportQuery), {
      widgetId: "evaluation",
      action: 1,
      skuId: this.data.commentSkuId
    })), wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/productComment/productComment?productId=" + this.data.productId
    })
  },
  onUpdateCommentTotalNum: function(t) {
    console.log("onUpdateCommentTotalNum", t);
    var o = t.detail,
      i = o.totalNum,
      r = o.skuId,
      a = o.hasShowItem;
    this.setData({
      commentTotalNum: i,
      commentSkuId: r,
      showCommentItem: a
    }), x.clickReporter(e(e({}, this.data.reportQuery), {
      widgetId: "evaluation",
      action: 2,
      skuId: r
    }))
  },
  setInitProductError: function() {
    return (!this.data.productId || !T.checkProductValid(this.data.productId)) && (this.setData({
      errTxt: "商品详情页初始化失败，缺少必要参数",
      isLoading: !1,
      initError: !0
    }), !0)
  },
  isOfflineStore: function(t, e) {
    var o = wx.getLaunchOptionsSync();
    return !(!(null == t ? void 0 : t.useOffline) || e || 1177 === o.scene)
  },
  isChannels: function() {
    var t = wx.getLaunchOptionsSync();
    console.log("isChannels", t), 1177 !== t.scene ? this.setData({
      isChannelsScene: !1
    }) : this.setData({
      isChannelsScene: !0
    })
  }
});