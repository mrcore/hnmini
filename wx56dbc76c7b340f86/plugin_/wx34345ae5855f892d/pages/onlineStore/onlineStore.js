var e = function(e, t, o, a) {
    return new(o || (o = Promise))((function(r, n) {
      function i(e) {
        try {
          c(a.next(e))
        } catch (e) {
          n(e)
        }
      }

      function s(e) {
        try {
          c(a.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function c(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(i, s)
      }
      c((a = a.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var o, a, r, n, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function s(n) {
      return function(s) {
        return function(n) {
          if (o) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (o = 1, a && (r = 2 & n[0] ? a.return : n[0] ? a.throw || ((r = a.return) && r.call(a), 0) : a.next) && !(r = r.call(a, n[1])).done) return r;
            switch (a = 0, r && (n = [2 & n[0], r.value]), n[0]) {
              case 0:
              case 1:
                r = n;
                break;
              case 4:
                return i.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                i.label++, a = n[1], n = [0];
                continue;
              case 7:
                n = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  i = 0;
                  continue
                }
                if (3 === n[0] && (!r || n[1] > r[0] && n[1] < r[3])) {
                  i.label = n[1];
                  break
                }
                if (6 === n[0] && i.label < r[1]) {
                  i.label = r[1], r = n;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(n);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            n = t.call(e, i)
          } catch (e) {
            n = [6, e], a = 0
          } finally {
            o = r = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../libs/cgi"),
  a = require("../../behaviors/reachBottom"),
  r = require("../../behaviors/scroll"),
  n = require("../../behaviors/commonBehavior"),
  i = require("../../libs/eventCenter"),
  s = require("../../libs/actionReport/commonReport"),
  c = require("../../libs/reporter"),
  u = require("../../config/pluginDevConfig"),
  d = require("../../libs/util"),
  l = require("../../viewModels/shoppingCartVM"),
  h = require("../../libs/request/productMinorRequest/cgi"),
  f = require("../../stores/acctInfoStore"),
  p = s.default.getLogidReporter(23162),
  g = s.default.getLogidReporter(23197);
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [n.default, a.default, r.default],
  properties: {
    payScoreAuth: {
      type: Boolean,
      value: !1
    },
    payscorePath: {
      type: String,
      value: ""
    },
    offlineStoreInfo: {
      type: Object,
      value: {}
    },
    offlineTemplate: {
      type: Object,
      value: {}
    },
    billboardsInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    tabbar: [{
      id: "0",
      text: "首页",
      icon: "tab-icon_home",
      widgetId: "bottom_tab_home"
    }, {
      id: "1",
      text: "分类",
      icon: "tab-icon_category",
      widgetId: "bottom_tab_category"
    }, {
      id: "2",
      text: "购物袋",
      icon: "tab-icon_cart",
      widgetId: "bottom_tab_shoppingCart",
      num: 0
    }, {
      id: "3",
      text: "我",
      icon: "tab-icon_me",
      widgetId: "bottom_tab_self"
    }],
    showTabbar: !1,
    initLiveRoomError: !1,
    isLivingNow: !1,
    roomNum: 0,
    currentTab: "0",
    shopInfo: {
      name: "",
      headImg: "",
      introduction: ""
    },
    userInfo: {
      headImg: "",
      nickName: ""
    },
    navBgColor: "transparent",
    navTextColor: "rgba(0,0,0,1)",
    scrollClass: "scrollTop",
    liveBgOpacity: 1,
    windowWidth: 0,
    hasLiveRoom: !1,
    authDialogOpen: !1,
    hasAuth: !1,
    loadingCat: !1,
    isDecorationHome: !1,
    isDecorationCate: !1,
    acct: !1,
    _pageName: "home",
    showStoreInfo: !1,
    isHalfPage: !1
  },
  observers: {
    num: function() {}
  },
  detached: function() {
    i.default.remove("onReachBottom"), i.default.remove("onPageScroll")
  },
  pageLifetimes: {
    show: function() {
      this.initData(), s.default.visitStart = Date.now()
    },
    hide: function() {
      var e, t = this,
        o = null === (e = this.data.tabbar.find((function(e) {
          return e.id === t.data.currentTab
        }))) || void 0 === e ? void 0 : e.widgetId;
      g({
        pageName: o,
        duration: Date.now() - s.default.visitStart
      }), s.default.visitStart = Date.now()
    }
  },
  lifetimes: {
    attached: function() {
      return e(this, void 0, void 0, (function() {
        var e, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return console.log("[online home] attached", u.default.decorationPage), u.default.isDecoration && u.default.isAsync ? [4, u.default.decorationPage] : [3, 2];
            case 1:
              return e = t.sent(), [3, 3];
            case 2:
              e = u.default.decorationPage, t.label = 3;
            case 3:
              return console.log("[online home] attached>>>", e), this.getShopCenter(), this.initData(), [4, f.default.getAcctInfo()];
            case 4:
              return o = t.sent(), this.setData({
                windowWidth: wx.getSystemInfoSync().windowWidth,
                navBgColor: !u.default.isDecoration && "0" === this.data.currentTab && this.data.hasLiveRoom ? "transparent" : "rgba(237,237,237,1)",
                isDecorationHome: u.default.isDecoration && e.home,
                isDecorationCate: u.default.isDecoration && e.category,
                isHalfPage: d.checkIsHalfPage(),
                acct: 1 === o.acctClose
              }), wx.setBackgroundColor({
                backgroundColorTop: "#000",
                backgroundColorBottom: "#ededed"
              }), this.getUserCenter(), s.default.visitStart = Date.now(), [2]
          }
        }))
      }))
    },
    detached: function() {
      i.default.remove("onReachBottom"), i.default.remove("onPageScroll")
    }
  },
  methods: {
    initData: function() {
      try {
        u.default.isDecoration && d.updatePackage("home"), this.loadCategory(), this.getShoppingCartCount()
      } catch (e) {
        console.log(e)
      }
    },
    onTapShowStoreInfo: function() {
      console.log("onTapShowStoreInfo", this.data.offlineStoreInfo), this.data.offlineStoreInfo && this.setData({
        showStoreInfo: !0
      })
    },
    updateShopPlugin: function(e) {
      console.log("第三方插件触发事件----\x3e小商店", e.detail)
    },
    onShareAppMessage: function() {},
    onSelectTab: function(e) {
      var t, o, a = e.detail.id,
        r = this.data.currentTab;
      this.setData({
        currentTab: a,
        navBgColor: !u.default.isDecoration && "0" === a && this.data.hasLiveRoom ? "transparent" : "rgba(237,237,237,1)",
        liveBgOpacity: 1
      }), this.loadCategory(!1);
      var n = null === (t = this.data.tabbar.find((function(e) {
          return e.id === a
        }))) || void 0 === t ? void 0 : t.widgetId,
        i = null === (o = this.data.tabbar.find((function(e) {
          return e.id === r
        }))) || void 0 === o ? void 0 : o.widgetId;
      p({
        widgetId: n
      }), g({
        pageName: i,
        duration: Date.now() - s.default.visitStart
      }), s.default.visitStart = Date.now()
    },
    getShopCenter: function() {
      return e(this, void 0, void 0, (function() {
        var e, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, h.GetShopCenter()];
            case 1:
              return 0 !== (e = t.sent()).errcode ? (wx.showToast({
                title: e.errmsg || "获取店铺信息失败，errcode:" + e.errcode,
                icon: "none",
                duration: 2e3
              }), c.reporter.addReport({
                event_name: "getShopCenterError",
                key: "errcode",
                err_code: e.errcode,
                detail: {
                  resp: e
                }
              }), c.reporter.send()) : (this.setData({
                "shopInfo.headImg": e.headImg,
                "shopInfo.name": e.name,
                "shopInfo.introduction": e.introduction
              }), e.wxproductRegisterType && 1 === e.wxproductRegisterType && (console.log("set storage isPersonalShop: true"), wx.setStorageSync("isPersonalShop", !0)), console.log(this.data.shopInfo)), [3, 3];
            case 2:
              return o = t.sent(), c.reporter.addReport({
                event_name: "getShopCenterError",
                key: "catchError",
                detail: {
                  error: o
                }
              }), c.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getUserCenter: function() {
      return e(this, void 0, void 0, (function() {
        var e, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, h.GetUserCenter()];
            case 1:
              return 0 !== (e = t.sent()).errcode ? (wx.showToast({
                title: e.errmsg || "获取个人信息失败，errcode:" + e.errcode,
                icon: "none",
                duration: 2e3
              }), c.reporter.addReport({
                event_name: "getUserCenterError",
                key: "errcode",
                err_code: e.errcode,
                detail: {
                  resp: e
                }
              }), c.reporter.send()) : this.setData({
                "userInfo.headImg": e.userInfo.headImg,
                "userInfo.nickName": e.userInfo.nickName
              }), [3, 3];
            case 2:
              return o = t.sent(), c.reporter.addReport({
                event_name: "getUserCenterError",
                key: "catchError",
                detail: {
                  error: o
                }
              }), c.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    loadCategory: function(a) {
      return void 0 === a && (a = !0), e(this, void 0, void 0, (function() {
        var e, r, n;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              this.setData({
                loadingCat: a
              }), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), u.default.showCategoryTab ? (this.setData({
                loadingCat: !1,
                showTabbar: !0
              }), [2]) : [4, o.default.getShopCat()];
            case 2:
              return e = t.sent(), r = this.data.tabbar, 100002 === e.errcode || 0 === e.errcode && !e.shopCats ? 4 === r.length && (r.splice(1, 1), this.setData({
                tabbar: r
              }), "1" === this.data.currentTab && this.onSelectTab({
                detail: {
                  id: "0"
                }
              })) : 3 === r.length && (r.splice(1, 0, {
                id: "1",
                text: "分类",
                icon: "tab-icon_category",
                widgetId: "bottom_tab_category"
              }), this.setData({
                tabbar: r
              })), [3, 4];
            case 3:
              return n = t.sent(), console.log("[home load cat]", n), [3, 4];
            case 4:
              return this.setData({
                loadingCat: !1,
                showTabbar: !0
              }), [2]
          }
        }))
      }))
    },
    getShoppingCartCount: function(o) {
      return e(this, void 0, void 0, (function() {
        var e, a;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, l.default.getShoppingCartAvailableItemTotal({
                shoppingCart: o
              })];
            case 1:
              return (e = t.sent()) && ((a = this.data.tabbar).forEach((function(t) {
                "购物袋" === t.text && (t.num = e)
              })), this.setData({
                tabbar: a
              })), [2]
          }
        }))
      }))
    },
    onUpdateShoppingCartCount: function(e) {
      var t = e.detail.total,
        o = this.data.tabbar,
        a = !1;
      o.forEach((function(e) {
        "购物袋" === e.text && e.num !== t && (e.num = t, a = !0)
      })), a && this.setData({
        tabbar: o
      })
    },
    onPageScroll: function() {},
    onHasLiveRoom: function(e) {
      console.log("[onHasLiveRoom]", e.detail);
      var t = e.detail.hasLiveRoom;
      this.setData({
        hasLiveRoom: t,
        navBgColor: !u.default.isDecoration && "0" === this.data.currentTab && t ? "transparent" : "rgba(237,237,237,1)"
      })
    }
  }
});