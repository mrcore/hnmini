Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getHttpsUrl = exports.getUrlParam = exports.readFileAsync = exports.sliceFile = void 0;
var t = require("../../../../libs/appWx"),
  e = require("../../../../libs/util");
exports.sliceFile = function(t, e) {
  void 0 === e && (e = 2097152);
  for (var r = t.size, s = 0, i = s + e, n = [], o = 1, a = r; s < r;) {
    var l = {
      position: s,
      length: e < a ? e : a,
      partNum: o,
      hasRetry: 0
    };
    n.push(l), i = (s = i) + e, o++, a -= e
  }
  return n
}, exports.readFileAsync = function(r, s) {
  var i = s.position,
    n = s.length,
    o = Number(i),
    a = Number(n);
  return new Promise((function(i, n) {
    (e.largerThanVersion("2.19.2") ? wx : t.default.getAppWx()).getFileSystemManager().readFile({
      filePath: r,
      position: o,
      length: a,
      success: function(t) {
        i(t.data)
      },
      fail: function(t) {
        console.log("读取文件内容失败", r, s, t), n(t)
      }
    })
  }))
}, exports.getUrlParam = function(t, e) {
  for (var r = "", s = 0, i = t.split("&"); s < i.length; s++) {
    var n = i[s].split("=");
    if (n[0] === e) {
      r = n[1];
      break
    }
  }
  return r
}, exports.getHttpsUrl = function(t) {
  return t.startsWith("http://") || t.startsWith("https://") ? t : "https://" + t
};