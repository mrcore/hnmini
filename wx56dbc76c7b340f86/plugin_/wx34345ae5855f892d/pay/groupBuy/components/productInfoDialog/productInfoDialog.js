Component({
  properties: {
    shopInfo: {
      type: Object
    },
    products: {
      type: Array,
      value: []
    },
    productCnts: {
      type: Number
    },
    show: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    hide: !1
  },
  lifetimes: {
    attached: function() {},
    detached: function() {}
  },
  methods: {
    closeDialog: function() {
      this.setData({
        hide: !0
      }), this.triggerEvent("close")
    }
  }
});