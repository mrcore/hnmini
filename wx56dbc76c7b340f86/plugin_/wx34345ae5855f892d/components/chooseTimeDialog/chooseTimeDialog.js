Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !0
    },
    dialogTitle: {
      type: String,
      value: ""
    },
    options: {
      type: Array,
      value: []
    },
    fullScreen: {
      type: Boolean,
      value: !1
    },
    closeIcon: {
      type: String,
      value: "close"
    },
    leftAnimate: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    selectedRowIdx: 0,
    selectedTimestamp: -1
  },
  observers: {
    options: function() {
      this.setData({
        selectedRowIdx: 0,
        selectedTimestamp: -1
      })
    }
  },
  methods: {
    onTapChangeRow: function(e) {
      var t = e.mark.idx;
      this.setData({
        selectedRowIdx: Number(t)
      })
    },
    onTapChooseItem: function(e) {
      var t = e.detail.value;
      console.log("onTapChooseItem", t), t && (this.setData({
        selectedTimestamp: Number(t)
      }), this.triggerEvent("pickTime", {
        ts: t
      }))
    }
  }
});