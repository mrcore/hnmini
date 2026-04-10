Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getLiveInfo = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "airuDomain",
      url: t.default.GetRoomList,
      data: e,
      method: "POST",
      success: function(e) {
        n(e)
      },
      fail: function(e) {
        n(e)
      }
    })
  }))
};
var e, t = (e = require("./URLS")) && e.__esModule ? e : {
  default: e
};
require("../../utils/connection").currentEnv;