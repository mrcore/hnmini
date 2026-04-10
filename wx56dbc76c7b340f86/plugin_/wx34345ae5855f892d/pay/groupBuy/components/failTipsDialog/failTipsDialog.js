Component({
  properties: {
    title: {
      type: String,
      value: ""
    },
    desc: {
      type: String,
      value: ""
    },
    show: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  lifetimes: {
    attached: function() {},
    detached: function() {}
  },
  methods: {
    handleTapBtn: function() {
      this.setData({
        show: !1
      }), this.triggerEvent("close")
    },
    handleDialogClose: function() {
      this.triggerEvent("close")
    }
  }
});