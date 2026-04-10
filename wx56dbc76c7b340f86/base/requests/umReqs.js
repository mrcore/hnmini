Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../@babel/runtime/helpers/asyncToGenerator"),
  a = d(require("../../utils/aireyeConnection")),
  n = d(require("../../utils/appConnection")),
  o = d(require("../../utils/loginUtils")),
  r = d(require("../../utils/RSAUtil")),
  c = d(require("../../utils/constant")),
  i = d(require("./URLS")),
  u = d(require("../../utils/CacheUtil")),
  s = d(require("../../utils/cmsUtil"));

function d(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var f = {},
  h = {
    LIGHT: "1",
    OLD: "2",
    JP: "4"
  };
f.login = function(a) {
  return new Promise(function() {
    var s = t(e().mark((function t(s, d) {
      var f, l, m, g;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, p();
          case 2:
            f = e.sent, l = {}, a || (a = {}), m = a.data || {}, l.data = {}, l.data.data = m, l.data.data.platform = "wechat", l.path = f ? i.default.login_v2 : "/miniapp/login", l.service = "appumDomain", l.method = "POST", l.login = !1, g = !!f && ["0", "2", "11"].indexOf(a.data.loginType) > -1, o.default.getWechatSessionKey().then((function(e) {
              l.sessionCode = e, ["0", "11"].indexOf(a.data.loginType) > -1 && (l.data.data.pin = r.default.encryptedString(a.data.pin)), n.default.request(l).then((function(e) {
                if (e && e.success) {
                  if (e.data.loginSwitch = g, e.data.loginType = a.data.loginType, e.data && !e.data.token) wx.setStorageSync(c.default.OPEN_ID, e.data.openid), o.default.saveLoginStatus(e.data);
                  else {
                    o.default.saveLoginStatus(e.data), e.data.user.userType && (e.data.userType = h[e.data.user.userType]);
                    var t = {
                      token: e.data.token,
                      secret: e.data.secret
                    };
                    u.default.setSync(c.default.APP_TOKEN_CACHE_KEY, t, e.data.expireTime), o.default.setTokenExpired(e.data.expireTime)
                  }
                  s(e)
                } else e.loginSwitch = g, d(e)
              })).catch((function(e) {
                console.error(e), e.loginSwitch = g, d(e)
              }))
            })).catch((function(e) {
              console.error("getWechatSessionKey", e), o.default.clearTokenExpired(), d(e)
            })).finally((function() {}));
          case 15:
          case "end":
            return e.stop()
        }
      }), t)
    })));
    return function(e, t) {
      return s.apply(this, arguments)
    }
  }())
}, f.loginNoRemindSet = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.platform = "wechat", o.path = "/user/state/loginNoRemindSet", o.service = "appumDomain", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.queryFamilyList = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.path = "/apppassenger/user/passenger/familyList", o.method = "POST", o.login = !0, o.data.data.pageSize = 1e3, o.data.data.currentPage = 1, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.updateFamilyPassenger = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.type = r.type ? r.type : "1", o.path = "/apppassenger/user/passenger/familyEdit", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.queryPassenger = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.type = r.type ? r.type : "1", o.path = "/apppassenger/user/passenger/list", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.addPassenger = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.type = r.type ? r.type : "1", o.path = "/apppassenger/user/passenger/merge", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.updatePassenger = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.type = r.type ? r.type : "1", o.path = "/apppassenger/user/passenger/merge", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.deletePassenger = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.type = "1", o.path = "/apppassenger/user/passenger/remove", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.deletePassengers = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.type = "1", o.path = "/apppassenger/user/passenger/removelist", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
};
var l = null;
f.wechatAutoLogin = function() {
  var e, t;
  if (l) return l;
  var a = getApp();
  return l = f.login({
    data: {
      loginType: "3",
      channelSource: (null == a || null === (e = a.globalData) || void 0 === e || null === (t = e.query) || void 0 === t ? void 0 : t.sourcePlatform) || "mp_mini"
    }
  }).then((function(e) {
    return l = null, e
  })).catch((function(e) {
    throw l = null, e
  }))
}, f.wechatMobileLogin = function(e) {
  return e.data.loginType = "1", f.login(e)
}, f.wechatCheckRealnameVerifyLogin = function(e) {
  return new Promise((function(t, a) {
    var r = {};
    e || (e = {});
    var c = e.data || {};
    r.data = {}, r.data.data = c, r.data.data.platform = "wechat", r.path = "/miniapp/verifyRisk", r.service = "appumDomain", r.method = "POST", o.default.getWechatSessionKey().then((function(e) {
      r.sessionCode = e, n.default.request(r).then((function(e) {
        e && e.success ? (e.data.loginType = "1", o.default.saveLoginStatus(e.data), e.data.userType = h[e.data.user.userType], t(e)) : a(e)
      })).catch((function(e) {
        console.error(e), a(e)
      }))
    })).catch((function(e) {
      console.error(e), a(e)
    }))
  }))
}, f.accountLogin = function(e) {
  return e.data.loginType = "0", f.login(e)
}, f.wechatCheckRealnameLogin = function(e) {
  return e.data.loginType = "2", f.login(e)
}, f.phoneNumberLogin = function(e) {
  return e.data.loginType = "11", f.login(e)
}, f.ssoAuthLogin = function(e) {
  return e.data.loginType = "4", f.login(e)
}, f.checkRealname = function(e) {
  return new Promise((function(t, a) {
    var r = {};
    e || (e = {});
    var i = e.data || {};
    r.data = {}, r.data.data = i, r.data.data.platform = "wechat", r.path = "/miniapp/realNameCheck", r.service = "appumDomain", r.method = "POST", r.login = e.login || !1, o.default.getWechatSessionKey().then((function(e) {
      r.sessionCode = e, n.default.request(r).then((function(e) {
        e && e.success ? (r.login && wx.setStorageSync(c.default.USER_FFPINFO_REFRESH_KEY, !0), t(e)) : a(e)
      })).catch((function(e) {
        console.error(e), a(e)
      }))
    })).catch((function(e) {
      console.error(e), a(e)
    }))
  }))
}, f.logout = function(e) {
  return new Promise((function(t, a) {
    var r = {};
    e || (e = {});
    var c = e.data || {};
    r.data = {}, r.data.data = c, r.path = "/miniapp/logout", r.service = "appumDomain", r.method = "POST", r.login = !0, o.default.getWechatSessionKey().then((function(e) {
      r.sessionCode = e, n.default.request(r).then((function(e) {
        e && e.success ? t(e) : a(e)
      })).catch((function(e) {
        console.error(e), a(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), a(e)
    }))
  }))
}, f.checkUserSession = function(e) {
  return new Promise((function(t, a) {
    e || (e = {}), e.path = "/common/auth/isLogin", e.service = "appumDomain", e.method = "POST", e.login = !0, e.loginIntercept = !1, n.default.request(e).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      console.error(e), a(e)
    }))
  }))
}, f.queryMemberTier = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.platform = "wechat", o.path = "/user/state/queryMemberTierAndAccount", o.service = "appumDomain", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.getWechatSessionKey = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.data.data.platform = "wechat", o.path = "/miniapp/code2SessionKey", o.service = "appumDomain", o.method = "POST", o.login = !1, wx.login({
      timeout: 6e4,
      success: function(e) {
        e.code ? (o.data.data.code = e.code, n.default.request(o).then((function(e) {
          e && e.success ? t(e.data) : a(e)
        })).catch((function(e) {
          console.error(e), a()
        }))) : a()
      },
      fail: function() {
        a()
      }
    })
  }))
}, f.decodePhone = function(e) {
  return new Promise((function(t, a) {
    var r = {};
    e || (e = {});
    var c = e.data || {};
    r.data = {}, r.data.data = c, r.data.data.platform = "wechat", r.path = "/miniapp/decodePhoneNumber", r.service = "appumDomain", r.method = "POST", o.default.getWechatSessionKey().then((function(e) {
      n.default.request(r).then((function(e) {
        e || !e.success ? (o.default.refreshWechatSessionKey(), a(e)) : t(e)
      })).catch((function(e) {
        console.error(e), a(e)
      }))
    })).catch((function(e) {
      console.error(e), a(e)
    }))
  }))
}, f.getQuickLoginVerifyCode = function(e) {
  return new Promise((function(t, a) {
    var r = {};
    e || (e = {});
    var c = e.data || {};
    r.data = {}, r.data.data = c, r.path = "/common/auth/getQuickLoginVerifyCode", r.service = "appumDomain", r.method = "POST", r.login = !1, o.default.getWechatSessionKey().then((function(e) {
      r.sessionCode = e, n.default.request(r).then((function(e) {
        e && e.success ? t(e) : a(e)
      })).catch((function(e) {
        console.error(e), a(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), a(e)
    }))
  }))
}, f.sendSmsCodes = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.path = "/common/commonesb/smscode/send", o.service = "appcomDomain", o.method = "POST", o.login = !1, o.sign = 1, n.default.request(o).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      console.error(e), a(e)
    }))
  }))
}, f.sendSmsCodeVerifiy = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.path = "/common/commonesb/smscode/verifiy", o.service = "appcomDomain", o.method = "POST", o.login = !1, o.sign = 1, n.default.request(o).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      console.error(e), a(e)
    }))
  }))
}, f.registerVerify = function(e) {
  return new Promise((function(t, a) {
    var c = {};
    e || (e = {});
    var i = e.data || {};
    c.data = {}, c.data.data = i, c.path = "/miniapp/registerVerify", c.service = "appumDomain", c.method = "POST", "3" == e.data.type && (c.data.data.mode = "1"), c.data.data.pin = r.default.encryptedString(e.data.pin), o.default.getWechatSessionKey().then((function(e) {
      c.sessionCode = e, n.default.request(c).then((function(e) {
        e && e.success ? t(e) : a(e)
      })).catch((function(e) {
        console.error(e), a(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), a(e)
    }))
  }))
}, f.realNameRegisterFfp = function(e) {
  return new Promise((function(t, a) {
    var r = {};
    e || (e = {});
    var c = e.data || {};
    r.data = {}, r.data.data = c, r.path = "/miniapp/realNameRegisterFfp", r.service = "appumDomain", r.method = "POST", o.default.getWechatSessionKey().then((function(e) {
      r.sessionCode = e, n.default.request(r).then((function(e) {
        e && e.success ? t(e) : a(e)
      })).catch((function(e) {
        console.error(e), a(e)
      }))
    })).catch((function(e) {
      console.error(e), a(e)
    }))
  }))
}, f.queryUserInfo = function(e) {
  return new Promise((function(t, a) {
    var r, c;
    if ("3" === (null === (r = e) || void 0 === r || null === (c = r.data) || void 0 === c ? void 0 : c.loginType) && !o.default.isTokenExpired()) {
      var i = {
        data: o.default.getUserInfo()
      };
      return console.log("loginUtils.getUserInfo()", o.default.getUserInfo()), t(i)
    }
    var u = {};
    e || (e = {});
    var s = e.data || {};
    u.data = {}, u.data.data = s, u.data.data.platform = "wechat", u.path = "/miniapp/queryUserInfo", u.service = "appumDomain", u.method = "POST", u.login = !0, o.default.getWechatSessionKey().then((function(e) {
      u.sessionCode = e, n.default.request(u).then((function(e) {
        e && e.success ? (e.data.userType = h[e.data.user.userType], o.default.updateLoginData(e.data), console.log("response806", e), t(e)) : e && "0408" == e.errorCode ? wx.showModal({
          content: e.message,
          showCancel: !1,
          confirmText: "我知道了",
          confirmColor: "#e1514c",
          success: function() {
            wx.reLaunch({
              url: "/pages/login/index"
            })
          }
        }) : a(e)
      })).catch((function(e) {
        a(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), a(e)
    }))
  }))
}, f.getLiveRoomInfo = function(e) {
  return new Promise((function(t, n) {
    e || (e = {}), e.path = "/um/getLiveRoomInfo", e.method = "POST", a.default.request(e).then((function(e) {
      e && "1000" == e.code ? t(e) : n(e)
    })).catch((function(e) {
      n(e)
    }))
  }))
}, f.passengerInvite = function(e) {
  return new Promise((function(t, a) {
    e || (e = {});
    var o = e.data || {};
    e.data = o, e.path = "/common/member/passengerInvite", e.service = "appumDomain", e.method = "POST", e.login = !0, n.default.request(e).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.geteBoardPass = function(e) {
  return new Promise((function(t, a) {
    e || (e = {});
    var o = e.data || {};
    e.data = o, e.path = i.default.GeteBoardPass, e.method = "POST", e.login = !0, n.default.request(e).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.getTkneByScanCode = function(e) {
  return new Promise((function(t, a) {
    e || (e = {});
    var o = e.data || {};
    e.data = o, e.path = i.default.GetTkneByScanCode, e.method = "POST", e.login = !0, n.default.request(e).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.parseBordInfo = function(e) {
  return new Promise((function(t, a) {
    e || (e = {});
    var o = e.data || {};
    e.data = o, e.path = i.default.parseBordInfo, e.method = "POST", e.login = !0, n.default.request(e).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.geteBoardPassStatus = function(e) {
  return new Promise((function(t, a) {
    e || (e = {});
    var o = e.data || {};
    e.data = o, e.path = i.default.GeteBoardPassStatus, e.method = "POST", e.login = !0, n.default.request(e).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.queryUserTags = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.service = "appumDomain", o.path = "/user/state/queryUserTag", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.cardQuery = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.service = "appDomain", o.path = "/paymember/member/cardQuery", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.queryContact = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.path = "/apppassenger/user/contact/list", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.mergeContact = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.path = "/apppassenger/user/contact/merge", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.removeContact = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.data.data = r, o.path = "/apppassenger/user/contact/remove", o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e && "1000" == e.code ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.getAuthCode = function(e) {
  return new Promise((function(t, n) {
    e || (e = {}), e.path = "/hawking/getAuthCode", e.method = "POST", a.default.request(e).then((function(e) {
      e ? t(e) : n(e)
    })).catch((function(e) {
      n(e)
    }))
  }))
}, f.checkProStatu = function(e) {
  return new Promise((function(t, n) {
    e || (e = {}), e.path = "/hawking/checkShareCode", e.method = "POST", a.default.request(e).then((function(e) {
      e ? t(e) : n(e)
    })).catch((function(e) {
      n(e)
    }))
  }))
}, f.queryProduct = function(e) {
  return new Promise((function(t, n) {
    e || (e = {}), e.path = "/hawking/queryProduct", e.method = "POST", a.default.request(e).then((function(e) {
      e ? t(e) : n(e)
    })).catch((function(e) {
      n(e)
    }))
  }))
}, f.getHawkingPrice = function(e) {
  return new Promise((function(t, n) {
    e || (e = {}), e.path = "/hawking/price", e.method = "POST", a.default.request(e).then((function(e) {
      e ? t(e) : n(e)
    })).catch((function(e) {
      n(e)
    }))
  }))
}, f.GetIncrementDetail = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.service = "appDomain", o.data.data = r, o.path = i.default.GetIncrementDetail, o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.cancelIncrementOrder = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.service = "appDomain", o.data.data = r, o.path = i.default.cancelIncrementOrders, o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.cancelIncrement = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.service = "appDomain", o.data.data = r, o.path = i.default.cancelIncrement, o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.getIncrementList = function(e) {
  return new Promise((function(t, n) {
    e || (e = {}), e.path = i.default.GetIncrementList, e.method = "POST", e.login = !0, a.default.request(e).then((function(e) {
      e && "1000" == e.code ? t(e) : n(e)
    })).catch((function(e) {
      n(e)
    }))
  }))
}, f.validIncrement = function(e) {
  return new Promise((function(t, n) {
    e || (e = {}), e.path = i.default.ValidIncrement, e.method = "POST", e.login = !0, a.default.request(e).then((function(e) {
      e && "1000" == e.code ? t(e) : n(e)
    })).catch((function(e) {
      n(e)
    }))
  }))
}, f.getLoungeOrderDetail = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.service = "appDomain", o.data.data = r, o.path = i.default.getLoungeOrderDetail, o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.getCouponDetail = function(e) {
  return new Promise((function(t, a) {
    var o = {};
    e || (e = {});
    var r = e.data || {};
    o.data = {}, o.service = "appDomain", o.data.data = r, o.path = i.default.getCouponDetail, o.method = "POST", o.login = !0, n.default.request(o).then((function(e) {
      e.success ? t(e) : a(e)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, f.quickLoginCheckIdNo = function(e) {
  return new Promise((function(t, a) {
    var r = {};
    e || (e = {});
    var i = e.data || {};
    r.data = {}, r.data.data = i, r.service = "appumDomain", r.path = "/common/auth/quickLoginCheckIdNo", r.method = "POST", r.sign = 1, o.default.getWechatSessionKey().then((function(e) {
      r.sessionCode = e, n.default.request(r).then((function(e) {
        if (e && e.success) {
          if (e.data && !e.data.token) wx.setStorageSync(c.default.OPEN_ID, e.data.openid);
          else {
            o.default.saveLoginStatus(e.data), e.data.user.userType && (e.data.userType = h[e.data.user.userType]);
            var n = {
              token: e.data.token,
              secret: e.data.secret
            };
            u.default.setSync(c.default.APP_TOKEN_CACHE_KEY, n, e.data.expireTime), o.default.setTokenExpired(e.data.expireTime)
          }
          t(e)
        } else a(e)
      })).catch((function(e) {
        a(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), a(e)
    }))
  }))
}, f.quickLoginCheckPassword = function(e) {
  return new Promise((function(t, a) {
    var i = {};
    e || (e = {});
    var s = e.data || {};
    i.data = {}, i.data.data = s, i.service = "appumDomain", i.path = "/common/auth/quickLoginCheckPassword", i.method = "POST", i.sign = 1, o.default.getWechatSessionKey().then((function(s) {
      i.sessionCode = s, i.data.data.pin = r.default.encryptedString(e.data.pin), n.default.request(i).then((function(e) {
        if (e && e.success) {
          if (e.data && !e.data.token) wx.setStorageSync(c.default.OPEN_ID, e.data.openid);
          else {
            o.default.saveLoginStatus(e.data), e.data.user.userType && (e.data.userType = h[e.data.user.userType]);
            var n = {
              token: e.data.token,
              secret: e.data.secret
            };
            u.default.setSync(c.default.APP_TOKEN_CACHE_KEY, n, e.data.expireTime), o.default.setTokenExpired(e.data.expireTime)
          }
          t(e)
        } else a(e)
      })).catch((function(e) {
        a(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), a(e)
    }))
  }))
}, f.createLightUser = function(e) {
  return new Promise((function(t, a) {
    var r = {};
    e || (e = {});
    var i = e.data || {};
    r.data = {}, r.data.data = i, r.service = "appumDomain", r.path = "/common/auth/createLightUser", r.method = "POST", r.sign = 1, o.default.getWechatSessionKey().then((function(e) {
      r.sessionCode = e, n.default.request(r).then((function(e) {
        if (e && e.success) {
          if (e.data && !e.data.token) wx.setStorageSync(c.default.OPEN_ID, e.data.openid);
          else {
            o.default.saveLoginStatus(e.data), e.data.user.userType && (e.data.userType = h[e.data.user.userType]);
            var n = {
              token: e.data.token,
              secret: e.data.secret
            };
            u.default.setSync(c.default.APP_TOKEN_CACHE_KEY, n, e.data.expireTime), o.default.setTokenExpired(e.data.expireTime)
          }
          t(e)
        } else a(e)
      })).catch((function(e) {
        a(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), a(e)
    }))
  }))
}, f.verifyPhone = function(a) {
  return new Promise((function(r, u) {
    var s = {};
    a || (a = {});
    var d = a.data || {};
    s.data = {}, s.data.data = d, s.service = "appumDomain", s.path = i.default.verifyPhone_v2, s.method = "POST", s.sign = 1, o.default.getWechatSessionKey().then((function(a) {
      s.sessionCode = a, n.default.request(s).then(function() {
        var a = t(e().mark((function t(a) {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a && a.success) {
                  e.next = 4;
                  break
                }
                u(a), e.next = 9;
                break;
              case 4:
                return e.next = 6, p();
              case 6:
                a.data.loginSwitch = e.sent, a.data && !a.data.token ? wx.setStorageSync(c.default.OPEN_ID, a.data.openid) : m(a), r(a);
              case 9:
              case "end":
                return e.stop()
            }
          }), t)
        })));
        return function(e) {
          return a.apply(this, arguments)
        }
      }()).catch((function(e) {
        u(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), u(e)
    }))
  }))
}, f.quickLoginCheckName = function(a) {
  return new Promise((function(r, u) {
    var s = {};
    a || (a = {});
    var d = a.data || {};
    s.data = {}, s.data.data = d, s.service = "appumDomain", s.path = i.default.quickLoginCheckName_v2, s.method = "POST", s.sign = 1, o.default.getWechatSessionKey().then((function(a) {
      s.sessionCode = a, n.default.request(s).then(function() {
        var a = t(e().mark((function t(a) {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a && a.success) {
                  e.next = 4;
                  break
                }
                u(a), e.next = 9;
                break;
              case 4:
                return e.next = 6, p();
              case 6:
                a.data.loginSwitch = e.sent, a.data && !a.data.token ? wx.setStorageSync(c.default.OPEN_ID, a.data.openid) : m(a), r(a);
              case 9:
              case "end":
                return e.stop()
            }
          }), t)
        })));
        return function(e) {
          return a.apply(this, arguments)
        }
      }()).catch((function(e) {
        u(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), u(e)
    }))
  }))
}, f.quickLoginCheckIdNo = function(a) {
  return new Promise((function(r, u) {
    var s = {};
    a || (a = {});
    var d = a.data || {};
    s.data = {}, s.data.data = d, s.service = "appumDomain", s.path = i.default.quickLoginCheckIdNo_v2, s.method = "POST", s.sign = 1, o.default.getWechatSessionKey().then((function(a) {
      s.sessionCode = a, n.default.request(s).then(function() {
        var a = t(e().mark((function t(a) {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a && a.success) {
                  e.next = 4;
                  break
                }
                u(a), e.next = 9;
                break;
              case 4:
                return e.next = 6, p();
              case 6:
                a.data.loginSwitch = e.sent, a.data && !a.data.token ? wx.setStorageSync(c.default.OPEN_ID, a.data.openid) : m(a), r(a);
              case 9:
              case "end":
                return e.stop()
            }
          }), t)
        })));
        return function(e) {
          return a.apply(this, arguments)
        }
      }()).catch((function(e) {
        u(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), u(e)
    }))
  }))
}, f.newCreateLightUser = function(a) {
  return new Promise((function(r, u) {
    var s = {};
    a || (a = {});
    var d = a.data || {};
    s.data = {}, s.data.data = d, s.service = "appumDomain", s.path = i.default.createLightUser_v2, s.method = "POST", s.sign = 1, o.default.getWechatSessionKey().then((function(a) {
      s.sessionCode = a, n.default.request(s).then(function() {
        var a = t(e().mark((function t(a) {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a && a.success) {
                  e.next = 4;
                  break
                }
                u(a), e.next = 9;
                break;
              case 4:
                return e.next = 6, p();
              case 6:
                a.data.loginSwitch = e.sent, a.data && !a.data.token ? wx.setStorageSync(c.default.OPEN_ID, a.data.openid) : m(a), r(a);
              case 9:
              case "end":
                return e.stop()
            }
          }), t)
        })));
        return function(e) {
          return a.apply(this, arguments)
        }
      }()).catch((function(e) {
        u(e)
      }))
    })).catch((function(e) {
      console.error("getWechatSessionKey", e), u(e)
    }))
  }))
};
var p = function() {
    var a = t(e().mark((function t() {
      var a;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, s.default.getAppletCmsConfigBySubType("NEW_LOGIN_SWITCH", "IS_OPEN", "新登录接口开关").catch((function(e) {
              console.error("err-loginSwitch", e)
            }));
          case 2:
            return a = e.sent, e.abrupt("return", a ? Number(a) : 0);
          case 4:
          case "end":
            return e.stop()
        }
      }), t)
    })));
    return function() {
      return a.apply(this, arguments)
    }
  }(),
  m = function(e) {
    o.default.saveLoginStatus(e.data), e.data.user.userType && (e.data.userType = h[e.data.user.userType]);
    var t = {
      token: e.data.token,
      secret: e.data.secret
    };
    u.default.setSync(c.default.APP_TOKEN_CACHE_KEY, t, e.data.expireTime), o.default.setTokenExpired(e.data.expireTime)
  },
  g = f;
exports.default = g;