var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  t = i(require("../../../utils/constant")),
  r = require("../../../base/requests/flyReqs.js"),
  s = require("../../../utils/dateutil.js"),
  n = i(require("../../../utils/loginUtils.js"));

function i(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = getApp();
Page({
  data: {
    isLogin: !1,
    cid: "",
    showHelp: !1,
    startDate: "",
    pageIndex: 1,
    pageSize: 10,
    tripsList: [],
    loadIndex: 0,
    pageInfo: {},
    hasMoreData: !0,
    isRefreshing: !1,
    isLoadingMoreData: !1,
    isBackFromLogin: !1,
    isBackFromCheckRealName: !1,
    isCheckedRealName: !1,
    idNo: "",
    isErrorPage: !1,
    errorPageMessage: "查询失败",
    today: s.DateUtil.dateFormat(new Date, "yyyy-MM-dd"),
    tipsType: 0,
    opice: "rgba(250,250,250,1)",
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0
  },
  onLoad: function(r) {
    var s = this;
    return a(e().mark((function a() {
      var r, i, c, u, g;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            s.setData({
              cid: n.default.getUserCid()
            }), (r = wx.getStorageSync(t.default.CHECK_REALNAME_KEY)) && s.setData({
              isCheckedRealName: r.isCheckedRealName || !1,
              idNo: r.idNo || ""
            }), i = o.globalData.systemInfo.windowWidth, c = 750 / i, u = o.globalData.tabbarH * c, g = o.globalData.tabTop * c, s.setData({
              height: o.globalData.clientHeight3,
              tabTop: o.globalData.tabTop,
              tabbarH: o.globalData.tabbarH,
              tabbarHRpx: u,
              tabTopRpx: g
            });
          case 8:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  onShow: function() {
    var t = this;
    return a(e().mark((function a() {
      var r, s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, n.default.checkLoginStatus();
          case 2:
            if (r = e.sent, !(s = r.isLogin) && !t.data.isCheckedRealName) {
              e.next = 9;
              break
            }
            return t.setData({
              tripsList: [],
              pageIndex: 1,
              loadIndex: 0
            }), e.next = 8, t.queryTrips(t.data.pageIndex);
          case 8:
            wx.stopPullDownRefresh();
          case 9:
            if (!t.data.isBackFromLogin && !t.data.isBackFromCheckRealName) {
              e.next = 12;
              break
            }
            return e.next = 12, t.onLoad();
          case 12:
            t.setData({
              isBackFromLogin: !1,
              isBackFromCheckRealName: !1,
              isLogin: s,
              tipsType: 0
            });
          case 13:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  navigateCustomer: function() {
    wx.navigateTo({
      url: "/pages/user/service/index"
    })
  },
  onReady: function() {
    this.setData({
      op: 1,
      mr: 0
    })
  },
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {
    var t = this;
    return a(e().mark((function a() {
      var r, s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!t.data.isRefreshing && !t.data.isLoadingMoreData && 0 == t.data.tipsType) {
              e.next = 2;
              break
            }
            return e.abrupt("return");
          case 2:
            return e.next = 4, n.default.checkLoginStatus();
          case 4:
            if (r = e.sent, s = r.isLogin, t.setData({
                isLogin: s
              }), !s && !t.data.isCheckedRealName) {
              e.next = 12;
              break
            }
            return t.setData({
              tripsList: [],
              loadIndex: 0
            }), e.next = 11, t.queryTrips(1);
          case 11:
            wx.stopPullDownRefresh();
          case 12:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  onReachBottom: function() {
    if (!this.data.isRefreshing && !this.data.isLoadingMoreData && this.data.hasMoreData) {
      var e = this.data.pageIndex + 1;
      this.queryTrips(e)
    }
  },
  onShareAppMessage: function() {},
  onPageScroll: function() {},
  onResize: function() {},
  onTabItemTap: function(e) {},
  viewTap: function() {
    this.setData({
      text: "Set some data for updating view."
    }, (function() {}))
  },
  showHelp: function() {
    var e = "";
    e = this.data.isLogin ? "1、当前页面仅展示金鹏会员档案中绑定证件或微信实名认证通过的本人大陆身份证号对应的待出行行程。\r\n2、您购买的以下行程出票成功5分钟后将在行程页面展示：\r\n1）海南航空、大新华航空客票行程\r\n2）通过海南航空官网、移动端、线下渠道购买的客票行程\r\n3）由海南航空、大新华航空实际承运的客票行程\r\n3、如预订的行程未显示，可前往“我的-订单管理”中查看订单是否已成功下单。\r\n4、您在非官网、移动端渠道购买的非海南航空、非大新华航空承运的不定期客票行程，可通过原购票渠道咨询了解。\r\n" : "暂只支持使用本人中国居民身份证实名获取", this.setData({
      showHelp: !0
    }), wx.showModal({
      title: "",
      content: e,
      showCancel: !1,
      confirmText: "知道了",
      confirmColor: "#f12f3e"
    })
  },
  showTripsTips: function() {
    this.setData({
      tipsType: 1
    })
  },
  showNonscheduledTips: function() {
    this.setData({
      tipsType: 2
    })
  },
  handleCloseBtn: function() {
    this.setData({
      tipsType: 0
    })
  },
  hideHelp: function() {
    this.setData({
      showHelp: !1
    })
  },
  queryTrips: function(t) {
    var n = this;
    return a(e().mark((function a() {
      var i, o, c, u;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return wx.showLoading({
              title: "行程加载中..."
            }), n.setData({
              isRefreshing: !0,
              isLoadingMoreData: !0,
              isErrorPage: !1
            }), i = {
              source: "JOURNEY_HISTORY",
              pageIndex: t,
              pageSize: n.data.pageSize
            }, e.next = 5, (0, r.getJourney)(i).catch((function(e) {
              console.log("err:", e)
            }));
          case 5:
            (o = e.sent) && o.success && o.data && o.data.passengers && o.data.passengers.item ? (c = o.data.passengers.item || [], u = [], c.forEach((function(e, a) {
              var t = e.goTrip.flightInfos[0];
              t.orgDateCn = t.orgDate && s.DateUtil.dateFormat(s.DateUtil.StringToDateNew(t.orgDate, "-"), "yyyy年MM月dd日"), t.orgDateTf = t.orgDate && t.orgDate.replace(/-/g, "/"), u.push(t)
            })), o.page && n.setData({
              pageIndex: o.page.currentPage,
              hasMoreData: t < o.page.pageCount
            }), n.setData({
              loadIndex: n.data.tripsList.length,
              tripsList: n.data.tripsList.concat(u),
              op: 0,
              mr: -50,
              pageInfo: o.page || {}
            }), n.onReady()) : o && !o.success ? n.setData({
              isErrorPage: !0,
              errorPageMessage: o.errorMessage || "未知错误"
            }) : n.setData({
              isErrorPage: !0,
              errorPageMessage: "连接超时"
            }), n.setData({
              isLoadingMoreData: !1,
              isRefreshing: !1,
              today: s.DateUtil.dateFormat(new Date, "yyyy-MM-dd")
            }), wx.hideLoading({
              success: function(e) {}
            });
          case 9:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  goTripDetail: function(e) {
    var a = e.currentTarget.dataset.index;
    wx.navigateTo({
      url: "/pages/fly/historyDetail/index?tripData=" + encodeURIComponent(JSON.stringify(this.data.tripsList[a]))
    })
  },
  login: function(e) {
    this.setData({
      isBackFromLogin: !0
    }), wx.navigateTo({
      url: "/pages/login/index"
    })
  },
  customData: {
    hi: "MINA"
  }
});