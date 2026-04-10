var e = function() {
  return (e = Object.assign || function(e) {
    for (var t, r = 1, o = arguments.length; r < o; r++)
      for (var n in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../../util");
exports.default = function(r) {
  var o = {
    apiName: "ProductMinor",
    reqData: {
      method: "Report1288",
      data: JSON.stringify(t.convertToUnderscoreKey({
        req_list: r
      }))
    },
    requestInQueue: !1
  };
  wx.operateWXData(e(e({}, o), {
    success: function(e) {
      console.log("[cube report] 1288 success", e, r)
    },
    fail: function(e) {
      console.log("[cube report] 1288 fail", e)
    },
    complete: function() {}
  }))
};