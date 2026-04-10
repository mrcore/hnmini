Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../util");
exports.default = function(t) {
  return new Promise((function(o, r) {
    var c = {
      method: "ReportClickStream",
      data: JSON.stringify(e.convertToUnderscoreKey(t))
    };
    wx.operateWXData({
      apiName: "ProductMinor",
      reqData: c,
      success: function(t) {
        console.log("reportClickStream success", t), o(e.convertToCamelCaseKey(t))
      },
      fail: function(e) {
        console.log("reportClickStream fail", e), r(e)
      },
      complete: function() {}
    })
  }))
};