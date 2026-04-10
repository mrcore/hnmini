Component({
  data: {
    appWapUrl: "",
    reasonDescription: "",
    showHomeIcon: !0
  },
  properties: {
    data: {
      type: Object,
      value: {}
    }
  },
  lifetimes: {
    attached: function() {
      this.setData({
        showHomeIcon: 1 === getCurrentPages().length
      })
    }
  },
  methods: {
    onTapHomeBtn: function() {
      wx.reLaunch({
        url: "/pages/index/index",
        fail: function(e) {
          console.log("reLaunch fail", e), wx.navigateBack({
            delta: 1
          })
        }
      })
    }
  }
});