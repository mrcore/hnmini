Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.sendLocusReportData = function(e) {
  var o = {};
  wx.request({
    url: t.profile.nmDomain + a.default.sendLocusReportData,
    data: e.data,
    timeout: o.timeout || 3e4,
    method: o.method || "POST",
    header: e.headers,
    dataType: "protobuf",
    success: function(e) {
      e && e.data && e.data.success, o.complete && o.complete(e.data)
    },
    fail: function(e) {
      o.fail && o.fail(e.data)
    },
    complete: function(e) {}
  })
}, exports.sendReportData = function(e) {
  var o = {};
  wx.request({
    url: t.profile.nmDomain + a.default.sendReportData,
    data: e.data,
    timeout: o.timeout || 3e4,
    method: o.method || "POST",
    header: e.headers,
    dataType: "protobuf",
    success: function(e) {
      e && e.data && e.data.success, o.complete && o.complete(e.data)
    },
    fail: function(e) {
      o.fail && o.fail(e.data)
    },
    complete: function(e) {}
  })
};
var e, t = require("../../utils/config.js"),
  a = (e = require("./URLS")) && e.__esModule ? e : {
    default: e
  };