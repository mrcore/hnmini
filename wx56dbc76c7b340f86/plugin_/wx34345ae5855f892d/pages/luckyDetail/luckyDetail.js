var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, a = 1, n = arguments.length; a < n; a++)
        for (var i in e = arguments[a]) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, a, n) {
    return new(a || (a = Promise))((function(i, o) {
      function s(t) {
        try {
          u(n.next(t))
        } catch (t) {
          o(t)
        }
      }

      function r(t) {
        try {
          u(n.throw(t))
        } catch (t) {
          o(t)
        }
      }

      function u(t) {
        var e;
        t.done ? i(t.value) : (e = t.value, e instanceof a ? e : new a((function(t) {
          t(e)
        }))).then(s, r)
      }
      u((n = n.apply(t, e || [])).next())
    }))
  },
  a = function(t, e) {
    var a, n, i, o, s = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: r(0),
      throw: r(1),
      return: r(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function r(o) {
      return function(r) {
        return function(o) {
          if (a) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (a = 1, n && (i = 2 & o[0] ? n.return : o[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, o[1])).done) return i;
            switch (n = 0, i && (o = [2 & o[0], i.value]), o[0]) {
              case 0:
              case 1:
                i = o;
                break;
              case 4:
                return s.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                s.label++, n = o[1], o = [0];
                continue;
              case 7:
                o = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(i = s.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  s = 0;
                  continue
                }
                if (3 === o[0] && (!i || o[1] > i[0] && o[1] < i[3])) {
                  s.label = o[1];
                  break
                }
                if (6 === o[0] && s.label < i[1]) {
                  s.label = i[1], i = o;
                  break
                }
                if (i && s.label < i[2]) {
                  s.label = i[2], s.ops.push(o);
                  break
                }
                i[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            o = e.call(t, s)
          } catch (t) {
            o = [6, t], n = 0
          } finally {
            a = i = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, r])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n, i = require("../../libs/cgi"),
  o = require("../../libs/appWx"),
  s = require("../../libs/logger/index"),
  r = require("../../libs/actionReport/commonReport"),
  u = require("../../behaviors/commonBehavior"),
  c = r.default.getLogidReporter(22301);
! function(t) {
  t[t.MANAGER = 1] = "MANAGER", t[t.ALLOWED_USER = 2] = "ALLOWED_USER", t[t.NOT_ALLOWED_USER = 3] = "NOT_ALLOWED_USER"
}(n || (n = {}));
var l = "lucky_gift_ticket_show",
  d = "lucky_gift_ticket_lottery",
  h = "lucky_gift_ticket_use",
  p = "lucky_gift_ticket_role",
  f = !1;
Page({
  behaviors: [u.default],
  data: {
    couponId: "0",
    activityId: 0,
    isLoading: !0,
    dialog: {},
    coupon: {},
    tempCoupon: null,
    encryptedData: {
      data: "",
      iv: ""
    },
    className: "",
    name: "",
    receiveStatus: {},
    userType: n.NOT_ALLOWED_USER,
    type: 0,
    headImg: "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0",
    _pageName: "luckyDetail",
    couponIsValid: !1,
    couponIsEmpty: !1,
    context: null,
    lottery: null,
    touchend: !1,
    updatePainter: !1,
    shareImage: void 0,
    tplInfo: {},
    userAnimation: {},
    enterAnimation: {}
  },
  onLoad: function(t) {
    return e(this, void 0, void 0, (function() {
      var e, n;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            return e = t.couponId, n = t.type, s.default.log("==========onload query==========" + JSON.stringify(t)), this.checkCouponId(e), [4, this.checkType(n)];
          case 1:
            return a.sent(), this.data.couponId && this.getDetail(), this.createAnimation(), [2]
        }
      }))
    }))
  },
  getDetail: function() {
    return e(this, void 0, void 0, (function() {
      var t, e, o, r;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            return [4, this.getCouponDetailParam()];
          case 1:
            t = a.sent(), a.label = 2;
          case 2:
            return a.trys.push([2, 4, , 5]), [4, i.default.getLuckyCouponDetail(t)];
          case 3:
            return e = a.sent(), this.setData({
              isLoading: !1
            }), s.default.log("==========getLuckyCouponDetail resp ==========", JSON.stringify({
              param: t,
              resp: e
            })), 0 === e.errcode ? (o = "content_default", -1 !== [3, 4, 5].indexOf(e.coupon.status) && (o = "content_disabled"), -1 !== [4, 5].indexOf(e.receiveStatus.status) && (o = "content_default"), 1 === this.data.type && e.canShare && (this.setUserType(n.MANAGER), o = "content_share"), e.canShare ? this.setShareMenu(e.activityId) : this.hideShareMenu(), this.checkIsEmpty(e.coupon), this.checkIsValid(e.coupon), this.setData({
              name: e.name,
              headImg: e.headImg,
              coupon: e.coupon,
              receiveStatus: e.receiveStatus,
              className: o
            }), this.setShareHeadImg(e.headImg), this.showUserList(), this.report(l, 3), e && (1 !== e.receiveStatus.status || 2 !== e.coupon.status || this.data.couponIsValid || this.data.couponIsEmpty || this.userType === n.NOT_ALLOWED_USER || (this.drawLottery(), this.report(d, 3)), 2 !== e.coupon.status || 4 !== e.receiveStatus.status || this.data.couponIsValid || this.data.couponIsEmpty || (this.showEnterAnimation(), this.report(h, 3))), 0 === this.data.type && this.report(p, 3)) : (s.default.log("==========getLuckyCouponDetail error != 0 =========="), this.setData({
              isLoading: !1
            }), this.setShareHeadImg()), [3, 5];
          case 4:
            return r = a.sent(), s.default.log("==========getLuckyCouponDetail error ==========", r), this.setData({
              isLoading: !1
            }), this.setShareHeadImg(), [3, 5];
          case 5:
            return [2]
        }
      }))
    }))
  },
  setShareHeadImg: function(t) {
    void 0 === t && (t = "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0"), 3 !== this.data.userType && (s.default.log("==========setShareHeadImg ==========", t), this.setData({
      updatePainter: !0,
      tplInfo: {
        tplName: "luckyCouponTpl",
        headImg: t,
        couponInfo: {
          discountBaseType: 6
        }
      }
    }))
  },
  showUserList: function() {
    return e(this, void 0, void 0, (function() {
      var t, e, n;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            if (s.default.log("==========showUserList ==========", {
                receiveStatus: this.data.receiveStatus,
                userType: this.data.userType
              }), !this.data.couponIsEmpty && !this.data.couponIsValid && (1 === this.data.receiveStatus.status && 2 === this.data.coupon.status || 3 === this.data.userType)) return [2];
            a.label = 1;
          case 1:
            return a.trys.push([1, 3, , 4]), [4, i.default.getReceiveUserInfo({
              couponId: this.data.couponId
            })];
          case 2:
            return t = a.sent(), s.default.log("==========showUserList resp ==========", t), 0 === t.errcode && (e = t.userInfo) && e.length > 0 && (e.forEach((function(t) {
              var e = t.nickName;
              e.length > 2 ? t.nickName = e.substr(0, 1) + "****" + e.substr(-1, 1) : t.nickName = e.substr(0, 1) + "****"
            })), this.showUserAnimation(), this.setData({
              userList: e
            })), [3, 4];
          case 3:
            return n = a.sent(), s.default.log("==========showUserList error ==========", n), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  hideShareMenu: function() {
    s.default.log("==========hideShareMenu=========="), wx.hideShareMenu({
      menus: ["shareAppMessage", "shareTimeline"]
    })
  },
  setShareMenu: function(t) {
    s.default.log("==========setShareMenu==========", t), wx.updateShareMenu({
      withShareTicket: !0,
      isPrivateMessage: !0,
      activityId: t
    })
  },
  receiveConpon: function() {
    var t, n, o;
    return e(this, void 0, void 0, (function() {
      var e, r, u, c;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            if (f) return [2];
            e = {
              couponId: this.data.couponId,
              encryptedData: this.data.encryptedData
            }, s.default.log("==========receiveCoupon resp==========", JSON.stringify(e)), a.label = 1;
          case 1:
            return a.trys.push([1, 3, , 4]), [4, i.default.ReceiveTargetCoupon(e)];
          case 2:
            return r = a.sent(), s.default.log("==========receiveCoupon resp==========", r), 0 === r.errcode ? (f = !0, this.setData({
              tempCoupon: r.coupon,
              receiveStatus: {
                status: 1,
                discountFee: (null === (o = null === (n = null === (t = null == r ? void 0 : r.coupon) || void 0 === t ? void 0 : t.couponInfo) || void 0 === n ? void 0 : n.userExpiredInfo) || void 0 === o ? void 0 : o.receiveAmount) || 0
              }
            }), s.default.log("==========receiveCoupon 0==========", r)) : s.default.log("==========receiveCoupon error==========", r), [3, 4];
          case 3:
            return u = a.sent(), c = u.errmsg || "领取优惠券失败,请稍后重试." + (u.errcode || 0), this.showToast(c), s.default.log("==========receiveCoupon error==========", u), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  receiveCouponSuccess: function(t) {
    var e, a, n = this;
    s.default.log("coupon", t);
    var i = {
      status: 4,
      discountFee: (null === (a = null === (e = null == t ? void 0 : t.couponInfo) || void 0 === e ? void 0 : e.userExpiredInfo) || void 0 === a ? void 0 : a.receiveAmount) || 0
    };
    wx.vibrateLong(), setTimeout((function() {
      n.showEnterAnimation(), n.showUserList()
    }), 100), this.setData({
      receiveStatus: i,
      coupon: t
    }), this.report(d, 1)
  },
  showEnterAnimation: function() {
    this.enterAnimation.opacity(1).step(), this.setData({
      enterAnimation: this.enterAnimation.export()
    })
  },
  showUserAnimation: function() {
    this.userAnimation.opacity(1).step(), this.setData({
      userAnimation: this.userAnimation.export()
    })
  },
  showToast: function(t, e, a) {
    wx.showToast({
      title: t,
      icon: e || "none",
      duration: a || 1500
    })
  },
  doLogin: function() {
    return new Promise((function(t, e) {
      o.default.getAppWx().login({
        success: function(e) {
          e.code && (s.default.log("==========login success========== ", e), t(e))
        },
        fail: function(t) {
          s.default.log("==========login fail========== ", t), e(t)
        }
      })
    }))
  },
  showInfo: function() {
    this.report(p, 1), this.setData({
      dialog: {
        open: !0,
        title: "礼券规则说明"
      }
    })
  },
  checkPrivateMessage: function() {
    var t = wx.getStorageSync("shareTicket");
    return s.default.log("==========_authPrivateMessage shareTicket========== ", t), new Promise((function(e) {
      o.default.getAppWx().authPrivateMessage({
        shareTicket: t,
        success: function(t) {
          if (s.default.log("==========_authPrivateMessage success========== ", t), t.valid) {
            var a = {
              data: t.encryptedData,
              iv: t.iv
            };
            e({
              valid: t.valid,
              encryptedData: a
            })
          } else e({
            valid: t.valid
          })
        },
        fail: function(t) {
          s.default.log("==========_authPrivateMessage err========== ", t), e({
            valid: !1
          })
        }
      })
    }))
  },
  setUserType: function(t) {
    s.default.log("==========setUserType ========== ", t), this.setData({
      userType: t
    })
  },
  setEncryptedData: function(t) {
    this.setData({
      encryptedData: t
    })
  },
  getCouponDetailParam: function() {
    var e = this;
    return new Promise((function(a) {
      var i = {
        couponId: e.data.couponId
      };
      e.checkPrivateMessage().then((function(o) {
        o.valid ? (0 === e.data.type && e.setUserType(n.ALLOWED_USER), e.setEncryptedData(o.encryptedData), a(t(t({}, i), o.encryptedData))) : (0 === e.data.type && e.setUserType(n.NOT_ALLOWED_USER), a(i))
      }))
    }))
  },
  onShareAppMessage: function() {
    return {
      path: "plugin-private://wx34345ae5855f892d/pages/luckyDetail/luckyDetail?couponId=" + this.data.couponId,
      title: "快来点一下, 拼手气礼券, 手慢无!",
      imageUrl: this.data.shareImage
    }
  },
  onTapHomeBtn: function() {
    this.report(h, 1), wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  checkCouponId: function(t) {
    t ? this.setData({
      couponId: t
    }) : (this.hideShareMenu(), this.setData({
      className: "content_disabled",
      isLoading: !1
    }))
  },
  checkType: function(t) {
    return e(this, void 0, void 0, (function() {
      var e;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            return t ? (e = Number(t), this.setData({
              type: e
            }), [3, 3]) : [3, 1];
          case 1:
            return [4, this.doLogin()];
          case 2:
            a.sent(), a.label = 3;
          case 3:
            return [2]
        }
      }))
    }))
  },
  checkIsValid: function(t) {
    var e = t.couponInfo.validInfo.endTime,
      a = Date.now() / 1e3;
    console.log("==========checkIsValid ==========", e, a, a > +e), a > +e && this.setData({
      couponIsValid: !0,
      className: "content_disabled"
    })
  },
  checkIsEmpty: function(t) {
    var e = t.stockInfo.issuedNum;
    s.default.log("==========checkIsEmpty ==========", e), 0 === e && this.setData({
      couponIsEmpty: !0,
      className: "content_disabled"
    })
  },
  createAnimation: function() {
    var t = {
      duration: 800
    };
    this.userAnimation = wx.createAnimation(t), this.enterAnimation = wx.createAnimation(t)
  },
  report: function(t, e) {
    var a, n, i, o = {
      widgetId: t,
      pageName: "page_wxminishop_yingxiao_lucky_gift_ticket_2C",
      action: e,
      luckContentId: this.data.couponId + "#@#" + ((null === (a = this.data) || void 0 === a ? void 0 : a.userType) || 0) + "#@#" + ((null === (n = this.data.receiveStatus) || void 0 === n ? void 0 : n.status) || 0) + "#@#" + ((null === (i = this.data.coupon) || void 0 === i ? void 0 : i.status) || 0)
    };
    c(o), s.default.log("==========lucky report==========", o)
  },
  drawLottery: function() {
    var t = this;
    this.createSelectorQuery().select("#lottery").fields({
      node: !0,
      size: !0
    }).exec((function(e) {
      if (e && e.length > 0 && null !== e[0]) {
        var a = e[0],
          n = a.node,
          i = n.getContext("2d"),
          o = wx.getSystemInfoSync().pixelRatio;
        n.width = a.width * o, n.height = a.height * o, i.scale(o, o), t.fillRoundRect(i, 0, 0, a.width, a.height, 8, "#ededed"), i.fillStyle = "#BC5540", i.font = "bold 20px sans-serif", i.textAlign = "center", i.fillText("刮开礼券看看手气吧", a.width / 2, 100), i.globalCompositeOperation = "destination-out", t.setData({
          context: i,
          lottery: a
        })
      } else s.default.log("==========drawLottery========== no lottery")
    }))
  },
  fillRoundRect: function(t, e, a, n, i, o, s) {
    return !(2 * o > n || 2 * o > i) && (t.save(), t.translate(e, a), this.drawRoundRectPath(t, n, i, o), t.fillStyle = s || "#000", t.fill(), t.restore(), !0)
  },
  drawRoundRectPath: function(t, e, a, n) {
    t.beginPath(0), t.arc(e - n, a - n, n, 0, Math.PI / 2), t.lineTo(n, a), t.arc(n, a - n, n, Math.PI / 2, Math.PI), t.lineTo(0, n), t.arc(n, n, n, Math.PI, 3 * Math.PI / 2), t.lineTo(e - n, 0), t.arc(e - n, n, n, 3 * Math.PI / 2, 2 * Math.PI), t.lineTo(e, a - n), t.closePath()
  },
  canvasTouchstart: function(t) {
    this.receiveConpon(), s.default.log("==========canvasTouchstart========== no lottery", t)
  },
  canvasTouchmove: function(t) {
    var e = t.changedTouches[0],
      a = e.x,
      n = e.y;
    this.data.context.clearRect(a, n, 15, 15), this.clearCircle(a, n, 16, this.data.context)
  },
  canvasTouchend: function() {
    this.data.tempCoupon && (this.receiveCouponSuccess(this.data.tempCoupon), this.data.context.clearRect(0, 0, this.data.lottery.width, this.data.lottery.height), s.default.log("==========canvasTouchend========== no lottery"))
  },
  clearCircle: function(t, e, a, n) {
    for (var i = 0; i < Math.round(Math.PI * a); i++) {
      var o = i / Math.round(Math.PI * a) * 360;
      n.clearRect(t, e, Math.sin(o * (Math.PI / 180)) * a, Math.cos(o * (Math.PI / 180)) * a)
    }
  },
  getCoverImg: function(t) {
    var e = t.detail.path;
    s.default.log("!!!!!!!!!!!!!getcoverimg ", e), this.setData({
      shareImage: e
    })
  }
});