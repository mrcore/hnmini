var e = function(e, t, r, o) {
    return new(r || (r = Promise))((function(a, n) {
      function i(e) {
        try {
          c(o.next(e))
        } catch (e) {
          n(e)
        }
      }

      function l(e) {
        try {
          c(o.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function c(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, l)
      }
      c((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, o, a, n, i = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: l(0),
      throw: l(1),
      return: l(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function l(n) {
      return function(l) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, o && (a = 2 & n[0] ? o.return : n[0] ? o.throw || ((a = o.return) && a.call(o), 0) : o.next) && !(a = a.call(o, n[1])).done) return a;
            switch (o = 0, a && (n = [2 & n[0], a.value]), n[0]) {
              case 0:
              case 1:
                a = n;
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
                if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  i = 0;
                  continue
                }
                if (3 === n[0] && (!a || n[1] > a[0] && n[1] < a[3])) {
                  i.label = n[1];
                  break
                }
                if (6 === n[0] && i.label < a[1]) {
                  i.label = a[1], a = n;
                  break
                }
                if (a && i.label < a[2]) {
                  i.label = a[2], i.ops.push(n);
                  break
                }
                a[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            n = t.call(e, i)
          } catch (e) {
            n = [6, e], o = 0
          } finally {
            r = a = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, l])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.checkMpClose = exports.pageMap = void 0;
var r = require("./cgi"),
  o = require("./reporter"),
  a = function(e, t) {
    o.reporter.addReport({
      event_name: "mpClose",
      key: e,
      detail: t
    }), o.reporter.send()
  },
  n = {
    wxaProductCancelState: -1,
    closeTime: 0
  };
! function(e) {
  e.productDetail = "productDetail", e.shoppingCart = "shoppingCart", e.offlinePay = "offlinePay", e.orderList = "orderList", e.orderDetail = "orderDetail", e.refundDetail = "refundDetail"
}(exports.pageMap || (exports.pageMap = {}));
var i = {
  productDetail: !1,
  shoppingCart: !1,
  offlinePay: !1,
  orderList: !1,
  orderDetail: !1,
  refundDetail: !1
};
exports.checkMpClose = function(o, l) {
  return e(void 0, void 0, void 0, (function() {
    return t(this, (function(c) {
      return [2, new Promise((function(c) {
        return e(void 0, void 0, void 0, (function() {
          var e, u, s;
          return t(this, (function(t) {
            switch (t.label) {
              case 0:
                if (-1 !== n.wxaProductCancelState) return [3, 4];
                t.label = 1;
              case 1:
                return t.trys.push([1, 3, , 4]), [4, r.default.GetWxaProductCloseTime()];
              case 2:
                return e = t.sent(), console.log("GetWxaProductCloseTime resp", e), (null == e ? void 0 : e.hasOwnProperty("wxaProductCancelState")) && (null == e ? void 0 : e.hasOwnProperty("closeTime")) ? (n.wxaProductCancelState = e.wxaProductCancelState, n.closeTime = e.closeTime) : n.wxaProductCancelState = -2, a("GetWxaProductCloseTime_success", {
                  resp: e,
                  closeData: n
                }), [3, 4];
              case 3:
                return u = t.sent(), console.log("GetWxaProductCloseTime error", u), n.wxaProductCancelState = -2, a("GetWxaProductCloseTime_error", {
                  error: u,
                  closeData: n
                }), [3, 4];
              case 4:
                if (0 === n.wxaProductCancelState || -2 === n.wxaProductCancelState) return a("type_usually", {
                  closeData: n
                }), [2, c(!1)];
                try {
                  ! function(e) {
                    if (1 === n.wxaProductCancelState && (i = {
                        productDetail: !0,
                        shoppingCart: !0,
                        offlinePay: !0,
                        orderList: !1,
                        orderDetail: !1,
                        refundDetail: !1
                      }), 2 === n.wxaProductCancelState) {
                      i = {
                        productDetail: !0,
                        shoppingCart: !0,
                        offlinePay: !0,
                        orderList: !0,
                        orderDetail: !1,
                        refundDetail: !0
                      };
                      var t = Number(null == e ? void 0 : e.orderTime);
                      t && t < n.closeTime && (i.orderDetail = !0)
                    }
                  }(l), (s = i[o]) && (a("type_jump_success", {
                    pageStatusMap: i,
                    page: o,
                    value: s,
                    closeData: n
                  }), function() {
                    var e, t = getCurrentPages();
                    if (!t || !t.length || "plugin-private://wx34345ae5855f892d/pages/productViolation/productViolation" !== (null === (e = t[t.length - 1]) || void 0 === e ? void 0 : e.route)) {
                      wx.redirectTo({
                        url: "plugin-private://wx34345ae5855f892d/pages/productViolation/productViolation?type=mpClose&data=" + encodeURIComponent(JSON.stringify({})),
                        fail: function(e) {
                          console.log("redirectTo productViolation error", e)
                        }
                      })
                    }
                  }(), c(!0))
                } catch (e) {
                  a("type_jump_error", {
                    pageStatusMap: i,
                    error: e,
                    closeData: n
                  }), c(!1)
                }
                return [2]
            }
          }))
        }))
      }))]
    }))
  }))
}, exports.default = {};