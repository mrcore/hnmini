var o = function(o, e, n, t) {
    return new(n || (n = Promise))((function(r, i) {
      function a(o) {
        try {
          c(t.next(o))
        } catch (o) {
          i(o)
        }
      }

      function s(o) {
        try {
          c(t.throw(o))
        } catch (o) {
          i(o)
        }
      }

      function c(o) {
        var e;
        o.done ? r(o.value) : (e = o.value, e instanceof n ? e : new n((function(o) {
          o(e)
        }))).then(a, s)
      }
      c((t = t.apply(o, e || [])).next())
    }))
  },
  e = function(o, e) {
    var n, t, r, i, a = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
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
          if (n) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (n = 1, t && (r = 2 & i[0] ? t.return : i[0] ? t.throw || ((r = t.return) && r.call(t), 0) : t.next) && !(r = r.call(t, i[1])).done) return r;
            switch (t = 0, r && (i = [2 & i[0], r.value]), i[0]) {
              case 0:
              case 1:
                r = i;
                break;
              case 4:
                return a.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                a.label++, t = i[1], i = [0];
                continue;
              case 7:
                i = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(r = a.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  a = 0;
                  continue
                }
                if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                  a.label = i[1];
                  break
                }
                if (6 === i[0] && a.label < r[1]) {
                  a.label = r[1], r = i;
                  break
                }
                if (r && a.label < r[2]) {
                  a.label = r[2], a.ops.push(i);
                  break
                }
                r[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            i = e.call(o, a)
          } catch (o) {
            i = [6, o], t = 0
          } finally {
            n = r = 0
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
var n = require("../../libs/cgi"),
  t = require("../../behaviors/commonBehavior");
Component({
  options: {
    styleIsolation: "apply-shared"
  },
  behaviors: [t.default],
  data: {
    dialogOpen: !1,
    orderCouponcodeInfo: {},
    timer: null,
    loading: !1,
    showHomeIcon: !1
  },
  lifetimes: {
    attached: function() {},
    detached: function() {
      clearTimeout(this.data.timer)
    }
  },
  methods: {
    onLoad: function(n) {
      return o(this, void 0, void 0, (function() {
        var t, r, i, a, s, c, d, u, l, f = this;
        return e(this, (function(h) {
          switch (h.label) {
            case 0:
              return t = n.from, r = n.orderId, i = n.nonce, a = n.associate, s = n.ciphertext, c = n.openid, d = n.shippingMethod, u = this.getOpenerEventChannel(), l = getCurrentPages(), "wxguarantee" === t && r ? [4, this.loadOrderInfo(r)] : [3, 2];
            case 1:
              return h.sent(), this.startLongPoll(n), [3, 5];
            case 2:
              return i && a && s ? [4, this.loadOrderInfoFromCardBag(i, a, s, c)] : [3, 4];
            case 3:
              return h.sent()[0] && this.startLongPoll({
                orderId: this.data.orderId
              }), [3, 5];
            case 4:
              u.on && u.on("init", (function(t) {
                return o(f, void 0, void 0, (function() {
                  var o, r, i = this;
                  return e(this, (function(e) {
                    return console.log("initData", t), o = t.orderCouponcodeInfo, r = void 0 === o ? {} : o, this.setData({
                      orderCouponcodeInfo: r
                    }, (function() {
                      i.startLongPoll(n)
                    })), [2]
                  }))
                }))
              })), h.label = 5;
            case 5:
              return wx.onUserCaptureScreen((function() {
                f.setData({
                  dialogOpen: !0
                })
              })), this.setData({
                shippingMethod: d
              }), 1 === l.length && this.setData({
                showHomeIcon: !0
              }), [2]
          }
        }))
      }))
    },
    onShow: function() {
      wx.getScreenBrightness({
        success: function(o) {
          console.log("getScreenBrightness: ", o.value), o.value < .5 && wx.setScreenBrightness({
            value: .5,
            success: function() {
              console.log("set ScreenBrightness succ")
            },
            fail: function(o) {
              console.log("set ScreenBrightness fail: ", o)
            }
          })
        }
      })
    },
    onTapHomeBtn: function() {
      wx.reLaunch({
        url: "/pages/index/index"
      })
    },
    loadOrderInfo: function(t) {
      return o(this, void 0, void 0, (function() {
        var o, r, i, a, s, c, d;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, n.default.getOrder({
                orderKey: {
                  orderId: t.toString()
                }
              })];
            case 1:
              return o = e.sent(), r = o.order, i = void 0 === r ? {} : r, 0 === o.errcode && (a = i.orderInfo, s = void 0 === a ? {} : a, console.log("orderInfo: ", s), c = s.orderCouponcodeInfo, d = void 0 === c ? {} : c, this.setData({
                orderCouponcodeInfo: d
              })), [2]
          }
        }))
      }))
    },
    loadOrderInfoFromCardBag: function(t, r, i, a) {
      return o(this, void 0, void 0, (function() {
        var o, s, c, d, u, l, f, h, p, v, g, I, w, C;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              o = wx.getAccountInfoSync().miniProgram, s = void 0 === o ? {} : o, console.log("从卡包来的: ", s), e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), [4, n.default.decryptCouponCode({
                nonce: t,
                associate: r,
                ciphertext: i,
                appid: s.appId,
                openid: a
              })];
            case 2:
              return c = e.sent(), d = c.order, u = void 0 === d ? {} : d, l = c.errcode, console.log("decryptCouponCode errcode: ", l), 0 === l ? (h = (f = u).orderInfo, p = void 0 === h ? {} : h, v = f.orderKey, g = void 0 === v ? {} : v, console.log("orderInfo: ", p, g), I = p.orderCouponcodeInfo, w = void 0 === I ? {} : I, this.setData({
                orderCouponcodeInfo: w,
                orderId: g.orderId
              }), [2, [!0, 0]]) : [2, [!1, l]];
            case 3:
              return C = e.sent(), console.log("decryptCouponCode catch err: ", C), [2, [!1, 1, C.toString()]];
            case 4:
              return [2]
          }
        }))
      }))
    },
    startLongPoll: function(t) {
      var r, i;
      return o(this, void 0, void 0, (function() {
        var o, a, s, c, d, u, l = this;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return this.data.loading || "2" === this.data.shippingMethod ? [2] : (this.data.loading = !0, o = this.data.orderCouponcodeInfo, a = void 0 === o ? {} : o, [4, n.default.getOfflineCouponCodeInfo({
                couponcodeId: null !== (i = null === (r = a.couponcodeId) || void 0 === r ? void 0 : r.toString().split(" ").join("")) && void 0 !== i ? i : "",
                orderId: t.orderId
              })]);
            case 1:
              return s = e.sent(), c = s.errcode, d = s.couponcodeInfo, u = void 0 === d ? {} : d, 0 === c && 3 === u.status && this.data.orderCouponcodeInfo.status < 3 && (wx.showToast({
                title: "核销成功",
                icon: "success"
              }), wx.navigateBack()), this.data.loading = !1, this.data.timer = setTimeout((function() {
                l.startLongPoll({
                  orderId: t.orderId
                })
              }), 2e3), [2]
          }
        }))
      }))
    },
    onCopy: function() {
      var o, e, n;
      wx.setClipboardData({
        data: null !== (n = null === (e = null === (o = this.data.orderCouponcodeInfo) || void 0 === o ? void 0 : o.couponcodeId) || void 0 === e ? void 0 : e.toString().split(" ").join("")) && void 0 !== n ? n : "",
        success: function(o) {
          console.log("setClipboardData: ", o), wx.showToast({
            title: "已复制",
            icon: "none"
          })
        }
      })
    },
    hideDialog: function() {
      this.setData({
        dialogOpen: !1
      })
    },
    closeQrCode: function() {
      wx.navigateBack()
    }
  }
});