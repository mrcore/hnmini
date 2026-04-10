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
          d(n.next(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        try {
          d(n.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function d(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, s)
      }
      d((n = n.apply(e, t || [])).next())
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
      console.log("attached"), this._setOpenId()
    },
    detached: function() {}
  },
  pageLifetimes: {
    show: function() {},
    hide: function() {},
    resize: function() {}
  },
  methods: {
    initUniqueId: function() {
      var e = (new Date).getTime() / 3e3;
      return e = parseInt(e, 10) + "", console.log("openId", this.data.openId, "uniqueId", this.data.openId + "_" + e), this.data.openId + "_" + e
    },
    genAfterSaleOrder: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, o, i, s, d, u, l, p, c, f;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (e = "genAfterSaleOrder", t = this.data, o = t.uniqueId, i = void 0 === o ? "" : o, s = t.shopAppId, d = t.afterSaleData, u = void 0 === d ? {} : d, this.data.submitLoading) return [2];
              r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), this.setData({
                submitLoading: !0
              }), a.reporter.addReport({
                event_name: "openRefundAfterSaleStart",
                key: s,
                ext_key: "genAfterSale",
                detail: u
              }), a.reporter.send(), [4, n.default.genAfterSaleOrder({
                afterSaleOrder: u,
                uniqueId: i,
                realAppid: s
              })];
            case 2:
              return l = r.sent(), this.setData({
                submitLoading: !1
              }), this._triggerCompleteEvent({
                result: 0 === l.baseResp.errcode ? "success" : "fail",
                method: e,
                orderId: null == l ? void 0 : l.orderId,
                ext_key: "genAfterSale",
                errcode: l.errcode || l.baseResp.errcode,
                errmsg: l.errmsg || l.baseResp.errmsg
              }), [3, 4];
            case 3:
              return p = r.sent(), c = p.errcode, f = p.errmsg, wx.hideLoading(), this.setData({
                submitLoading: !1
              }), this._triggerCompleteEvent({
                result: "fail",
                method: e,
                ext_key: "genAfterSale",
                ext_key2: "catchError",
                errcode: c,
                errmsg: f,
                error: p
              }), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _setOpenId: function() {
      try {
        var e = this;
        wx.operateWXData({
          apiName: "ProductMinor",
          reqData: {
            method: "GetUserCenter"
          },
          success: function(t) {
            if (t.respData) {
              var r = JSON.parse(t.respData.data);
              e.data.openId = r.user_info.openid;
              var n = e.initUniqueId();
              e.setData({
                uniqueId: n
              }), console.log("openid success", t.respData, "uniqueId", n)
            }
          },
          fail: function(e) {
            console.debug("[cube-reporter] get openid fail, res:", e)
          }
        })
      } catch (e) {
        console.error("[cube-reporter] set openid error, error:", e)
      }
    },
    _triggerCompleteEvent: function(t) {
      var r = this.data,
        n = r.btnType,
        i = void 0 === n ? 0 : n,
        s = r.shopAppId,
        d = r.afterSaleData,
        u = void 0 === d ? {} : d,
        l = r.afterSaleOrderId,
        p = void 0 === l ? "" : l,
        c = t || {},
        f = c.result,
        h = c.method,
        g = c.ext_key,
        y = void 0 === g ? "" : g,
        b = c.ext_key2,
        m = void 0 === b ? "" : b,
        v = c.errcode,
        I = c.errmsg,
        S = c.error,
        _ = {
          result: f,
          params: 2 === i ? {
            afterSaleOrderId: p,
            shopAppId: s
          } : {
            afterSaleData: u,
            shopAppId: s
          },
          code: v || 0,
          msg: I || "",
          method: h,
          detail: e({}, t)
        };
      a.reporter.addReport({
        event_name: "openRefundComplete",
        key: s,
        ext_key: y,
        ext_key2: m,
        detail: _,
        detail2: S
      }), a.reporter.send(), o.default.log("component<open-refund> trigger_complete_event,", _), this.triggerEvent("complete", _)
    }
  }
});