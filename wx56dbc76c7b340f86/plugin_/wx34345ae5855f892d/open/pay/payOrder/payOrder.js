var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, n = 1, a = arguments.length; n < a; n++)
        for (var r in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, n, a) {
    return new(n || (n = Promise))((function(r, o) {
      function i(e) {
        try {
          c(a.next(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        try {
          c(a.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function c(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(i, s)
      }
      c((a = a.apply(e, t || [])).next())
    }))
  },
  n = function(e, t) {
    var n, a, r, o, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function s(o) {
      return function(s) {
        return function(o) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, a && (r = 2 & o[0] ? a.return : o[0] ? a.throw || ((r = a.return) && r.call(a), 0) : a.next) && !(r = r.call(a, o[1])).done) return r;
            switch (a = 0, r && (o = [2 & o[0], r.value]), o[0]) {
              case 0:
              case 1:
                r = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, a = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!r || o[1] > r[0] && o[1] < r[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < r[1]) {
                  i.label = r[1], r = o;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(o);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = t.call(e, i)
          } catch (e) {
            o = [6, e], a = 0
          } finally {
            n = r = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = require("../../../libs/cgi"),
  r = require("../../../libs/reporter"),
  o = require("../../../libs/logger/index"),
  i = require("../../../libs/payment/index");
Component({
  options: {
    pureDataPattern: /^_/
  },
  data: {
    _processId: ""
  },
  observers: {},
  lifetimes: {
    created: function() {},
    attached: function() {
      console.log("attached")
    },
    detached: function() {}
  },
  pageLifetimes: {
    show: function() {},
    hide: function() {},
    resize: function() {}
  },
  methods: {
    onLoad: function() {
      var e = this,
        t = wx.getEnterOptionsSync(),
        n = t.referrerInfo.extraData;
      if (o.default.log("payOrder enter extradata", n), n && n.source && "openPay" === n.source) {
        var a = n.orderId,
          i = n._processId;
        r.reporter.addReport({
          event_name: "openPayPayOrderStart",
          key: a,
          ext_key: i,
          detail: t
        }), r.reporter.send(), this.setData({
          _processId: i,
          orderId: a
        }, (function() {
          e.payOrder(a)
        }))
      } else wx.showModal({
        title: "警告",
        content: "非法跳转来源，无法支付"
      })
    },
    payOrder: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, r;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return n.trys.push([0, 2, , 3]), [4, a.default.payOrder({
                orderId: String(e)
              })];
            case 1:
              return 0 === (t = n.sent()).errcode && t.paymentParams ? this.requestPayment(t.paymentParams) : wx.showModal({
                title: "提示",
                content: "获取支付参数失败"
              }), [3, 3];
            case 2:
              return r = n.sent(), console.error(r), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    requestPayment: function(t) {
      var n = this;
      i.default(e(e({}, t), {
        success: function(e) {
          n._handleRequetPaymentResult(t, "success", e), n._navigateBackNative()
        },
        fail: function(e) {
          n._handleRequetPaymentResult(t, "fail", e), n._handleRequetPaymentFail(e)
        },
        complete: function() {}
      }))
    },
    _handleRequetPaymentFail: function(e) {
      var t = "支付失败";
      "requestPayment:fail cancel" === e.errMsg && (t = "用户取消支付"), console.log(t), this._navigateBackNative()
    },
    _navigateBackNative: function() {
      var e = this;
      wx.navigateBackNative({
        success: function(t) {
          console.log("navigateBackNative success", t), e._handleNavigateBackNativeResult("success", t)
        },
        fail: function(t) {
          console.log("navigateBackNative fail", t), e._handleNavigateBackNativeResult("fail", t)
        }
      })
    },
    _handleNavigateBackNativeResult: function(e, t) {
      r.reporter.addReport({
        event_name: "openPayNavigateBackNative",
        key: e,
        ext_key: "" + this.data._processId,
        detail: t
      }), r.reporter.send()
    },
    _handleRequetPaymentResult: function(e, t, n) {
      r.reporter.addReport({
        event_name: "openPayRequestPayment",
        key: this.data.orderId,
        ext_key: "" + this.data._processId,
        ext_key2: t,
        detail: {
          data: e,
          resp: n
        }
      }), r.reporter.send()
    }
  }
});