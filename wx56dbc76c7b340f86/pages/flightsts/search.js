getApp();
Page({
  data: {
    keystr: ""
  },
  onLoad: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      e = t.keystr ? t.keystr : "";
    this.setData({
      keystr: e
    })
  },
  onShow: function() {
    var t = this.data.keystr;
    wx.redirectTo({
      url: "/subpackages/flightDynamic/pages/index?keystr=" + t
    })
  }
});