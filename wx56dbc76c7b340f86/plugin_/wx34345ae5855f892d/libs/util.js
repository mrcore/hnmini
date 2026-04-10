var e = require("../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.stringToSplitObject = exports.checkIsColor = exports.formatTimeWithYear = exports.formatTime = exports.uuid = exports.len = exports.checkInLive = exports.checkIsHalfPage = exports.isRBGNearToWhite = exports.rgbToHsl = exports.largerThanVersion = exports.copy = exports.updatePackage = exports.formateArriveTime = exports.compareVersion = exports.convertToCamelCaseKey = exports.convertToUnderscoreKey = void 0;
var r, t = require("../config/global"),
  o = require("./logger/index"),
  n = require("lodash.camelcase"),
  s = function(e) {
    return e.replace(/([A-Z])/g, "_$1").toLowerCase()
  },
  a = function(e) {
    return n(e)
  },
  i = function r(t, o) {
    var n = "camel" === t ? a : s;
    if (function(r) {
        var t = e(r);
        return null != r && "object" === t
      }(o)) {
      var i = {};
      return Object.keys(o).forEach((function(e) {
        var s = o[e];
        "[object Array]" === Object.prototype.toString.call(s) ? i[n(e)] = function(e, r, t) {
          for (var o = -1, n = null == e ? 0 : e.length, s = new Array(n); ++o < n;) s[o] = r(t, e[o]);
          return s
        }(s, r, t) : "[object Object]" === Object.prototype.toString.call(s) ? i[n(e)] = r(t, s) : i[n(e)] = s
      })), i
    }
    return o
  };

function c(e) {
  return (e + 100 + "").substring(1)
}
exports.convertToUnderscoreKey = function(e) {
    return i("underscore", e)
  }, exports.convertToCamelCaseKey = function(e) {
    return i("camel", e)
  }, exports.compareVersion = function(e, r) {
    e = e.split("."), r = r.split(".");
    for (var t = Math.max(e.length, r.length); e.length < t;) e.push("0");
    for (; r.length < t;) r.push("0");
    for (var o = 0; o < t; o++) {
      var n = parseInt(e[o], 10),
        s = parseInt(r[o], 10);
      if (n > s) return 1;
      if (n < s) return -1
    }
    return 0
  }, exports.formateArriveTime = function(e) {
    var r = new Date,
      t = r.getHours(),
      o = r.getMinutes(),
      n = Math.floor((o + e) / 60),
      s = (o = (o + e) % 60).toString();
    return o < 10 && (s = "0" + o), (t += n) + ":" + s
  }, exports.updatePackage = function(e) {
    t.default.isUpdateReady && "home" === e && wx.showModal({
      title: "更新提示",
      content: "新版本已经准备好，是否重启应用？",
      success: function(e) {
        e.confirm && (t.default.updateManager.applyUpdate(), t.default.isUpdateReady = !1)
      }
    })
  }, exports.copy = function(e) {
    return JSON.parse(JSON.stringify(e))
  }, exports.largerThanVersion = function(e) {
    var r = wx.getSystemInfoSync().SDKVersion;
    return exports.compareVersion(r, e) >= 0
  }, exports.rgbToHsl = function(e, r, t, o) {
    e /= 255, r /= 255, t /= 255;
    var n, s, a = Math.max(e, r, t),
      i = Math.min(e, r, t),
      c = (a + i) / 2;
    if (a === i) n = 0, s = 0;
    else {
      var u = a - i;
      switch (s = c > .5 ? u / (2 - a - i) : u / (a + i), a) {
        case e:
          n = (r - t) / u + (r < t ? 6 : 0);
          break;
        case r:
          n = (t - e) / u + 2;
          break;
        case t:
          n = (e - r) / u + 4;
          break;
        default:
          console.error("rgbToHsl err")
      }
      n /= 6
    }
    if (o) {
      var l = 100 * n,
        f = 100 * s;
      (l >= 0 && l <= 60 || 100 * l >= 340 && l <= 360) && (console.log("===================================="), console.log("修正H", JSON.parse(JSON.stringify({
        s: s,
        l: c
      }))), console.log("===================================="), c = Math.min(.7, c + .08)), f >= 20 && f <= 70 && (console.log("===================================="), console.log("修正S", JSON.parse(JSON.stringify({
        s: s,
        l: c
      }))), console.log("===================================="), s += .1)
    }
    return {
      h: Number((360 * n).toFixed(0)),
      s: Number((100 * s).toFixed(2)) + "%",
      l: Number(100 * c).toFixed(2) + "%"
    }
  }, exports.isRBGNearToWhite = function(e, r, t) {
    return e >= 238 && r >= 238 && t >= 238
  }, exports.checkIsHalfPage = function() {
    var e = wx.getSystemInfoSync().mode,
      r = "halfPage" === e;
    return o.default.log("[checkIsHalfPage] mode:" + e + ", isHalfPage: " + r), r
  },
  function(e) {
    e[e.LIVE = 1177] = "LIVE", e[e.PROFILE = 1175] = "PROFILE"
  }(r || (r = {})), exports.checkInLive = function(e) {
    return e === r.LIVE
  }, exports.len = function(e) {
    for (var r = 0, t = 0; t < e.length; t++) e.charCodeAt(t) > 127 || 94 === e.charCodeAt(t) ? r += 2 : r++;
    return r
  }, exports.uuid = function() {
    for (var e = [], r = 0; r < 36; r++) e[r] = "0123456789abcdef".substr(Math.floor(16 * Math.random()), 1);
    return e[14] = "4", e[19] = "0123456789abcdef".substr(3 & e[19] | 8, 1), e[8] = "-", e[13] = "-", e[18] = "-", e[23] = "-", e.join("")
  }, exports.formatTime = function(e) {
    var r = new Date(1e3 * e);
    return r.getMonth() + 1 + "月" + r.getDate() + "日 " + c(r.getHours()) + ":" + c(r.getMinutes())
  }, exports.formatTimeWithYear = function(e) {
    var r = new Date(1e3 * e);
    return r.getFullYear() + "/" + (r.getMonth() + 1) + "/" + r.getDate() + " " + c(r.getHours()) + ":" + c(r.getMinutes())
  }, exports.checkIsColor = function(e) {
    var r = "";
    /^rgb\(/.test(e) ? r = "^[rR][gG][Bb][(]([\\s]*(2[0-4][0-9]|25[0-5]|[01]?[0-9][0-9]?)[\\s]*,){2}[\\s]*(2[0-4]\\d|25[0-5]|[01]?\\d\\d?)[\\s]*[)]{1}$" : /^rgba\(/.test(e) ? r = "^[rR][gG][Bb][Aa][(]([\\s]*(2[0-4][0-9]|25[0-5]|[01]?[0-9][0-9]?)[\\s]*,){3}[\\s]*(1|1.0|0|0.[0-9])[\\s]*[)]{1}$" : /^#/.test(e) ? r = "^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$" : /^hsl\(/.test(e) ? r = "^[hH][Ss][Ll][(]([\\s]*(2[0-9][0-9]|360｜3[0-5][0-9]|[01]?[0-9][0-9]?)[\\s]*,)([\\s]*((100|[0-9][0-9]?)%|0)[\\s]*,)([\\s]*((100|[0-9][0-9]?)%|0)[\\s]*)[)]$" : /^hsla\(/.test(e) && (r = "^[hH][Ss][Ll][Aa][(]([\\s]*(2[0-9][0-9]|360｜3[0-5][0-9]|[01]?[0-9][0-9]?)[\\s]*,)([\\s]*((100|[0-9][0-9]?)%|0)[\\s]*,){2}([\\s]*(1|1.0|0|0.[0-9])[\\s]*)[)]$");
    var t = new RegExp(r);
    return null != e.match(t)
  }, exports.stringToSplitObject = function(e, r, t) {
    if (void 0 === r && (r = "detail"), void 0 === t && (t = 4e3), "string" != typeof e || "string" != typeof r || "number" != typeof t) return o.default.error("stringToSplitObject ,参数类型不正确 " + ("string" != typeof e) + "," + ("string" != typeof r) + "," + ("string" != typeof t) + " "), "";
    for (var n = e.length, s = {}, a = 0; a < n; a += t) {
      var i = e.slice(a, a + t);
      s["" + r + (0 === a ? "" : a / t)] = i
    }
    return s
  };