Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./navigateTo");
exports.default = function(r, s) {
  var a = r.isFromChannels,
    i = r.realAppid,
    t = s.url,
    c = s.success,
    l = s.fail,
    o = s.complete;
  a ? wx.navigateToMiniProgramDirectly({
    appId: i,
    path: t,
    envVersion: e.ENV_VERSION,
    success: c,
    fail: l,
    complete: o
  }) : wx.redirectTo({
    url: t,
    success: c,
    fail: l,
    complete: o
  })
};