Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.isDragSort = exports.getResizePicRule = exports.getPreviewList = exports.uuid = void 0;
var e = require("../consts/uploadStatus"),
  t = require("../consts/resizeMap");
exports.uuid = function() {
  for (var e = [], t = 0; t < 36; t++) e[t] = "0123456789abcdef".substr(Math.floor(16 * Math.random()), 1);
  return e[14] = "4", e[19] = "0123456789abcdef".substr(3 & e[19] | 8, 1), e[8] = "-", e[13] = "-", e[18] = "-", e[23] = "-", e.join("")
}, exports.getPreviewList = function(t) {
  return t.filter((function(t) {
    return !!t.previewUrl && (!t.hasOwnProperty("status") || ("" === t.status || t.status === e.uploadStatus.SUCCESS))
  }))
}, exports.getResizePicRule = function(e) {
  var r = [];
  return e.forEach((function(e) {
    r.push({
      name: e,
      rule: t.resizeMap[e]
    })
  })), {
    return_info: !0,
    rules: r
  }
}, exports.isDragSort = function(t, r) {
  var s;
  if (r) {
    s = !0;
    for (var u = 0; t.length > u; u++) {
      var o = t[u];
      if (o.status && o.status === e.uploadStatus.UPLOADING) {
        s = !1;
        break
      }
    }
  } else s = !1;
  return s
};