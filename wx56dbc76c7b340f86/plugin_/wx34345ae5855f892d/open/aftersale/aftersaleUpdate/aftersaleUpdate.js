var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, n = arguments.length; r < n; r++)
        for (var a in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, n) {
    return new(r || (r = Promise))((function(a, o) {
      function i(e) {
        try {
          l(n.next(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        try {
          l(n.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function l(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, s)
      }
      l((n = n.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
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
var n = require("../../../libs/cgi"),
  a = require("../../../libs/reporter"),
  o = require("../../../libs/logger/index");
Component({
  behaviors: ["wx://component-export"],
  options: {
    pureDataPattern: /^_/,
    styleIsolation: "apply-shared"
  },
  data: {
    _genAfterOrderReqLocked: !1,
    openId: "",
    uniqueId: "",
    submitLoading: !1
  },
  properties: {
    shopAppId: {
      type: String
    },
    customStyle: {
      type: String,
      default: ""
    },
    afterSaleData: {
      type: Object
    },
    afterSaleOrderId: {
      type: String
    },
    btnType: {
      type: Number
    },
    btnText: {
      type: String
    }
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
    updateAfterSaleOrder: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, o, i, s, l, u, d, p;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (e = "updateAfterSale", t = this.data, o = t.shopAppId, i = t.afterSaleData, s = void 0 === i ? {} : i, this.data.submitLoading) return [2];
              r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), this.setData({
                submitLoading: !0
              }), a.reporter.addReport({
                event_name: "openRefundAfterSaleStart",
                key: o,
                ext_key: "updateAfterSale",
                detail: s
              }), a.reporter.send(), console.log("sendData", s), [4, n.default.updateAfterSaleOrder({
                afterSaleOrder: s,
                realAppid: o
              })];
            case 2:
              return l = r.sent(), this.setData({
                submitLoading: !1
              }), this._triggerCompleteEvent({
                result: 0 === l.baseResp.errcode ? "success" : "fail",
                method: e,
                ext_key: "updateAfterSale",
                errcode: l.errcode || l.baseResp.errcode,
                errmsg: l.errmsg || l.baseResp.errmsg
              }), [3, 4];
            case 3:
              return u = r.sent(), d = u.errcode, p = u.errmsg, wx.hideLoading(), this.setData({
                submitLoading: !1
              }), this._triggerCompleteEvent({
                result: "fail",
                method: e,
                ext_key: "updateAfterSale",
                ext_key2: "catchError",
                errcode: d,
                errmsg: p,
                error: u
              }), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _triggerCompleteEvent: function(t) {
      var r = this.data,
        n = r.shopAppId,
        i = r.afterSaleData,
        s = void 0 === i ? {} : i,
        l = t || {},
        u = l.result,
        d = l.method,
        p = l.ext_key,
        c = void 0 === p ? "" : p,
        f = l.ext_key2,
        h = void 0 === f ? "" : f,
        g = l.errcode,
        y = l.errmsg,
        b = l.error,
        m = {
          result: u,
          params: {
            afterSaleData: s,
            shopAppId: n
          },
          code: g || 0,
          msg: y || "",
          method: d,
          detail: e({}, t)
        };
      a.reporter.addReport({
        event_name: "openRefundComplete",
        key: n,
        ext_key: c,
        ext_key2: h,
        detail: m,
        detail2: b
      }), a.reporter.send(), o.default.log("component<open-refund> trigger_complete_event,", m), this.triggerEvent("complete", m)
    }
  }
});