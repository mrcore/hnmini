var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, o = arguments.length; r < o; r++)
        for (var i in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, o) {
    return new(r || (r = Promise))((function(i, s) {
      function n(e) {
        try {
          d(o.next(e))
        } catch (e) {
          s(e)
        }
      }

      function a(e) {
        try {
          d(o.throw(e))
        } catch (e) {
          s(e)
        }
      }

      function d(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(n, a)
      }
      d((o = o.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, o, i, s, n = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return s = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (s[Symbol.iterator] = function() {
      return this
    }), s;

    function a(s) {
      return function(a) {
        return function(s) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (r = 1, o && (i = 2 & s[0] ? o.return : s[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, s[1])).done) return i;
            switch (o = 0, i && (s = [2 & s[0], i.value]), s[0]) {
              case 0:
              case 1:
                i = s;
                break;
              case 4:
                return n.label++, {
                  value: s[1],
                  done: !1
                };
              case 5:
                n.label++, o = s[1], s = [0];
                continue;
              case 7:
                s = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (!(i = n.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                  n = 0;
                  continue
                }
                if (3 === s[0] && (!i || s[1] > i[0] && s[1] < i[3])) {
                  n.label = s[1];
                  break
                }
                if (6 === s[0] && n.label < i[1]) {
                  n.label = i[1], i = s;
                  break
                }
                if (i && n.label < i[2]) {
                  n.label = i[2], n.ops.push(s);
                  break
                }
                i[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            s = t.call(e, n)
          } catch (e) {
            s = [6, e], o = 0
          } finally {
            r = i = 0
          }
          if (5 & s[0]) throw s[1];
          return {
            value: s[0] ? s[1] : void 0,
            done: !0
          }
        }([s, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o, i = require("../../libs/cgi"),
  s = require("../../viewModels/order/genOrderVM"),
  n = require("../../viewModels/coupon/couponBaseVM"),
  a = require("../../viewModels/order/Constants"),
  d = require("../../behaviors/commonBehavior"),
  u = require("../../behaviors/navigateData"),
  c = require("../../libs/authorize"),
  l = require("../../libs/reporter"),
  p = require("../../libs/actionReport/commonReport"),
  h = require("../../libs/logger/index"),
  f = require("../../stores/index"),
  v = require("../../libs/wxReport/index"),
  m = require("../../libs/wxReport/product/index"),
  g = require("../../libs/wxReport/constant"),
  I = require("../../libs/wxReport/order/index"),
  y = require("../../helpers/getEarliestStartTimetamp"),
  T = require("../../helpers/genChooseTimeDialogConfig"),
  D = require("../../enums/ShippingMethodEnum"),
  C = require("../../enums/GetExpressFeeErrorCodeEnum"),
  k = require("../../libs/format"),
  x = require("../../logic/payOrder/model/express"),
  w = require("../../libs/request/productMinorRequest/cgi"),
  O = require("../../helpers/genPickupTimestamp"),
  b = require("../../libs/payment/index"),
  _ = p.default.getLogidReporter(20716),
  P = p.default.getLogidReporter(20873),
  S = p.default.getLogidReporter(21762),
  E = new s.default,
  M = new n.default,
  A = !1,
  N = null === f.default || void 0 === f.default ? void 0 : f.default.getModule("invoice"),
  R = !1,
  L = 1e3,
  B = function(e) {
    return "number" == typeof e
  };
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [d.default, u.default],
  data: {
    navbar: {
      title: "确认订单"
    },
    productList: [],
    totalCnt: 0,
    deliveryText: {
      deliveryMethod: "",
      deliveryFeeText: "",
      deliveryFreeText: ""
    },
    availableDeliveryMethodList: [],
    selectedDeliveryMethod: void 0,
    selectedDeliveryTime: 0,
    selectedPickupTime: 0,
    pickupDistance: void 0,
    pickupAddress: "",
    pickupContactTel: void 0,
    isAddressTooFar: !1,
    currentExpressProductInfos: [],
    chooseTimeDialogOpen: !1,
    chooseTimeDialogOptionConfig: void 0,
    chooseDateDialogOpen: !1,
    isLoadingDeliveryExpressDetail: !1,
    currentExpressErrorCode: void 0,
    orderPriceNotQualified: !1,
    merchantAddressInfo: null,
    addressText: {},
    priceText: {},
    fromShoppingCart: !1,
    hasChooseAddressInfo: !1,
    addressInfo: {},
    customerNotesTemp: "",
    customerNotes: "",
    orderKey: {},
    orderInfo: {},
    submitOrderLoading: !1,
    initGenOrderInfo: !1,
    allSoldOut: !1,
    authDialogOpen: !1,
    hasPay: !1,
    orderId: 0,
    useCouponInfo: {
      hasCoupon: !1
    },
    couponDialogOpen: !1,
    coupons: [],
    userCouponId: "",
    curUseCouponId: "",
    insuranceInfo: {
      show: !1,
      price: ""
    },
    initError: !1,
    initErrMsg: "加载失败，请稍候重试",
    addressNotSend: !1,
    isbuyInsurance: !1,
    _pageName: "payOrder",
    invoiceText: "暂不开具",
    supportInvoice: !1,
    isPersonalShop: wx.getStorageSync("isPersonalShop"),
    showNoteDialog: !1,
    noteButtons: [{
      type: "default",
      text: "取消"
    }, {
      type: "primary",
      text: "确定"
    }],
    similarOrder: {
      hasOrder: !1,
      detail: {}
    },
    noteFocus: !1,
    cancelCheckSimilarOrder: !1,
    spuLimitList: [],
    productLimit: 0,
    showDistance: !0,
    inBlackList: !1,
    groupBuyInfo: {},
    fromRecommend: !1,
    showPickUpDialog: !1,
    pickupAddressId: "",
    pickupAddressName: "",
    pickupAddressList: [],
    pickupTimeWord: "",
    pickupTimeStatus: !1,
    userTelPhone: void 0
  },
  observers: {
    "insuranceInfo.show": function(e) {
      e && (console.log("运费险上报曝光", e), this._reportInsurance())
    }
  },
  methods: {
    onLoad: function(o) {
      var i = this,
        s = this.getNavigateData();
      if (h.default.log("PayOrder InitData", s), s) {
        var n = s.productInfos,
          a = s.fromShoppingCart,
          d = s.reportQuery,
          u = s.expressProductInfos,
          c = s.groupBuyInfo,
          l = s.isCouponCodeProduct,
          p = s.selectedDeliveryMethod,
          f = s.pickupAddressId;
        this.setData({
          fromShoppingCart: a,
          productInfos: n,
          currentExpressProductInfos: u,
          reportQuery: d || {},
          groupBuyInfo: c,
          isCouponCodeProduct: l,
          pickupAddressId: f,
          selectedDeliveryMethod: p
        }, (function() {
          return t(i, void 0, void 0, (function() {
            var e;
            return r(this, (function(t) {
              switch (t.label) {
                case 0:
                  return [4, this.checkExpressMethod()];
                case 1:
                  return t.sent(), e = this._getGenOrderBaseQuery(), this.genOrder(e), [2]
              }
            }))
          }))
        }))
      } else this._showToast("数据异常，请返回上一页或检查网络"), this._report("initPayOrderPageError", "catchError");
      "true" === o.fromRecommend && this.setData({
        fromRecommend: !0,
        planId: o.planId
      });
      var v = setTimeout((function() {
        clearTimeout(v), S(e(e({}, i._getSubmitReportQuery()), {
          action: 3
        }))
      }), 2e3)
    },
    onShow: function() {
      console.log("payOrder onShow", N);
      var e = wx.getStorageSync("invoice");
      if (e && (console.log("[invoice] onLoad get storage data", e), N.commit("changeState", e)), console.log("[invoice]invoiceStore", N), N.state.openInvoice) {
        var t = N.state.items[N.state.activeItemsIndex];
        this.setData({
          invoiceText: t.formPreset[0].text
        })
      }
    },
    checkExpressMethod: function() {
      return t(this, void 0, void 0, (function() {
        var e, t;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return [4, x.default()];
            case 1:
              return 0 === (e = r.sent()).length ? (this.setData({
                initError: !0,
                initErrMsg: "获取运费信息失败，请稍后重试"
              }), [2]) : (t = this.data.selectedDeliveryMethod, e.filter((function(e) {
                return e === t
              })).length > 0 || (t = e[0]), this.setData({
                selectedDeliveryMethod: t,
                availableDeliveryMethodList: e
              }), [2])
          }
        }))
      }))
    },
    checkSupportInvoice: function() {
      return t(this, void 0, void 0, (function() {
        var e, t;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), [4, i.default.checkInvoiceAuth({})];
            case 1:
              return (e = r.sent()).result && this.setData({
                supportInvoice: !0
              }), console.log("checkSupportInvoice rst", e), [3, 3];
            case 2:
              return t = r.sent(), console.log("checkSupportInvoice error", t), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    _getGenOrderBaseQuery: function() {
      var e, t, r, o;
      h.default.log("scene", p.default.scene);
      var i = {
        productInfos: this.data.productInfos,
        isUseCoupon: !0,
        checkPayMchid: !0,
        autoReceive: !0,
        couponMode: 2,
        isInsuranceBuy: !1
      };
      return this.data.hasChooseAddressInfo && (i.addressInfo = this.data.addressInfo), this.data.userCouponId && "0" !== this.data.userCouponId && (i.userCouponId = this.data.userCouponId), i.extExpressInfo = {
        shippingMethod: this.data.selectedDeliveryMethod
      }, this.data.selectedDeliveryTime && (i.extExpressInfo.offlineDeliveryTime = Math.floor((this.data.selectedDeliveryTime > 0 ? this.data.selectedDeliveryTime : Date.now()) / 1e3)), this.data.selectedPickupTime && (i.extExpressInfo.offlinePickupTime = Math.floor((this.data.selectedPickupTime > 0 ? this.data.selectedPickupTime : Date.now()) / 1e3)), (null === (e = this.data.groupBuyInfo) || void 0 === e ? void 0 : e.groupbuyId) && (i.isUseCoupon = !1, i.groupbuyId = null === (t = this.data.groupBuyInfo) || void 0 === t ? void 0 : t.groupbuyId), (null === (r = this.data.groupBuyInfo) || void 0 === r ? void 0 : r.userGroupbuyId) && (i.isUseCoupon = !1, i.userGroupbuyId = null === (o = this.data.groupBuyInfo) || void 0 === o ? void 0 : o.userGroupbuyId), 1177 === p.default.scene && (i.promoteTypeList = [1, 5, 7, 8]), i
    },
    genOrder: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, o, s;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (A) return [2];
              A = !0, this.data.initGenOrderInfo ? wx.showLoading({
                title: "加载中"
              }) : this.setData({
                showLoading: !0
              }), r.label = 1;
            case 1:
              return r.trys.push([1, 6, , 7]), [4, i.default.genOrder(e)];
            case 2:
              return t = r.sent(), this._resetGenOrderStatus(), 0 === t.errcode || -1 !== [400002, 400003, 400004].indexOf(t.errcode) ? [3, 3] : (this._processCgiErrCode(e, t, "GenOrder"), [3, 5]);
            case 3:
              return this.setData({
                currentExpressErrorCode: t.errcode,
                orderPriceNotQualified: 400003 === t.errcode
              }), this._processOrderInfo(t), [4, this.updateExpressUIData()];
            case 4:
              r.sent(), r.label = 5;
            case 5:
              return [3, 7];
            case 6:
              return o = r.sent(), this._resetGenOrderStatus(), this.setData({
                initError: !0,
                initErrMsg: "活动太火爆，请稍候再试。"
              }), h.default.error(o, "genOrderError"), s = {
                data: this.data.productInfos,
                error: o
              }, this._report("genOrderError", "catchError", s), [3, 7];
            case 7:
              return [2]
          }
        }))
      }))
    },
    submitOrder: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, o, s, n, a, d;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), this.setData({
                submitOrderLoading: !0
              }), wx.showLoading({
                title: "提交中"
              }), t = this._getSubmitOrderQuery(e), [4, i.default.submitOrder(t)];
            case 1:
              return o = r.sent(), wx.hideLoading(), s = this._getSubmitReportQuery(), 0 !== o.errcode ? (this._processCgiErrCode(t, o, "SubmitOrder"), this.setData({
                submitOrderLoading: !1
              }), P(Object.assign(s, {
                result: 0
              }))) : (L = 1e3, n = {
                type: 2,
                infos: [p.default.getOrderPayDetailExtraInfo() + "|3"],
                orderIds: [o.orderId]
              }, w.ReportOrderPayDetail({
                reportInfos: [n]
              }), P(Object.assign(s, {
                orderId: o.orderId
              })), this._wxReporOrder({
                order: o.rightOrder,
                order_status: 3
              }), o.isFree ? this._redirectToOrderDetailPage(o.orderId) : this.payOrder(o.orderId, o.rightOrder), this._reportInsurance({
                orderId: o.orderId
              })), [3, 3];
            case 2:
              return a = r.sent(), this.setData({
                submitOrderLoading: !1
              }), wx.hideLoading(), this._showToast("生成订单失败, 请稍候重试"), h.default.error(a, "submitOrderError"), d = {
                data: this.data.orderInfo,
                error: a
              }, this._report("submitOrderError", "catchError", d), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    buyInsuranceCheckboxChange: function(e) {
      if (!A) {
        var t = e.detail.value.length > 0,
          r = this._getGenOrderBaseQuery();
        r.isInsuranceBuy = t, this.genOrder(r)
      }
    },
    payOrder: function(o, s) {
      return t(this, void 0, void 0, (function() {
        var t, n, a, d, u = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), [4, i.default.payOrder({
                orderId: String(o)
              })];
            case 1:
              return 0 !== (t = r.sent()).errcode ? (h.default.log("payorder error,errcode: " + t.errcode + ",resp:", t), n = t.errmsg ? t.errmsg : "拉起收银台失败，即将跳转到订单页", this._showToast(n), this.setData({
                submitOrderLoading: !1
              }), this._reportCgiRtnErr("payOrderError", "", t.errcode, {
                orderId: o,
                resp: t
              }), setTimeout((function() {
                u._redirectToOrderDetailPage(o)
              }))) : (a = p.default.getOrderPayDetailExtraInfo(), p.default.rememberContext = !0, b.default(e(e({}, t.paymentParams), {
                success: function(e) {
                  console.log("requestOrderPaymentForPlugin success", e);
                  var t = {
                    type: 2,
                    infos: [a + "|1"],
                    orderIds: [o]
                  };
                  w.ReportOrderPayDetail({
                    reportInfos: [t]
                  }), u._wxReporOrder({
                    order: s,
                    order_status: 11
                  })
                },
                fail: function(e) {
                  p.default.rememberContext = !1, "requestPayment:fail cancel" === e.errMsg && u._wxReporOrder({
                    order: s,
                    order_status: 9001
                  })
                },
                complete: function() {
                  u.setData({
                    hasPay: !0,
                    submitOrderLoading: !1,
                    orderId: o
                  }, (function() {
                    console.log("pay complete"), wx.redirectTo({
                      url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + o + "&fromPayOrder=true&fromPayOrder=true&fromRecommend=" + u.data.fromRecommend + "&planId=" + u.data.planId
                    })
                  }));
                  var e = {
                    type: 2,
                    infos: [a + "|2"],
                    orderIds: [o]
                  };
                  w.ReportOrderPayDetail({
                    reportInfos: [e]
                  })
                }
              }))), [3, 3];
            case 2:
              return d = r.sent(), this.setData({
                submitOrderLoading: !1
              }), this._showToast("拉起收银台失败，请稍后重试"), h.default.error(d, "payOrderError"), this._report("payOrderError", "catchError", {
                orderId: o,
                errcode: d
              }), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    _processCgiErrCode: function(e, t, r) {
      h.default.log(r + " error,errcode: " + t.errcode);
      var o = {
        query: e,
        resp: t
      };
      if (this._reportCgiRtnErr("PayOrderCgiRtnErr", r, t.errcode, o), a.SPECIAL_ERRCODE.indexOf(t.errcode) > -1) this._processOrderInfo(t);
      else {
        var i = "GenOrder" === r ? "活动太火爆，请稍候再试。" : "下单失败，请检查网络或稍候再试";
        "GenOrder" === r && 500305 === t.errcode && (i = "店铺处于注销流程中，无法提供服务");
        var s = a.ERRMSG[t.errcode] || i;
        this.data.initGenOrderInfo ? 400003 !== t.errcode && this._showToast(s) : this.setData({
          initError: !0,
          initErrMsg: s
        }), 104e3 === t.errcode && (L = 3e3), 400003 === t.errcode ? this.setData({
          orderPriceNotQualified: !0
        }) : this.setData({
          orderPriceNotQualified: !1
        })
      }
    },
    _getSubmitOrderQuery: function(e) {
      var t, r, i, s, n = this.data.rightOrder.orderInfo;
      n.deliveryInfo.addressInfo = this.data.addressInfo, this.updatePhoneForPickup(n), n.orderCouponcodeInfo && (l.reporter.addReport({
        event_name: "needSetPhoneNumber"
      }), l.reporter.send(), n.orderCouponcodeInfo.phoneNumber = "" + this.data.userTelPhone), n.customerNotes = this.data.customerNotes;
      var a = {
        order: {
          orderInfo: n
        },
        fromShoppingCart: this.data.fromShoppingCart
      };
      if (e && (a.uniqueId = e), this.data.curUseCouponId && (a.userCouponId = this.data.curUseCouponId), a.extExpressInfo = {
          shippingMethod: this.data.selectedDeliveryMethod
        }, this.data.selectedDeliveryTime && (a.extExpressInfo.offlineDeliveryTime = Math.floor(this.data.selectedDeliveryTime / 1e3)), this.data.selectedPickupTime && (a.extExpressInfo.offlinePickupTime = Math.floor(this.data.selectedPickupTime / 1e3)), this.data.pickupAddressId) {
        a.extExpressInfo.pickupAddressId = this.data.pickupAddressId;
        var d = (null === (r = null === (t = null == o ? void 0 : o.pickupTemplate) || void 0 === t ? void 0 : t.pickupTime) || void 0 === r ? void 0 : r.timeAccuracy) || 0,
          u = (null === (s = null === (i = null == o ? void 0 : o.pickupTemplate) || void 0 === i ? void 0 : i.pickupTime) || void 0 === s ? void 0 : s.bookType) || 0;
        a.extExpressInfo.pickupBookType = 0 === u ? d : 1 === u ? 1 : 2
      }
      return 1177 === p.default.scene && (a.srcInfo = {
        src: 3
      }), a
    },
    _getSubmitReportQuery: function() {
      try {
        var e = this.data.reportQuery.roomId || "";
        return {
          widgetId: "buy_order",
          productId: this.data.productInfos.map((function(e) {
            return {
              spu: e.productId,
              sku: e.skuId
            }
          })),
          roomId: e,
          result: 1,
          limitedDiscount: this.data.productInfos.filter((function(e) {
            return e.limitedDiscount
          })).map((function(e) {
            return e.limitedDiscount
          }))
        }
      } catch (e) {
        return {}
      }
    },
    _resetGenOrderStatus: function() {
      A = !1, this.setData({
        showLoading: !1
      }), wx.hideLoading()
    },
    _reportCgiRtnErr: function(e, t, r, o) {
      l.reporter.addReport({
        event_name: e,
        key: t,
        ext_key: "errcode",
        err_code: r,
        detail: o || {}
      }), l.reporter.send()
    },
    _report: function(e, t, r, o) {
      l.reporter.addReport({
        event_name: e,
        key: t || "",
        err_code: o || 0,
        detail: r || {}
      }), l.reporter.send()
    },
    _showToast: function(e, t) {
      void 0 === t && (t = 2e3), wx.showToast({
        title: e,
        icon: "none",
        duration: t
      })
    },
    _processOrderInfo: function(e) {
      console.log("enter _processOrderInfo"), E.getGenOrderView(e.order, e.rightOrder);
      var t = e.errcode,
        r = {
          initGenOrderInfo: !0,
          priceText: E.view.priceText,
          productList: E.view.productList,
          addressText: E.view.addressText,
          deliveryText: E.view.deliveryText,
          orderInfo: e.order.orderInfo,
          totalCnt: E.view.totalCnt,
          allSoldOut: E.view.allProductDisabled,
          showStatusChangeTips: E.view.orderStatuschange,
          rightOrder: e.rightOrder,
          submitOrderLoading: !1,
          insuranceInfo: E.view.insuranceInfo,
          addressNotSend: t === C.default.NotSendArea || t === C.default.AddressTooFar || 109116 === t,
          showCouponChangeTips: 108014 === t,
          spuLimitList: E.view.spuLimitList,
          limitNum: E.view.limitNum,
          productLimit: E.view.productLimit,
          storeInfo: E.view.storeInfo
        };
      108013 === t ? this._showToast("订单总额变化了，请确认后下单") : 108012 === t ? this._showToast("运费变化了，请确认后下单") : 108011 === t ? this._showToast("部分商品价格变化，请确认后下单") : 108014 === t ? this._showToast("所选优惠券已失效") : 108038 === t ? this.data.fromShoppingCart ? this._showToast("商品已达购买上限") : this._showToast(E.view.hitSpuLimitTips) : 202e3 === t ? this.setData({
        inBlackList: !0
      }) : 108001 === t && this._showToast("商品库存不足");
      var o = null;
      if (e.couponInfo) {
        var i = this._processCouponInfo(e);
        o = Object.assign(r, i)
      } else {
        r.coupons = [];
        r.useCouponInfo = {
          hasCoupon: !1
        }, r.curUseCouponId = "", r.userCouponId = "", o = r
      }
      switch (this.data.selectedDeliveryMethod) {
        case D.default.ShippingMethodExpress:
          o.deliveryText = {
            deliveryMethod: "邮费"
          }, 0 === Number(r.priceText.freightText) ? o.deliveryText.deliveryFreeText = "包邮" : o.deliveryText.deliveryFeeText = r.priceText.freightText;
          break;
        case D.default.ShippingMethodPickup:
          o.deliveryText = {
            deliveryMethod: ""
          };
          break;
        case D.default.ShippingMethodSameCity:
          o.deliveryText = {
            deliveryMethod: "配送费"
          }, 0 === Number(r.priceText.freightText) ? o.deliveryText.deliveryFreeText = "免配送费" : o.deliveryText.deliveryFeeText = r.priceText.freightText
      }
      if (this.setData(o), e.order.orderInfo.deliveryInfo && e.order.orderInfo.deliveryInfo.addressInfo && 109115 !== e.errcode && this._setAddressInfo(e.order.orderInfo.deliveryInfo.addressInfo), e.similarOrderInfo && e.similarOrderId && !this.data.cancelCheckSimilarOrder) {
        var s = E.getSimilarOrderInfo(e.similarOrderInfo);
        this._showSimilarOrderInfo(e.similarOrderId, s.orderPrice)
      }
      this._reportSubmitOrder()
    },
    _processCouponInfo: function(t) {
      console.log("enter _processCouponInfo");
      var r = {},
        o = t.couponInfo,
        i = t.couponInfo.useCoupon;
      if (o.autoReceive && (this._showToast("已帮你领券购买，券已加入微信卡包"), this._reportReciveCoupon(i)), i && i.checkCoupon.cCanUse) {
        var s = M.getUseCouponInfo(t.couponInfo.useCoupon),
          n = s[0],
          a = s[1];
        if (n) h.default.log("GetUseCouponInfo error:", n), this._showToast("获取优惠信息出错");
        else {
          var d = e({
            hasCoupon: !0
          }, a);
          r.useCouponInfo = d, r.curUseCouponId = null == a ? void 0 : a.userCouponId
        }
      } else {
        d = {
          hasCoupon: !1
        };
        r.useCouponInfo = d, r.curUseCouponId = ""
      }
      if (t.couponInfo && t.couponInfo.canUseCoupons && t.couponInfo.canUseCoupons.length) {
        var u = M.getCanUseCoupons(t.couponInfo.canUseCoupons),
          c = (n = u[0], u[1]);
        if (n) h.default.log("GetCanUseCoupons error:", n), this._showToast("获取可用优惠券列表出错");
        else(a = JSON.parse(JSON.stringify(c))).forEach((function(e) {
          e.selected = !1, r.curUseCouponId === e.userCouponId && (e.selected = !0)
        })), r.coupons = a
      } else r.coupons = [];
      return r
    },
    _reportReciveCoupon: function(e) {
      try {
        var t = e.couponKey.couponId,
          r = e.couponInfo.userExpiredInfo.userCouponId;
        _({
          couponId: t,
          userCouponId: r,
          result: 1,
          actionScene: 4
        })
      } catch (e) {
        console.log(e)
      }
    },
    showAllCoupon: function() {
      this.setData({
        couponDialogOpen: !0
      })
    },
    doNotUseCoupon: function() {
      var e = this._getGenOrderBaseQuery();
      e.isUseCoupon = !1, this.genOrder(e)
    },
    selectCoupon: function(e) {
      var t = e.detail.value,
        r = this._getGenOrderBaseQuery();
      t && "0" !== t ? r.userCouponId = t : r.isUseCoupon = !1, this.genOrder(r), this.setData({
        couponDialogOpen: !1,
        userCouponId: t
      })
    },
    onTapBtnSubmit: function() {
      return t(this, void 0, void 0, (function() {
        var e, t;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return this.data.inBlackList || R ? [2] : (R = !0, setTimeout((function() {
                R = !1
              }), L), this.checkCanSubmit() ? [4, i.default.getUniqueID()] : [2]);
            case 1:
              return 0 === (e = r.sent()).errcode && e.seqNo ? (t = e.seqNo, this.submitOrder(t)) : this.submitOrder(), [2]
          }
        }))
      }))
    },
    checkCanSubmit: function() {
      var e, t;
      if (this.data.submitOrderLoading || !this.data.initGenOrderInfo || this.data.hasPay || this.data.allSoldOut) return !1;
      if (l.reporter.addReport({
          event_name: "checkCanSubmit",
          detail: {
            isCouponCodeProduct: this.data.isCouponCodeProduct,
            orderInfo: this.data.rightOrder.orderInfo
          }
        }), l.reporter.send(), this.data.isCouponCodeProduct) {
        if (l.reporter.addReport({
            event_name: "checkCanSubmit2"
          }), l.reporter.send(), !/^[0-9]{11}$/.test(this.data.userTelPhone)) return this._showToast("请填写有效的预留电话"), !1
      } else {
        if (l.reporter.addReport({
            event_name: "checkCanSubmit1",
            detail: {
              selectedDeliveryMethod: this.data.selectedDeliveryMethod,
              hasChooseAddressInfo: this.data.hasChooseAddressInfo
            }
          }), l.reporter.send(), !this.data.hasChooseAddressInfo && this.data.selectedDeliveryMethod !== D.default.ShippingMethodPickup) return this._showToast("请选择微信收货地址"), !1;
        if (this.data.addressNotSend) return this._showToast("该地址超出配送范围"), !1;
        if (this.data.customerNotes && this.data.customerNotes.length > 80) return wx.showToast({
          title: "备注字数超过80字",
          icon: "none",
          duration: 2e3
        }), !1;
        switch (this.data.selectedDeliveryMethod) {
          case D.default.ShippingMethodSameCity:
            if (this.data.currentExpressErrorCode === C.default.AddressTooFar) return this._showToast("该地址超出配送范围"), !1;
            if (this.data.orderPriceNotQualified) {
              var r = o.sameCityTemplate.sameCityValuation;
              try {
                var i = 1 === r.type ? r.conditionFreeValuation.minFreePrice : r.tieredBillingValuation.minSendPrice,
                  s = parseFloat(k.formatPrice(i)) - parseFloat(this.data.priceText.orderPriceText);
                this._showToast("本单还差" + s.toFixed(2) + "元起送")
              } catch (e) {
                this._showToast("当前订单未达到起送金额")
              }
              return !1
            }
            if (this.data.isAddressTooFar) return this._showToast("该地址超出配送范围"), !1;
            if (!(this.data.selectedDeliveryTime > 0)) return this._showToast("当前时间无法配送"), !1;
            break;
          case D.default.ShippingMethodPickup:
            if (!/^[0-9]{11}$/.test(this.data.pickupContactTel)) return this._showToast("请填写有效的预留电话"), !1;
            if (!(this.data.selectedPickupTime > 0) && 2 !== (null === (t = null === (e = null == o ? void 0 : o.pickupTemplate) || void 0 === e ? void 0 : e.pickupTime) || void 0 === t ? void 0 : t.bookType)) return this._showToast("当前时间无法自提"), !1
        }
      }
      return !0
    },
    updatePhoneForPickup: function(e) {
      var t = this.data,
        r = t.selectedDeliveryMethod,
        o = t.pickupContactTel,
        i = void 0 === o ? "" : o;
      r === D.default.ShippingMethodPickup && (e.deliveryInfo.addressInfo.telNumber = i)
    },
    onChooseAddressFail: function(e) {
      console.log(e)
    },
    onProductCntChange: function(e) {
      var t, r = this,
        o = e.target.dataset.index,
        i = e.detail.count;
      this.setData(((t = {})["productList[" + o + "].productCnt"] = i, t["productInfos[" + o + "].productCnt"] = i, t), (function() {
        var e = r._getGenOrderBaseQuery();
        r.genOrder(e)
      }))
    },
    onProductCntUnvalidate: function(e) {
      var t, r = e.target.dataset.index;
      console.log("detail", e.detail), "LOWER_ZERO" !== e.detail.type ? "EXCEED_LIMIT" === e.detail.type && this.setData(((t = {})["productList[" + r + "].productCnt"] = e.detail.limit, t["productInfos[" + r + "].productCnt"] = e.detail.limit, t), (function() {
        wx.showToast({
          title: "库存不足, 仅剩" + e.detail.limit + "件",
          icon: "none",
          duration: 2e3
        })
      })) : wx.showToast({
        title: "数量不能再少了",
        icon: "none",
        duration: 2e3
      })
    },
    onTapAddContactInfo: function() {
      wx.chooseAddressDirectly ? this._chooseAddressDirectly() : wx.chooseAddressForPlugin ? this._chooseAddressForPlugin() : this._showToast("你的微信版本太低，请升级微信后体验完整功能"), S(e(e({}, this._getSubmitReportQuery()), {
        widgetId: "address",
        action: 1
      }))
    },
    _chooseAddressDirectly: function() {
      var e = this;
      wx.chooseAddressDirectly({
        success: function(t) {
          console.log("chooseAddressDirectly success", t), e._setAddressInfo(t);
          var r = e._getGenOrderBaseQuery();
          e.genOrder(r)
        },
        fail: function(t) {
          if (console.log("chooseAddressDirectly fail", t), t.errMsg.indexOf("no permission") > -1) return e._checkHasAuth(), void this._report("chooseAddressDirectlyFail", "noPermission", t);
          t.errMsg.indexOf("cancel") > -1 ? e.data.hasChooseAddressInfo || wx.showToast({
            title: "请选择微信收货地址",
            icon: "none",
            duration: 2e3
          }) : (wx.showToast({
            title: "获取地址失败，请重试",
            icon: "none",
            duration: 2e3
          }), this._report("chooseAddressDirectlyFail", "apiFail", t))
        }
      })
    },
    _chooseAddressForPlugin: function() {
      var e = this;
      wx.chooseAddressForPlugin({
        success: function(t) {
          console.log("chooseAddressForPlugin success", t), e._setAddressInfo(t);
          var r = e._getGenOrderBaseQuery();
          e.genOrder(r)
        },
        fail: function(t) {
          console.log("chooseAddressForPlugin fail", t);
          var r = "获取地址失败，请重试";
          if (t.errMsg.indexOf("cancel") > -1) {
            if (e.data.hasChooseAddressInfo) return;
            r = "请选择微信收货地址"
          }
          t.errMsg.indexOf("fail auth") > -1 && (r = "请在设置中打开通讯地址授权"), wx.showToast({
            title: r,
            icon: "none",
            duration: 2e3
          }), this._report("chooseAddressForPluginFail", "apiFail", t)
        }
      })
    },
    _showSimilarOrderInfo: function(e, t) {
      var r = this;
      wx.showModal({
        title: "你已有一笔包含相同商品的待付款订单，金额" + t + "元",
        confirmText: "前往查看",
        cancelText: "取消",
        success: function(t) {
          t.confirm ? r._redirectToOrderDetailPage(e) : t.cancel && (r.setData({
            cancelCheckSimilarOrder: !0
          }), console.log("用户点击取消"))
        }
      })
    },
    _redirectToOrderDetailPage: function(e) {
      wx.redirectTo({
        url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + e + "&fromPayOrder=true&fromRecommend=" + this.data.fromRecommend
      })
    },
    _setAddressInfo: function(e) {
      if (e.userName && e.telNumber && e.cityName) try {
        var t = {
          cityName: e.cityName,
          countyName: e.countyName,
          detailInfo: e.detailInfo,
          nationalCode: e.nationalCode,
          postalCode: e.postalCode,
          provinceName: e.provinceName,
          telNumber: e.telNumber,
          userName: e.userName
        };
        E.updateAddressText(t), this.setData({
          addressInfo: t,
          hasChooseAddressInfo: !0,
          addressText: E.view.addressText,
          userTelPhone: e.telNumber || ""
        })
      } catch (t) {
        this._showToast("设置收货地址失败"), this._report("setAddressInfoError", "catchError", {
          data: e,
          errcode: t
        }), h.default.error(t, "setAddressInfoError")
      }
    },
    _checkHasAuth: function() {
      return t(this, void 0, void 0, (function() {
        return r(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, c.default.checkHasAuth()];
            case 1:
              return e.sent() || this.setData({
                authDialogOpen: !0
              }), [2]
          }
        }))
      }))
    },
    onTapNotes: function() {
      S(e(e({}, this._getSubmitReportQuery()), {
        widgetId: "remark",
        action: 1
      })), this.setData({
        showNoteDialog: !0,
        noteFocus: !0
      })
    },
    closeNoteDialog: function() {
      this.setData({
        showNoteDialog: !1
      })
    },
    noteButtontap: function(e) {
      1 === e.detail.index && this.setData({
        customerNotes: this.data.customerNotesTemp
      }), this.closeNoteDialog()
    },
    noteInput: function(e) {
      this.setData({
        customerNotesTemp: e.detail.value
      })
    },
    onTapNavBack: function() {
      S(e(e({}, this._getSubmitReportQuery()), {
        widgetId: "back",
        action: 1
      }))
    },
    onAuthorizeSuccess: function() {
      this._chooseAddressDirectly()
    },
    onCloseAuthorize: function() {},
    gotoInvoice: function() {
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/invoice/invoice"
      })
    },
    onTapOpenStoreMap: function() {
      var e = this.data.storeInfo;
      e.addressInfo.lat && e.addressInfo.lng && wx.openLocation({
        latitude: e.addressInfo.lat,
        longitude: e.addressInfo.lng,
        name: e.name || "",
        address: e.addressText,
        scale: 18
      })
    },
    updateExpressUIData: function() {
      var e, i, s, n, a, d;
      return t(this, void 0, void 0, (function() {
        var t, u, c, l, p, h, f, v, m, g, I, k, x, w, O, b, _;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.isCouponCodeProduct) return [2];
              this.setData({
                isLoadingDeliveryExpressDetail: !0
              }), r.label = 1;
            case 1:
              return r.trys.push([1, 3, 4, 5]), [4, this.updateDeliveryExpressDetail()];
            case 2:
              if (r.sent(), t = this.data, u = t.selectedDeliveryMethod, c = t.addressInfo, l = t.pickupContactTel, p = void 0 === l ? "" : l, f = (h = o).deliveryExpressFee.find((function(e) {
                  return e.shippingMethod === u
                })), u === D.default.ShippingMethodSameCity) {
                if (this.data.currentExpressErrorCode === C.default.AddressTooFar) return this.setData({
                  isAddressTooFar: !0
                }), [2];
                v = [], (null === (e = h.sameCityTemplate) || void 0 === e ? void 0 : e.deliveryTime) && (m = null === (i = h.sameCityTemplate) || void 0 === i ? void 0 : i.deliveryTime, g = m.startBusinessHour, I = m.startBusinessMinute, k = m.endBusinessHour, x = m.endBusinessMinute, v = {
                  startBusinessHour: g,
                  startBusinessMinute: I,
                  endBusinessHour: k,
                  endBusinessMinute: x
                }, g > k && (v = {
                  startBusinessHour: [0, g],
                  startBusinessMinute: [0, I],
                  endBusinessHour: [k, 23],
                  endBusinessMinute: [x, 59]
                })), w = y.default(null === (s = h.sameCityTemplate) || void 0 === s ? void 0 : s.deliveryTime, f, v, new Date, !1), console.log("SameCity>>>", null === (n = h.sameCityTemplate) || void 0 === n ? void 0 : n.deliveryTime, new Date(w)), O = T.default(null === (a = h.sameCityTemplate) || void 0 === a ? void 0 : a.deliveryTime, f, null === (d = h.sameCityTemplate) || void 0 === d ? void 0 : d.specialTime), this.setData({
                  isAddressTooFar: !1,
                  selectedDeliveryTime: this.data.selectedDeliveryTime ? this.data.selectedDeliveryTime : w,
                  chooseTimeDialogOptionConfig: O
                })
              }
              return u === D.default.ShippingMethodPickup && (this.updatePickupInfo(this.data.pickupAddressId), b = h.merchantAddressInfo, this.setData({
                pickupContactTel: u === D.default.ShippingMethodPickup && p ? p : null == c ? void 0 : c.telNumber,
                merchantAddressInfo: b
              })), [3, 5];
            case 3:
              return _ = r.sent(), console.error("updateExpressUIData error:", _), [3, 5];
            case 4:
              return this.setData({
                isLoadingDeliveryExpressDetail: !1
              }), [7];
            case 5:
              return [2]
          }
        }))
      }))
    },
    getPickupDate: function(e) {
      var t = this.data.pickupAddressList || [];
      if (t.length <= 0) return {};
      var r = t.filter((function(t) {
        return t.addressId === e
      }))[0];
      return r || (r = t[0], e = r.addressId), {
        id: e,
        data: r
      }
    },
    updatePickupInfo: function(e) {
      var t = this.getPickupDate(e),
        r = t.data,
        o = t.id,
        i = null == r ? void 0 : r.addressInfo;
      this.setData({
        pickupDistance: null == r ? void 0 : r.distanceTxt,
        pickupAddress: "" + (null == i ? void 0 : i.countyName) + (null == i ? void 0 : i.detailInfo) + ((null == i ? void 0 : i.houseNumber) || ""),
        pickupAddressId: o || "",
        pickupAddressName: (null == r ? void 0 : r.name) || "",
        selectedPickupTime: 0
      }), this.updatePickupTimeInfo()
    },
    updatePickupTimeInfo: function() {
      var e = null == o ? void 0 : o.pickupTemplate,
        t = null == e ? void 0 : e.pickupTime;
      if (console.log("pickup time:", e), t) {
        var r = (null == t ? void 0 : t.bookType) || 0;
        if (0 === r) {
          var i = t.bookTime,
            s = t.promiseDeliveryMinutes,
            n = t.timeAccuracy,
            a = void 0 === n ? 0 : n;
          if (!B(i) || !B(s) || !B(a)) return;
          var d = Date.now(),
            u = d + 60 * s * 1e3,
            c = O.getEndDayTime(d) + 60 * i * 1e3,
            l = this.getPickupDate(this.data.pickupAddressId).data;
          console.log("pickup time: [pickup]", l);
          var p = O.transPickupBusiData(null == l ? void 0 : l.businessHour),
            h = p.startBusiTime,
            f = void 0 === h ? 0 : h,
            v = p.endBusiTime,
            m = void 0 === v ? 24 : v;
          if (!B(f) || !B(m)) return;
          var g = O.genPickupTimestamp(u, c, f || 0, m || 24, 12e5);
          !(D = this.data.selectedPickupTime || 0) && g.length > 0 && g[0].optionItemList.length > 0 && (D = g[0].optionItemList[0].timestamp), this.setPickupTime(D), console.log("pickup time:", u, c, f, m, l, g, O.getTimeDayStr(D));
          var I = {
            dialogTitle: "选择预计到店时间",
            options: g
          };
          this.setData({
            chooseTimeDialogOptionConfig: I
          })
        } else if (1 === r) {
          var y = t.pickupMerchantSetTimeList;
          if (!y || 0 === y.length) return;
          var T = O.getPickupMerchantSetTimestamp(y),
            D = T.selectedPickupTime,
            C = T.pickupTimeWord;
          this.setData({
            selectedPickupTime: D,
            pickupTimeStatus: !1,
            pickupTimeWord: C
          })
        } else this.setData({
          pickupTimeWord: "提货时间请询问商家客服",
          selectedPickupTime: 0,
          pickupTimeStatus: !1
        })
      }
    },
    setPickupTime: function(e) {
      var t, r, i;
      if (e) {
        var s = null !== (i = null === (r = null === (t = null == o ? void 0 : o.pickupTemplate) || void 0 === t ? void 0 : t.pickupTime) || void 0 === r ? void 0 : r.timeAccuracy) && void 0 !== i ? i : 0,
          n = "自提时间 " + O.getTimeDayStr(e);
        s && (n += " " + O.getTimeTickStr(e)), this.setData({
          selectedPickupTime: e,
          pickupTimeWord: n,
          pickupTimeStatus: !0
        })
      } else this.setData({
        selectedPickupTime: 0,
        pickupTimeWord: "自提时间 商家已打烊",
        pickupTimeStatus: !1
      })
    },
    onTapSwitchDeliveryMethod: function(o) {
      return t(this, void 0, void 0, (function() {
        var t, i;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return t = parseInt(o.mark.method, 10), this.setData({
                selectedDeliveryMethod: t
              }), S(e(e({}, this._getSubmitReportQuery()), {
                widgetId: "deliveryType_" + t,
                action: 1
              })), i = this._getGenOrderBaseQuery(), [4, this.genOrder(i)];
            case 1:
              return r.sent(), [2]
          }
        }))
      }))
    },
    updateDeliveryExpressDetail: function() {
      var s, n;
      return t(this, void 0, void 0, (function() {
        var t, a, d, u, c, l, p;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (t = {
                  addressInfo: this.data.addressInfo,
                  expressProductInfo: this.data.currentExpressProductInfos,
                  scene: 1
                }, console.log("updateDeliveryExpressDetail>>>", this.data.selectedDeliveryMethod, this.data.hasChooseAddressInfo), this.data.selectedDeliveryMethod !== D.default.ShippingMethodPickup && this.data.hasChooseAddressInfo) return [3, 4];
              delete t.addressInfo, r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), [4, new Promise((function(e, t) {
                wx.getLocation({
                  type: "gcj02",
                  success: function(t) {
                    e(t)
                  },
                  fail: function(e) {
                    t(e)
                  }
                })
              }))];
            case 2:
              return a = r.sent(), console.log("getLocation>>>", a), t.lat = a.latitude, t.lng = a.longitude, [3, 4];
            case 3:
              return d = r.sent(), console.log("getLocationErr>>>", d), this.setData({
                showDistance: !1
              }), [3, 4];
            case 4:
              return r.trys.push([4, 6, , 7]), console.log("===================================="), console.log("getExpressFeeDetail123 order query", t), console.log("===================================="), [4, i.default.getExpressFeeDetail(t)];
            case 5:
              return u = r.sent(), console.log("getExpressFeeDetail>>>", u), [3, 7];
            case 6:
              return c = r.sent(), u = c, console.log("getExpressFeeDetail>>>", c), [3, 7];
            case 7:
              return u.baseResp.errcode && u.baseResp.errcode !== C.default.AddressTooFar && u.baseResp.errcode !== C.default.OrderPriceNotQualified && u.baseResp.errcode !== C.default.NotSendArea ? (this.setData({
                initError: !0,
                initErrMsg: "获取运费信息失败，请稍后重试"
              }), [2]) : (u.baseResp.errcode && u.baseResp.errcode !== C.default.AddressTooFar && u.baseResp.errcode !== C.default.NotSendArea && this.setData({
                addressNotSend: !1
              }), (l = (o = u).deliveryExpressFee.find((function(e) {
                return e.shippingMethod === D.default.ShippingMethodPickup
              }))) && (l.deliveryMinutes = (null === (n = null === (s = null == o ? void 0 : o.pickupTemplate) || void 0 === s ? void 0 : s.pickupTime) || void 0 === n ? void 0 : n.promiseDeliveryMinutes) || 20), p = (u.pickupAddressList || []).map((function(t, r) {
                var o = (u.pickupAddressDistanceList || [])[r],
                  i = "";
                return i = o && o >= 1e3 ? (o / 1e3).toFixed(1) + "公里" : o + "米", e(e({}, t), {
                  distanceTxt: i,
                  distance: o
                })
              })), this.setData({
                pickupAddressList: p
              }), [2])
          }
        }))
      }))
    },
    onTapChooseDeliveryTime: function() {
      var e, t, r;
      if ((this.data.selectedDeliveryMethod !== D.default.ShippingMethodSameCity || this.data.selectedDeliveryTime > 0) && (this.data.selectedDeliveryMethod !== D.default.ShippingMethodPickup || !(this.data.selectedPickupTime <= 0) && this.data.pickupTimeStatus)) {
        if (this.data.selectedDeliveryMethod === D.default.ShippingMethodPickup)
          if (0 === (null !== (r = null === (t = null === (e = null == o ? void 0 : o.pickupTemplate) || void 0 === e ? void 0 : e.pickupTime) || void 0 === t ? void 0 : t.timeAccuracy) && void 0 !== r ? r : 0)) return void this.setData({
            chooseDateDialogOpen: !0
          });
        this.setData({
          chooseTimeDialogOpen: !0
        })
      }
    },
    onTapChooseTime: function(e) {
      if (this.setData({
          chooseTimeDialogOpen: !1
        }), this.data.selectedDeliveryMethod !== D.default.ShippingMethodSameCity) this.data.selectedDeliveryMethod === D.default.ShippingMethodPickup && this.setPickupTime(Number(e.detail.ts)), this.setData({
        selectedPickupTime: Number(e.detail.ts)
      });
      else {
        this.setData({
          selectedDeliveryTime: Number(e.detail.ts)
        });
        var t = this._getGenOrderBaseQuery();
        this.genOrder(t)
      }
    },
    onTapChooseDate: function(e) {
      this.setData({
        chooseDateDialogOpen: !1
      }), this.setPickupTime(Number(e.detail.ts))
    },
    onTapSelectPickUpAddress: function() {
      this.setData({
        showPickUpDialog: !0
      })
    },
    onTapChooseAddress: function(e) {
      console.log("pickup onTapChooseAddress", e);
      var t = e.detail.id || "";
      this.updatePickupInfo(t), this.setData({
        showPickUpDialog: !1
      })
    },
    onTapResetPickupContactTel: function() {
      this.setData({
        pickupContactTel: ""
      })
    },
    onTapResetUserTelPhone: function() {
      this.setData({
        userTelPhone: ""
      })
    },
    onTapCntCtrlClick: function(e) {
      var t = "sub" === e.detail.type ? "num_sub" : "num_plus",
        r = e.target.dataset.index,
        o = this.data.productInfos[r];
      S({
        widgetId: t,
        action: 1,
        productId: {
          spu: o.productId,
          sku: o.skuId
        },
        limitedDiscount: o.limiteDiscount,
        roomId: this.data.reportQuery.roomId
      })
    },
    reportClick: function(t) {
      S(e(e({}, this._getSubmitReportQuery()), {
        widgetId: t.target.dataset.widget || t.currentTarget.dataset.widget,
        action: 1
      }))
    },
    onTapOpenMap: function() {
      var e = this.data.merchantAddressInfo;
      if (e.lat && e.lng) {
        var t = wx.getStorageSync("GetShopCenter");
        wx.openLocation({
          latitude: e.lat,
          longitude: e.lng,
          name: t.name,
          address: this.data.pickupAddress,
          scale: 18
        })
      } else wx.showToast({
        title: "获取店家位置失败",
        icon: "none",
        duration: 2e3
      })
    },
    _reportInsurance: function(t) {
      var r = (void 0 === t ? {} : t).orderId,
        o = E.view.insuranceInfo;
      if (console.log("report Insurance enter", o), o.show) {
        var i = e(e({}, this._getSubmitReportQuery()), {
          buyerInsurance: (1 === o.type ? "2" : "1") + "#@#" + (r || ""),
          action: 2
        });
        console.log("report Insurance clickReporter", i), S(i)
      }
    },
    _reportSubmitOrder: function() {
      var t = this.data,
        r = t.fromShoppingCart,
        o = t.orderInfo;
      if (null == o ? void 0 : o.orderProductInfo) {
        var i = r ? 0 : 1;
        o.orderProductInfo.forEach((function(t) {
          v.default(g.default.EVENT_NAME.WXDATA_SUBMIT_ORDER_CONTENT, e(e({}, m.default.getBaseProductInfo(t, {
            isOrderProduct: !0
          })), {
            sku_count: t.productCnt,
            is_goods_page: i
          }))
        }))
      }
    },
    _wxReporOrder: function(t) {
      var r = t.order,
        o = t.order_status;
      try {
        r.orderInfo.orderProductInfo.forEach((function(t) {
          v.default(g.default.EVENT_NAME.WXDATA_ORDER_STATUS, e(e({}, I.default.getBaseOrderInfo(r, t)), {
            order_status: o
          }))
        }))
      } catch (e) {
        console.log(e.message)
      }
    }
  }
});