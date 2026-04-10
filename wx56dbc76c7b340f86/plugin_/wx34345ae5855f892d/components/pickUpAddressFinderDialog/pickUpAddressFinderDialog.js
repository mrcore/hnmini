Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !1
    },
    pickupAddressList: {
      type: Array,
      value: []
    },
    pickupAddressId: {
      type: String,
      value: ""
    }
  },
  methods: {
    handleAddressIdChange: function(e) {
      this.triggerEvent("change", e.currentTarget.dataset)
    },
    onOpenMap: function(e) {
      var t = e.currentTarget.dataset,
        a = t.address,
        n = t.name;
      a && a.lat && a.lng ? wx.openLocation({
        latitude: a.lat,
        longitude: a.lng,
        name: n,
        address: "" + (a.detailInfo || "") + (a.houseNumber || ""),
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
  }
});