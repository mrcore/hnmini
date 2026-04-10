var e = require("../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../@babel/runtime/helpers/objectSpread2"),
  r = require("../@babel/runtime/helpers/asyncToGenerator"),
  a = f(require("../utils/loginUtils")),
  n = f(require("./cmsUtil")),
  i = f(require("../utils/AESUtil")),
  o = require("./config"),
  s = f(require("../utils/constant")),
  u = f(require("../utils/CacheUtil")),
  c = f(require("../base/requests/umReqs")),
  l = require("./riskControl"),
  d = f(require("./constant"));

function f(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var p = require("./hnairsign"),
  k = {
    abuild: "100",
    akey: i.default.aesDecrypt(o.profile.aCipherK, s.default.MD_K),
    aname: "海南航空",
    atarget: o.profile.atarget,
    aver: o.profile.version,
    did: null == u.default.getSync(d.default.OPEN_ID) ? "" : u.default.getSync(d.default.OPEN_ID),
    schannel: "xcx",
    sname: "xcx",
    caller: "xcx",
    stime: "",
    sver: "2.0.0",
    szone: "+0800",
    gtcid: ""
  };

function x(e) {
  var t = (e = e || "").split("?"),
    r = t[0],
    a = (t[1] || "").split("&"),
    n = {};
  return a.forEach((function(e) {
    if (e) {
      var t = e.split("=");
      n[t[0]] = t[1]
    }
  })), {
    site: r,
    param: n
  }
}
var m = function(e, t, r, a) {
  var n = {},
    u = r.common,
    c = r.data;
  for (var l in u) n[l] = u[l];
  for (var l in c) Array.isArray(c[l]) || (n[l] = c[l]);
  var d = i.default.aesDecrypt(o.profile.signCipherK, s.default.MD_K);
  return p._makeSign("", t, n, d, a)
};

function g(e) {
  return new Promise((function(t, r) {
    e ? c.default.wechatAutoLogin().then((function(e) {
      t({
        token: e.data.token,
        secret: e.data.secret
      })
    })).catch((function(e) {
      r()
    })) : a.default.checkLoginStatus().then((function(a) {
      if (a.isLogin) {
        var n = e ? "" : u.default.getSync(d.default.APP_TOKEN_CACHE_KEY);
        if (n) return t({
          token: n.token,
          secret: n.secret
        })
      } else r()
    }))
  }))
}

function v(e) {
  return h.apply(this, arguments)
}

function h() {
  return (h = r(e().mark((function i(s) {
    var u, c, d, f, p, g, v, h, b, y, O, q, E, A, D, S, C, _;
    return e().wrap((function(i) {
      for (;;) switch (i.prev = i.next) {
        case 0:
          return u = this, (s = s || {}).data = s.data || {}, getApp(), -1 == s.url.indexOf("/liveplayer") && -1 == s.url.indexOf("/getJourney") && -1 == s.url.indexOf("/auth") && (s.data.openId = a.default.getOpenId()), s.url.indexOf("/auth/") > -1 && s.token && (s.data.userToken = s.token), i.next = 8, (0, l.getOrInitBlackBox)();
        case 8:
          if (c = i.sent, d = {}, f = {}, -1 != s.url.indexOf("/journey")) {
            i.next = 22;
            break
          }
          return i.prev = 12, i.next = 15, n.default.getAppletCmsConfigBySubType("ADDITION_PARAMS", "ADD_HEADER", "校验参数");
        case 15:
          (p = i.sent) && (h = null === (g = p.split(":")) || void 0 === g ? void 0 : g[0], b = null === (v = p.split(":")) || void 0 === v ? void 0 : v[1], h && b && (f[h] = b)), i.next = 22;
          break;
        case 19:
          i.prev = 19, i.t0 = i.catch(12), console.log("配置获取失败");
        case 22:
          if (d = {
              common: Object.assign(k, t({
                stime: (new Date).getTime(),
                validateToken: s.validateToken || "",
                blackBox: c || ""
              }, f)),
              data: s.data || {}
            }, s.url) {
            i.next = 25;
            break
          }
          return i.abrupt("return");
        case 25:
          for (C in y = x(s.url), O = (s.service ? o.profile[s.service] : o.profile.reqDomain) + y.site + "?", q = o.profile.signSalt, E = "", (A = a.default.getAppUserInfo()) && A.token && (y.site.indexOf("/user/") > -1 || y.site.indexOf("/miniapp/unbind") > -1) ? (E = A.token, y.param.token = E, q = A.secret) : (y.site.indexOf("/journey") > -1 && s.token || y.site.indexOf("/larryorder/") > -1 && s.token || y.site.indexOf("/auth/") > -1 && s.token) && (y.param.token = s.token), D = m(0, y.param, d, q), S = "", y.param) S += "&".concat(C, "=").concat(y.param[C]);
          O += "hnairSign=" + D + S, _ = "", A && A.user && (_ = A.user.cid || ""), wx.request({
            url: O,
            data: d,
            timeout: s.timeout || 3e4,
            method: s.method || "POST",
            header: {
              "content-type": "application/json",
              "end-user": _,
              env: o.profile.clientEnv
            },
            dataType: "json",
            success: function() {
              var t = r(e().mark((function t(r) {
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      if (!(r && r.data && r.data.success)) {
                        e.next = 4;
                        break
                      }
                      s.success && s.success(Object.assign(r.data, {
                        atarget: o.profile.atarget
                      })), e.next = 19;
                      break;
                    case 4:
                      if (!r || !r.data || r.data.success || "E00004" !== r.data.errorCode) {
                        e.next = 9;
                        break
                      }
                      a.default.removeLoginStatus(), s.fail && s.fail(r.data), e.next = 19;
                      break;
                    case 9:
                      if (!(r && r.data && !r.data.success && ["E000167", "E000163"].indexOf(r.data.errorCode) > -1)) {
                        e.next = 18;
                        break
                      }
                      if (!(["E000167"].indexOf(r.data.errorCode) > -1)) {
                        e.next = 15;
                        break
                      }
                      return e.next = 13, (0, l.handleRiskError)(s, "", "", u);
                    case 13:
                      e.next = 16;
                      break;
                    case 15:
                      ["E000163"].indexOf(r.data.errorCode) > -1 && reject(r.data);
                    case 16:
                      e.next = 19;
                      break;
                    case 18:
                      s.fail && s.fail(r.data);
                    case 19:
                      s.complete && s.complete(r.data);
                    case 20:
                    case "end":
                      return e.stop()
                  }
                }), t)
              })));
              return function(e) {
                return t.apply(this, arguments)
              }
            }(),
            fail: function(e) {
              s.fail && s.fail(e.data)
            },
            complete: function(e) {}
          });
        case 38:
        case "end":
          return i.stop()
      }
    }), i, this, [
      [12, 19]
    ])
  })))).apply(this, arguments)
}
module.exports = {
  currentEnv: o.env,
  request: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    e.url && (e.retryGetToken = 1, e.hasOwnProperty("login") && e.login ? g().then((function(t) {
      e.token = t.token, e.secret = t.secret, v(e)
    })).catch((function(e) {
      console.log("error: ", e)
    })) : v(e))
  }
};