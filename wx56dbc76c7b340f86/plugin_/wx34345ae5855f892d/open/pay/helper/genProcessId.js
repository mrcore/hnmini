Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = wx.getAccountInfoSync().miniProgram.appId;
exports.default = function(t) {
  return (t || e) + ":" + (new Date).getTime() + ":" + Math.floor(1e4 * Math.random())
};