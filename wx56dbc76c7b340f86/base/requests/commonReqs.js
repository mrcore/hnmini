Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.checkFollowStatus = function(e) {
  return new Promise((function(t) {
    if (!e) return t(!1);
    var r = {
      unionid: e,
      productid: null
    };
    wx.hnaRequest({
      url: n.default.CheckUserSubStat,
      data: r,
      method: "POST",
      success: function(e) {
        e.success && e.data && "1" === e.data.subscribe ? t(!0) : t(!1)
      },
      fail: function(e) {
        t(!0)
      }
    })
  }))
}, exports.checkLogin = function(e) {
  return new Promise((function(t) {
    wx.hnaRequest({
      url: n.default.CAIsLogin,
      data: {
        token: e
      },
      method: "POST",
      success: function(e) {
        t(e)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
}, exports.checkPassword = function(e) {
  return e.pin = c.default.encryptedString(e.pin), e._referer = "/user", new Promise((function(t, r) {
    wx.hnaRequest({
      url: n.default.CheckPassword,
      data: e,
      login: !0,
      method: "POST",
      success: function(e) {
        t(e)
      },
      fail: function(e) {
        r(e)
      }
    })
  }))
}, exports.getCountryList = function() {
  return h.apply(this, arguments)
}, exports.getUnionId = function(e) {
  return new Promise((function(e) {
    var t = r.default.getOpenId(),
      n = r.default.getUnionId(),
      i = null;
    t && (i = {
      openid: t,
      unionid: n
    }), e({
      data: i
    })
  }))
}, exports.sendLog = function(e, t, i) {
  var a = getApp().globalData.systemInfo,
    o = a.platform,
    u = a.system;
  o = o.toLowerCase(), u = u.toLowerCase();
  var s = "";
  u.includes("android") ? s = u.replace("android", "").trim() : u.includes("ios") && (s = u.replace("ios", "").trim());
  var c = r.default.getOpenId(),
    f = r.default.getUnionId(),
    l = {
      user_info: {
        jpeng_id: "",
        device_type: "android" == o ? "1" : "ios" == o ? "2" : "3",
        device_id: "",
        os_version: s,
        channel_type: "xcx",
        user_id: c,
        union_id: f,
        location: {
          Lng: "",
          Lat: ""
        },
        app_version: d.version,
        token_id: ""
      },
      behaviour_info: {
        bh_id: e,
        bh_time: (new Date).getTime() + "",
        biz_info: t
      },
      bak_info: i
    };
  return new Promise((function(e, t) {
    wx.hnaRequest({
      url: n.default.ClientLog,
      data: {
        events: [l]
      },
      method: "POST",
      success: function(t) {
        e(t)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
}, exports.smsSend = function(e, t) {
  return new Promise((function(r) {
    wx.hnaRequest({
      url: n.default.SmsSend,
      data: {
        type: "verifyMob",
        mob: t,
        areaCode: e
      },
      method: "POST",
      success: function(e) {
        r(e)
      },
      fail: function(e) {
        r(e)
      }
    })
  }))
}, exports.smsVerify = function(e, t, r) {
  return new Promise((function(i) {
    wx.hnaRequest({
      url: n.default.SmsVerify,
      data: {
        type: "verifyMob",
        mob: t,
        areaCode: e,
        smscode: r
      },
      method: "POST",
      success: function(e) {
        i(e)
      },
      fail: function(e) {
        i(e)
      }
    })
  }))
}, exports.uploadImage = function(e) {
  return e.retryGetToken = 1, new Promise((function(t, n) {
    if (!e.hasOwnProperty("login") || !e.login) return m(e, t, n);
    var a;
    new Promise((function(e, t) {
      a ? s.default.wechatAutoLogin().then((function(t) {
        e({
          token: t.data.token,
          secret: t.data.secret
        })
      })).catch((function(e) {
        t()
      })) : r.default.checkLoginStatus().then((function(n) {
        if (n.isLogin) {
          var r = a ? "" : i.default.getSync(l.APP_TOKEN_CACHE_KEY);
          if (r) return e({
            token: r.token,
            secret: r.secret
          })
        } else t()
      }))
    })).then((function(r) {
      return e.token = r.token, e.secret = r.secret, m(e, t, n)
    })).catch((function(e) {
      n(e)
    }))
  }))
};
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../@babel/runtime/helpers/asyncToGenerator");
require("../../@babel/runtime/helpers/Arrayincludes");
var n = f(require("./URLS")),
  r = f(require("../../utils/loginUtils")),
  i = f(require("../../utils/CacheUtil")),
  a = f(require("../../utils/AESUtil")),
  o = require("../../utils/config.js"),
  u = f(require("../../utils/formData/index")),
  s = (f(require("../../utils/aireyeConnection")), f(require("./umReqs"))),
  c = f(require("../../utils/RSAUtil"));

function f(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var d = require("../../utils/connection").currentEnv,
  l = require("../../utils/constant"),
  p = require("../../utils/hnairsign");
require("../../utils/crypto-js");

function m(e, t, n) {
  var i = {
      abuild: "100",
      akey: a.default.aesDecrypt(o.profile.aCipherK, l.MD_K),
      aname: "海南航空",
      atarget: o.profile.atarget,
      aver: o.profile.version,
      did: "",
      schannel: "xcx",
      sname: "xcx",
      stime: "",
      sver: "2.0.0",
      szone: "+0800",
      gtcid: ""
    },
    s = {
      common: Object.assign(i, {
        stime: (new Date).getTime()
      }),
      data: e.data || {}
    };
  if (e.url) {
    var c = function(e) {
        var t = (e = e || "").split("?"),
          n = t[0],
          r = (t[1] || "").split("&"),
          i = {};
        return r.forEach((function(e) {
          if (e) {
            var t = e.split("=");
            i[t[0]] = t[1]
          }
        })), {
          site: n,
          param: i
        }
      }(e.url),
      f = e.url + "?",
      d = o.profile.signSalt,
      m = r.default.getAppUserInfo(),
      h = "";
    e.hasOwnProperty("login") && e.login && (h = e.token, c.param.token = h);
    var g = function(e, t, n, r) {
        var i = {},
          u = n.common,
          s = n.data;
        for (var c in u) i[c] = u[c];
        for (var c in s) Array.isArray(s[c]) || (i[c] = s[c]);
        var f = a.default.aesDecrypt(o.profile.signCipherK, l.MD_K);
        return p._makeSign("", t, i, f, r)
      }(0, c.param, s, d),
      v = "";
    for (var y in c.param) v += "&".concat(y, "=").concat(c.param[y]);
    f += "hnairSign=" + g + v;
    var w = "";
    m && m.user && (w = m.user.cid || "");
    var _ = new u.default;
    _.append("body", s), _.appendFile("file", e.filePath);
    var S = _.getData();
    wx.request({
      url: f,
      data: S.buffer,
      timeout: e.timeout || 3e4,
      method: e.method || "POST",
      header: {
        "content-type": S.contentType,
        "end-user": w,
        env: o.profile.clientEnv
      },
      success: function(e) {
        200 == e.statusCode && e.data && e.data.data && e.data.data.imageIds && e.data.data.imageIds.length ? t(e.data.data.imageIds[0]) : n(e.data)
      },
      fail: function(e) {
        n(e)
      },
      complete: function(e) {}
    })
  }
}

function h() {
  return (h = t(e().mark((function t() {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.abrupt("return", new Promise((function(e) {
            var t = l.COUNTRY_LIST_DATA_CACHE_KEY,
              r = i.default.getSync(t);
            if (r && r.countryList) return e(r.countryList);
            wx.hnaRequest({
              url: n.default.GetCountryList,
              method: "POST",
              success: function(n) {
                var r = n.data.showObj.countryList || [];
                i.default.setSync(t, {
                  countryList: r
                }, 72e5), e(r)
              },
              fail: function() {
                e(null)
              }
            })
          })));
        case 1:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}