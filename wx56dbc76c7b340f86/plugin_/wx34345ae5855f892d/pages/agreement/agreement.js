Page({
  data: {},
  onLoad: function() {},
  onShow: function() {},
  link2Webview: function(e) {
    var n = "plugin-private://wx34345ae5855f892d/pages/webview/webview?isUnDecode=true&url=" + encodeURIComponent(e.currentTarget.dataset.link);
    wx.navigateTo({
      url: n
    })
  }
});