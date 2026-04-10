var e = function(e, o, t, n) {
    return new(t || (t = Promise))((function(r, a) {
      function i(e) {
        try {
          s(n.next(e))
        } catch (e) {
          a(e)
        }
      }

      function u(e) {
        try {
          s(n.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        var o;
        e.done ? r(e.value) : (o = e.value, o instanceof t ? o : new t((function(e) {
          e(o)
        }))).then(i, u)
      }
      s((n = n.apply(e, o || [])).next())
    }))
  },
  o = function(e, o) {
    var t, n, r, a, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function u(a) {
      return function(u) {
        return function(a) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (t = 1, n && (r = 2 & a[0] ? n.return : a[0] ? n.throw || ((r = n.return) && r.call(n), 0) : n.next) && !(r = r.call(n, a[1])).done) return r;
            switch (n = 0, r && (a = [2 & a[0], r.value]), a[0]) {
              case 0:
              case 1:
                r = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, n = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!r || a[1] > r[0] && a[1] < r[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < r[1]) {
                  i.label = r[1], r = a;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(a);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = o.call(e, i)
          } catch (e) {
            a = [6, e], n = 0
          } finally {
            t = r = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../../libs/cgi"),
  n = require("../../viewModels/coupon/couponBaseVM"),
  r = require("../../libs/reporter"),
  a = new n.default,
  i = !1;
Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !1
    },
    couponId: {
      type: String,
      value: ""
    },
    isAutoGet: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    couponTpl: {},
    jumpPath: "/pages/index/index",
    isFuGou: !1,
    isXinRen: !1
  },
  observers: {
    couponId: function(e) {
      e && (this.data.isAutoGet || this.getCouponInfo(this.data.couponId), this.setIntoLocalStorage())
    }
  },
  attached: function() {
    return e(this, void 0, void 0, (function() {
      return o(this, (function(e) {
        switch (e.label) {
          case 0:
            return this.data.isAutoGet ? [4, this.getOptimalShopRepurchaseCoupon()] : [3, 2];
          case 1:
            e.sent(), this.setIntoLocalStorage(), e.label = 2;
          case 2:
            return [2]
        }
      }))
    }))
  },
  methods: {
    getCouponInfo: function(n) {
      return e(this, void 0, void 0, (function() {
        var e, a, i, u, s;
        return o(this, (function(o) {
          switch (o.label) {
            case 0:
              e = {
                couponId: n
              }, o.label = 1;
            case 1:
              return o.trys.push([1, 3, , 4]), wx.hideLoading(), [4, t.default.getCouponDetail(e)];
            case 2:
              if (0 !== (a = o.sent()).errcode) {
                if (100002 === a.errcode || 109100 === a.errcode) return i = {
                  tplName: "invalidCouponTpl",
                  errMsg: "优惠券不存在"
                }, this.setData({
                  couponTpl: i
                }), [2];
                u = a.errmsg || "加载优惠券信息失败，errcode:" + a.errcode, this._showToast(u), r.reporter.addReport({
                  event_name: "getCouponDetailError",
                  key: "errcode",
                  detail: {
                    couponId: n,
                    resp: a
                  }
                }), r.reporter.send()
              } else this._processCouponData(a.coupon);
              return [3, 4];
            case 3:
              return s = o.sent(), wx.hideLoading(), this._showToast("加载优惠券信息失败"), r.reporter.addReport({
                event_name: "getCouponDetailError",
                key: "catchError",
                detail: {
                  couponId: n,
                  errcode: s
                }
              }), r.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    getOptimalShopRepurchaseCoupon: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, r;
        return o(this, (function(o) {
          switch (o.label) {
            case 0:
              return [4, Promise.all([t.default.getOptimalShopRepurchaseCoupon(), t.default.GetOptimalShopNewUserCoupon()])];
            case 1:
              return e = o.sent(), n = e[0], r = e[1], 0 !== n.errcode || 0 !== r.errcode ? [2] : (console.log("yuuangconsole", n, r), n.coupon ? (this._processCouponData(n.coupon), this.setData({
                isFuGou: !0
              })) : r.coupon && (this._processCouponData(r.coupon), this.setData({
                isXinRen: !0
              })), console.log("yuuangconsole", this.data.isFuGou, this.data.isXinRen), [2])
          }
        }))
      }))
    },
    _processCouponData: function(e) {
      if (e) {
        var o = a.getFugouCouponDetailTemplate(e),
          t = a.getJumpPath(e, "");
        this.data.couponId = e.couponKey.couponId, this.setData({
          couponTpl: o,
          jumpPath: t
        })
      }
    },
    setIntoLocalStorage: function() {
      if (this.data.couponId) {
        var e = wx.getStorageSync("SHOP_FUGOU_COUPONS") || [];
        e.push(this.data.couponId), wx.setStorageSync("SHOP_FUGOU_COUPONS", e), this.setData({
          dialogOpen: !0
        })
      }
    },
    receiveCoupon: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, a, u, s;
        return o(this, (function(o) {
          switch (o.label) {
            case 0:
              if (i) return [2];
              wx.showLoading({
                title: "领取中"
              }), i = !0, e = this.data.couponId, n = {
                couponId: e
              }, o.label = 1;
            case 1:
              return o.trys.push([1, 3, , 4]), wx.hideLoading(), i = !1, [4, t.default.receiveCoupon(n)];
            case 2:
              return 0 !== (a = o.sent()).errcode ? (u = a.errmsg || "领取优惠券失败，errcode:" + a.errcode, this._showToast(u), r.reporter.addReport({
                event_name: "receiveCouponError",
                key: "errcode",
                detail: {
                  resp: a,
                  couponId: e
                }
              }), r.reporter.send()) : (wx.showToast({
                title: "已加入微信卡包",
                icon: "success",
                duration: 1e3
              }), this.setData({
                "couponTpl.couponInfo.checkCoupon.canReceive": !1
              })), [3, 4];
            case 3:
              return s = o.sent(), wx.hideLoading(), i = !1, this._showToast("领取优惠券失败，请稍后重试"), r.reporter.addReport({
                event_name: "receiveCouponError",
                key: "catchError",
                detail: {
                  couponId: e,
                  errcode: s
                }
              }), r.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _showToast: function(e, o) {
      wx.showToast({
        title: e,
        icon: o || "none",
        duration: 2e3
      })
    }
  }
});