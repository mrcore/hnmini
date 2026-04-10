var e = require("../../@babel/runtime/helpers/toConsumableArray"),
  t = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../@babel/runtime/helpers/asyncToGenerator"),
  a = l(require("../../utils/cmsUtil")),
  r = l(require("../../utils/util")),
  i = l(require("../../utils/constant")),
  s = l(require("../../utils/CacheUtil")),
  c = require("../../base/requests/cmsReqs");

function l(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var u, o, f = getApp();
Page({
  data: {
    opice: "rgba(250,250,250,0)",
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0,
    serviceList: {},
    tabActiveIndex: 0,
    scrollActiveId: "",
    servicehallBanner: [],
    isTabScroll: !1
  },
  onLoad: function(e) {
    this.getBannerList();
    var t = 750 / f.globalData.systemInfo.windowWidth,
      n = f.globalData.tabbarH * t,
      a = f.globalData.tabTop * t;
    this.setData({
      tabbarHRpx: n,
      tabTopRpx: a
    })
  },
  onShow: function() {
    "function" == typeof this.getTabBar && this.getTabBar((function(e) {
      e.setData({
        selected: 2
      })
    })), this.getMenuList()
  },
  getBannerList: function() {
    var e = this;
    return n(t().mark((function n() {
      var a, i;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, (0, c.getBannerList)();
          case 2:
            if ((a = t.sent) && !(!a instanceof Array) && 0 != a.length) {
              t.next = 5;
              break
            }
            return t.abrupt("return");
          case 5:
            i = r.default.getCustomMenuList(a, "service-hall"), e.setData({
              servicehallBanner: i
            });
          case 7:
          case "end":
            return t.stop()
        }
      }), n)
    })))()
  },
  getMenuList: function() {
    var r = this;
    return n(t().mark((function n() {
      var c, l, u, o, f;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, a.default.getMenuList("service-hall");
          case 2:
            return c = t.sent, l = s.default.getSync(i.default.SERVICE_HALL_RECENTLY_MORE) || [], t.next = 6, a.default.getRecentlyMenuListByTag(l);
          case 6:
            u = t.sent, o = r.data.servicehallBanner, f = (f = (f = JSON.parse(JSON.stringify(i.default.SERVICE_LIST))).map((function(t) {
              var n = c.filter((function(e) {
                  return e.subtype === t.type
                })),
                a = o.find((function(e) {
                  return e.subtype === t.type
                }));
              return "service-zjfw" == t.type ? t.list = u && u.length ? e(u) : [] : t.list = n, a && (t.banner = a), t
            }))).filter((function(e) {
              return "service-zjfw" == e.type || e.list.length
            })), r.setData({
              serviceList: f
            });
          case 12:
          case "end":
            return t.stop()
        }
      }), n)
    })))()
  },
  halltabSelect: function(e) {
    var t = this,
      n = e.currentTarget.dataset.index;
    this.setData({
      isTabScroll: !0,
      tabActiveIndex: n,
      scrollActiveId: "service-item-" + n
    }), setTimeout((function() {
      t.setData({
        isTabScroll: !1
      })
    }), 500)
  },
  menuClick: (o = n(t().mark((function e(n) {
    var r, i, s, l, u, o;
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          r = n.currentTarget.dataset.data, i = n.currentTarget.dataset.type, -1 == ["banner"].indexOf(i) && this.updateRecentlyService(r), s = {
            link: r.link,
            value: r.val,
            clickAction: r.clickAction,
            isLogin: r.isLogin,
            detail: r.detail,
            name: r.name,
            title: r.title,
            isPrompt: r.isPrompt,
            isRealName: r.isRealName || ""
          };
          try {
            f.globalData.pointReport.track("HU_APP_common_service_clicks", {
              HU_APP_name: r.name,
              HU_APP_id: r.val,
              HU_APP_type: r.type,
              HU_APP_sub_type: r.subtype
            })
          } catch (e) {
            console.log(e, "point track error")
          }
          if (l = this.selectComponent("#dialog"), !(["S_LXXX", "H_LXXX"].indexOf(s.value) > -1 && "h5Page" == s.clickAction)) {
            e.next = 14;
            break
          }
          return e.next = 9, (0, c.getNetWorkTips)();
        case 9:
          u = e.sent, o = null == u ? void 0 : u.find((function(e) {
            return "travelInfo" == e.val
          })), l.show({
            text: o.richText + "<br>" + o.link,
            isShowClose: !1,
            isShowHead: !0,
            title: "温馨提示",
            btns: {
              noBtn: {
                text: "小程序阅读",
                icon: !1,
                cbk: function() {
                  a.default.menuClick(s)
                }
              },
              okBtn: {
                text: "复制",
                cbk: function() {
                  wx.setClipboardData({
                    data: o.link,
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
          }), e.next = 15;
          break;
        case 14:
          a.default.menuClick(s, l);
        case 15:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function(e) {
    return o.apply(this, arguments)
  }),
  bindscroll: function() {
    if (!this.data.isTabScroll) {
      var e = this;
      wx.createSelectorQuery().selectAll(".service-hall-content").boundingClientRect((function(t) {
        for (var n = 1 / 0, a = "", r = 0; r < t.length; r++) {
          var i = t[r];
          Math.abs(i.top) < n && (n = Math.abs(i.top), a = i.id.split("-")[2])
        }
        e.setData({
          tabActiveIndex: a
        })
      })).exec()
    }
  },
  onShareAppMessage: function() {
    return {
      promise: a.default.pageShareSetting()
    }
  },
  onShareTimeline: function() {
    return a.default.getPageShareTimelineSetting()
  },
  updateRecentlyService: (u = n(t().mark((function e(n) {
    var r, c, l, u, o;
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return r = s.default.getSync(i.default.SERVICE_HALL_RECENTLY_MORE) || [], e.next = 3, a.default.getRecentlyMenuListByTag(r);
        case 3:
          c = e.sent, l = this.data.serviceList, u = l.find((function(e) {
            return "service-zjfw" == e.type
          })), c && c.length ? (-1 != (o = c.findIndex((function(e) {
            return e.val == n.val && e.name == n.name
          }))) && c.splice(o, 1), c.unshift(n), s.default.set(i.default.SERVICE_HALL_RECENTLY_MORE, c.slice(0, 6)), u.list = c.slice(0, 6)) : (s.default.set(i.default.SERVICE_HALL_RECENTLY_MORE, [n]), u.list = [n]), this.setData({
            serviceList: l
          });
        case 8:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function(e) {
    return u.apply(this, arguments)
  })
});