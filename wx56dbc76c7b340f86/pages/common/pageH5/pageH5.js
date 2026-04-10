require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  a = s(require("../../../utils/config.js")),
  n = s(require("../../../utils/loginUtils")),
  t = s(require("../../../utils/cmsUtil")),
  i = s(require("../../../base/requests/umReqs"));

function s(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var r, l = require("../../../utils/util.js"),
  d = null;
Page({
  data: {
    url: "",
    tologin: !0,
    refresh: !1,
    refreshCount: 0,
    isFirst: !0,
    params: {}
  },
  onLoad: (r = o(e().mark((function o() {
    var t, s, r, l, d, h, u, c, p, g, f, m, x, C, k, L, w, b, v = this;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          s = getCurrentPages(), r = s[s.length - 1], l = r.options, console.log("param:", l), console.log("debug", "onshow"), console.log("pageH5 --\x3e params.link " + l.link), console.log("pageH5 --\x3e params.shortLink " + l.shortLink);
          try {
            d = wx.getLaunchOptionsSync(), console.debug(d), l.link && (h = decodeURIComponent(l.link)) != l.link && 0 != h.indexOf("http://") && 0 != h.indexOf("https://") && (l.link = h), l.shortLink && (u = decodeURIComponent(l.shortLink), c = u.split("&")[0], u = decodeURIComponent(u), p = u.split("&")[0], c != p && (l.shortLink = decodeURIComponent(l.shortLink)))
          } catch (e) {
            console.error(e)
          }
          return e.next = 10, n.default.getWechatSessionKey();
        case 10:
          if (g = e.sent, this.setData({
              refresh: !1,
              params: l
            }), f = "", m = this, x = !0, C = {}, null == l || null === (t = l.link) || void 0 === t || !t.includes("shareCode")) {
            e.next = 25;
            break
          }
          return k = decodeURIComponent(l.link), L = k.match(/shareCode=([^&]+)/), w = L ? L[1] : null, b = {
            shareCode: w
          }, e.next = 23, i.default.checkProStatu({
            data: b
          });
        case 23:
          C = e.sent, x = C.success;
        case 25:
          if (!l.isLogin || "false" == l.isLogin || "0" == l.isLogin) {
            e.next = 29;
            break
          }
          return wx.showLoading({
            mask: !0
          }), n.default.checkLoginStatus().then((function(e) {
            if (wx.hideLoading(), !e.isLogin) return m.data.refreshCount > 0 ? void wx.navigateBack({
              delta: 1
            }) : (m.setData({
              refresh: !0
            }), void wx.navigateTo({
              url: "/pages/login/index"
            }));
            if (l.shortLink) f = a.default.profile.site + "?from=xcx&singleLink=landing&appCode=XCX&goto=" + decodeURIComponent(l.shortLink);
            else {
              if (f = decodeURIComponent(l.link), v.data.mobile && (f += v.data.mobile), f.indexOf("?") >= 0 ? f += "&from=xcx&appCode=XCX" : f += "?from=xcx&appCode=XCX", f.includes("shareCode") || f.includes("recommendCode")) {
                if (!x) return void wx.showModal({
                  title: "",
                  content: C.errorMessage || "未知错误",
                  showCancel: !1,
                  complete: function(e) {
                    e.confirm && wx.reLaunch({
                      url: "/pages/index/index"
                    })
                  }
                });
                console.log(f)
              }
              l.code && (f += "&code=" + l.code)
            }
            l.linkParams && (f += "&linkParams=".concat(l.linkParams)), l.params && (f += "&params=".concat(l.params)), f = f + "&authCode=" + n.default.getAppAuthCode() + "&sessionCode=" + g, l.code && l.hash && (f = f + "#" + l.hash), console.log("pageH5 --\x3e paramUrl " + f), m.setData({
              url: f
            }), f.includes("hawking") && wx.hideShareMenu()
          })).catch((function(e) {
            wx.hideLoading(), m.data.refreshCount > 0 ? wx.navigateBack({
              delta: 1
            }) : (m.setData({
              refresh: !0
            }), wx.navigateTo({
              url: "/pages/login/index"
            }))
          })), e.abrupt("return");
        case 29:
          wx.showLoading({
            mask: !0
          }), n.default.checkLoginStatus().then((function(e) {
            if (wx.hideLoading(), l.shortLink ? (f = a.default.profile.site + "?from=xcx&singleLink=landing&appCode=XCX&goto=" + decodeURIComponent(l.shortLink), v.data.mobile && (f += "&mobile=" + v.data.mobile)) : (f = decodeURIComponent(l.link), l.mobile && (f += "&mobile=" + l.mobile), f.indexOf("?") >= 0 ? f += "&from=xcx&appCode=XCX" : f += "?from=xcx&appCode=XCX"), f.includes("shareCode") || f.includes("recommendCode")) {
              if (!x) return void wx.showModal({
                title: "",
                content: C.errorMessage || "未知错误",
                showCancel: !1,
                complete: function(e) {
                  e.confirm && wx.reLaunch({
                    url: "/pages/index/index"
                  })
                }
              });
              console.log(f)
            }
            f = f + "&sessionCode=" + g, n.default.getAppAuthCode() && (f = f + "&authCode=" + n.default.getAppAuthCode()), l.code && l.hash && (f = f + "#" + l.hash), l.shortLink && (l.params && (f = f + "&params=" + l.params), l.hash && (f = f + "#" + l.hash)), console.log("pageH5 --\x3e不需要登录的paramUrl " + f), m.setData({
              url: f
            })
          })).catch((function() {
            wx.hideLoading(), l.link ? f = decodeURIComponent(l.link) : l.shortLink && (f = a.default.profile.site + "?singleLink=" + decodeURIComponent(l.shortLink) + "&from=xcx", l.params && (f = f + "&params=" + l.params), l.hash && (f = f + "#" + l.hash)), console.log("pageH5 --\x3e paramUrl " + f), m.setData({
              url: f
            })
          }));
        case 31:
        case "end":
          return e.stop()
      }
    }), o, this)
  }))), function() {
    return r.apply(this, arguments)
  }),
  onShow: function() {
    if (this.data.isFirst) this.data.isFirst = !1;
    else {
      var e, o, a = getCurrentPages(),
        t = a[a.length - 1],
        i = n.default.isLogin();
      if (null !== (e = t.options) && void 0 !== e && e.shareCode) "1" != (null === (o = t.options) || void 0 === o ? void 0 : o.isLogin) || i || wx.switchTab({
        url: "/pages/index/index"
      })
    }
    this.data.mobile && this.onLoad(), this.data.refresh && (this.setData({
      refreshCount: 1
    }), this.onLoad()), d = null
  },
  onShareAppMessage: function() {
    if (console.log("onShareAppMessage"), this.data.url.includes("hawking")) return {};
    if (d && d.link) return {
      promise: t.default.h5PageShareSetting(d)
    };
    var e = "";
    return this.data.params && (this.data.params.shortLink ? e = decodeURIComponent(this.data.params.shortLink) : this.data.params.link && (e = decodeURIComponent(this.data.params.link))), {
      promise: t.default.pageShareSetting("", e)
    }
  },
  onMessage: function(e) {
    e.detail.data.forEach((function(e) {
      "share" === e.type && (d = e.data)
    })), console.log(d), l.onH5Message(e)
  },
  handleError: function(e) {
    console.log("onerror", e)
  },
  refreshUrl: function() {
    var e = this.data.url;
    e && e.indexOf("authCode") < 0 && n.default.getAppAuthCode() && (e = e + "&authCode=" + n.default.getAppAuthCode(), this.setData({
      url: e
    }))
  }
});