Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../@babel/runtime/helpers/objectSpread2"),
  r = require("../@babel/runtime/helpers/asyncToGenerator"),
  n = p(require("./loginUtils")),
  a = p(require("../utils/CacheUtil")),
  i = p(require("../utils/APMReport")),
  s = require("./config"),
  o = p(require("../utils/AESUtil")),
  c = p(require("./bookUtils")),
  u = p(require("../base/requests/umReqs")),
  l = p(require("./cmsUtil")),
  d = require("./riskControl");

function p(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var f = require("../utils/constant"),
  k = require("../utils/hnairsign"),
  g = require("./crypto-js"),
  h = {},
  v = (getApp(), {
    abuild: "100",
    akey: o.default.aesDecrypt(s.profile.aCipherK, f.MD_K),
    aname: "海南航空",
    atarget: s.profile.atarget,
    aver: s.profile.version,
    did: "",
    schannel: "xcx",
    sname: "xcx",
    caller: "xcx",
    stime: "",
    sver: "2.0.0",
    szone: "+0800",
    gtcid: ""
  });

function x(e) {
  var t = (e = e || "").split("?"),
    r = t[0],
    n = (t[1] || "").split("&"),
    a = {};
  return n.forEach((function(e) {
    if (e) {
      var t = e.split("=");
      a[t[0]] = t[1]
    }
  })), {
    site: r,
    param: a
  }
}
h.getAccessToken = function(e) {
  return new Promise((function(t, r) {
    e ? u.default.wechatAutoLogin().then((function(e) {
      t({
        token: e.data.token,
        secret: e.data.secret
      })
    })).catch((function(e) {
      r()
    })) : n.default.checkLoginStatus().then((function(n) {
      if (n.isLogin) {
        var i = e ? "" : a.default.getSync(f.APP_TOKEN_CACHE_KEY);
        if (i) return t({
          token: i.token,
          secret: i.secret
        })
      } else r()
    }));
    var i = e ? "" : a.default.getSync(f.APP_TOKEN_CACHE_KEY);
    if (i) return t({
      token: i.token,
      secret: i.secret
    })
  }))
}, h.request = function(e) {
  if (e.path) {
    var t = this;
    return e.retryGetToken = 1, new Promise((function(r, a) {
      if (e.hasOwnProperty("login") && e.login) t.getAccessToken().then((function(n) {
        return e.token = n.token, e.secret = n.secret, t.__request(e, r, a)
      })).catch((function(e) {
        a(e)
      }));
      else {
        if (!e.hasOwnProperty("needToken") || !e.needToken) return t.__request(e, r, a);
        n.default.checkLoginStatus().then((function(n) {
          n.isLogin ? t.getAccessToken().then((function(n) {
            return e.token = n.token, e.secret = n.secret, t.__request(e, r, a)
          })).catch((function(e) {
            a(e)
          })) : t.__request(e, r, a)
        }))
      }
    }))
  }
}, h.__request = function() {
  var u = r(e().mark((function u(p, k, h) {
    var y, _, b, C, T, q, A, O, E, P, D, S, w, K, I, M, j, B, L, N, R, U, G, H, W;
    return e().wrap((function(u) {
      for (;;) switch (u.prev = u.next) {
        case 0:
          if ((p = p || {}).data = p.data || {}, y = {}, y = p.data, _ = (new Date).getTime(), b = null == a.default.getSync(f.OPEN_ID) ? "" : a.default.getSync(f.OPEN_ID), C = c.default.uuid().replaceAll("-", ""), T = o.default.aesDecrypt(s.profile.signCipherK, f.MD_K), q = o.default.aesEncrypt(C + _ + b, T), A = {}, -1 != p.path.indexOf("/journey")) {
            u.next = 21;
            break
          }
          return u.prev = 11, u.next = 14, l.default.getAppletCmsConfigBySubType("ADDITION_PARAMS", "ADD_HEADER", "校验参数");
        case 14:
          (O = u.sent) && (D = null === (E = O.split(":")) || void 0 === E ? void 0 : E[0], S = null === (P = O.split(":")) || void 0 === P ? void 0 : P[1], D && S && (A[D] = S)), u.next = 21;
          break;
        case 18:
          u.prev = 18, u.t0 = u.catch(11), console.log("配置获取失败");
        case 21:
          return u.next = 23, (0, d.getOrInitBlackBox)();
        case 23:
          if (w = u.sent, y.common = Object.assign(v, t({
              stime: _,
              did: b,
              slat: C,
              riskToken: p.sign ? "" : g.MD5(q).toString().toLowerCase(),
              validateToken: p.validateToken || "",
              blackBox: w || ""
            }, A)), K = getCurrentPages(), I = K && K.length ? K[K.length - 1] : {}, y && y.data && (y.data._referer = (null == I ? void 0 : I.route) || ""), p.path) {
            u.next = 29;
            break
          }
          return u.abrupt("return");
        case 29:
          for (U in M = x(p.path), j = (p.service ? s.profile[p.service] : s.profile.appDomain) + M.site + "?", B = "", p.hasOwnProperty("login") && p.login && (B = p.token, M.param.token = B), p.hasOwnProperty("needToken") && p.needToken && p.token && (B = p.token, M.param.token = B), ["/checkin/peCheckIn/preCheck", "/checkin/peCheckIn/eBoardPass", "/checkin/peCheckIn/eBoardPassStatus"].indexOf(p.path) > -1 && (M.param.token = p.token, y.data.userToken = p.token), L = s.profile.signSalt, M.site.indexOf("/user/") > -1 && (L = p.secret), p.sessionCode && (M.param.sessionCode = p.sessionCode), N = m("", M.param, y, L), R = "", M.param) R += "&".concat(U, "=").concat(M.param[U]);
          j += "hnairSign=" + N + R, G = this, H = (new Date).getTime(), W = {
            url: (p.service ? s.profile[p.service] : s.profile.appDomain) + M.site,
            startTime: H
          }, wx.request({
            url: j,
            data: y,
            timeout: p.timeout || 3e4,
            method: p.method || "POST",
            header: {
              "content-type": "application/json",
              env: s.profile.clientEnv,
              appver: s.profile.appver ? s.profile.appver : "",
              "trace-id": c.default.uuid().replaceAll("-", "")
            },
            dataType: "json",
            success: function() {
              var t = r(e().mark((function t(r) {
                var a;
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      if (!(r && r.data && r.data.success)) {
                        e.next = 4;
                        break
                      }
                      k(r.data), e.next = 29;
                      break;
                    case 4:
                      if (!r || !r.data || r.data.success || "E00004" !== r.errorCode && "E00004" !== r.data.errorCode && "0075" !== r.errorCode) {
                        e.next = 19;
                        break
                      }
                      if (!(p.retryGetToken > 0)) {
                        e.next = 10;
                        break
                      }
                      p.retryGetToken--, G.getAccessToken(!0).then((function(e) {
                        return p.token = e.token, p.secret = e.secret, G.__request(p, k, h)
                      })).catch((function(e) {
                        h(e)
                      })), e.next = 17;
                      break;
                    case 10:
                      if (!p.loginIntercept) {
                        e.next = 16;
                        break
                      }
                      return n.default.removeLoginStatus(), wx.navigateTo({
                        url: "/pages/login/index"
                      }), e.abrupt("return");
                    case 16:
                      h(r.data);
                    case 17:
                      e.next = 29;
                      break;
                    case 19:
                      if (!(r && r.data && !r.data.success && ["E000167", "E000163"].indexOf(r.data.errorCode) > -1)) {
                        e.next = 28;
                        break
                      }
                      if (!(["E000167"].indexOf(r.data.errorCode) > -1)) {
                        e.next = 25;
                        break
                      }
                      return e.next = 23, (0, d.handleRiskError)(p, k, h, G);
                    case 23:
                      e.next = 26;
                      break;
                    case 25:
                      ["E000163"].indexOf(r.data.errorCode) > -1 && h(r.data);
                    case 26:
                      e.next = 29;
                      break;
                    case 28:
                      r && r.data && !r.data.success && j.indexOf("/appum/miniapp/login") > -1 && (a = getCurrentPages())[a.length - 1].route.indexOf("/excessBaggage/pages/") > -1 && r.data.data.openid ? (r.data.success = !0, k(r.data)) : h(r.data);
                    case 29:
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
              h(e)
            },
            complete: function(e) {
              i.default.addData(e, W)
            }
          });
        case 47:
        case "end":
          return u.stop()
      }
    }), u, this, [
      [11, 18]
    ])
  })));
  return function(e, t, r) {
    return u.apply(this, arguments)
  }
}();
var m = function(e, t, r, n) {
    var a = r,
      i = {};
    for (var c in a) {
      var u = a[c],
        l = JSON.stringify(u);
      if (null === u || "" === u || l.startsWith("{") || Array.isArray(u)) {
        if (null !== u && "" !== u && l.startsWith("{"))
          for (var d in u) {
            var p, g = u[d],
              h = JSON.stringify(g);
            null === g || "" === g || null !== (p = h) && void 0 !== p && p.startsWith("{") || Array.isArray(g) || (i[d] = g)
          }
      } else i[c] = u
    }
    var v = o.default.aesDecrypt(s.profile.signCipherK, f.MD_K);
    return k._makeSign("", t, i, v, n)
  },
  y = h;
exports.default = y;