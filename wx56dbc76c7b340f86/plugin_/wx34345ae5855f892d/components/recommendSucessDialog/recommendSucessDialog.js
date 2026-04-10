Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    name: ""
  },
  lifetimes: {
    attached: function() {
      var e = wx.getStorageSync("GetShopCenter") || {};
      this.setData({
        name: e.name
      })
    }
  },
  methods: {
    onClose: function() {
      this.triggerEvent("closeAuth")
    },
    handleManageClick: function() {
      var e, o = wx.getAccountInfoSync();
      wx.navigateToMiniProgramDirectly({
        appId: "wx4aedf8c9edf9fd72",
        path: "/common/pages/login/login?redirect_url=/cps/pages/recommandShopList/recommandShopList&onlyShowPersonalApp=true",
        envVersion: "develop" === (null === (e = null == o ? void 0 : o.miniProgram) || void 0 === e ? void 0 : e.envVersion) ? "develop" : "release",
        complete: function() {
          console.log("===================================="), console.log("handleManageClick wx.navigateToMiniProgramDirectly compomlete", JSON.stringify(o, void 0, 2)), console.log("====================================")
        }
      })
    }
  }
});