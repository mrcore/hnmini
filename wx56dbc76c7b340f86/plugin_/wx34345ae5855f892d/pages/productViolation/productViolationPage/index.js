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
      this.initData(this.properties.data)
    }
  },
  methods: {
    initData: function(e) {
      var n = "",
        a = "";
      1 === Number(null == e ? void 0 : e.illegalType) ? (n = "https://developers.weixin.qq.com/miniprogram/product/", a = "涉及违规内容") : (n = (null == e ? void 0 : e.appWapUrl) || "", a = (null == e ? void 0 : e.reasonDescription) || ""), this.setData({
        appWapUrl: n,
        reasonDescription: a,
        showHomeIcon: 1 === getCurrentPages().length
      })
    },
    onTapHomeBtn: function() {
      wx.reLaunch({
        url: "/pages/index/index",
        fail: function(e) {
          console.log("reLaunch fail", e)
        }
      })
    },
    onTapTipLink: function() {
      wx.openUrl({
        url: this.data.appWapUrl,
        fail: function(e) {
          console.log("handleQuesClick fail", e)
        }
      })
    }
  }
});