Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.isC2C = exports.picOperate = exports.getRandomIndex = exports.urlAddParam = void 0;
var r = require("../const/const"),
  t = require("../../../libs/util"),
  e = wx.getSystemInfoSync();
exports.urlAddParam = function(r, t, e) {
  var i = r.split("?");
  if (0 === i.length) return r;
  if (1 === i.length) return r + "?" + t + "=" + e;
  var a = i[0],
    n = i[1].split("&"),
    o = {};
  n.forEach((function(r) {
    var t = r.split("="),
      e = t[0],
      i = t[1];
    o[e] = i || ""
  })), o[t] = e;
  var s = "";
  return Object.keys(o).forEach((function(r) {
    var t = o[r] || "";
    s = s + "&" + r + "=" + t
  })), a + "?" + s
};
var i = function(r) {
  var t = e.pixelRatio || 2;
  return Math.ceil(r * t * 414 / 375)
};
exports.getRandomIndex = function(r, t) {
  return Math.floor(Math.random() * (t - r + 1) + r)
}, exports.picOperate = function(a, n, o) {
  if (n || (n = 176), -1 !== a.indexOf("token")) return a;
  if (a.startsWith(r.picDomainC2C.TENCENTCLOUDCOM) || a.startsWith(r.picDomainC2C.QQCOM)) {
    var s = "mac" !== e.platform && t.compareVersion(e.SDKVersion, "2.9.0") >= 0,
      p = "imageView2/1/w/" + i(n) + (s ? "/format/webp" : ""),
      u = "imageView2/3/w/" + i(n) + "|imageView2|imageMogr2/interlace/1/format/jpg",
      c = o ? u : p;
    return exports.urlAddParam(a, c, "")
  }
  return a
}, exports.isC2C = function(t) {
  return t.startsWith(r.picDomainC2C.TENCENTCLOUDCOM) || t.startsWith(r.picDomainC2C.QQCOM)
}, exports.default = {};