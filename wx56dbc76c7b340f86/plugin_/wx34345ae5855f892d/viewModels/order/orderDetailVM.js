require("../../@babel/runtime/helpers/Arrayincludes");
var e, r = (e = function(r, t) {
    return (e = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(e, r) {
        e.__proto__ = r
      } || function(e, r) {
        for (var t in r) r.hasOwnProperty(t) && (e[t] = r[t])
      })(r, t)
  }, function(r, t) {
    function o() {
      this.constructor = r
    }
    e(r, t), r.prototype = null === t ? Object.create(t) : (o.prototype = t.prototype, new o)
  }),
  t = function() {
    return (t = Object.assign || function(e) {
      for (var r, t = 1, o = arguments.length; t < o; t++)
        for (var n in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
      return e
    }).apply(this, arguments)
  },
  o = function(e, r, t, o) {
    return new(t || (t = Promise))((function(n, i) {
      function a(e) {
        try {
          d(o.next(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        try {
          d(o.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function d(e) {
        var r;
        e.done ? n(e.value) : (r = e.value, r instanceof t ? r : new t((function(e) {
          e(r)
        }))).then(a, s)
      }
      d((o = o.apply(e, r || [])).next())
    }))
  },
  n = function(e, r) {
    var t, o, n, i, a = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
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
          if (t) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (t = 1, o && (n = 2 & i[0] ? o.return : i[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, i[1])).done) return n;
            switch (o = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return a.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                a.label++, o = i[1], i = [0];
                continue;
              case 7:
                i = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(n = a.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  a = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  a.label = i[1];
                  break
                }
                if (6 === i[0] && a.label < n[1]) {
                  a.label = n[1], n = i;
                  break
                }
                if (n && a.label < n[2]) {
                  a.label = n[2], a.ops.push(i);
                  break
                }
                n[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            i = r.call(e, a)
          } catch (e) {
            i = [6, e], o = 0
          } finally {
            t = n = 0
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
var i = require("../refund/refundBaseVM"),
  a = require("./statusCode"),
  s = require("../../enums/ShippingMethodEnum"),
  d = require("../../enums/CouponCodeStatusEnum"),
  u = require("../refund/refundStatusCode"),
  l = require("../comment/commentVm"),
  f = require("../expressInfo/expressInfoVm"),
  c = require("../../libs/cgi"),
  p = require("../../libs/reporter");

function I(e) {
  return (e + 100 + "").substring(1)
}

function T(e) {
  var r = new Date(1e3 * e);
  return r.getMonth() + 1 + "月" + r.getDate() + "日 " + I(r.getHours()) + ":" + I(r.getMinutes())
}

function y(e) {
  var r = new Date(1e3 * e);
  return r.getFullYear() + "/" + (r.getMonth() + 1) + "/" + r.getDate() + " " + I(r.getHours()) + ":" + I(r.getMinutes())
}

function v(e, r) {
  var t = e,
    o = Math.floor(t / 86400);
  t -= 60 * o * 60 * 24;
  var n = Math.floor(t / 3600);
  t -= 3600 * n;
  var i = Math.floor(t / 60);
  60 === i && (n++, i = 0), t -= 60 * Math.floor(t / 60);
  var a = "";
  return o > 0 ? a += o + "天" : (n > 0 && (a += n + "小时"), i > 0 && (a += i + "分"), "second" === r && (a += t + "秒"), a)
}
var m = function(e) {
  function i() {
    var r = null !== e && e.apply(this, arguments) || this;
    return r.dataView = {}, r
  }
  return r(i, e), i.prototype.updateOrderDetail = function(e, r) {
    void 0 === r && (r = !1), this.dataView = this.getOrderDetailView(e, !1, r), console.log("[OrderDetailVm]", this.dataView)
  }, i.prototype.getOrderDetailView = function(e, r, o) {
    var n, i, u, l, f, c, p, I, m;
    void 0 === r && (r = !1), void 0 === o && (o = !1);
    var h = JSON.parse(JSON.stringify(e)),
      S = t(t({}, h), {
        statusText: "",
        multiPkgStatus: 0,
        originalStatusText: "",
        createTimeText: "",
        productList: [],
        totalCnt: 0,
        addressText: {},
        priceText: {},
        payInfo: {},
        canDelete: !1,
        canRefund: !1,
        customerNotes: "",
        hasExpressInfo: !1,
        isCpsOrder: !1,
        shippingMethod: 0,
        isBlacklistCancel: !1,
        isGroupBuyOrder: !1,
        showOrderMetaInfo: !1,
        showAllOrderBaseInfoBtn: !1,
        cancelReasonText: ""
      });
    try {
      S.shippingMethod = e.orderInfo.deliveryInfo.expressFee[0].shippingMethod || s.default.ShippingMethodExpress, S.deliverType = e.orderInfo.deliveryInfo.deliverType
    } catch (e) {}
    e.orderInfo && e.orderInfo.deliveryInfo && e.orderInfo.deliveryInfo.offlineDeliveryTime ? S.offlineDeliveryTime = T(e.orderInfo.deliveryInfo.offlineDeliveryTime) : S.offlineDeliveryTime = "暂无", e.orderInfo && e.orderInfo.deliveryInfo && e.orderInfo.deliveryInfo.offlinePickupTime ? S.offlinePickupTime = T(e.orderInfo.deliveryInfo.offlinePickupTime) : S.offlinePickupTime = "暂无", e.orderInfo && e.orderInfo.deliveryInfo && e.orderInfo.deliveryInfo.pickupBookType && (S.pickupBookType = e.orderInfo.deliveryInfo.pickupBookType);
    var g = h.orderInfo,
      x = g.deliveryInfo,
      _ = (void 0 === x ? {} : x).deliveryProductInfo,
      O = void 0 === _ ? [] : _;
    S.isBlacklistCancel = g.extBuffer && g.extBuffer.isBlacklistCancel, S.orderId = h.orderKey.orderId, S.statusText = this._getDetailStatusText(h.status, S.shippingMethod), "待付款" === S.statusText && (S.showOrderMetaInfo = !0), S.originalStatusText = a.ORIGINAL_STATUS_TEXT[h.originalStatus], [S.originalStatusText, S.statusText].includes("已取消") || "待付款" === S.statusText || (S.showAllOrderBaseInfoBtn = !0), S.priceText = this._getPriceText(g.priceInfo), S.canDelete = this._checkCanDelete(h.status), S.allowOperateBtns = this._processAllowOperateBtns(h.status, S.shippingMethod, S.deliverType, h.evaluationStatus), S.hasWaybillToken = O.some((function(e) {
      return !!e.waybillToken
    })), h.originalStatus === a.ORIGINAL_STATUS.ORDER_STATUS_SHIP && (S.allowOperateBtns.receive = 0), S.isFree = this._checkOrderIsFree(g.priceInfo), h.createTime && (S.createTimeText = this._dateTimeFormat(h.createTime, r)), g.deliveryInfo && g.deliveryInfo.addressInfo && (S.addressText = this._getAddressText(g.deliveryInfo.addressInfo));
    var w = this._checkOrderCanRefund(h.status),
      C = this._processProductList(g.orderProductInfo, w);
    if (S.productList = C.productList, S.totalCnt = C.totalCnt, g.payInfo && (S.wechatPayNo = g.payInfo.transactionId, S.payInfo = this._getPayInfo(g.payInfo, h.status)), g.afterSaleInfo && g.afterSaleInfo.afterSaleOrderIngCnt > 0 && (S.productInAfterSale = !0), h.orderInfo.deliveryInfo && h.orderInfo.deliveryInfo.deliveryProductInfo && O.length > 0) {
      var b = O[0];
      "4352345test2442" === b.waybillId ? (S.hasExpressInfo = !1, S.isWestore = !0) : (S.hasExpressInfo = !0, S.jumpPath = "pages/order/order?waybill_id=" + b.waybillId + "&delivery_id=" + b.deliveryId);
      var A = this._processDeliveryProductList(O).deliveryProductCnt,
        E = void 0 === A ? 0 : A;
      E < C.totalCnt ? S.multiPkgStatus = a.MULTI_PKG_STATUS.MULTI_PKG_STATUS_PENDING : E === C.totalCnt && O.length > 1 && (S.multiPkgStatus = a.MULTI_PKG_STATUS.MULTI_PKG_STATUS_DONE)
    }
    if (g.afterSaleInfo && g.afterSaleInfo.afterSaleOrders && this._processAfterSaleInfo(g.afterSaleInfo, S.productList), g.deliveryInfo) {
      var R = g.deliveryInfo.insuranceInfo;
      S.insuranceInfo = this._getInsuranceInfo(R)
    }
    if (g.srcInfo && g.srcInfo.src && 2 === g.srcInfo.src) {
      S.isCpsOrder = !0;
      var D = g.amsOrderInfo.originalInfo,
        P = g.amsOrderInfo.platformName,
        k = a.CpsOrderStatusText[D.state];
      S.amsOrderDetail = {
        wxMiniprogramLink: D.wxMiniprogramLink,
        wxMiniprogramAppid: D.wxMiniprogramAppid,
        sourceName: P
      }, S.statusText = k
    }
    if (h.status === a.STATUS.ORDER_STATUS_PENDING_PAY) {
      var M = Math.floor(Date.now() / 1e3) + h.remainingCloseTime;
      S.timeRemaining = {
        expireTime: M,
        timeout: 1e3,
        getCountDownText: function() {
          return v(M - Math.floor((new Date).getTime() / 1e3), "second") + "后自动取消"
        }
      }
    }
    if (g.orderCouponcodeInfo && g.orderCouponcodeInfo && S.orderInfo.orderCouponcodeInfo) {
      var N = g.orderCouponcodeInfo,
        B = void 0 === N ? {} : N,
        U = B.offlineStoreInfo,
        G = void 0 === U ? {} : U,
        L = B.couponcodeId,
        V = G.addressInfo,
        F = void 0 === V ? {} : V,
        q = F.cityName,
        j = void 0 === q ? "" : q,
        J = F.countyName,
        W = void 0 === J ? "" : J,
        Y = F.detailInfo,
        K = void 0 === Y ? "" : Y,
        H = F.houseNumber,
        X = void 0 === H ? "" : H,
        $ = F.provinceName,
        z = void 0 === $ ? "" : $;
      S.status === a.STATUS.ORDER_STATUS_PAY_SUC_WAITING_VERIFY && (S.showVerifyCodeBtn = !0, (B.endTime - Math.floor((new Date).getTime() / 1e3)) / 86400 <= 3 && (S.timeRemaining = {
        expireTime: B.endTime,
        timeout: 6e4,
        getCountDownText: function() {
          return v(B.endTime - Math.floor((new Date).getTime() / 1e3)) + "后券码将失效"
        }
      })), S.status === a.STATUS.ORDER_STATUS_COMPLETE && (S.couponCodeVerifyComplete = !0), S.isCouponCodeOrder = !0, L && (S.orderInfo.orderCouponcodeInfo.expiredTimeStr = y(B.endTime), S.orderInfo.orderCouponcodeInfo.verifyTypeDesc = 1 === B.verifyType ? " 节假日不可用" : "", S.orderInfo.orderCouponcodeInfo.storeDetailAddr = "" + z + j + W + K + X, S.orderInfo.orderCouponcodeInfo.couponcodeId = L.toString().replace(/\s/g, "").replace(/(.{4})/g, "$1 "))
    }
    return (null === (n = g.orderGroupbuyInfo) || void 0 === n ? void 0 : n.userGroupbuyId) && (S.isGroupBuyOrder = !0, S.orderGroupbuyInfo = g.orderGroupbuyInfo, S.status === a.STATUS.ORDER_STATUS_PAY_SUC_WAITING_GROUP && 1 === (null === (i = S.orderGroupbuyInfo) || void 0 === i ? void 0 : i.groupbuyOrderStatus) && (S.statusText = "还差" + g.orderGroupbuyInfo.leftUserCount + "人即可成团", S.timeRemaining = {
      expireTime: g.orderGroupbuyInfo.endTime,
      timeout: 6e4,
      getCountDownText: function() {
        return "剩余" + v(g.orderGroupbuyInfo.endTime - Math.floor((new Date).getTime() / 1e3))
      }
    })), [S.originalStatusText, S.statusText].includes("已取消") && g.extBuffer && (o ? (h.status === a.STATUS.ORDER_STATUS_AFTER_SALE_CANCEL && (S.cancelReasonText = "取消原因：买家申请退款"), h.status === a.STATUS.ORDER_STATUS_CANCEL && (S.cancelReasonText = "取消原因：买家主动取消"), h.status === a.STATUS.ORDER_STATUS_CANCEL && g.extBuffer.isTimeOutCancel && (S.cancelReasonText = "取消原因：超时未支付"), S.isCouponCodeOrder && (null === (u = S.orderInfo.orderCouponcodeInfo) || void 0 === u ? void 0 : u.status) === d.default.CouponCodeStatus_END && (S.cancelReasonText = "取消原因：券码过期自动退款"), S.isGroupBuyOrder && 6 === (null === (l = S.orderGroupbuyInfo) || void 0 === l ? void 0 : l.groupbuyOrderStatus) && (S.cancelReasonText = "取消原因：拼团失败"), g.extBuffer.isBlacklistCancel && (S.cancelReasonText = "取消原因：本单因商家限制购买被取消")) : ((null === (f = S.orderInfo.afterSaleInfo) || void 0 === f ? void 0 : f.isAllReturn) && (S.cancelReasonText = "取消原因：买家申请退款"), g.extBuffer.isTimeOutCancel && (S.cancelReasonText = "取消原因：超时未支付"), S.isCouponCodeOrder && (null === (c = S.orderInfo.orderCouponcodeInfo) || void 0 === c ? void 0 : c.status) === d.default.CouponCodeStatus_END && (S.cancelReasonText = "取消原因：券码过期自动退款"), S.isGroupBuyOrder && 6 === (null === (p = S.orderGroupbuyInfo) || void 0 === p ? void 0 : p.groupbuyOrderStatus) && (S.cancelReasonText = "取消原因：拼团失败"), g.extBuffer.isBlacklistCancel && (S.cancelReasonText = "取消原因：本单因商家限制购买被取消"))), 190 === h.status && (S.cancelReasonText = "取消原因：商品库存不足，请联系商家。"), o && ((null === (m = null === (I = S.orderInfo) || void 0 === I ? void 0 : I.extBuffer) || void 0 === m ? void 0 : m.salesFinderInfo) ? S.salesFinderInfo = {
      finderName: S.orderInfo.extBuffer.salesFinderInfo.finderName || "",
      finderUsername: S.orderInfo.extBuffer.salesFinderInfo.finderUsername || ""
    } : S.salesFinderInfo = {
      finderName: "",
      finderUsername: ""
    }), S
  }, i.prototype._getPayInfo = function(e, r) {
    var t = {
      hasPayInfo: !1
    };
    return r < a.STATUS.ORDER_STATUS_PAY_SUC || r === a.STATUS.ORDER_STATUS_CANCEL ? t : e.payTime && e.payMethod ? (t.hasPayInfo = !0, t.payMethod = e.payMethod, t.payTime = e.payTime, t.payTimeText = this._dateTimeFormat(e.payTime), t) : t
  }, i.prototype._processAfterSaleInfo = function(e, r) {
    var t = this;
    try {
      var o = e.afterSaleOrders,
        n = {};
      o.forEach((function(e) {
        var r, o = null === (r = e.productInfo) || void 0 === r ? void 0 : r.afterSaleProductInfos,
          i = (null == o ? void 0 : o.productId) + "_" + (null == o ? void 0 : o.skuId);
        (u.AllowReRefundStatus.includes(e.status) && (e.showReRefund = !0), n[i]) ? e.createTime > n[i].createTime && (n[i] = t.getRefundDetailView(JSON.parse(JSON.stringify(e)), "order")): n[i] = t.getRefundDetailView(JSON.parse(JSON.stringify(e)), "order")
      })), r.forEach((function(e) {
        var r = e.productId + "_" + e.skuId;
        if (n[r]) {
          var t = n[r];
          e.afterSaleInfo = t;
          var o = e.canAfterSale;
          t.complaintOrderId && (o = (102 === Number(t.newStatus) || Number(t.newStatus) < 100) && e.canAfterSale), e.canRefund = t.orderExtInfo.canRefund && o
        }
      }))
    } catch (e) {
      console.log("_processAfterSaleInfo error", e)
    }
  }, i.prototype._getCommentInfo = function(e) {
    return void 0 === e && (e = ""), o(this, void 0, void 0, (function() {
      var r, t, o;
      return n(this, (function(n) {
        switch (n.label) {
          case 0:
            return n.trys.push([0, 2, , 3]), [4, c.default.GetOrderEvaluation({
              orderId: this.dataView.orderId + "",
              realWxaproductAppid: e
            })];
          case 1:
            if (0 !== (r = n.sent()).errcode) throw new Error;
            return (t = l.default.getOrderCommentEntranceInfo(r)).orderBtn && (this.dataView.allowOperateBtns.comment = 1), this.dataView.productList.forEach((function(e) {
              var r = e.productId + "_" + e.skuId;
              t.productBtn[r] && (e.commentBtn = t.productBtn[r])
            })), this.dataView.commentEntranceInfo = t, [3, 3];
          case 2:
            return o = n.sent(), console.error("_getCommentInfo", o), p.reporter.addReport({
              event_name: "GetOrderEvaluationError",
              key: "errcode",
              detail: {
                resp: r
              }
            }), p.reporter.send(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  }, i.prototype.processExpressInfo = function(e) {
    var r, i;
    return o(this, void 0, void 0, (function() {
      var o, a, d, u, l, c, p, I, T, y, v, m, h;
      return n(this, (function(n) {
        switch (n.label) {
          case 0:
            if (o = new f.default, a = e.hasExpressInfo, d = e.orderInfo.deliveryInfo.deliverType || 1, e.shippingMethod === s.default.ShippingMethodSameCity && (a = !0), u = "", (null === (i = null === (r = e.orderInfo.deliveryInfo) || void 0 === r ? void 0 : r.addressInfo) || void 0 === i ? void 0 : i.telNumber) && (u = e.orderInfo.deliveryInfo.addressInfo.telNumber.substring(7, 11)), !a) return [3, 8];
            if (e.isLoadingExpressInfo = !0, o.resetExpressInfoData(), o.convertProductMap(e.productList), !(3 !== d || e.multiPkgStatus > 0)) return [3, 8];
            l = e.orderInfo.deliveryInfo, c = l.deliveryProductInfo || [], n.label = 1;
          case 1:
            n.trys.push([1, 7, , 8]), p = [], I = 0, n.label = 2;
          case 2:
            return I < c.length ? (T = c[I]).waybillId && T.deliveryId ? [4, this.getExpressInfo(T, u)] : [3, 4] : [3, 6];
          case 3:
            return (y = n.sent()) ? p.push(o.processExpressOrder(T, y)) : p.push(t(t({}, o.processExpressOrder(T, {
              errCode: 0,
              errMsg: "",
              deliveryId: T.deliveryId || "",
              deliveryName: "",
              updateTime: 0,
              waybillId: T.waybillId || "",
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
            p.push(t(t({}, o.processExpressOrder(T, {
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
            return I++, [3, 2];
          case 6:
            return v = o.getProductListToDeliver(), console.log("expressOrders: ", p), o.productListToDeliver = v, m = o.getExpressInfoView(p, c), e.expressInfoSummary = m, e.expressInfoList = p, console.log("expressinfo summary", e), [3, 8];
          case 7:
            return h = n.sent(), console.error("获取物流单信息异常", h), [3, 8];
          case 8:
            return [2]
        }
      }))
    }))
  }, i.prototype.getExpressInfo = function(e, r) {
    return o(this, void 0, void 0, (function() {
      var o, i, a, s, d, u;
      return n(this, (function(n) {
        switch (n.label) {
          case 0:
            o = e.waybillToken, n.label = 1;
          case 1:
            return n.trys.push([1, 6, , 7]), i = void 0, o ? [4, c.default.getExpressInfoByWaybillToken({
              token: [o]
            })] : [3, 3];
          case 2:
            return 0 === (i = n.sent()).errcode ? (a = i.list[0] || {}, s = a.pathInfo, d = void 0 === s ? {} : s, u = a.updateTime, [2, t(t({}, a), {
              orderStatus: a.status,
              traces: [t(t({}, d), {
                remark: d.msg,
                acceptTime: Number(u) > 0 ? y(u) : "",
                acceptAddress: d.msg
              })]
            })]) : [3, 5];
          case 3:
            return [4, c.default.getExpressInfo({
              waybillId: e.waybillId,
              deliveryId: e.deliveryId,
              code: r
            })];
          case 4:
            if ((i = n.sent()).expressData && 0 === i.expressData.errCode) return [2, i.expressData];
            n.label = 5;
          case 5:
            return console.log("getExpressInfo resp: ", i), [2, !1];
          case 6:
            return n.sent(), p.reporter.addReport({
              event_name: "getExpressInfoError",
              key: "catchError",
              detail: {
                data: e
              }
            }), p.reporter.send(), [2, !1];
          case 7:
            return [2]
        }
      }))
    }))
  }, i
}(i.default);
exports.default = m;