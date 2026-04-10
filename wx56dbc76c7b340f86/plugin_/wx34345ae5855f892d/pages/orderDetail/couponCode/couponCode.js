var o = function(o, t, e, n) {
    return new(e || (e = Promise))((function(a, r) {
      function i(o) {
        try {
          u(n.next(o))
        } catch (o) {
          r(o)
        }
      }

      function s(o) {
        try {
          u(n.throw(o))
        } catch (o) {
          r(o)
        }
      }

      function u(o) {
        var t;
        o.done ? a(o.value) : (t = o.value, t instanceof e ? t : new e((function(o) {
          o(t)
        }))).then(i, s)
      }
      u((n = n.apply(o, t || [])).next())
    }))
  },
  t = function(o, t) {
    var e, n, a, r, i = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return r = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
      return this
    }), r;

    function s(r) {
      return function(s) {
        return function(r) {
          if (e) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (e = 1, n && (a = 2 & r[0] ? n.return : r[0] ? n.throw || ((a = n.return) && a.call(n), 0) : n.next) && !(a = a.call(n, r[1])).done) return a;
            switch (n = 0, a && (r = [2 & r[0], a.value]), r[0]) {
              case 0:
              case 1:
                a = r;
                break;
              case 4:
                return i.label++, {
                  value: r[1],
                  done: !1
                };
              case 5:
                i.label++, n = r[1], r = [0];
                continue;
              case 7:
                r = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== r[0] && 2 !== r[0])) {
                  i = 0;
                  continue
                }
                if (3 === r[0] && (!a || r[1] > a[0] && r[1] < a[3])) {
                  i.label = r[1];
                  break
                }
                if (6 === r[0] && i.label < a[1]) {
                  i.label = a[1], a = r;
                  break
                }
                if (a && i.label < a[2]) {
                  i.label = a[2], i.ops.push(r);
                  break
                }
                a[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            r = t.call(o, i)
          } catch (o) {
            r = [6, o], n = 0
          } finally {
            e = a = 0
          }
          if (5 & r[0]) throw r[1];
          return {
            value: r[0] ? r[1] : void 0,
            done: !0
          }
        }([r, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../libs/cgi"),
  n = require("../../../behaviors/commonBehavior"),
  a = require("../../../enums/CouponCodeStatusEnum");
Component({
  options: {
    styleIsolation: "apply-shared"
  },
  behaviors: [n.default],
  properties: {
    orderCouponcodeInfo: {
      type: Object
    },
    shippingMethod: {
      type: Number
    },
    orderId: {
      type: String
    },
    orderStatus: {
      type: Number
    },
    showFullScreenImg: {
      type: Boolean,
      value: !1
    },
    isFromChannels: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    loading: !1,
    timer: null,
    showMask: !1,
    showSuccess: !1,
    hideAnimation: !1,
    CouponCodeStatus: a.default
  },
  lifetimes: {
    attached: function() {
      var o = this;
      wx.onUserCaptureScreen((function() {
        o.data.orderCouponcodeInfo.status === a.default.CouponCodeStatus_VALID && (o.setData({
          showMask: !0
        }), o.data.showFullScreenImg && o.onTapShowCouponCode())
      })), this.startLongPoll({
        orderId: this.data.orderId
      })
    },
    detached: function() {
      clearTimeout(this.data.timer)
    }
  },
  methods: {
    onTest: function() {
      this.setData({
        showMask: !0
      }), this.data.showFullScreenImg && this.onTapShowCouponCode()
    },
    onCopy: function(o) {
      var t = o.target.dataset.name.split(".").reduce((function(o, t) {
        return o[t]
      }), this.data);
      wx.setClipboardData({
        data: t,
        success: function(o) {
          console.log("setClipboardData: ", t, o), wx.showToast({
            title: "已复制",
            icon: "none"
          })
        }
      })
    },
    onCloseMask: function() {
      this.setData({
        showMask: !1
      })
    },
    onClickStoreInfo: function() {
      var o = this.data.orderCouponcodeInfo.offlineStoreInfo,
        t = (void 0 === o ? {} : o).addressInfo,
        e = void 0 === t ? {} : t,
        n = e.lng,
        a = void 0 === n ? 0 : n,
        r = e.lat,
        i = void 0 === r ? 0 : r;
      0 === a && 0 === i || wx.openLocation({
        latitude: i,
        longitude: a
      })
    },
    startLongPoll: function(n) {
      var r, i;
      return o(this, void 0, void 0, (function() {
        var o, s, u, d, l, c, h, f, p = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return this.data.loading || 2 === this.data.shippingMethod || this.data.orderCouponcodeInfo.status >= a.default.CouponCodeStatus_USED ? [2] : (this.data.loading = !0, o = this.data.orderCouponcodeInfo, s = void 0 === o ? {} : o, [4, e.default.getOfflineCouponCodeInfo({
                couponcodeId: null !== (i = null === (r = s.couponcodeId) || void 0 === r ? void 0 : r.toString().split(" ").join("")) && void 0 !== i ? i : "",
                orderId: n.orderId
              })]);
            case 1:
              return u = t.sent(), d = u.errcode, l = u.couponcodeInfo, c = void 0 === l ? {} : l, 0 === d && ((h = c.status) === a.default.CouponCodeStatus_USED && this.data.orderCouponcodeInfo.status < a.default.CouponCodeStatus_USED ? (this.data.showFullScreenImg && this.onTapShowCouponCode(), this.setData({
                showSuccess: !0
              }), f = setTimeout((function() {
                p.setData({
                  hideAnimation: !0
                }), clearTimeout(f);
                var o = setTimeout((function() {
                  p.triggerEvent("reloadOrder"), clearTimeout(o)
                }), 750)
              }), 1500)) : h !== this.data.orderCouponcodeInfo.status && this.triggerEvent("reloadOrder")), this.data.loading = !1, this.data.timer = setTimeout((function() {
                clearTimeout(p.data.timer), p.startLongPoll({
                  orderId: n.orderId
                })
              }), 2e3), [2]
          }
        }))
      }))
    },
    onTapShowCouponCode: function() {
      this.triggerEvent("toggleCodeImg")
    },
    _getCouponCodeShowInfo: function(o) {
      console.log(o)
    }
  }
});