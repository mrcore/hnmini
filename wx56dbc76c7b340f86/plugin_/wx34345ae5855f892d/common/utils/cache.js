Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.clearStorage = exports.removeStorage = exports.setStorage = exports.getStorage = void 0;
exports.getStorage = function(e) {
  var r = wx.getStorageSync(e);
  return r.expire && r.expire < Date.now() ? null : r.value
}, exports.setStorage = function(e, r, t) {
  return void 0 === t && (t = 6048e5), wx.setStorageSync(e, {
    expire: t ? t + Date.now() : 0,
    value: r
  })
}, exports.removeStorage = function(e) {
  return wx.removeStorageSync(e)
}, exports.clearStorage = function() {
  return wx.clearStorageSync()
};