var e = function() {
    return (e = Object.assign || function(e) {
      for (var r, t = 1, o = arguments.length; t < o; t++)
        for (var n in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
      return e
    }).apply(this, arguments)
  },
  r = function(e, r, t, o) {
    return new(t || (t = Promise))((function(n, i) {
      function s(e) {
        try {
          d(o.next(e))
        } catch (e) {
          i(e)
        }
      }

      function a(e) {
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
        }))).then(s, a)
      }
      d((o = o.apply(e, r || [])).next())
    }))
  },
  t = function(e, r) {
    var t, o, n, i, s = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function a(i) {
      return function(a) {
        return function(i) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (t = 1, o && (n = 2 & i[0] ? o.return : i[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, i[1])).done) return n;
            switch (o = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return s.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                s.label++, o = i[1], i = [0];
                continue;
              case 7:
                i = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(n = s.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  s = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  s.label = i[1];
                  break
                }
                if (6 === i[0] && s.label < n[1]) {
                  s.label = n[1], n = i;
                  break
                }
                if (n && s.label < n[2]) {
                  s.label = n[2], s.ops.push(i);
                  break
                }
                n[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            i = r.call(e, s)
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
        }([i, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../libs/reporter"),
  n = require("../../libs/cgi"),
  i = require("../../libs/actionReport/commonReport"),
  s = require("../../viewModels/shoppingCartVM"),
  a = require("../../libs/logger/index"),
  d = require("../../libs/wxReport/index"),
  u = require("../../viewModels/coupon/couponBaseVM"),
  c = require("../../libs/wxReport/constant"),
  l = require("../../libs/wxReport/order/index"),
  p = require("../../behaviors/commonBehavior"),
  h = require("../../libs/mpClose"),
  f = require("../../libs/request/productMinorRequest/cgi"),
  g = require("../../libs/payment/index"),
  y = i.default.getLogidReporter(23711),
  v = new u.default,
  m = null,
  w = !1;
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [p.default],
  data: {
    enterMoney: "",
    shopInfo: {
      headImg: "",
      name: ""
    },
    navbar: {
      title: "",
      loading: !1,
      left: {
        text: "",
        css: "icon_back"
      },
      delta: 1
    },
    submitOrderLoading: !1,
    rightOrder: {},
    canUseCoupons: [],
    coupons: [],
    discountPrice: "",
    orderPrice: "",
    showNoteDialog: !1,
    isEnterActive: !1,
    noteButtons: [{
      type: "default",
      text: "取消"
    }, {
      type: "primary",
      text: "确定"
    }],
    customerNotes: "",
    customerNotesTemp: "",
    couponDialogOpen: !1,
    curUseCouponId: ""
  },
  onLoad: function() {
    console.log("[offlinePay]: onLoad"), h.checkMpClose(h.pageMap.offlinePay);
    var e = this;
    this.initData(), y({
      Page: 1,
      ActionType: 2,
      UserType: 0,
      Widget_id: 0,
      BizUin: "0"
    }), wx.getSystemInfo({
      success: function(r) {
        console.log("getSystemInfo", r);
        var t = r.screenHeight,
          o = void 0 === t ? 0 : t,
          n = r.safeArea,
          i = (void 0 === n ? {} : n).bottom,
          s = void 0 === i ? 0 : i;
        e.setData({
          safeBottomHeight: o - s
        })
      }
    })
  },
  initData: function() {
    return r(this, void 0, void 0, (function() {
      var e, r;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), [4, f.GetShopCenter()];
          case 1:
            return 0 !== (e = t.sent()).errcode ? (wx.showToast({
              title: e.errmsg || "获取店铺信息失败，errcode:" + e.errcode,
              icon: "none",
              duration: 2e3
            }), o.reporter.addReport({
              event_name: "getShopCenterError",
              key: "errcode",
              detail: {
                resp: e
              }
            }), o.reporter.send()) : (this.setData({
              "shopInfo.headImg": e.headImg,
              "shopInfo.name": e.name
            }), console.log(this.data.shopInfo)), [3, 3];
          case 2:
            return r = t.sent(), o.reporter.addReport({
              event_name: "getShopCenterError",
              key: "catchError",
              detail: {
                error: r
              }
            }), o.reporter.send(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onTapHomeBtn: function() {
    console.log("[整店点击home返回]"), wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  showCouponDialog: function() {
    this.data.canUseCoupons.length > 0 && (this.setData({
      couponDialogOpen: !0
    }), y({
      Page: 1,
      ActionType: 2,
      UserType: 0,
      Widget_id: 6,
      BizUin: "0"
    }))
  },
  selectCoupon: function(e) {
    var r = e.detail.value,
      t = this._getGenOrderBaseQuery(+this.data.enterMoney);
    r && "0" !== r ? (t.userCouponId = r, y({
      Page: 1,
      ActionType: 1,
      UserType: 0,
      Widget_id: 6,
      BizUin: "0"
    })) : (t.isUseCoupon = !1, y({
      Page: 1,
      ActionType: 1,
      UserType: 0,
      Widget_id: 7,
      BizUin: "0"
    })), this.genOrder(t), this.setData({
      couponDialogOpen: !1,
      userCouponId: r,
      curUseCouponId: r || ""
    })
  },
  showAddNoteDialog: function() {
    this.setData({
      showNoteDialog: !0
    })
  },
  closeNoteDialog: function() {
    this.setData({
      showNoteDialog: !1
    })
  },
  noteButtontap: function(e) {
    var r = (e.detail || {}).index,
      t = void 0 === r ? 0 : r;
    if (0 !== t) {
      if (1 === t) {
        if (console.log("customerNotes: ", this.data.customerNotesTemp), this.setData({
            customerNotes: this.data.customerNotesTemp
          }), this.data.enterMoney && Number(this.data.enterMoney) > 0) {
          var o = this._getGenOrderBaseQuery(Number(this.data.enterMoney));
          this.genOrder(o)
        }
        this.closeNoteDialog()
      }
      y({
        Page: 1,
        ActionType: 1,
        UserType: 0,
        Widget_id: 2,
        BizUin: "0"
      })
    } else this.closeNoteDialog()
  },
  noteInput: function(e) {
    this.setData({
      customerNotesTemp: e.detail.value
    })
  },
  dealEnterMoney: function(e) {
    var r = this,
      t = e.detail.enterMoney;
    if (console.log("repay_overdue dealEnterMoneyStr: ", t), w = !0, this.setData({
        enterMoney: t,
        isEnterActive: !1
      }), t && Number(t) > 0) {
      var o = this._getGenOrderBaseQuery(Number(t));
      m && clearTimeout(m), m = setTimeout((function() {
        r.genOrder(o)
      }), 500)
    }
  },
  payMoney: function() {
    var e;
    return r(this, void 0, void 0, (function() {
      var r, o, i;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return (r = this.data.enterMoney) && Number(r) > 0 ? (console.log("this.data.rightOrder: ", this.data.rightOrder, w), !(null === (e = this.data.rightOrder) || void 0 === e ? void 0 : e.orderInfo) || w ? [2] : [4, n.default.getUniqueID()]) : [3, 2];
          case 1:
            return 0 === (o = t.sent()).errcode && o.seqNo ? (i = o.seqNo, this.submitOrder(i)) : this.submitOrder(), [3, 3];
          case 2:
            wx.showToast({
              title: "请输入合理金额",
              icon: "none"
            }), t.label = 3;
          case 3:
            return y({
              Page: 1,
              ActionType: 1,
              UserType: 0,
              Widget_id: 4,
              BizUin: "0"
            }), [2]
        }
      }))
    }))
  },
  genOrder: function(e) {
    var i, d, u, c, l, p;
    return r(this, void 0, void 0, (function() {
      var r, h, f, g, y, m, O, b, I, x, _, T, D, P, C, E, N, U, M, S, R;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), wx.showLoading({
              title: "加载中"
            }), [4, n.default.genOrder(e)];
          case 1:
            if (r = t.sent(), h = [0, 1e5, 108002, 108041, 500305], console.log("genOrder resp: ", r), wx.hideLoading(), -1 === h.indexOf(r.errcode)) throw o.reporter.addReport({
              event_name: "genOrderError",
              key: "errcode",
              detail: {
                productInfos: [],
                errcode: r.errcode
              }
            }), o.reporter.send(), new Error(r.errmsg);
            return 0 === r.errcode ? (f = r.couponInfo, g = void 0 === f ? {} : f, y = r.rightOrder, m = void 0 === y ? {} : y, b = (O = g).canUseCoupons, I = void 0 === b ? [] : b, x = O.useCoupon, _ = void 0 === x ? {} : x, T = m.orderInfo, D = (void 0 === T ? {} : T).priceInfo, P = (void 0 === D ? {} : D).discountedPrice, C = void 0 === P ? 0 : P, E = v.getCanUseCoupons(I), N = E[0], U = E[1], M = (C / 100).toFixed(2), N ? (a.default.log("GetCanUseCoupons error:", N), this._showToast("获取可用优惠券列表出错")) : ((S = JSON.parse(JSON.stringify(U))).forEach((function(e) {
              e.selected = !1, _.couponInfo && _.couponInfo.userExpiredInfo && _.couponInfo.userExpiredInfo.userCouponId === e.userCouponId && (e.selected = !0)
            })), console.log("couponData: ", S, _), this.setData({
              rightOrder: r.rightOrder,
              canUseCoupons: I,
              coupons: S,
              discountPrice: M,
              orderPrice: (+(null !== (u = null === (d = null === (i = r.rightOrder.orderInfo) || void 0 === i ? void 0 : i.priceInfo) || void 0 === d ? void 0 : d.orderPrice) && void 0 !== u ? u : 0) / 100).toFixed(2),
              curUseCouponId: null !== (p = null === (l = null === (c = _.couponInfo) || void 0 === c ? void 0 : c.userExpiredInfo) || void 0 === l ? void 0 : l.userCouponId) && void 0 !== p ? p : "",
              isEnterActive: !0
            }))) : 1e5 === r.errcode ? wx.showToast({
              title: "暂无购买权限",
              icon: "none",
              duration: 2e3
            }) : 108002 === r.errcode ? wx.showToast({
              title: "商品状态异常，暂无法购买",
              icon: "none",
              duration: 2e3
            }) : 108041 === r.errcode ? wx.showToast({
              title: "最多选择" + s.MAX_SKU_NUM + "个商品",
              icon: "none",
              duration: 2e3
            }) : 500305 === r.errcode && wx.showToast({
              title: "店铺处于注销流程中，无法提供服务",
              icon: "none",
              duration: 2e3
            }), w = !1, [3, 3];
          case 2:
            return R = t.sent(), wx.hideLoading(), wx.showToast({
              title: "加载失败",
              icon: "none",
              duration: 2e3
            }), console.error(R), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  submitOrder: function(e) {
    return r(this, void 0, void 0, (function() {
      var r, o, s, d, u;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            console.log("====submitOrder uniqueId: ", e), t.label = 1;
          case 1:
            return t.trys.push([1, 3, , 4]), this.setData({
              submitOrderLoading: !0
            }), wx.showLoading({
              title: "提交中",
              mask: !0
            }), r = this._getSubmitOrderQuery(e), console.log("submitOrder query", r), [4, n.default.submitOrder(r)];
          case 2:
            return o = t.sent(), wx.hideLoading(), 0 !== o.errcode ? (this.setData({
              submitOrderLoading: !1
            }), wx.showToast({
              title: "下单失败，请检查网络或稍候重试",
              icon: "none"
            })) : (s = {
              type: 2,
              infos: [i.default.getOrderPayDetailExtraInfo() + "|3"],
              orderIds: [o.orderId]
            }, f.ReportOrderPayDetail({
              reportInfos: [s]
            }), o.isFree ? this.onPaySucc(o.orderId) : this.payOrder(o.orderId, o.rightOrder)), [3, 4];
          case 3:
            return d = t.sent(), this.setData({
              submitOrderLoading: !1
            }), wx.hideLoading(), this._showToast("生成订单失败, 请稍候重试"), a.default.error(d, "submitOrderError"), console.error(d), u = {
              data: this.data.rightOrder,
              error: d
            }, this._report("submitOrderError", "catchError", u), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  payOrder: function(o, s) {
    return r(this, void 0, void 0, (function() {
      var r, d, u, c, l = this;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), [4, n.default.payOrder({
              orderId: String(o)
            })];
          case 1:
            return 0 !== (r = t.sent()).errcode ? (a.default.log("payorder error,errcode: " + r.errcode + ",resp:", r), d = r.errmsg ? r.errmsg : "拉起收银台失败，即将跳转到订单页", this._showToast(d), this.setData({
              submitOrderLoading: !1
            }), this._reportCgiRtnErr("payOrderError", "payOrder", r.errcode, {
              orderId: o,
              resp: r
            })) : (u = i.default.getOrderPayDetailExtraInfo(), i.default.rememberContext = !0, g.default(e(e({}, r.paymentParams), {
              success: function(e) {
                console.log("pay success", e), l.onPaySucc(o);
                var r = {
                  type: 2,
                  infos: [u + "|1"],
                  orderIds: [o]
                };
                f.ReportOrderPayDetail({
                  reportInfos: [r]
                }), l._wxReporOrder({
                  order: s,
                  order_status: 11
                })
              },
              fail: function(e) {
                console.log("pay fail", e), i.default.rememberContext = !1, "requestPayment:fail cancel" === e.errMsg && l._wxReporOrder({
                  order: s,
                  order_status: 9001
                })
              },
              complete: function() {
                var e = {
                  type: 2,
                  infos: [u + "|2"],
                  orderIds: [o]
                };
                f.ReportOrderPayDetail({
                  reportInfos: [e]
                })
              }
            }))), [3, 3];
          case 2:
            return c = t.sent(), this.setData({
              submitOrderLoading: !1
            }), this._showToast("拉起收银台失败，请稍后重试"), a.default.error(c, "payOrderError"), this._report("payOrderError", "catchError", {
              orderId: o,
              errcode: c
            }), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  _report: function(e, r, t, n) {
    o.reporter.addReport({
      event_name: e,
      key: r || "",
      err_code: n || 0,
      detail: t || {}
    }), o.reporter.send()
  },
  _reportCgiRtnErr: function(e, r, t, n) {
    o.reporter.addReport({
      event_name: e,
      key: r,
      ext_key: "errcode",
      err_code: t,
      detail: n || {}
    }), o.reporter.send()
  },
  onPaySucc: function(e) {
    var r = this;
    this.setData({
      hasPay: !0,
      submitOrderLoading: !1,
      orderId: e
    }, (function() {
      console.log("pay succ"), wx.redirectTo({
        url: "plugin-private://wx34345ae5855f892d/pages/offlinePaySucc/offlinePaySucc?orderId=" + e + "&orderPrice=" + r.data.orderPrice + "&shopName=" + r.data.shopInfo.name
      })
    }))
  },
  _showToast: function(e, r) {
    void 0 === r && (r = 2e3), wx.showToast({
      title: e,
      icon: "none",
      duration: r
    })
  },
  _getGenOrderBaseQuery: function(e) {
    return {
      couponMode: 2,
      isNoProduct: !0,
      autoReceive: !0,
      productPrice: parseInt(100 * +e + "", 10)
    }
  },
  _getSubmitOrderQuery: function(e) {
    var r = this.data.rightOrder.orderInfo;
    r.customerNotes = this.data.customerNotes;
    var t = {
      order: {
        delStatus: this.data.rightOrder.delStatus,
        orderInfo: r
      },
      fromShoppingCart: !1
    };
    return e && (t.uniqueId = e), this.data.curUseCouponId && (t.userCouponId = this.data.curUseCouponId), t
  },
  _wxReporOrder: function(r) {
    var t = r.order,
      o = r.order_status;
    try {
      t.orderInfo.orderProductInfo.forEach((function(r) {
        d.default(c.default.EVENT_NAME.WXDATA_ORDER_STATUS, e(e({}, l.default.getBaseOrderInfo(t, r)), {
          order_status: o
        }))
      }))
    } catch (e) {
      console.log(e.message)
    }
  }
});