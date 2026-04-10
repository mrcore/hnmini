Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../@babel/runtime/helpers/asyncToGenerator"),
  r = a(require("./constant")),
  o = a(require("./cmsUtil")),
  i = a(require("./realnameUtils")),
  u = a(require("../base/requests/umReqs"));

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = {
  authLogin: function(e, t, n, o) {
    var i = {
      sourceCode: r.default.SSO_SOURCE_CODES.HUAPP == e ? 0 : r.default.SSO_SOURCE_CODES.HUWechatH5 == e || r.default.SSO_SOURCE_CODES.HUWechatMiniH5 == e ? 1 : null,
      authCode: t || "",
      channelSource: n || "",
      businessCode: o || ""
    };
    return u.default.ssoAuthLogin({
      data: i
    })
  },
  redirect: function(e, t) {
    o.default.getAppletCmsConfigBySubType(r.default.APPLET_CMS_CONFIG_TYPE.APPLET_SSO.type, r.default.APPLET_CMS_CONFIG_TYPE.APPLET_SSO.subType.SSO_PAGE.type, e).then((function(e) {
      e = e && e.indexOf("?") >= 0 ? e + "&" + t : e + "?" + t, wx.redirectTo({
        url: e,
        fail: function() {
          wx.switchTab({
            url: e
          })
        }
      })
    })).catch((function(n) {
      console.error(n);
      try {
        var r = decodeURIComponent(e);
        r = r && r.indexOf("?") >= 0 ? r + "&" + t : r + "?" + t, wx.redirectTo({
          url: r,
          fail: function(e) {
            console.error(e), wx.switchTab({
              url: r,
              fail: function(e) {
                console.error(e), wx.switchTab({
                  url: "/pages/index/index"
                })
              }
            })
          }
        })
      } catch (e) {
        console.error(e), wx.switchTab({
          url: "/pages/index/index"
        })
      }
    }))
  }
};
s.redirectH5 = function() {
  var e = n(t().mark((function e(n, r) {
    var i, u;
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, o.default.getMenuList("service-hall");
        case 2:
          i = e.sent, u = null == i ? void 0 : i.find((function(e) {
            return e.subtype == n && e.val == r
          })), wx.redirectTo({
            url: null != u && u.link ? null == u ? void 0 : u.link : ""
          });
        case 5:
        case "end":
          return e.stop()
      }
    }), e)
  })));
  return function(t, n) {
    return e.apply(this, arguments)
  }
}(), s.fail = function(t, n, o) {
  n == r.default.SSO_SOURCE_CODES.HUAPP ? t.show({
    isShowClose: !0,
    text: "微信登录信息授权失败，请返回重试",
    btns: {
      returnAppBtn: {
        text: "返回",
        icon: !1,
        autoClose: !1,
        data: i.default.getReturnAppData(o, "0", ""),
        cbk: function() {
          return !1
        },
        returnAppError: function(e) {
          console.error(e), wx.showToast({
            title: "返回失败",
            icon: "none"
          })
        }
      },
      closeBtn: {
        cbk: function() {
          wx.switchTab({
            url: "/pages/index/index"
          })
        }
      }
    }
  }) : n == r.default.SSO_SOURCE_CODES.HUWechatH5 ? t.show({
    isShowClose: !0,
    text: "微信登录信息授权失败，请返回重试",
    btns: {
      okBtn: {
        text: "返回",
        autoClose: !1,
        cbk: function() {
          return console.log("HUWechatH5 return"), wx.canIUse("exitMiniProgram") ? wx.exitMiniProgram({
            success: function() {
              wx.switchTab({
                url: "/pages/index/index"
              })
            },
            fail: function(t) {
              console.error("exitMiniProgram fail", e), wx.showToast({
                title: "请您手动点击小程序右上角关闭按钮返回",
                icon: "none",
                duration: 3e3,
                mask: !0
              })
            }
          }) : wx.showToast({
            title: "请您手动点击小程序右上角关闭按钮返回",
            icon: "none",
            duration: 3e3,
            mask: !0
          }), !1
        }
      },
      closeBtn: {
        cbk: function() {
          wx.switchTab({
            url: "/pages/index/index"
          })
        }
      }
    }
  }) : t.show({
    isShowClose: !1,
    text: "微信登录信息授权失败",
    btns: {
      okBtn: {
        text: "返回首页",
        cbk: function() {
          wx.switchTab({
            url: "/pages/index/index"
          })
        }
      }
    }
  })
};
var c = s;
exports.default = c;