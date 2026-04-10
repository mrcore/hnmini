Component({
  properties: {
    bTitle: {
      type: String,
      value: ""
    },
    sTitle: {
      type: String,
      value: ""
    },
    iconSrc: {
      type: String,
      value: ""
    },
    showTipIcon: {
      type: Boolean,
      value: !1
    },
    tipsContent: {
      type: String,
      value: ""
    },
    showMore: {
      type: Boolean,
      value: !1
    },
    locationCity: {
      type: Object,
      value: {}
    }
  },
  data: {
    showTips: !1
  },
  methods: {
    showMoreEvent: function() {
      this.triggerEvent("showMoreEvent", this.data.bTitle)
    },
    toCityList: function() {
      this.triggerEvent("toCityList", this.data.bTitle)
    },
    showTips: function() {
      var t = this;
      if (this.setData({
          showTips: !0
        }), this.data.showTips) var e = setTimeout((function() {
        t.setData({
          showTips: !1
        }, (function() {
          clearTimeout(e)
        }))
      }), 5e3)
    }
  }
});