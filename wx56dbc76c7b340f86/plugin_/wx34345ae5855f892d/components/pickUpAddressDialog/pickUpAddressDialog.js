Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !1
    },
    pickupAddressInfo: {
      type: Array,
      value: []
    },
    pickupAddressId: {
      type: String,
      value: ""
    }
  },
  data: {
    maxHeight: 4e3
  },
  observers: {},
  methods: {
    handleClose: function() {
      this.triggerEvent("onPickupClose")
    },
    onPickupChange: function(e) {
      this.triggerEvent("onPickupChange", e.currentTarget.dataset)
    },
    onTapPickupLocation: function(e) {
      var t = e.currentTarget.dataset,
        n = t.address,
        a = t.name;
      n && n.lat && n.lng ? wx.openLocation({
        latitude: n.lat,
        longitude: n.lng,
        name: a,
        address: "" + (n.detailInfo || "") + (n.houseNumber || ""),
        scale: 18
      }) : wx.showToast({
        title: "获取店家位置失败",
        icon: "none",
        duration: 2e3
      })
    },
    previewImg: function(e) {
      var t = e.currentTarget.dataset.src;
      wx.previewImage({
        urls: [t]
      })
    }
  },
  lifetimes: {
    attached: function() {
      var e = wx.getSystemInfoSync(),
        t = e.screenHeight,
        n = 750 / e.screenWidth;
      this.setData({
        maxHeight: (.75 * t - 60) * n
      })
    }
  }
});