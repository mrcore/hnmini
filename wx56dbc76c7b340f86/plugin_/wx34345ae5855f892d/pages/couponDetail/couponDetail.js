var e = function(e, t, o, r) {
    return new(o || (o = Promise))((function(n, a) {
      function i(e) {
        try {
          c(r.next(e))
        } catch (e) {
          a(e)
        }
      }

      function u(e) {
        try {
          c(r.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function c(e) {
        var t;
        e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(i, u)
      }
      c((r = r.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var o, r, n, a, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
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
          if (o) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (o = 1, r && (n = 2 & a[0] ? r.return : a[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, a[1])).done) return n;
            switch (r = 0, n && (a = [2 & a[0], n.value]), a[0]) {
              case 0:
              case 1:
                n = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, r = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!n || a[1] > n[0] && a[1] < n[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < n[1]) {
                  i.label = n[1], n = a;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(a);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], r = 0
          } finally {
            o = n = 0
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
var o = require("../../libs/cgi"),
  r = require("../../viewModels/coupon/couponBaseVM"),
  n = require("../../behaviors/commonBehavior"),
  a = require("../../libs/eventCenter"),
  i = require("../../libs/reporter"),
  u = require("../../libs/logger/index"),
  c = require("../../viewModels/coupon/config"),
  s = require("../../libs/actionReport/commonReport"),
  d = require("../../libs/util"),
  p = require("../../libs/request/productMinorRequest/cgi"),
  l = s.default.getLogidReporter(24477),
  h = new r.default,
  f = !1;
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [n.default],
  data: {
    productList: [],
    isLoadingTop: !1,
    couponTpl: {},
    couponId: "0",
    shopInfo: {
      headImg: "",
      name: ""
    },
    jumpPath: "/pages/index/index",
    _pageName: "couponDetail",
    ticket: "",
    nowUid: ""
  },
  onLoad: function(e) {
    if (e.couponId) {
      var t = String(e.couponId);
      u.default.log("couponId: " + t), this.setData({
        couponId: t
      }), this.loadCouponDetailInfo(), this.getShopCenter(), this.data.nowUid = d.uuid(), l({
        widgetId: "recommand_product",
        action: 3,
        pageSessionId: this.data.nowUid
      })
    }
    e.ticket && (this.data.ticket = e.ticket)
  },
  onShow: function() {},
  onTapHomeBtn: function() {
    wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  onTapProduct: function() {},
  onReachBottom: function() {
    a.default.trigger("onReachBottom")
  },
  onScrollToLower: function() {
    a.default.trigger("onReachBottom")
  },
  loadCouponDetailInfo: function() {
    return e(this, void 0, void 0, (function() {
      var e, r, n, a, u, c;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            wx.showLoading({
              title: "加载中"
            }), e = this.data.couponId, r = {
              couponId: e
            }, t.label = 1;
          case 1:
            return t.trys.push([1, 3, , 4]), wx.hideLoading(), [4, o.default.getCouponDetail(r)];
          case 2:
            if (0 !== (n = t.sent()).errcode) {
              if (100002 === n.errcode || 109100 === n.errcode) return a = {
                tplName: "invalidCouponTpl",
                errMsg: "优惠券不存在"
              }, this.setData({
                couponTpl: a
              }), [2];
              u = n.errmsg || "加载优惠券信息失败，errcode:" + n.errcode, this._showToast(u), i.reporter.addReport({
                event_name: "getCouponDetailError",
                key: "errcode",
                detail: {
                  couponId: e,
                  resp: n
                }
              }), i.reporter.send()
            } else this._processCouponData(n);
            return [3, 4];
          case 3:
            return c = t.sent(), wx.hideLoading(), this._showToast("加载优惠券信息失败"), i.reporter.addReport({
              event_name: "getCouponDetailError",
              key: "catchError",
              detail: {
                couponId: e,
                errcode: c
              }
            }), i.reporter.send(), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  _processCouponData: function(e) {
    var t = h.getCouponDetailTemplate(e),
      o = h.getJumpPath(e.coupon, this.data.ticket);
    this.setData({
      couponTpl: t,
      jumpPath: o
    })
  },
  getShopCenter: function() {
    return e(this, void 0, void 0, (function() {
      var e, o;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), [4, p.GetShopCenter()];
          case 1:
            return 0 !== (e = t.sent()).errcode ? (wx.showToast({
              title: e.errmsg || "获取店铺信息失败，errcode:" + e.errcode,
              icon: "none",
              duration: 2e3
            }), i.reporter.addReport({
              event_name: "getShopCenterError",
              key: "errcode",
              detail: {
                resp: e
              }
            }), i.reporter.send()) : (this.setData({
              "shopInfo.headImg": e.headImg,
              "shopInfo.name": e.name
            }), console.log(this.data.shopInfo)), [3, 3];
          case 2:
            return o = t.sent(), i.reporter.addReport({
              event_name: "getShopCenterError",
              key: "catchError",
              detail: {
                error: o
              }
            }), i.reporter.send(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  receiveCoupon: function() {
    return e(this, void 0, void 0, (function() {
      var e, r, n, a, u, s = this;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            if (f) return [2];
            wx.showLoading({
              title: "领取中"
            }), f = !0, e = this.data.couponId, r = {
              couponId: e
            }, this.data.ticket && (r.receiveExtinfo = {
              value: this.data.ticket,
              type: c.CouponReceiveExtType.COUPON_RECEIVE_EXT_GUIDE_TICKET
            }), t.label = 1;
          case 1:
            return t.trys.push([1, 3, , 4]), wx.hideLoading(), f = !1, [4, o.default.receiveCoupon(r)];
          case 2:
            return 0 !== (n = t.sent()).errcode ? (a = n.errmsg || "领取优惠券失败，errcode:" + n.errcode, this._showToast(a), i.reporter.addReport({
              event_name: "receiveCouponError",
              key: "errcode",
              detail: {
                resp: n,
                couponId: e
              }
            }), i.reporter.send()) : (wx.showToast({
              title: "领取成功",
              icon: "success",
              duration: 1e3
            }), setTimeout((function() {
              wx.reLaunch({
                url: s.data.jumpPath
              })
            }), 1e3)), [3, 4];
          case 3:
            return u = t.sent(), wx.hideLoading(), f = !1, this._showToast("领取优惠券失败，请稍后重试"), i.reporter.addReport({
              event_name: "receiveCouponError",
              key: "catchError",
              detail: {
                couponId: e,
                errcode: u
              }
            }), i.reporter.send(), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  goToUse: function() {
    wx.reLaunch({
      url: this.data.jumpPath
    })
  },
  _showToast: function(e, t) {
    wx.showToast({
      title: e,
      icon: t || "none",
      duration: 2e3
    })
  }
});