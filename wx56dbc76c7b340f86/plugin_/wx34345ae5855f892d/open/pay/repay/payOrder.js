var e = function() {
  return (e = Object.assign || function(e) {
    for (var t, r = 1, a = arguments.length; r < a; r++)
      for (var s in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, s) && (e[s] = t[s]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../../../libs/reporter"),
  r = require("../../../libs/logger/index"),
  a = require("../helper/genProcessId"),
  s = require("../enums/submitOrderStatus");
Component({
  options: {
    pureDataPattern: /^_/
  },
  data: {
    _processId: "",
    btnDisabled: !1,
    payParams: null,
    payResult: "",
    _jumpStatus: s.JumpStatus.INIT
  },
  observers: {},
  lifetimes: {
    created: function() {},
    attached: function() {
      console.log("attached")
    },
    detached: function() {}
  },
  properties: {
    orderId: {
      type: String
    },
    shopAppId: {
      type: String
    },
    btnStyle: {
      type: Object
    }
  },
  pageLifetimes: {
    show: function() {},
    hide: function() {},
    resize: function() {}
  },
  methods: {
    handleTapRepayOrderBtn: function() {
      var e = this;
      if (!this.data.btnDisabled) {
        var s = this.properties;
        console.log("properties", s);
        var o = s.orderId,
          i = s.shopAppId || "",
          p = a.default(i);
        o ? i ? (t.reporter.addReport({
          event_name: "openPayRepayStart",
          key: o,
          ext_key: p,
          detail: s
        }), t.reporter.send(), this.setData({
          btnDisabled: !0,
          payParams: {
            orderId: o,
            shopAppId: i,
            _processId: p
          }
        }, (function() {
          e._jumpToMiniShop(o)
        }))) : r.default.error("missing field shopAppId") : r.default.error("missing field orderId")
      }
    },
    _triggerCompleteEvent: function(a) {
      this.setData({
        btnDisabled: !1
      });
      var o = this.data._jumpStatus,
        i = o === s.JumpStatus.SUC ? "success" : "fail",
        p = {
          result: i,
          params: this.data.payParams,
          code: a && a.errcode || 0,
          msg: a && a.errmsg || "",
          detail: e({
            statusCode: [o]
          }, a)
        };
      t.reporter.addReport({
        event_name: "openPaySubmitOrderStartComplete",
        key: i,
        ext_key: this.data._processId,
        ext_key2: "" + this.data.orderId,
        ext_key3: "" + o,
        detail: p
      }), t.reporter.send(), r.default.log("component<minishop-order-pay> trigger_complete_event,", p), this.triggerEvent("complete", p)
    },
    _jumpToMiniShop: function(e) {
      var t = this.data.shopAppId,
        a = {
          realAppid: this.data.shopAppId,
          orderId: e,
          source: "openPay",
          _processId: this.data._processId
        },
        s = this;
      wx.navigateToMiniProgramDirectly({
        appId: t,
        path: "__plugin__/wx34345ae5855f892d/open/pay/payOrder/payOrder",
        extraData: a,
        success: function(e) {
          r.default.log("navigateToMiniProgram: " + t + " success", e), s._handleJumpResult(a, "success", e)
        },
        fail: function(e) {
          r.default.error("navigateToMiniProgram: " + t + " fail", e), s._handleJumpResult(a, "fail", e)
        },
        complete: function() {}
      })
    },
    _handleJumpResult: function(e, r, a) {
      var o = this,
        i = "success" === r ? s.JumpStatus.SUC : s.JumpStatus.FAIL;
      this.setData({
        _jumpStatus: i
      }, (function() {
        o._triggerCompleteEvent({
          naviToMiniShopResult: r,
          naviToMiniShopDetail: a
        })
      })), t.reporter.addReport({
        event_name: "openPayJumpToMiniProgram",
        key: this.data.shopAppId,
        ext_key: this.data._processId,
        ext_key2: r,
        detail: {
          data: e,
          jumpResp: a
        }
      }), t.reporter.send()
    }
  }
});