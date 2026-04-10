Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.ENV_VERSION = void 0, exports.ENV_VERSION = "release", exports.default = function(e, t) {
  var o = e.isFromChannels,
    a = e.realAppid,
    n = e.extraData,
    i = t.url,
    s = t.success,
    l = t.fail,
    r = t.complete;
  if (o) {
    var c = {
      appId: a,
      path: i,
      envVersion: exports.ENV_VERSION,
      success: function() {
        "function" == typeof s && s({
          eventChannel: {
            emit: function() {}
          }
        })
      },
      fail: function(e) {
        console.log("--debug--", "navigateTo fail", e), "function" == typeof l && l(e)
      },
      complete: r,
      extraData: n || {}
    };
    console.log("--debug--", "navigateTo", c), wx.navigateToMiniProgramDirectly(c)
  } else wx.navigateTo({
    url: i,
    success: s,
    fail: l,
    complete: r
  })
};