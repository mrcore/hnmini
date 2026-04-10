var e = function(e, t, n, o) {
    return new(n || (n = Promise))((function(r, a) {
      function i(e) {
        try {
          s(o.next(e))
        } catch (e) {
          a(e)
        }
      }

      function u(e) {
        try {
          s(o.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(i, u)
      }
      s((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, o, r, a, i = {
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
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, o && (r = 2 & a[0] ? o.return : a[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, a[1])).done) return r;
            switch (o = 0, r && (a = [2 & a[0], r.value]), a[0]) {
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
                i.label++, o = a[1], a = [0];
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
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], o = 0
          } finally {
            n = r = 0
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
var n = require("../../libs/cgi"),
  o = require("../../viewModels/coupon/couponBaseVM"),
  r = require("../../behaviors/commonBehavior"),
  a = new o.default;
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [r.default],
  data: {
    coupons: [],
    navbar: {
      title: "优惠券"
    },
    navBgColor: "var(--weui-BG-0)",
    _pageName: "userCoupon",
    showHomeIcon: !1,
    timer: null
  },
  onLoad: function() {
    return e(this, void 0, void 0, (function() {
      var e, n;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return e = !1, 1 === (n = getCurrentPages()).length && n[0] === this && (e = !0), this.setData({
              showHomeIcon: e
            }), [4, this.loadUserCouponsData()];
          case 1:
            return t.sent(), this.initExpiredTime(), this.updateCountDownTime(), [2]
        }
      }))
    }))
  },
  onShow: function() {},
  onUnload: function() {
    this.data.timer = null
  },
  onTapHomeBtn: function() {
    wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  onTapProduct: function() {},
  loadUserCouponsData: function() {
    return e(this, void 0, void 0, (function() {
      var e, o, r, i;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            wx.showLoading({
              title: "加载中"
            }), t.label = 1;
          case 1:
            return t.trys.push([1, 3, , 4]), wx.hideLoading(), [4, n.default.getUserCoupons()];
          case 2:
            return 0 !== (e = t.sent()).errcode ? (o = e.errmsg || "加载个人优惠券信息失败，errcode:" + e.errcode, this._showToast(o)) : ((r = e.coupons) && (i = a.getUserCouponInfo(e), this.setData({
              coupons: i
            })), console.log("coupons", r)), [3, 4];
          case 3:
            return t.sent(), wx.hideLoading(), this._showToast("加载个人优惠券信息失败"), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  onTapUseCoupon: function(e) {
    var t = e.target.dataset.index,
      n = this.data.coupons[t];
    wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/couponProducts/couponProducts",
      success: function(e) {
        e.eventChannel.emit("init", {
          couponData: n
        })
      }
    })
  },
  _showToast: function(e) {
    wx.showToast({
      title: e,
      icon: "none",
      duration: 2e3
    })
  },
  initExpiredTime: function() {
    var e = this.data.coupons.map((function(e) {
      var t = (new Date).getTime() / 1e3,
        n = e.useExpireTimeStamp - t;
      if (n < 86400) {
        var o = Math.floor(n / 3600) + "",
          r = Math.floor(n / 60 % 60) + "",
          a = Math.floor(n % 60) + "";
        o = 1 === o.length ? "0" + o : "" + o, r = 1 === r.length ? "0" + r : "" + r, a = 1 === a.length ? "0" + a : "" + a, e.countDownExpireTime = o + ":" + r + ":" + a + "后失效"
      } else if (n < 604800) {
        var i = Math.floor(n / 86400);
        e.countDownExpireTime = i + "天后失效"
      } else e.countDownExpireTime = "";
      return e
    }));
    this.setData({
      coupons: e
    })
  },
  updateCountDownTime: function() {
    var e = this;
    this.data.timer = setInterval((function() {
      e.initExpiredTime()
    }), 1e3)
  }
});