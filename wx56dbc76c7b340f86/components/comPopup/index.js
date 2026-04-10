var e = getApp();
Component({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    title: {
      type: String,
      value: ""
    },
    richText: {
      type: String,
      value: ""
    },
    type: {
      type: String,
      value: ""
    },
    content: {
      type: Object,
      value: null
    }
  },
  data: {
    windowHeightRpx: e.globalData.windowHeightRpx
  },
  methods: {
    linktap: function(e) {
      var t = e.detail.href;
      wx.navigateTo({
        url: "/pages/common/pageH5/pageH5?link=" + t
      })
    },
    close: function() {
      this.triggerEvent("close")
    }
  }
});