Component({
  options: {
    multipleSlots: !0,
    addGlobalClass: !0
  },
  properties: {
    closable: {
      type: Boolean,
      value: !0
    },
    extClass: {
      type: String
    },
    maskClosable: {
      type: Boolean,
      value: !0
    },
    mask: {
      type: Boolean,
      value: !0
    },
    open: {
      type: Boolean,
      value: !1
    },
    needScroll: {
      type: Boolean,
      value: !0
    },
    closeIcon: {
      type: String,
      value: "close"
    },
    fullScreen: {
      type: Boolean,
      value: !1
    },
    leftAnimate: {
      type: Boolean,
      value: !1
    },
    closeDown: {
      type: Boolean,
      value: !1
    },
    ignoreSafeArea: {
      type: Boolean,
      value: !1
    }
  },
  methods: {
    close: function(e) {
      var t = e.currentTarget.dataset.type;
      (this.data.maskClosable || "close" === t) && (this.setData({
        open: !1
      }), this.triggerEvent("close"))
    },
    buttonTap: function(e) {
      var t = e.currentTarget.dataset.index;
      this.triggerEvent("buttontap", {
        index: t,
        item: this.data.buttons[t]
      }, {})
    },
    preventDefaultEvent: function() {
      return !1
    },
    _showChange: function() {
      var e = this;
      try {
        var t = wx.getSystemInfoSync().windowHeight;
        this.createSelectorQuery().select("#halfDialog").boundingClientRect((function(a) {
          a.height && a.height < .74 * t && e.setData({
            needScroll: !1
          })
        })).exec()
      } catch (e) {}
    }
  }
});