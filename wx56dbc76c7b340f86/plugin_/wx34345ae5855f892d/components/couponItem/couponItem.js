require("../../@babel/runtime/helpers/Arrayincludes");
var e = function(e, t, o, r) {
    return new(o || (o = Promise))((function(n, i) {
      function u(e) {
        try {
          c(r.next(e))
        } catch (e) {
          i(e)
        }
      }

      function a(e) {
        try {
          c(r.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function c(e) {
        var t;
        e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(u, a)
      }
      c((r = r.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var o, r, n, i, u = {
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
          if (o) throw new TypeError("Generator is already executing.");
          for (; u;) try {
            if (o = 1, r && (n = 2 & i[0] ? r.return : i[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, i[1])).done) return n;
            switch (r = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return u.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                u.label++, r = i[1], i = [0];
                continue;
              case 7:
                i = u.ops.pop(), u.trys.pop();
                continue;
              default:
                if (!(n = u.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  u = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  u.label = i[1];
                  break
                }
                if (6 === i[0] && u.label < n[1]) {
                  u.label = n[1], n = i;
                  break
                }
                if (n && u.label < n[2]) {
                  u.label = n[2], u.ops.push(i);
                  break
                }
                n[2] && u.ops.pop(), u.trys.pop();
                continue
            }
            i = t.call(e, u)
          } catch (e) {
            i = [6, e], r = 0
          } finally {
            o = n = 0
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
var o = require("../../libs/cgi"),
  r = require("../../libs/actionReport/commonReport"),
  n = require("../../libs/reporter"),
  i = require("../../libs/logger/index"),
  u = require("../../viewModels/coupon/config"),
  a = r.default.getLogidReporter(20716),
  c = !1,
  s = !1,
  p = 1e3,
  l = 6;
Component({
  properties: {
    simple: {
      type: Boolean,
      value: !1
    },
    info: {
      type: Object
    },
    scene: {
      type: Number,
      value: 1
    },
    productId: {
      type: Number
    },
    ticket: {
      type: String,
      value: ""
    }
  },
  data: {
    limitRequest: !1
  },
  observers: {
    info: function() {},
    ticket: function() {}
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    receiveCoupon: function() {
      return e(this, void 0, void 0, (function() {
        var e, r, n, l, d;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (s || c) return [2];
              c = !0, s = !0, setTimeout((function() {
                c = !1
              }), p), e = {
                couponId: this.data.info.couponKey.couponId
              }, 5 === this.data.info.couponInfo.promoteInfo.promoteType && this.data.ticket && (e.receiveExtinfo = {
                value: this.data.ticket,
                type: u.CouponReceiveExtType.COUPON_RECEIVE_EXT_GUIDE_TICKET
              }), i.default.log("ReceiveCoupon query:", this.data.ticket), i.default.log("** ", this.data.info.couponInfo.promoteInfo.promoteType), i.default.log("**2 ", 5 === this.data.info.couponInfo.promoteInfo.promoteType), i.default.log("ReceiveCoupon query:", e), r = this._getActionReportQuery(), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.receiveCoupon(e)];
            case 2:
              return 0 !== (n = t.sent()).errcode ? (l = n.errmsg || "领取异常，重新试试或检查网络", 109103 === n.errcode ? l = "不可再领，已达领取上限" : 109101 === n.errcode ? l = "券库存不足，无法领取" : 109100 === n.errcode ? l = "领取失败，优惠券已失效" : 109203 === n.errcode ? l = "领取太频繁，请稍后再试" : 104e3 === n.errcode && (p = 3e3, l = "失手没抢到，重新再试试"), this._showToast(l), a(r), this._reportCgiRtnErr("ReceiveCouponCgiRtnErr", n.errcode, {
                query: e
              })) : (this._updateReceiveStatus(), this._canShowToast() && this._showToast("已加入\r\n微信卡包", "success", 1e3), a(Object.assign(r, {
                result: 1,
                userCouponId: n.userCouponId
              }))), s = !1, [3, 4];
            case 3:
              return d = t.sent(), wx.hideLoading(), s = !1, this._showToast("领取异常，重新试试或检查网络"), a(r), this._reportCgiRtnErr("ReceiveCouponCatchErr", 0, d), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _reportCgiRtnErr: function(e, t, o) {
      n.reporter.addReport({
        event_name: e,
        key: "errcode",
        err_code: t,
        detail: o || {}
      }), n.reporter.send()
    },
    _updateReceiveStatus: function() {
      this.triggerEvent("update", {
        couponId: this.data.info.couponKey.couponId
      })
    },
    _showToast: function(e, t, o) {
      wx.showToast({
        title: e,
        icon: t || "none",
        duration: o || 1500
      })
    },
    _canShowToast: function() {
      return this.data.info.couponInfo.promoteInfo.promoteType !== l
    },
    _getActionReportQuery: function() {
      var e, t, o = this.data.scene;
      return 2 === this.data.scene && ((null === (e = r.default.getPath()[1]) || void 0 === e ? void 0 : e.includes("pages/home")) && (o = 2), (null === (t = r.default.getPath()[1]) || void 0 === t ? void 0 : t.includes("pages/productDetail")) && (o = 3)), {
        couponId: this.data.info.couponKey.couponId,
        result: 0,
        actionScene: o,
        productId: this.data.productId || "",
        ticket: this.data.ticket
      }
    }
  }
});