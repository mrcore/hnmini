var e = function(e, t, o, n) {
    return new(o || (o = Promise))((function(r, a) {
      function i(e) {
        try {
          c(n.next(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        try {
          c(n.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function c(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(i, s)
      }
      c((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var o, n, r, a, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function s(a) {
      return function(s) {
        return function(a) {
          if (o) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (o = 1, n && (r = 2 & a[0] ? n.return : a[0] ? n.throw || ((r = n.return) && r.call(n), 0) : n.next) && !(r = r.call(n, a[1])).done) return r;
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
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], n = 0
          } finally {
            o = r = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../libs/cgi"),
  n = require("../../viewModels/coupon/couponBaseVM"),
  r = require("../../viewModels/coupon/config"),
  a = require("../../behaviors/commonBehavior"),
  i = require("../../libs/eventCenter"),
  s = require("../../libs/reporter"),
  c = require("../../libs/logger/index"),
  u = require("../../libs/appWx"),
  p = require("../../libs/actionReport/commonReport"),
  d = require("../../libs/util"),
  l = require("../../libs/request/productMinorRequest/cgi"),
  h = new n.default,
  g = !1,
  f = "https://res.wx.qq.com/op_res/BNEVJnEgQ2wLpvAY5VTmjVh5sHeNZaLK63uqs8Dt9xfKw51-xw1ZsAoYSlBP2E4T";
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [a.default],
  data: {
    productList: [],
    isLoadingTop: !1,
    couponTpl: {},
    personPageStatus: {
      canShare: !1,
      isFromGruop: !0
    },
    couponId: "0",
    shopInfo: {
      headImg: "",
      name: ""
    },
    jumpPath: "/pages/index/index",
    _pageName: "bindgroup",
    activityId: "",
    openGId: "",
    CouponActionType: r.CouponActionType,
    actionType: r.CouponActionType.RECEIVE,
    isBindGroup: !1,
    hasAuth: !1,
    notes: "",
    userHeadImg: "",
    isLoading: !0,
    updatePainter: !1,
    canUseOpenData: !1,
    showAllProduct: !0
  },
  onLoad: function(o) {
    return e(this, void 0, void 0, (function() {
      var e;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return this.setCanUseOpenData(), o.couponId ? (e = String(o.couponId), c.default.log("couponId: " + e), this.setData({
              couponId: e
            }), o.action === r.CouponActionType.SHARE && this.setData({
              actionType: r.CouponActionType.SHARE
            }), [4, this.doLogin()]) : [3, 3];
          case 1:
            return t.sent(), [4, this.loadCouponDetailInfo()];
          case 2:
            t.sent(), this.getShopCenter(), t.label = 3;
          case 3:
            return [2]
        }
      }))
    }))
  },
  setCanUseOpenData: function() {
    d.compareVersion(p.default.systemInfo.libVersion, "2.14.4") >= 0 && this.setData({
      canUseOpenData: !0
    })
  },
  onTapHomeBtn: function() {
    wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  onTapProduct: function() {},
  goToUse: function() {
    wx.reLaunch({
      url: this.data.jumpPath
    })
  },
  onReachBottom: function() {
    i.default.trigger("onReachBottom")
  },
  onScrollToLower: function() {
    i.default.trigger("onReachBottom")
  },
  loadCouponDetailInfo: function() {
    return e(this, void 0, void 0, (function() {
      var e, n, a, i, c, u, p;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            wx.showLoading({
              title: "加载中"
            }), e = this.data.couponId, t.label = 1;
          case 1:
            return t.trys.push([1, 6, , 7]), wx.hideLoading(), n = {
              couponId: e
            }, this.data.actionType !== r.CouponActionType.RECEIVE ? [3, 4] : [4, this.isFromGroup()];
          case 2:
            return a = t.sent(), this.setData({
              "personPageStatus.isFromGruop": a
            }), a ? [4, this._authPrivateMessage()] : [3, 4];
          case 3:
            n = t.sent(), t.label = 4;
          case 4:
            return [4, o.default.GetTargetCouponDetail(n)];
          case 5:
            if (0 !== (i = t.sent()).errcode) {
              if (100002 === i.errcode || 109100 === i.errcode) return c = {
                tplName: "invalidCouponTpl",
                errMsg: "优惠券不存在"
              }, this.setData({
                couponTpl: c,
                "personPageStatus.pageActionType": r.CouponActionType.RECEIVE
              }), [2];
              u = i.errmsg || "加载优惠券信息失败，errcode:" + i.errcode, this._showToast(u), s.reporter.addReport({
                event_name: "getCouponDetailError",
                key: "errcode",
                detail: {
                  couponId: e,
                  resp: i
                }
              }), s.reporter.send()
            } else this._processCouponData(i);
            return [3, 7];
          case 6:
            return p = t.sent(), console.log(p), wx.hideLoading(), this._showToast("加载优惠券信息失败"), s.reporter.addReport({
              event_name: "getCouponDetailError",
              key: "catchError",
              detail: {
                couponId: e,
                errcode: p
              }
            }), s.reporter.send(), [3, 7];
          case 7:
            return [2]
        }
      }))
    }))
  },
  _processCouponData: function(e) {
    var t = h.getCouponDetailTemplate(e),
      o = h.getJumpPath(e.coupon),
      n = h.getNotes(e.coupon),
      r = e.userHeadImg,
      a = "shop" === t.couponInfo.useScope;
    if (this.setData({
        couponTpl: t,
        jumpPath: o,
        notes: n,
        userHeadImg: r,
        "personPageStatus.pageActionType": this.data.actionType,
        updatePainter: !0,
        showAllProduct: a
      }), this.data.activityId = e.activityId, !e.canShare) return this.setData({
      hasAuth: !1,
      isLoading: !1
    }), void wx.hideShareMenu({
      menus: ["shareAppMessage", "shareTimeline"]
    });
    this.setData({
      "personPageStatus.canShare": !0,
      hasAuth: !0,
      isLoading: !1
    }), this.setPrivateMsgCoupon()
  },
  _getDiscountProductIds: function(e) {
    try {
      return e.couponInfo.discountInfo.discountCondition.productIds
    } catch (e) {
      return console.log("getDiscountProductIds error", e), []
    }
  },
  getShopCenter: function() {
    return e(this, void 0, void 0, (function() {
      var e, o;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), [4, l.GetShopCenter()];
          case 1:
            return 0 !== (e = t.sent()).errcode ? (wx.showToast({
              title: e.errmsg || "获取店铺信息失败，errcode:" + e.errcode,
              icon: "none",
              duration: 2e3
            }), s.reporter.addReport({
              event_name: "getShopCenterError",
              key: "errcode",
              detail: {
                resp: e
              }
            }), s.reporter.send()) : (this.setData({
              "shopInfo.headImg": e.headImg,
              "shopInfo.name": e.name
            }), console.log(this.data.shopInfo)), [3, 3];
          case 2:
            return o = t.sent(), s.reporter.addReport({
              event_name: "getShopCenterError",
              key: "catchError",
              detail: {
                error: o
              }
            }), s.reporter.send(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  receiveCoupon: function() {
    return e(this, void 0, void 0, (function() {
      var e, n, r, a, i, c;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            if (console.log("### ", g, this.data.isBindGroup, this.data.actionType), g) return [2];
            wx.showLoading({
              title: "领取中"
            }), g = !0, e = this.data.couponId, t.label = 1;
          case 1:
            return t.trys.push([1, 4, , 5]), console.log("###2 ", g, this.data.isBindGroup, this.data.actionType), wx.hideLoading(), g = !1, n = {}, console.log("###3 ", g), r = wx.getStorageSync("shareTicket"), console.log("--------------shareTicket--- ", r), [4, this._authPrivateMessage()];
          case 2:
            return a = t.sent(), [4, o.default.ReceiveTargetCoupon(a)];
          case 3:
            return n = t.sent(), console.log("*******ReceiveTargetCoupon************** ", n), 0 !== n.errcode ? (i = n.errmsg || "领取优惠券失败，errcode:" + n.errcode, this._showToast(i), s.reporter.addReport({
              event_name: "receiveCouponError",
              key: "errcode",
              detail: {
                resp: n,
                couponId: e
              }
            }), s.reporter.send()) : (this.updateBtnStatus(), wx.showToast({
              title: "领取成功",
              icon: "success",
              duration: 1e3
            })), [3, 5];
          case 4:
            return c = t.sent(), wx.hideLoading(), g = !1, this._showToast("领取优惠券失败，请稍后重试"), s.reporter.addReport({
              event_name: "receiveCouponError",
              key: "catchError",
              detail: {
                couponId: e,
                errcode: c
              }
            }), s.reporter.send(), [3, 5];
          case 5:
            return [2]
        }
      }))
    }))
  },
  _showToast: function(e, t) {
    wx.showToast({
      title: e,
      icon: t || "none",
      duration: 2e3
    })
  },
  updateBtnStatus: function() {
    h.updateCanReive(this.data.couponTpl.couponInfo) && this.setData({
      "couponTpl.couponInfo.canReceive": !1,
      "couponTpl.couponInfo.checkCoupon.canReceive": !1
    })
  },
  onShareAppMessage: function() {
    return {
      path: "plugin-private://wx34345ae5855f892d/pages/bindgroup/bindgroup?couponId=" + this.data.couponId,
      title: "邀请你领取群粉丝专属优惠券",
      imageUrl: f
    }
  },
  setPrivateMsgCoupon: function() {
    console.log("-----setPrivateMsgCoupon--------===========", this.data.activityId), wx.updateShareMenu({
      withShareTicket: !0,
      isPrivateMessage: !0,
      activityId: this.data.activityId
    })
  },
  _authPrivateMessage: function() {
    var o = wx.getStorageSync("shareTicket"),
      n = this;
    return console.log("==========_authPrivateMessage========== ", o), new Promise((function(r, a) {
      u.default.getAppWx().authPrivateMessage({
        shareTicket: o,
        success: function(o) {
          return e(this, void 0, void 0, (function() {
            var e;
            return t(this, (function(t) {
              return console.log("********************* ", o), o.encryptedData && (e = {
                couponId: n.data.couponId,
                encryptedData: {
                  data: o.encryptedData,
                  iv: o.iv
                }
              }, r(e)), [2]
            }))
          }))
        },
        fail: function(e) {
          console.log("!!!!!!!!!!!!authPrivateMessage fail", e), a(e)
        }
      })
    }))
  },
  isFromGroup: function() {
    var n = this;
    return new Promise((function(r, a) {
      var i = n,
        s = wx.getStorageSync("shareTicket");
      wx.getShareInfo({
        shareTicket: s,
        success: function(n) {
          return e(this, void 0, void 0, (function() {
            var e, a, s, c, u, p;
            return t(this, (function(t) {
              switch (t.label) {
                case 0:
                  return console.log("!!!!!!!!!!!!!!!!!!!!获取群信息 success", n), e = n.encryptedData, a = n.iv, s = {
                    encryptedData: e,
                    iv: a
                  }, [4, o.default.DecryptData(s)];
                case 1:
                  return c = t.sent(), u = c.data.indexOf("openGId") > -1, console.log("!!!!!!!!111qqwwwww!!!!!!!!!!!!获取群信息解密cccccccc success", c, u), u && c.data && (p = c.data.match(/"openGId":"(\S*)",/)[1], console.log("^^^^^^ ", p), i.setData({
                    openGId: p
                  })), console.log("!!!!!!!!!!!!!!!!!!!!获取群信息解密cccccccc success", c, u), r(u), [2]
              }
            }))
          }))
        },
        fail: function(e) {
          console.log("获取群信息 fail", e);
          a(!1)
        }
      })
    }))
  },
  doLogin: function() {
    return new Promise((function(e, t) {
      u.default.getAppWx().login({
        success: function(t) {
          t.code && (console.log("==========login success========== ", t), e(t))
        },
        fail: function(e) {
          console.error("==========login fail========== ", e), t(e)
        }
      })
    }))
  },
  getCoverImg: function(e) {
    console.log("!!!!!!!!!!!!!getcoverimg ", e);
    var t = e.detail.path;
    f = t
  }
});