Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../behaviors/commonBehavior");
Component({
  options: {
    styleIsolation: "page-apply-shared",
    pureDataPattern: /^_/
  },
  behaviors: [e.default],
  data: {
    navbar: {
      title: "协商历史",
      loading: !1,
      delta: 1
    },
    itemList: [],
    isRefund: !1
  },
  methods: {
    onLoad: function() {
      var e = this,
        t = this.getOpenerEventChannel();
      t.on && t.on("init", (function(t) {
        console.log("initData", t);
        var n = t.complaintHistory,
          o = t.isGenByPlatform,
          a = t.refundHistory,
          i = !(null == n ? void 0 : n.length);
        console.log("refundHistory", a), e.setData({
          isRefund: i,
          itemList: i ? a : n,
          isGenByPlatform: o
        })
      }))
    },
    onShow: function() {},
    onHide: function() {},
    onTapHomeBtn: function() {
      wx.reLaunch({
        url: "/pages/index/index"
      })
    },
    onTapPic: function(e) {
      wx.previewImage({
        current: e.currentTarget.dataset.url,
        urls: [e.currentTarget.dataset.url]
      })
    }
  }
});