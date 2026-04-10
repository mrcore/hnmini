Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getCacheData = exports.setCacheData = void 0, exports.setCacheData = function(e, t, a) {
  void 0 === a && (a = 3600);
  try {
    var r = e + "_" + wx.getAccountInfoSync().miniProgram.appId + "_cache",
      c = (new Date).getTime() + 1e3 * a,
      o = t;
    wx.setStorageSync(r, {
      expires: c,
      data: o
    })
  } catch (t) {
    console.error("set " + e + " cache fail", t)
  }
}, exports.getCacheData = function(e) {
  try {
    var t = e + "_" + wx.getAccountInfoSync().miniProgram.appId + "_cache",
      a = wx.getStorageSync(t);
    if (a && a.expires && a.data)
      if (!((new Date).getTime() >= a.expires)) return {
        ret: 0,
        data: a.data
      };
    return {
      ret: -1
    }
  } catch (t) {
    return console.error("get " + e + " cache fail", t), {
      ret: -1
    }
  }
};