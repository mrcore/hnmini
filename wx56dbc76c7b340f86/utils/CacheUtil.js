Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e;
(e = require("./constant")) && e.__esModule;
var t = {
    getSync: function(e) {
      var t = e + "DeadLine",
        n = wx.getStorageSync(t);
      return !n || parseInt(n) < 0 || (new Date).getTime() < n ? wx.getStorageSync(e) : null
    },
    set: function(e, t, n) {
      if (n) {
        var r = (new Date).getTime() + n;
        wx.setStorageSync(e + "DeadLine", r)
      } else wx.setStorageSync(e + "DeadLine", -1);
      return new Promise((function(n, r) {
        wx.setStorage({
          data: t,
          key: e,
          success: function() {
            n()
          },
          fail: function() {
            r()
          }
        })
      }))
    },
    setSync: function(e, t, n) {
      if (n) {
        var r = (new Date).getTime() + n;
        wx.setStorageSync(e + "DeadLine", r)
      } else wx.setStorageSync(e + "DeadLine", -1);
      return wx.setStorageSync(e, t)
    },
    removeStorageSync: function(e) {
      wx.removeStorageSync(e), wx.removeStorageSync(e + "DeadLine")
    }
  },
  n = t;
exports.default = n;