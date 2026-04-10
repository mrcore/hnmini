Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !0
    },
    coupons: {
      type: Array,
      value: []
    },
    productId: {
      type: Number
    },
    ticket: {
      type: String,
      value: ""
    },
    ignoreSafeArea: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  observers: {
    coupons: function() {},
    ticket: function(e) {
      console.log("couponDialog ticket!!@@@@", e)
    }
  },
  methods: {
    updateCouponReceiveStatus: function() {
      this.triggerEvent("update")
    }
  }
});