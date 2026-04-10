Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../behaviors/commonBehavior");
Page({
  behaviors: [e.default],
  data: {
    sourcePage: "default",
    type: 0,
    showHomeIcon: !1
  },
  onLoad: function(e) {
    var o = getCurrentPages(),
      a = !1;
    1 === o.length && o[0] === this && (a = !0), this.setData({
      showHomeIcon: a
    });
    var t = e.type ? Number(e.type) : 0;
    e.sourcePage && this.setData({
      sourcePage: e.sourcePage,
      type: t
    })
  },
  onTapHomeBtn: function() {
    console.log("[整店点击home返回]"), wx.reLaunch({
      url: "/pages/index/index"
    })
  }
});