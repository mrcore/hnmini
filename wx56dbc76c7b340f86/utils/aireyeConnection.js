Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../@babel/runtime/helpers/objectSpread2"),
  r = require("../@babel/runtime/helpers/asyncToGenerator"),
  n = require("./config"),
  a = l(require("../utils/CacheUtil")),
  i = l(require("./loginUtils")),
  o = l(require("../utils/APMReport")),
  s = l(require("./AESUtil")),
  c = l(require("./bookUtils")),
  u = l(require("./cmsUtil")),
  d = require("./riskControl");

function l(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var f = require("../utils/constant"),
  h = {};
getApp();

function p(e) {
  return g.apply(this, arguments)
}

function g() {
  return (g = r(e().mark((function t(r) {
    var n, a, i, o, s, c;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (n = {}, !(r.indexOf("/journey") > -1)) {
            e.next = 3;
            break
          }
          return e.abrupt("return", n);
        case 3:
          return e.prev = 3, e.next = 6, u.default.getAppletCmsConfigBySubType("ADDITION_PARAMS", "ADD_HEADER", "校验参数");
        case 6:
          return (a = e.sent) && (s = null === (i = a.split(":")) || void 0 === i ? void 0 : i[0], c = null === (o = a.split(":")) || void 0 === o ? void 0 : o[1], s && c && (n[s] = c)), e.abrupt("return", n);
        case 11:
          return e.prev = 11, e.t0 = e.catch(3), console.log("配置获取失败"), e.abrupt("return", n);
        case 15:
        case "end":
          return e.stop()
      }
    }), t, null, [
      [3, 11]
    ])
  })))).apply(this, arguments)
}
h.config = n.profile.aireye, h.getAccessToken = function(e) {
  var t = this,
    r = this;
  return new Promise((function(n, i) {
    var o = e ? "" : a.default.getSync(f.AIREYE_TOKEN_CACHE_KEY);
    if (o) return n({
      accessToken: o
    });
    var c = {
      auth: !1,
      path: "/oauth/getAccessToken",
      method: "GET",
      data: {
        clientId: t.config.clientId,
        client_secret: s.default.aesDecrypt(t.config.clientCipherK, f.MD_K),
        grant_type: t.config.grantType
      },
      timeout: 1e4
    };
    r.request(c).then((function(e) {
      if (e.accessToken) {
        var t = parseInt(e.expiresIn),
          r = (new Date).getTime();
        a.default.set(f.AIREYE_TOKEN_CACHE_KEY, e.accessToken, t - r - 6e4)
      }
      return n(e)
    })).catch((function(e) {
      i(e)
    }))
  }))
}, h.request = function() {
  var a = r(e().mark((function r(a) {
    var o, s, c, u, l, f;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (a.hasOwnProperty("auth") || (a.auth = !0), a.hasOwnProperty("timeout") || (a.timeout = 6e4), a.hasOwnProperty("header") ? (a.header.clientId = this.config.clientId, a.header.env = n.profile.clientEnv, a.header.traceId = i.default.getLoginId()) : a.header = {
              clientId: this.config.clientId,
              env: n.profile.clientEnv,
              traceId: i.default.getLoginId(),
              userSessionId: i.default.getUserSessionId()
            }, a.hasOwnProperty("login") && a.login && (a.header.userSessionId = i.default.getUserSessionId()), a.hasOwnProperty("loginIntercept") || (a.loginIntercept = !0), e.prev = 5, "POST" != a.method) {
            e.next = 16;
            break
          }
          return a.hasOwnProperty("data") || (a.data = {}), (a.path.indexOf("/lfs/airLowFareSearch") > -1 || a.path.indexOf("/lfs/airCtLowFareSearch") > -1 || a.path.indexOf("/lfs/otaLowFareSearch") > -1) && (0, d.getEkingCode)(null, null, 2).then((function(e) {
            e && (a.header.ekingCode = e, a.header["hna-channel"] = "XCX")
          })).catch((function(e) {})), o = getApp(), s = new Date, c = getCurrentPages(), u = c && c.length ? c[c.length - 1] : {}, e.next = 14, p(a.path);
        case 14:
          l = e.sent, a.data.commonRequest = t(o ? {
            deviceId: i.default.getOpenId(),
            deviceName: o.globalData.systemInfo.model,
            deviceOs: o.globalData.systemInfo.system,
            miniPlatformVersion: o.globalData.systemInfo.version,
            miniSdkVersion: o.globalData.systemInfo.SDKVersion,
            clientTime: s.getTime() + "",
            clientVersion: n.profile.clientVersion,
            clientEnv: n.profile.clientEnv,
            seller: a.seller || "",
            _referer: (null == u ? void 0 : u.route) || ""
          } : {
            deviceId: i.default.getOpenId(),
            clientTime: s.getTime() + "",
            clientVersion: n.profile.clientVersion,
            clientEnv: n.profile.clientEnv,
            _referer: (null == u ? void 0 : u.route) || ""
          }, l);
        case 16:
          e.next = 22;
          break;
        case 18:
          e.prev = 18, e.t0 = e.catch(5), console.error(e.t0), console.error("set common request error");
        case 22:
          return a.retryGetToken = 1, a.retryGetWechatSessionKey = 1, f = this, e.abrupt("return", new Promise((function(e, t) {
            if (!a.auth) return f.__request(a, e, t);
            f.getAccessToken().then((function(r) {
              return a.header.token = r.accessToken, f.__request(a, e, t)
            })).catch((function(e) {
              t(e)
            }))
          })));
        case 26:
        case "end":
          return e.stop()
      }
    }), r, this, [
      [5, 18]
    ])
  })));
  return function(e) {
    return a.apply(this, arguments)
  }
}(), h.__request = function() {
  var n = r(e().mark((function n(a, s, u) {
    var l, f, h, g, m;
    return e().wrap((function(n) {
      for (;;) switch (n.prev = n.next) {
        case 0:
          return l = this, n.next = 3, (0, d.getOrInitBlackBox)();
        case 3:
          return f = n.sent, n.next = 6, p(a.path);
        case 6:
          h = n.sent, a.data.commonRequest = t(t({}, a.data.commonRequest), {}, {
            schannel: "xcx",
            caller: "xcx",
            validateToken: a.validateToken || "",
            blackBox: f || ""
          }, h), g = (new Date).getTime(), m = {
            url: this.config.service + a.path,
            startTime: g
          }, a.header["trace-id"] = c.default.uuid().replaceAll("-", ""), wx.request({
            url: this.config.service + a.path,
            method: a.method,
            header: a.header,
            data: a.data,
            timeout: a.timeout,
            success: function() {
              var t = r(e().mark((function t(r) {
                var n;
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      if ((0, d.updateEkingCode)(r), 521 !== r.statusCode) {
                        e.next = 6;
                        break
                      }
                      wx.showToast({
                        title: "太火爆了，请稍后再试试吧",
                        icon: "none",
                        duration: 2e3
                      }), u(r), e.next = 27;
                      break;
                    case 6:
                      if (200 === r.statusCode) {
                        e.next = 10;
                        break
                      }
                      r.header && r.header["grpc-status"] && "4" == r.header["grpc-status"] && a.retryGetToken > 0 ? (a.retryGetToken--, l.getAccessToken(!0).then((function(e) {
                        return a.header.token = e.accessToken, l.__request(a, s, u)
                      })).catch((function(e) {
                        u(e)
                      }))) : u(r), e.next = 27;
                      break;
                    case 10:
                      if ("0003" !== (null == r || null === (n = r.data) || void 0 === n ? void 0 : n.code)) {
                        e.next = 15;
                        break
                      }
                      a.retryGetToken--, l.getAccessToken(!0).then((function(e) {
                        return a.header.token = e.accessToken, l.__request(a, s, u)
                      })).catch((function(e) {
                        u(e)
                      })), e.next = 27;
                      break;
                    case 15:
                      if (!r.data || "0310" != r.data.code && "um0408" != r.data.code || i.default.removeLoginStatus(), !a.loginIntercept || !r.data || "0310" != r.data.code) {
                        e.next = 19;
                        break
                      }
                      return wx.navigateTo({
                        url: "/pages/login/index"
                      }), e.abrupt("return");
                    case 19:
                      if (!(r.data && ["E000167", "E000163"].indexOf(r.data.code) > -1)) {
                        e.next = 26;
                        break
                      }
                      if (!(["E000167"].indexOf(r.data.code) > -1)) {
                        e.next = 25;
                        break
                      }
                      return e.next = 23, (0, d.handleRiskError)(a, s, u, l);
                    case 23:
                      e.next = 26;
                      break;
                    case 25:
                      ["E000163"].indexOf(r.data.code) > -1 && u(r.data);
                    case 26:
                      !r.data || "um0406" != r.data.code && "um0132" != r.data.code ? s(r.data) : i.default.refreshWechatSessionKey().then((function(e) {
                        if (a.retryGetWechatSessionKey > 0) return a.data.code = e, a.retryGetWechatSessionKey--, l.__request(a, s, u);
                        s(r.data)
                      })).catch((function(e) {
                        console.error(e), s(r.data)
                      }));
                    case 27:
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
              u(e)
            },
            complete: function(e) {
              o.default.addData(e, m)
            }
          });
        case 12:
        case "end":
          return n.stop()
      }
    }), n, this)
  })));
  return function(e, t, r) {
    return n.apply(this, arguments)
  }
}();
var m = h;
exports.default = m;