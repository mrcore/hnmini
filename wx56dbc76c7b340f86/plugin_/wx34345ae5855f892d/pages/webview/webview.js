Page({
  data: {
    isLoading: !0
  },
  onLoad: function(o) {
    var t = o.url;
    t && this.setData({
      url: decodeURIComponent(t) + "#wechat_redirect",
      isLoading: !1
    })
  },
  onShow: function() {}
});