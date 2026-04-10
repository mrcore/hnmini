var e = require("../../@babel/runtime/helpers/objectSpread2"),
  t = require("../../@babel/runtime/helpers/toConsumableArray"),
  a = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../base/requests/cmsReqs"),
  r = require("../../utils/dateutil"),
  s = m(require("../../utils/cmsUtil")),
  o = m(require("../../utils/locationUtils")),
  c = require("../../utils/config"),
  l = require("../../utils/constant.js"),
  u = m(require("../../utils/loginUtils")),
  h = m(require("../../base/models/shoppingModel")),
  f = m(require("../../utils/constant")),
  g = m(require("../../base/requests/umReqs")),
  p = m(require("../../utils/bookUtils")),
  d = m(require("../../base/requests/discountReqs"));

function m(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var D, v, y, T, k = require("../../utils/util.js"),
  x = getApp();
Page({
  airportList: [],
  data: {
    isOnLoadHandle: !0,
    opice: "transparent",
    isPageScroll: !1,
    flightLoading: !0,
    defaultCity: [{
      cityName: "北京首都",
      cityCode: "PEK"
    }, {
      cityName: "海口",
      cityCode: "HAK"
    }, {
      cityName: "兰州",
      cityCode: "LHW"
    }, {
      cityName: "广州",
      cityCode: "CAN"
    }],
    tabActive: 0,
    cityActive: 0,
    specialTicketPage: "1",
    lodeover: !1,
    locationAirport: "",
    showOfficalAccount: !1,
    sublist: [],
    refreshMySubFlag: !1,
    sysScene: {
      value: 6666,
      name: "default"
    },
    userBasicInfo: {
      isLogin: !1,
      userType: 0,
      name: "",
      nickName: "",
      avatarUrl: "",
      gradeInfo: {}
    },
    greetings: "",
    ffpMemberTierInfo: {
      upgradePointGap: 0,
      upgradeSegGap: 0,
      requalifyPointGap: 0,
      requalifySegGap: 0,
      tierName: ""
    },
    bannerData: [],
    floatFrameUrlData: [],
    menuData: [],
    currentPage: "0",
    flightSearch: {
      tripType: "OW",
      orgAirport: null,
      dstAirport: null,
      depDateObj: null,
      arrDateObj: null,
      hasChd: !1,
      hasInf: !1
    },
    homeGray: !1,
    moveTimer: null,
    specialTicketData: {
      ticketList: []
    },
    specialTicketCity: {
      cityCode: "",
      cityName: ""
    },
    noticeTipsData: [],
    isShowNotices: !1,
    isNightTime: !1,
    isDuskTime: !1,
    allAdvertisingList: [],
    plusMemberInfo: null,
    plusBenefits: [],
    isRealName: !1
  },
  onLoad: (T = i(a().mark((function e() {
    var t;
    return a().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return this.setData({
            height: x.globalData.clientHeight3,
            tabTop: x.globalData.tabTop,
            tabbarH: x.globalData.tabbarH,
            windowHeightRpx: parseInt(x.globalData.screenHeight),
            windowWidthRpx: parseInt(x.globalData.windowWidthRpx)
          }), t = this, wx.showToast({
            title: "加载中...",
            icon: "loading",
            duration: 6e3,
            mask: !0
          }), e.next = 5, t.getDayOrNight();
        case 5:
          return this.getProDescList(), this.setData({
            isOnLoadHandle: !0
          }), this.reCheckLoginStatus(), e.next = 10, this.getLocation();
        case 10:
          this.showDefaultCity(), this.onElementLinstener();
        case 12:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function() {
    return T.apply(this, arguments)
  }),
  reCheckLoginStatus: function() {
    var e = this,
      t = this;
    console.log("reCheckLoginStatus"), u.default.checkLoginStatus().then((function(a) {
      if (wx.hideToast(), a && a.isLogin) {
        u.default.getWechatSessionKey();
        var i = u.default.getUserInfo();
        return e.readUserInfo(i, !1), new Promise((function() {}))
      }
      if ("F" === x.globalData[l.ONE_LOGIN_SWITCH_KEY]) {
        var n = {
          isLogin: !1
        };
        return t.setData({
          userBasicInfo: n
        }), new Promise((function() {}))
      }
    })).then((function(e) {
      console.log(184), wx.hideToast(), t.readUserInfo(null == e ? void 0 : e.data, !1)
    })).catch((function(e) {
      console.error("微信自动登录失败"), console.error(e)
    })).finally((function() {
      wx.hideToast()
    }))
  },
  getDayOrNight: (y = i(a().mark((function e() {
    var t, i, n, r, o, c, l;
    return a().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return t = new Date, i = t.getHours() + t.getMinutes() / 60, n = "", n = i >= 5 && i < 9 ? "早上好" : i >= 9 && i < 11 ? "上午好" : i >= 11 && i < 14 ? "中午好" : i >= 14 && i < 18 ? "下午好" : "晚上好", this.setData({
            greetings: n
          }), e.prev = 5, e.next = 8, s.default.getAppletCmsConfigBySubType("DAY_NIGHT_SWITCH", "TIMES", "白天黑夜分界");
        case 8:
          r = e.sent, o = r.split(",")[0], c = r.split(",")[1], l = r.split(",")[2], this.setData({
            isDuskTime: i >= c && i < l,
            isNightTime: i < o || i >= l,
            flightLoading: !1
          }), e.next = 18;
          break;
        case 15:
          e.prev = 15, e.t0 = e.catch(5), this.setData({
            isDuskTime: i >= 17 && i < 20,
            isNightTime: i < 6 || i >= 20,
            flightLoading: !1
          });
        case 18:
        case "end":
          return e.stop()
      }
    }), e, this, [
      [5, 15]
    ])
  }))), function() {
    return y.apply(this, arguments)
  }),
  onCityChange: function(e) {
    var t = this,
      a = e.currentTarget.dataset.index,
      i = e.currentTarget.dataset.code;
    this.data.lodeover && this.scrollBy(-100), this.setData({
      cityActive: a,
      specialTicketPage: "1",
      lodeover: !1
    }, (function() {
      t.checkSpecialTiket(i)
    }))
  },
  scrollBy: function(e) {
    wx.createSelectorQuery().selectViewport().scrollOffset((function(t) {
      var a = t.scrollTop,
        i = Math.max(a + e, 0);
      wx.pageScrollTo({
        scrollTop: i,
        duration: 200
      })
    })).exec()
  },
  showMore: function() {
    var e = JSON.stringify(this.data.defaultCity[this.data.cityActive]);
    wx.navigateTo({
      url: "/subpackages/discountTicket/pages/index/index?orgAirport=" + e
    })
  },
  onShow: (v = i(a().mark((function e() {
    var t, i, r, s, o, c, g, p, d, m, D, v;
    return a().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if ("function" == typeof this.getTabBar && this.getTabBar((function(e) {
              e.setData({
                selected: 0
              })
            })), this.data.isOnLoadHandle) {
            e.next = 4;
            break
          }
          return e.next = 4, u.default.checkLoginStatus();
        case 4:
          return this.setData({
            isOnLoadHandle: !1
          }), this.initFlightSearchRequest(), h.default.resetModel(), t = getCurrentPages(), i = t[t.length - 1], r = i.options, s = decodeURIComponent(r.scene) || decodeURIComponent(r.q), o = null, c = Date.now(), s && (g = l.SECENE_CHANNEL.find((function(e) {
            return e.value == s
          }))) && (o = g), o || ((p = wx.getStorageSync("sysScene")) && p.time && Date.now() - p.time < l.CACHE_DURATION ? (o = p, c = p.time) : o = this.data.sysScene), this.setData({
            sysScene: o
          }), o.time = c, wx.getStorageSync("priceVerificationError") && (this.onFlightSearchClick(), wx.removeStorageSync("priceVerificationError")), this.getMembersExclusiveAdvertising(), this.getCardList(), wx.setStorageSync("sysScene", o), e.next = 23, this.getBannerList();
        case 23:
          return e.next = 25, this.getFloatFrameUrl();
        case 25:
          return u.default.isLogin() ? (d = u.default.getUserInfo(), this.readUserInfo(d, !0)) : (m = {
            isLogin: !1,
            userType: 0,
            name: "",
            nickName: "",
            avatarUrl: "",
            gradeInfo: {}
          }, this.setData({
            userBasicInfo: m
          })), e.next = 28, this.getMenuList();
        case 28:
          return this.setHomeGray(r), (D = wx.getStorageSync(f.default.WECHAT_USERINFO_KEY)) ? this.setData({
            wechatUserInfo: D
          }) : this.setData({
            wechatUserInfo: {}
          }), e.next = 33, (0, n.getNoticeTips)();
        case 33:
          (v = e.sent) && v instanceof Array && this.setData({
            noticeTipsData: v || []
          }), this.data.noticeTipsData && this.data.noticeTipsData.length ? this.setData({
            isShowNotices: !0
          }) : this.setData({
            isShowNotices: !1
          });
        case 36:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function() {
    return v.apply(this, arguments)
  }),
  toPlus: function() {
    var e = "".concat(c.profile.newH5Domain, "/plusMember/index");
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e)
    })
  },
  toBuy: function() {
    var e = "".concat(c.profile.newH5Domain, "/plusMember/payMember");
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e)
    })
  },
  toBind: function() {
    var e = "".concat(c.profile.newH5Domain, "/plusMember/activateMember");
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e)
    })
  },
  goToRealName: function() {
    wx.navigateTo({
      url: "/pages/login/checkRealname/checkRealname"
    })
  },
  getCardList: function() {
    var e = this;
    g.default.cardQuery({
      data: {
        airline: "hu",
        status: "0"
      }
    }).then((function(t) {
      var a, i, r, s, o = (null == t || null === (a = t.data) || void 0 === a || null === (i = a.contents) || void 0 === i ? void 0 : i.find((function(e) {
        var t;
        return 0 === e.status && (null === (t = e.groupList) || void 0 === t ? void 0 : t.length)
      }))) || !1;
      o && (o.plusExpireTime = null == o || null === (r = o.plusExpireTime) || void 0 === r || null === (s = r.substring(0, 10)) || void 0 === s ? void 0 : s.replace(/-/g, "/"));
      wx.setStorageSync("plusMemberInfo", o), e.setData({
        plusMemberInfo: o
      }), (0, n.getPlusCfg)().then((function(t) {
        if (null != t && t.length) {
          var a = t.filter((function(e) {
            return e.benefitType === ((null == o ? void 0 : o.tagCode) || "NO_JOIN")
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
  },
  onElementLinstener: function() {
    var e = this,
      t = wx.createIntersectionObserver(this);
    t.relativeToViewport({
      bottom: -100
    }), t.observe("#discountTicket", (function(a) {
      if (a.intersectionRatio > 0) {
        var i = e.data.defaultCity[0].cityCode;
        e.checkSpecialTiket(i), t.disconnect()
      }
    }))
  },
  onShareAppMessage: function() {
    return {
      title: "海南航空微信小程序",
      path: "/pages/index/index",
      promise: s.default.pageShareSetting()
    }
  },
  onShareTimeline: function() {
    return s.default.getPageShareTimelineSetting()
  },
  goNoticeTipsDetails: function(e) {
    var t = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: "/subpackages/noticeTipsDetails/pages/index?noticeId=" + t
    })
  },
  onPullDownRefresh: function() {
    this.setData({
      isOnLoadHandle: !0
    });
    var e = wx.getStorageSync("refreshTime");
    e ? Date.now() - e > 6e4 ? (x.globalData[l.ONE_LOGIN_SWITCH_KEY] = "Y", wx.reLaunch({
      url: "/pages/index/index"
    }), wx.setStorageSync("refreshTime", Date.now())) : wx.showToast({
      icon: "none",
      title: "刷新过于频繁，请稍后再试"
    }) : (wx.setStorageSync("refreshTime", Date.now()), x.globalData[l.ONE_LOGIN_SWITCH_KEY] = "Y", wx.reLaunch({
      url: "/pages/index/index"
    })), setTimeout((function() {
      wx.stopPullDownRefresh()
    }), 1e3)
  },
  handleUserBtnTap: function(e) {
    var t = "";
    this.data.userBasicInfo.isLogin || (t = "/pages/login/index", wx.navigateTo({
      url: t
    }), u.default.getWechatUserInfo())
  },
  handleFlightStatusTap: function() {
    var e = this;
    return i(a().mark((function t() {
      var i, n, r, s;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (e.data.refreshMySubFlag) {
              t.next = 16;
              break
            }
            if (i = [], wx.showToast({
                mask: !0,
                icon: "loading",
                title: "加载中...",
                duration: 8e3
              }), t.prev = 3, !((n = wx.getStorageSync("openID")) && n.length > 0)) {
              t.next = 9;
              break
            }
            return t.next = 8, findMySubList(n);
          case 8:
            i = t.sent;
          case 9:
            t.next = 14;
            break;
          case 11:
            t.prev = 11, t.t0 = t.catch(3), console.error("findMySubList fail", t.t0);
          case 14:
            i && 0 !== i.length ? i instanceof Array && e.setData({
              sublist: i
            }) : e.setData({
              sublist: []
            }), wx.hideToast();
          case 16:
            !1 || (r = wx.getStorageSync("subList"), s = [], r && (s = r.filter((function(e) {
              return e.flightInfo.length > 0
            }))) && s.length > 0 && (!0, wx.setStorageSync("subCount", s.length), wx.setStorageSync("subList", s)));
          case 18:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [3, 11]
      ])
    })))()
  },
  readUserInfo: function(e, t) {
    var a = this;
    if (console.log(507, e, t), e && e.user) {
      var i = e.user,
        n = i.lastNameCn,
        r = i.firstNameCn,
        s = i.lastNameEn,
        o = i.firstNameEn,
        c = i.phoneNo,
        l = i.email,
        h = {};
      h.isLogin = u.default.isLogin(), h.userType = e.userType;
      var f = "";
      if (f = n && r ? n + r : s && o ? s + o : c ? p.default.mobileMask(c) : l ? p.default.emailMask(l) : "微信用户", h.name = f, 4 == h.userType && (e.loginSwitch || (h.gradeInfo = this.findGradeInfoByGrade(e.user.tier.tierName)), t)) {
        var d = {
          cid: e.user.cid
        };
        g.default.queryMemberTier({
          loginIntercept: !1,
          data: d
        }).then((function(e) {
          if (e.data) {
            var t = {
              upgradePointGap: e.data.upgradePointGap ? e.data.upgradePointGap : 0,
              upgradeSegGap: e.data.upgradeSegGap ? e.data.upgradeSegGap : 0,
              requalifyPointGap: e.data.requalifyPointGap ? e.data.requalifyPointGap : 0,
              requalifySegGap: e.data.requalifySegGap ? e.data.requalifySegGap : 0,
              tierName: e.data.tierName
            };
            a.setData({
              ffpMemberTierInfo: t
            })
          }
        })).catch((function(e) {
          console.log(e)
        }))
      }
      var m = !1;
      e.user && e.user.hnaRealNameStatus && "Verified" == e.user.hnaRealNameStatus && (m = !0), this.setData({
        userBasicInfo: h,
        isRealName: m
      })
    }
  },
  menuClick: function(e) {
    var t = e.currentTarget.dataset.item,
      a = {
        link: t.link,
        value: t.val,
        clickAction: t.clickAction,
        isLogin: t.isLogin || ",0",
        detail: t.detail || "",
        name: t.name,
        title: t.title,
        isPrompt: t.isPrompt,
        isRealName: t.isRealName || ""
      };
    try {
      x.globalData.pointReport.track("HU_APP_home_slider_click", {
        HU_APP_title: t.title || "wechat title"
      })
    } catch (e) {
      console.log(e, "point track error")
    }
    var i = this.selectComponent("#error-dialog");
    s.default.menuClick(a, i)
  },
  sortNumber: function(e, t) {
    return e.orderNo - t.orderNo
  },
  getMenuList: function() {
    var e = this;
    return i(a().mark((function t() {
      var i, n, r, o;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return i = e.data.sysScene.name, t.next = 3, s.default.getMenuList("home-xcx", i);
          case 3:
            if ((n = t.sent) && !(!n instanceof Array) && 0 != n.length) {
              t.next = 6;
              break
            }
            return t.abrupt("return");
          case 6:
            for (r = [], o = 0; o < n.length; o += 5) r.push(n.slice(o, o + 5));
            e.setData({
              menuData: r
            });
          case 9:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  getBannerList: function() {
    var e = this;
    return i(a().mark((function t() {
      var i, r, s, o;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return i = [], t.next = 3, (0, n.getBannerList)();
          case 3:
            if ((r = t.sent) && !(!r instanceof Array) && 0 != r.length) {
              t.next = 6;
              break
            }
            return t.abrupt("return");
          case 6:
            if (i = r, (s = k.getCustomMenuList(i, "banner-xcx", "home", e.data.sublist)) && !(s.length <= 0)) {
              t.next = 10;
              break
            }
            return t.abrupt("return");
          case 10:
            s = s.sort(e.sortNumber), o = [], s.forEach((function(e, t) {
              return o.push({
                id: e.val + t,
                name: e.name,
                link: e.link,
                img: e.img,
                title: e.title,
                clickAction: e.clickAction,
                val: e.val,
                isPrompt: e.isPrompt,
                isRealName: e.isRealName || ""
              })
            })), e.setData({
              bannerData: o
            });
          case 14:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  getTmpMenuList: function(e) {
    if (e && e.length && Array.isArray(e)) return e.forEach((function(e) {
      if ("localPage" === e.clickAction) e.link = e.link;
      else if ("other" === e.clickAction) e.link = e.link;
      else if ("h5ShortLink" === e.clickAction) {
        var t = e.link.split("#");
        e.link = "/pages/common/pageH5/pageH5?shortLink=" + encodeURIComponent(t[0]) + "&title=" + e.name, t.length > 1 && (e.link = e.link + "&hash=" + t[1])
      } else "noPage" === e.clickAction ? e.link = "#" : e.link = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e.link) + "&title=" + e.name;
      e.isLogin && -1 != e.isLogin.indexOf("1") && "localPage" !== e.clickAction && "noPage" !== e.clickAction && (-1 != e.link.indexOf("?") ? e.link = e.link + "&isLogin=true" : e.link = e.link + "?isLogin=true")
    })), e
  },
  dealAdvertisingList: function(e, t) {
    var a = this;
    if (e && e.length && t && t.length) {
      var i = t.map((function(t) {
        var i = {
            actName: t
          },
          n = e.filter((function(e) {
            if (e && e.actName === t && "top" === e.actChildType) return !0
          })),
          r = e.filter((function(e) {
            if (e && e.actName === t && "bottom" === e.actChildType && ("11111111" == e.plantform || "10000" == e.plantform || "10010000" == e.plantform)) return !0
          })).slice(0, 3);
        return n && n.length && (i.exclusiveAdvertisingTopBanners = a.getTmpMenuList(n)), r && r.length && (i.exclusiveAdvertisingBottomImgs = a.getTmpMenuList(r)), i.exclusiveAdvertisingTopBanners || i.exclusiveAdvertisingBottomImgs ? i : void 0
      }));
      if (i && i.length) return i.filter((function(e) {
        return e
      }))
    }
  },
  getMembersExclusiveAdvertising: function() {
    var e = this;
    return i(a().mark((function i() {
      var r, s, o, c, l;
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return a.next = 2, (0, n.GetMembersExclusiveAdvertising)();
          case 2:
            return r = a.sent, a.next = 5, (0, n.getAppletConfigs)();
          case 5:
            s = a.sent, o = [], s && s.length && (c = s.find((function(e) {
              if ("VIP_AD" == e.type && "ACT_NAMES" == e.subtype) return e
            }))) && c.val && (o = c.val.split(",")), r && r.length && o.length && (l = e.dealAdvertisingList(t(r), o), e.setData({
              allAdvertisingList: l
            }));
          case 9:
          case "end":
            return a.stop()
        }
      }), i)
    })))()
  },
  getFloatFrameUrl: function() {
    var e = this;
    return i(a().mark((function t() {
      var i, r, s, o, c, l;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return i = [], t.next = 3, (0, n.getFloatFrameUrl)();
          case 3:
            if ((r = t.sent) && !(!r instanceof Array) && 0 != r.length) {
              t.next = 6;
              break
            }
            return t.abrupt("return");
          case 6:
            if (i = r, (s = k.getCustomMenuList(i, "home-xcx", "", null)) && !(s.length <= 0)) {
              t.next = 10;
              break
            }
            return t.abrupt("return");
          case 10:
            for (s = s.sort(e.sortNumber), o = [], c = 0; c < s.length; c++)(l = {}).id = s[c].val, l.name = s[c].name, l.link = s[c].link, l.img = s[c].img, l.title = s[c].title, l.x = parseInt(e.data.windowWidthRpx) - 144 - 32 + "rpx", l.y = parseInt(e.data.windowHeightRpx) - 144 - 30 - parseInt(e.data.tabbarH) - 30 - 214 * c + "rpx", o.push(l);
            o = o.slice(0, 2), e.setData({
              floatFrameUrlData: o
            });
          case 15:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  getSpecilTipList: function() {
    return i(a().mark((function e() {
      return a().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, (0, n.getSpecilTipList)();
          case 2:
            e.sent;
          case 3:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  getProDescList: function() {
    return i(a().mark((function e() {
      return a().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, (0, n.getProDescList)();
          case 2:
            e.sent;
          case 3:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  findGradeInfoByGrade: function(e) {
    var t = l.CARD_GRADE.find((function(t) {
      return t.value == e
    }));
    return t || l.CARD_GRADE.find((function(e) {
      return "STANDARD" == e.value
    }))
  },
  switchTripType: function(e) {
    var t = e.currentTarget.dataset.tripType;
    h.default.setTripType(t), this.setData({
      "flightSearch.tripType": t
    })
  },
  toggleHasChd: function() {
    this.setData({
      "flightSearch.hasChd": !this.data.flightSearch.hasChd
    }), h.default.setHasChd(this.data.flightSearch.hasChd)
  },
  toggleHasInf: function() {
    this.setData({
      "flightSearch.hasInf": !this.data.flightSearch.hasInf
    }), h.default.setHasInf(this.data.flightSearch.hasInf)
  },
  exchangeOrgDst: function() {
    this.animate(".flight-city-change", [{
      scale: [1, 1],
      rotate: 0,
      ease: "linear"
    }, {
      rotate: 90,
      ease: "linear"
    }, {
      rotate: 180,
      ease: "linear"
    }, {
      rotate: 270,
      ease: "linear"
    }, {
      rotate: 360,
      ease: "linear"
    }], 200, function() {}.bind(this)), h.default.exhangeRequestAirlineOrgDst(0), "RT" === this.data.flightSearch.tripType && h.default.exhangeRequestAirlineOrgDst(1), h.default.searchRequestData.searchAirlines.length > 0 && this.setData({
      "flightSearch.orgAirport": h.default.searchRequestData.searchAirlines[0].orgAirport,
      "flightSearch.dstAirport": h.default.searchRequestData.searchAirlines[0].dstAirport
    })
  },
  onAirportSelectClick: function(e) {
    var t = e.currentTarget.dataset.airportType,
      a = this;
    wx.navigateTo({
      url: "/pages/flight/airportSelect?tripType=" + this.data.flightSearch.tripType + "&airportType=" + t + "&searchAirlineIndex=0&showCity=1",
      success: function(e) {
        e.eventChannel && e.eventChannel.on("selectAirport", (function(e) {
          h.default.setAirport(0, t, e), a.initFlightSearchRequest()
        }))
      }
    })
  },
  initFlightSearchRequest: function() {
    if (h.default.initModel(), h.default.searchRequestData.searchAirlines.length > 0 && (h.default.searchRequestData.searchAirlines[0].orgAirport || h.default.searchRequestData.searchAirlines[0].dstAirport)) this.setData({
      "flightSearch.orgAirport": h.default.searchRequestData.searchAirlines[0].orgAirport,
      "flightSearch.dstAirport": h.default.searchRequestData.searchAirlines[0].dstAirport
    });
    else {
      var e = this;
      o.default.getAirportListData().then((function(t) {
        o.default.getLocationAirport(t.airportList).then((function(t) {
          h.default.setAirport(0, "O", t), e.setData({
            "flightSearch.orgAirport": t,
            locationAirport: t
          })
        }))
      })).catch((function(e) {
        console.error("getAirportListData error", e)
      }))
    }
    this.setData({
      "flightSearch.tripType": h.default.searchRequestData.tripType,
      "flightSearch.hasChd": h.default.searchRequestData.hasChd,
      "flightSearch.hasInf": h.default.searchRequestData.hasInf
    }), this.initSearchDate()
  },
  onFlightSearchClick: function() {
    h.default.checkSearchRequest() && wx.navigateTo({
      url: "/subpackages/air/pages/flight/flightList"
    })
  },
  initSearchDate: function() {
    h.default.initModel();
    var e = h.default.searchRequestData.searchAirlines.length > 0 ? h.default.searchRequestData.searchAirlines[0].depDate : "",
      t = null;
    if (e) {
      var a = r.DateUtil.strToDate(e);
      t = r.DateUtil.getDateDetailObj(a)
    }
    var i = h.default.searchRequestData.searchAirlines.length > 1 ? h.default.searchRequestData.searchAirlines[1].depDate : "",
      n = null;
    if (i) {
      var s = r.DateUtil.strToDate(i);
      n = r.DateUtil.getDateDetailObj(s)
    }
    this.setData({
      "flightSearch.depDateObj": t,
      "flightSearch.arrDateObj": n
    })
  },
  goDateSelect: function() {
    wx.navigateTo({
      url: "/pages/flight/priceCalandar"
    })
  },
  backDateSelect: function() {
    wx.navigateTo({
      url: "/pages/flight/priceCalandar?activeTab=D"
    })
  },
  setHomeGray: function(e) {
    var t = this;
    s.default.getAppletCmsConfig(f.default.APPLET_CMS_CONFIG_TYPE.APPLET_BASIC.type, f.default.APPLET_CMS_CONFIG_TYPE.APPLET_BASIC.name.HOME_GRAY).then((function(e) {
      e && "1" == e ? (t.setData({
        homeGray: !0
      }), wx.setTabBarStyle({
        selectedColor: "#999"
      }), wx.setTabBarItem({
        index: 0,
        selectedIconPath: "/images/home/icon_tabbar_homepage_nor@2x.png"
      })) : (t.setData({
        homeGray: !1
      }), wx.setTabBarStyle({
        selectedColor: "#E33B35"
      }), wx.setTabBarItem({
        index: 0,
        selectedIconPath: "/images/home/icon_tabbar_homepage_sel@2x.png"
      }))
    })).catch((function(e) {
      t.setData({
        homeGray: !1
      })
    }))
  },
  onTabItemTap: function(e) {
    this.getWechatUserInfo()
  },
  getWechatUserInfo: function() {
    var e = this;
    u.default.getWechatUserInfo().then((function(t) {
      e.setData({
        wechatUserInfo: t
      })
    })).catch((function(t) {
      e.setData({
        wechatUserInfo: {}
      })
    }))
  },
  refreshWechatUserInfo: function() {
    var e = this;
    u.default.refreshWechatUserInfo().then((function(t) {
      e.setData({
        wechatUserInfo: t
      })
    })).catch((function(e) {}))
  },
  showMoreEvent: function(e) {
    if ("特价机票" == e.detail) {
      var t = JSON.stringify(this.data.specialTicketCity);
      wx.navigateTo({
        url: "/subpackages/discountTicket/pages/index/index?orgAirport=" + t
      })
    }
  },
  onRetry: function() {
    var e = this,
      t = this.data.defaultCity[this.data.cityActive].cityCode;
    setTimeout((function() {
      e.checkSpecialTiket(t)
    }), 1e3)
  },
  getLocation: function() {
    var e = this;
    return i(a().mark((function t() {
      var i, n;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, o.default.getAirportListData();
          case 3:
            return i = t.sent, e.airportList = i.airportList, t.next = 7, o.default.getLocationAirport(i.airportList);
          case 7:
            n = t.sent, e.setData({
              locationAirport: n
            }), t.next = 14;
            break;
          case 11:
            t.prev = 11, t.t0 = t.catch(0), console.error("获取定位城市失败", t.t0);
          case 14:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [0, 11]
      ])
    })))()
  },
  showDefaultCity: function() {
    var e = this.data.defaultCity;
    if (this.data.locationAirport) {
      for (var t = this.queryAirportByCity(this.data.locationAirport), a = null, i = !1, n = -1, r = function(r) {
          if (-1 != (n = e.findIndex((function(e) {
              return e.cityCode == t[r].code
            })))) return i = !0, a = e[n], "break"
        }, s = 0; s < t.length; s++) {
        if ("break" === r(s)) break
      }
      if (!a) {
        i = !1;
        var o = t[Math.floor(Math.random() * t.length)];
        a = {
          cityName: o.city,
          cityCode: o.code,
          isLocation: !0
        }
      }
      if (i) {
        var c = [e[n], e[0]];
        e[0] = c[0], e[n] = c[1], e[0].isLocation = !0, this.setData({
          defaultCity: e.slice(0, -1)
        })
      } else {
        e.unshift(a);
        var l = e.slice(0, -2);
        this.setData({
          defaultCity: l
        })
      }
    } else this.setData({
      defaultCity: e.slice(0, -1)
    })
  },
  checkSpecialTiket: (D = i(a().mark((function t(i, n) {
    var s, o, c, l, u;
    return a().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return (o = (s = {
            service: "reqDomain",
            data: {}
          }).data).org = i, o.airline = "HU", o.type = "LOWFARE", o.pageNo = this.data.specialTicketPage, o.pageSize = "4", o.startDate = r.DateUtil.dateFormat(new Date, "yyyy-MM-dd"), o.endDate = r.DateUtil.nextNDay(new Date, 60, "yyyy-MM-dd"), t.prev = 9, c = [], t.next = 13, d.default.lowFareTicketSearch(s);
        case 13:
          (l = t.sent) && "1000" == l.code ? (c = l.fareVo, this.setData({
            specialTicketData: e(e({}, this.data.specialTicketData), {}, {
              totalPage: l.totalPage
            })
          })) : this.setData({
            specialTicketData: e(e({}, this.data.specialTicketData), {}, {
              ticketList: []
            })
          }), c && c.length ? (u = [], c.forEach((function(e) {
            u.push({
              orgCode: e.org,
              dstCode: e.dst,
              imgUrl: "https://m.hnair.com/res/img/city_s/".concat(e.dst, "@h.jpg"),
              dstDisplayName: e.dstCity,
              orgDisplayName: e.orgCity,
              dstDate: e.date,
              date: e.date,
              lowestPrice: e.amount,
              lowestDiscount: e.discount
            })
          })), this.setData({
            specialTicketData: e(e({}, this.data.specialTicketData), {}, {
              ticketList: n ? this.data.specialTicketData.ticketList.concat(u) : u
            })
          })) : this.setData({
            specialTicketData: e(e({}, this.data.specialTicketData), {}, {
              ticketList: []
            })
          }), t.next = 21;
          break;
        case 18:
          t.prev = 18, t.t0 = t.catch(9), this.setData({
            specialTicketData: e(e({}, this.data.specialTicketData), {}, {
              ticketList: []
            })
          });
        case 21:
        case "end":
          return t.stop()
      }
    }), t, this, [
      [9, 18]
    ])
  }))), function(e, t) {
    return D.apply(this, arguments)
  }),
  onReachBottom: function() {
    if (this.data.specialTicketPage < this.data.specialTicketData.totalPage) {
      var e = parseInt(this.data.specialTicketPage) + 1;
      this.setData({
        specialTicketPage: e + ""
      });
      var t = this.data.defaultCity[this.data.cityActive].cityCode;
      this.checkSpecialTiket(t, !0), this.setData({
        lodeover: !1
      })
    } else this.setData({
      lodeover: !0
    })
  },
  firstProSuccess: function(e) {
    return Promise.all(e.map((function(e) {
      return e.then((function(e) {
        return Promise.reject(e)
      }), (function(e) {
        return Promise.resolve(e)
      }))
    }))).then((function(e) {
      return Promise.reject(e)
    }), (function(e) {
      return Promise.resolve(e)
    }))
  },
  toFlightList: function(e) {
    var t = e.currentTarget.dataset;
    wx.navigateTo({
      url: "/subpackages/air/pages/flight/flightList?searchRequest=OW_" + t.org + "_" + t.dst + "_0_0_" + t.date
    })
  },
  discountImgError: function(t) {
    var a = t.currentTarget.dataset.index;
    this.data.specialTicketData.ticketList[a].imgUrl = "https://m.hnair.com/cms/config/wxlite/coco/static_pics/202504/P020250429546746999452.jpg", this.setData({
      specialTicketData: e(e({}, this.data.specialTicketData), {}, {
        ticketList: this.data.specialTicketData.ticketList
      })
    })
  },
  showPassengerInstructions: function() {
    this.setData({
      showPassengerHelpPopup: !0
    })
  },
  closePassengerHelpPopup: function() {
    this.setData({
      showPassengerHelpPopup: !1
    })
  },
  queryAirportByCity: function(e) {
    e.city = e.city || e.cityName;
    var t = [];
    return e.city && function(t, a) {
      var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "startsWith",
        r = [];
      return t.map((function(t) {
        (t[i] && t[i].toUpperCase())[n](e.city) ? a.push(t): r.push(t)
      })), r
    }(this.airportList, t, "displayName", "includes"), t = t.filter((function(e) {
      return "0" != e.siteType
    }))
  },
  switchTabUser: function() {
    wx.switchTab({
      url: "/pages/user/index/index"
    })
  },
  onPageScroll: function(e) {
    var t = e.scrollTop / 50;
    this.setData({
      isPageScroll: t >= 1
    })
  }
});