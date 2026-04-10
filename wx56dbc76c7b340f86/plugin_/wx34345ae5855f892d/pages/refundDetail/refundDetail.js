require("../../@babel/runtime/helpers/Arrayincludes");
var e, t, a, o, r = function() {
    return (r = Object.assign || function(e) {
      for (var t, a = 1, o = arguments.length; a < o; a++)
        for (var r in t = arguments[a]) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
      return e
    }).apply(this, arguments)
  },
  n = function(e, t, a, o) {
    return new(a || (a = Promise))((function(r, n) {
      function i(e) {
        try {
          s(o.next(e))
        } catch (e) {
          n(e)
        }
      }

      function d(e) {
        try {
          s(o.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function s(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
          e(t)
        }))).then(i, d)
      }
      s((o = o.apply(e, t || [])).next())
    }))
  },
  i = function(e, t) {
    var a, o, r, n, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: d(0),
      throw: d(1),
      return: d(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function d(n) {
      return function(d) {
        return function(n) {
          if (a) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (a = 1, o && (r = 2 & n[0] ? o.return : n[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, n[1])).done) return r;
            switch (o = 0, r && (n = [2 & n[0], r.value]), n[0]) {
              case 0:
              case 1:
                r = n;
                break;
              case 4:
                return i.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                i.label++, o = n[1], n = [0];
                continue;
              case 7:
                n = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  i = 0;
                  continue
                }
                if (3 === n[0] && (!r || n[1] > r[0] && n[1] < r[3])) {
                  i.label = n[1];
                  break
                }
                if (6 === n[0] && i.label < r[1]) {
                  i.label = r[1], r = n;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(n);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            n = t.call(e, i)
          } catch (e) {
            n = [6, e], o = 0
          } finally {
            a = r = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, d])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var d = require("../../libs/cgi"),
  s = require("../../libs/format"),
  l = require("../../viewModels/refund/refundBaseVM"),
  u = require("../../viewModels/expressInfo/expressInfoVm"),
  c = require("../addRefund/refundConfig"),
  f = require("../../libs/reporter"),
  p = require("../../behaviors/commonBehavior"),
  h = require("../../libs/mpClose"),
  v = require("../../libs/actionReport/commonReport"),
  g = require("../../libs/request/base/requestPassKey"),
  I = require("../../viewModels/refund/refundProcess"),
  w = new l.default,
  m = new u.default,
  x = v.default.getLogidReporter(23925),
  b = getCurrentPages(),
  y = {
    page_path: null !== (t = null === (e = b[b.length - 1]) || void 0 === e ? void 0 : e.route) && void 0 !== t ? t : "",
    last_page: null !== (o = null === (a = b[b.length - 2]) || void 0 === a ? void 0 : a.route) && void 0 !== o ? o : "",
    tab_name: "4"
  },
  T = 0;
Component({
  options: {
    styleIsolation: "page-apply-shared",
    pureDataPattern: /^_/
  },
  behaviors: [p.default],
  data: {
    navbar: {
      title: "退款详情",
      loading: !1,
      delta: 1
    },
    showHomeIcon: !1,
    baseInfo: {},
    _productBaseInfo: {},
    status: 0,
    allowOperateBtns: {},
    detailInfo: {},
    addressText: {},
    loadingAddressInfo: !1,
    getAddressError: !1,
    loadingAfterSaleOrder: !1,
    loadingAfterSaleHistory: !1,
    countdownText: "",
    isLoading: !1,
    showPopList: !1,
    loadExpressInfoError: !1,
    expressMiniprogramAppid: "wx42d0f9d3299353f7",
    selectedReceiveStatus: 0,
    selectedRefundType: 0,
    refundTypeDialog: {
      open: !1,
      title: "选择退款类型",
      list: c.RefundType
    },
    productStatusDialog: {
      open: !1,
      title: "选择货品状态",
      list: c.ReceiveStatus
    },
    actionLoad: {},
    complaintInfo: {},
    submitLoading: !1,
    _pageName: "refundDetail",
    isPersonalShop: wx.getStorageSync("isPersonalShop"),
    realAppid: "",
    isGenByPlatform: !1,
    isOfflineRefund: !1,
    refundHistory: []
  },
  methods: {
    copyAddress: function() {
      wx.setClipboardData({
        data: "收件人：" + this.data.addressText.userName + "\n联系方式：" + this.data.addressText.telNumber + "\n收货地址：" + this.data.addressText.detail
      })
    },
    onLoad: function(e) {
      var t;
      h.checkMpClose(h.pageMap.refundDetail), console.log("refund detail query", e);
      var a = e.realAppid || "",
        o = getCurrentPages(),
        r = !1,
        n = !(o && 1 !== o.length);
      n && !a && (r = !0);
      var i = e.backDelta ? e.backDelta : 1;
      this.setData({
        "baseInfo.afterSaleOrderId": null === (t = e.orderId) || void 0 === t ? void 0 : t.toString(),
        "navbar.delta": n && a ? 0 : i,
        actionLoad: {
          orderId: e.orderId + ""
        },
        showHomeIcon: r,
        realAppid: a
      })
    },
    onShow: function() {
      Promise.all([this.loadAfterSaleOrder(), this.getAfterSaleHistory()]), setTimeout((function() {
        x(r(r({}, y), {
          event_id: "8"
        }))
      }), 1e3)
    },
    onHide: function() {
      T && (clearTimeout(T), T = 0)
    },
    onUnload: function() {
      T && (clearTimeout(T), T = 0)
    },
    onTapHomeBtn: function() {
      wx.reLaunch({
        url: "/pages/index/index"
      })
    },
    onTapOpComplaint: function(e) {
      var t = this,
        a = e.currentTarget.dataset.type;
      "补充留言" === a || "发表留言" === a ? wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/arbitration/addAppeal/addAppeal?type=material&complaintOrderId=" + this.data.complaintInfo.complaintOrderId + "&realAppid=" + this.data.realAppid
      }) : "补充凭证" === a ? wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/arbitration/addAppeal/addAppeal?type=proof&complaintOrderId=" + this.data.complaintInfo.complaintOrderId + "&realAppid=" + this.data.realAppid
      }) : "取消介入" === a ? this.cancelCompliant() : "凭证有误" === a ? this.genComplaint() : "确认无误" === a ? wx.showModal({
        title: "确认退款凭证",
        content: "请确认您已收到退款，且商家上传的退款凭证与您收到的实际退款情况相符。点击“确认”即视为您对商家的售后处理没有异议、本次售后已完成。",
        success: function(e) {
          e.confirm ? t.confirmCertificates() : e.cancel && console.log("用户点击取消")
        }
      }) : "填写物流单号" === a && this.onTapEditExpressInfo()
    },
    confirmCertificates: function() {
      var e;
      return n(this, void 0, void 0, (function() {
        var t, a, o = this;
        return i(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.submitLoading) return [2];
              r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), this.setData({
                submitLoading: !0
              }), wx.showLoading({
                title: "操作中"
              }), t = {
                orderId: null === (e = this.data.baseInfo.afterSaleOrderId) || void 0 === e ? void 0 : e.toString(),
                realWxaproductAppid: this.data.realAppid
              }, console.log("genComplaint", t), [4, d.default.confirmCertificates(t)];
            case 2:
              return a = r.sent(), wx.hideLoading(), a && wx.showToast({
                title: "提交成功",
                icon: "none",
                duration: 1e3,
                success: function() {
                  o.loadAfterSaleOrder()
                }
              }), this.setData({
                submitLoading: !1
              }), [3, 4];
            case 3:
              return r.sent(), wx.hideLoading(), this.setData({
                submitLoading: !1
              }), wx.showToast({
                title: "提交失败,请稍后重试",
                icon: "none",
                duration: 2e3
              }), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    genComplaint: function() {
      var e, t, a;
      return n(this, void 0, void 0, (function() {
        var o, r, n, s = this;
        return i(this, (function(i) {
          switch (i.label) {
            case 0:
              if (this.data.submitLoading) return [2];
              i.label = 1;
            case 1:
              return i.trys.push([1, 3, , 4]), this.setData({
                submitLoading: !0
              }), wx.showLoading({
                title: "操作中"
              }), o = {
                type: 4,
                orderId: null === (e = this.data.baseInfo.originOrderId) || void 0 === e ? void 0 : e.toString(),
                afterSaleOrderId: null === (t = this.data.baseInfo.afterSaleOrderId) || void 0 === t ? void 0 : t.toString(),
                afterSaleOrder: {
                  originalOrderId: null === (a = this.data.baseInfo.originOrderId) || void 0 === a ? void 0 : a.toString(),
                  productInfo: {
                    afterSaleProductInfos: this.data._productBaseInfo
                  },
                  details: this.data.detailInfo.details,
                  refundInfo: this.data.detailInfo.refundInfo,
                  reason: this.data.detailInfo.reason,
                  type: this.data.detailInfo.type
                },
                customerMaterial: {
                  content: "凭证有误"
                },
                realWxaproductAppid: this.data.realAppid
              }, console.log("genComplaint", o), [4, d.default.addComplaint(o)];
            case 2:
              return r = i.sent(), wx.hideLoading(), 0 !== r.baseResp.errcode ? (wx.showToast({
                title: r.baseResp.errmsg || "生成投诉单失败,errcode:" + r.baseResp.errcode,
                icon: "none",
                duration: 2e3
              }), this.setData({
                submitLoading: !1
              })) : wx.showToast({
                title: "提交成功",
                icon: "none",
                duration: 1e3,
                success: function() {
                  s.loadAfterSaleOrder()
                }
              }), [3, 4];
            case 3:
              return n = i.sent(), console.error(n), wx.hideLoading(), this.setData({
                submitLoading: !1
              }), wx.showToast({
                title: "提交失败,请稍后重试",
                icon: "none",
                duration: 2e3
              }), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    cancelCompliant: function() {
      return n(this, void 0, void 0, (function() {
        var e, t, a;
        return i(this, (function(o) {
          switch (o.label) {
            case 0:
              if (this.data.isLoading) return [2];
              wx.showLoading({
                title: "提交中"
              }), this.setData({
                isLoading: !0
              }), o.label = 1;
            case 1:
              return o.trys.push([1, 4, , 5]), e = {
                complaintOrderId: this.data.complaintInfo.complaintOrderId,
                realWxaproductAppid: this.data.realAppid
              }, [4, d.default.cancelCompliant(e)];
            case 2:
              return t = o.sent(), console.log("cancelCompliant", t), wx.hideLoading(), this.setData({
                isLoading: !1
              }), [4, this.loadAfterSaleOrder()];
            case 3:
              return o.sent(), [3, 5];
            case 4:
              return a = o.sent(), wx.hideLoading(), wx.showToast({
                title: "操作失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                isLoading: !1
              }), console.error(a), [3, 5];
            case 5:
              return [2]
          }
        }))
      }))
    },
    getAfterSaleHistory: function() {
      var e, t, a, o;
      return n(this, void 0, void 0, (function() {
        var r, n, s, l, u;
        return i(this, (function(i) {
          switch (i.label) {
            case 0:
              if (this.data.loadingAfterSaleHistory) return [2];
              i.label = 1;
            case 1:
              return i.trys.push([1, 5, 6, 7]), r = {
                orderId: null === (a = null === (t = null === (e = this.data) || void 0 === e ? void 0 : e.baseInfo) || void 0 === t ? void 0 : t.afterSaleOrderId) || void 0 === a ? void 0 : a.toString()
              }, [4, d.default.getAfterSaleHistory(r)];
            case 2:
              return n = i.sent(), this.data.loadingAfterSaleHistory = !0, (null == (s = (null === (o = null == n ? void 0 : n.history) || void 0 === o ? void 0 : o.orderList) || []) ? void 0 : s.length) ? [4, I.formatRefundHistoryResp(s)] : [3, 4];
            case 3:
              l = i.sent(), this.setData({
                refundHistory: l
              }), i.label = 4;
            case 4:
              return console.log("getAfterSaleHistory", n), [3, 7];
            case 5:
              return u = i.sent(), console.error("getAfterSaleHistory", u), [3, 7];
            case 6:
              return this.data.loadingAfterSaleHistory = !1, [7];
            case 7:
              return [2]
          }
        }))
      }))
    },
    loadAfterSaleOrder: function(e) {
      var t, a, o, r, s, l, u, c;
      return void 0 === e && (e = !1), n(this, void 0, void 0, (function() {
        var n, p, h, v, I, m, x, b, T, S, A, O, D, L, R, _, C, P, B, E, H, k, q, M, N, F, W, G;
        return i(this, (function(i) {
          switch (i.label) {
            case 0:
              if (this.data.loadingAfterSaleOrder) return [2];
              i.label = 1;
            case 1:
              return i.trys.push([1, 8, , 9]), this.setData({
                loadingAfterSaleOrder: !0
              }), e || wx.showLoading({
                title: "加载中"
              }), n = {
                condition: {
                  orderId: null === (t = this.data.baseInfo.afterSaleOrderId) || void 0 === t ? void 0 : t.toString()
                },
                realWxaproductAppid: this.data.realAppid
              }, [4, d.default.getAfterSaleOrder(n)];
            case 2:
              return p = i.sent(), this.setData({
                loadingAfterSaleOrder: !1
              }), wx.hideLoading(), 0 === p.baseResp.errcode ? [3, 3] : (h = "获取数据异常", 100002 === p.baseResp.errcode && (h = "售后单不存在"), wx.showToast({
                title: h,
                icon: "none",
                duration: 2e3
              }), f.reporter.addReport({
                event_name: "getAfterSaleOrderError",
                key: "errcode",
                err_code: p.baseResp.errcode,
                detail: {
                  query: n,
                  resp: p
                }
              }), f.reporter.send(), [3, 7]);
            case 3:
              return v = p.afterSaleOrder[0], I = (1 === (null === (a = null == v ? void 0 : v.merchantUploadInfo) || void 0 === a ? void 0 : a.offlineRefundSucc) || !!(null === (r = null === (o = null == v ? void 0 : v.merchantUploadInfo) || void 0 === o ? void 0 : o.refundCertificates) || void 0 === r ? void 0 : r.length)) && [13, 14].includes(v.status), [4, w.getRefundDetailView(v)];
            case 4:
              return m = i.sent(), x = null === (s = v.productInfo) || void 0 === s ? void 0 : s.afterSaleProductInfos, b = this._checkHasOperateBtns(m.allowOperateBtns, m.complaintOrderId, v.allowComplaintType), console.log("allowOperateBtns123", JSON.stringify({
                allowOperateBtns: m.allowOperateBtns,
                showBottomBar: b
              }, void 0, 2)), T = 1 === (null === (l = null == v ? void 0 : v.details) || void 0 === l ? void 0 : l.platformGenerate), (null === (u = m.details) || void 0 === u ? void 0 : u.proveImgs) ? [4, g.getUrlPassKey(this.data.realAppid)] : [3, 6];
            case 5:
              S = i.sent(), m.details.proveImgs.forEach((function(e) {
                var t;
                (null === (t = e.url) || void 0 === t ? void 0 : t.includes("pass_key")) || (e.url += "&" + S)
              })), i.label = 6;
            case 6:
              A = !1, O = void 0, 6 !== v.status && 8 !== v.status || ((D = null === (c = v.returnInfo) || void 0 === c ? void 0 : c.addressInfo) ? O = w._getAddressText(D) : A = !0), this.setData({
                status: v.status,
                detailInfo: m,
                "baseInfo.originOrderId": v.originalOrderId,
                _productBaseInfo: x,
                showBottomBar: b,
                getAddressError: A,
                addressText: O,
                complaintInfo: {
                  complaintOrderId: m.complaintOrderId,
                  allowComplaintType: m.allowComplaintType,
                  complaintHistory: m.complaintHistory,
                  newStatus: m.newStatus
                },
                isGenByPlatform: T,
                isOfflineRefund: I
              }), 8 === v.status && this.loadExpressInfo(), !m.complaintOrderId && this.data.detailInfo.statusLeftSeconds && Number(this.data.detailInfo.statusLeftSeconds) > 0 && this._updateCountdown(1), m.complaintOrderId && this.data.detailInfo.complaintLeftSeconds && Number(this.data.detailInfo.complaintLeftSeconds) > 0 && this._updateCountdown(2), L = this.data.detailInfo, _ = (R = void 0 === L ? {} : L).originalOrderId, C = R.newStatus, P = R.productInfo, B = void 0 === P ? {} : P, E = R.createTime, H = R.refundInfo, k = void 0 === H ? {} : H, q = R.orderId, M = B.afterSaleProductInfos, N = (void 0 === M ? {} : M).orderProductInfo, W = (F = void 0 === N ? {} : N).productId + ":" + F.skuId + ":" + F.productPriceText + ":" + F.productCnt, y.order_id = _, y.aftersale_status = C.toString(), y.create_time = E, y.amount = k.amount, y.skus = W, y.service_id = q, y.service_create_time = E, i.label = 7;
            case 7:
              return [3, 9];
            case 8:
              return G = i.sent(), wx.showToast({
                title: "获取数据异常",
                icon: "none",
                duration: 2e3
              }), wx.hideLoading(), f.reporter.addReport({
                event_name: "getAfterSaleOrderError",
                key: "catchError",
                detail: {
                  error: G
                }
              }), f.reporter.send(), [3, 9];
            case 9:
              return [2]
          }
        }))
      }))
    },
    loadExpressInfo: function() {
      var e;
      return n(this, void 0, void 0, (function() {
        var t, a, o, r, n, s;
        return i(this, (function(i) {
          switch (i.label) {
            case 0:
              this.setData({
                loadExpressInfoError: !1
              }), i.label = 1;
            case 1:
              return i.trys.push([1, 3, , 4]), t = null === (e = this.data.detailInfo) || void 0 === e ? void 0 : e.returnInfo, a = t.addressInfo, o = "", a && a.telNumber && (o = a.telNumber.substring(7, 11)), [4, d.default.getExpressInfo({
                waybillId: t.waybillId,
                deliveryId: t.deliveryId,
                code: o,
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              return (r = i.sent()).expressData ? 0 === r.expressData.errCode && (n = m.getRefundExpressInfo(r.expressData), this.setData({
                expressInfo: n,
                loadExpressInfoError: !1
              })) : this.setData({
                loadExpressInfoError: !0
              }), [3, 4];
            case 3:
              return s = i.sent(), console.error(s), this.setData({
                loadExpressInfoError: !0
              }), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapEditExpressInfo: function() {
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/refundExpressInfo/refundExpressInfo?orderId=" + this.data.baseInfo.afterSaleOrderId + "&originOrderId=" + this.data.baseInfo.originOrderId + "&realAppid=" + this.data.realAppid
      })
    },
    cancelAfterSaleOrder: function() {
      return n(this, void 0, void 0, (function() {
        var e, t;
        return i(this, (function(a) {
          switch (a.label) {
            case 0:
              if (this.data.isLoading) return [2];
              a.label = 1;
            case 1:
              return a.trys.push([1, 3, , 4]), this.setData({
                isLoading: !0
              }), wx.showLoading({
                title: "操作中"
              }), [4, d.default.cancelAfterSaleOrder({
                orderId: String(this.data.baseInfo.afterSaleOrderId),
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              if (e = a.sent(), wx.hideLoading(), this.setData({
                  isLoading: !1
                }), 0 !== e.baseResp.errcode) throw wx.showToast({
                title: "撤销申请失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), new Error(e.baseResp.errmsg);
              return wx.showToast({
                title: "撤销申请成功",
                icon: "none",
                duration: 2e3
              }), this.loadAfterSaleOrder(!0), [3, 4];
            case 3:
              return t = a.sent(), console.error(t), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    deleteAfterSaleOrder: function() {
      return n(this, void 0, void 0, (function() {
        var e, t, a;
        return i(this, (function(o) {
          switch (o.label) {
            case 0:
              if (this.data.isLoading) return [2];
              o.label = 1;
            case 1:
              return o.trys.push([1, 3, , 4]), this.setData({
                isLoading: !0
              }), wx.showLoading({
                title: "操作中"
              }), e = {
                orderId: String(this.data.baseInfo.afterSaleOrderId),
                realAppid: this.data.realAppid
              }, [4, d.default.deleteAfterSaleOrder(e)];
            case 2:
              return t = o.sent(), wx.hideLoading(), this.setData({
                isLoading: !1
              }), 0 !== t.baseResp.errcode ? (wx.showToast({
                title: "删除失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), f.reporter.addReport({
                event_name: "deleteAfterSaleOrderError",
                key: "errcode",
                err_code: t.baseResp.errcode,
                detail: {
                  query: e,
                  resp: t
                }
              }), f.reporter.send()) : (wx.showToast({
                title: "删除成功",
                icon: "none",
                duration: 2e3
              }), setTimeout((function() {
                wx.navigateBack()
              }), 1e3)), [3, 4];
            case 3:
              return a = o.sent(), console.error("deleteAfterSaleOrder", a), this.setData({
                isLoading: !1
              }), wx.showToast({
                title: "删除失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), f.reporter.addReport({
                event_name: "deleteAfterSaleOrderError",
                key: "catchError",
                detail: {
                  error: a
                }
              }), f.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapBtnDelete: function() {
      var e = this;
      this.setData({
        showPopList: !this.data.showPopList
      }), wx.showModal({
        title: "删除售后单",
        content: "是否确认删除售后单，删除后无法恢复",
        confirmText: "确认删除",
        success: function(t) {
          t.confirm && e.deleteAfterSaleOrder()
        }
      })
    },
    onTapRefundHistory: function() {},
    onTapArbitrationHistory: function() {
      var e = this,
        t = null;
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/arbitration/arbitrationDetail/arbitrationDetail",
        success: function(a) {
          t = a.eventChannel;
          var o = {
            complaintHistory: e.data.complaintInfo.complaintHistory,
            refundHistory: e.data.refundHistory,
            isGenByPlatform: e.data.isGenByPlatform
          };
          t.emit("init", o)
        },
        fail: function(e) {
          console.log(e)
        }
      })
    },
    cancleComplaint: function() {},
    onTapArbitrationBtn: function() {
      var e = this;
      console.log("点击客服介入");
      var t = null;
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/arbitration/addArbitration/addArbitration",
        success: function(a) {
          t = a.eventChannel;
          var o = r(r({}, e.data.detailInfo), {
            _productBaseInfo: e.data._productBaseInfo,
            realAppid: e.data.realAppid
          });
          console.log("onTapArbitrationBtn", o, e.data.detailInfo.details), t.emit("init", o)
        },
        fail: function(t) {
          wx.showToast({
            title: "跳转失败",
            icon: "none",
            duration: 2e3
          }), f.reporter.addReport({
            event_name: "jumpToAddRefundFail",
            key: "apiFail",
            detail: {
              data: e.data.detailInfo,
              res: t
            }
          }), f.reporter.send()
        }
      })
    },
    onTapCancelBtn: function() {
      var e = this;
      wx.showModal({
        title: "",
        content: "撤销申请后，如再次申请需要重新等待商家处理",
        confirmText: "撤销申请",
        success: function(t) {
          t.confirm && e.cancelAfterSaleOrder()
        }
      })
    },
    onTapPopTarget: function() {
      this.setData({
        showPopList: !this.data.showPopList
      })
    },
    onTapInvoice: function() {
      var e, t = null === (e = this.data.baseInfo.afterSaleOrderId) || void 0 === e ? void 0 : e.toString();
      t || console.error("page refundDetail onTapInvoice not orderId"), this.onTapPopTarget(), wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/invoice/invoice?orderId=" + t
      })
    },
    onTapBtnComplaint: function() {
      console.log("投诉"), this.setData({
        showPopList: !this.data.showPopList
      })
    },
    onTapContact: function() {
      var e, t, a, o, s, l, u, c, p, h, v;
      return n(this, void 0, void 0, (function() {
        var n, g, I, w, m, b, T, S, A, O;
        return i(this, (function(i) {
          switch (i.label) {
            case 0:
              return i.trys.push([0, 2, , 3]), [4, d.default.getKFInfo({
                realWxaproductAppid: this.data.realAppid
              })];
            case 1:
              return (n = i.sent()).isKf ? (g = n.username, I = n.appid, w = n.title, m = n.subtitle, b = null === (o = null === (a = null === (t = null === (e = null == this ? void 0 : this.data) || void 0 === e ? void 0 : e.detailInfo) || void 0 === t ? void 0 : t.refundProductInfo) || void 0 === a ? void 0 : a.extInfo) || void 0 === o ? void 0 : o.title, T = "【" + (null === (l = null === (s = null == this ? void 0 : this.data) || void 0 === s ? void 0 : s.detailInfo) || void 0 === l ? void 0 : l.statusText) + "】" + (b.length <= 8 ? b : b.slice(0, 8) + "…") + "，共" + (null === (p = null === (c = null === (u = this.data) || void 0 === u ? void 0 : u.detailInfo) || void 0 === c ? void 0 : c.details) || void 0 === p ? void 0 : p.num) + "件，退款金额￥" + (null === (v = null === (h = this.data) || void 0 === h ? void 0 : h.detailInfo) || void 0 === v ? void 0 : v.amountText), S = {
                appId: I,
                sessionFrom: I,
                userName: g + "@app",
                title: w,
                subtitle: m
              }, this.data.realAppid ? wx.enterContactForPlugin(r(r({}, S), {
                privateEnterContact: !0,
                success: function(e) {
                  console.log("enterContact suc", e)
                },
                fail: function(e) {
                  console.log("enterContact fail", e)
                }
              })) : wx.enterContactForPlugin(r(r({}, S), {
                sendMessageTitle: T,
                showMessageCard: !0,
                sendMessagePath: "refundDetail?orderId=" + this.data.baseInfo.afterSaleOrderId + "&appId=" + I + "&realAppid=" + this.data.realAppid + "&minishopScene=2",
                success: function(e) {
                  console.log("enterContact suc", e);
                  var t = e.path,
                    a = e.query;
                  t && (a.productId ? (console.log("--------商详页特殊逻辑---------"), wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + a.productId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })) : a.minishopScene && 1 === parseInt(a.minishopScene, 10) ? (console.log("--------订单详情页特殊逻辑---------"), wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + a.orderId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })) : a.minishopScene && 2 === parseInt(a.minishopScene, 10) && (console.log("--------售后详情页特殊逻辑---------"), wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + a.orderId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })))
                },
                fail: function(e) {
                  f.reporter.addReport({
                    event_name: "enterContactForPluginFail",
                    key: "apiFail",
                    detail: {
                      fail: e,
                      kfData: n
                    }
                  }), f.reporter.send()
                }
              })), [3, 3]) : (wx.showToast({
                title: "该商家暂未绑定客服",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 2:
              return A = i.sent(), wx.showToast({
                title: "获取客服信息失败",
                icon: "none",
                duration: 2e3
              }), O = wx.getAccountInfoSync(), f.reporter.addReport({
                event_name: "openKfError",
                key: "catchError",
                detail: {
                  accountInfo: O,
                  error: A
                }
              }), f.reporter.send(), [3, 3];
            case 3:
              return x(r(r({}, y), {
                event_id: "7",
                button_name: "19"
              })), [2]
          }
        }))
      }))
    },
    onTapModifyBtn: function() {
      this._showAddRefundPage(!0)
    },
    onTapReApplyBtn: function() {
      var e, t = this,
        a = this._getRefundTypeSelectItem();
      if (0 !== a.length) {
        var o = null === (e = this.data.detailInfo.productInfo) || void 0 === e ? void 0 : e.status;
        o ? 20 === o ? this.setData({
          selectedRefundType: 1,
          selectedReceiveStatus: 0
        }, (function() {
          t._showAddRefundPage(!1)
        })) : this.setData({
          "refundTypeDialog.open": !0,
          "refundTypeDialog.list": a
        }) : wx.showToast({
          title: "获取订单状态失败",
          icon: "none",
          duration: 2e3
        })
      } else wx.showToast({
        title: "当前订单无法发起售后操作",
        icon: "none",
        duration: 2e3
      })
    },
    selectRefundType: function(e) {
      var t, a = 1 * e.detail.selectedValue,
        o = null === (t = this.data.detailInfo.productInfo) || void 0 === t ? void 0 : t.status;
      if (a && o) {
        var r = !1;
        o > 20 && 1 === a && (r = !0), console.log("===================================="), console.log("selectRefundType needSelectReceiveStatus", r, "refundType", a), console.log("===================================="), this.setData({
          selectedRefundType: a,
          selectedReceiveStatus: 0,
          "productStatusDialog.open": r,
          "refundTypeDialog.open": r
        }), r || this._showAddRefundPage(!1)
      }
    },
    selectProductStatus: function(e) {
      console.log("===================================="), console.log("selectProductStatus123 event.detail", e.detail), console.log("====================================");
      var t = 1 * e.detail.selectedValue;
      t && (this.setData({
        "productStatusDialog.open": !1,
        "refundTypeDialog.open": !1,
        selectedRefundType: t
      }), this._showAddRefundPage(!1))
    },
    onTapComplaintBtn: function() {},
    onTapPic: function(e) {
      wx.previewImage({
        current: e.currentTarget.dataset.url,
        urls: [e.currentTarget.dataset.url]
      })
    },
    _showAddRefundPage: function(e) {
      var t, a, o, r = {};
      r = e ? {
        isUpdate: e,
        productBaseInfo: this.data._productBaseInfo,
        orderBaseInfo: this.data.baseInfo,
        refundType: this.data.detailInfo.type,
        productDetail: this.data.detailInfo.refundProductInfo,
        details: this.data.detailInfo.details,
        refundInfo: this.data.detailInfo.refundInfo,
        reason: this.data.detailInfo.reason,
        orderStatus: null === (t = this.data.detailInfo.productInfo) || void 0 === t ? void 0 : t.status,
        realAppid: this.data.realAppid
      } : {
        isUpdate: !1,
        productBaseInfo: this.data._productBaseInfo,
        orderBaseInfo: {
          originOrderId: null === (a = this.data.baseInfo.originOrderId) || void 0 === a ? void 0 : a.toString()
        },
        receiveStatus: this.data.selectedReceiveStatus,
        refundType: this.data.selectedRefundType,
        productDetail: this.data.detailInfo.refundProductInfo,
        orderStatus: null === (o = this.data.detailInfo.productInfo) || void 0 === o ? void 0 : o.status,
        realAppid: this.data.realAppid
      }, console.log("_showAddRefundPage data", r);
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/addRefund/addRefund",
        success: function(e) {
          e.eventChannel.emit("init", r)
        }
      })
    },
    _getRefundTypeSelectItem: function() {
      var e, t = w.getOrderAllowRefundType(null === (e = this.data.detailInfo.productInfo) || void 0 === e ? void 0 : e.status);
      return c.RefundType.filter((function(e) {
        return t.indexOf(e.id) > -1
      }))
    },
    _checkHasOperateBtns: function(e, t, a) {
      var o = !1;
      for (var r in e)
        if (("cancel" === r || "delete" === r) && e[r]) {
          o = !0;
          break
        } return a && (o = !0), o
    },
    _updateCountdown: function(e) {
      T && (clearTimeout(T), T = 0);
      var t = this,
        a = Number(1 === e ? t.data.detailInfo.statusLeftSeconds : t.data.detailInfo.complaintLeftSeconds),
        o = "";
      a && (a > 0 ? (a -= 3, o = s.formatTime(a), 1 === e ? t.setData({
        "detailInfo.statusLeftSeconds": a,
        countdownText: o
      }) : t.setData({
        "detailInfo.complaintLeftSeconds": a,
        countdownText: o
      })) : (clearTimeout(T), T = 0, t.loadAfterSaleOrder(!0)), T = setTimeout((function() {
        t._updateCountdown(e)
      }), 3e3))
    }
  }
});