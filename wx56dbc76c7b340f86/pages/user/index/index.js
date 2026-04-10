require("../../../@babel/runtime/helpers/Arrayincludes");
var e, t = require("../../../@babel/runtime/helpers/defineProperty"),
  a = require("../../../@babel/runtime/helpers/slicedToArray"),
  n = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  o = h(require("../../../utils/constant")),
  i = h(require("../../../utils/util")),
  s = require("../../../utils/config"),
  u = require("../../../base/requests/couponReqs.js"),
  c = require("../../../base/requests/cmsReqs"),
  l = h(require("../../../utils/loginUtils")),
  f = h(require("../../../utils/cmsUtil")),
  p = h(require("../../../base/requests/umReqs")),
  d = h(require("../../../utils/bookUtils")),
  g = require("../../../base/requests/commonReqs.js");

function h(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var m, b, w, v, y = getApp();
Page((t(e = {
  data: {
    isOnLoadHandle: !1,
    opice: "rgba(255,255,255,0)",
    tabHeight: 0,
    ffpMemberInfo: {},
    ffpMemberTierInfo: {},
    ffpMemberTierProgress: 0,
    maxMemberCard: !1,
    isLogin: !1,
    isRealName: !1,
    menuData: [{
      title: "常用信息",
      type: "favor",
      list: []
    }, {
      title: "优惠活动",
      type: "yhhd",
      list: []
    }, {
      title: "大客户专区",
      type: "dkh",
      list: []
    }, {
      title: "员工专区",
      type: "employee",
      list: []
    }],
    myBannerList: [],
    memberCardImgList: [],
    professional: [],
    showMoreTag: !1,
    showMemberCard: !1,
    couponNum: 0,
    greetings: "",
    plusMemberInfo: null,
    plusBenefits: [],
    activeType: "plus",
    currentPasswordValue: "",
    showPwdVerifyDialog: !1,
    maskCid: !0
  },
  onLoad: (v = r(n().mark((function e(t) {
    var a, r, o, i, s, u, l;
    return n().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return a = this, r = y.globalData.systemInfo.windowWidth, o = 750 / r, i = y.globalData.tabbarH * o, s = y.globalData.tabTop * o, a.setData({
            height: y.globalData.clientHeight3,
            tabTop: y.globalData.tabTop,
            tabbarH: y.globalData.tabbarH,
            tabbarHRpx: i,
            tabTopRpx: s
          }), e.next = 8, (0, c.getStaticPicsConfigs)();
        case 8:
          u = e.sent, l = u.filter((function(e) {
            return "MEMBER_CARD" == e.name
          })), this.setData({
            memberCardImgList: l
          }), (0, c.getNetWorkTips)();
        case 12:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function(e) {
    return v.apply(this, arguments)
  }),
  onShow: (w = r(n().mark((function e() {
    var t, a, r;
    return n().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return "function" == typeof this.getTabBar && this.getTabBar((function(e) {
            e.setData({
              selected: 3
            })
          })), e.next = 3, l.default.checkLoginStatus();
        case 3:
          t = e.sent, this.getMenuList(), this.getBannerList(), this.getSalutation(), this.setData({
            isLogin: t.isLogin
          }), this.data.isLogin && (this.queryUserTags(), this.getAllCouponData()), a = wx.getStorageSync(o.default.USER_FFPINFO_REFRESH_KEY), this.data.isLogin ? this.setUserInfo(l.default.getUserInfo()) : this.setData({
            ffpMemberInfo: {},
            ffpMemberTierInfo: {}
          }), this.getCardList(), this.data.isLogin && a && this.getMemberInfo(), this.data.isLogin && (a || !this.data.ffpMemberTierInfo || Object.keys(this.data.ffpMemberTierInfo).length < 1) && (this.setData({
            ffpMemberTierInfo: {}
          }), this.queryMemberTierAndAccount()), wx.setStorageSync(o.default.USER_FFPINFO_REFRESH_KEY, !1), (r = wx.getStorageSync(o.default.WECHAT_USERINFO_KEY)) ? this.setData({
            wechatUserInfo: r
          }) : this.setData({
            wechatUserInfo: {}
          });
        case 17:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function() {
    return w.apply(this, arguments)
  }),
  onPullDownRefresh: function() {
    var e = wx.getStorageSync("refreshTime");
    e ? Date.now() - e > 6e4 ? (y.globalData[ONE_LOGIN_SWITCH_KEY] = "Y", wx.reLaunch({
      url: "/pages/user/index"
    }), setStorageSync("refreshTime", Date.now())) : wx.showToast({
      icon: "none",
      title: "刷新过于频繁，请稍后再试"
    }) : (wx.setStorageSync("refreshTime", Date.now()), y.globalData[ONE_LOGIN_SWITCH_KEY] = "Y", wx.reLaunch({
      url: "/pages/user/index"
    })), setTimeout((function() {
      wx.stopPullDownRefresh()
    }), 1e3)
  },
  getSalutation: function() {
    var e = new Date,
      t = e.getHours() + e.getMinutes() / 60,
      a = "";
    a = t >= 5 && t < 9 ? "早上好" : t >= 9 && t < 11 ? "上午好" : t >= 11 && t < 14 ? "中午好" : t >= 14 && t < 18 ? "下午好" : "晚上好", this.setData({
      greetings: a
    })
  },
  getFfpCoupon: function() {
    return r(n().mark((function e() {
      var t, a;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return t = {
              voucherStatus: "Available",
              voucherType: "",
              sortKey: {}
            }, e.prev = 1, e.next = 4, (0, u.ffpCouponQuery)(t);
          case 4:
            return a = e.sent, e.abrupt("return", a);
          case 8:
            e.prev = 8, e.t0 = e.catch(1), console.log("金鹏升舱券接口出错", e.t0);
          case 11:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [1, 8]
      ])
    })))()
  },
  getCoupon: (b = r(n().mark((function e() {
    var t, a;
    return n().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return t = {
            data: {
              status: "1"
            },
            timeout: 12e4,
            login: !0
          }, e.prev = 1, e.next = 4, (0, u.getCoupon)(t);
        case 4:
          return a = e.sent, e.abrupt("return", a);
        case 8:
          e.prev = 8, e.t0 = e.catch(1), console.log("优惠券接口出错:", e.t0);
        case 11:
        case "end":
          return e.stop()
      }
    }), e, null, [
      [1, 8]
    ])
  }))), function() {
    return b.apply(this, arguments)
  }),
  getAllCouponData: function() {
    var e = this;
    return r(n().mark((function t() {
      var r, o, i, s, u, c, l, f, p;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, Promise.allSettled([e.getCoupon(), e.getFfpCoupon()]);
          case 3:
            r = t.sent, o = a(r, 2), i = o[0], s = o[1], u = 0, "fulfilled" == i.status && i.value && (c = i.value, u = c.coupons.length), "fulfilled" == s.status && s.value && (p = (null === (l = s.value) || void 0 === l || null === (f = l.data) || void 0 === f ? void 0 : f.memberVoucher) || [], u += p.length), e.setData({
              couponNum: u
            }), t.next = 17;
            break;
          case 13:
            t.prev = 13, t.t0 = t.catch(0), console.log("err", t.t0), e.setData({
              couponNum: 0
            });
          case 17:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [0, 13]
      ])
    })))()
  }
}, "onPullDownRefresh", (function() {
  wx.setStorageSync(o.default.USER_FFPINFO_REFRESH_KEY, !0), wx.stopPullDownRefresh(), this.onShow()
})), t(e, "onShareAppMessage", (function() {
  return {
    promise: f.default.pageShareSetting()
  }
})), t(e, "onShareTimeline", (function() {
  return f.default.getPageShareTimelineSetting()
})), t(e, "onPageScroll", (function(e) {
  var t, a = e.scrollTop / 50;
  t = a >= 1 ? "rgba(250,250,250,1)" : "rgba(250,250,250," + a + ")", this.setData({
    opice: t
  })
})), t(e, "getMenuList", (function() {
  var e = this;
  f.default.getMenuList("user-xcx").then((function(t) {
    if (t) {
      var a = t.find((function(e) {
          return "USER_JFZD_FFPMEMBER_CID" == e.val
        })),
        n = t.find((function(e) {
          return "COUPON" == e.val
        })),
        r = [{
          title: "常用信息",
          type: "favor",
          list: []
        }, {
          title: "优惠活动",
          type: "yhhd",
          list: []
        }, {
          title: "大客户专区",
          type: "dkh",
          list: []
        }, {
          title: "员工专区",
          type: "employee",
          list: []
        }];
      r = r.map((function(e) {
        var a = t.filter((function(t) {
          return t.subtype == e.type
        }));
        return a.length > 4 && (e._showMore = !1), e._list = a.slice(0, 4), e.list = a, e
      })), e.setData({
        menuData: r,
        pointMenu: a,
        couponMenu: n
      })
    }
  })).catch((function(e) {
    console.error(e)
  }))
})), t(e, "showMoreService", (function(e) {
  var t = e.currentTarget.dataset.type,
    a = this.data.menuData,
    n = a.find((function(e) {
      return e.type == t
    }));
  n._showMore = !n._showMore, n._list = n._showMore ? n.list : n.list.slice(0, 4), this.setData({
    menuData: a
  })
})), t(e, "queryUserTags", (function() {
  var e = this;
  p.default.queryUserTags({
    data: {
      category: "occupation"
    }
  }).then((function(t) {
    if (t.success) {
      var a = t.data.tags;
      e.setData({
        professional: a
      })
    }
  })).catch((function(e) {
    console.log("获取用户标签err:", e)
  }))
})), t(e, "showMoreTag", (function() {
  this.setData({
    showMoreTag: !0
  })
})), t(e, "closeMoreTag", (function() {
  this.setData({
    showMoreTag: !1
  })
})), t(e, "menuClick", (m = r(n().mark((function e(t) {
  var a, r, i, s, u, c, d, g, h, m;
  return n().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        if (a = t.currentTarget.dataset, (r = a.menu).value = r.val, "act" != r) {
          e.next = 8;
          break
        }
        return wx.navigateTo({
          url: "/subpackages/activities/pages/ticketlist"
        }), e.abrupt("return");
      case 8:
        if ("coupon" != r) {
          e.next = 11;
          break
        }
        return wx.navigateTo({
          url: "/subpackages/coupon/pages/mycoupon/mycoupon"
        }), e.abrupt("return");
      case 11:
        if ("HAWKING_ORDER" != r.value) {
          e.next = 38;
          break
        }
        return i = "", s = !1, u = this.selectComponent("#error-dialog"), e.next = 17, l.default.checkLoginStatus();
      case 17:
        return c = e.sent, e.prev = 18, e.next = 21, p.default.getAuthCode();
      case 21:
        d = e.sent, i = null == d ? void 0 : d.authCode, e.next = 29;
        break;
      case 25:
        e.prev = 25, e.t0 = e.catch(18), console.log(e.t0), null !== e.t0 && void 0 !== e.t0 && null !== (g = e.t0.errMsg) && void 0 !== g && g.includes("timeout") && (s = !0);
      case 29:
        if (!s) {
          e.next = 34;
          break
        }
        return u.show({
          text: "抱歉，暂时未能核实您的身份信息，请稍后再试",
          btns: {
            noBtn: {
              text: "知道了",
              icon: !1,
              cbk: function() {}
            }
          }
        }), e.abrupt("return");
      case 34:
        if (i || !c.isLogin) {
          e.next = 37;
          break
        }
        return u.show({
          text: "抱歉，暂未授权访问。",
          btns: {
            noBtn: {
              text: "知道了",
              icon: !1,
              cbk: function() {}
            }
          }
        }), e.abrupt("return");
      case 37:
        r.hawkingAuthCode = i;
      case 38:
        if (h = this.selectComponent("#dialog"), "USER_HYSC" != r.value) {
          e.next = 43;
          break
        }
        return m = wx.getStorageSync(o.default.NETWORK_TIPS).data.find((function(e) {
          return "manual" == e.val
        })), h.show({
          text: m.richText + "<br>" + m.link,
          isShowClose: !1,
          isShowHead: !0,
          title: "温馨提示",
          btns: {
            noBtn: {
              text: "小程序阅读",
              icon: !1,
              cbk: function() {
                f.default.menuClick(r)
              }
            },
            okBtn: {
              text: "复制",
              cbk: function() {
                wx.setClipboardData({
                  data: m.link,
                  success: function() {
                    wx.showToast({
                      title: "内容已复制"
                    })
                  },
                  fail: function(e) {
                    console.log(e)
                  }
                })
              }
            }
          }
        }), e.abrupt("return");
      case 43:
        f.default.menuClick(r, h);
      case 44:
      case "end":
        return e.stop()
    }
  }), e, this, [
    [18, 25]
  ])
}))), function(e) {
  return m.apply(this, arguments)
})), t(e, "getBannerList", (function() {
  var e = this;
  (0, c.getBannerList)().then((function(t) {
    if (t) {
      var a = i.default.getCustomMenuList(t, "user-xcx").filter((function(e) {
        return "banner" == e.subtype
      }));
      e.setData({
        myBannerList: a
      })
    }
  })).catch((function(e) {
    console.log("my-banner err:", e)
  }))
})), t(e, "getCardList", (function() {
  var e = this;
  p.default.cardQuery({
    data: {
      airline: "hu",
      status: "0"
    }
  }).then((function(t) {
    var a, n, r, o, i = (null == t || null === (a = t.data) || void 0 === a || null === (n = a.contents) || void 0 === n ? void 0 : n.find((function(e) {
      var t;
      return 0 === e.status && (null === (t = e.groupList) || void 0 === t ? void 0 : t.length)
    }))) || !1;
    i && (i.plusExpireTime = null == i || null === (r = i.plusExpireTime) || void 0 === r || null === (o = r.substring(0, 10)) || void 0 === o ? void 0 : o.replace(/-/g, "/"));
    e.setData({
      plusMemberInfo: i
    }), (0, c.getPlusCfg)().then((function(t) {
      if (null != t && t.length) {
        var a = t.filter((function(e) {
          return e.benefitType === ((null == i ? void 0 : i.tagCode) || "NO_JOIN")
        }));
        a.sort((function(e, t) {
          return e.orderNo - t.orderNo
        })), e.setData({
          plusBenefits: a
        })
      }
    }))
  })).catch((function(e) {
    console.log(e)
  }))
})), t(e, "changeCard", (function(e) {
  this.setData({
    activeType: e.currentTarget.dataset.type
  })
})), t(e, "toBind", (function() {
  var e = "".concat(s.profile.newH5Domain, "/plusMember/activateMember");
  wx.navigateTo({
    url: "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e)
  })
})), t(e, "toBuy", (function(e) {
  var t = "";
  t = "upgrade" == e.currentTarget.dataset.type ? "".concat(s.profile.newH5Domain, "/plusMember/payMember?emd=").concat(this.data.plusMemberInfo.emd, "&plusMemberId=").concat(this.data.plusMemberInfo.id, "&scene=MEMBER_CARD_GRADE") : "".concat(s.profile.newH5Domain, "/plusMember/payMember"), wx.navigateTo({
    url: "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(t)
  })
})), t(e, "toPlus", (function() {
  var e = "".concat(s.profile.newH5Domain, "/plusMember/index");
  wx.navigateTo({
    url: "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e)
  })
})), t(e, "getMemberInfo", (function() {
  var e = this,
    t = {
      action: "1"
    };
  p.default.queryUserInfo({
    data: t
  }).then((function(t) {
    e.setUserInfo(t.data), e.getMenuList()
  })).catch((function(t) {
    console.error(t), e.setData({
      isLogin: l.default.isLogin()
    })
  }))
})), t(e, "queryMemberTierAndAccount", (function() {
  var e = l.default.getUserInfo();
  if ("4" == e.userType && "" != e.user.cid) {
    var t = {
        cid: e.user.cid
      },
      a = this;
    p.default.queryMemberTier({
      loginIntercept: !1,
      data: t
    }).then((function(e) {
      var t = {
          tierName: e.data.tierName,
          tierEndDate: e.data.tierEndDate,
          upgradePointGap: e.data.upgradePointGap ? e.data.upgradePointGap : 0,
          upgradeSegGap: e.data.upgradeSegGap ? e.data.upgradeSegGap : 0,
          requalifyPointGap: e.data.requalifyPointGap ? e.data.requalifyPointGap : 0,
          requalifySegGap: e.data.requalifySegGap ? e.data.requalifySegGap : 0
        },
        n = 0;
      parseFloat(e.data.upgradeQpTotal) > 0 ? (t.upgradeQpProgress = parseInt(parseFloat(e.data.upgradeQpCurrent) / parseFloat(e.data.upgradeQpTotal) * 100), n = t.upgradeQpProgress) : t.upgradeQpProgress = 0, parseFloat(e.data.requalifyGradeQpTotal) > 0 ? t.requalifyGradeQpProgress = parseInt(parseFloat(e.data.requalifyGradeQpCurrent) / parseFloat(e.data.requalifyGradeQpTotal) * 100) : t.requalifyGradeQpProgress = 0, a.setData({
        ffpMemberTierInfo: t,
        ffpMemberTierProgress: n
      })
    })).catch((function(e) {
      a.setData({
        isLogin: l.default.isLogin()
      })
    }))
  }
})), t(e, "setUserInfo", (function(e) {
  var t = {},
    a = e.user,
    n = e.loginType,
    r = e.userType,
    o = e.loginSwitch,
    i = void 0 === o ? 0 : o,
    s = a.lastNameCn,
    u = a.firstNameCn,
    c = a.lastNameEn,
    l = a.firstNameEn,
    f = a.phoneNo,
    p = a.email,
    g = a.cid,
    h = a.accountBalance,
    m = a.accountexpireDate,
    b = a.hnaRealNameStatus,
    w = "";
  w = s && u ? s + u : c && l ? c + l : f ? d.default.mobileMask(f) : p ? d.default.emailMask(p) : "微信用户", t.name = w, 4 == r && (t.cidText = 0 == e.loginType ? e.user.cid : d.default.cidMask(e.user.cid), t.cid = g, t.firstNameEn = l, t.lastNameEn = c, i || (t.tierName = a.tier.tierName, t.tierEndDate = a.tier.tierEndDate), t.accountBalance = h ? h.toFixed(2) : "0.00", t.accountExpireDateText = m, t.accountExpireDateText && (t.accountExpireDateText = this.formatEftDate(t.accountExpireDateText)));
  var v = !1;
  a && "Verified" == b && (v = !0), this.setData({
    userType: r,
    loginType: n,
    ffpMemberInfo: t,
    isRealName: v
  })
})), t(e, "userServiceClick", (function(e) {
  wx.navigateTo({
    url: "/pages/user/service/index"
  })
})), t(e, "cardInfoSwiperChange", (function(e) {
  var t = e.detail.current;
  0 === t ? this.setData({
    ffpMemberTierProgress: this.data.ffpMemberTierInfo.upgradeQpProgress
  }) : 1 === t && this.setData({
    ffpMemberTierProgress: this.data.ffpMemberTierInfo.requalifyGradeQpProgress
  })
})), t(e, "maxMemberCardClick", (function(e) {
  this.setData({
    maxMemberCard: !0
  })
})), t(e, "goToRealName", (function() {
  wx.navigateTo({
    url: "/pages/login/checkRealname/checkRealname"
  })
})), t(e, "onJoinUs", (function() {
  this.data.isLogin ? (wx.setStorageSync(o.default.USER_FFPINFO_REFRESH_KEY, !0), wx.navigateTo({
    url: "/pages/common/pageH5/pageH5?isLogin=true&shortLink=liteUserGuide"
  })) : wx.navigateTo({
    url: "/pages/login/index"
  }), this.getWechatUserInfo()
})), t(e, "getWechatUserInfo", (function() {
  var e = this,
    t = y.globalData,
    a = void 0 === t ? {} : t;
  l.default.getWechatUserInfo().then((function(t) {
    e.setData({
      wechatUserInfo: t
    }), a.setUserAttributes && a.setUserAttributes(t)
  })).catch((function(t) {
    e.setData({
      wechatUserInfo: {}
    })
  }))
})), t(e, "refreshWechatUserInfo", (function() {
  var e = this;
  l.default.refreshWechatUserInfo().then((function(t) {
    e.setData({
      wechatUserInfo: t
    })
  })).catch((function(e) {}))
})), t(e, "formatEftDate", (function(e) {
  if (!e) return "";
  try {
    return e = (e = e.substr(0, 10).replaceAll("/", ".")).substr(6, 4) + "." + e.substr(0, 5)
  } catch (e) {
    console.error(e)
  }
})), t(e, "initMemberCardImg", (function() {
  var e = this.data.memberCardImgList,
    t = this.data.ffpMemberInfo.tierName,
    a = e.find((function(e) {
      return e.val == t
    }));
  this.setData({
    memberCardImg: a
  })
})), t(e, "showMemberCard", (function() {
  this.initMemberCardImg(), this.setData({
    showMemberCard: !0
  })
})), t(e, "closeMemberCard", (function() {
  this.setData({
    showMemberCard: !1
  })
})), t(e, "viewCidText", (function() {
  var e = this.data.maskCid,
    t = wx.getStorageSync(o.default.CHECK_PASSWORD_STATUS);
  e && !t ? this.setData({
    password: "",
    showPwdVerifyDialog: !0
  }) : this.setData({
    maskCid: !e
  })
})), t(e, "closePwdVerifyDialog", (function() {
  this.setData({
    showPwdVerifyDialog: !1
  })
})), t(e, "toLogout", (function() {
  var e = this;
  p.default.logout().then((function(t) {
    wx.removeStorageSync("has_show_fly_eboard_pass"), wx.removeStorageSync("has_show_fly_eboard_pass_status"), wx.removeStorageSync("has_not_fly_eboard_pass_status"), wx.removeStorageSync("has_check_verifyIdNo"), wx.removeStorageSync(o.default.CHECK_PASSWORD_STATUS), l.default.removeLoginStatus(), e.setData({
      isLogin: !1
    })
  })).catch((function(e) {
    console.error(e)
  }))
})), t(e, "inputChange", (function(e) {
  var t = this,
    a = "";
  this.data.currentPasswordValue && !this.data.showPassword && (a = this.data.currentPasswordValue + e.detail.value), this.setData({
    password: a || e.detail.value
  }, (function() {
    t.setData({
      currentPasswordValue: ""
    })
  }))
})), t(e, "verifyFail", (function(e) {
  console.log("verifyFail ret: ", e);
  var t = this.selectComponent("#error-dialog"),
    a = this,
    n = e && (e.errorType || e.errorCode),
    r = e.errorMessage || "服务异常，请稍后再试";
  "ET_cardLogin_forgetPassword" === n ? (a.setData({
    showPwdVerifyDialog: !1
  }), setTimeout((function() {
    t.show({
      text: r,
      btns: {
        noBtn: {
          text: "取消",
          cbk: function() {}
        },
        okBtn: {
          text: "重新输入",
          icon: !1,
          cbk: function() {
            a.reenter()
          }
        }
      }
    })
  }), 500)) : "ET_cardLogin_accountLock" === n ? (a.toLogout(), a.setData({
    showPwdVerifyDialog: !1
  }), setTimeout((function() {
    t.show({
      text: r,
      btns: {
        noBtn: {
          text: "客服95339-8",
          cbk: function() {
            a.phoneCall()
          }
        },
        okBtn: {
          text: "忘记密码",
          icon: !1,
          cbk: function() {
            a.pwdback()
          }
        }
      }
    })
  }), 500)) : wx.showToast({
    icon: "none",
    title: "服务异常，请稍后再试"
  })
})), t(e, "toPwdVerify", (function(e) {
  var t = this,
    a = this,
    n = {
      pin: e
    };
  "" != n.pin ? (wx.showLoading({
    title: "正在验证...",
    mask: !0
  }), (0, g.checkPassword)(n).then((function(e) {
    wx.hideLoading(), e && e.success && (wx.showToast({
      icon: "none",
      title: "验证成功"
    }), wx.setStorageSync(o.default.CHECK_PASSWORD_STATUS, !0), t.setData({
      showPwdVerifyDialog: !1,
      maskCid: !1
    }))
  })).catch((function(e) {
    wx.hideLoading(), a.verifyFail(e)
  }))) : wx.showToast({
    icon: "none",
    title: "密码不能为空"
  })
})), t(e, "submitPwdVerify", (function(e) {
  var t = this.data.password;
  t ? this.toPwdVerify(t) : wx.showToast({
    icon: "none",
    title: "请输入您的金鹏账户密码"
  })
})), t(e, "reenter", (function(e) {
  this.setData({
    password: "",
    showPwdVerifyDialog: !0
  })
})), t(e, "phoneCall", (function(e) {
  wx.makePhoneCall({
    phoneNumber: "95339"
  })
})), t(e, "pwdback", (function() {
  wx.navigateTo({
    url: "/pages/common/pageH5/pageH5?shortLink=pwdback"
  })
})), e));