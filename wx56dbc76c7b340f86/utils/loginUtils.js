Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = r(require("./constant")),
  n = r(require("./CacheUtil")),
  t = r(require("../base/requests/umReqs"));

function r(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
getApp();
var o = {},
  i = {
    LIGHT: "1",
    OLD: "2",
    JP: "4"
  };
o.loginState = {
  _isLogging: !1,
  isLocked: function() {},
  isExpired: function() {
    var e = wx.getStorageSync("loginInfoExpireTime") || 0;
    if (!e) return !0;
    var n = Math.floor(Date.now() / 1e3) > e;
    return console.log("39falg", n), n
  },
  setExpireTime: function(e) {
    this._isLogging = !0;
    try {
      e && wx.setStorageSync("loginInfoExpireTime", e)
    } catch (e) {
      console.error("设置存储锁失败:", e)
    }
  },
  clearExpireTime: function() {
    wx.removeStorageSync("loginInfoExpireTime")
  }
}, o.saveLoginStatus = function(t) {
  n.default.removeStorageSync(e.default.APP_TOKEN_CACHE_KEY), t && (t.user && t.user.userType && (t.userType = i[t.user.userType]), n.default.setSync(e.default.LOGIN_RES_DATA_KEY, t), t.loginId && wx.setStorageSync(e.default.LOGIN_ID, t.loginId), wx.setStorageSync(e.default.OPEN_ID, t.openid), wx.setStorageSync(e.default.UNION_ID, t.unionId), wx.setStorageSync(e.default.USER_FFPINFO_REFRESH_KEY, !0))
}, o.updateLoginData = function(t) {
  var r = this.getUserInfo();
  t && r && t.token === r.token || n.default.removeStorageSync(e.default.APP_TOKEN_CACHE_KEY), t && (r && r.hasOwnProperty("loginType") && !t.hasOwnProperty("loginType") && (t.loginType = r.loginType), n.default.setSync(e.default.LOGIN_RES_DATA_KEY, t), wx.setStorageSync(e.default.OPEN_ID, t.openid), wx.setStorageSync(e.default.UNION_ID, t.unionId))
}, o.getLoginUserId = function() {
  return wx.getStorageSync(e.default.OPEN_ID)
}, o.removeLoginStatus = function() {
  var t = getApp().globalData,
    r = void 0 === t ? {} : t;
  n.default.removeStorageSync(e.default.APP_TOKEN_CACHE_KEY), n.default.removeStorageSync(e.default.LOGIN_RES_DATA_KEY), r.pointReport && r.pointReport.clearUserId(), o.clearTokenExpired()
}, o.pageReturn = function(e, n) {
  if ("navigateTo" === n) wx.navigateTo({
    url: e
  });
  else if ("redirectTo" === n) wx.redirectTo({
    url: e
  });
  else if ("switchTab" === n) wx.switchTab({
    url: e
  });
  else if ("reLaunch" === n) wx.reLaunch({
    url: e
  });
  else try {
    for (var t = getCurrentPages(), r = 0; r < t.length && !(t[r] && t[r].route && t[r].route.search(/pages\/login/) >= 0); ++r);
    if (r <= 0) return wx.switchTab({
      url: "/pages/index/index"
    });
    var o = t[t.length - r];
    wx.navigateBack({
      delta: t.length - r,
      success: function() {
        o && "pages/common/pageH5/pageH5" === o.route && o.refreshUrl()
      },
      fail: function() {
        wx.switchTab({
          url: "/pages/index/index"
        })
      }
    })
  } catch (e) {
    console.error(e), wx.switchTab({
      url: "/pages/index/index"
    })
  }
}, o.pageH5Return = function(e) {
  for (var n = e.h5ReturnUrl, t = getCurrentPages(), r = 0; r < t.length && !(t[r] && t[r].route && t[r].route.search(/pages\/login/) >= 0); ++r);
  if (n) {
    var o = t.length === r ? 0 : t.length - r;
    0 === o ? wx.redirectTo({
      url: n + "&isLogin=true",
      success: function() {
        e.h5ReturnUrl = "", e.isH5Login = !1
      }
    }) : wx.navigateBack({
      delta: o,
      success: function() {
        wx.redirectTo({
          url: n + "&isLogin=true",
          success: function() {
            e.h5ReturnUrl = "", e.isH5Login = !1
          }
        })
      }
    })
  } else {
    var i = t[r - 1];
    wx.navigateBack({
      delta: t.length - r,
      success: function() {
        "special" != e.channel && wx.redirectTo({
          url: "/" + i.route + "?" + u(i.options) + "&isLogin=true",
          success: function() {
            e.h5ReturnUrl = "", e.isH5Login = !1
          }
        })
      }
    })
  }

  function u(e) {
    var n = [];
    for (var t in e) n.push(t + "=" + e[t]);
    return n.join("&")
  }
}, o.isLogin = function() {
  var t = n.default.getSync(e.default.LOGIN_RES_DATA_KEY);
  return !(!t || !t.token)
}, o.isTokenExpired = function() {
  var e = wx.getStorageSync("loginInfoExpireTime") || 0;
  return Math.floor(Date.now() / 1e3) > e
}, o.setTokenExpired = function(e) {
  this._isLogging = !0;
  try {
    e && wx.setStorageSync("loginInfoExpireTime", e)
  } catch (e) {
    console.error("设置存储锁失败:", e)
  }
}, o.clearTokenExpired = function() {
  wx.removeStorageSync("loginInfoExpireTime")
}, o.getUserInfo = function() {
  var t = n.default.getSync(e.default.LOGIN_RES_DATA_KEY);
  return t || null
}, o.setAppUserInfo = function(e) {
  return n.default.setSync("userInfo", e, 18e5)
}, o.getAppUserInfo = function() {
  return n.default.getSync("userInfo")
}, o.getUserType = function() {
  var e = this.getUserInfo();
  return e ? e.userType : 0
}, o.getUserSessionId = function() {
  if (!this.isLogin()) return "";
  var t = n.default.getSync(e.default.LOGIN_RES_DATA_KEY);
  return t && t.token || ""
}, o.getAppAuthCode = function() {
  var e = this.getUserSessionId();
  if (!e) return e;
  var n = "APPAUTHCODE_" + e,
    t = (new Date).getTime() + "";
  return t && 13 == t.length ? n = n + "_" + t : e
}, o.checkLoginStatus = function() {
  return new Promise((function(r, i) {
    o.isLogin() ? o.isTokenExpired() ? (console.log("登录状态：已登录，token已过期，做一次自动登录"), t.default.wechatAutoLogin().then((function(e) {
      var n = o.isLogin();
      console.log("登录状态：", n), r({
        isLogin: n
      })
    })).catch((function(e) {
      console.log("登录状态：自动登录失败，赋值未登录状态"), r({
        isLogin: !1
      })
    }))) : (console.log("登录状态：已登录，token未过期"), r({
      isLogin: !0
    })) : n.default.getSync(e.default.LOGIN_RES_DATA_KEY) ? (console.log("登录状态：游客模式（没有token），赋值未登录状态"), r({
      isLogin: !1
    })) : (console.log("登录状态：未登录(前端判断缓存)，做一次自动登录(向后端发起登录态的判断请求)，更新登录状态"), t.default.wechatAutoLogin().then((function(e) {
      var n = o.isLogin();
      console.log("登录状态：", n), r({
        isLogin: n
      })
    })).catch((function(e) {
      console.log("登录状态：自动登录失败，赋值未登录状态"), r({
        isLogin: !1
      })
    })))
  }))
}, o.getUserCid = function() {
  var e = this.getUserInfo();
  return e && e.user ? e.user.cid : ""
}, o.getOpenId = function() {
  return wx.getStorageSync(e.default.OPEN_ID)
}, o.getUnionId = function() {
  return wx.getStorageSync(e.default.UNION_ID)
}, o.getUmId = function() {
  var e = this.getUserInfo();
  return e ? e.loginId : ""
}, o.getWechatSessionKey = function() {
  var r = n.default.getSync(e.default.WECHAT_SESSION_KEY);
  return new Promise((function(o, i) {
    r ? wx.checkSession({
      success: function() {
        o(r)
      },
      fail: function() {
        t.default.getWechatSessionKey().then((function(t) {
          r = t.sid, n.default.setSync(e.default.WECHAT_SESSION_KEY, r, 1e3 * t.expireTime / 2), o(r)
        })).catch((function(e) {
          i("")
        }))
      }
    }) : t.default.getWechatSessionKey().then((function(t) {
      r = t.sid, n.default.setSync(e.default.WECHAT_SESSION_KEY, r, 1e3 * t.expireTime / 2), o(r)
    })).catch((function(e) {
      i("")
    }))
  }))
}, o.refreshWechatSessionKey = function() {
  return n.default.removeStorageSync(e.default.WECHAT_SESSION_KEY), this.getWechatSessionKey()
}, o.getMemberName = function() {
  var e = this.getUserInfo();
  return e && e.user ? {
    firstName: e.user.firstNameCn,
    lastName: e.user.lastNameCn
  } : null
}, o.getMemberIdNo = function() {
  var e = this.getUserInfo();
  return e && e.user && "NI" == e.user.idType && e.user.idCard ? e.user.idCard : ""
}, o.getMobileAreaCode = function() {
  var e = this.getUserInfo();
  return e && e.user && e.user.areaCode ? e.user.areaCode : ""
}, o.getMemberMobile = function() {
  var e = this.getUserInfo();
  return e && e.user && e.user.phoneNo ? e.user.phoneNo : ""
}, o.mobileMask = function(e) {
  for (var n = "", t = 0; t < 3 && t < e.length; ++t) n += e[t];
  for (var r = 3; r < e.length - 4; ++r) n += "*";
  for (var o = 3 < e.length - 4 ? e.length - 4 : 3; o < e.length; ++o) n += e[o];
  return n
}, o.refreshUserInfo = function() {
  if (o.isLogin()) {
    var e = {
      action: "1"
    };
    t.default.queryUserInfo({
      data: e
    }).then((function(e) {})).catch((function(e) {
      console.error(e)
    }))
  }
}, o.getWechatUserInfo = function() {
  return new Promise((function(t, r) {
    var o = wx.getStorageSync(e.default.WECHAT_USERINFO_KEY);
    if (o) return t(o);
    var i = n.default.getSync(e.default.AUTH_GET_WECHAT_USERINFO_KEY);
    i && "0" == i || wx.getUserProfile({
      desc: "用于会员头像昵称展示",
      success: function(n) {
        if (n && n.userInfo) return wx.setStorageSync(e.default.WECHAT_USERINFO_KEY, n.userInfo), t(n.userInfo);
        r(null)
      },
      fail: function(t) {
        return console.error(t), t && "getUserProfile:fail auth deny" == t.errMsg && n.default.setSync(e.default.AUTH_GET_WECHAT_USERINFO_KEY, "0", 6048e5), r(null)
      }
    })
  }))
}, o.refreshWechatUserInfo = function() {
  return new Promise((function(n, t) {
    wx.getUserProfile({
      desc: "用于会员头像昵称展示",
      success: function(r) {
        if (console.debug(r), r && r.userInfo) return wx.setStorageSync(e.default.WECHAT_USERINFO_KEY, r.userInfo), n(r.userInfo);
        t(null)
      },
      fail: function(e) {
        return console.error(e), t(null)
      }
    })
  }))
}, o.getLoginId = function() {
  var n = wx.getStorageSync(e.default.LOGIN_ID);
  if (!n) {
    var t = this.getUserInfo();
    if (t && t.loginId) return t.loginId
  }
  return n
};
var u = o;
exports.default = u;