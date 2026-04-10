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
    selectedRowIdx: -1
  },
  observers: {
    options: function() {
      this.setData({
        selectedRowIdx: -1
      })
    }
  },
  methods: {
    onTapChooseItem: function(e) {
      var t = Number(e.detail.value),
        o = this.data.options[t],
        a = null == o ? void 0 : o.optionItemList;
      if (a && 0 !== a.length) {
        var i = a[0];
        this.triggerEvent("pickDate", {
          ts: i.timestamp
        })
      }
    }
  }
});