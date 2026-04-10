Page({
  data: {
    local: ""
  },
  onLoad: function(o) {
    o.local && this.setData({
      local: decodeURIComponent(o.local)
    })
  },
  onShow: function() {
    wx.showLoading({}), wx.reLaunch({
      url: this.data.local,
      success: function() {
        wx.hideLoading()
      },
      fail: function() {
        wx.showToast({
          title: "页面打开失败",
          icon: "none"
        })
      }
    })
  }
});