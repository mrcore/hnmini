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
  data: {},
  observers: {},
  methods: {
    onTapAddressItem: function(e) {
      var t = e.currentTarget.dataset.id || "";
      this.triggerEvent("pickAddress", {
        id: t
      })
    },
    onTapMap: function(e) {
      var t = e.currentTarget.dataset.info || {},
        a = e.currentTarget.dataset.name || "";
      t.lat && t.lng ? wx.openLocation({
        latitude: t.lat,
        longitude: t.lng,
        name: a,
        address: "" + (null == t ? void 0 : t.provinceName) + (null == t ? void 0 : t.cityName) + (null == t ? void 0 : t.countyName) + (null == t ? void 0 : t.detailInfo) + ((null == t ? void 0 : t.houseNumber) || ""),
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