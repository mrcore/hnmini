require("./@babel/runtime/helpers/Arrayincludes");
var e = h(require("./utils/JDReport")),
  t = h(require("./base/models/shoppingModel")),
  i = h(require("./utils/loginUtils")),
  a = h(require("./utils/constant")),
  n = (h(require("./base/requests/umReqs")), h(require("./utils/locationUtils"))),
  o = h(require("./utils/cmsUtil")),
  l = require("./base/requests/cmsReqs"),
  s = (require("./utils/riskControl"), h(require("./utils/AESUtil"))),
  r = require("./utils/config");

function h(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var u = require("./utils/connection"),
  c = null,
  g = null;
try {
  (c = requirePlugin("mini-shop-plugin")).initHomePath("plugin-private://wx34345ae5855f892d/pages/home/home"), g = requirePlugin("tdfp-plugin"), e.default.init()
} catch (e) {
  console.log(e)
}
App({
  onLaunch: function(n) {
    Promise.prototype.finally = function(e) {
      var t = this.constructor;
      return this.then((function(i) {
        t.resolve(e()).then((function() {
          return i
        }))
      }), (function(i) {
        t.resolve(e()).then((function() {
          throw i
        }))
      }))
    }, wx.hnaRequest = u.request, this.globalData.systemInfo = wx.getSystemInfoSync();
    var l = this.globalData.systemInfo,
      s = l.windowHeight,
      r = 750 / l.windowWidth;
    /ios/i.test(l.system) ? (this.globalData.tabTop = l.statusBarHeight, this.globalData.tabbarH = 44) : (this.globalData.tabTop = l.statusBarHeight, this.globalData.tabbarH = 48);
    var h = l.statusBarHeight * r,
      d = 44 * r,
      p = s * r,
      f = l.screenHeight * r,
      m = f - h - d - p;
    this.globalData.tabBarHeight = this.globalData.tabTop + this.globalData.tabbarH, this.globalData.screenHeight = f - this.globalData.tabBarHeight, this.globalData.clientHeight = s * r - 2 * this.globalData.tabBarHeight + 2 * m - 10, this.globalData.clientHeight2 = s * r - 2 * this.globalData.tabBarHeight - 2 * m + 30, this.globalData.clientHeight3 = s * r - this.globalData.tabBarHeight, this.globalData.windowWidthPx = l.windowWidth, this.globalData.windowWidthRpx = l.windowWidth * r, this.globalData.windowHeightRpx = l.windowHeight * r, l.safeArea && l.safeArea.height && (this.globalData.windowHeightRpx = l.safeArea.height * r), t.default.initModel(this), wx.removeStorage({
      key: "ORDER_CANCEL"
    }), this.globalData[a.default.ONE_LOGIN_SWITCH_KEY] = "Y", this.globalData.appHide = !1;
    try {
      new g.FMAgent(this.globalData._fmOpt).init()
    } catch (e) {
      console.log("tdfpPlugin-init", e)
    }
    this.globalData.pointReport = e.default;
    try {
      c.initApp(this, wx)
    } catch (e) {
      console.log(e)
    }
    this.globalData.query = n.query || {}, console.log(n);
    n.path.search(/pages\/common\/pageH5\//) < 0 && n.path.search(/subpackages\/sso\//) < 0 && "pages/index/index" != n.path && i.default.checkLoginStatus().then((function(e) {
      if (e.isLogin) return i.default.getWechatSessionKey(), new Promise((function() {}))
    })).then((function(e) {})).catch((function(e) {
      console.error(e)
    })), o.default.getAppletCmsConfig(a.default.APPLET_CMS_CONFIG_TYPE.APPLET_BASIC.type, a.default.APPLET_CMS_CONFIG_TYPE.APPLET_BASIC.name.UPDATE_TYPE).then((function(e) {
      if (e && "0" != e) {
        var t = wx.getUpdateManager();
        t.onUpdateReady((function() {
          "2" == e ? wx.showModal({
            title: "更新提示",
            content: "新版本已经准备好，需要重启以使用最新功能",
            showCancel: !1,
            success: function(e) {
              t.applyUpdate()
            }
          }) : wx.showModal({
            title: "更新提示",
            content: "新版本已经准备好，是否重启应用？",
            success: function(e) {
              e.confirm && t.applyUpdate()
            }
          })
        }))
      }
    })).catch((function(e) {})), o.default.getAppletShareConfigs()
  },
  onShow: function(e) {
    var t = this;
    if (wx.onAppRoute((function(e) {
        t.checkMaintainPage(e.path)
      })), console.log("onShow中的option", e), e.query.q) {
      var i = decodeURIComponent(e.query.q),
        a = i.indexOf("?"),
        o = i.substring(a + 1);
      console.log(o);
      var s = JSON.parse(o.split("allData=")[1]);
      if (console.log(s), "0" == s.saleSource) s.saleAppId ? setTimeout((function() {
        var e = {
          name: s.name,
          picture: s.picture,
          jumpUrl: s.saleUrl,
          appId: s.saleAppId,
          recommendCode: s.recommendCode
        };
        wx.reLaunch({
          url: "/subpackages/common/smartPage/index?params=" + encodeURIComponent(JSON.stringify(e))
        })
      }), 0) : setTimeout((function() {
        wx.reLaunch({
          url: s.saleUrl + "?shareCode=" + s.shareCode + "&isLogin=" + s.isLogin + "&recommendCode=" + s.recommendCode + "&type=" + s.type
        })
      }), 0);
      else {
        var r = "";
        if ("FLIGHT" == s.type) {
          var h, u, c = "",
            g = null === (h = s.saleUrl.split("link=")) || void 0 === h ? void 0 : h[1];
          c = g.indexOf("?") > -1 ? g + "&shareCode=" + s.shareCode + "&recommendCode=" + s.recommendCode + "&flightInfo=" + JSON.stringify(s.flightInfo) + "&type=" + s.type : g + "?shareCode=" + s.shareCode + "&recommendCode=" + s.recommendCode + "&flightInfo=" + JSON.stringify(s.flightInfo) + "&type=" + s.type, r = (null === (u = s.saleUrl.split("link=")) || void 0 === u ? void 0 : u[0]) + "link=" + encodeURIComponent(c) + "&isLogin=" + s.isLogin
        } else if ("HNA_FLIGHT" == s.type)(0, l.getBookingProcessTips)().then((function(e) {
          if (e.length) {
            var t, i = null === (t = e.find((function(e) {
              return "SHARE_CODE_EXIPIRED_TIPS" == e.val
            }))) || void 0 === t ? void 0 : t.richText;
            wx.showModal({
              title: "",
              content: i,
              showCancel: !1,
              complete: function(e) {
                e.confirm && wx.reLaunch({
                  url: "/pages/index/index"
                })
              }
            })
          } else;
        }));
        else {
          var d, p, f = "",
            m = null === (d = s.saleUrl.split("link=")) || void 0 === d ? void 0 : d[1];
          f = m.indexOf("?") > -1 ? m + "&shareCode=" + s.shareCode + "&recommendCode=" + s.recommendCode : m + "?shareCode=" + s.shareCode + "&recommendCode=" + s.recommendCode, r = (null === (p = s.saleUrl.split("link=")) || void 0 === p ? void 0 : p[0]) + "link=" + encodeURIComponent(f) + "&isLogin=" + s.isLogin
        }
        setTimeout((function() {
          wx.reLaunch({
            url: r
          })
        }), 0)
      }
    }
    n.default.getAirportListData()
  },
  onHide: function() {
    this.globalData.appHide = !0
  },
  checkMaintainPage: function(e) {
    (0, l.getMaintainPageList)().then((function(t) {
      t.forEach((function(t) {
        e.includes(t.link) && wx.redirectTo({
          url: "/subpackages/maintainPage/pages/index?item=" + encodeURIComponent(JSON.stringify(t))
        })
      }))
    }))
  },
  globalData: {
    commonData: {},
    allCountry: [],
    screenHeight: 0,
    tabTop: 0,
    tabbarH: 0,
    tabBarHeight: 0,
    clientHeight: 0,
    clientHeight2: 0,
    clientHeight3: 0,
    isH5Login: !1,
    h5ReturnUrl: "",
    _fmOpt: {
      appKey: s.default.aesDecrypt(r.profile.tdCipherK, a.default.MD_K),
      partnerCode: "hainanair",
      channel: "hnair_xcx"
    }
  }
});