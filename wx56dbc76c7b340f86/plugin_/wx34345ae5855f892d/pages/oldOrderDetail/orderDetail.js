var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, a = arguments.length; r < a; r++)
        for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, a) {
    return new(r || (r = Promise))((function(o, i) {
      function n(e) {
        try {
          s(a.next(e))
        } catch (e) {
          i(e)
        }
      }

      function d(e) {
        try {
          s(a.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(n, d)
      }
      s((a = a.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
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
      next: d(0),
      throw: d(1),
      return: d(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function d(i) {
      return function(d) {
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
        }([i, d])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = require("../../libs/cgi"),
  o = require("../../viewModels/order/orderDetailVM"),
  i = require("../../viewModels/expressInfo/expressInfoVm"),
  n = require("../addRefund/refundConfig"),
  d = require("../../libs/actionReport/commonReport"),
  s = require("../../libs/reporter"),
  c = require("../../libs/logger/index"),
  l = require("../../behaviors/commonBehavior"),
  u = require("../../enums/ShippingMethodEnum"),
  p = require("../../enums/OrderTypeEnum"),
  f = require("../../libs/wxReport/index"),
  h = require("../../libs/wxReport/order/index"),
  g = require("../../libs/wxReport/constant"),
  v = require("../../viewModels/insurance/insuranceBaseVM"),
  I = require("../../libs/util"),
  m = require("../../viewModels/order/statusCode"),
  w = require("../../libs/request/productMinorRequest/cgi"),
  D = require("../../libs/payment/index"),
  x = new o.default,
  y = new i.default,
  T = d.default.getLogidReporter(19315),
  S = d.default.getLogidReporter(22235),
  R = d.default.getLogidReporter(21762),
  b = new v.default;
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [l.default],
  data: {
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
      list: n.RefundType
    },
    status: 0,
    productStatusDialog: {
      open: !1,
      title: "选择货品状态",
      list: n.ReceiveStatus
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
      expired: !0
    },
    expressType: 1,
    afterSaleInfo: {},
    _pageName: "orderDetail",
    _appid: "",
    realAppid: "",
    isGuarantee: !1,
    isPersonalShop: wx.getStorageSync("isPersonalShop"),
    showHomeIcon: !1,
    showRecommendDialog: !1,
    showOpenStoreDialog: !1,
    insuranceData: {},
    timeRemainingText: "",
    timer: null,
    curOrderType: p.default.ORDER_TYPE_UNKNOWN,
    isSameCityOrPickupOrder: !1,
    showKfQrcode: !1,
    kfWechatQrcodeMedia: ""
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
    }
  },
  methods: {
    onLoad: function(e) {
      var t = this,
        r = getCurrentPages(),
        a = !1;
      if (console.log(">>>pages", r), console.log("order detail query", e), 1 === r.length && "__plugin__/wx34345ae5855f892d/pages/orderDetail/orderDetail" === r[0].route && (a = !0), "true" === e.fromRecommend && this.setData({
          fromRecommend: !0,
          planId: e.planId
        }), e.orderId) this.setData({
        showHomeIcon: a,
        "baseInfo.orderId": Number(e.orderId),
        "navbar.delta": e.backDelta ? e.backDelta : 1,
        actionLoad: {
          orderId: e.orderId,
          page: 6
        },
        fromPayOrder: "true" === e.fromPayOrder,
        payOrder: "true" === e.payOrder,
        realAppid: e.realAppid || ""
      }, (function() {
        t.loadOrderInfo(), t.getGroupInfo(), e.realAppid && t.getShopCenterInfo(e.realAppid), t.data.payOrder && t.data.realAppid && t.onTapBtnPay()
      }));
      else if (e.isGuarantee) {
        var o = this.getOpenerEventChannel();
        this.setData({
          enterPage: !0
        }), o.on("init", (function(r) {
          var o;
          console.log("orderDetail: init", r);
          var i = I.convertToCamelCaseKey(r);
          x.dataView = i.order.busiId || i.order.orderId, console.log("currentData: ", i), t.setData({
            showHomeIcon: a,
            "baseInfo.orderId": i.order.busiId || i.order.orderId,
            orderDetail: i.order,
            retailerAddressInfo: i.order.retailerAddressInfo,
            actionLoad: {
              orderId: i.order.orderId + "",
              page: 6
            },
            realAppid: e.realAppid || "",
            isGuarantee: e.isGuarantee,
            storeInfo: i.order.storeInfo,
            showBottomBar: 0 !== (null === (o = i.order.allowOperateBtns) || void 0 === o ? void 0 : o.length),
            hasExpressInfo: i.order.hasExpressInfo,
            expressInfoSummary: i.order.fastMailInfoSummary,
            expressType: i.order.deliveryType,
            expressInfoList: i.order.fastMailInfoList,
            productListToDeliver: i.order.productListToDeliver
          }, (function() {
            t.addActionSheets()
          }))
        }))
      } else {
        o = this.getOpenerEventChannel();
        this.setData({
          enterPage: !0
        }), o.on("init", (function(r) {
          console.log("orderDetail: init", r), x.dataView = r.order, t.setData({
            showHomeIcon: a,
            "baseInfo.orderId": r.order.orderId,
            orderDetail: r.order,
            actionLoad: {
              orderId: r.order.orderId + "",
              page: 6
            },
            realAppid: e.realAppid || "",
            isGuarantee: e.isGuarantee
          }, (function() {
            t.loadOrderInfo(!0), t.getGroupInfo(), t.getShopCenterInfo()
          }))
        }))
      }
      c.default.log("orderId: " + this.data.baseInfo.orderId)
    },
    onShow: function() {
      var e = wx.getAccountInfoSync();
      this.setData({
        _appid: e.miniProgram.appId
      }), this.data.isGuarantee ? this.addActionSheets() : this.data.baseInfo.orderId && !this.data.enterPage && this.loadOrderInfo(!0)
    },
    onHide: function() {
      this.setData({
        enterPage: !1
      })
    },
    onRetailerAddressTap: function() {
      return t(this, void 0, void 0, (function() {
        return r(this, (function(e) {
          switch (e.label) {
            case 0:
              return e.trys.push([0, 2, , 3]), [4, wx.openLocation({
                latitude: this.data.retailerAddressInfo.addressInfo.lat,
                longitude: this.data.retailerAddressInfo.addressInfo.lng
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
      })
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
    loadOrderInfo: function(o) {
      var i;
      return void 0 === o && (o = !1), t(this, void 0, void 0, (function() {
        var n, d, c, l, p = this;
        return r(this, (function(f) {
          switch (f.label) {
            case 0:
              if (this.data.isLoadingOrderData) return [2];
              f.label = 1;
            case 1:
              return f.trys.push([1, 3, , 4]), this.setData({
                isLoadingOrderData: !0
              }), o || wx.showLoading({
                title: "加载中"
              }), [4, a.default.getOrder({
                realWxaproductAppid: this.data.realAppid,
                orderKey: {
                  orderId: null === (i = this.data.baseInfo.orderId) || void 0 === i ? void 0 : i.toString()
                }
              })];
            case 2:
              return n = f.sent(), this.setData({
                isLoadingOrderData: !1
              }), wx.hideLoading(), 0 !== n.errcode ? (wx.showToast({
                title: n.errmsg || "获取订单信息失败,errcode:" + n.errcode,
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "getOrderError",
                key: "errcode",
                err_code: n.errcode,
                detail: {
                  orderId: this.data.baseInfo.orderId,
                  resp: n
                }
              }), s.reporter.send()) : (x.updateOrderDetail(n.order), console.log("orderVm: ", x), d = x.dataView.hasExpressInfo, x.dataView.shippingMethod === u.default.ShippingMethodSameCity && (d = !0), c = this._checkHasOperateBtns(x.dataView) || x.dataView.canDelete || x.dataView.showVerifyCodeBtn, x.dataView.timeRemaining && (this.setData({
                timeRemainingText: this.caclCountDown(x.dataView.timeRemaining)
              }), this.startAcceptOrderCountDown(x.dataView)), this.setData({
                status: n.order.status,
                orderDetail: x.dataView,
                hasExpressInfo: d,
                showBottomBar: c,
                expressType: n.order.orderInfo.deliveryInfo.deliverType || 1
              }, (function() {
                return t(p, void 0, void 0, (function() {
                  var t, o, i;
                  return r(this, (function(r) {
                    switch (r.label) {
                      case 0:
                        return d && (y.resetExpressInfoData(), y.convertProductMap(x.dataView.productList), (3 !== this.data.expressType || this.data.orderDetail.multiPkgStatus > 0) && this.processExpressInfo(n.order.orderInfo.deliveryInfo)), 15 === this.data.status && R(e(e({}, this._getBaseReportQuery()), {
                          widgetId: "pintuan_invite",
                          action: 2
                        })), this.data.orderDetail.shippingMethod !== u.default.ShippingMethodPickup ? [3, 2] : [4, a.default.getAddress({
                          realWxaproductAppid: this.data.realAppid
                        })];
                      case 1:
                        t = r.sent(), (o = null === (i = t.addressList) || void 0 === i ? void 0 : i.find((function(e) {
                          var t;
                          return 1 === (null === (t = e.addressType) || void 0 === t ? void 0 : t.pickup)
                        }))) && this.setData({
                          retailerAddressInfo: o
                        }), r.label = 2;
                      case 2:
                        return this.data.fromRecommend && this.data.status >= 11 && this.checkUserStoreInfo(), [2]
                    }
                  }))
                }))
              }))), this.addActionSheets(), this.getInsuranceItemStatus(), [3, 4];
            case 3:
              return l = f.sent(), wx.hideLoading(), this.setData({
                isLoadingOrderData: !1
              }), wx.showToast({
                title: "获取订单信息失败",
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "getOrderError",
                key: "catchError",
                detail: {
                  orderId: this.data.baseInfo.orderId,
                  errcode: l
                }
              }), s.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    caclCountDown: function(e) {
      var t = Math.floor(e / 60),
        r = e % 60;
      return this.fillNumWith(t, 2) + ":" + this.fillNumWith(r, 2)
    },
    fillNumWith: function(e, t) {
      var r = (e = e.toString()).length || 0;
      return r === t ? e : r < t ? "" + new Array(t - r).fill(0).join("") + e : ""
    },
    startAcceptOrderCountDown: function(e) {
      var t = this,
        r = e.payInfo.payTime + 900 - Math.floor((new Date).getTime() / 1e3);
      r < 0 || 0 === r ? this.onShow() : (this.setData({
        timeRemainingText: this.caclCountDown(r)
      }), this.data.timer = setTimeout((function() {
        t.startAcceptOrderCountDown(e)
      }), 1e3))
    },
    getInsuranceItemStatus: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, o, i;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              e = this.data.baseInfo.orderId, r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), [4, a.default.getInsuranceItemStatus({
                orderId: String(e),
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              return 0 === (t = r.sent()).baseResp.errcode ? (o = b.getInsuranceItemStatus(t), this.setData({
                insuranceData: o
              })) : (s.reporter.addReport({
                event_name: "getInsuranceItemStatusError",
                key: "errcode",
                err_code: t.baseResp.errcode,
                detail: {
                  orderId: e,
                  resp: t
                }
              }), s.reporter.send()), [3, 4];
            case 3:
              return i = r.sent(), s.reporter.addReport({
                event_name: "getInsuranceItemStatusError",
                key: "catchError",
                detail: {
                  orderId: e,
                  error: i
                }
              }), s.reporter.send(), console.error(i), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    processExpressInfo: function(a) {
      return t(this, void 0, void 0, (function() {
        var t, o, i, n, d, s, c, l;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.isLoadingExpressInfo) return [2];
              t = a.deliveryProductInfo || [], r.label = 1;
            case 1:
              r.trys.push([1, 7, , 8]), this.setData({
                isLoadingExpressInfo: !0
              }), o = [], i = 0, r.label = 2;
            case 2:
              return i < t.length ? (n = t[i]).waybillId && n.deliveryId ? [4, this.getExpressInfo(n)] : [3, 4] : [3, 6];
            case 3:
              return d = r.sent(), console.log("processExpressInfo: ", d), d ? (o.push(y.processExpressOrder(n, d)), this._reportFastMailInfo(d, a)) : o.push(e(e({}, y.processExpressOrder(n, {
                errCode: 0,
                errMsg: "",
                deliveryId: n.deliveryId || "",
                deliveryName: "",
                updateTime: 0,
                waybillId: n.waybillId || "",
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
              o.push(e(e({}, y.processExpressOrder(n, {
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
              })), r.label = 5;
            case 5:
              return i++, [3, 2];
            case 6:
              return s = y.getProductListToDeliver(), console.log("productListToDeliver: ", s), y.productListToDeliver = s, c = y.getExpressInfoView(o, t), this.setData({
                expressInfoList: o,
                isLoadingExpressInfo: !1,
                expressInfoSummary: c,
                processExpressInfoError: !1,
                productListToDeliver: s
              }), [3, 8];
            case 7:
              return l = r.sent(), console.error("获取物流单信息异常", l), this.setData({
                isLoadingExpressInfo: !1,
                processExpressInfoError: !0
              }), [3, 8];
            case 8:
              return [2]
          }
        }))
      }))
    },
    getExpressInfo: function(e) {
      return t(this, void 0, void 0, (function() {
        var t;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), [4, a.default.getExpressInfo({
                waybillId: e.waybillId,
                deliveryId: e.deliveryId,
                realWxaproductAppid: this.data.realAppid
              })];
            case 1:
              return t = r.sent(), console.log("===resp: ", t), t.expressData && 0 === t.expressData.errCode ? [2, t.expressData] : [2, !1];
            case 2:
              return r.sent(), s.reporter.addReport({
                event_name: "getExpressInfoError",
                key: "catchError",
                detail: {
                  data: e
                }
              }), s.reporter.send(), [2, !1];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onTapExpressInfo: function() {
      var e = this;
      !this.data.isLoadingExpressInfo && this.data.expressInfoSummary && this.data.expressInfoSummary.hasDetail && (this.data.expressInfoSummary.showList ? wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/expressInfoList/expressInfoList",
        events: {},
        success: function(t) {
          t.eventChannel.emit("init", {
            expressInfoList: e.data.expressInfoList,
            productListToDeliver: e.data.productListToDeliver
          })
        },
        fail: function(e) {
          s.reporter.addReport({
            event_name: "jumpExpressDetailFail",
            key: "apiFail",
            detail: e
          }), s.reporter.send()
        }
      }) : this.onTapBtnExpress())
    },
    onTapInsuranceStatus: function() {
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/insuranceDetail/insuranceDetail?orderId=" + this.data.baseInfo.orderId,
        fail: function(e) {
          s.reporter.addReport({
            event_name: "jumpInsuranceDetailFail",
            key: "apiFail",
            detail: e
          }), s.reporter.send()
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
      return r
    },
    onTapBtnDelete: function() {
      var e = this;
      this.setData({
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
                "dialog.open": !1
              }), e.deleteOrder()
            }
          }]
        },
        showPopList: !this.data.showPopList
      })
    },
    onTapInvoice: function() {
      var e = this.data.baseInfo.orderId;
      e || console.error("page orderDetail onTapInvoice not orderId"), this.onTapPopTarget(), wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/invoice/invoice?orderId=" + e
      })
    },
    onTapBtnComplaint: function() {
      console.log("投诉"), this.setData({
        showPopList: !this.data.showPopList
      })
    },
    onTapBtnCancel: function() {
      this.setData({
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
      return t(this, void 0, void 0, (function() {
        var t, o, i, n, d;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.isLocked) return [2];
              t = e.detail.reasonId, console.log("cancelReason", t), o = this.data.baseInfo.orderId, i = this.data.orderDetail.isGroupBuyOrder, r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), this.setData({
                isLocked: !0
              }), [4, a.default.cancelOrder({
                orderId: String(o),
                cancelReason: t,
                realWxaproductAppid: this.data.realAppid,
                isGroupbuyOrder: i
              })];
            case 2:
              return n = r.sent(), this.setData({
                isLocked: !1
              }), 0 !== n.errcode ? (wx.showToast({
                title: n.errmsg || "取消订单失败，errcode:" + n.errcode,
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "cancelOrderError",
                key: "errcode",
                err_code: n.errcode,
                detail: {
                  orderId: o,
                  resp: n
                }
              }), s.reporter.send()) : (wx.showToast({
                title: "取消成功",
                icon: "none",
                duration: 2e3
              }), this.setData({
                cancelReasonDialogOpen: !1
              }), this._wxReporOrder(250), this.loadOrderInfo(!0)), [3, 4];
            case 3:
              return d = r.sent(), this.setData({
                isLocked: !1
              }), wx.showToast({
                title: "取消失败，请重试",
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "cancelOrderError",
                key: "catchError",
                detail: {
                  orderId: o,
                  errcode: d
                }
              }), s.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapContact: function() {
      var e, o, i, n, d, c, l, u, p;
      return t(this, void 0, void 0, (function() {
        var t, f, h, g, v, I, m, w, D;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.isGuarantee) return this.onGuaranteeTapContact(), [2];
              if (this.data.realAppid) return this.getOpenerEventChannel().emit("tapContact", {}), [2];
              r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), this.checkContactPlugin() ? [4, a.default.getKFInfo({
                realWxaproductAppid: this.data.realAppid
              })] : [2];
            case 2:
              return (t = r.sent()).isKf ? (f = t.username, h = t.appid, g = t.title, v = t.subtitle, console.log("onTapContact resp", t), I = (null === (n = null === (i = null === (o = null === (e = this.data) || void 0 === e ? void 0 : e.orderDetail) || void 0 === o ? void 0 : o.productList[0]) || void 0 === i ? void 0 : i.extInfo) || void 0 === n ? void 0 : n.title) || "", m = "【" + (null === (c = null === (d = this.data) || void 0 === d ? void 0 : d.orderDetail) || void 0 === c ? void 0 : c.statusText) + "】" + (I.length <= 8 ? I : I.slice(0, 8) + "…") + "，共" + (null === (u = null === (l = this.data) || void 0 === l ? void 0 : l.orderDetail) || void 0 === u ? void 0 : u.totalCnt) + "件，实付款￥" + (null === (p = this.data) || void 0 === p ? void 0 : p.orderDetail.priceText.orderPriceText), wx.enterContactForPlugin({
                appId: h,
                sessionFrom: h,
                userName: f + "@app",
                title: g,
                subTitle: v,
                sendMessageTitle: m,
                showMessageCard: !0,
                sendMessagePath: "orderDetail?orderId=" + this.data.baseInfo.orderId + "&appId=" + h + "&minishopScene=1",
                success: function(e) {
                  console.log("enterContact suc", e);
                  var t = e.path,
                    r = e.query;
                  t && (r.productId ? (console.log("--------商详页特殊逻辑---------"), wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + r.productId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })) : r.minishopScene && 1 === parseInt(r.minishopScene, 10) ? (console.log("--------订单详情页特殊逻辑---------"), wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + r.orderId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })) : r.minishopScene && 2 === parseInt(r.minishopScene, 10) && (console.log("--------售后详情页特殊逻辑---------"), wx.redirectTo({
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
                  s.reporter.addReport({
                    event_name: "enterContactForPluginFail",
                    key: "apiFail",
                    detail: {
                      fail: e,
                      kfData: t
                    }
                  }), s.reporter.send()
                }
              }), [3, 4]) : (wx.showToast({
                title: "该商家暂未绑定客服",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 3:
              return w = r.sent(), wx.showToast({
                title: "获取客服信息失败",
                icon: "none",
                duration: 2e3
              }), D = wx.getAccountInfoSync(), s.reporter.addReport({
                event_name: "openKfError",
                key: "catchError",
                detail: {
                  accountInfo: D,
                  error: w
                }
              }), s.reporter.send(), [3, 4];
            case 4:
              return [2]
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
        return s.reporter.addReport({
          event_name: "openKfError",
          key: "catchError",
          detail: e
        }), s.reporter.send(), !1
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
    onTapBtnReceive: function() {
      return t(this, void 0, void 0, (function() {
        var e = this;
        return r(this, (function(t) {
          return this.setData({
            dialog: {
              open: !0,
              title: "确认收货",
              content: "是否确认收货",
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
      var e, t, r, a, o, i, n = this,
        d = this.data,
        s = d.orderDetail,
        c = d.expressInfoSummary,
        l = void 0 === c ? {} : c,
        u = s.fastMailInfoList ? null === (e = s.fastMailInfoList[0]) || void 0 === e ? void 0 : e.jumpPath : l.jumpPath;
      if (3 !== s.deliveryType && 3 !== (null === (r = null === (t = s.orderInfo) || void 0 === t ? void 0 : t.deliveryInfo) || void 0 === r ? void 0 : r.deliverType) || 0 !== s.multiPkgStatus) {
        if (!this.data.isGuarantee || !this.data.isLoadingFastMailInfo && (null === (a = s.fastMailInfoSummary) || void 0 === a ? void 0 : a.hasDetail))
          if (!1 === (null === (o = s.fastMailInfoSummary) || void 0 === o ? void 0 : o.showList) || !1 === l.showList) {
            if (!u) return;
            wx.navigateToMiniProgramDirectly({
              appId: "wx42d0f9d3299353f7",
              path: s.fastMailInfoList ? null === (i = s.fastMailInfoList[0]) || void 0 === i ? void 0 : i.jumpPath : l.jumpPath,
              envVersion: "release"
            })
          } else wx.navigateTo({
            url: "plugin-private://wx34345ae5855f892d/pages/expressInfoList/expressInfoList",
            events: {},
            success: function(e) {
              e.eventChannel.emit("init", {
                fastMailInfoList: s.fastMailInfoList,
                expressInfoList: n.data.isGuarantee ? s.fastMailInfoList : n.data.expressInfoList,
                productListToDeliver: n.data.isGuarantee ? s.productListToDeliver : n.data.productListToDeliver
              })
            }
          })
      } else wx.showToast({
        title: "该订单无需物流",
        icon: "none",
        duration: 2e3
      })
    },
    confirmReceipt: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, o;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.isLocked) return [2];
              e = this.data.baseInfo.orderId, r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), this.setData({
                isLocked: !0
              }), [4, a.default.confirmReceipt({
                orderId: String(e),
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              return 0 !== (t = r.sent()).errcode ? (this.setData({
                isLocked: !1
              }), wx.showToast({
                title: t.errmsg || "确认收货失败，errcode:" + t.errcode,
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "confirmReceiptError",
                key: "errcode",
                err_code: t.errcode,
                detail: {
                  orderId: e,
                  resp: t
                }
              }), s.reporter.send()) : (this.setData({
                isLocked: !1
              }), wx.showToast({
                title: "确认收货成功",
                icon: "none",
                duration: 2e3
              }), this.loadOrderInfo(!0)), [3, 4];
            case 3:
              return o = r.sent(), this.setData({
                isLocked: !1
              }), wx.showToast({
                title: "确认收货失败，请重试",
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "confirmReceiptError",
                key: "catchError",
                detail: {
                  orderId: e,
                  errcode: o
                }
              }), s.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapBtnPay: function() {
      return t(this, void 0, void 0, (function() {
        var t, o, i, n, c, l = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.isLocked) return [2];
              if (t = this.data.baseInfo.orderId, "wx1183b055aeec94d1" === this.data._appid && this.data.realAppid) return this.hanldlePayFromGuarantee(), [2];
              r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), this.setData({
                isLocked: !0
              }), o = this, [4, a.default.payOrder({
                orderId: String(t),
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              if (0 !== (i = r.sent()).errcode) {
                if (202e3 === i.errcode) return wx.showToast({
                  title: "你已被商家限制购买本店商品",
                  icon: "none",
                  duration: 2e3
                }), [2];
                wx.showToast({
                  title: i.errmsg || "获取支付参数失败,errcode:" + i.errcode,
                  icon: "none",
                  duration: 2e3
                }), this.setData({
                  isLocked: !1
                }), s.reporter.addReport({
                  event_name: "payOrderError",
                  key: "errcode",
                  err_code: i.errcode,
                  detail: {
                    orderId: t,
                    resp: i
                  }
                }), s.reporter.send()
              } else d.default.rememberContext = !0, n = d.default.getOrderPayDetailExtraInfo(), D.default(e(e({}, i.paymentParams), {
                success: function() {
                  o.loadOrderInfo(!0);
                  var e = {
                    type: 2,
                    infos: [n + "|1"],
                    orderIds: [l.data.baseInfo.orderId]
                  };
                  w.ReportOrderPayDetail({
                    reportInfos: [e]
                  }), l._wxReporOrder(11)
                },
                fail: function(e) {
                  wx.showToast({
                    title: "支付失败",
                    icon: "none",
                    duration: 2e3
                  }), d.default.rememberContext = !1, "requestPayment:fail cancel" === e.errMsg && l._wxReporOrder(9001)
                },
                complete: function() {
                  l.setData({
                    isLocked: !1
                  });
                  var e = {
                    type: 2,
                    infos: [n + "|2"],
                    orderIds: [t]
                  };
                  w.ReportOrderPayDetail({
                    reportInfos: [e]
                  })
                }
              }));
              return [3, 4];
            case 3:
              return c = r.sent(), wx.showToast({
                title: "获取支付参数失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                isLocked: !1
              }), s.reporter.addReport({
                event_name: "payOrderError",
                key: "catchError",
                detail: {
                  orderId: t,
                  errcode: c
                }
              }), s.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    deleteOrder: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, o, i, n, d, c;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.isLocked) return [2];
              this.setData({
                "dialog.open": !1
              }), e = this.data.baseInfo.orderId, t = this.data.orderDetail, o = t.type, i = t.orderId, r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), this.setData({
                isLocked: !0
              }), wx.showLoading({
                title: "处理中",
                mask: !0
              }), this.data.isGuarantee && 8 === o ? (wx.hideLoading(), this.getOpenerEventChannel().emit("doDeleteOrder", {
                orderId: i
              }), setTimeout((function() {
                wx.navigateBack()
              }), 2e3), [2]) : [4, a.default.delOrder({
                orderId: String(e),
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              return n = r.sent(), this.setData({
                isLocked: !1
              }), wx.hideLoading(), 0 !== n.errcode ? (d = n.errmsg || "删除订单失败，errcode:" + n.errcode, 101100 === n.errcode && (d = "已付款的订单不能删除"), wx.showToast({
                title: d,
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "deleteOrderError",
                key: "errcode",
                err_code: n.errcode,
                detail: {
                  orderId: e,
                  resp: n
                }
              }), s.reporter.send()) : (this.data.realAppid && this.getOpenerEventChannel().emit("deleteOrder", {
                orderId: e,
                isGuarantee: !0
              }), wx.showToast({
                title: "删除成功",
                icon: "none",
                duration: 2e3
              }), setTimeout((function() {
                wx.navigateBack()
              }), 2e3)), [3, 4];
            case 3:
              return c = r.sent(), this.setData({
                isLocked: !1
              }), wx.showToast({
                title: "删除订单失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "deleteOrderError",
                key: "catchError",
                detail: {
                  orderId: e,
                  errcode: c
                }
              }), s.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapRefundStatus: function(e) {
      var t = 1 * e.currentTarget.dataset.id;
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + t + "&realAppid=" + this.data.realAppid,
        success: function(e) {
          console.log("onTapRefundStatus", e)
        },
        fail: function(e) {
          s.reporter.addReport({
            event_name: "jumpToRefundDetailFail",
            key: "apiFail",
            detail: e
          }), s.reporter.send()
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
        var o = String(1 * e.currentTarget.dataset.pid),
          i = String(1 * e.currentTarget.dataset.sid),
          n = 1 * e.currentTarget.dataset.cnt,
          d = this.data.orderDetail,
          c = d.couponCodeVerifyComplete,
          l = d.showVerifyCodeBtn,
          p = d.orderInfo,
          f = (void 0 === p ? {} : p).deliveryInfo.expressFee,
          h = void 0 === f ? [] : f,
          g = 0,
          v = !1;
        (null === (t = h[0]) || void 0 === t ? void 0 : t.shippingMethod) !== u.default.ShippingMethodSameCity && (null === (r = h[0]) || void 0 === r ? void 0 : r.shippingMethod) !== u.default.ShippingMethodPickup || (v = !0, g = 1);
        var I = this.data.productListToDeliver,
          m = (void 0 === I ? [] : I).some((function(e) {
            return e.productId === o
          }));
        if (o && i && n) {
          var w = {
              productId: o,
              skuId: i,
              count: n
            },
            D = this._getRefundTypeSelectItem(o, v);
          if (0 === D.length) return wx.showToast({
            title: "当前订单无法发起售后操作",
            icon: "none",
            duration: 2e3
          }), s.reporter.addReport({
            event_name: "notAllowRefund",
            key: "catchError",
            detail: e.currentTarget.dataset
          }), void s.reporter.send();
          var x = this.data.status;
          if (!x) return;
          (20 === x || m) && !v || c || l ? this.setData({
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
            "refundTypeDialog.list": D
          })
        } else wx.showToast({
          title: "获取商品信息失败",
          icon: "none",
          duration: 2e3
        }), s.reporter.addReport({
          event_name: "refundProductDataError",
          key: "catchError",
          detail: {
            data: e.currentTarget.dataset
          }
        }), s.reporter.send()
      }
    },
    onTapJoinGroup: function() {
      var t = this;
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/groupDetail/groupDetail",
        success: function(e) {
          e.eventChannel.emit("init", {
            groupInfo: t.data.groupInfo,
            reportQuery: t._getBaseReportQuery()
          })
        }
      }), S(e(e({}, this._getBaseReportQuery()), {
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
      }) : wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/home/home"
      })
    },
    onTapProduct: function(e) {
      var t = 1 * e.currentTarget.dataset.idx,
        r = 1 * e.currentTarget.dataset.id;
      if (e.currentTarget.dataset.id)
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
        }) : wx.navigateTo({
          url: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + r
        })
    },
    checkUserStoreInfo: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, o, i, n, d;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 6, , 7]), [4, a.default.getWxaProductOfUser({})];
            case 1:
              return e = r.sent(), t = e.baseResp.errcode, o = e.wxaProductList, i = void 0 === o ? [] : o, 0 === t ? [3, 2] : (s.reporter.addReport({
                event_name: "getWxaProductOfUserError",
                key: "errcode",
                err_code: t,
                detail: {
                  orderId: this.data.baseInfo.orderId,
                  resp: e
                }
              }), s.reporter.send(), [3, 5]);
            case 2:
              return n = !1, 0 !== i.length && -1 !== i.findIndex((function(e) {
                return 0 === e.wxproductRegisterType
              })) && (n = !0), console.log("===================================="), console.log("checkUserStoreInfo123 wxaProductList", i, "hasPersonalStore", n), console.log("===================================="), n ? [4, this.addRecommender()] : [3, 4];
            case 3:
              return r.sent(), [3, 5];
            case 4:
              this.setData({
                showRecommendDialog: !1,
                showOpenStoreDialog: !0
              }), r.label = 5;
            case 5:
              return [3, 7];
            case 6:
              return d = r.sent(), this.setData({
                showRecommendDialog: !1,
                showOpenStoreDialog: !1
              }), s.reporter.addReport({
                event_name: "getWxaProductOfUserError",
                key: "catchError",
                detail: {
                  orderId: this.data.baseInfo.orderId,
                  err: d
                }
              }), s.reporter.send(), [3, 7];
            case 7:
              return [2]
          }
        }))
      }))
    },
    addRecommender: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, o, i;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), e = this.data.planId, [4, a.default.addShopRecommender({
                planId: Number(e)
              })];
            case 1:
              return t = r.sent(), i = t.baseResp.errcode, console.log("===================================="), console.log("addRecommend123", "planId", e, "resp", t), console.log("===================================="), 0 !== i ? (console.log("===================================="), console.log("handleRecommendClick111 errcode", i), console.log("====================================")) : (console.log("===================================="), console.log("addRecommender 添加推荐官成功"), console.log("===================================="), this.setData({
                showRecommendDialog: !0,
                showOpenStoreDialog: !1
              })), [3, 3];
            case 2:
              return o = r.sent(), i = o.err_code, console.log("addRecommend123 try catch", o, "errcode", i), [3, 3];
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
        d = void 0 === i ? [] : i,
        s = x.getOrderAllowRefundType(o, e, d, t);
      return n.RefundType.filter((function(e) {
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
          orderType: 2 === (null == r ? void 0 : r.productType) ? p.default.ORDER_TYPE_COUPON_CODE : this.data.curOrderType,
          phoneNumber: this.data.orderDetail.addressText.telNumber,
          realAppid: this.data.realAppid
        };
        wx.navigateTo({
          url: "plugin-private://wx34345ae5855f892d/pages/addRefund/addRefund",
          success: function(e) {
            e.eventChannel.emit("init", a)
          },
          fail: function(e) {
            wx.showToast({
              title: "跳转失败",
              icon: "none",
              duration: 2e3
            }), s.reporter.addReport({
              event_name: "jumpToAddRefundFail",
              key: "apiFail",
              detail: {
                data: a,
                res: e
              }
            }), s.reporter.send()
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
        T(n)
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
      return t(this, void 0, void 0, (function() {
        var t, o, i, n, d, s, c, l, u, p, f = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), [4, a.default.getGroupQrCodeInfo({
                realWxaproductAppid: this.data.realAppid
              })];
            case 1:
              return (t = r.sent()).info && "{}" !== JSON.stringify(t.info) && (o = t.info, i = o.groupNickname, n = o.groupRemark, d = o.expired, s = o.qrUrl, c = wx.getStorageSync("GetShopCenter").name || "", l = wx.getStorageSync("GetShopCenter").headImg || "", this.setData({
                groupInfo: {
                  name: i,
                  desc: n,
                  qrcode: s,
                  expired: d,
                  title: c + "邀你进群",
                  headImg: l
                }
              })), u = setTimeout((function() {
                clearTimeout(u), S(e(e({}, f._getBaseReportQuery()), {
                  widgetId: "wxminishop_yingxiao_minishop_group",
                  action: 2,
                  openGroupId: f.data.groupInfo.qrcode
                }))
              }), 1e3), [3, 3];
            case 2:
              return p = r.sent(), console.log(p), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getShopCenterInfo: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, a;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), [4, w.GetShopCenter({
                realWxaproductAppid: e,
                appid: e
              })];
            case 1:
              return 0 !== (t = r.sent()).errcode ? (wx.showToast({
                title: t.errmsg || "获取店铺信息失败，errcode:" + t.errcode,
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "getShopCenterError",
                key: "errcode",
                err_code: t.errcode,
                detail: {
                  resp: t
                }
              }), s.reporter.send()) : this.setData({
                "storeInfo.wxaIconUrl": t.headImg,
                "storeInfo.wxaName": t.name
              }), [3, 3];
            case 2:
              return a = r.sent(), s.reporter.addReport({
                event_name: "getShopCenterError",
                key: "catchError",
                detail: {
                  error: a
                }
              }), s.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    addActionSheets: function() {
      var e = this;
      console.log("addActionSheets123", this.data.orderDetail);
      var t = this.data.orderDetail,
        r = t.type,
        a = t.status,
        o = [];
      this.data.isGuarantee ? (o = this.data.orderDetail.showComplaint ? [{
        text: this.data.orderDetail.complaintText,
        success: function() {
          e._handleComplaintEntrance()
        }
      }] : [], (8 !== r && a >= m.STATUS.ORDER_STATUS_COMPLETE || 8 === r && [m.STATUS.ORDER_STATUS_COMPLETE, m.STATUS.ORDER_STATUS_AFTER_SALE_CANCEL, m.STATUS.ORDER_STATUS_CANCEL].indexOf(a) > -1) && o.push({
        text: "删除订单",
        type: "warn",
        success: function() {
          e.onTapBtnDelete()
        }
      })) : this.data.showBottomBar && this.data.orderDetail.canDelete && o.push({
        text: "删除订单",
        type: "warn",
        success: function() {
          e.onTapBtnDelete()
        }
      }), this.setData({
        "actionSheet.actions": o,
        showPopList: !1
      })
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
          order: I.convertToUnderscoreKey(this.data.orderDetail),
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
      var t, r, a = this.data.orderDetail;
      if (a.isGroupBuyOrder) {
        var o = null === (t = null == a ? void 0 : a.orderGroupbuyInfo) || void 0 === t ? void 0 : t.userGroupbuyId,
          i = null === (r = null == a ? void 0 : a.orderGroupbuyInfo) || void 0 === r ? void 0 : r.groupbuyId;
        R(e(e({}, this._getBaseReportQuery()), {
          widgetId: "pintuan_invite",
          action: 1
        })), "wx1183b055aeec94d1" === this.data._appid && this.data.realAppid ? wx.navigateToMiniProgramDirectly({
          appId: this.data.realAppid,
          path: "plugin-private://wx34345ae5855f892d/pages/groupPurchase/groupPurchase?gid=" + i + "&uid=" + o,
          envVersion: "release"
        }) : wx.navigateTo({
          url: "plugin-private://wx34345ae5855f892d/pages/groupPurchase/groupPurchase?gid=" + i + "&uid=" + o
        })
      }
    },
    _wxReporOrder: function(t) {
      try {
        var r = this.data.orderDetail;
        r.orderInfo.orderProductInfo.forEach((function(a) {
          f.default(g.default.EVENT_NAME.WXDATA_ORDER_STATUS, e(e({}, h.default.getBaseOrderInfo(r, a)), {
            order_status: t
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
    onTapShowCouponCode: function() {
      var e = this.data.orderDetail,
        t = e.orderInfo.orderCouponcodeInfo,
        r = void 0 === t ? {} : t;
      !e.showVerifyCodeBtn && e.isCouponCodeOrder || wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/qrcodeVerify/qrcodeVerify?orderId=" + e.orderId + "&shippingMethod=" + e.shippingMethod,
        success: function(e) {
          console.log("redirectTo suc", e), e.eventChannel.emit("init", {
            orderCouponcodeInfo: {
              qrcodeurl: r.qrcodeurl,
              couponcodeId: r.couponcodeId
            }
          })
        },
        fail: function(e) {
          console.log("redirectTo fail", e)
        }
      })
    },
    onTapShowPickupCode: function() {
      var e = this.data.orderDetail,
        t = e.orderInfo.pickupCodeInfo,
        r = void 0 === t ? {} : t;
      r.pickupCode && 30 !== e.status || wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/qrcodeVerify/qrcodeVerify?orderId=" + e.orderId + "&shippingMethod=" + e.shippingMethod,
        success: function(e) {
          console.log("redirectTo suc", e), e.eventChannel.emit("init", {
            orderCouponcodeInfo: {
              qrcodeurl: r.qrcodeUrl,
              couponcodeId: r.pickupCode
            }
          })
        },
        fail: function(e) {
          console.log("redirectTo fail", e)
        }
      })
    },
    onClickStoreInfo: function() {
      var e = this.data.orderDetail.orderInfo,
        t = (void 0 === e ? {} : e).orderCouponcodeInfo,
        r = (void 0 === t ? {} : t).offlineStoreInfo,
        a = (void 0 === r ? {} : r).addressInfo,
        o = void 0 === a ? {} : a,
        i = o.lng,
        n = void 0 === i ? 0 : i,
        d = o.lat,
        s = void 0 === d ? 0 : d;
      0 === n && 0 === s || wx.openLocation({
        latitude: s,
        longitude: n
      })
    },
    previewKfQrcode: function() {
      console.log("previewKfQrcode==="), wx.previewImage({
        urls: [this.data.kfWechatQrcodeMedia]
      })
    }
  }
});