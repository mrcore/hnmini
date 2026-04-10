Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getMemberInfo = function() {
  return new Promise((function(e, t) {
    wx.hnaRequest({
      url: n.default.MemberInfo,
      success: function(n) {
        e(n)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
}, exports.getMemberStat = function() {
  return new Promise((function(e, t) {
    wx.hnaRequest({
      url: n.default.GetMemberStat,
      success: function(n) {
        e(n)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
}, exports.queryMemberTierAndAccount = function() {
  return new Promise((function(e, t) {
    wx.hnaRequest({
      url: n.default.QueryMemberTierAndAccount,
      success: function(n) {
        e(n)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
};
var e, n = (e = require("./URLS")) && e.__esModule ? e : {
  default: e
};