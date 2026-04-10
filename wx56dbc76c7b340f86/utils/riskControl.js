Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getEkingCode = v, exports.getOrInitBlackBox = h, exports.handleRiskError = y, exports.setCurrentPage = function(e) {
  d = e
}, exports.setRiskControlInstance = function(e) {
  f = e
}, exports.updateEkingCode = function(e) {
  return C.apply(this, arguments)
};
var e = require("../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../@babel/runtime/helpers/asyncToGenerator"),
  n = l(require("../base/requests/URLS")),
  r = l(require("./CacheUtil")),
  o = l(require("./LocusReport")),
  a = l(require("./AESUtil")),
  u = require("./config"),
  i = l(require("./constant"));

function l(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = !1,
  c = [],
  f = null,
  d = null,
  p = !1,
  g = {
    appKey: a.default.aesDecrypt(u.profile.tdCipherK, i.default.MD_K),
    partnerCode: "hainanair",
    channel: "hnair_xcx"
  };
var k = null;

function h() {
  var e = r.default.getSync("tdfkblackBox");
  return e ? Promise.resolve(e) : k || (console.log("blackBox 不存在，尝试初始化设备指纹..."), (k = new Promise((function(e) {
    var t = getCurrentPages(),
      n = t && t.length ? t[t.length - 1] : {};
    try {
      var a = new(requirePlugin("tdfp-plugin").FMAgent)(g),
        u = wx.getStorageSync("openID") || "",
        i = wx.getStorageSync("unionID") || "";
      a.getDeviceInfo({
        openid: u,
        unionid: i,
        mode: "plugin"
      }).then((function(t) {
        if (console.log("getDeviceInfo", t), 0 === t.apiStatus.code) {
          (null == n ? void 0 : n.route) && o.default.addData(["同盾风控", n.route, "初始化，获取blackBox成功"], "GET_BLACKBOX_SUCCESS", JSON.stringify(t));
          var a = t.blackBox,
            u = t.sealedResult;
          console.log("blackBox 初始化成功"), e(a), r.default.setSync("tdfkblackBox", a, 864e5), r.default.setSync("sealedResult", u, 864e5), v(a, u, 2)
        } else(null == n ? void 0 : n.route) && o.default.addData(["同盾风控", n.route, "获取blackBox失败"], "GET_BLACKBOX_FAIL", JSON.stringify(t)), e("")
      })).catch((function(t) {
        console.error(t), (null == n ? void 0 : n.route) && o.default.addData(["同盾风控", n.route, "设备指纹初始化失败"], "INIT_DEVICEINFO_FAIL", JSON.stringify(t.message)), e("")
      }))
    } catch (t) {
      (null == n ? void 0 : n.route) && o.default.addData(["同盾风控", n.route, "加载tdfp-plugin失败"], "LOADING_TDFP_PLUGIN_FAIL", JSON.stringify(t.message)), e("")
    }
  }))).finally((function() {
    setTimeout((function() {
      k = null
    }), 0)
  })), k)
}

function v(e, t, n) {
  return x.apply(this, arguments)
}

function x() {
  return (x = t(e().mark((function t(o, a, l) {
    var s;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (!(s = r.default.getSync(i.default.EKING_CODE))) {
            e.next = 3;
            break
          }
          return e.abrupt("return", s);
        case 3:
          if (null == o && (o = r.default.getSync("tdfkblackBox")), null == a && (a = r.default.getSync("sealedResult")), !(p || l < 0 || null == o || null == a)) {
            e.next = 7;
            break
          }
          return e.abrupt("return");
        case 7:
          return e.abrupt("return", new Promise((function(e, t) {
            p = !0;
            var c = {
              preventBox: o,
              preventCid: a
            };
            wx.request({
              url: u.profile.fluxControlHost + n.default.preventInfoReceive,
              header: {
                "hna-channel": "XCX"
              },
              data: c,
              method: "POST",
              success: function(t) {
                console.log("res is", t), t && 200 === t.statusCode && t.data && 0 == t.data.code ? (s = t.data.ekingCode, r.default.setSync(i.default.EKING_CODE, s, 9e5), p = !1, e(s)) : setTimeout((function() {
                  p = !1, v(o, a, l - 1)
                }), 3e3)
              },
              fail: function() {
                console.log("getEkingCode fail"), setTimeout((function() {
                  p = !1, v(o, a, l - 1)
                }), 3e3)
              }
            })
          })));
        case 8:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function C() {
  return (C = t(e().mark((function t(n) {
    var o, a, u, l, s, c;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          null != n && 200 === n.statusCode && null != (o = n.cookies) && o.length > 0 && (a = o[0], u = a.split(";"), null != (l = u[0]) && l.indexOf("ekingCode") > -1 && (s = l.split("=")).length > 1 && (c = s[1], r.default.setSync(i.default.EKING_CODE, c, 9e5)));
        case 1:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function y(e, t, n, r, o) {
  return _.apply(this, arguments)
}

function _() {
  return (_ = t(e().mark((function n(r, o, a, u, i) {
    return e().wrap((function(n) {
      for (;;) switch (n.prev = n.next) {
        case 0:
          return n.abrupt("return", new Promise(function() {
            var n = t(e().mark((function t(n, i) {
              var l, p;
              return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (p = function() {
                        d.successHandler = null, d.closeHandler = null, d.errorHandler = null, s = !1, c = []
                      }, !s) {
                      e.next = 4;
                      break
                    }
                    return c.push({
                      options: r,
                      resolve: o,
                      reject: a,
                      me: u
                    }), e.abrupt("return", !0);
                  case 4:
                    if (s = !0, f) {
                      e.next = 8;
                      break
                    }
                    return setTimeout((function() {
                      s = !1, y(r, o, a, u)
                    }), 300), e.abrupt("return", !0);
                  case 8:
                    return e.next = 10, h();
                  case 10:
                    l = e.sent, console.log("当前 blackBox:", l ? "存在" : "为空"), d._isTriggerRiskControl = !0, d._isVerified = !1, console.log("是否触发了风控", d._isTriggerRiskControl, "是否已验证_isVerified", d._isVerified), "function" == typeof d.riskHandleDataCallback && d.riskHandleData(), d.successHandler = function(e) {
                      var t = e.detail.validateToken;
                      for (d._isVerified = !0, console.log("风控验证成功，token:", t, d._isVerified), r.validateToken = t, u.__request(r, o, a); c.length > 0;) {
                        var n = c.shift();
                        n.options.validateToken = t, u.__request(n.options, n.resolve, n.reject, n.me)
                      }
                      p()
                    }, d.closeHandler = function() {
                      console.log("关闭弹框"), "function" == typeof d.riskCloseCallback && d.riskCloseCallback(), p()
                    }, d.errorHandler = function(e) {}, wx.hideLoading(), f.show();
                  case 21:
                  case "end":
                    return e.stop()
                }
              }), t)
            })));
            return function(e, t) {
              return n.apply(this, arguments)
            }
          }()));
        case 1:
        case "end":
          return n.stop()
      }
    }), n)
  })))).apply(this, arguments)
}