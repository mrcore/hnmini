var e = function(e, t, o, n) {
    return new(o || (o = Promise))((function(i, a) {
      function r(e) {
        try {
          l(n.next(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        try {
          l(n.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function l(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(r, s)
      }
      l((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var o, n, i, a, r = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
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
          for (; r;) try {
            if (o = 1, n && (i = 2 & a[0] ? n.return : a[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, a[1])).done) return i;
            switch (n = 0, i && (a = [2 & a[0], i.value]), a[0]) {
              case 0:
              case 1:
                i = a;
                break;
              case 4:
                return r.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                r.label++, n = a[1], a = [0];
                continue;
              case 7:
                a = r.ops.pop(), r.trys.pop();
                continue;
              default:
                if (!(i = r.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  r = 0;
                  continue
                }
                if (3 === a[0] && (!i || a[1] > i[0] && a[1] < i[3])) {
                  r.label = a[1];
                  break
                }
                if (6 === a[0] && r.label < i[1]) {
                  r.label = i[1], i = a;
                  break
                }
                if (i && r.label < i[2]) {
                  r.label = i[2], r.ops.push(a);
                  break
                }
                i[2] && r.ops.pop(), r.trys.pop();
                continue
            }
            a = t.call(e, r)
          } catch (e) {
            a = [6, e], n = 0
          } finally {
            o = i = 0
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
var o = require("@tencent/storex"),
  n = require("../../libs/cgi"),
  i = require("../../viewModels/liveRooms/liveRoomsVm"),
  a = require("../../libs/reporter"),
  r = require("../../libs/eventCenter"),
  s = require("../../libs/authorize"),
  l = require("../../viewModels/coupon/couponBaseVM"),
  u = require("../../config/global"),
  c = require("../../libs/appWx"),
  h = require("../../libs/actionReport/commonReport"),
  d = require("../../libs/util"),
  p = require("../../viewModels/offlineVM"),
  g = h.default.getLogidReporter(23872),
  m = new l.default,
  f = new i.default,
  v = {
    1: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=",
    2: "plugin-private://wx34345ae5855f892d/pages/couponDetail/couponDetail?couponId=",
    3: "plugin-private://wx34345ae5855f892d/pages/recommend/recommend?planId="
  },
  b = new o.Storex({
    name: "homeContent",
    state: {
      room: null,
      hasLiveRoom: !1,
      roomNum: 0,
      hasProductList: !1,
      coupons: []
    },
    mutations: {
      updateHomeContent: function(e, t) {
        var o = e.state;
        if (t)
          for (var n in t) o[n] = t[n]
      }
    }
  }),
  w = 0,
  L = !0,
  R = 9999,
  y = 9999,
  D = !1,
  T = 0;
Component({
  behaviors: [o.StoreBehavior],
  options: {
    styleIsolation: "isolated"
  },
  properties: {
    liveBgOpacity: {
      type: Number,
      value: 1
    },
    billboardsInfo: {
      type: Object,
      value: {}
    },
    acct: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    currentTab: "0",
    navtab: [{
      id: "0",
      text: "推荐"
    }, {
      id: "1",
      text: "商品"
    }],
    hasLiveRoom: !1,
    room: {},
    roomNum: 0,
    tabBottom: [!1, !1],
    initLiveRoomError: !1,
    roomLoading: !0,
    productListLoading: !0,
    contentLoading: !0,
    pullDownTrigger: !1,
    hasAuth: !1,
    openCouponDialog: !1,
    isLivingNow: !1,
    announcement: "",
    announcementTxt: "",
    banners: [],
    picSize: 1,
    shopTipsWidth: 0,
    screenWidth: 0,
    announceLen: 0,
    swiperCurrent: 0,
    checkResult: 0,
    scrollTop: 0,
    navbarHeight: 0,
    tabBarHeight: 0,
    showTopComp: !1,
    shopTipLiveWrpHeight: 0,
    viewOpacity: 1,
    isAutoPlay: !0,
    bannerScroll: 999,
    migrationData: {
      appid: "",
      isSet: !1
    },
    showOfflineBlock: !1
  },
  lifetimes: {
    attached: function() {
      return e(this, void 0, void 0, (function() {
        var e, o, n = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return console.log("home attached>>>>"), [4, p.default.getOfflineInfo()];
            case 1:
              return t.sent(), this.getMigrationGuide(), e = getCurrentPages(), console.log("执行时机showOfflineBlock", p.default.isShowOfflineBlock()), this.setData({
                topScroll: y,
                shopTipLiveWrpHeight: T,
                isAutoPlay: 1 === (null == e ? void 0 : e.length),
                showOfflineBlock: p.default.isShowOfflineBlock()
              }), b.state.hasProductList && b.state.hasLiveRoom && this.setData({
                room: b.state.room,
                hasLiveRoom: !0,
                contentLoading: !1,
                roomNum: b.state.roomNum
              }), this.getRoom(), r.default.trigger("loadHomeProductList"), o = this, wx.getSystemInfo({
                success: function(e) {
                  var t = !!(e.system.toLowerCase().search("ios") + 1),
                    n = 188 * (e.windowWidth / 750);
                  o.setData({
                    navbarHeight: e.statusBarHeight + (t ? 44 : 48),
                    screenWidth: e.screenWidth,
                    tabBarHeight: n
                  })
                }
              }), this.getShopCoupons(), r.default.listen("doubleTaptoTop", (function() {
                console.log("double tap home"), n.setData({
                  scrollTop: 0
                })
              })), [2]
          }
        }))
      }))
    }
  },
  pageLifetimes: {
    hide: function() {
      console.log("home hide>>>>"), this.setData({
        isAutoPlay: !1
      })
    },
    show: function() {
      console.log("home show>>>>"), this.setData({
        isAutoPlay: !0
      })
    }
  },
  observers: {
    billboardsInfo: function(e) {
      var t;
      if ("{}" !== JSON.stringify(e)) {
        var o = e.announcement,
          n = e.onlineBannerInfo,
          i = e.checkResult,
          a = void 0 === i ? 0 : i,
          r = null === (t = null == n ? void 0 : n[0]) || void 0 === t ? void 0 : t.percentage,
          s = "公告：" + o;
        this.setData({
          announcement: o,
          announcementTxt: s,
          banners: n,
          picSize: r,
          announceLen: d.len(s),
          checkResult: a
        })
      }
    }
  },
  methods: {
    goToNewShop: function() {
      var e = this.data.migrationData,
        t = e.appid,
        o = void 0 === t ? "" : t,
        n = e.promptType,
        i = "即将打开其他小程序",
        a = o,
        r = "";
      1 === (void 0 === n ? 0 : n) && (i = "即将打开其他店铺", a = "wxca8d4b8e8feedc2a", r = "/subpackages/home/pages/home/home?realappid=" + o + "&from=minishop"), wx.showModal({
        content: i,
        confirmText: "允许",
        success: function(e) {
          e.confirm && wx.navigateToMiniProgramDirectly({
            appId: a,
            path: r
          })
        }
      })
    },
    getMigrationGuide: function() {
      return e(this, void 0, void 0, (function() {
        var e;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, n.default.GetMigrationGuide()];
            case 1:
              return (e = t.sent()).data && this.setData({
                migrationData: e.data
              }), [2]
          }
        }))
      }))
    },
    passProductListTop: function(e) {
      var t, o = (null === (t = e.detail) || void 0 === t ? void 0 : t.detail).top;
      D || (R = o, D = !0, this.getLineAreaHeight(), this.getBannerScrollTop())
    },
    getBannerScrollTop: function() {
      var e = this;
      this.createSelectorQuery().select("#bannerSwiper").boundingClientRect((function(t) {
        var o;
        if (t) {
          console.log("#bannerSwiper", t);
          var n = t.top,
            i = t.height;
          e.setData({
            bannerScroll: n + i - (null === (o = e.data) || void 0 === o ? void 0 : o.navbarHeight)
          })
        }
      })).exec()
    },
    getLineAreaHeight: function() {
      var e = this;
      this.createSelectorQuery().select("#shopTipLiveWrp").boundingClientRect((function(t) {
        t && (console.log("#shopTipLiveWrp", t.height), T = t.height + e.data.navbarHeight, y = T - e.data.navbarHeight, e.setData({
          topScroll: y,
          shopTipLiveWrpHeight: T
        }))
      })).exec()
    },
    _bannerReport: function(e, t) {
      g({
        bannerid: t,
        action: e
      })
    },
    bannerChange: function(e) {
      console.log(">>>>bannerChange");
      var t = e.detail.current;
      this.setData({
        swiperCurrent: t
      });
      var o = this.data.banners[t];
      if (o) {
        var n = o.bannerId;
        this._bannerReport(1, n)
      }
    },
    showDialog: function() {
      this.data.announceLen < 50 || this.triggerEvent("showDialog")
    },
    store: function() {
      return b
    },
    handleTapBanner: function(e) {
      var t, o = (null === (t = null == e ? void 0 : e.currentTarget) || void 0 === t ? void 0 : t.dataset).banner,
        n = o.linkId,
        i = o.type,
        a = o.bannerId;
      this._bannerReport(2, a);
      var r = v[Number(i)];
      if (r && "0" !== n) {
        var s = r + n;
        c.default.getAppWx().navigateTo({
          url: s,
          success: function() {},
          fail: function(e) {
            console.log("跳转banner失败", e)
          }
        })
      }
    },
    getRoom: function() {
      return e(this, void 0, void 0, (function() {
        var e, o, i;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), f.reset(), [4, n.default.batchGetLiveRooms({
                start: 0
              })];
            case 1:
              if (0 !== (e = t.sent()).errcode) throw a.reporter.addReport({
                event_name: "getRoomsError",
                key: "errcode",
                detail: {
                  errcode: e.errcode,
                  livePlayerVersion: u.default.livePlayerVersion
                }
              }), a.reporter.send(), new Error(e.errmsg);
              return e.total ? (o = e.rooms, f.updateLiveRomms(o), f.start += 10, f.total = e.total, this.setData({
                room: f.roomsView[0],
                roomNum: f.availableNum,
                roomLoading: !1,
                hasLiveRoom: f.availableNum > 0,
                isLivingNow: f.isLivingNow
              }), b.commit("updateHomeContent", {
                hasLiveRoom: f.availableNum > 0,
                room: f.roomsView[0],
                roomNum: f.availableNum
              })) : (this.setData({
                hasLiveRoom: !1,
                roomLoading: !1
              }), b.commit("updateHomeContent", {
                hasLiveRoom: !1
              })), [3, 3];
            case 2:
              return i = t.sent(), this.setData({
                hasLiveRoom: !1,
                roomLoading: !1
              }), b.commit("updateHomeContent", {
                hasLiveRoom: !1
              }), console.error("[home get room err]", i), [3, 3];
            case 3:
              return this.data.roomLoading || this.data.productListLoading || (this.setData({
                contentLoading: !1
              }), this.triggerEvent("hasLiveRoom", {
                hasLiveRoom: this.data.hasLiveRoom
              })), [2]
          }
        }))
      }))
    },
    getAnnouncementWidth: function() {
      var e = this;
      console.log("shopTips 123", this.data.screenWidth), this.createSelectorQuery().select("#shopTips").boundingClientRect((function(t) {
        t && (console.log("#shopTips", t.width), e.setData({
          shopTipsWidth: t.width
        }))
      })).exec()
    },
    getShopCoupons: function() {
      return e(this, void 0, void 0, (function() {
        var e, o, i;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, n.default.getShopCoupons({
                promoteTypeList: [1, 7, 8]
              })];
            case 1:
              return 0 !== (e = t.sent()).errcode ? (a.reporter.addReport({
                event_name: "getShopCouponsError",
                key: "errcode",
                detail: {
                  resp: e
                }
              }), a.reporter.send()) : (o = [], e.coupons && (o = m.getUserCouponInfo(e)), this.setData({
                coupons: o
              }), console.log("coupons", o)), [3, 3];
            case 2:
              return i = t.sent(), a.reporter.addReport({
                event_name: "getShopCouponsError",
                key: "catchError",
                detail: {
                  errcode: i
                }
              }), a.reporter.send(), console.log("error", i), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    updateCouponReviceStatus: function() {
      this.getShopCoupons()
    },
    _checkHasAuth: function() {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          switch (e.label) {
            case 0:
              return this.data.hasAuth ? [3, 2] : [4, s.default.checkHasAuth()];
            case 1:
              e.sent() || this.setData({
                authDialogOpen: !0
              }), e.label = 2;
            case 2:
              return [2]
          }
        }))
      }))
    },
    onTapShowAllCouponBtn: function() {
      this.setData({
        openCouponDialog: !0
      })
    },
    onSelectTab: function(e) {
      var t = e.detail.tab.id;
      this.setData({
        currentTab: t
      })
    },
    onLoadingChange: function(e) {
      var t = e.detail,
        o = t.productListLoading,
        n = t.hasProductList;
      this.setData({
        productListLoading: o
      }), b.commit("updateHomeContent", {
        hasProductList: n
      }), this.data.roomLoading || this.data.productListLoading || (this.setData({
        contentLoading: !1
      }), this.triggerEvent("hasLiveRoom", {
        hasLiveRoom: this.data.hasLiveRoom
      }))
    },
    onRefresherRefresh: function() {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, Promise.all([r.default.trigger("loadHomeProductList"), this.getRoom()])];
            case 1:
              return e.sent(), this.setData({
                pullDownTrigger: !1
              }), [2]
          }
        }))
      }))
    },
    onScrollToLower: function() {
      console.log("homeContent onReachBottom")
    },
    onScroll: function(e) {
      var t = e.detail.scrollTop,
        o = this.data,
        n = o.showTopComp,
        i = o.bannerScroll,
        a = R + 800;
      console.log("show scroll home", t, a), t >= a ? n || this.setData({
        showTopComp: !0
      }) : n && this.setData({
        showTopComp: !1
      }), this.setData({
        isAutoPlay: !!(t < i)
      }), r.default.trigger("onPageScroll", -1, e.detail);
      var s = L ? 150 : 300;
      console.log("ddtest", t, w), t - w < s || r.default.trigger("onReachBottom")
    },
    resetScrollTop: function() {
      w -= 1e3
    },
    onResetBottom: function() {
      console.log("onReachBottom onResetBottom>>>"), w = 0, L = !0
    }
  }
});