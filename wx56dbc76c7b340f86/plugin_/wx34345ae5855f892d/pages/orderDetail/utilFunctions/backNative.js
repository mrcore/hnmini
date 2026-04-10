Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = function() {
  return new Promise((function(e, t) {
    wx.navigateBackNative({
      success: function() {
        e(null)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
};