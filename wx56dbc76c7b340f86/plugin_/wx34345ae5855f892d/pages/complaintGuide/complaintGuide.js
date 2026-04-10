Page({
  data: {
    appid: wx.getAccountInfoSync().miniProgram.appId,
    from: 3,
    type: 0,
    complaintFlag: !1,
    complaintType: "",
    isGame: !1,
    complaintData: {},
    appInfo: {},
    navbar: {
      title: "订单详情",
      loading: !1,
      left: {
        text: "",
        css: "icon_back"
      },
      delta: 1
    }
  },
  onTapNavBarLeft: function() {},
  onLoad: function() {},
  onTapCancel: function() {
    wx.navigateBack()
  },
  onTapGoAftersale: function() {
    "wx1183b055aeec94d1" === this.data.appid ? wx.navigateTo({
      url: "/pages/orderList/orderList?tabId=afterSale"
    }) : wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/orderList/orderList?tabId=afterSale"
    })
  }
});