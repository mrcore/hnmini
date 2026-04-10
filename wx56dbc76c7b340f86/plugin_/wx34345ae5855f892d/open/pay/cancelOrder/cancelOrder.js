var e = function(e, t, r, n) {
    return new(r || (r = Promise))((function(a, o) {
      function i(e) {
        try {
          c(n.next(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        try {
          c(n.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function c(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, s)
      }
      c((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, n, a, o, i = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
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
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, n && (a = 2 & o[0] ? n.return : o[0] ? n.throw || ((a = n.return) && a.call(n), 0) : n.next) && !(a = a.call(n, o[1])).done) return a;
            switch (n = 0, a && (o = [2 & o[0], a.value]), o[0]) {
              case 0:
              case 1:
                a = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, n = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < a[1]) {
                  i.label = a[1], a = o;
                  break
                }
                if (a && i.label < a[2]) {
                  i.label = a[2], i.ops.push(o);
                  break
                }
                a[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = t.call(e, i)
          } catch (e) {
            o = [6, e], n = 0
          } finally {
            r = a = 0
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
var r = require("../../../libs/reporter"),
  n = require("../../../libs/logger/index"),
  a = require("../helper/genProcessId"),
  o = require("../../../libs/cgi"),
  i = require("../../../logic/order/cancelOrder/utils/checkCancelReason");
Component({
  options: {
    pureDataPattern: /^_/
  },
  data: {
    _processId: "",
    _locked: !1,
    btnDisabled: !1,
    params: null,
    result: "",
    action: "cancelOrder"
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
    cancelReason: {
      type: Number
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
    handleTapCancelOrderBtn: function() {
      var e = this;
      if (!this.data.btnDisabled) {
        var t = this.properties;
        console.log("properties", t);
        var o = t.orderId,
          s = t.shopAppId,
          c = t.cancelReason,
          l = a.default(s);
        o ? s ? c && i.default(c) ? (r.reporter.addReport({
          event_name: "openEventStart",
          key: this.data.action,
          ext_key: l,
          detail: t
        }), r.reporter.send(), this.setData({
          btnDisabled: !0,
          payParams: {
            orderId: o,
            shopAppId: s,
            cancelReason: c,
            _processId: l
          }
        }, (function() {
          e.cancelOrder()
        }))) : n.default.error("invalid value cancelReason") : n.default.error("missing field shopAppId") : n.default.error("missing field orderId")
      }
    },
    cancelOrder: function() {
      return e(this, void 0, void 0, (function() {
        var e, r;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (this.data._locked) return [2];
              this.setData({
                _locked: !0
              }), t.label = 1;
            case 1:
              return t.trys.push([1, 3, 4, 5]), [4, o.default.cancelOrder({
                orderId: String(this.data.orderId),
                cancelReason: String(this.data.cancelReason),
                realAppid: this.data.shopAppId
              })];
            case 2:
              return e = t.sent(), this.setData({
                _locked: !1
              }), this._triggerCompleteEvent(e), [3, 5];
            case 3:
              return r = t.sent(), this._triggerCompleteEvent({
                errmsg: r,
                errcode: -11111
              }), [3, 5];
            case 4:
              return this.setData({
                _locked: !1
              }), [7];
            case 5:
              return [2]
          }
        }))
      }))
    },
    _triggerCompleteEvent: function(e) {
      this.setData({
        btnDisabled: !1,
        _locked: !1
      });
      var t = 0 === e.errcode ? "success" : "fail",
        a = {
          result: t,
          params: this.data.params,
          code: e.errcode || 0,
          msg: e.errmsg || "",
          detail: {}
        };
      r.reporter.addReport({
        event_name: "openEventEnd",
        key: this.data.action,
        ext_key: this.data._processId,
        ext_key2: t,
        detail: a
      }), r.reporter.send(), n.default.log("component<minishop-order-cancel> trigger_complete_event,", a), this.triggerEvent("complete", a)
    }
  }
});