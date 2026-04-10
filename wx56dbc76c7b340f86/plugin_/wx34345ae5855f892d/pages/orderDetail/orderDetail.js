require("../../@babel/runtime/helpers/Arrayincludes");
var e, t, r, a, o = function() {
    return (o = Object.assign || function(e) {
      for (var t, r = 1, a = arguments.length; r < a; r++)
        for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
      return e
    }).apply(this, arguments)
  },
  i = function(e, t, r, a) {
    return new(r || (r = Promise))((function(o, i) {
      function n(e) {
        try {
          d(a.next(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        try {
          d(a.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function d(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(n, s)
      }
      d((a = a.apply(e, t || [])).next())
    }))
  },
  n = function(e, t) {
    var r, a, o, i, n = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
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
          for (; n;) try {
            if (r = 1, a && (o = 2 & i[0] ? a.return : i[0] ? a.throw || ((o = a.return) && o.call(a), 0) : a.next) && !(o = o.call(a, i[1])).done) return o;
            switch (a = 0, o && (i = [2 & i[0], o.value]), i[0]) {
              case 0:
              case 1:
                o = i;
                break;
              case 4:
                return n.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                n.label++, a = i[1], i = [0];
                continue;
              case 7:
                i = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (!(o = n.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  n = 0;
                  continue
                }
                if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                  n.label = i[1];
                  break
                }
                if (6 === i[0] && n.label < o[1]) {
                  n.label = o[1], o = i;
                  break
                }
                if (o && n.label < o[2]) {
                  n.label = o[2], n.ops.push(i);
                  break
                }
                o[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            i = t.call(e, n)
          } catch (e) {
            i = [6, e], a = 0
          } finally {
            r = o = 0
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
var s = require("number-precision"),
  d = require("../../libs/cgi"),
  u = require("../../viewModels/order/orderDetailVM"),
  l = require("../../viewModels/expressInfo/expressInfoVm"),
  p = require("../addRefund/refundConfig"),
  c = require("../../libs/actionReport/commonReport"),
  h = require("../../libs/reporter"),
  f = require("../../libs/logger/index"),
  g = require("../../behaviors/commonBehavior"),
  v = require("../../behaviors/commentBehavior"),
  m = require("../../enums/ShippingMethodEnum"),
  I = require("../../enums/OrderTypeEnum"),
  D = require("../../libs/wxReport/index"),
  w = require("../../libs/wxReport/order/index"),
  x = require("../../libs/wxReport/constant"),
  y = require("../../viewModels/insurance/insuranceBaseVM"),
  T = require("../../libs/util"),
  C = require("../../viewModels/order/statusCode"),
  S = require("../../libs/mpClose"),
  b = require("../../viewModels/comment/enums"),
  A = require("./utilFunctions/backNative"),
  P = require("./utilFunctions/navigateTo"),
  _ = require("./utilFunctions/redirectTo"),
  k = require("../../libs/request/productMinorRequest/cgi"),
  O = require("../../libs/payment/index"),
  R = new u.default,
  E = new l.default,
  L = c.default.getLogidReporter(19315),
  F = c.default.getLogidReporter(22235),
  M = c.default.getLogidReporter(21762),
  B = new y.default,
  N = c.default.getLogidReporter(23925),
  U = getCurrentPages(),
  G = {
    page_path: null !== (t = null === (e = U[U.length - 1]) || void 0 === e ? void 0 : e.route) && void 0 !== t ? t : "",
    last_page: null !== (a = null === (r = U[U.length - 2]) || void 0 === r ? void 0 : r.route) && void 0 !== a ? a : ""
  };
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [g.default, v.default, "wx://component-export"],
  properties: {
    channelsCommentBtnText: {
      type: String,
      value: ""
    }
  },
  data: {
    isFromChannels: !1,
    baseInfo: {
      orderId: 0
    },
    navbar: {
      title: "订单详情",
      loading: !1,
      left: {
        text: "",
        css: "icon_back"
      },
      delta: 1
    },
    dialog: {},
    orderDetail: {},
    refundBaseInfo: {
      selectedRefundType: 0,
      selectedReceiveStatus: 0
    },
    showBottomBar: !1,
    showPopList: !1,
    cancelReasonDialogOpen: !1,
    isLoadingOrderData: !1,
    isLoadingExpressInfo: !1,
    processExpressInfoError: !1,
    expressMiniprogramAppid: "wx42d0f9d3299353f7",
    refundTypeDialog: {
      open: !1,
      title: "选择退款类型",
      list: p.RefundType
    },
    status: 0,
    productStatusDialog: {
      open: !1,
      title: "选择货品状态",
      list: p.ReceiveStatus
    },
    expressInfoSummary: {},
    refundProductData: {},
    productListToDeliver: [],
    expressInfoList: [],
    retailerAddressInfo: {},
    actionLoad: {},
    isLocked: !1,
    enterPage: !1,
    fromPayOrder: !1,
    groupInfo: {
      name: "",
      desc: "",
      qrcode: "",
      title: "",
      headImg: "",
      expired: !0,
      expand: !1
    },
    expressType: 1,
    afterSaleInfo: {},
    _pageName: "orderDetail",
    _appid: "",
    realAppid: "",
    payAppid: "",
    isGuarantee: !1,
    isPersonalShop: wx.getStorageSync("isPersonalShop"),
    showHomeIcon: !1,
    showRecommendDialog: !1,
    showOpenStoreDialog: !1,
    insuranceData: {},
    timeRemainingText: "",
    timer: null,
    expiryText: "",
    curOrderType: I.default.ORDER_TYPE_UNKNOWN,
    isSameCityOrPickupOrder: !1,
    showKfQrcode: !1,
    kfWechatQrcodeMedia: "",
    hideTopStatus: !1,
    showFullScreenImg: -1,
    showAllOrderBaseInfo: !1,
    opacity: 1,
    showPickUpMask: !1,
    boundingClientInfo: {
      width: 0,
      height: 0
    },
    fugouCoupon: {
      id: "",
      showFugouTips: !1,
      receiveStatus: 1,
      price: "",
      validNum: 0,
      expireNum: "",
      couponInfo: {},
      userCouponId: ""
    },
    salesFinderName: "",
    salesFinderUsername: "",
    useNativeOrderDetail: !1,
    evaluationStatus: -1
  },
  observers: {
    "isFromChannels, orderDetail.isGuaranteeFastDelivery": function(e, t) {
      this.setData({
        useNativeOrderDetail: e || t
      })
    }
  },
  export: function() {
    return {
      onLoad: this.onLoad.bind(this),
      onPageScroll: this.onPageScroll.bind(this)
    }
  },
  lifetimes: {
    detached: function() {
      this.data.timer && clearTimeout(this.data.timer)
    },
    storeInfo: {},
    actionSheet: {
      open: !1,
      title: "",
      actions: []
    },
    showCouponDialog: !1
  },
  methods: {
    onPageScroll: function(e) {
      var t = e.scrollTop,
        r = this.data.opacity;
      if (t <= 5 && 1 !== r) {
        this.setData({
          opacity: 1
        });
        var a = {
          frontColor: "#ffffff",
          backgroundColor: "#00ffff",
          animation: {
            duration: 400,
            timingFunc: "easeIn"
          }
        };
        wx.setNavigationBarColor(a), this.triggerEvent("setNavigationBarColor", a)
      } else if (t < 80 && t > 5) this.setData({
        opacity: .95 - (t / 80).toFixed(1)
      });
      else if (t >= 80 && 0 !== r) {
        this.setData({
          opacity: 0
        });
        a = {
          frontColor: "#000000",
          backgroundColor: "#ffffff",
          animation: {
            duration: 400,
            timingFunc: "easeIn"
          }
        };
        wx.setNavigationBarColor(a), this.triggerEvent("setNavigationBarColor", a)
      }
    },
    getEvaluationStatus: function(e) {
      var t = this.data.baseInfo.orderId;
      return d.default.getEvaluationStatus({
        order_id: this.getEvaluationId(t),
        init_if_not_exist: "init" === e
      })
    },
    getEvaluationId: function(e) {
      var t = "",
        r = String(e);
      return r.startsWith("UID") || r.startsWith("MiniStore") || r.startsWith("Component") ? t = r : r.startsWith("1") ? t = "MiniStore-" + r : r.startsWith("3") && (t = "UID-" + r), t
    },
    onLoad: function(e) {
      var t;
      return i(this, void 0, void 0, (function() {
        var r, a, o, i, s = this;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return r = getCurrentPages(), a = !1, console.log(">>>pages", r), console.log("order detail query", e), 1 === r.length && r[0] && "__plugin__/wx34345ae5855f892d/pages/orderDetail/orderDetail" === r[0].route && (a = !0), "true" === e.fromRecommend && this.setData({
                fromRecommend: !0,
                planId: e.planId
              }), e.orderId ? (console.log("query", e), this.setData({
                showHomeIcon: a,
                "baseInfo.orderId": e.orderId,
                "navbar.delta": e.backDelta ? e.backDelta : 1,
                actionLoad: {
                  orderId: e.orderId,
                  page: 6
                },
                fromPayOrder: "true" === e.fromPayOrder,
                payOrder: "true" === e.payOrder,
                realAppid: e.realAppid || "",
                payAppid: e.payAppid || "",
                isFromChannels: "true" === e.isFromChannels || !1,
                salesFinderName: e.salesFinderName || "",
                salesFinderUsername: e.salesFinderUsername || ""
              }, (function() {
                s.loadOrderInfo(), s.getGroupInfo(), e.realAppid && s.getShopCenterInfo(e.realAppid), s.data.payOrder && s.data.realAppid && s.onTapBtnPay()
              }))) : e.isGuarantee ? (o = this.getOpenerEventChannel(), this.setData({
                enterPage: !0
              }), o.on("init", (function(t) {
                var r;
                console.error("orderDetail: init", t);
                var o = T.convertToCamelCaseKey(t);
                R.dataView = o.order.busiId || o.order.orderId, console.error("currentData: ", o), s.setData({
                  showHomeIcon: a,
                  "baseInfo.orderId": o.order.busiId || o.order.orderId,
                  orderDetail: o.order,
                  retailerAddressInfo: o.order.retailerAddressInfo,
                  actionLoad: {
                    orderId: o.order.orderId + "",
                    page: 6
                  },
                  realAppid: e.realAppid || "",
                  isGuarantee: e.isGuarantee,
                  storeInfo: o.order.storeInfo,
                  showBottomBar: 0 !== (null === (r = o.order.allowOperateBtns) || void 0 === r ? void 0 : r.length),
                  hasExpressInfo: o.order.hasExpressInfo,
                  expressInfoSummary: o.order.fastMailInfoSummary,
                  expressType: o.order.deliveryType,
                  expressInfoList: o.order.fastMailInfoList,
                  productListToDeliver: o.order.productListToDeliver
                }, (function() {
                  s.addActionSheets();
                  var e = s.data.orderDetail,
                    t = void 0 === e ? {} : e,
                    r = t.shippingMethod,
                    a = void 0 === r ? -1 : r,
                    o = t.status,
                    i = void 0 === o ? "" : o,
                    n = t.createTime,
                    d = t.priceText,
                    u = void 0 === d ? {} : d,
                    l = t.productList,
                    p = void 0 === l ? [] : l,
                    c = null == p ? void 0 : p.map((function(e) {
                      return e.productId + ":" + e.skuId + ":" + e.productPriceText + ":" + e.productCnt
                    })).join(":#:");
                  G.delivery_type = (a + 1).toString(), G.status = i.toString(), G.create_time = n, G.amount = u.orderPriceText, G.skus = c
                }))
              }))) : (o = this.getOpenerEventChannel(), this.setData({
                enterPage: !0
              }), o.on("init", (function(t) {
                console.log("orderDetail: init", t), S.checkMpClose(S.pageMap.orderDetail, {
                  orderTime: t.order.createTime
                }), R.dataView = t.order, s.setData({
                  showHomeIcon: a,
                  "baseInfo.orderId": t.order.orderId,
                  orderDetail: t.order,
                  actionLoad: {
                    orderId: t.order.orderId + "",
                    page: 6
                  },
                  realAppid: e.realAppid || "",
                  isGuarantee: e.isGuarantee
                }, (function() {
                  s.loadOrderInfo(!0), s.getGroupInfo(), s.getShopCenterInfo();
                  var e = s.data.orderDetail,
                    t = void 0 === e ? {} : e,
                    r = t.shippingMethod,
                    a = void 0 === r ? -1 : r,
                    o = t.status,
                    i = void 0 === o ? "" : o,
                    n = t.createTime,
                    d = t.priceText,
                    u = void 0 === d ? {} : d,
                    l = t.productList,
                    p = void 0 === l ? [] : l,
                    c = null == p ? void 0 : p.map((function(e) {
                      return e.productId + ":" + e.skuId + ":" + e.productPriceText + ":" + e.productCnt
                    })).join(":#:");
                  G.delivery_type = (a + 1).toString(), G.status = i.toString(), G.create_time = n, G.amount = u.orderPriceText, G.skus = c
                }))
              }))), [4, this.setCanUseComment(this.data.realAppid)];
            case 1:
              return n.sent(), f.default.log("orderId: " + this.data.baseInfo.orderId), i = {
                frontColor: "#ffffff",
                backgroundColor: "#ff0000",
                animation: {
                  duration: 400,
                  timingFunc: "easeIn"
                }
              }, wx.setNavigationBarColor(i), this.triggerEvent("setNavigationBarColor", i), G.order_id = null === (t = this.data.baseInfo.orderId) || void 0 === t ? void 0 : t.toString(), [2]
          }
        }))
      }))
    },
    onShow: function() {
      var e = wx.getAccountInfoSync();
      this.setData({
        _appid: e.miniProgram.appId
      }), G.bizuin = e.miniProgram.appId, this.data.isGuarantee ? this.addActionSheets() : (this.data.baseInfo.orderId && !this.data.enterPage && this.loadOrderInfo(!0), setTimeout((function() {
        N(o(o({}, G), {
          event_id: "8"
        }))
      }), 1e3))
    },
    onHide: function() {
      this.setData({
        enterPage: !1
      })
    },
    onRetailerAddressTap: function() {
      return i(this, void 0, void 0, (function() {
        return n(this, (function(e) {
          switch (e.label) {
            case 0:
              return e.trys.push([0, 2, , 3]), [4, wx.openLocation({
                latitude: this.data.retailerAddressInfo.addressInfo.lat,
                longitude: this.data.retailerAddressInfo.addressInfo.lng,
                address: this.data.retailerAddressInfo.addressInfo.detailInfo,
                name: this.data.retailerAddressInfo.name
              })];
            case 1:
              return e.sent(), [3, 3];
            case 2:
              return e.sent(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onTapPopTarget: function() {
      this.setData({
        showPopList: !this.data.showPopList
      }), N(o(o({}, G), {
        event_id: "7",
        button_name: "8"
      }))
    },
    onTapActionSheet: function(e) {
      var t = e.target.dataset.action;
      this.data.actionSheet.actions.filter((function(e) {
        return e.text === t.text
      }))[0].success()
    },
    onGoWxaOrderDetail: function() {
      wx.navigateToMiniProgramDirectly({
        appId: this.data.realAppid,
        path: this.data.orderDetail.wxaOrderDetailPath,
        envVersion: "release"
      })
    },
    loadOrderInfo: function(e) {
      var t, r, a, u, l, p, c, f, g;
      return void 0 === e && (e = !1), i(this, void 0, void 0, (function() {
        var v, I, D, w, x, y, T, C, A, P, _, k, O, L = this;
        return n(this, (function(F) {
          switch (F.label) {
            case 0:
              if (this.data.isLoadingOrderData) return [2];
              F.label = 1;
            case 1:
              return F.trys.push([1, 11, , 12]), this.setData({
                isLoadingOrderData: !0
              }), e || wx.showLoading({
                title: "加载中"
              }), v = !1, !this.data.isFromChannels || this.data.salesFinderName && this.data.salesFinderUsername || (v = !0), [4, Promise.all([d.default.getOrder({
                realWxaproductAppid: this.data.realAppid,
                orderKey: {
                  orderId: null === (t = this.data.baseInfo.orderId) || void 0 === t ? void 0 : t.toString()
                },
                needSalesFinderInfo: v
              }), this.getEvaluationStatus().catch((function(e) {
                return console.log("yuuang evaluateStatus error", e), {}
              }))])];
            case 2:
              return I = F.sent(), D = I[0], w = I[1], console.log("yuuang", w), this.setData({
                isLoadingOrderData: !1
              }), this.report("loadOrderInfo", D), wx.hideLoading(), 0 === D.errcode ? [3, 3] : (wx.showToast({
                title: D.errmsg || "获取订单信息失败,errcode:" + D.errcode,
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "getOrderError",
                key: "errcode",
                err_code: D.errcode,
                detail: {
                  orderId: this.data.baseInfo.orderId,
                  resp: D
                }
              }), h.reporter.send(), [3, 10]);
            case 3:
              return S.checkMpClose(S.pageMap.orderDetail, {
                orderTime: D.order.createTime
              }), console.log("resp.order", D), R.updateOrderDetail(D.order, this.data.isFromChannels), console.log("orderVm: ", R), x = R.dataView.hasExpressInfo, R.dataView.shippingMethod === m.default.ShippingMethodSameCity && (x = !0), y = this._checkHasOperateBtns(R.dataView), (null === (r = R.dataView.timeRemaining) || void 0 === r ? void 0 : r.expireTime) && (this.setData({
                timeRemainingText: R.dataView.timeRemaining.getCountDownText()
              }), this.startCountDown(R.dataView.timeRemaining)), [4, d.default.getOrderRepurchaseCouponInfo({
                orderId: null === (a = this.data.baseInfo.orderId) || void 0 === a ? void 0 : a.toString()
              }).catch((function() {
                return null
              }))];
            case 4:
              return T = F.sent(), C = "", 0 !== (null == T ? void 0 : T.errcode) ? [3, 7] : (C = T.repurchaseCouponInfo.couponKey.couponId, [4, d.default.getCouponDetail({
                couponId: C
              })]);
            case 5:
              return 0 !== (A = F.sent()).errcode ? [3, 7] : (P = s.default.divide(A.coupon.couponInfo.discountInfo.discountFee, 100), _ = T.repurchaseCouponInfo.receiveStatus, A.coupon.checkCoupon.canReceive || (_ = 2), this.setData({
                "fugouCoupon.showFugouTips": !0,
                "fugouCoupon.price": "￥" + P,
                "fugouCoupon.id": C,
                "fugouCoupon.receiveStatus": _,
                "fugouCoupon.validNum": A.coupon.couponInfo.validInfo.validDayNum,
                "fugouCoupon.userCouponId": null === (u = T.repurchaseCouponInfo) || void 0 === u ? void 0 : u.userCouponId,
                "fugouCoupon.couponInfo": A.coupon.couponInfo
              }), [4, this.setExpireNum()]);
            case 6:
              F.sent(), F.label = 7;
            case 7:
              return R.dataView.shippingMethod === m.default.ShippingMethodPickup && [20, 30].includes(R.dataView.status) && (this.onUserCaptureScreen(), this.onPickUpLongPollOrderStatus()), k = b.default.enEvaluationStatus, this.data.canUseComment && [k.EVALUATION_STATUS_WAIT, k.EVALUATION_STATUS_DONE].includes(D.order.evaluationStatus) ? [4, R._getCommentInfo(this.data.realAppid)] : [3, 9];
            case 8:
              F.sent(), F.label = 9;
            case 9:
              this.data.isFromChannels && this.triggerEvent("refreshCommentStatus"), v && this.data.isFromChannels && this.setData({
                salesFinderName: (null === (p = null === (l = R.dataView) || void 0 === l ? void 0 : l.salesFinderInfo) || void 0 === p ? void 0 : p.finderName) || "",
                salesFinderUsername: (null === (f = null === (c = R.dataView) || void 0 === c ? void 0 : c.salesFinderInfo) || void 0 === f ? void 0 : f.finderUsername) || ""
              }), 0 === (null == w ? void 0 : w.errcode) && this.setData({
                evaluationStatus: null === (g = null == w ? void 0 : w.cSideEvaluation) || void 0 === g ? void 0 : g.status
              }), this.setData({
                status: D.order.status,
                orderDetail: R.dataView,
                hasExpressInfo: x,
                showBottomBar: y,
                expressType: D.order.orderInfo.deliveryInfo.deliverType || 1
              }, (function() {
                return i(L, void 0, void 0, (function() {
                  var e, t, r, a, i, s, u, l, p, c, h, f, g, v, I, w, y, T, C, S;
                  return n(this, (function(n) {
                    switch (n.label) {
                      case 0:
                        return console.log(">>>showBottomBar>>>>--orderinfo", this.data), e = this.data.orderDetail, r = (t = void 0 === e ? {} : e).shippingMethod, a = void 0 === r ? -1 : r, i = t.status, s = void 0 === i ? "" : i, u = t.createTime, l = t.priceText, p = void 0 === l ? {} : l, c = t.productList, h = void 0 === c ? [] : c, f = t.orderInfo, g = (void 0 === f ? {} : f).deliveryInfo, v = (void 0 === g ? {} : g).pickupAddressId, I = void 0 === v ? "" : v, x && (E.resetExpressInfoData(), E.convertProductMap(R.dataView.productList), (3 !== this.data.expressType || this.data.orderDetail.multiPkgStatus > 0) && this.processExpressInfo(D.order.orderInfo.deliveryInfo)), 15 === this.data.status && M(o(o({}, this._getBaseReportQuery()), {
                          widgetId: "pintuan_invite",
                          action: 2
                        })), this.data.orderDetail.shippingMethod !== m.default.ShippingMethodPickup ? [3, 3] : Number(I) > 0 ? (this.getPickupAddress(), [3, 3]) : [3, 1];
                      case 1:
                        return [4, d.default.getAddress({
                          realWxaproductAppid: this.data.realAppid
                        })];
                      case 2:
                        w = n.sent(), (y = null === (S = w.addressList) || void 0 === S ? void 0 : S.find((function(e) {
                          var t;
                          return 1 === (null === (t = e.addressType) || void 0 === t ? void 0 : t.pickup)
                        }))) && this.setData({
                          retailerAddressInfo: y
                        }), n.label = 3;
                      case 3:
                        return this.data.fromRecommend && this.data.status >= 11 && this.checkUserStoreInfo(), T = null == h ? void 0 : h.map((function(e) {
                          return e.productId + ":" + e.skuId + ":" + e.productPriceText + ":" + e.productCnt
                        })).join(":#:"), C = null == h ? void 0 : h.filter((function(e) {
                          return e.commentBtn
                        })).map((function(e) {
                          return e.productId + ":" + e.skuId + ":" + ("评价" === e.commentBtn ? 1 : 2)
                        })).join(":#:"), G.delivery_type = (a + 1).toString(), G.status = s.toString(), G.create_time = u, G.amount = p.orderPriceText, G.skus = T, G.order_rating_status = D.order.evaluationStatus || -1, G.product_rating_status = C || "", [2]
                    }
                  }))
                }))
              })), F.label = 10;
            case 10:
              return this.addActionSheets(), this.getInsuranceItemStatus(), [3, 12];
            case 11:
              return O = F.sent(), wx.hideLoading(), this.setData({
                isLoadingOrderData: !1
              }), wx.showToast({
                title: "获取订单信息失败",
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "getOrderError",
                key: "catchError",
                detail: {
                  orderId: this.data.baseInfo.orderId,
                  errcode: O
                }
              }), h.reporter.send(), [3, 12];
            case 12:
              return [2]
          }
        }))
      }))
    },
    getPickupAddress: function() {
      return i(this, void 0, void 0, (function() {
        var e, t, r, a, o, i, s, u, l, p;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              console.log("getPickupAddress"), n.label = 1;
            case 1:
              return n.trys.push([1, 3, , 4]), [4, d.default.getPickupAddress({
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              return e = n.sent(), t = e.errcode, r = e.pickupAddressList, a = void 0 === r ? [] : r, o = this.data.orderDetail.orderInfo, i = (void 0 === o ? {} : o).deliveryInfo, s = (void 0 === i ? {} : i).pickupAddressId, u = void 0 === s ? "" : s, l = {}, 0 === t && (p = {}, a.forEach((function(e) {
                var t = e.addressId,
                  r = void 0 === t ? "" : t; + r == +u && (l = e), p[r] = e
              })), this.setData({
                pickupAddressListMap: p,
                retailerAddressInfo: l
              }, (function() {
                console.log("addressResp: ", e)
              }))), [3, 4];
            case 3:
              return n.sent(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    toEvaluation: function() {
      var e = wx.getAccountInfoSync().miniProgram.envVersion,
        t = this.data.baseInfo.orderId;
      wx.navigateToMiniProgramDirectly({
        appId: "wxca8d4b8e8feedc2a",
        path: "/subpackages/evaluate/index/index?orderId=" + t + "&from=ministore",
        envVersion: "release" === e ? "release" : "trial"
      })
    },
    setExpireNum: function() {
      return i(this, void 0, void 0, (function() {
        var e, t, r, a, o, i, s, u, l;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return 2 === this.data.fugouCoupon.receiveStatus && this.data.fugouCoupon.userCouponId ? [4, d.default.getUserCouponById({
                userCouponId: this.data.fugouCoupon.userCouponId
              })] : [3, 2];
            case 1:
              0 === (e = n.sent()).errcode ? (t = "", r = e.userCoupon.endTime, a = (new Date).getTime() / 1e3, (o = r - a) < 86400 ? (i = Math.floor(o / 3600) + "", s = Math.floor(o / 60 % 60) + "", u = Math.floor(o % 60) + "", i = 1 === i.length ? "0" + i : "" + i, s = 1 === s.length ? "0" + s : "" + s, u = 1 === u.length ? "0" + u : "" + u, t = i + ":" + s + ":" + u + "后失效") : o < 604800 ? (l = Math.floor(o / 86400), t = l + "天后失效") : t = "", this.setData({
                "fugouCoupon.expireNum": t
              })) : (console.log("getUserCouponById 调用失败" + this.data.fugouCoupon.userCouponId), h.reporter.addReport({
                event_name: "getUserCouponById",
                key: "catchError",
                detail: {
                  userCouponId: this.data.fugouCoupon.userCouponId,
                  errcode: e.errMsg
                }
              })), n.label = 2;
            case 2:
              return [2]
          }
        }))
      }))
    },
    receiveCoupon: function() {
      var e;
      return i(this, void 0, void 0, (function() {
        var t, r, a;
        return n(this, (function(o) {
          switch (o.label) {
            case 0:
              return 1 !== this.data.fugouCoupon.receiveStatus ? [3, 6] : [4, d.default.receiveCoupon({
                couponId: this.data.fugouCoupon.id
              })];
            case 1:
              return 0 === (t = o.sent()).errcode ? [3, 2] : (r = t.errmsg || "领取优惠券失败", wx.showToast({
                title: r,
                icon: "none",
                duration: 1e3
              }), h.reporter.addReport({
                event_name: "receiveCouponError",
                key: "errcode",
                detail: {
                  resp: t,
                  couponId: this.data.fugouCoupon.id
                }
              }), h.reporter.send(), [3, 5]);
            case 2:
              return wx.showToast({
                title: "已加入微信卡包",
                icon: "success",
                duration: 1e3
              }), [4, d.default.getOrderRepurchaseCouponInfo({
                orderId: null === (e = this.data.baseInfo.orderId) || void 0 === e ? void 0 : e.toString()
              }).catch((function() {
                return null
              }))];
            case 3:
              return a = o.sent(), this.setData({
                "fugouCoupon.receiveStatus": 2,
                "fugouCoupon.userCouponId": a.repurchaseCouponInfo.userCouponId
              }), [4, this.setExpireNum()];
            case 4:
              o.sent(), o.label = 5;
            case 5:
              return [3, 7];
            case 6:
              P.default({
                isFromChannels: this.data.isFromChannels,
                realAppid: this.data.realAppid
              }, {
                url: "plugin-private://wx34345ae5855f892d/pages/couponProducts/couponProducts?couponId=" + this.data.fugouCoupon.id
              }), o.label = 7;
            case 7:
              return [2]
          }
        }))
      }))
    },
    startCountDown: function(e) {
      var t = this,
        r = e.expireTime - Math.floor((new Date).getTime() / 1e3);
      r < 0 || 0 === r ? this.onShow() : (this.setData({
        timeRemainingText: e.getCountDownText()
      }), this.data.timer = setTimeout((function() {
        t.startCountDown(e)
      }), e.timeout))
    },
    getInsuranceItemStatus: function() {
      return i(this, void 0, void 0, (function() {
        var e, t, r, a;
        return n(this, (function(o) {
          switch (o.label) {
            case 0:
              e = this.data.baseInfo.orderId, o.label = 1;
            case 1:
              return o.trys.push([1, 3, , 4]), [4, d.default.getInsuranceItemStatus({
                orderId: String(e),
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              return 0 === (t = o.sent()).baseResp.errcode ? (r = B.getInsuranceItemStatus(t), this.setData({
                insuranceData: r
              })) : (h.reporter.addReport({
                event_name: "getInsuranceItemStatusError",
                key: "errcode",
                err_code: t.baseResp.errcode,
                detail: {
                  orderId: e,
                  resp: t
                }
              }), h.reporter.send()), [3, 4];
            case 3:
              return a = o.sent(), h.reporter.addReport({
                event_name: "getInsuranceItemStatusError",
                key: "catchError",
                detail: {
                  orderId: e,
                  error: a
                }
              }), h.reporter.send(), console.error(a), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    processExpressInfo: function(e) {
      var t;
      return i(this, void 0, void 0, (function() {
        var r, a, i, s, d, u, l, p, c;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              if (this.data.isLoadingExpressInfo) return [2];
              r = e.deliveryProductInfo || [], a = "", (null === (t = null == e ? void 0 : e.addressInfo) || void 0 === t ? void 0 : t.telNumber) && (a = e.addressInfo.telNumber.substring(7, 11)), n.label = 1;
            case 1:
              n.trys.push([1, 7, , 8]), this.setData({
                isLoadingExpressInfo: !0
              }), i = [], s = 0, n.label = 2;
            case 2:
              return s < r.length ? (d = r[s]).waybillId && d.deliveryId ? [4, this.getExpressInfo(d, a)] : [3, 4] : [3, 6];
            case 3:
              return u = n.sent(), console.log("processExpressInfo: ", u), u ? (i.push(E.processExpressOrder(d, u)), this._reportFastMailInfo(u, e)) : i.push(o(o({}, E.processExpressOrder(d, {
                errCode: 0,
                errMsg: "",
                deliveryId: d.deliveryId || "",
                deliveryName: "",
                updateTime: 0,
                waybillId: d.waybillId || "",
                traces: [{
                  remark: "",
                  acceptTime: "",
                  acceptAddress: ""
                }],
                estimatedDeliveryTime: "",
                orderStatus: 0,
                deliveryNumber: 0
              })), {
                statusText: "暂无物流信息"
              })), [3, 5];
            case 4:
              i.push(o(o({}, E.processExpressOrder(d, {
                errCode: 0,
                errMsg: "",
                deliveryId: "",
                deliveryName: "",
                updateTime: 0,
                waybillId: "",
                traces: [{
                  remark: "",
                  acceptTime: "",
                  acceptAddress: ""
                }],
                estimatedDeliveryTime: "",
                orderStatus: 0,
                deliveryNumber: 0
              })), {
                statusText: "无需物流"
              })), n.label = 5;
            case 5:
              return s++, [3, 2];
            case 6:
              return l = E.getProductListToDeliver(), console.log("productListToDeliver: ", l), E.productListToDeliver = l, p = E.getExpressInfoView(i, r), this.setData({
                expressInfoList: i,
                isLoadingExpressInfo: !1,
                expressInfoSummary: p,
                processExpressInfoError: !1,
                productListToDeliver: l
              }), this.data.orderDetail.shippingMethod !== m.default.ShippingMethodPickup && 100 === this.data.orderDetail.status && this._getOrderInfoMetaConetentWidth(), [3, 8];
            case 7:
              return c = n.sent(), console.error("获取物流单信息异常", c), this.setData({
                isLoadingExpressInfo: !1,
                processExpressInfoError: !0
              }), [3, 8];
            case 8:
              return [2]
          }
        }))
      }))
    },
    getExpressInfo: function(e, t) {
      return i(this, void 0, void 0, (function() {
        var r, a, i, s, u, l;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              r = e.waybillToken, n.label = 1;
            case 1:
              return n.trys.push([1, 6, , 7]), a = void 0, r ? [4, d.default.getExpressInfoByWaybillToken({
                token: [r]
              })] : [3, 3];
            case 2:
              return 0 === (a = n.sent()).errcode ? (i = a.list[0] || {}, s = i.pathInfo, u = void 0 === s ? {} : s, l = i.updateTime, [2, o(o({}, i), {
                orderStatus: i.status,
                traces: [o(o({}, u), {
                  remark: u.msg,
                  acceptTime: Number(l) > 0 ? T.formatTimeWithYear(l) : "",
                  acceptAddress: u.msg
                })]
              })]) : [3, 5];
            case 3:
              return [4, d.default.getExpressInfo({
                waybillId: e.waybillId,
                deliveryId: e.deliveryId,
                code: t,
                realWxaproductAppid: this.data.realAppid
              })];
            case 4:
              if (a = n.sent(), console.log("===resp: ", a), a.expressData && 0 === a.expressData.errCode) return [2, a.expressData];
              n.label = 5;
            case 5:
              return [2, !1];
            case 6:
              return n.sent(), h.reporter.addReport({
                event_name: "getExpressInfoError",
                key: "catchError",
                detail: {
                  data: e
                }
              }), h.reporter.send(), [2, !1];
            case 7:
              return [2]
          }
        }))
      }))
    },
    onTapExpressInfo: function() {
      if (!this.data.isLoadingExpressInfo && this.data.expressInfoSummary && this.data.expressInfoSummary.hasDetail) {
        if (this.data.expressInfoSummary.showList) {
          var e = {
            expressInfoList: this.data.expressInfoList,
            productListToDeliver: this.data.productListToDeliver
          };
          P.default({
            isFromChannels: this.data.isFromChannels,
            realAppid: this.data.realAppid,
            extraData: {
              navigateMiniProgramMsg: {
                path: "pages/expressInfoList/expressInfoList",
                method: "init",
                data: e
              }
            }
          }, {
            url: "plugin-private://wx34345ae5855f892d/pages/expressInfoList/expressInfoList",
            success: function(t) {
              t.eventChannel.emit("init", e)
            },
            fail: function(e) {
              h.reporter.addReport({
                event_name: "jumpExpressDetailFail",
                key: "apiFail",
                detail: e
              }), h.reporter.send()
            }
          })
        } else this.onTapBtnExpress();
        N(o(o({}, G), {
          event_id: "7",
          button_name: "1"
        }))
      }
    },
    onTapInsuranceStatus: function() {
      P.default({
        isFromChannels: this.data.isFromChannels,
        realAppid: this.data.realAppid
      }, {
        url: "plugin-private://wx34345ae5855f892d/pages/insuranceDetail/insuranceDetail?orderId=" + this.data.baseInfo.orderId + "&realAppid=" + this.data.realAppid,
        fail: function(e) {
          h.reporter.addReport({
            event_name: "jumpInsuranceDetailFail",
            key: "apiFail",
            detail: e
          }), h.reporter.send()
        }
      })
    },
    onTapReloadExpressInfo: function() {
      this.loadOrderInfo(!1)
    },
    _checkHasOperateBtns: function(e) {
      var t = e.allowOperateBtns,
        r = !1;
      for (var a in t) {
        if (("cancel" === a || "pay" === a || "express" === a) && t[a]) {
          r = !0;
          break
        }
        if ("receive" === a && t[a] && !e.productInAfterSale) {
          r = !0;
          break
        }
      }
      return r || R.dataView.canDelete || R.dataView.showVerifyCodeBtn
    },
    onTapBtnDelete: function() {
      var e = this;
      2 !== this.data.evaluationStatus ? this.setData({
        dialog: {
          open: !0,
          title: "确认删除",
          content: "是否确认删除订单，删除后无法恢复",
          buttons: [{
            text: "取消",
            type: "default",
            success: function() {
              e.setData({
                "dialog.open": !1
              })
            }
          }, {
            text: "确认",
            type: "primary",
            success: function() {
              e.setData({
                "dialog.open": !1,
                "evaluationDialog.open": !1
              }), e.deleteOrder()
            }
          }]
        },
        showPopList: !this.data.showPopList
      }) : this.setData({
        evaluationDialog: {
          open: !0,
          tips: "删除订单将会隐藏已评价内容",
          content: "隐藏后评价内容在你的评价中将不会出现，但会匿名在商品评论中展示。"
        }
      })
    },
    onTapInvoice: function() {
      var e = this.data.baseInfo.orderId;
      e || console.error("page orderDetail onTapInvoice not orderId"), this.onTapPopTarget(), P.default({
        isFromChannels: this.data.isFromChannels,
        realAppid: this.data.realAppid
      }, {
        url: "plugin-private://wx34345ae5855f892d/pages/invoice/invoice?orderId=" + e
      })
    },
    cancelEvaluationDialog: function() {
      this.setData({
        "evaluationDialog.open": !1
      })
    },
    confirmDelete: function() {
      this.cancelEvaluationDialog(), this.deleteOrder()
    },
    onTapBtnComplaint: function() {
      console.log("投诉"), this.setData({
        showPopList: !this.data.showPopList
      })
    },
    onTapBtnCancel: function() {
      this.data.isFromChannels ? this.cancelOrder({
        detail: {
          reasonId: "5"
        }
      }) : this.setData({
        cancelReasonDialogOpen: !0
      })
    },
    hideCancelDialog: function() {
      this.setData({
        cancelReasonDialogOpen: !1
      })
    },
    selectCancelReason: function(e) {
      var t = Number(e.target.dataset.id);
      this.setData({
        cancelReason: t
      })
    },
    cancelOrder: function(e) {
      return i(this, void 0, void 0, (function() {
        var t, r, a, i, s;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              if (this.data.isLocked) return [2];
              t = e.detail.reasonId, console.log("cancelReason", t), r = this.data.baseInfo.orderId, a = this.data.orderDetail.isGroupBuyOrder, n.label = 1;
            case 1:
              return n.trys.push([1, 3, , 4]), this.setData({
                isLocked: !0
              }), [4, d.default.cancelOrder({
                orderId: String(r),
                cancelReason: t,
                realWxaproductAppid: this.data.realAppid,
                isGroupbuyOrder: a
              })];
            case 2:
              return i = n.sent(), this.setData({
                isLocked: !1
              }), 0 !== i.errcode ? (wx.showToast({
                title: i.errmsg || "取消订单失败，errcode:" + i.errcode,
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "cancelOrderError",
                key: "errcode",
                err_code: i.errcode,
                detail: {
                  orderId: r,
                  resp: i
                }
              }), h.reporter.send()) : (wx.showToast({
                title: "取消成功",
                icon: "none",
                duration: 2e3
              }), this.setData({
                cancelReasonDialogOpen: !1
              }), this._wxReporOrder(250), this.loadOrderInfo(!0)), [3, 4];
            case 3:
              return s = n.sent(), this.setData({
                isLocked: !1
              }), wx.showToast({
                title: "取消失败，请重试",
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "cancelOrderError",
                key: "catchError",
                detail: {
                  orderId: r,
                  errcode: s
                }
              }), h.reporter.send(), [3, 4];
            case 4:
              return N(o(o({}, G), {
                event_id: "7",
                button_name: "10"
              })), [2]
          }
        }))
      }))
    },
    onTapContact: function() {
      var e, t, r, a, s, u, l, p, c;
      return i(this, void 0, void 0, (function() {
        var i, f, g, v, m, I, D, w, x, y, T = this;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              if (this.data.isGuarantee) return this.onGuaranteeTapContact(), [2];
              if (this.data.realAppid && !this.data.isFromChannels) return this.getOpenerEventChannel().emit("tapContact", {}), [2];
              n.label = 1;
            case 1:
              return n.trys.push([1, 3, , 4]), console.log(">>>>>>>>>>>>>>>>>>>>>>>>>>. onTapContact"), this.checkContactPlugin() ? [4, d.default.getKFInfo({
                realWxaproductAppid: this.data.realAppid
              })] : [2];
            case 2:
              return (i = n.sent()).isKf ? (f = i.username, g = i.appid, v = i.title, m = i.subTitle, console.log("onTapContact resp", i), I = {
                appId: g,
                sessionFrom: g,
                userName: f + "@app",
                title: v,
                subTitle: m
              }, this.data.isFromChannels ? wx.enterContactForPlugin(o(o({}, I), {
                privateEnterContact: !0,
                success: function(e) {
                  console.log("enterContact suc", e)
                },
                fail: function(e) {
                  console.log("enterContact fail", e)
                }
              })) : (D = (null === (a = null === (r = null === (t = null === (e = this.data) || void 0 === e ? void 0 : e.orderDetail) || void 0 === t ? void 0 : t.productList[0]) || void 0 === r ? void 0 : r.extInfo) || void 0 === a ? void 0 : a.title) || "", w = "【" + (null === (u = null === (s = this.data) || void 0 === s ? void 0 : s.orderDetail) || void 0 === u ? void 0 : u.statusText) + "】" + (D.length <= 8 ? D : D.slice(0, 8) + "…") + "，共" + (null === (p = null === (l = this.data) || void 0 === l ? void 0 : l.orderDetail) || void 0 === p ? void 0 : p.totalCnt) + "件，实付款￥" + (null === (c = this.data) || void 0 === c ? void 0 : c.orderDetail.priceText.orderPriceText), wx.enterContactForPlugin(o(o({}, I), {
                sendMessageTitle: w,
                showMessageCard: !0,
                sendMessagePath: "orderDetail?orderId=" + this.data.baseInfo.orderId + "&appId=" + g + "&minishopScene=1",
                success: function(e) {
                  console.log("enterContact suc", e);
                  var t = e.path,
                    r = e.query;
                  t && (r.productId ? (console.log("--------商详页特殊逻辑---------"), _.default({
                    isFromChannels: T.data.isFromChannels,
                    realAppid: T.data.realAppid
                  }, {
                    url: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + r.productId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })) : r.minishopScene && 1 === parseInt(r.minishopScene, 10) ? (console.log("--------订单详情页特殊逻辑---------"), _.default({
                    isFromChannels: T.data.isFromChannels,
                    realAppid: T.data.realAppid
                  }, {
                    url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + r.orderId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })) : r.minishopScene && 2 === parseInt(r.minishopScene, 10) && (console.log("--------售后详情页特殊逻辑---------"), _.default({
                    isFromChannels: T.data.isFromChannels,
                    realAppid: T.data.realAppid
                  }, {
                    url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + r.orderId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })))
                },
                fail: function(e) {
                  h.reporter.addReport({
                    event_name: "enterContactForPluginFail",
                    key: "apiFail",
                    detail: {
                      fail: e,
                      kfData: i
                    }
                  }), h.reporter.send()
                }
              }))), [3, 4]) : (wx.showToast({
                title: "该商家暂未绑定客服",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 3:
              return x = n.sent(), wx.showToast({
                title: "获取客服信息失败",
                icon: "none",
                duration: 2e3
              }), y = wx.getAccountInfoSync(), h.reporter.addReport({
                event_name: "openKfError",
                key: "catchError",
                detail: {
                  accountInfo: y,
                  error: x
                }
              }), h.reporter.send(), [3, 4];
            case 4:
              return N(o(o({}, G), {
                event_id: "7",
                button_name: "5"
              })), [2]
          }
        }))
      }))
    },
    onGuaranteeTapContact: function() {
      console.log("客服path:", this.data.orderDetail.kefuWxaPath);
      var e = this.data.orderDetail,
        t = e.orderType,
        r = e.kfWechatQrcodeMedia;
      if (1 === t) r && "" !== r ? this.setData({
        showKfQrcode: !0,
        kfWechatQrcodeMedia: r
      }) : this.onTapOrderStore();
      else if (this.data.orderDetail.kefuWxaPath) wx.navigateToMiniProgramDirectly({
        appId: this.data.orderDetail.appid,
        path: this.data.orderDetail.kefuWxaPath || this.data.orderDetail.storeWxaPath,
        envVersion: "release"
      });
      else {
        this.getOpenerEventChannel().emit("tapContact", {})
      }
    },
    checkContactPlugin: function() {
      if (!wx.enterContactForPlugin) {
        wx.showToast({
          title: "当前微信版本过低，暂不支持客服功能，请升级微信版本",
          icon: "none",
          duration: 2e3
        });
        var e = wx.getAccountInfoSync();
        return h.reporter.addReport({
          event_name: "openKfError",
          key: "catchError",
          detail: e
        }), h.reporter.send(), !1
      }
      return !0
    },
    onTapPhone: function() {
      var e = this,
        t = this.data.orderDetail.businessPhoneNumber;
      t ? wx.makePhoneCall({
        phoneNumber: t
      }) : this.setData({
        dialog: {
          open: !0,
          title: "",
          content: "未找到商家电话",
          buttons: [{
            text: "确定",
            success: function() {
              e.setData({
                "dialog.open": !1
              })
            }
          }]
        }
      })
    },
    onTapHomeBtn: function() {
      console.log("[整店点击home返回]"), wx.reLaunch({
        url: "/pages/index/index"
      })
    },
    onTapBackBtn: function() {
      this.data.isFromChannels && A.default()
    },
    onTapBtnReceive: function() {
      return i(this, void 0, void 0, (function() {
        var e = this;
        return n(this, (function(t) {
          return this.setData({
            dialog: {
              open: !0,
              title: this.data.isFromChannels ? "请确认已收到商品并检查无误" : "确认收货",
              content: this.data.isFromChannels ? "" : "是否确认收货",
              buttons: [{
                text: "取消",
                type: "default",
                success: function() {
                  e.setData({
                    "dialog.open": !1
                  })
                }
              }, {
                text: "确认",
                type: "primary",
                success: function() {
                  e.setData({
                    "dialog.open": !1
                  }), e.confirmReceipt()
                }
              }]
            }
          }), [2]
        }))
      }))
    },
    onTapBtnExpress: function() {
      var e, t, r, a, s, d;
      return i(this, void 0, void 0, (function() {
        var i, u, l, p, c, h, f, g, v, m, I, D, w, x, y, T, C;
        return n(this, (function(n) {
          if (i = this.data, u = i.orderDetail, l = i.expressInfoSummary, p = void 0 === l ? {} : l, c = i.expressInfoList, h = void 0 === c ? [] : c, f = u.hasWaybillToken, g = void 0 !== f && f, v = u.fastMailInfoList ? null === (e = u.fastMailInfoList[0]) || void 0 === e ? void 0 : e.jumpPath : p.jumpPath, m = h[0], I = (void 0 === m ? {} : m).pathInfo, w = (D = void 0 === I ? {} : I).jumpAppid, x = void 0 === w ? "" : w, y = D.jumpPath, T = void 0 === y ? "" : y, (3 === u.deliveryType || 3 === (null === (r = null === (t = u.orderInfo) || void 0 === t ? void 0 : t.deliveryInfo) || void 0 === r ? void 0 : r.deliverType)) && 0 === u.multiPkgStatus) return wx.showToast({
            title: "该订单无需物流",
            icon: "none",
            duration: 2e3
          }), [2];
          if (this.data.isGuarantee && (this.data.isLoadingFastMailInfo || !(null === (a = u.fastMailInfoSummary) || void 0 === a ? void 0 : a.hasDetail))) return [2];
          if (!1 === (null === (s = u.fastMailInfoSummary) || void 0 === s ? void 0 : s.showList) || !1 === p.showList) {
            if (!v) return [2];
            g ? x && T && wx.navigateToMiniProgramDirectly({
              appId: x,
              path: T
            }) : wx.navigateToMiniProgramDirectly({
              appId: "wx42d0f9d3299353f7",
              path: u.fastMailInfoList ? null === (d = u.fastMailInfoList[0]) || void 0 === d ? void 0 : d.jumpPath : p.jumpPath,
              envVersion: "release"
            })
          } else C = {
            fastMailInfoList: u.fastMailInfoList,
            expressInfoList: this.data.isGuarantee ? u.fastMailInfoList : this.data.expressInfoList,
            productListToDeliver: this.data.isGuarantee ? u.productListToDeliver : this.data.productListToDeliver
          }, P.default({
            isFromChannels: this.data.isFromChannels,
            realAppid: this.data.realAppid,
            extraData: {
              navigateMiniProgramMsg: {
                path: "pages/expressInfoList/expressInfoList",
                method: "init",
                data: C
              }
            }
          }, {
            url: "plugin-private://wx34345ae5855f892d/pages/expressInfoList/expressInfoList",
            events: {},
            success: function(e) {
              e.eventChannel.emit("init", C)
            }
          });
          return N(o(o({}, G), {
            event_id: "7",
            button_name: "6"
          })), [2]
        }))
      }))
    },
    confirmReceipt: function() {
      var e;
      return i(this, void 0, void 0, (function() {
        var t, r, a, i, s;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              if (this.data.isLocked) return [2];
              t = this.data.baseInfo.orderId, n.label = 1;
            case 1:
              return n.trys.push([1, 6, , 7]), this.setData({
                isLocked: !0
              }), [4, d.default.confirmReceipt({
                orderId: String(t),
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              return 0 === (r = n.sent()).errcode ? [3, 3] : (this.setData({
                isLocked: !1
              }), wx.showToast({
                title: r.errmsg || "确认收货失败，errcode:" + r.errcode,
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "confirmReceiptError",
                key: "errcode",
                err_code: r.errcode,
                detail: {
                  orderId: t,
                  resp: r
                }
              }), h.reporter.send(), [3, 5]);
            case 3:
              return this.setData({
                isLocked: !1
              }), wx.showToast({
                title: "确认收货成功",
                icon: "none",
                duration: 2e3
              }), [4, Promise.all([this.loadOrderInfo(!0), this.getEvaluationStatus("init")])];
            case 4:
              a = n.sent(), 0 === (null == (i = a[1]) ? void 0 : i.errcode) && this.setData({
                evaluationStatus: null === (e = null == i ? void 0 : i.cSideEvaluation) || void 0 === e ? void 0 : e.status
              }), this.data.canUseComment && !this.data.isFromChannels && P.default({
                isFromChannels: this.data.isFromChannels,
                realAppid: this.data.realAppid
              }, {
                url: "plugin-private://wx34345ae5855f892d/pages/addComment/addComment?orderId=" + t + "&confirmReceipt=1&realAppid=" + this.data.realAppid
              }), n.label = 5;
            case 5:
              return [3, 7];
            case 6:
              return s = n.sent(), this.setData({
                isLocked: !1
              }), wx.showToast({
                title: "确认收货失败，请重试",
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "confirmReceiptError",
                key: "catchError",
                detail: {
                  orderId: t,
                  errcode: s
                }
              }), h.reporter.send(), [3, 7];
            case 7:
              return N(o(o({}, G), {
                event_id: "7",
                button_name: "7"
              })), [2]
          }
        }))
      }))
    },
    onTapBtnPay: function() {
      return i(this, void 0, void 0, (function() {
        var e, t, r, a, i, s = this;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              if (this.data.isLocked) return [2];
              if (e = this.data.baseInfo.orderId, "wx1183b055aeec94d1" === this.data._appid && this.data.realAppid) return this.hanldlePayFromGuarantee(), [2];
              n.label = 1;
            case 1:
              return n.trys.push([1, 3, , 4]), this.setData({
                isLocked: !0
              }), t = this, [4, d.default.payOrder({
                orderId: String(e),
                realWxaproductAppid: this.data.realAppid,
                payAppid: this.data.payAppid
              })];
            case 2:
              if (0 !== (r = n.sent()).errcode) {
                if (202e3 === r.errcode) return wx.showToast({
                  title: "你已被商家限制购买本店商品",
                  icon: "none",
                  duration: 2e3
                }), [2];
                if (108001 === r.errcode) return wx.showToast({
                  title: "商品库存不足",
                  icon: "none",
                  duration: 2e3
                }), [2];
                wx.showToast({
                  title: r.errmsg || "获取支付参数失败,errcode:" + r.errcode,
                  icon: "none",
                  duration: 2e3
                }), this.setData({
                  isLocked: !1
                }), h.reporter.addReport({
                  event_name: "payOrderError",
                  key: "errcode",
                  err_code: r.errcode,
                  detail: {
                    orderId: e,
                    resp: r
                  }
                }), h.reporter.send()
              } else c.default.rememberContext = !0, a = c.default.getOrderPayDetailExtraInfo(), O.default(o(o({}, r.paymentParams), {
                success: function() {
                  t.loadOrderInfo(!0);
                  var e = {
                    type: 2,
                    infos: [a + "|1"],
                    orderIds: [s.data.baseInfo.orderId]
                  };
                  k.ReportOrderPayDetail({
                    reportInfos: [e]
                  }), s._wxReporOrder(11)
                },
                fail: function(e) {
                  wx.showToast({
                    title: "支付失败",
                    icon: "none",
                    duration: 2e3
                  }), c.default.rememberContext = !1, "requestPayment:fail cancel" === e.errMsg && s._wxReporOrder(9001)
                },
                complete: function() {
                  s.setData({
                    isLocked: !1
                  });
                  var t = {
                    type: 2,
                    infos: [a + "|2"],
                    orderIds: [e]
                  };
                  k.ReportOrderPayDetail({
                    reportInfos: [t]
                  })
                }
              }));
              return [3, 4];
            case 3:
              return i = n.sent(), wx.showToast({
                title: "获取支付参数失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                isLocked: !1
              }), h.reporter.addReport({
                event_name: "payOrderError",
                key: "catchError",
                detail: {
                  orderId: e,
                  errcode: i
                }
              }), h.reporter.send(), [3, 4];
            case 4:
              return N(o(o({}, G), {
                event_id: "7",
                button_name: "9"
              })), [2]
          }
        }))
      }))
    },
    onCall: function(e) {
      console.log("onCall: ", e.currentTarget.dataset.tel), wx.makePhoneCall({
        phoneNumber: e.currentTarget.dataset.tel
      })
    },
    deleteOrder: function() {
      return i(this, void 0, void 0, (function() {
        var e, t, r, a, i, s, u, l = this;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              if (this.data.isLocked) return [2];
              this.setData({
                "dialog.open": !1
              }), e = this.data.baseInfo.orderId, t = this.data.orderDetail, r = t.type, a = t.orderId, n.label = 1;
            case 1:
              return n.trys.push([1, 3, , 4]), this.setData({
                isLocked: !0
              }), wx.showLoading({
                title: "处理中",
                mask: !0
              }), !this.data.isGuarantee || 8 !== r && 7 !== r ? this.data.isFromChannels ? (wx.hideLoading(), this.triggerEvent("minishopDelOrder", {}), [2]) : [4, d.default.delOrder({
                orderId: String(e),
                realWxaproductAppid: this.data.realAppid
              })] : (wx.hideLoading(), this.getOpenerEventChannel().emit("doDeleteOrder", {
                orderId: a
              }), setTimeout((function() {
                wx.navigateBack()
              }), 2e3), [2]);
            case 2:
              return i = n.sent(), this.setData({
                isLocked: !1
              }), wx.hideLoading(), 0 !== i.errcode ? (s = i.errmsg || "删除订单失败，errcode:" + i.errcode, 101100 === i.errcode && (s = "已付款的订单不能删除"), wx.showToast({
                title: s,
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "deleteOrderError",
                key: "errcode",
                err_code: i.errcode,
                detail: {
                  orderId: e,
                  resp: i
                }
              }), h.reporter.send()) : (this.data.realAppid && this.getOpenerEventChannel().emit("deleteOrder", {
                orderId: e,
                isGuarantee: !0
              }), wx.showToast({
                title: "删除成功",
                icon: "none",
                duration: 2e3
              }), setTimeout((function() {
                l.navigateBack()
              }), 2e3)), [3, 4];
            case 3:
              return u = n.sent(), this.setData({
                isLocked: !1
              }), wx.showToast({
                title: "删除订单失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "deleteOrderError",
                key: "catchError",
                detail: {
                  orderId: e,
                  errcode: u
                }
              }), h.reporter.send(), [3, 4];
            case 4:
              return N(o(o({}, G), {
                event_id: "7",
                button_name: "14"
              })), [2]
          }
        }))
      }))
    },
    navigateBack: function() {
      1 === getCurrentPages().length ? wx.navigateBackNative() : wx.navigateBack()
    },
    onTapRefundStatus: function(e) {
      var t = 1 * e.currentTarget.dataset.id;
      P.default({
        isFromChannels: this.data.isFromChannels,
        realAppid: this.data.realAppid
      }, {
        url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + t + "&realAppid=" + this.data.realAppid,
        success: function(e) {
          console.log("onTapRefundStatus", e)
        },
        fail: function(e) {
          h.reporter.addReport({
            event_name: "jumpToRefundDetailFail",
            key: "apiFail",
            detail: e
          }), h.reporter.send()
        }
      })
    },
    onTapRefundBtn: function(e) {
      var t, r, a = this;
      if (this.data.isGuarantee) this.data.orderDetail.wxaOrderDetailPath && (console.error("_handleAddRefund: go to miniprograme, path:", this.data.orderDetail.wxaOrderDetailPath), wx.navigateToMiniProgramDirectly({
        appId: this.data.orderDetail.appid,
        path: this.data.orderDetail.wxaOrderDetailPath,
        envVersion: "release"
      }));
      else if (this.data.orderDetail.isFree) wx.showToast({
        title: "实付金额为0元的商品不能申请售后",
        icon: "none",
        duration: 2e3
      });
      else {
        var i = String(1 * e.currentTarget.dataset.pid),
          n = String(1 * e.currentTarget.dataset.sid),
          s = 1 * e.currentTarget.dataset.cnt,
          d = this.data.orderDetail,
          u = d.couponCodeVerifyComplete,
          l = d.showVerifyCodeBtn,
          p = d.orderInfo,
          c = (void 0 === p ? {} : p).deliveryInfo.expressFee,
          f = void 0 === c ? [] : c,
          g = 0,
          v = !1;
        (null === (t = f[0]) || void 0 === t ? void 0 : t.shippingMethod) !== m.default.ShippingMethodSameCity && (null === (r = f[0]) || void 0 === r ? void 0 : r.shippingMethod) !== m.default.ShippingMethodPickup || (v = !0, g = 1);
        var I = this.data.productListToDeliver,
          D = (void 0 === I ? [] : I).some((function(e) {
            return e.productId === i && e.skuId === n
          }));
        if (i && n && s) {
          var w = {
              productId: i,
              skuId: n,
              count: s
            },
            x = this._getRefundTypeSelectItem(i, v);
          if (0 === x.length) return wx.showToast({
            title: "当前订单无法发起售后操作",
            icon: "none",
            duration: 2e3
          }), h.reporter.addReport({
            event_name: "notAllowRefund",
            key: "catchError",
            detail: e.currentTarget.dataset
          }), void h.reporter.send();
          var y = this.data.status;
          if (!y) return;
          (20 === y || D) && !v || u || l ? this.setData({
            curOrderType: g,
            refundProductData: w,
            refundBaseInfo: {
              selectedRefundType: 1,
              selectedReceiveStatus: 0
            }
          }, (function() {
            a._showAddRefundPage()
          })) : this.setData({
            curOrderType: g,
            refundProductData: w,
            isSameCityOrPickupOrder: v,
            "refundTypeDialog.open": !0,
            "refundTypeDialog.list": x
          })
        } else wx.showToast({
          title: "获取商品信息失败",
          icon: "none",
          duration: 2e3
        }), h.reporter.addReport({
          event_name: "refundProductDataError",
          key: "catchError",
          detail: {
            data: e.currentTarget.dataset
          }
        }), h.reporter.send();
        N(o(o({}, G), {
          event_id: "7",
          button_name: "4"
        }))
      }
    },
    onTapJoinGroup: function() {
      var e = {
        groupInfo: this.data.groupInfo,
        reportQuery: this._getBaseReportQuery()
      };
      P.default({
        isFromChannels: this.data.isFromChannels,
        realAppid: this.data.realAppid,
        extraData: {
          navigateMiniProgramMsg: {
            path: "pages/groupDetail/groupDetail",
            method: "init",
            data: e
          }
        }
      }, {
        url: "plugin-private://wx34345ae5855f892d/pages/groupDetail/groupDetail",
        success: function(t) {
          t.eventChannel.emit("init", e)
        }
      }), F(o(o({}, this._getBaseReportQuery()), {
        widgetId: "wxminishop_yingxiao_minishop_group",
        action: 1,
        openGroupId: this.data.groupInfo.qrcode
      }))
    },
    selectRefundType: function(e) {
      var t = 1 * e.detail.selectedValue,
        r = this.data.status;
      if (t && r) {
        var a = !1;
        r > 20 ? 1 === t && (a = !0) : 20 === r && this.data.isSameCityOrPickupOrder && (a = !0), this.setData({
          refundBaseInfo: {
            selectedRefundType: t,
            selectedReceiveStatus: 0
          },
          "productStatusDialog.open": a,
          "refundTypeDialog.open": a
        }), a || this._showAddRefundPage()
      } else wx.showToast({
        title: "获取售后类型失败",
        icon: "none",
        duration: 2e3
      })
    },
    selectProductStatus: function(e) {
      var t = 1 * e.detail.selectedValue;
      t && (this.setData({
        "productStatusDialog.open": !1,
        "refundTypeDialog.open": !1,
        "refundBaseInfo.selectedReceiveStatus": t
      }), this._showAddRefundPage())
    },
    onTapOrderStore: function() {
      this.data.isGuarantee || this.data.realAppid ? wx.navigateToMiniProgramDirectly({
        appId: this.data.realAppid || this.data.orderDetail.appid,
        path: this.data.orderDetail.storeWxaPath,
        envVersion: "release"
      }) : P.default({
        isFromChannels: this.data.isFromChannels,
        realAppid: this.data.realAppid
      }, {
        url: "plugin-private://wx34345ae5855f892d/pages/home/home"
      })
    },
    onTapProduct: function(e) {
      var t = 1 * e.currentTarget.dataset.idx,
        r = 1 * e.currentTarget.dataset.id;
      if (e.currentTarget.dataset.id) {
        if (this.data.isGuarantee) {
          var a = this.data.orderDetail.productList[t];
          if (!a) return;
          console.log("onTapProduct123:", JSON.stringify(a, void 0, 2)), wx.navigateToMiniProgramDirectly({
            appId: this.data.orderDetail.appid,
            path: a.productWxaPath,
            envVersion: "release"
          })
        } else "wx1183b055aeec94d1" === this.data._appid && this.data.realAppid ? wx.navigateToMiniProgramDirectly({
          appId: this.data.realAppid,
          path: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + r,
          envVersion: "release"
        }) : P.default({
          isFromChannels: this.data.isFromChannels,
          realAppid: this.data.realAppid
        }, {
          url: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + r
        });
        N(o(o({}, G), {
          event_id: "7",
          button_name: "3"
        }))
      }
    },
    checkUserStoreInfo: function() {
      return i(this, void 0, void 0, (function() {
        var e, t, r, a, o, i;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return n.trys.push([0, 6, , 7]), [4, d.default.getWxaProductOfUser({})];
            case 1:
              return e = n.sent(), t = e.baseResp.errcode, r = e.wxaProductList, a = void 0 === r ? [] : r, 0 === t ? [3, 2] : (h.reporter.addReport({
                event_name: "getWxaProductOfUserError",
                key: "errcode",
                err_code: t,
                detail: {
                  orderId: this.data.baseInfo.orderId,
                  resp: e
                }
              }), h.reporter.send(), [3, 5]);
            case 2:
              return o = !1, 0 !== a.length && -1 !== a.findIndex((function(e) {
                return 0 === e.wxproductRegisterType
              })) && (o = !0), console.log("===================================="), console.log("checkUserStoreInfo123 wxaProductList", a, "hasPersonalStore", o), console.log("===================================="), o ? [4, this.addRecommender()] : [3, 4];
            case 3:
              return n.sent(), [3, 5];
            case 4:
              this.setData({
                showRecommendDialog: !1,
                showOpenStoreDialog: !0
              }), n.label = 5;
            case 5:
              return [3, 7];
            case 6:
              return i = n.sent(), this.setData({
                showRecommendDialog: !1,
                showOpenStoreDialog: !1
              }), h.reporter.addReport({
                event_name: "getWxaProductOfUserError",
                key: "catchError",
                detail: {
                  orderId: this.data.baseInfo.orderId,
                  err: i
                }
              }), h.reporter.send(), [3, 7];
            case 7:
              return [2]
          }
        }))
      }))
    },
    addRecommender: function() {
      return i(this, void 0, void 0, (function() {
        var e, t, r, a;
        return n(this, (function(o) {
          switch (o.label) {
            case 0:
              return o.trys.push([0, 2, , 3]), e = this.data.planId, [4, d.default.addShopRecommender({
                planId: Number(e)
              })];
            case 1:
              return t = o.sent(), a = t.baseResp.errcode, console.log("===================================="), console.log("addRecommend123", "planId", e, "resp", t), console.log("===================================="), 0 !== a ? (console.log("===================================="), console.log("handleRecommendClick111 errcode", a), console.log("====================================")) : (console.log("===================================="), console.log("addRecommender 添加推荐官成功"), console.log("===================================="), this.setData({
                showRecommendDialog: !0,
                showOpenStoreDialog: !1
              })), [3, 3];
            case 2:
              return r = o.sent(), a = r.err_code, console.log("addRecommend123 try catch", r, "errcode", a), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    _getRefundTypeSelectItem: function(e, t) {
      var r = this.data.orderDetail,
        a = r.orderInfo,
        o = r.status,
        i = a.deliveryInfo.deliveryProductInfo,
        n = void 0 === i ? [] : i,
        s = R.getOrderAllowRefundType(o, e, n, t);
      return p.RefundType.filter((function(e) {
        return s.indexOf(e.id) > -1
      }))
    },
    _getSingleOrderProductInfo: function(e, t) {
      return this.data.orderDetail.productList.find((function(r) {
        return String(r.productId) === String(e) && String(r.skuId) === String(t)
      }))
    },
    _showAddRefundPage: function() {
      var e, t = this.data.refundProductData,
        r = this._getSingleOrderProductInfo(t.productId, t.skuId);
      if (r) {
        console.log("_showAddRefundPage productDetail data:", r);
        var a = {
          isUpdate: !1,
          productBaseInfo: t,
          orderBaseInfo: {
            originOrderId: null === (e = this.data.baseInfo.orderId) || void 0 === e ? void 0 : e.toString()
          },
          receiveStatus: this.data.refundBaseInfo.selectedReceiveStatus,
          refundType: this.data.refundBaseInfo.selectedRefundType,
          productDetail: r,
          orderStatus: this.data.orderDetail.status,
          orderType: 2 === (null == r ? void 0 : r.productType) ? I.default.ORDER_TYPE_COUPON_CODE : this.data.curOrderType,
          phoneNumber: this.data.orderDetail.addressText.telNumber,
          realAppid: this.data.realAppid
        };
        P.default({
          isFromChannels: this.data.isFromChannels,
          realAppid: this.data.realAppid,
          extraData: {
            navigateMiniProgramMsg: {
              path: "pages/addRefund/addRefund",
              method: "init",
              data: a
            }
          }
        }, {
          url: "plugin-private://wx34345ae5855f892d/pages/addRefund/addRefund",
          success: function(e) {
            e.eventChannel.emit("init", a)
          },
          fail: function(e) {
            wx.showToast({
              title: "跳转失败",
              icon: "none",
              duration: 2e3
            }), h.reporter.addReport({
              event_name: "jumpToAddRefundFail",
              key: "apiFail",
              detail: {
                data: a,
                res: e
              }
            }), h.reporter.send()
          }
        })
      } else wx.showToast({
        title: "获取商品数据失败",
        icon: "none",
        duration: 200
      })
    },
    _reportFastMailInfo: function(e, t) {
      try {
        var r = e.deliveryNumber,
          a = e.waybillId,
          o = e.traces,
          i = e.orderStatus,
          n = {
            orderId: this.data.baseInfo.orderId,
            fastMailCompany: r,
            fastMailNo: a,
            productCount: t.deliveryProductInfo.length,
            fastMailStatus: i,
            fastMailTraceList: JSON.stringify({
              traces: o
            }),
            orderProductCount: this.data.orderDetail.totalCnt,
            dataSource: 2
          };
        L(n)
      } catch (e) {
        console.log(e)
      }
    },
    hanldlePayFromGuarantee: function() {
      wx.navigateToMiniProgramDirectly({
        appId: this.data.realAppid || "wx25ee9f23242a1b22",
        path: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + this.data.baseInfo.orderId + "&payOrder=true&realAppid=" + (this.data.realAppid || "wx25ee9f23242a1b22"),
        envVersion: "release",
        success: function() {
          console.log("onTapBtnPay123 navigateToMiniProgramDirectly")
        }
      })
    },
    getGroupInfo: function() {
      return i(this, void 0, void 0, (function() {
        var e, t, r, a, i, s, u, l, p, h, f, g = this;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return n.trys.push([0, 2, , 3]), [4, d.default.getGroupQrCodeInfo({
                realWxaproductAppid: this.data.realAppid
              })];
            case 1:
              return (e = n.sent()).info && "{}" !== JSON.stringify(e.info) && (t = e.info, r = t.groupNickname, a = t.groupRemark, i = t.expired, s = t.qrUrl, u = wx.getStorageSync("GetShopCenter").name || "", l = wx.getStorageSync("GetShopCenter").headImg || "", p = T.compareVersion(c.default.systemInfo.clientVersion, "8.0.8"), this.setData({
                groupInfo: {
                  name: r,
                  desc: a,
                  qrcode: s,
                  expired: i,
                  title: u + "邀你进群",
                  headImg: l,
                  expand: !1,
                  meetClientVersion: p
                }
              })), h = setTimeout((function() {
                clearTimeout(h), F(o(o({}, g._getBaseReportQuery()), {
                  widgetId: "wxminishop_yingxiao_minishop_group",
                  action: 2,
                  openGroupId: g.data.groupInfo.qrcode
                }))
              }), 1e3), [3, 3];
            case 2:
              return f = n.sent(), console.log(f), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getShopCenterInfo: function(e) {
      return i(this, void 0, void 0, (function() {
        var t, r;
        return n(this, (function(a) {
          switch (a.label) {
            case 0:
              return a.trys.push([0, 2, , 3]), [4, k.GetShopCenter({
                realWxaproductAppid: e,
                appid: e
              })];
            case 1:
              return 0 !== (t = a.sent()).errcode ? (wx.showToast({
                title: t.errmsg || "获取店铺信息失败，errcode:" + t.errcode,
                icon: "none",
                duration: 2e3
              }), h.reporter.addReport({
                event_name: "getShopCenterError",
                key: "errcode",
                err_code: t.errcode,
                detail: {
                  resp: t
                }
              }), h.reporter.send()) : this.setData({
                "storeInfo.wxaIconUrl": t.headImg,
                "storeInfo.wxaName": t.name
              }), [3, 3];
            case 2:
              return r = a.sent(), h.reporter.addReport({
                event_name: "getShopCenterError",
                key: "catchError",
                detail: {
                  error: r
                }
              }), h.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onTapBtnComplaintGuide: function() {
      this.setData({
        actionSheet: {
          open: !1
        }
      }), P.default({
        isFromChannels: this.data.isFromChannels,
        realAppid: this.data.realAppid
      }, {
        url: "plugin-private://wx34345ae5855f892d/pages/complaintGuide/complaintGuide"
      })
    },
    addActionSheets: function() {
      var e = this;
      console.log("addActionSheets123", this.data.orderDetail);
      var t = this.data.orderDetail,
        r = t.type,
        a = t.status,
        o = this.data.showBottomBar,
        i = [];
      this.data.isGuarantee ? (i = this.data.orderDetail.showComplaint ? [{
        text: this.data.orderDetail.complaintText,
        success: function() {
          var t, r, a;
          if (null === (t = e.data.orderDetail) || void 0 === t ? void 0 : t.isGuaranteeFastDelivery) {
            if (!(null === (r = e.data.orderDetail) || void 0 === r ? void 0 : r.orderId) || !(null === (a = e.data.orderDetail) || void 0 === a ? void 0 : a.appid)) return void wx.showToast({
              title: "缺少参数，打开失败",
              icon: "none"
            });
            var o = e.getOpenerEventChannel();
            o.emit("fastDeliveryDoComplaint", {
              orderId: e.data.orderDetail.orderId,
              appid: e.data.orderDetail.appid
            }), o.once("navigate", (function(e) {
              var t = e.p;
              wx.navigateTo({
                url: t
              })
            }))
          } else e._handleComplaintEntrance()
        }
      }] : [], 8 !== r && i.push({
        text: "交易投诉",
        type: "warn",
        success: function() {
          e.onTapBtnComplaintGuide()
        }
      }), (8 !== r && a >= C.STATUS.ORDER_STATUS_COMPLETE || 8 === r && [C.STATUS.ORDER_STATUS_COMPLETE, C.STATUS.ORDER_STATUS_AFTER_SALE_CANCEL, C.STATUS.ORDER_STATUS_CANCEL].indexOf(a) > -1) && i.push({
        text: "删除订单",
        type: "warn",
        success: function() {
          e.onTapBtnDelete()
        }
      })) : (this.data.isFromChannels || i.push({
        text: "交易投诉",
        type: "warn",
        success: function() {
          e.onTapBtnComplaintGuide()
        }
      }), this.data.showBottomBar && this.data.orderDetail.canDelete && i.push({
        text: "删除订单",
        type: "warn",
        success: function() {
          e.onTapBtnDelete()
        }
      }));
      this.setData({
        showBottomBar: !!(e.data.isFromChannels ? i.length > 0 || e._checkHasOperateBtns(R.dataView) : i.length > 0 || o),
        "actionSheet.actions": i,
        showPopList: !1
      }, (function() {
        console.log(">>>showBottomBar>>>>addActionSheets", e.data.showBottomBar)
      }))
    },
    _handleComplaintEntrance: function() {
      this.setData({
        actionSheet: {
          open: !1
        }
      });
      var e = null;
      if (4 !== this.data.orderDetail.type) {
        var t = this.data.orderDetail.guaranteeFlag;
        e = {
          type: t ? "guarantee" : "pay",
          order: T.convertToUnderscoreKey(this.data.orderDetail),
          canComplaint: !t || this.data.canComplaint,
          refuseComplaintReason: this.data.refuseComplaintReason,
          appInfo: {
            appId: this.data.orderDetail.appid,
            appservice_type: this.data.orderDetail.appserviceType || 10,
            bizpayopen: this.data.orderDetail.bizpayopen || 1
          }
        }
      } else e = {
        type: "shop",
        orderId: this.data.orderDetail.busiId,
        appInfo: {
          appId: this.data.orderDetail.appid,
          appservice_type: this.data.orderDetail.appserviceType || 10,
          bizpayopen: this.data.orderDetail.bizpayopen || 1
        }
      };
      wx.navigateTo({
        url: "/complaint/pages/complaintEntrance/complaintEntrance",
        success: function(t) {
          t.eventChannel.emit("init", e)
        }
      })
    },
    onTapInviteGroupBuyUser: function() {
      var e, t, r = this.data.orderDetail;
      if (r.isGroupBuyOrder) {
        var a = null === (e = null == r ? void 0 : r.orderGroupbuyInfo) || void 0 === e ? void 0 : e.userGroupbuyId,
          i = null === (t = null == r ? void 0 : r.orderGroupbuyInfo) || void 0 === t ? void 0 : t.groupbuyId;
        M(o(o({}, this._getBaseReportQuery()), {
          widgetId: "pintuan_invite",
          action: 1
        })), "wx1183b055aeec94d1" === this.data._appid && this.data.realAppid ? wx.navigateToMiniProgramDirectly({
          appId: this.data.realAppid,
          path: "plugin-private://wx34345ae5855f892d/pages/groupPurchase/groupPurchase?gid=" + i + "&uid=" + a,
          envVersion: "release"
        }) : P.default({
          isFromChannels: this.data.isFromChannels,
          realAppid: this.data.realAppid
        }, {
          url: "plugin-private://wx34345ae5855f892d/pages/groupPurchase/groupPurchase?gid=" + i + "&uid=" + a
        })
      }
    },
    _wxReporOrder: function(e) {
      try {
        var t = this.data.orderDetail;
        t.orderInfo.orderProductInfo.forEach((function(r) {
          D.default(x.default.EVENT_NAME.WXDATA_ORDER_STATUS, o(o({}, w.default.getBaseOrderInfo(t, r)), {
            order_status: e
          }))
        }))
      } catch (e) {
        console.log(e.message)
      }
    },
    _getBaseReportQuery: function() {
      var e = this.data.baseInfo.orderId,
        t = this.data.orderDetail.productList;
      return {
        orderId: e,
        productId: null == t ? void 0 : t.map((function(e) {
          return e.productId
        })).join(","),
        skuId: null == t ? void 0 : t.map((function(e) {
          return e.skuId
        })).join(","),
        pageName: "page_wxminishop_order_detail"
      }
    },
    previewKfQrcode: function() {
      console.log("previewKfQrcode==="), wx.previewImage({
        urls: [this.data.kfWechatQrcodeMedia]
      })
    },
    onTapShowCouponCode: function() {
      var e = this.data.orderDetail;
      !e.showVerifyCodeBtn && e.isCouponCodeOrder || (-1 === this.data.showFullScreenImg ? this.setData({
        showFullScreenImg: 1
      }) : this.setData({
        showFullScreenImg: -1
      }))
    },
    onTapTogglePickupCode: function() {
      var e = this.data.orderDetail,
        t = e.orderInfo.pickupCodeInfo,
        r = void 0 === t ? {} : t;
      if (-1 === this.data.showFullScreenImg) {
        if (r.pickupCode && 30 !== e.status && 20 !== e.status) return;
        this.setData({
          showFullScreenImg: 2
        })
      } else this.setData({
        showFullScreenImg: -1
      })
    },
    onTapTogglePickUpCodeMask: function() {
      this.setData({
        showPickUpMask: !this.data.showPickUpMask
      })
    },
    onUserCaptureScreen: function() {
      var e = this;
      wx.onUserCaptureScreen((function() {
        R.dataView.shippingMethod === m.default.ShippingMethodPickup && [20, 30].includes(R.dataView.status) && (e.onTapTogglePickUpCodeMask(), -1 !== e.data.showFullScreenImg && e.onTapTogglePickupCode())
      }))
    },
    onPickUpLongPollOrderStatus: function() {
      var e;
      return i(this, void 0, void 0, (function() {
        var t, r, a = this;
        return n(this, (function(o) {
          switch (o.label) {
            case 0:
              console.log("onPickUpLongPollOrderStatus"), o.label = 1;
            case 1:
              return o.trys.push([1, 3, , 4]), [4, d.default.getOrder({
                realWxaproductAppid: this.data.realAppid,
                orderKey: {
                  orderId: null === (e = this.data.baseInfo.orderId) || void 0 === e ? void 0 : e.toString()
                }
              })];
            case 2:
              return 0 === (t = o.sent()).errcode && ([20, 30].includes(t.order.status) ? r = setTimeout((function() {
                clearTimeout(r), a.onPickUpLongPollOrderStatus()
              }), 2e3) : (-1 !== this.data.showFullScreenImg && this.onTapTogglePickupCode(), this.loadOrderInfo())), [3, 4];
            case 3:
              return o.sent(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapShowOrderMetaInfo: function() {
      this.setData({
        "orderDetail.showOrderMetaInfo": !0
      })
    },
    onCopy: function(e) {
      var t, r = "";
      r = (null === (t = this.data.orderDetail) || void 0 === t ? void 0 : t.isGuaranteeFastDelivery) ? this.data.baseInfo.orderId : e.target.dataset.name.split(".").reduce((function(e, t) {
        return e[t]
      }), this.data), wx.setClipboardData({
        data: r,
        success: function(e) {
          console.log("setClipboardData: ", r, e), wx.showToast({
            title: "已复制",
            icon: "none"
          })
        }
      })
    },
    onShowAllOrderBaseInfo: function() {
      this.setData({
        showAllOrderBaseInfo: !0
      })
    },
    onShowGroupQrCode: function() {
      var e = this;
      this.data.fromPayOrder || wx.nextTick((function() {
        e.pageScrollTo({
          scrollTop: 700
        })
      })), this.data.groupInfo.meetClientVersion ? this.setData({
        "groupInfo.expand": !0
      }) : wx.showToast({
        title: "你的微信版本过低，请更新微信或截图扫描",
        icon: "none",
        duration: 1500
      })
    },
    _getOrderInfoMetaConetentWidth: function() {
      var e = this;
      this.createSelectorQuery().select("#orderInfoMetaConetent").boundingClientRect().exec((function(t) {
        t.length && e.setData({
          "boundingClientInfo.width": t[0].width,
          "boundingClientInfo.height": t[0].height
        })
      }))
    },
    onExceOverflowTextDone: function(e) {
      var t = e.detail;
      this.setData({
        "expressInfoSummary.overflowTextInfo": t
      })
    },
    onTapAddComment: function(e) {
      if (this.data.isFromChannels) this.triggerEvent("addComment", {});
      else {
        var t = e.target.dataset.source,
          r = "plugin-private://wx34345ae5855f892d/pages/addComment/addComment?orderId=" + this.data.orderDetail.orderId + "&source=" + t + "&realAppid=" + this.data.realAppid;
        if ("product" === t) {
          var a = e.target.dataset;
          r += "&productKey=" + a.pid + "_" + a.sid
        }
        P.default({
          isFromChannels: this.data.isFromChannels,
          realAppid: this.data.realAppid
        }, {
          url: r
        });
        var i = 21;
        G.evaluationStatus === b.default.enEvaluationStatus.EVALUATION_STATUS_DONE && (i = 23), "product" === t && (i = 23 === i ? 22 : 20), N(o(o({}, G), {
          event_id: "7",
          button_name: i
        }))
      }
    },
    pageScrollTo: function(e) {
      this.data.isFromChannels ? this.triggerEvent("pagescrollto", e) : wx.pageScrollTo(e)
    },
    openChannelsFinderProfile: function() {
      this.triggerEvent("openChannelsFinderProfile", {
        finderUsername: this.data.salesFinderUsername
      })
    },
    report: function(e, t) {
      "string" != typeof t && (t = JSON.stringify(t));
      var r = T.stringToSplitObject(t);
      h.reporter.addReport(o({
        event_name: "orderDetailLog",
        key: "" + JSON.stringify(e)
      }, r))
    },
    onTapFastDeliveryPhone: function(e) {
      var t, r = this,
        a = null === (t = e.currentTarget) || void 0 === t ? void 0 : t.dataset.phone;
      a ? wx.makePhoneCall({
        phoneNumber: a
      }) : this.setData({
        dialog: {
          open: !0,
          title: "",
          content: "未找到商家电话",
          buttons: [{
            text: "确定",
            success: function() {
              r.setData({
                "dialog.open": !1
              })
            }
          }]
        }
      })
    },
    onTapJumpThirdDetail: function() {
      var e, t, r = this;
      (null === (e = this.data.orderDetail) || void 0 === e ? void 0 : e.appid) && (null === (t = this.data.orderDetail) || void 0 === t ? void 0 : t.wxaOrderDetailPath) ? wx.navigateToMiniProgramDirectly({
        appId: this.data.orderDetail.appid,
        path: this.data.orderDetail.wxaOrderDetailPath
      }): this.setData({
        dialog: {
          open: !0,
          title: "",
          content: "跳转缺少信息",
          buttons: [{
            text: "确定",
            success: function() {
              r.setData({
                "dialog.open": !1
              })
            }
          }]
        }
      })
    }
  },
  pageLifetimes: {
    show: function() {
      this.onShow()
    },
    hide: function() {
      this.onHide()
    }
  }
});